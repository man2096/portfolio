import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

function Navbar() {
  return (
    <nav className="flex justify-between items-center p-6 border-b border-gray-800 backdrop-blur-md">
      <h1 className="text-xl font-bold">Man Patel</h1>
      <div className="space-x-6 text-sm">
        <Link to="/">Home</Link>
        <Link to="/skills">Skills</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/login" className="bg-blue-600 px-4 py-1 rounded-xl">Login</Link>
      </div>
    </nav>
  );
}

const pageAnimation = {
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -50 },
  transition: { duration: 0.5 }
};

function AnimatedPage({ children }) {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageAnimation}
    >
      {children}
    </motion.div>
  );
}

function Home() {
  return (
    <AnimatedPage>
      <section className="text-center py-20">
        <h2 className="text-4xl font-bold mb-4">Hi, I'm Man 👋</h2>
        <p className="text-gray-400">Web Developer | UI/UX Designer | AI Enthusiast</p>
      </section>
    </AnimatedPage>
  );
}

function Skills() {
  const skills = ["HTML", "CSS", "JavaScript", "React", "Node.js", "UI/UX", "Python", "C/C++"];
  return (
    <AnimatedPage>
      <div className="px-10 py-16">
        <h2 className="text-2xl font-semibold mb-6">Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((s) => (
            <motion.div whileHover={{ scale: 1.1 }} key={s} className="bg-gray-800/60 backdrop-blur-md p-4 rounded-2xl text-center">{s}</motion.div>
          ))}
        </div>
      </div>
    </AnimatedPage>
  );
}

function Projects() {
  return (
    <AnimatedPage>
      <div className="px-10 py-16">
        <h2 className="text-2xl font-semibold mb-6">Projects</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {["The Web Solutions", "UI/UX Design", "Mini App"].map((p) => (
            <motion.div whileHover={{ scale: 1.05 }} key={p} className="bg-gray-800/60 backdrop-blur-md p-6 rounded-2xl">
              <h3 className="font-bold mb-2">{p}</h3>
              <p className="text-gray-400 text-sm">Project description...</p>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedPage>
  );
}

function Contact() {
  return (
    <AnimatedPage>
      <div className="px-10 py-16">
        <h2 className="text-2xl font-semibold mb-6">Contact</h2>
        <form className="max-w-lg space-y-4">
          <input className="w-full p-3 rounded bg-gray-800" placeholder="Name" />
          <input className="w-full p-3 rounded bg-gray-800" placeholder="Email" />
          <textarea className="w-full p-3 rounded bg-gray-800" placeholder="Message" />
          <button className="bg-blue-600 px-6 py-2 rounded-xl">Send</button>
        </form>
      </div>
    </AnimatedPage>
  );
}

function AuthForm({ title }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <AnimatedPage>
      <div className="flex items-center justify-center min-h-[80vh]">
        <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="bg-gray-900/60 backdrop-blur-lg p-8 rounded-2xl w-full max-w-md shadow-xl">
          <h2 className="text-2xl font-bold mb-6 text-center">{title}</h2>
          <form className="space-y-4">
            <input value={email} onChange={(e)=>setEmail(e.target.value)} type="email" placeholder="Email" className="w-full p-3 rounded bg-gray-800" />
            <input value={password} onChange={(e)=>setPassword(e.target.value)} type="password" placeholder="Password" className="w-full p-3 rounded bg-gray-800" />
            <button className="w-full bg-blue-600 py-2 rounded-xl">{title}</button>
          </form>
        </motion.div>
      </div>
    </AnimatedPage>
  );
}

function Login() { return <AuthForm title="Login" />; }
function Signup() { return <AuthForm title="Sign Up" />; }

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-950 text-white font-sans">
        <Navbar />
        <AnimatedRoutes />
      </div>
    </Router>
  );
}

/* INSTALL:
 npm install framer-motion
*/