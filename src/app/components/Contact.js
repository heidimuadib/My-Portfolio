"use client";

import { useState } from "react";
import { useScrollReveal } from "../hooks";

export default function Contact() {
  const ref = useScrollReveal();
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("loading");
    setFeedback("");

    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Request failed");

      setStatus("success");
      setFeedback("Thanks — your message is on its way. I’ll get back to you soon.");
      form.reset();
    } catch {
      setStatus("error");
      setFeedback("The form could not send right now. Please email me directly instead.");
    }
  };

  return (
    <section className="section contact-section" id="contact" ref={ref} aria-labelledby="contact-title">
      <div className="contact-heading reveal">
        <p className="eyebrow">Contact</p>
        <h2 id="contact-title">Have a workflow that should be simpler?</h2>
        <p>
          Tell me what is slowing the team down, what you want to build, or where your
          tools stop talking to each other.
        </p>
        <div className="contact-direct">
          <a href="mailto:paul.bongaos.work@gmail.com">
            <span>Email</span>
            paul.bongaos.work@gmail.com
          </a>
          <a href="tel:+639944714053">
            <span>Phone</span>
            +63 994 471 4053
          </a>
          <p>
            <span>Location</span>
            Calape, Bohol · Philippines
          </p>
        </div>
      </div>

      <form className="contact-form reveal" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-field">
            <label htmlFor="name">Name</label>
            <input id="name" name="name" type="text" autoComplete="name" placeholder="Your name" maxLength={100} required />
          </div>
          <div className="form-field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" autoComplete="email" placeholder="you@company.com" maxLength={160} required />
          </div>
        </div>
        <div className="form-field">
          <label htmlFor="subject">What can I help with?</label>
          <input id="subject" name="subject" type="text" placeholder="A short project summary" maxLength={160} />
        </div>
        <div className="form-field">
          <label htmlFor="message">Project details</label>
          <textarea id="message" name="message" placeholder="The problem, the current process, and the outcome you need…" maxLength={3000} required />
        </div>
        <div className="honeypot" aria-hidden="true">
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" aria-label="Leave this field empty" />
        </div>
        <div className="form-submit">
          <button className="button button-primary" type="submit" disabled={status === "loading"}>
            {status === "loading" ? "Sending…" : "Send inquiry"}
            <span aria-hidden="true">↗</span>
          </button>
          <p className={`form-feedback${status === "error" ? " is-error" : ""}`} role="status" aria-live="polite">
            {feedback}
          </p>
        </div>
      </form>
    </section>
  );
}
