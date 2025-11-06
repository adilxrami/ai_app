import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import EmailSender from "./EmailSender";
import ScraperPage from "./ScraperPage";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-[#0f0f0a] via-[#1b1305] to-[#2c1d07] text-white">
        {/* 🌅 Header / Navbar */}
        <nav className="backdrop-blur-xl bg-white/10 border-b border-amber-200/20 text-amber-300 p-4 flex items-center justify-center gap-6 shadow-md">
          <Link
            to="/"
            className="hover:text-amber-400 transition-colors duration-300 font-medium"
          >
            📧 Email Sender
          </Link>
          <span className="text-gray-500">|</span>
          <Link
            to="/scraper"
            className="hover:text-amber-400 transition-colors duration-300 font-medium"
          >
            🔍 Email Scraper
          </Link>
        </nav>

        {/* 🧩 Page Content */}
        <div className="p-6">
          <Routes>
            <Route path="/" element={<EmailSender />} />
            <Route path="/scraper" element={<ScraperPage />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
