import React from "react";
import { motion } from "framer-motion";
import { FaFigma,  FaReact, FaSketch, FaPenNib, FaTools } from "react-icons/fa";
import { SiAdobephotoshop, SiAdobexd, SiAdobeillustrator, SiCanva, SiFramer, SiBlender, SiMiro } from "react-icons/si";

export default function Hero({ onViewWork }) {
  const tools = [
    { name: "Figma", icon: <FaFigma className="text-danger" /> },
    { name: "Adobe XD", icon: <SiAdobexd className="text-primary" /> },
    { name: "Photoshop", icon: <SiAdobephotoshop className="text-primary" /> },
    { name: "Illustrator", icon: <SiAdobeillustrator className="text-warning" /> },
    { name: "Canva", icon: <SiCanva className="text-info" /> },
    { name: "Framer", icon: <SiFramer className="text-primary" /> },
    { name: "React", icon: <FaReact className="text-info" /> },
    { name: "Sketch", icon: <FaSketch className="text-warning" /> },
    { name: "Blender", icon: <SiBlender className="text-warning" /> },
    { name: "Miro", icon: <SiMiro className="text-warning" /> },
  ];

  return (
  <section className="mt-4">
      {/* ---- HERO CONTENT ---- */}
      <div className="row g-4 align-items-center">
        <motion.div className="col-md-8"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          
        >
          <h2 className="display-title">
            Hi, I’m a product-focused UI/UX designer building usable, delightful digital products.
          </h2>
          <p className="muted-text fs-5">
            I craft interfaces and experiences grounded in user research, iterative prototyping, and measurable outcomes.
            I work across web and mobile with a focus on clarity, accessibility, and design systems.
          </p>
          <div className="d-flex gap-3 flex-wrap">
            <button onClick={onViewWork} className="btn btn-lg btn-gradient">View Work</button>
            <a href="#contact" className="btn btn-outline-light btn-lg">Lets Talk</a>
          </div>
        </motion.div>

        <motion.div className="col-md-4"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          
        >
          <div className="glass-card p-3 h-100 profile-card">
            <div className="card-media" style={{height: '18rem', background: 'linear-gradient(135deg,#0f172a,#0b1220)'}}>
              <img src="https://via.placeholder.com/600x400?text=Profile" alt="profile" className="w-100 h-100 object-cover" />
            </div>
            <div className="mt-3 text-center px-2">
              <h3 className="h5 mb-0">TrickyWeb</h3>
              <p className="muted-text small mb-2">Senior UI/UX Designer — Product & Interaction</p>
              <div className="d-flex gap-2 justify-content-center mt-2 flex-wrap">
                <span className="badge bg-light text-dark border">Figma</span>
                <span className="badge bg-light text-dark border">React</span>
                <span className="badge bg-light text-dark border">Design Systems</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ---- INFINITE SCROLLING SLIDER ---- */}
      <div className="mt-5 overflow-hidden position-relative">
        <motion.div className="d-flex gap-3 flex-nowrap"
          animate={{ x: ["0%", "-100%"] }}
          transition={{
            repeat: Infinity,
            duration: 25,
            ease: "linear",
          }}
        >
          {[...tools, ...tools].map((tool, index) => (
            <div key={index} className="card d-flex align-items-center justify-content-center text-dark small px-3 py-2 shadow-sm me-2" style={{minWidth: 150}}>
              <div className="d-flex align-items-center gap-2">
                {tool.icon}
                <span>{tool.name}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
