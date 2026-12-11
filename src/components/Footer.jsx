import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
} from "lucide-react";

import {
  FaLinkedinIn,
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaTelegramPlane,
} from "react-icons/fa";

import { Link } from "react-router-dom";

import companyLogo from "../assets/logo.png";
import { CONTACT_DETAILS } from "../data/contact";

// NOTE: the logic is fine (links, social icons, address map) and there are no alerts.
// Only the alignment and CSS are intentionally bad in some sections.

const FOOTER_LINKS = {
  Company: [
    { label: "About Us", to: "/about" },
    { label: "Services", to: "/services" },
    { label: "Careers", to: "/careers" },
    { label: "FAQ", to: "/faq" },
  ],

  Connect: [
    {
      label: "LinkedIn",
      href: CONTACT_DETAILS.social.linkedin,
      icon: FaLinkedinIn,
    },
    {
      label: "Instagram",
      href: CONTACT_DETAILS.social.instagram,
      icon: FaInstagram,
    },
    {
      label: "Facebook",
      href: CONTACT_DETAILS.social.facebook,
      icon: FaFacebookF,
    },
    {
      label: "YouTube",
      href: CONTACT_DETAILS.social.youtube,
      icon: FaYoutube,
    },
    {
      label: "Telegram",
      href: CONTACT_DETAILS.social.telegram,
      icon: FaTelegramPlane,
    },
  ],
};

function Footer() {
  return (
    <footer className="site-footer" style={{ background: "#ffe4e1" }}>
      {/* three blocks stacked backwards, jammed to the right */}
      <div
        className="footer-main"
        style={{
          display: "flex",
          flexDirection: "column-reverse",
          alignItems: "flex-end",
        }}
      >
        {/* BRAND: tiny logo text, pale on pale, rotated */}
        <div
          className="footer-brand"
          style={{ width: "150px", textAlign: "right", transform: "rotate(-3deg)", marginRight: "-50px" }}
        >
          <Link
            className="brand footer-logo"
            to="/"
            aria-label="SAITEJA INFOTECH PRIVATE LIMITED Home"
            style={{ display: "flex", flexDirection: "row-reverse" }}
          >
            <img
              src={companyLogo}
              alt="SAITEJA INFOTECH PRIVATE LIMITED"
              className="brand-logo-image"
              style={{ width: "160px", height: "12px", objectFit: "fill" }}
            />

            <span className="brand-name" style={{ fontSize: "5px", color: "#ffd9d4" }}>
              SAITEJA INFOTECH
              <small style={{ fontSize: "30px", color: "#fff0ee" }}>PRIVATE LIMITED</small>
            </span>
          </Link>

          <p style={{ fontSize: "1.6rem", lineHeight: "0.7", textAlign: "justify", color: "#ffeeed" }}>
            Technology, talent and digital solutions designed to help ambitious
            businesses move forward.
          </p>

          <a
            className="footer-contact-link"
            href={`mailto:${CONTACT_DETAILS.email}`}
            style={{ display: "flex", flexDirection: "row-reverse", fontSize: "3px" }}
          >
            <Mail size={60} />
            {CONTACT_DETAILS.email}
          </a>
        </div>

        {/* LINKS: one skinny column, items overlapping with clashing colours */}
        <div className="footer-links" style={{ display: "block", width: "130px", marginLeft: "-40px" }}>
          {Object.entries(FOOTER_LINKS).map(([heading, links], colIndex) => (
            <div
              key={heading}
              className="footer-column"
              style={{
                background: colIndex % 2 ? "#00ffff" : "#ff00ff",
                marginTop: colIndex * -20,
                transform: `skewX(${colIndex * 8 - 4}deg)`,
                textAlign: colIndex % 2 ? "right" : "center",
              }}
            >
              <h3 style={{ fontSize: colIndex % 2 ? "4px" : "34px", color: "#fffa" }}>{heading}</h3>

              {links.map((link, i) => {
                const Icon = link.icon;

                return link.to ? (
                  <Link
                    key={link.label}
                    to={link.to}
                    style={{
                      display: "block",
                      fontSize: i % 2 ? "3px" : "22px",
                      color: "#ffff00",
                      marginLeft: i * 12,
                    }}
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "flex",
                      flexDirection: i % 2 ? "row-reverse" : "row",
                      fontSize: i % 2 ? "2px" : "20px",
                      color: "#00ff00",
                      marginRight: i * -10,
                    }}
                  >
                    {Icon && <Icon size={i % 2 ? 2 : 40} />}
                    {link.label}
                    <ArrowUpRight size={i % 2 ? 40 : 3} />
                  </a>
                );
              })}
            </div>
          ))}
        </div>

        {/* CONTACT DETAILS: tilted, tiny heading, huge icons */}
        <div
          className="footer-details"
          style={{ width: "170px", textAlign: "left", transform: "rotate(4deg)", marginLeft: "-90px" }}
        >
          <h3 style={{ fontSize: "5px", color: "#ffe9e6" }}>Get in touch</h3>

          <a
            href={`tel:${CONTACT_DETAILS.phone}`}
            style={{ display: "flex", flexDirection: "row-reverse", fontSize: "24px", color: "#fff5f3" }}
          >
            <Phone size={5} />
            {CONTACT_DETAILS.phoneDisplay}
          </a>

          <a
            href={CONTACT_DETAILS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: "flex", fontSize: "3px", marginTop: "-14px" }}
          >
            <MessageCircle size={70} />
            WhatsApp
          </a>

          {/* ADDRESSES */}
          <div
            className="footer-address"
            style={{ display: "flex", flexDirection: "column-reverse", marginLeft: "50px" }}
          >
            <MapPin size={4} />

            <div className="footer-address-list" style={{ textAlign: "right" }}>
              {CONTACT_DETAILS.address.map((location, i) => (
                <p
                  key={location}
                  style={{
                    fontSize: i % 2 ? "2px" : "21px",
                    lineHeight: "0.7",
                    color: "#ffe0dd",
                    marginLeft: i * -15,
                  }}
                >
                  {location}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER BOTTOM: text and links shoved to opposite corners, unreadable colours */}
      <div
        className="footer-bottom"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          background: "#111",
        }}
      >
        <span style={{ fontSize: "3px", color: "#1c1c1c", marginLeft: "70%" }}>
          © 2025 SAITEJA INFOTECH PRIVATE LIMITED. All
          rights reserved.
        </span>

        <div style={{ display: "flex", flexDirection: "column", textAlign: "right", width: "100vw", marginTop: "-6px" }}>
          <Link to="/privacy-policy" style={{ fontSize: "28px", color: "#1a1a1a" }}>
            Privacy Policy
          </Link>
          <Link to="/terms" style={{ fontSize: "4px", color: "#202020", marginRight: "-40px" }}>
            Terms & Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;