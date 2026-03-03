import React, { useState } from "react";
import "./Contact.css";
import {
  MapPin, Phone, Clock, Star,
  Send, User, MessageSquare, CheckCircle, Truck
} from "lucide-react";

const infoCards = [
  {
    id: "address",
    icon: <MapPin size={17} />,
    label: "Our Address",
    content: "47, Opposite PNB, Kaulagarh Road, Kishan Nagar Chowk, Rajender Nagar, Dehradun, Uttarakhand 248001, India",
    link: 'https://maps.app.goo.gl/acAngt7fbRGTyVxK7',
    linkLabel: "Get Directions →",
    accent: "green",
  },
  {
    id: "phone",
    icon: <Phone size={17} />,
    label: "Call Us",
    content: "+91 98974 91520",
    link: "tel:+91 98974 91520",
    linkLabel: "Tap to Call",
    accent: "orange",
  },
  {
    id: "hours",
    icon: <Clock size={17} />,
    label: "Store Hours",
    content: "Open every day, 8 AM – 9 PM",
    badge: "Open Now",
    accent: "green",
  },
  {
    id: "rating",
    icon: <Star size={17} />,
    label: "Customer Rating",
    content: "4.0 / 5 from 329 verified reviews",
    accent: "amber",
  },
];

const Contact = () => {
  const [formState, setFormState] = useState({ name: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Wire up your backend/email service here
    setSubmitted(true);
  };

  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <div className="contact-wrapper">

        {}
        <div className="section-header">
          <div className="section-pill">
            <MessageSquare size={12} aria-hidden="true" />
            Contact Us
          </div>
          <h2 id="contact-heading">Get in Touch</h2>
          <p>Questions, orders, or feedback — we're always here for you.</p>
        </div>

        <div className="contact-grid">

          {}
          <div className="contact-info" aria-label="Store information">

            <div className="contact-info-header">
              <div className="contact-logo-mark" aria-hidden="true">🛒</div>
              <div>
                <h3>Super Store</h3>
                <p className="contact-tagline">
                  Dehradun's trusted neighbourhood supermarket since 2010.
                </p>
              </div>
            </div>

            {}
            <div className="contact-trust-strip" aria-label="Key services">
              <span><Truck size={13} aria-hidden="true" /> Same-day delivery</span>
              <span><CheckCircle size={13} aria-hidden="true" /> 100% fresh</span>
              <span><Clock size={13} aria-hidden="true" /> Open till 9 PM</span>
            </div>

            {}
            <div className="info-cards" role="list">
              {infoCards.map((card) => (
                <div
                  key={card.id}
                  className={`info-card info-card--${card.accent}`}
                  role="listitem"
                >
                  <div className="info-card-icon" aria-hidden="true">
                    {card.icon}
                  </div>
                  <div className="info-card-body">
                    <h4>{card.label}</h4>
                    <p>
                      {card.link ? (
                        <a href={card.link} aria-label={`${card.label}: ${card.content}`}>
                          {card.content}
                        </a>
                      ) : (
                        card.content
                      )}
                    </p>
                    {card.link && card.linkLabel && (
                      <a href={card.link} className="info-card-cta" aria-label={card.linkLabel}>
                        {card.linkLabel}
                      </a>
                    )}
                  </div>
                  {card.badge && (
                    <span className="info-badge" aria-label={card.badge}>
                      {card.badge}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {}
          <div className="contact-form-wrap">

            {submitted ? (
              
              <div className="form-success" role="alert" aria-live="polite">
                <div className="form-success-icon" aria-hidden="true">
                  <CheckCircle size={40} />
                </div>
                <h3>Message Sent!</h3>
                <p>Thanks for reaching out. We'll call you back within a few hours.</p>
                <button
                  className="primary-btn"
                  onClick={() => { setSubmitted(false); setFormState({ name: "", phone: "", message: "" }); }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-label="Contact form"
              >
                <div className="form-header">
                  <h3>Send Us a Message</h3>
                  <p>We typically reply within 2–4 hours.</p>
                </div>

                {}
                <div className="form-field">
                  <label htmlFor="contact-name">
                    Full Name <span aria-hidden="true" className="required-star">*</span>
                  </label>
                  <div className="input-wrap">
                    <span className="input-icon" aria-hidden="true"><User size={15} /></span>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formState.name}
                      onChange={handleChange}
                      placeholder="e.g. Rahul Sharma"
                      required
                      autoComplete="name"
                      aria-required="true"
                    />
                  </div>
                </div>

                {}
                <div className="form-field">
                  <label htmlFor="contact-phone">
                    Phone Number <span aria-hidden="true" className="required-star">*</span>
                  </label>
                  <div className="input-wrap">
                    <span className="input-icon" aria-hidden="true"><Phone size={15} /></span>
                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      value={formState.phone}
                      onChange={handleChange}
                      placeholder="e.g. 09897774900"
                      required
                      autoComplete="tel"
                      aria-required="true"
                    />
                  </div>
                </div>

                {}
                <div className="form-field">
                  <label htmlFor="contact-message">
                    Message <span aria-hidden="true" className="required-star">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formState.message}
                    onChange={handleChange}
                    placeholder="Ask about home delivery, bulk orders, specific products…"
                    required
                    rows={4}
                    aria-required="true"
                  />
                </div>

                <button
                  className="primary-btn"
                  type="submit"
                  aria-label="Send your message to Srishti Super Market"
                >
                  <Send size={16} aria-hidden="true" />
                  Send Message — We'll Call Back
                </button>

                <p className="form-note" aria-live="polite">
                  🔒 Your details are private and never shared.
                </p>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
