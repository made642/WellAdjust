"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";

export const bookingPageUrl =
  "https://calendar.google.com/calendar/appointments/schedules/AcZssZ0dO4xNXTOV2XgFgIh09PxIFhiSBC3JUowA9UoZED9G-kE6-OGvZxPQEJ0fpdwXTeh4ehBPLptR";

type BookingPageProps = {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
};

export function BookingPage({ open, onOpen, onClose }: BookingPageProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [open, onClose]);

  return (
    <>
      <section className="booking-section section-wrap" id="booking">
        <div className="booking-heading">
          <span className="section-kicker">Schedule your visit</span>
          <h2 className="section-heading">Choose a time that <span className="gold-text">works for you.</span></h2>
          <p>View current availability and book directly through Google Calendar. Confirmed bookings are removed from available times.</p>
          <button className="btn btn-primary" type="button" onClick={onOpen}>
            Book now <ArrowUpRight size={16} aria-hidden="true" />
          </button>
        </div>
        <p className="booking-fallback">
          Prefer to book directly? <a href={bookingPageUrl} target="_blank" rel="noreferrer">Open the Google booking page</a>.
        </p>
      </section>

      {open && (
        <div
          className="booking-modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <div
            className="booking-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-modal-title"
            tabIndex={-1}
            ref={dialogRef}
          >
            <div className="booking-modal-header">
              <div>
                <span className="section-kicker">Schedule your visit</span>
                <h2 id="booking-modal-title">Book an appointment</h2>
              </div>
              <button className="icon-button" type="button" onClick={onClose} aria-label="Close booking calendar">
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <div className="booking-modal-frame">
              <iframe
                src={bookingPageUrl}
                title="Well Adjust Athletic Recovery and Wellness Clinic appointment availability"
                allow="payment"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
            <p className="booking-fallback">
              If the calendar does not load, <a href={bookingPageUrl} target="_blank" rel="noreferrer">open the Google booking page directly</a>.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
