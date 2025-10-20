import React, { useState } from "react";
import { Send } from "lucide-react";

export default function ContactForm({ setToast }) {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function onSubmit(e) {
    e.preventDefault();
    try {
      setToast?.("Message sent successfully!");
    } catch (err) {}
    setEmail("");
    setMessage("");
  }

  return (
    <form onSubmit={onSubmit} className="outline-card h-100">
      <div>
        <h4 className="mb-2">Email</h4>
        <p className="muted-text">Available for freelance and full-time product roles. I love working on discovery, prototyping, and building design systems.</p>

        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email</label>
          <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="form-control form-control-dark" />
        </div>

        <div className="mb-3">
          <label htmlFor="message" className="form-label">Message</label>
          <textarea id="message" value={message} onChange={(e) => setMessage(e.target.value)} required className="form-control form-control-dark" rows={6} />
        </div>

        <button type="submit" className="btn btn-gradient w-100 d-flex align-items-center justify-content-center">
          <Send size={18} className="me-2" />
          Send Message
        </button>
      </div>
    </form>
  );
}
