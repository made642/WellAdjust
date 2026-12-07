"use client";

import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";

const CLINIC_EMAIL = "welladjust@gmail.com";

export function ContactForm() {
  const [status, setStatus] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const phone = String(formData.get("phone") ?? "");
    const email = String(formData.get("email") ?? "");
    const message = String(formData.get("message") ?? "");
    const body = [
      `Hello Well Adjust Athletic Recovery and Wellness Clinic ,`,
      ``,
      message,
      ``,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`
    ].join("\n");
    window.location.href = `mailto:${CLINIC_EMAIL}?subject=${encodeURIComponent("Website enquiry")}&body=${encodeURIComponent(body)}`;
    setStatus("Your email app should open with your message ready to send. Please replace the demo clinic email before launch.");
    event.currentTarget.reset();
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          Your name
          <input name="name" autoComplete="name" placeholder="How should we address you?" required />
        </label>
        <label>
          Phone number
          <input name="phone" type="tel" autoComplete="tel" placeholder="+63 900 000 0000" required />
        </label>
      </div>
      <label>
        Email address
        <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
      </label>
      <label>
        How can we help?
        <textarea name="message" rows={4} placeholder="Tell us a little about what brings you in." required />
      </label>
      <button className="btn btn-primary form-submit" type="submit">
        Send a message <ArrowUpRight size={15} aria-hidden="true" />
      </button>
      {status && <p className="form-status" role="status"><Check size={16} aria-hidden="true" />{status}</p>}
      <p className="form-note">Your message opens in your email app. No information is stored on this website.</p>
    </form>
  );
}
