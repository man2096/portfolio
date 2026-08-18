import React, { useState, useEffect, useCallback } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";

const ADMIN_TOKEN_KEY = "portfolio_admin_token";

async function readResponseData(response) {
  const contentType = response.headers.get("content-type") || "";
  const rawBody = await response.text();

  if (!rawBody) {
    return {};
  }

  if (contentType.includes("application/json")) {
    try {
      return JSON.parse(rawBody);
    } catch (error) {
      console.error("Failed to parse JSON response:", error);
      return {};
    }
  }

  return { error: rawBody };
}

async function apiRequest(url, options = {}) {
  const response = await fetch(url, options);
  const data = await readResponseData(response);

  if (!response.ok) {
    throw new Error(data.error || "Request failed.");
  }

  return data;
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <nav className="flex justify-between items-center p-6 border-b border-gray-800 dark:border-gray-700 backdrop-blur-md bg-gray-950/80 dark:bg-gray-900/80">
      <h1 className="text-xl font-bold">Man Patel</h1>
      <div className="flex items-center space-x-6">
        <div className="hidden md:flex space-x-6 text-sm">
          <Link to="/" className="hover:text-blue-400 transition-colors">Home</Link>
          <Link to="/skills" className="hover:text-blue-400 transition-colors">Skills</Link>
          <Link to="/projects" className="hover:text-blue-400 transition-colors">Projects</Link>
          <Link to="/contact" className="hover:text-blue-400 transition-colors">Contact</Link>
          <Link to="/admin" className="hover:text-blue-400 transition-colors">Admin</Link>
          <Link to="/login" className="bg-blue-600 px-4 py-1 rounded-xl hover:bg-blue-700 transition-colors">Login</Link>
        </div>

        {/* Theme Toggle */}
        <button
          onClick={() => setIsDark(!isDark)}
          className="p-2 rounded-lg bg-gray-800 dark:bg-gray-700 hover:bg-gray-700 dark:hover:bg-gray-600 transition-colors"
        >
          {isDark ? (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          )}
        </button>

        <button
          className="md:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 bg-gray-900/95 dark:bg-gray-800/95 backdrop-blur-md md:hidden"
        >
          <div className="flex flex-col space-y-4 p-6">
            <Link to="/" className="hover:text-blue-400 transition-colors" onClick={() => setIsOpen(false)}>Home</Link>
            <Link to="/skills" className="hover:text-blue-400 transition-colors" onClick={() => setIsOpen(false)}>Skills</Link>
            <Link to="/projects" className="hover:text-blue-400 transition-colors" onClick={() => setIsOpen(false)}>Projects</Link>
            <Link to="/contact" className="hover:text-blue-400 transition-colors" onClick={() => setIsOpen(false)}>Contact</Link>
            <Link to="/admin" className="hover:text-blue-400 transition-colors" onClick={() => setIsOpen(false)}>Admin</Link>
            <Link to="/login" className="bg-blue-600 px-4 py-2 rounded-xl hover:bg-blue-700 transition-colors text-center" onClick={() => setIsOpen(false)}>Login</Link>
          </div>
        </motion.div>
      )}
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
  const featuredProjects = [
    {
      title: "E-Commerce Platform",
      description: "Built a full-stack e-commerce solution that increased client sales by 40%. Features include payment integration, inventory management, and admin dashboard.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=250&fit=crop",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      problem: "Client needed a scalable online store with inventory tracking",
      role: "Full-Stack Developer - Led development from concept to deployment",
      liveLink: "#",
      githubLink: "#"
    },
    {
      title: "AI-Powered Task Manager",
      description: "Developed an intelligent task management app using AI for prioritization and deadline suggestions, improving user productivity by 60%.",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=250&fit=crop",
      tech: ["React", "Python", "TensorFlow", "FastAPI"],
      problem: "Users struggled with task prioritization and time management",
      role: "AI Developer & Frontend Engineer - Implemented ML algorithms and UI",
      liveLink: "#",
      githubLink: "#"
    },
    {
      title: "Healthcare Mobile App",
      description: "Created a patient management system for clinics with appointment scheduling, medical records, and telemedicine features.",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=250&fit=crop",
      tech: ["React Native", "Firebase", "Node.js"],
      problem: "Healthcare providers needed digital solution for patient management",
      role: "Mobile Developer - Built cross-platform app with real-time features",
      liveLink: "#",
      githubLink: "#"
    }
  ];

  return (
    <AnimatedPage>
      {/* Hero Section */}
      <section className="text-center py-16 md:py-24 px-4 lg:px-8 xl:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <motion.h1
            className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Hi, I'm Man Patel 👋
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl text-gray-300 mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Full-Stack Developer & AI Engineer
          </motion.p>
          <motion.p
            className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            Specializing in modern web technologies, machine learning, and user-centered design.
            I create scalable applications that solve real-world problems and deliver exceptional user experiences.
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
          >
            <Link
              to="/projects"
              className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-xl font-semibold transition-colors inline-block"
            >
              View My Work
            </Link>
            <Link
              to="/contact"
              className="border border-blue-600 hover:bg-blue-600 px-8 py-3 rounded-xl font-semibold transition-colors inline-block"
            >
              Get In Touch
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-16 px-4 lg:px-8 xl:px-16">
        <motion.div
          className="max-w-7xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
        >
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            Featured Projects
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.3 + index * 0.2 }}
                whileHover={{ y: -10 }}
                className="bg-gray-800/60 dark:bg-gray-700/60 backdrop-blur-md rounded-2xl overflow-hidden hover:bg-gray-700/60 dark:hover:bg-gray-600/60 transition-all duration-300 group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-gray-400 mb-3 text-sm">{project.description}</p>
                  <div className="mb-3">
                    <p className="text-blue-400 text-xs font-semibold mb-1">PROBLEM SOLVED:</p>
                    <p className="text-gray-500 text-xs">{project.problem}</p>
                  </div>
                  <div className="mb-4">
                    <p className="text-blue-400 text-xs font-semibold mb-1">MY ROLE:</p>
                    <p className="text-gray-500 text-xs">{project.role}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="bg-blue-600/20 text-blue-400 px-2 py-1 rounded-full text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={project.liveLink}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white text-center py-2 px-3 rounded-lg text-xs font-semibold transition-colors"
                    >
                      Live Demo
                    </a>
                    <a
                      href={project.githubLink}
                      className="flex-1 bg-gray-700 dark:bg-gray-600 hover:bg-gray-600 dark:hover:bg-gray-500 text-white text-center py-2 px-3 rounded-lg text-xs font-semibold transition-colors"
                    >
                      GitHub
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 2.1 }}
          >
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-6 py-3 rounded-xl font-semibold transition-all duration-300"
            >
              View All Projects
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 lg:px-8 xl:px-16 bg-gray-900/30 dark:bg-gray-800/30">
        <motion.div
          className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.3 }}
        >
          {[
            { number: "50+", label: "Projects Completed" },
            { number: "3+", label: "Years Experience" },
            { number: "100%", label: "Client Satisfaction" },
            { number: "24/7", label: "Support Available" }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 2.5 + index * 0.1 }}
            >
              <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">{stat.number}</div>
              <div className="text-gray-400 text-sm md:text-base">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4 lg:px-8 xl:px-16">
        <motion.div
          className="max-w-7xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.7 }}
        >
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 2.8 }}
          >
            What Clients Say
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                role: "CEO, TechStart Inc.",
                content: "Man delivered exceptional work on our e-commerce platform. His attention to detail and technical expertise helped us achieve a 40% increase in online sales.",
                image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
              },
              {
                name: "David Chen",
                role: "Product Manager, InnovateLab",
                content: "Working with Man was a game-changer for our AI project. His innovative approach and deep understanding of machine learning delivered outstanding results.",
                image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
              },
              {
                name: "Emily Rodriguez",
                role: "Founder, HealthTech Solutions",
                content: "The healthcare management system Man built transformed our clinic operations. Patients love the intuitive interface and our staff efficiency improved dramatically.",
                image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
              }
            ].map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 2.9 + index * 0.2 }}
                className="bg-gray-800/60 dark:bg-gray-700/60 backdrop-blur-md p-6 rounded-2xl hover:bg-gray-700/60 dark:hover:bg-gray-600/60 transition-colors"
              >
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-gray-400 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-300 italic">"{testimonial.content}"</p>
                <div className="flex text-yellow-400 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
    </AnimatedPage>
  );
}

function Skills() {
  const skillCategories = [
    {
      category: "Frontend Development",
      skills: [
        { name: "React", level: 95 },
        { name: "JavaScript", level: 90 },
        { name: "TypeScript", level: 85 },
        { name: "HTML/CSS", level: 95 }
      ]
    },
    {
      category: "Backend Development",
      skills: [
        { name: "Node.js", level: 88 },
        { name: "Python", level: 82 },
        { name: "MongoDB", level: 85 },
        { name: "PostgreSQL", level: 80 }
      ]
    },
    {
      category: "AI & Machine Learning",
      skills: [
        { name: "TensorFlow", level: 78 },
        { name: "Python ML", level: 82 },
        { name: "NLP", level: 75 },
        { name: "Computer Vision", level: 70 }
      ]
    },
    {
      category: "Design & Tools",
      skills: [
        { name: "Figma", level: 90 },
        { name: "Adobe XD", level: 85 },
        { name: "UI/UX Design", level: 88 },
        { name: "Prototyping", level: 85 }
      ]
    }
  ];

  return (
    <AnimatedPage>
      <div className="px-4 md:px-10 lg:px-16 xl:px-24 py-16">
        <motion.h2
          className="text-2xl md:text-4xl font-bold mb-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Skills & Expertise
        </motion.h2>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
              className="bg-gray-800/60 dark:bg-gray-700/60 backdrop-blur-md p-6 rounded-2xl"
            >
              <h3 className="text-xl font-semibold mb-6 text-blue-400">{category.category}</h3>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">{skill.name}</span>
                      <span className="text-sm text-gray-400">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-700 dark:bg-gray-600 rounded-full h-2">
                      <motion.div
                        className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{
                          duration: 1.5,
                          delay: categoryIndex * 0.2 + skillIndex * 0.1,
                          ease: "easeOut"
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills Tags */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          <h3 className="text-xl font-semibold mb-6">Other Technologies & Tools</h3>
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {[
              "Git", "Docker", "AWS", "Firebase", "GraphQL", "REST APIs",
              "Jest", "Cypress", "Webpack", "Vite", "Tailwind CSS", "Sass",
              "Linux", "Agile/Scrum", "CI/CD", "Microservices"
            ].map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1.4 + index * 0.05 }}
                className="bg-gray-700/60 dark:bg-gray-600/60 hover:bg-blue-600/60 dark:hover:bg-blue-500/60 px-4 py-2 rounded-full text-sm transition-colors cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </AnimatedPage>
  );
}

function Projects() {
  const projects = [
    {
      name: "E-Commerce Platform",
      desc: "Full-stack e-commerce solution with payment integration and inventory management",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=250&fit=crop",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      problem: "Client needed a scalable online store with real-time inventory tracking and secure payments",
      role: "Full-Stack Developer - Architected the entire system, implemented payment processing, and deployed to production",
      liveLink: "https://example-ecommerce.com",
      githubLink: "https://github.com/manpatel/ecommerce-platform",
      duration: "6 months",
      impact: "40% increase in sales, 10k+ monthly active users"
    },
    {
      name: "AI Task Management App",
      desc: "Intelligent task prioritization app using machine learning for productivity enhancement",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=250&fit=crop",
      tech: ["React", "Python", "TensorFlow", "FastAPI"],
      problem: "Users struggled with task prioritization and meeting deadlines in traditional todo apps",
      role: "AI Developer & Frontend Engineer - Developed ML algorithms for task prioritization and built responsive UI",
      liveLink: "https://ai-taskmanager.com",
      githubLink: "https://github.com/manpatel/ai-task-manager",
      duration: "4 months",
      impact: "60% improvement in user productivity, featured in TechCrunch"
    },
    {
      name: "Healthcare Management System",
      desc: "Comprehensive patient management system for clinics with telemedicine capabilities",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=250&fit=crop",
      tech: ["React Native", "Firebase", "Node.js", "WebRTC"],
      problem: "Healthcare providers lacked digital tools for patient management and remote consultations",
      role: "Mobile Developer - Built cross-platform app with real-time chat, appointment scheduling, and video calls",
      liveLink: "https://healthcare-app.com",
      githubLink: "https://github.com/manpatel/healthcare-system",
      duration: "8 months",
      impact: "Used by 50+ clinics, reduced appointment no-shows by 30%"
    },
    {
      name: "Financial Dashboard",
      desc: "Real-time financial analytics dashboard for investment tracking and portfolio management",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&h=250&fit=crop",
      tech: ["Vue.js", "D3.js", "Python", "PostgreSQL"],
      problem: "Investors needed comprehensive financial data visualization and real-time market insights",
      role: "Frontend Developer - Created interactive charts and data visualizations with real-time updates",
      liveLink: "https://finance-dashboard.com",
      githubLink: "https://github.com/manpatel/finance-dashboard",
      duration: "5 months",
      impact: "1000+ active users, featured in financial publications"
    },
    {
      name: "Social Learning Platform",
      desc: "Educational platform combining social networking with interactive learning modules",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=250&fit=crop",
      tech: ["Next.js", "GraphQL", "MongoDB", "Socket.io"],
      problem: "Traditional e-learning platforms lacked social interaction and community features",
      role: "Full-Stack Developer - Implemented real-time collaboration features and social learning mechanics",
      liveLink: "https://learn-social.com",
      githubLink: "https://github.com/manpatel/social-learning",
      duration: "7 months",
      impact: "5000+ students, 95% course completion rate"
    },
    {
      name: "IoT Smart Home Hub",
      desc: "Centralized control system for smart home devices with voice integration",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=250&fit=crop",
      tech: ["React", "Node.js", "MQTT", "Raspberry Pi"],
      problem: "Smart home device management was fragmented across multiple apps and lacked unified control",
      role: "IoT Developer - Built device communication protocols and created unified control interface",
      liveLink: "https://smart-home-hub.com",
      githubLink: "https://github.com/manpatel/smart-home-hub",
      duration: "6 months",
      impact: "Compatible with 100+ device types, 10k+ downloads"
    }
  ];

  return (
    <AnimatedPage>
      <div className="px-4 md:px-10 lg:px-16 xl:px-24 py-16">
        <motion.h2
          className="text-2xl md:text-4xl font-bold mb-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          My Projects
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-gray-800/60 dark:bg-gray-700/60 backdrop-blur-md rounded-2xl overflow-hidden hover:bg-gray-700/60 dark:hover:bg-gray-600/60 transition-all duration-300 group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-4 right-4 flex gap-2">
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-600 hover:bg-green-700 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-700 dark:bg-gray-600 hover:bg-gray-600 dark:hover:bg-gray-500 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  </a>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-bold mb-2 text-lg">{project.name}</h3>
                <p className="text-gray-400 mb-3 text-sm">{project.desc}</p>
                <div className="mb-3">
                  <p className="text-blue-400 text-xs font-semibold mb-1">PROBLEM SOLVED:</p>
                  <p className="text-gray-500 text-xs">{project.problem}</p>
                </div>
                <div className="mb-3">
                  <p className="text-blue-400 text-xs font-semibold mb-1">MY ROLE:</p>
                  <p className="text-gray-500 text-xs">{project.role}</p>
                </div>
                <div className="mb-4">
                  <p className="text-green-400 text-xs font-semibold mb-1">IMPACT:</p>
                  <p className="text-gray-500 text-xs">{project.impact}</p>
                </div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-purple-400 text-xs">{project.duration}</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="bg-blue-600/20 text-blue-400 px-2 py-1 rounded-full text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedPage>
  );
}

function Contact() {
  const [contactForm, setContactForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: ""
  });
  const [contactStatus, setContactStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleContactChange = (e) => {
    const { name, value } = e.target;
    setContactForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setContactStatus({ type: "", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactForm),
      });
      const data = await readResponseData(response);

      if (!response.ok) {
        throw new Error(data.error || "Unable to send message.");
      }

      setContactStatus({
        type: "success",
        message: data.message || "Message sent successfully! I will get back to you soon.",
      });
      setContactForm({ firstName: "", lastName: "", email: "", subject: "", message: "" });
    } catch (error) {
      console.error(error);
      setContactStatus({
        type: "error",
        message: error.message || "Unable to send message right now. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatedPage>
      <div className="px-4 md:px-10 lg:px-16 xl:px-24 py-16">
        <motion.h2
          className="text-2xl md:text-4xl font-bold mb-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Get In Touch
        </motion.h2>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-xl font-semibold mb-6">Send me a message</h3>
            <form className="space-y-4" onSubmit={handleContactSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  name="firstName"
                  value={contactForm.firstName}
                  onChange={handleContactChange}
                  className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:border-blue-500 focus:outline-none transition-colors"
                  placeholder="First Name"
                  type="text"
                />
                <input
                  name="lastName"
                  value={contactForm.lastName}
                  onChange={handleContactChange}
                  className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:border-blue-500 focus:outline-none transition-colors"
                  placeholder="Last Name"
                  type="text"
                />
              </div>
              <input
                name="email"
                value={contactForm.email}
                onChange={handleContactChange}
                className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:border-blue-500 focus:outline-none transition-colors"
                placeholder="Email"
                type="email"
              />
              <input
                name="subject"
                value={contactForm.subject}
                onChange={handleContactChange}
                className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:border-blue-500 focus:outline-none transition-colors"
                placeholder="Subject"
                type="text"
              />
              <textarea
                name="message"
                value={contactForm.message}
                onChange={handleContactChange}
                className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:border-blue-500 focus:outline-none transition-colors resize-none"
                placeholder="Your message..."
                rows="6"
              />
              <motion.button
                className="w-full bg-blue-600 py-3 rounded-xl hover:bg-blue-700 transition-colors font-semibold"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </motion.button>
              {contactStatus.message && (
                <p
                  className={`mt-3 text-sm ${
                    contactStatus.type === "success" ? "text-green-300" : "text-red-300"
                  }`}
                >
                  {contactStatus.message}
                </p>
              )}
            </form>
          </motion.div>

          {/* Contact Info & Social Links */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-xl font-semibold mb-6">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-blue-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>man.patel@example.com</span>
                </div>
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-blue-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>+91 9054882074</span>
                </div>
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-blue-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>Ahmedabad, India</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-6">Follow Me</h3>
              <div className="flex space-x-4">
                {[
                  { name: 'LinkedIn', icon: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 2a2 2 0 11-4 0 2 2 0 014 0z', link: 'https://www.linkedin.com/in/man-patel-a24684316?utm_source=share_via&utm_content=profile&utm_medium=member_android' },
                  { name: 'GitHub', icon: 'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z', link: 'https://github.com/man2096' },
                  { name: 'Instagram', icon: 'M7.75 2h8.5C19.097 2 22 4.903 22 8.75v6.5C22 19.097 19.097 22 15.75 22h-7.5C4.903 22 2 19.097 2 15.75v-6.5C2 4.903 4.903 2 8.75 2zm0 2C6.231 4 4 6.231 4 8.75v6.5C4 17.769 6.231 20 8.75 20h6.5c2.519 0 4.75-2.231 4.75-4.75v-6.5C20 6.231 17.769 4 15.25 4h-6.5zm8.75 1.25a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5zM12 7.5a4.5 4.5 0 110 9 4.5 4.5 0 010-9zm0 2a2.5 2.5 0 100 5 2.5 2.5 0 000-5z', link: 'https://www.instagram.com/man__9094_?igsh=dm85eDVwdWdhbzVm' }
                ].map((social) => (
                  <a
                    key={social.name}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-gray-800 hover:bg-blue-600 rounded-full flex items-center justify-center transition-colors"
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d={social.icon} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-6">Download Resume</h3>
              <a
                href="/Man_Patel_Resume.pdf"
                download
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 px-6 py-3 rounded-xl font-semibold transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download CV
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatedPage>
  );
}

function AuthForm({ title }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const endpoint = title === "Login" ? "/api/auth/login" : "/api/auth/signup";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await readResponseData(response);

      if (!response.ok) {
        throw new Error(data.error || `${title} failed.`);
      }

      setStatus({
        type: "success",
        message: data.message || `${title} successful.`,
      });

      if (title !== "Login") {
        setEmail("");
      }

      setPassword("");
    } catch (error) {
      console.error(error);
      setStatus({
        type: "error",
        message: error.message || `${title} failed.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatedPage>
      <div className="flex items-center justify-center min-h-[80vh] px-4 lg:px-8 xl:px-16">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-gray-900/60 dark:bg-gray-800/60 backdrop-blur-lg p-6 md:p-8 rounded-2xl w-full max-w-md shadow-xl"
        >
          <motion.h2
            className="text-2xl font-bold mb-6 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {title}
          </motion.h2>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <motion.input
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              type="email"
              placeholder="Email"
              className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:border-blue-500 focus:outline-none transition-colors"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            />
            <motion.input
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              type="password"
              placeholder="Password"
              className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:border-blue-500 focus:outline-none transition-colors"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            />
            <motion.button
              className="w-full bg-blue-600 py-3 rounded-xl hover:bg-blue-700 transition-colors font-semibold"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Please wait..." : title}
            </motion.button>
            {status.message && (
              <p
                className={`text-sm ${
                  status.type === "success" ? "text-green-300" : "text-red-300"
                }`}
              >
                {status.message}
              </p>
            )}
          </form>
        </motion.div>
      </div>
    </AnimatedPage>
  );
}

function Login() { return <AuthForm title="Login" />; }
function Signup() { return <AuthForm title="Sign Up" />; }

function AdminPanel() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState(() => localStorage.getItem(ADMIN_TOKEN_KEY) || "");
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [isAuthLoading, setIsAuthLoading] = useState(false);
  const [overview, setOverview] = useState({ contacts: 0, users: 0, loggedInAdmin: "" });
  const [contacts, setContacts] = useState([]);
  const [users, setUsers] = useState([]);

  const clearSession = () => {
    localStorage.removeItem(ADMIN_TOKEN_KEY);
    setToken("");
    setOverview({ contacts: 0, users: 0, loggedInAdmin: "" });
    setContacts([]);
    setUsers([]);
  };

  const loadAdminData = useCallback(async (currentToken) => {
    setIsLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const authHeaders = {
        Authorization: `Bearer ${currentToken}`,
      };
      const [overviewData, contactsData, usersData] = await Promise.all([
        apiRequest("/api/admin/overview", { headers: authHeaders }),
        apiRequest("/api/contacts", { headers: authHeaders }),
        apiRequest("/api/users", { headers: authHeaders }),
      ]);
      setOverview(overviewData);
      setContacts(contactsData);
      setUsers(usersData);
    } catch (error) {
      console.error(error);
      setStatus({
        type: "error",
        message: error.message || "Unable to load admin data.",
      });
      if (String(error.message || "").toLowerCase().includes("session")) {
        clearSession();
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!token) return;
    
    const fetchData = async () => {
      await loadAdminData(token);
    };
    
    fetchData();
  }, [token, loadAdminData]);

  const handleAdminLogin = async (event) => {
    event.preventDefault();
    setIsAuthLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const data = await apiRequest("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      localStorage.setItem(ADMIN_TOKEN_KEY, data.token);
      setToken(data.token);
      setEmail("");
      setPassword("");
      setStatus({ type: "success", message: "Admin login successful." });
    } catch (error) {
      console.error(error);
      setStatus({
        type: "error",
        message: error.message || "Admin login failed.",
      });
    } finally {
      setIsAuthLoading(false);
    }
  };

  if (!token) {
    return (
      <AnimatedPage>
        <div className="flex items-center justify-center min-h-[80vh] px-4 lg:px-8 xl:px-16">
          <div className="bg-gray-900/60 dark:bg-gray-800/60 backdrop-blur-lg p-6 md:p-8 rounded-2xl w-full max-w-md shadow-xl">
            <h2 className="text-2xl font-bold mb-6 text-center">Admin Panel Login</h2>
            <form className="space-y-4" onSubmit={handleAdminLogin}>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="Admin email"
                className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:border-blue-500 focus:outline-none transition-colors"
              />
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                placeholder="Admin password"
                className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:border-blue-500 focus:outline-none transition-colors"
              />
              <button
                className="w-full bg-blue-600 py-3 rounded-xl hover:bg-blue-700 transition-colors font-semibold"
                type="submit"
                disabled={isAuthLoading}
              >
                {isAuthLoading ? "Please wait..." : "Login as Admin"}
              </button>
              {status.message && (
                <p className={`text-sm ${status.type === "success" ? "text-green-300" : "text-red-300"}`}>
                  {status.message}
                </p>
              )}
            </form>
          </div>
        </div>
      </AnimatedPage>
    );
  }

  return (
    <AnimatedPage>
      <div className="px-4 md:px-10 lg:px-16 xl:px-24 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div>
              <h2 className="text-3xl font-bold">Admin Dashboard</h2>
              <p className="text-gray-400 text-sm">
                Logged in as: {overview.loggedInAdmin || "admin"}
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => loadAdminData(token)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm"
                disabled={isLoading}
              >
                Refresh
              </button>
              <button
                onClick={clearSession}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-sm"
              >
                Logout
              </button>
            </div>
          </div>

          {status.message && (
            <p className={`mb-4 text-sm ${status.type === "success" ? "text-green-300" : "text-red-300"}`}>
              {status.message}
            </p>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="bg-gray-900/70 border border-gray-700 rounded-xl p-5">
              <p className="text-gray-400 text-sm">Total Contacts</p>
              <p className="text-3xl font-bold mt-1">{overview.contacts}</p>
            </div>
            <div className="bg-gray-900/70 border border-gray-700 rounded-xl p-5">
              <p className="text-gray-400 text-sm">Total Users</p>
              <p className="text-3xl font-bold mt-1">{overview.users}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <div className="bg-gray-900/70 border border-gray-700 rounded-xl p-5 overflow-auto">
              <h3 className="text-lg font-semibold mb-4">Contact Messages</h3>
              <table className="w-full text-sm">
                <thead className="text-left text-gray-400 border-b border-gray-700">
                  <tr>
                    <th className="py-2 pr-2">Name</th>
                    <th className="py-2 pr-2">Email</th>
                    <th className="py-2 pr-2">Message</th>
                  </tr>
                </thead>
                <tbody>
                  {contacts.map((item) => (
                    <tr key={item.id} className="border-b border-gray-800">
                      <td className="py-2 pr-2">{item.firstName} {item.lastName}</td>
                      <td className="py-2 pr-2">{item.email}</td>
                      <td className="py-2 pr-2">{item.message}</td>
                    </tr>
                  ))}
                  {!contacts.length && (
                    <tr>
                      <td className="py-3 text-gray-500" colSpan={3}>No contacts yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="bg-gray-900/70 border border-gray-700 rounded-xl p-5 overflow-auto">
              <h3 className="text-lg font-semibold mb-4">Registered Users</h3>
              <table className="w-full text-sm">
                <thead className="text-left text-gray-400 border-b border-gray-700">
                  <tr>
                    <th className="py-2 pr-2">Email</th>
                    <th className="py-2 pr-2">Role</th>
                    <th className="py-2 pr-2">Created</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((item) => (
                    <tr key={item.id} className="border-b border-gray-800">
                      <td className="py-2 pr-2">{item.email}</td>
                      <td className="py-2 pr-2">{item.role}</td>
                      <td className="py-2 pr-2">{new Date(item.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                  {!users.length && (
                    <tr>
                      <td className="py-3 text-gray-500" colSpan={3}>No users yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </AnimatedPage>
  );
}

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
        <Route path="/admin" element={<AdminPanel />} />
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
