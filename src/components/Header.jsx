// src/components/Header.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "./ThemeToggle.jsx";

export default function Header({
  dark,
  setDark,
  onViewWork,
  onGallery,
  onContact,
  onNavigateGallery, // New prop added
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (callback) => {
    callback();
    setMobileOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-100 bg-light border-bottom">
        <div className="container d-flex align-items-center justify-content-between py-3">
          {/* Logo */}
          <div className="d-flex align-items-center gap-3">
            <div style={{width: 48, height:48}} className="rounded bg-gradient p-2 d-flex align-items-center justify-content-center text-white fw-bold shadow-sm">
              UX
            </div>
            <div>
              <h1 className="h6 mb-0">Danish Khan— UI/UX Designer</h1>
              <p className="small text-muted mb-0">Designing human-first digital experiences</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="d-none d-md-flex align-items-center gap-2">
            <button type="button" className="btn btn-link px-3"
              onClick={() => onViewWork()}
            >
              Work
            </button>
            <button type="button" className="btn btn-link px-3"
              onClick={() => onNavigateGallery()}
            >
              Gallery
            </button>
            <button type="button" className="btn btn-link px-3"
              onClick={() => onContact()}
            >
              Contact
            </button>

            {/* ✅ Fixed anchor tag */}
            <a href="/resume.pdf" download className="btn btn-primary ms-2">Download CV</a>

            <div className="ml-2">
              <ThemeToggle dark={dark} setDark={setDark} />
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button type="button" className="d-md-none btn btn-outline-secondary" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle Menu">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileOpen(false)} className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50 d-md-none" />

            {/* Mobile Menu */}
            <motion.nav initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 300, damping: 30 }} className="position-fixed top-0 end-0 h-100 bg-white shadow-sm zindex-modal d-md-none" style={{width: 280}}>
              <div className="d-flex flex-column h-100">
                {/* Mobile Menu Header */}
                <div className="d-flex align-items-center justify-content-between p-3 border-bottom">
                  <h2 className="text-lg font-bold">Menu</h2>
                  <button onClick={() => setMobileOpen(false)} className="btn btn-sm btn-light">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>

                {/* Mobile Menu Items */}
                <div className="d-flex flex-column gap-2 p-3 flex-grow-1">
                  <button onClick={() => handleNavClick(onViewWork)} className="btn btn-light w-100 text-start">Work</button>
                  <button onClick={() => handleNavClick(onNavigateGallery)} className="btn btn-light w-100 text-start">Gallery</button>
                  <button onClick={() => handleNavClick(onContact)} className="btn btn-light w-100 text-start">Contact</button>

                  {/* ✅ Fixed anchor tag for mobile */}
                  <a href="/Download CV.pdf" download onClick={() => setMobileOpen(false)} className="btn btn-primary w-100">Download CV</a>
                </div>

                {/* Theme Toggle at Bottom */}
                <div className="p-3 border-top mt-auto">
                  <div className="d-flex align-items-center justify-content-between">
                    <span className="small">Theme</span>
                    <ThemeToggle dark={dark} setDark={setDark} />
                  </div>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
