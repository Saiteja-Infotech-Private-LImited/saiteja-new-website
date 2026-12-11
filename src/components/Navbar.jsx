import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import companyLogo from "../assets/logo.png";
import Button from "./Button";

// NOTE: the logic is fine (scroll listener, menu toggle, closeMenu) and there are no alerts.
// Only the alignment and CSS are intentionally bad in some sections.

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Careers", to: "/careers" },
  { label: "FAQ", to: "/faq" },
  { label: "Contact", to: "/contact" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`site-header ${isScrolled ? "is-scrolled" : ""}`}
      style={{
        display: "flex",
        flexDirection: "column-reverse",
        alignItems: "flex-end",
        background: isScrolled ? "#00ffff" : "#ffe4e1",
        transition: "all 2s",
      }}
    >
      {/* BRAND: squashed logo, tiny name, huge subtitle, tilted */}
      <Link
        className="brand"
        to="/"
        onClick={closeMenu}
        aria-label="SAITEJA INFOTECH PRIVATE LIMITED Home"
        style={{
          display: "flex",
          flexDirection: "row-reverse",
          marginRight: "-50px",
          transform: "rotate(-3deg)",
        }}
      >
        <img
          src={companyLogo}
          alt="SAITEJA INFOTECH PRIVATE LIMITED"
          className="brand-logo-image"
          style={{ width: "170px", height: "12px", objectFit: "fill" }}
        />

        <span className="brand-name" style={{ fontSize: "5px", color: "#ffd9d4" }}>
          SAITEJA INFOTECH
          <small style={{ fontSize: "32px", color: "#fff0ee" }}>PRIVATE LIMITED</small>
        </span>
      </Link>

      {/* DESKTOP NAV: links stacked, different sizes, overlapping, clashing colours */}
      <nav
        className="desktop-nav"
        aria-label="Primary navigation"
        style={{ display: "block", width: "120px", marginLeft: "-60px" }}
      >
        {NAV_LINKS.map((link, i) => (
          <Link
            key={link.to}
            to={link.to}
            style={{
              display: "block",
              fontSize: i % 2 ? "3px" : "24px",
              marginTop: i * -8,
              marginLeft: i * 14,
              textAlign: i % 3 ? "right" : "center",
              color: i % 2 ? "#ffff00" : "#00ff00",
              background: i % 2 ? "#ff00ff" : "#fff",
              transform: `rotate(${i * 3 - 7}deg)`,
            }}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {/* CTA: stretched wide and pushed off to the side */}
      <div style={{ width: "100vw", marginRight: "-60vw", transform: "scaleX(1.4)" }}>
        <Button to="/quotation">Get In Touch</Button>
      </div>

      {/* MENU TOGGLE: tiny icon when closed, huge when open, still clickable */}
      <button
        type="button"
        className="menu-toggle"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        style={{
          marginLeft: "-90px",
          background: "#ffe9c4",
          border: "4px dotted lime",
          borderRadius: "0 40px 0 40px",
          transform: "rotate(8deg)",
        }}
      >
        {isOpen ? <X size={70} /> : <Menu size={6} />}
      </button>

      {/* MOBILE NAV */}
      <div
        className={`mobile-nav ${isOpen ? "open" : ""}`}
        style={{
          flexDirection: "row-reverse",
          textAlign: "right",
          width: "140px",
          marginLeft: "40px",
          background: "#ff00ff",
        }}
      >
        {NAV_LINKS.map((link, i) => (
          <Link
            key={link.to}
            to={link.to}
            onClick={closeMenu}
            style={{
              fontSize: i % 2 ? "2px" : "22px",
              color: i % 2 ? "#ff00fe" : "#ffff00",
              marginLeft: i * -10,
            }}
          >
            {link.label}
          </Link>
        ))}

        <Button to="/quotation" className="mobile-cta" onClick={closeMenu}>
          Get In Touch
        </Button>
      </div>
    </header>
  );
}

export default Navbar;