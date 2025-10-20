// src/App.jsx
import React, { useEffect, useMemo, useState, useRef } from "react";
import { AnimatePresence } from "framer-motion";

import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import ProjectCard from "./components/ProjectCard.jsx";
import CaseModal from "./components/CaseModel.jsx";
import ContactCard from "./components/ContactCard.jsx";
import ContactForm from "./components/ContactForm.jsx";
import Toast from "./components/Toast.jsx";
import Gallery from "./components/Gallery.jsx";

// Simple Router Components
function Router({ currentPath, children }) {
  const routes = React.Children.toArray(children);
  const route = routes.find(child => child.props.path === currentPath);
  return route || null;
}

function Route({ children }) {
  return <>{children}</>;
}

// Gallery Page Component
function GalleryPage({ dark, setDark, onNavigateHome }) {
  return (
    <div className="min-vh-100">
      <header className="sticky-top bg-light border-bottom">
        <div className="container d-flex align-items-center justify-content-between py-3">
          <button onClick={onNavigateHome} className="d-flex align-items-center gap-3 btn btn-link p-0">
            <div style={{width:48, height:48}} className="rounded bg-gradient d-flex align-items-center justify-content-center text-white fw-bold">UX</div>
            <div>
              <h1 className="h6 mb-0">Danish Khan— UI/UX Designer</h1>
              <p className="small text-muted mb-0">Designing human-first digital experiences</p>
            </div>
          </button>
          <div className="btn btn-outline-secondary" onClick={() => setDark(!dark)}>{dark ? '☀️' : '🌙'}</div>
        </div>
      </header>
      <main className="container py-4">
        <h3 className="h3 text-center mb-4">Gallery</h3>
        <Gallery />
      </main>
      <footer className="text-center text-muted small py-3">
        © {new Date().getFullYear()} Danish Khan • Built with ❤
      </footer>
    </div>
  );
}

export default function App() {
  const [dark, setDark] = useState(() => {
    try {
      const saved = typeof window !== "undefined" && localStorage.getItem("uiux-theme");
      if (saved) return saved === "dark";
      return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    } catch (e) {
      return false;
    }
  });

  const [currentPath, setCurrentPath] = useState('/'); // New state for routing

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("uiux-theme", dark ? "dark" : "light");
    } catch (e) {}
  }, [dark]);

  const projects = useMemo(() => [
    {
      id: 1,
      title: "E‑Comm Redesign",
      role: "Lead UX Designer",
      summary: "Redesigned checkout and product pages to improve conversions.",
      images: ["https://via.placeholder.com/1200x700?text=Case+1"],
      details: "Research, prototyping, usability testing, hi‑fi UI components, and design system tokens.",
    },
    {
      id: 2,
      title: "Analytics Dashboard",
      role: "Product & UX",
      summary: "Simplified complex data and created customizable dashboards.",
      images: ["https://via.placeholder.com/1200x700?text=Case+2"],
      details: "Data visualization, accessibility improvements, component library.",
    },
    {
      id: 3,
      title: "Mobile Flow Revamp",
      role: "Interaction Designer",
      summary: "Reduced onboarding dropoff by 40% with progressive disclosure.",
      images: ["https://via.placeholder.com/1200x700?text=Case+3"],
      details: "Microinteractions, user flows, and high-fidelity prototypes.",
    },
  ], []);

  const [selectedCase, setSelectedCase] = useState(null);
  const [toast, setToast] = useState(null);

  const workRef = useRef(null);
  const galleryRef = useRef(null);
  const contactRef = useRef(null);

  function scrollTo(ref) {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // Navigation functions
  const navigateToGallery = () => setCurrentPath('/gallery');
  const navigateToHome = () => setCurrentPath('/');

  return (
    <Router currentPath={currentPath}>
      <Route path="/">
        <div className="min-vh-100">
          <Header
            dark={dark}
            setDark={setDark}
            onViewWork={() => scrollTo(workRef)}
            onGallery={() => scrollTo(galleryRef)}
            onContact={() => scrollTo(contactRef)}
            onNavigateGallery={navigateToGallery}
          />

          <main className="container py-4">
            <Hero onViewWork={() => scrollTo(workRef)} />

            <section ref={workRef} className="mt-5">
              <h3 className="h3 text-center mb-4">Selected Case Studies</h3>
              <div className="row g-4">
                {projects.map((p) => (
                  <div key={p.id} className="col-12 col-md-6 col-lg-4">
                    <ProjectCard project={p} onOpen={() => setSelectedCase(p)} />
                  </div>
                ))}
              </div>
            </section>

            <section ref={galleryRef} className="mt-5">
              <h3 className="h3 text-center mb-4">Gallery</h3>
              <Gallery />
            </section>

            <section ref={contactRef} className="mt-5">
              <h3 className="h3 text-center mb-4">Contact Me</h3>
              <div className="row g-4">
                <div className="col-12 col-md-6">
                  <ContactCard setToast={setToast} />
                </div>
                <div className="col-12 col-md-6">
                  <ContactForm setToast={setToast} />
                </div>
              </div>
            </section>

            <footer className="mt-5 text-center text-muted small">
              © {new Date().getFullYear()} TrickyWeb • Built with ❤
            </footer>
          </main>

          <AnimatePresence>{selectedCase && <CaseModal project={selectedCase} onClose={() => setSelectedCase(null)} />}</AnimatePresence>
          <AnimatePresence>{toast && <Toast message={toast} onClose={() => setToast(null)} />}</AnimatePresence>
        </div>
      </Route>
      <Route path="/gallery">
        <GalleryPage dark={dark} setDark={setDark} onNavigateHome={navigateToHome} />
      </Route>
    </Router>
  );
}