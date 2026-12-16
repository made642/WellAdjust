export const bookingPageUrl =
  "https://calendar.google.com/calendar/appointments/schedules/AcZssZ0dO4xNXTOV2XgFgIh09PxIFhiSBC3JUowA9UoZED9G-kE6-OGvZxPQEJ0fpdwXTeh4ehBPLptR";

export function BookingPage() {
  return (
    <section className="booking-section section-wrap" id="booking">
      <div className="booking-heading">
        <span className="section-kicker">Schedule your visit</span>
        <h2 className="section-heading">Choose a time that <span className="gold-text">works for you.</span></h2>
        <p>View current availability and book directly through Google Calendar.</p>
      </div>
      <div className="booking-frame">
        <iframe
          src={bookingPageUrl}
          title="Well Adjust Athletic Recovery and Wellness Clinic appointment availability"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
      <p className="booking-fallback">
        If the booking calendar does not appear, <a href={bookingPageUrl} target="_blank" rel="noreferrer">open the booking page directly</a>.
      </p>
    </section>
  );
}
