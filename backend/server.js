import cors from "cors";
import crypto from "crypto";
import express from "express";
import path from "path";
import sqlite3 from "sqlite3";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.join(__dirname, "database.sqlite");
const port = Number(process.env.PORT) || 4000;
const ADMIN_EMAIL = String(process.env.ADMIN_EMAIL || "admin@portfolio.local")
  .trim()
  .toLowerCase();
const ADMIN_PASSWORD = String(process.env.ADMIN_PASSWORD || "admin12345");
const ADMIN_SESSION_TTL_MS = Number(process.env.ADMIN_SESSION_TTL_MS) || 1000 * 60 * 60 * 8;
const adminSessions = new Map();
const allowedOrigins = new Set(
  [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5181",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5174",
    "http://127.0.0.1:5181",
    process.env.FRONTEND_ORIGIN,
  ].filter(Boolean),
);

function logServerError(label, error, context = {}) {
  const timestamp = new Date().toISOString();
  console.error(`\n[${timestamp}] ${label}`);

  if (Object.keys(context).length > 0) {
    console.error("Context:", context);
  }

  if (error?.stack) {
    console.error(error.stack);
    return;
  }

  console.error(error);
}

function openDatabase(filename) {
  return new Promise((resolve, reject) => {
    const database = new sqlite3.Database(filename, (error) => {
      if (error) {
        reject(error);
        return;
      }

      resolve(database);
    });
  });
}

function run(database, sql, params = []) {
  return new Promise((resolve, reject) => {
    database.run(sql, params, function onRun(error) {
      if (error) {
        reject(error);
        return;
      }

      resolve({ lastID: this.lastID, changes: this.changes });
    });
  });
}

function all(database, sql, params = []) {
  return new Promise((resolve, reject) => {
    database.all(sql, params, (error, rows) => {
      if (error) {
        reject(error);
        return;
      }

      resolve(rows);
    });
  });
}

function exec(database, sql) {
  return new Promise((resolve, reject) => {
    database.exec(sql, (error) => {
      if (error) {
        reject(error);
        return;
      }

      resolve();
    });
  });
}

function normalizeContactPayload(body = {}) {
  return {
    firstName: String(body.firstName || "").trim(),
    lastName: String(body.lastName || "").trim(),
    email: String(body.email || "").trim().toLowerCase(),
    subject: String(body.subject || "").trim(),
    message: String(body.message || "").trim(),
  };
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function hashPassword(password, salt = crypto.randomBytes(16).toString("hex")) {
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

function verifyPassword(password, storedPassword) {
  const [salt, originalHash] = String(storedPassword || "").split(":");

  if (!salt || !originalHash) {
    return false;
  }

  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return crypto.timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(originalHash, "hex"));
}

function get(database, sql, params = []) {
  return new Promise((resolve, reject) => {
    database.get(sql, params, (error, row) => {
      if (error) {
        reject(error);
        return;
      }

      resolve(row);
    });
  });
}

function createAdminSession(user) {
  const token = crypto.randomBytes(24).toString("hex");
  const expiresAt = Date.now() + ADMIN_SESSION_TTL_MS;
  adminSessions.set(token, {
    id: user.id,
    email: user.email,
    role: user.role,
    expiresAt,
  });

  return { token, expiresAt };
}

function readAdminSession(token) {
  const session = adminSessions.get(token);
  if (!session) {
    return null;
  }

  if (Date.now() > session.expiresAt) {
    adminSessions.delete(token);
    return null;
  }

  return session;
}

function cleanupExpiredAdminSessions() {
  const now = Date.now();
  for (const [token, session] of adminSessions.entries()) {
    if (now > session.expiresAt) {
      adminSessions.delete(token);
    }
  }
}

function requireAdmin(req, res, next) {
  const authHeader = String(req.headers.authorization || "");
  const [scheme, token] = authHeader.split(" ");

  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ error: "Admin authorization is required." });
  }

  const session = readAdminSession(token);
  if (!session || session.role !== "admin") {
    return res.status(401).json({ error: "Session expired or invalid. Please log in again." });
  }

  req.admin = session;
  return next();
}

const app = express();

process.on("unhandledRejection", (error) => {
  logServerError("Unhandled promise rejection", error);
});

process.on("uncaughtException", (error) => {
  logServerError("Uncaught exception", error);
});

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.has(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error("Origin not allowed by CORS"));
    },
  }),
);
app.use(express.json({ limit: "1mb" }));

const db = await openDatabase(dbPath);

await exec(
  db,
  `
    CREATE TABLE IF NOT EXISTS contacts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      firstName TEXT NOT NULL,
      lastName TEXT,
      email TEXT NOT NULL,
      subject TEXT,
      message TEXT NOT NULL,
      createdAt TEXT NOT NULL
    )
  `,
);

await exec(
  db,
  `
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      passwordHash TEXT NOT NULL,
      createdAt TEXT NOT NULL
    )
  `,
);

try {
  await exec(db, "ALTER TABLE users ADD COLUMN role TEXT NOT NULL DEFAULT 'user'");
} catch (error) {
  if (!String(error?.message || "").includes("duplicate column name")) {
    throw error;
  }
}

const adminUser = await get(
  db,
  "SELECT id, email, role FROM users WHERE email = ?",
  [ADMIN_EMAIL],
);

if (!adminUser) {
  const createdAt = new Date().toISOString();
  await run(
    db,
    "INSERT INTO users (email, passwordHash, createdAt, role) VALUES (?, ?, ?, ?)",
    [ADMIN_EMAIL, hashPassword(ADMIN_PASSWORD), createdAt, "admin"],
  );
  console.log(`Admin user seeded: ${ADMIN_EMAIL}`);
} else if (adminUser.role !== "admin") {
  await run(db, "UPDATE users SET role = 'admin' WHERE id = ?", [adminUser.id]);
}

setInterval(cleanupExpiredAdminSessions, 1000 * 60 * 5).unref();

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Backend is running." });
});

app.post("/api/auth/signup", async (req, res, next) => {
  try {
    const email = String(req.body?.email || "").trim().toLowerCase();
    const password = String(req.body?.password || "");

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required." });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ error: "Please enter a valid email address." });
    }

    if (password.length < 8) {
      return res.status(400).json({ error: "Password must be at least 8 characters long." });
    }

    const existingUser = await get(db, "SELECT id FROM users WHERE email = ?", [email]);

    if (existingUser) {
      return res.status(409).json({ error: "An account with this email already exists." });
    }

    const createdAt = new Date().toISOString();
    const passwordHash = hashPassword(password);
    const result = await run(
      db,
      "INSERT INTO users (email, passwordHash, createdAt, role) VALUES (?, ?, ?, ?)",
      [email, passwordHash, createdAt, "user"],
    );

    return res.status(201).json({
      id: result.lastID,
      email,
      createdAt,
      message: "Account created successfully.",
    });
  } catch (error) {
    return next(error);
  }
});

app.post("/api/auth/login", async (req, res, next) => {
  try {
    const email = String(req.body?.email || "").trim().toLowerCase();
    const password = String(req.body?.password || "");

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required." });
    }

    const user = await get(
      db,
      "SELECT id, email, passwordHash, role, createdAt FROM users WHERE email = ?",
      [email],
    );

    if (!user || !verifyPassword(password, user.passwordHash)) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    return res.json({
      id: user.id,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
      message: "Login successful.",
    });
  } catch (error) {
    return next(error);
  }
});

app.post("/api/admin/login", async (req, res, next) => {
  try {
    const email = String(req.body?.email || "").trim().toLowerCase();
    const password = String(req.body?.password || "");

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required." });
    }

    const user = await get(
      db,
      "SELECT id, email, passwordHash, role FROM users WHERE email = ?",
      [email],
    );

    if (!user || user.role !== "admin" || !verifyPassword(password, user.passwordHash)) {
      return res.status(401).json({ error: "Invalid admin credentials." });
    }

    const session = createAdminSession(user);
    return res.json({
      token: session.token,
      expiresAt: new Date(session.expiresAt).toISOString(),
      admin: {
        id: user.id,
        email: user.email,
      },
    });
  } catch (error) {
    return next(error);
  }
});

app.post("/api/contact", async (req, res, next) => {
  try {
    const payload = normalizeContactPayload(req.body);

    if (!payload.firstName || !payload.email || !payload.message) {
      return res.status(400).json({
        error: "First name, email, and message are required.",
      });
    }

    if (!isValidEmail(payload.email)) {
      return res.status(400).json({ error: "Please enter a valid email address." });
    }

    const createdAt = new Date().toISOString();
    const result = await run(
      db,
      `
        INSERT INTO contacts (firstName, lastName, email, subject, message, createdAt)
        VALUES (?, ?, ?, ?, ?, ?)
      `,
      [
        payload.firstName,
        payload.lastName,
        payload.email,
        payload.subject,
        payload.message,
        createdAt,
      ],
    );

    return res.status(201).json({
      id: result.lastID,
      ...payload,
      createdAt,
    });
  } catch (error) {
    return next(error);
  }
});

app.get("/api/admin/overview", requireAdmin, async (req, res, next) => {
  try {
    const contactCount = await get(db, "SELECT COUNT(*) as total FROM contacts");
    const userCount = await get(db, "SELECT COUNT(*) as total FROM users");
    res.json({
      contacts: Number(contactCount?.total || 0),
      users: Number(userCount?.total || 0),
      loggedInAdmin: req.admin.email,
    });
  } catch (error) {
    next(error);
  }
});

app.get("/api/contacts", requireAdmin, async (req, res, next) => {
  try {
    const contacts = await all(
      db,
      "SELECT * FROM contacts ORDER BY createdAt DESC, id DESC",
    );
    res.json(contacts);
  } catch (error) {
    next(error);
  }
});

app.get("/api/users", requireAdmin, async (req, res, next) => {
  try {
    const users = await all(
      db,
      "SELECT id, email, role, createdAt FROM users ORDER BY createdAt DESC, id DESC",
    );
    res.json(users);
  } catch (error) {
    next(error);
  }
});

app.use((error, req, res, next) => {
  logServerError("Request failed", error, {
    method: req.method,
    path: req.originalUrl,
    origin: req.headers.origin || "unknown",
  });

  if (error instanceof SyntaxError && "body" in error) {
    res.status(400).json({ error: "Invalid JSON body." });
    return;
  }

  if (error.message === "Origin not allowed by CORS") {
    res.status(403).json({ error: error.message });
    return;
  }

  res.status(500).json({ error: "Something went wrong on the server." });
});

app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`);
});
