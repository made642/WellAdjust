import { ArrowUpRight, Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";

const services = [
  "Bonesetting",
  "Acupuncture",
  "TMJ Disorder Relief",
  "Sciatica Relief"
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section-wrap">
        <div className="footer-main">
          <div className="footer-brand-column">
            <a className="brand footer-brand" href="#home" aria-label="Well Adjust Athletic Recovery and Wellness Clinic home">
              <span className="brand-mark" aria-hidden="true"><span /><span /><span /></span>
              <span className="brand-name"><strong>Well Adjust Athletic Recovery and Wellness Clinic</strong><small>NATURAL CARE · BALANCED LIVING</small></span>
            </a>
            <p>Thoughtful care to help you move with ease, feel more balanced, and get back to what matters.</p>
            <div className="footer-socials">
              <a href="https://www.facebook.com/profile.php?id=100093076503314" target="_blank" rel="noreferrer" aria-label="Visit Well Adjust Athletic Recovery and Wellness Clinic on Facebook">
                <Facebook size={17} />
              </a>
            </div>
          </div>
          <div className="footer-links">
            <h3>Explore</h3>
            <a href="#about">About the clinic</a>
            <a href="#services">Our services</a>
            <a href="#testimonials">Patient stories</a>
            <a href="#contact">Contact us</a>
          </div>
          <div className="footer-links">
            <h3>Our services</h3>
            {services.map((service) => <a key={service} href="#services">{service}</a>)}
            <a href="#services" className="footer-more">See all services <ArrowUpRight size={13} /></a>
          </div>
          <div className="footer-contact">
            <h3>Visit Well Adjust Athletic Recovery and Wellness Clinic</h3>
            <p><MapPin size={16} aria-hidden="true" /><span>3974 Kaunlaran St., Karangalan Village<br />Manggahan, Pasig</span></p>
            <a href="tel:+639566451283"><Phone size={15} aria-hidden="true" /> +63 956 645 1283 </a>
            <a href="mailto:welladjust@gmail.com"><Mail size={15} aria-hidden="true" /> welladjust@gmail.com</a>
            <a className="footer-contact-link" href="#contact">Plan your visit <ArrowUpRight size={14} /></a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Well Adjust Athletic Recovery and Wellness Clinic. All rights reserved.</span>
          <span>Care that moves with you.</span>
        </div>
      </div>
    </footer>
  );
}
