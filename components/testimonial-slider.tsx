"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

const testimonials = [
  "I came to this clinic at a time when I was struggling with severe back pain, to the extent that a simple walk can be a big challenge. The pain affected not only my physical movements but also my everyday activities. Desperate to find relief, I came across Well Adjust Athletic Recovery and Wellness Clinic. From the moment I received my first treatment, I knew I was in good hands. Today, I am grateful for the improvement I've experienced. Being able to move around and walk with so much more ease is something I no longer take for granted. This clinic did more than help me manage my back pain. They helped me regain my confidence, independence, and appreciation for the simple things in life. I came here barely able to walk, but I leave with a renewed appreciation for every step I can take. I sincerely recommend Well Adjust Athletic Recovery and Wellness Clinic to anyone struggling with back pain.",
  "Highly recommended! ⭐️ Well Adjust Athletic Recovery and Wellness Clinic provides excellent care and professional service. Their approach is knowledgeable, personalized, and focused on helping clients recover, move better, and perform at their best. If you’re looking for quality athletic recovery and wellness services, I definitely recommend Well Adjust! 💪",
  "Very accomodative and proffessional, and legit, we visited yesterday, my daugther has TMJ and been to other chiro practitioner, sadly nag create ng trauma sa anak ko,. 😅 Dito kay sir jeff naging panatag at naging tiwala sya and for just one session palang may malaking naging improvement na.. Maraming salamat sir di kami nagkamali ng nilapitan, God bless po and more power👏👏👏.",
  "The session is great I'm looking forward to my next session thank you 👌",
  "My husband enjoyed the treatment and his left frozen shoulder was gone. He felt it better. Will definitely do the next session. Best to recommend! Kudos",
  "Years in Back Pain, i visited Well Adjust and all pains are gone. Hindi na talaga ako makatayo ng matagal, hirap lumakad. Thanks you  kuya Jeff. God bless and more power",
  "⭐️⭐️⭐️⭐️⭐️ been suffering from hip and shoulder sharp pains from a bike crash for months. Si sir jeffrey lang ang nakapagtanggal. sobrang sulit! sobrang solid! very accomodating and professional. i am scheduled to come back for a follow up session next month. looking forward to it.",
  "my shoulder pain is gone thank you well adjust. best price in the market very friendly staff will come back soon",
];

export const testimonialCount = testimonials.length;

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
      <p className="testimonial-attribution">A Well Adjust Athletic Recovery and Wellness Clinic client <span>·</span> Verified patient</p>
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
