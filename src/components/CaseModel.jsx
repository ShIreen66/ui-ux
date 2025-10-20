import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function CaseModal({ project, onClose }) {
  const overlayRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const focusable = overlayRef.current?.querySelectorAll('a,button,[tabindex]:not([tabindex="-1"])') || [];
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      }
    }
    document.addEventListener("keydown", onKey);
    setTimeout(() => closeRef.current?.focus(), 0);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div className="position-fixed inset-0 z-50 d-flex align-items-center justify-content-center p-3"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="position-absolute top-0 start-0 w-100 h-100" style={{background: 'rgba(0,0,0,0.4)'}} onClick={onClose} aria-hidden />
      <motion.div ref={overlayRef} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} transition={{ duration: 0.25 }} className="card mx-auto" style={{maxWidth: '900px', width: '100%'}} role="dialog" aria-modal="true" aria-label={`${project.title} case study`}>
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-start flex-wrap gap-3">
            <div>
              <h3 className="h4">{project.title}</h3>
              <div className="small text-muted mt-1">{project.role}</div>
            </div>
            <div className="d-flex gap-2">
              <a href="/Download CV.pdf" download className="btn btn-outline-secondary btn-sm">Download Brief</a>
              <button ref={closeRef} onClick={onClose} className="btn btn-secondary btn-sm">Close</button>
            </div>
          </div>

          <div className="row mt-3 g-3">
            <div className="col-lg-6">
              <img src={project.images[0]} alt="case" className="img-fluid rounded" style={{height: '14rem', objectFit: 'cover', width: '100%'}} />
              <p className="mt-2 small text-muted">{project.summary}</p>
            </div>
            <div className="col-lg-6">
              <h5>Overview</h5>
              <p className="small text-muted">{project.details}</p>
              <h5>Process</h5>
              <ul>
                <li>User research & interviews</li>
                <li>Information architecture</li>
                <li>Wireframes & prototypes</li>
                <li>Usability testing & iterations</li>
              </ul>
              <div>
                <h5>Outcome</h5>
                <p className="small text-muted mt-1">Improved metrics and delivered a polished design system for the product team.</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
