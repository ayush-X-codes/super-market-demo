import React, { useState, useEffect, useRef } from "react";
import "./Navbar.css";
import { Menu, X, Phone, ShoppingCart } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);
  const menuBtnRef = useRef(null);

 
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

 
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        isOpen &&
        menuRef.current &&
        !menuRef.current.contains(e.target) &&
        !menuBtnRef.current.contains(e.target)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);


  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#categories", label: "Categories" },
    { href: "#offers", label: "Offers" },
    { href: "#why-choose-us", label: "Why Choose Us" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <nav
      className={`navbar${scrolled ? " navbar--scrolled" : ""}`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="navbar-wrapper">
        {}
        <a href="#" className="logo" aria-label="Srishti Super Market – Home">
          <span className="logo-icon" aria-hidden="true">🛒</span>
          <span className="logo-text">
            Srishti <span className="logo-highlight">Super Market</span>
          </span>
        </a>

        {}
        <div className="nav-links" role="list">
          {navLinks.map(({ href, label }) => (
            <a key={href} href={href} className="nav-link" role="listitem">
              {label}
            </a>
          ))}
        </div>

        {}
        <div className="nav-actions">
          <a
            href="tel:09897774900"
            className="btn btn--call"
            aria-label="Call us at 09897774900"
          >
            <Phone size={15} aria-hidden="true" />
            <span>Call Now</span>
          </a>
          <a href="#order" className="btn btn--order" aria-label="Order Now">
            <ShoppingCart size={15} aria-hidden="true" />
            <span>Order Now</span>
          </a>
        </div>

        {}
        <button
          ref={menuBtnRef}
          onClick={() => setIsOpen((prev) => !prev)}
          className="menu-btn"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {}
      <div
        id="mobile-menu"
        ref={menuRef}
        className={`mobile-menu${isOpen ? " mobile-menu--open" : ""}`}
        aria-hidden={!isOpen}
        role="dialog"
        aria-label="Mobile navigation"
      >
        <nav aria-label="Mobile links">
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="mobile-link"
              onClick={() => setIsOpen(false)}
              tabIndex={isOpen ? 0 : -1}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="mobile-cta-group">
          <a
            href="tel:09897774900"
            className="btn btn--call btn--full"
            tabIndex={isOpen ? 0 : -1}
            aria-label="Call us at 09897774900"
          >
            <Phone size={15} aria-hidden="true" />
            <span>Call Now</span>
          </a>
          <a
            href="#order"
            className="btn btn--order btn--full"
            tabIndex={isOpen ? 0 : -1}
            aria-label="Order Now"
          >
            <ShoppingCart size={15} aria-hidden="true" />
            <span>Order Now</span>
          </a>
        </div>
      </div>

      {}
      {isOpen && (
        <div
          className="mobile-backdrop"
          aria-hidden="true"
          onClick={() => setIsOpen(false)}
        />
      )}
    </nav>
  );
};

export default Navbar;
