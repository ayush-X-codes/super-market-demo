import React from "react";
import "./Footer.css";
import {
  MapPin, Phone, Clock, Star,
  Facebook, Twitter, Instagram, Linkedin,
  ArrowRight, ShoppingCart
} from "lucide-react";

const quickLinks = [
  { label: "Home",          href: "#home" },
  { label: "Categories",    href: "#categories" },
  { label: "Offers",        href: "#offers" },
  { label: "Why Choose Us", href: "#why-choose-us" },
  { label: "Contact",       href: "#contact" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use",   href: "/terms" },
];

const contactInfo = [
  { icon: <Phone size={14} />,  label: "09897774900", href: "tel:09897774900",         ariaLabel: "Call us at 09897774900" },
  { icon: <MapPin size={14} />, label: "Chakrata Rd, Akashdeep Colony, Dehradun 248001", href: "https://maps.google.com/?q=Srishti+Super+Market+Dehradun", ariaLabel: "Open in Google Maps" },
  { icon: <Clock size={14} />,  label: "Open every day, 8 AM – 9 PM" },
  { icon: <Star  size={14} />,  label: "4.1 Rating · 500+ Happy Customers" },
];

const socialLinks = [
  { icon: <Facebook  size={16} />, href: "https://facebook.com",  label: "Facebook"  },
  { icon: <Twitter   size={16} />, href: "https://twitter.com",   label: "Twitter"   },
  { icon: <Instagram size={16} />, href: "https://instagram.com", label: "Instagram" },
  { icon: <Linkedin  size={16} />, href: "https://linkedin.com",  label: "LinkedIn"  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">

      {}
      <div className="footer-wrapper">

        {}
        <div className="footer-brand">
          <a href="/" className="footer-logo" aria-label="Srishti Super Market – Home">
            <span className="footer-logo-icon" aria-hidden="true">
              <ShoppingCart size={20} />
            </span>
            <span className="footer-logo-text">
              Srishti <span className="footer-logo-accent">Super Market</span>
            </span>
          </a>
          <p className="footer-brand-desc">
            Dehradun's trusted neighbourhood supermarket since 2010.
            Fresh products, affordable prices, same-day delivery.
          </p>

          {}
          <div className="footer-trust-pill" aria-label="Rated 4.1 by 500+ customers">
            <Star size={13} fill="#facc15" stroke="#facc15" aria-hidden="true" />
            <span><strong>4.1</strong> · 500+ happy customers</span>
          </div>
        </div>

        {}
        <div className="footer-column">
          <h3 className="footer-col-heading">Quick Links</h3>
          <ul role="list">
            {quickLinks.map(({ label, href }) => (
              <li key={href}>
                <a href={href} className="footer-link">
                  <ArrowRight size={12} aria-hidden="true" className="footer-link-arrow" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {}
        <div className="footer-column">
          <h3 className="footer-col-heading">Contact Info</h3>
          <ul className="footer-contact-list" role="list">
            {contactInfo.map(({ icon, label, href, ariaLabel }) => (
              <li key={label} className="footer-contact-item">
                <span className="footer-contact-icon" aria-hidden="true">{icon}</span>
                {href ? (
                  <a href={href} className="footer-link" aria-label={ariaLabel}>{label}</a>
                ) : (
                  <span>{label}</span>
                )}
              </li>
            ))}
          </ul>
        </div>

        {}
        <div className="footer-column">
          <h3 className="footer-col-heading">Follow Us</h3>
          <p className="footer-social-desc">
            Stay updated with daily deals and fresh arrivals.
          </p>
          <div className="social-icons" role="list" aria-label="Social media links">
            {socialLinks.map(({ icon, href, label }) => (
              <a
                key={label}
                href={href}
                className="social-icon"
                aria-label={`Follow us on ${label}`}
                role="listitem"
                target="_blank"
                rel="noopener noreferrer"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

      </div>

      {}
      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p>© {currentYear} Srishti Super Market. All Rights Reserved.</p>
          <nav aria-label="Legal links">
            <ul className="footer-legal-links" role="list">
              {legalLinks.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} className="footer-legal-link">{label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
