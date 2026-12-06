"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

const testimonials = [
  "Excellent treatment and professional service. My back pain improved significantly.",
  "The ventosa therapy helped me recover faster and feel more relaxed.",
  "Highly recommended for anyone seeking natural healing and proper body alignment."
];

export function TestimonialSlider() {
  const [active, setActive] = useState(0);
  const changeSlide = (direction: number) => {
    setActive((current) => (current + direction + testimonials.length) % testimonials.length);
  };

  return (
    <div className="testimonial-slider" aria-roledescription="carousel" aria-label="Patient testimonials">
      <div className="testimonial-quote-mark"><Quote size={31} aria-hidden="true" /></div>
      <div className="testimonial-stars" aria-label="5 out of 5 stars">
        {Array.from({ length: 5 }, (_, index) => <Star key={index} size={15} fill="currentColor" aria-hidden="true" />)}
      </div>
      <p className="testimonial-quote" aria-live="polite">&ldquo;{testimonials[active]}&rdquo;</p>
      <p className="testimonial-attribution">A WellAdjust client <span>·</span> Verified patient</p>
      <div className="testimonial-controls">
        <button className="icon-button" type="button" onClick={() => changeSlide(-1)} aria-label="Previous testimonial">
          <ChevronLeft size={19} />
        </button>
        <div className="testimonial-dots" role="group" aria-label="Select a testimonial">
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial}
              type="button"
              className={index === active ? "is-active" : ""}
              aria-label={`Show testimonial ${index + 1}`}
              aria-pressed={index === active}
              onClick={() => setActive(index)}
            />
          ))}
        </div>
        <button className="icon-button" type="button" onClick={() => changeSlide(1)} aria-label="Next testimonial">
          <ChevronRight size={19} />
        </button>
      </div>
    </div>
  );
}
