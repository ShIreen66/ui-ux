import React from "react";
import { Mail, Figma, Linkedin } from "lucide-react";

export default function ContactCard({ setToast }) {
  return (
    <div className="glass-card p-3 h-100">
      <div>
        <h4 className="mb-2">Available for freelance and full-time product roles.</h4>
        <p className="muted-text">I love working on discovery, prototyping, and building design systems.</p>

        <a href="mailto:hello@trickyweb.com" className="btn btn-gradient w-100 d-flex align-items-center justify-content-center mt-3 text-white">
          <Mail size={18} />
          <span className="ms-2">hello@trickyweb.com</span>
        </a>

        <div className="row mt-3 g-2">
          <div className="col-6">
            <a href="#" className="btn btn-light w-100 d-flex align-items-center">
              <Figma size={16} />
              <span className="ms-2">Figma: @trickyweb</span>
            </a>
          </div>
          <div className="col-6">
            <a href="#" className="btn btn-light w-100 d-flex align-items-center">
              <Linkedin size={16} />
              <span className="ms-2">LinkedIn: /trickyweb</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
