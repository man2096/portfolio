# Portfolio
portfolio/
├── index.html
├── style.css
├── script.js
├── images/
└── package.json

Public portfolio website with an admin panel connected to backend APIs and SQLite database.

## Run locally

1. Start backend:
   - `cd backend`
   - `npm install`
   - `npm start`
2. Start frontend (new terminal):
   - `cd my-portfolio`
   - `npm install`
   - `npm run dev`
3. Open website:
   - `http://127.0.0.1:5173` (or the port shown in terminal)
4. Open admin panel:
   - `http://127.0.0.1:5173/admin`

## Default admin login

- Email: `admin@portfolio.local`
- Password: `admin12345`

Set environment variables in backend to change this:

- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
