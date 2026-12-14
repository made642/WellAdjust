"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, CalendarDays, X } from "lucide-react";

const CLINIC_EMAIL = "welladjust@gmail..com";

type AppointmentModalProps = {
  open: boolean;
  onClose: () => void;
  initialService?: string;
};

export function AppointmentModal({ open, onClose, initialService = "" }: AppointmentModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      previousFocus?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  function submitAppointment(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const phone = String(formData.get("phone") ?? "");
    const service = String(formData.get("service") ?? "General consultation");
    const preferredTime = String(formData.get("preferredTime") ?? "Flexible");
    const body = [
      `Hello Well Adjust Athletic Recovery and Wellness Clinic, I'd like to request an appointment.`,
      ``,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service: ${service}`,
      `Preferred date/time: ${preferredTime}`
    ].join("\n");
    window.location.href = `mailto:${CLINIC_EMAIL}?subject=${encodeURIComponent("Appointment request")}&body=${encodeURIComponent(body)}`;
    setMessage("Your email app should open with this request ready to send. Please replace the demo clinic email before launch.");
    event.currentTarget.reset();
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <div
        className="appointment-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="appointment-title"
        tabIndex={-1}
        ref={dialogRef}
      >
        <button className="modal-close icon-button" type="button" onClick={onClose} aria-label="Close appointment form">
          <X size={19} />
        </button>
        <span className="modal-icon"><CalendarDays size={23} aria-hidden="true" /></span>
        <span className="section-kicker">Your next step</span>
        <h2 id="appointment-title">Let&apos;s find your balance.</h2>
        <p className="modal-intro">Share a few details and our team will be in touch to confirm your visit.</p>
        <form className="appointment-form" onSubmit={submitAppointment}>
          <label>
            Your name
            <input name="name" autoComplete="name" placeholder="Full name" required />
          </label>
          <label>
            Phone number
            <input name="phone" type="tel" autoComplete="tel" placeholder="+63 900 000 0000" required />
          </label>
          <label>
            Service
            <select name="service" defaultValue={initialService || "General consultation"}>
              <option>General consultation</option>
              <option>Bone Alignment</option>
              <option>Chiropractic Adjustment</option>
              <option>Ventosa Therapy</option>
              <option>Natural Therapy</option>
              <option>Back Pain Treatment</option>
              <option>Neck Pain Relief</option>
              <option>Muscle Recovery Therapy</option>
              <option>Joint Mobility Treatment</option>
            </select>
          </label>
          <label>
            Preferred date &amp; time
            <input name="preferredTime" type="datetime-local" />
          </label>
          <button className="btn btn-primary modal-submit" type="submit">
            Request appointment <ArrowUpRight size={15} aria-hidden="true" />
          </button>
          {message && <p className="form-status" role="status">{message}</p>}
        </form>
        <p className="demo-note">No online booking backend is connected. This request is prepared in your email app.</p>
      </div>
    </div>
  );
}
