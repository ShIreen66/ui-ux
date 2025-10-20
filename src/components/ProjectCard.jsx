import React from "react";
import { motion } from "framer-motion";

export default function ProjectCard({ project, onOpen }) {
  return (
    <motion.div whileHover={{ y: -6, scale: 1.02 }} className="outline-card h-100 cursor-pointer" onClick={onOpen}>
      <div className="card-media mb-3" style={{height: '12rem'}}>
        <img src={project.images[0]} alt={project.title} className="w-100 h-100 object-cover" />
      </div>
      <div className="px-2 pb-3">
        <h5 className="mb-1">{project.title}</h5>
        <p className="muted-text small mb-2">{project.summary}</p>
        <p className="muted-text small">{project.role}</p>
      </div>
    </motion.div>
  );
}
