import React, { useEffect } from "react";
import { motion } from "framer-motion";

export default function ThemeToggle({ dark, setDark }) {
  useEffect(() => {
    // Apply dark class to <body> only
    document.body.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <button
      aria-label="Toggle dark mode"
      onClick={() => setDark(d => !d)}
      className="btn btn-sm btn-outline-secondary"
    >
      <motion.div animate={{ rotate: dark ? 40 : 0 }} transition={{ type: "spring", stiffness: 300 }}>
        {dark ? (
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
            <path d="M17.293 13.293a8 8 0 11-10.586-10.586A8 8 0 0017.293 13.293z" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zM4.221 5.636a1 1 0 011.415 0l.707.707a1 1 0 11-1.414 1.414l-.708-.707a1 1 0 010-1.414zM2 10a1 1 0 011-1h1a1 1 0 110 2H3a1 1 0 01-1-1zM4.221 14.364a1 1 0 010-1.414l.708-.707a1 1 0 011.414 1.414l-.707.707a1 1 0 01-1.415 0zM10 16a1 1 0 011-1v1a1 1 0 11-2 0v-1a1 1 0 011 1z" />
          </svg>
        )}
      </motion.div>
    </button>
  );
}
