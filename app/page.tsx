"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Bone,
  Check,
  ChevronDown,
  HeartPulse,
  Leaf,
  Mail,
  MoveUpRight,
  Search,
  ShieldCheck,
  Sparkles,
  Wind,
  Accessibility,
  Dumbbell,
  HandHeart,
  PersonStanding,
  Stethoscope
} from "lucide-react";
import { AppointmentModal } from "@/components/appointment-modal";
import { ContactForm } from "@/components/contact-form";
import { ServiceCard, type ClinicService } from "@/components/service-card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TestimonialSlider, testimonialCount } from "@/components/testimonial-slider";

const services: ClinicService[] = [
  {
    title: "Bonesetting",
    description: "Traditional bonesetting focused on alignment, mobility, and your recovery goals.",
    category: "Alignment",
    icon: Bone
  },
  {
    title: "Acupuncture",
    description: "Acupuncture care tailored to your needs as part of a natural medicine and recovery approach.",
    category: "Recovery",
    icon: Activity
  },
  {
    title: "TMJ Disorder Relief",
    description: "Care focused on supporting jaw comfort and function for people with TMJ-related concerns.",
    category: "Relief",
    icon: Stethoscope
  },
  {
    title: "Sciatica Relief",
    description: "Personalized support for sciatica-related discomfort and mobility.",
    category: "Relief",
    icon: PersonStanding
  },
  {
    title: "Ventosa Therapy",
    description: "Traditional cupping therapy designed to support relaxation and muscle recovery.",
    category: "Recovery",
    icon: Wind
  },
  {
    title: "Natural Medicine Therapy",
    description: "Natural approaches to support wellbeing and recovery for athletes and the public.",
    category: "Recovery",
    icon: Leaf
  },
  {
    title: "Athletic Recovery Therapy",
    description: "Recovery-focused care to support movement and comfort after training or everyday activity.",
    category: "Recovery",
    icon: Dumbbell
  },
  {
    title: "Joint Mobility Treatment",
    description: "Movement-focused care that supports joint comfort, flexibility, and daily function.",
    category: "Alignment",
    icon: Accessibility
  }
];

const reasons = [
  {
    title: "Care that listens",
    description: "We begin with your story, your goals, and what feeling better means to you.",
    icon: HandHeart
  },
  {
    title: "A thoughtful approach",
    description: "Your care plan is shaped around your comfort, needs, and personal progress.",
    icon: ShieldCheck
  },
  {
    title: "Whole-person wellness",
    description: "We look beyond a single symptom to support balance and movement in daily life.",
    icon: HeartPulse
  },
  {
    title: "A calm place to heal",
    description: "A welcoming, considered environment gives you room to relax and reset.",
    icon: Sparkles
  }
];

const faqs = [
  {
    question: "What happens at my first appointment?",
    answer: "We begin with a free assessment and diagnosis, discuss your concerns and options, and talk through each procedure before anything begins."
  },
  {
    question: "Do I need to prepare for a session?",
    answer: "Wear comfortable clothing and bring any relevant notes or reports you would like to discuss. If you have questions about a specific service, contact us before booking."
  },
  {
    question: "Which treatment is right for me?",
    answer: "The best starting point depends on your needs and health history. Our team can help you understand your options during an initial consultation."
  },
  {
    question: "Can I book online?",
    answer: "Use the appointment request form to prepare an email for our team. This demo website does not process or store bookings; your visit is confirmed directly with the clinic."
  }
];

const filters = ["All", "Alignment", "Relief", "Recovery"] as const;
type ServiceFilter = (typeof filters)[number];

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");
  const [filter, setFilter] = useState<ServiceFilter>("All");
  const [search, setSearch] = useState("");
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const visibleServices = useMemo(() => {
    const query = search.trim().toLowerCase();
    return services.filter((service) => {
      const matchesFilter = filter === "All" || service.category === filter;
      const matchesSearch = !query || `${service.title} ${service.description} ${service.category}`.toLowerCase().includes(query);
      return matchesFilter && matchesSearch;
    });
  }, [filter, search]);

  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12 }
    );
    revealElements.forEach((element) => observer.observe(element));

    const onScroll = () => setShowScrollTop(window.scrollY > 560);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  function openAppointment(service = "") {
    setSelectedService(service);
    setModalOpen(true);
  }

  return (
    <div className="page-shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader onBook={() => openAppointment()} />
      <main id="main">
        <section className="hero-section" id="home">
          <div
            className="hero-visual"
            role="img"
            aria-label="Serene, warmly lit wellness treatment room"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=2200&q=85')" }}
          />
          <div className="hero-scrim" />
          <div className="hero-inner section-wrap">
            <motion.div
              className="hero-copy"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: "easeOut" }}
            >
              <span className="hero-eyebrow"><span /> NATURAL CARE. A MORE BALANCED YOU.</span>
              <h1>Restore Balance,<br />Relieve Pain,<br /><em>Live Better.</em></h1>
              <p>A natural medicine and recovery clinic for athletes and the public, specializing in bonesetting, acupuncture, TMJ disorder relief, and sciatica care.</p>
              <div className="hero-actions">
                <button className="btn btn-primary" type="button" onClick={() => openAppointment()}>
                  Book your appointment <ArrowUpRight size={16} aria-hidden="true" />
                </button>
                <a className="hero-secondary-link" href="#services">Explore our services <ArrowDown size={15} aria-hidden="true" /></a>
              </div>
              <div className="hero-trust">
                <div className="trust-avatars" aria-hidden="true"><span>W</span><span>A</span><span>+</span></div>
                <p><strong>Care with intention</strong><br />A personal approach to better movement</p>
              </div>
            </motion.div>
            <div className="hero-side-note"><span>01</span> A calmer path to feeling well</div>
          </div>
          <div className="hero-bottom-bar section-wrap">
            <span>WELLNESS, ROOTED IN CARE</span>
            <span className="hero-scroll"><span /> SCROLL TO EXPLORE</span>
            <span>EST. FOR YOUR WELLBEING</span>
          </div>
        </section>

        <section className="intro-strip" aria-label="Clinic highlights">
          <div className="section-wrap intro-strip-inner">
            <p><span>01</span> Free assessment &amp; diagnosis</p>
            <p><span>02</span> Discussion before every procedure</p>
            <p><span>03</span> By appointment · Open daily</p>
          </div>
        </section>

        <section className="about-section section-wrap" id="about">
          <div className="about-visual reveal">
            <div className="about-image" role="img" aria-label="Quiet wellness studio with soft natural light" />
            <div className="about-image-caption"><span className="caption-line" /> A space to pause, reset, and feel cared for.</div>
            <div className="about-stamp"><span>YOUR</span><strong>Wellness</strong><span>JOURNEY</span></div>
          </div>
          <div className="about-copy reveal">
            <span className="section-kicker">About WellAdjust</span>
            <h2 className="section-heading">Care that sees the <span className="gold-text">whole you.</span></h2>
            <p className="section-copy">Well Adjust Athletic Recovery and Wellness Clinic provides natural medicine and recovery care for athletes and the public. We specialize in bonesetting, acupuncture, TMJ disorder relief, and sciatica care.</p>
            <p className="about-support-copy">Every visit starts with a free assessment and diagnosis. We discuss your concerns and explain each procedure before beginning, so you can make an informed decision about your care.</p>
            <div className="mission-vision">
              <div><span>OUR MISSION</span><p>To make thoughtful, accessible care part of a more comfortable, confident everyday life.</p></div>
              <div><span>OUR VISION</span><p>A community where people feel supported in moving well and living with balance.</p></div>
            </div>
            <a className="text-link about-link" href="#contact">Get to know us <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
        </section>

        <section className="why-section">
          <div className="section-wrap">
            <div className="why-heading reveal">
              <div>
                <span className="section-kicker">The WellAdjust difference</span>
                <h2 className="section-heading">A little more <span className="gold-text">care in every detail.</span></h2>
              </div>
              <p>From your first hello to every visit after, we make space for the person behind the pain.</p>
            </div>
            <div className="reason-grid">
              {reasons.map(({ title, description, icon: Icon }, index) => (
                <article className="reason-card reveal" key={title}>
                  <span className="reason-index">0{index + 1}</span>
                  <Icon size={25} strokeWidth={1.5} className="reason-icon" aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="services-section section-wrap" id="services">
          <div className="services-heading reveal">
            <div>
              <span className="section-kicker">How we can help</span>
              <h2 className="section-heading">Feel better, <span className="gold-text">your way.</span></h2>
              <p className="section-copy">Explore natural medicine and recovery services for athletes and the public, including bonesetting, acupuncture, TMJ disorder relief, and sciatica care.</p>
            </div>
            <button className="btn btn-outline services-book" type="button" onClick={() => openAppointment()}>
              Find your starting point <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </div>
          <div className="service-tools reveal">
            <div className="service-filters" role="group" aria-label="Filter services">
              {filters.map((item) => (
                <button
                  type="button"
                  key={item}
                  className={filter === item ? "filter-chip is-selected" : "filter-chip"}
                  onClick={() => setFilter(item)}
                  aria-pressed={filter === item}
                >
                  {item === "All" ? "All services" : item}
                </button>
              ))}
            </div>
            <label className="service-search">
              <Search size={16} aria-hidden="true" />
              <span className="sr-only">Search services</span>
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search a service" />
            </label>
          </div>
          <div className="service-grid">
            {visibleServices.map((service, index) => (
              <div className="reveal" key={service.title} style={{ transitionDelay: `${(index % 4) * 70}ms` }}>
                <ServiceCard service={service} onLearnMore={(selected) => openAppointment(selected.title)} />
              </div>
            ))}
          </div>
          {visibleServices.length === 0 && (
            <p className="no-services" role="status">No services match that search. Try another term or choose a different category.</p>
          )}
          <p className="care-note"><ShieldCheck size={16} aria-hidden="true" /> Free assessment &amp; diagnosis, with discussion before every procedure.</p>
        </section>

        <section className="testimonial-section" id="testimonials">
          <div className="testimonial-layout section-wrap">
            <div className="testimonial-intro reveal">
              <span className="section-kicker">Kind words</span>
              <h2 className="section-heading">The best measure is <span className="gold-text">how you feel.</span></h2>
              <p>Real experiences from people who chose to make their wellbeing a priority.</p>
              <div className="testimonial-count"><span>{String(testimonialCount).padStart(2, "0")}</span> STORIES OF FEELING BETTER</div>
            </div>
            <div className="reveal"><TestimonialSlider /></div>
          </div>
          <div className="testimonial-bottom section-wrap"><span>CARE THAT MOVES WITH YOU</span><span>WELLADJUST · WELLNESS CLINIC</span></div>
        </section>

        <section className="faq-section section-wrap">
          <div className="faq-intro reveal">
            <span className="section-kicker">Good to know</span>
            <h2 className="section-heading">A few things you <span className="gold-text">might be wondering.</span></h2>
            <p className="section-copy">If you have more questions, we&apos;re happy to help you find the right information.</p>
            <a className="text-link" href="#contact">Ask us directly <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
          <div className="faq-list reveal">
            {faqs.map((faq, index) => (
              <div className={`faq-item${activeFaq === index ? " is-open" : ""}`} key={faq.question}>
                <button
                  type="button"
                  className="faq-question"
                  aria-expanded={activeFaq === index}
                  aria-controls={`faq-answer-${index}`}
                  onClick={() => setActiveFaq((active) => active === index ? null : index)}
                >
                  <span><small>0{index + 1}</small>{faq.question}</span>
                  <ChevronDown size={18} aria-hidden="true" />
                </button>
                <div className="faq-answer" id={`faq-answer-${index}`} hidden={activeFaq !== index}>
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-wrap">
            <div className="contact-heading reveal">
              <span className="section-kicker">We&apos;re here for you</span>
              <h2 className="section-heading">Let&apos;s make room for <span className="gold-text">feeling better.</span></h2>
              <p>Tell us what you need. We&apos;ll help you find a thoughtful place to start.</p>
            </div>
            <div className="contact-grid">
              <div className="contact-details reveal">
                <div className="contact-detail">
                  <span className="contact-detail-icon"><MoveUpRight size={19} aria-hidden="true" /></span>
                  <div><h3>Come by</h3><p>3974 Kaunlaran St., Karangalan Village<br />Manggahan, Pasig</p><a href="https://www.google.com/maps/search/?api=1&query=3974+Kaunlaran+St.+Karangalan+Village+Manggahan+Pasig" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={13} /></a></div>
                </div>
                <div className="contact-detail">
                  <span className="contact-detail-icon"><Activity size={19} aria-hidden="true" /></span>
                  <div><h3>Give us a call</h3><p>We&apos;re happy to answer your questions.</p><a href="tel:+639566451283">+63 956 645 1283 <ArrowUpRight size={13} /></a></div>
                </div>
                <div className="contact-detail">
                  <span className="contact-detail-icon"><Mail size={19} aria-hidden="true" /></span>
                  <div><h3>Email us</h3><a href="mailto:welladjust@gmail.com">welladjust@gmail.com <ArrowUpRight size={13} /></a></div>
                </div>
                <div className="contact-detail">
                  <span className="contact-detail-icon"><Check size={19} aria-hidden="true" /></span>
                  <div><h3>Clinic hours</h3><p>By appointment<br />Open daily: 8:00 AM – 9:00 PM</p></div>
                </div>
                <div className="map-placeholder">
                  <iframe
                    title="Map showing Well Adjust Athletic Recovery and Wellness Clinic"
                    src="https://www.google.com/maps?q=3974+Kaunlaran+St.+Karangalan+Village+Manggahan+Pasig&output=embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <div className="map-caption"><span className="map-pin"><MoveUpRight size={14} /></span><span><strong>Find your way to us</strong><small>3974 Kaunlaran St., Karangalan Village, Manggahan, Pasig</small></span></div>
                </div>
              </div>
              <div className="contact-form-panel reveal">
                <div className="contact-form-heading"><h3>Start a conversation</h3><p>We&apos;ll get back to you as soon as we can.</p></div>
                <ContactForm />
              </div>
            </div>
            <div className="contact-cta reveal">
              <div><span>Prefer a quick chat?</span><p>Reach out on WhatsApp and we&apos;ll be glad to help.</p></div>
              <a className="btn btn-primary" href="https://wa.me/639566451283?text=Hello%20WellAdjust%2C%20I%20have%20a%20question." target="_blank" rel="noreferrer">
                Chat on WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <a className="floating-social" href="https://www.facebook.com/profile.php?id=100093076503314" target="_blank" rel="noreferrer" aria-label="Message Well Adjust Athletic Recovery and Wellness Clinic on Facebook">
        <span className="floating-social-icon"><Leaf size={19} aria-hidden="true" /></span>
        <span>Let&apos;s talk</span>
        <ArrowUpRight size={14} aria-hidden="true" />
      </a>
      {showScrollTop && (
        <button className="scroll-top" type="button" aria-label="Scroll to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <ArrowUp size={18} aria-hidden="true" />
        </button>
      )}
      <AppointmentModal open={modalOpen} onClose={() => setModalOpen(false)} initialService={selectedService} />
    </div>
  );
}
