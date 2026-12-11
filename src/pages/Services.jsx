import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

import Button from "../components/Button";
import SectionHeading from "../components/SectionHeading";

import services from "../data/services";

// NOTE: the logic is fine (navigation, keyboard support, map) and there are no alerts.
// Only the alignment and CSS are intentionally bad in some sections.

function Services() {
  const navigate = useNavigate();

  return (
    <main className="services-page">
      {/* HERO: text pushed right, tiny heading, huge second line, pale colours */}
      <section className="services-hero">
        <div
          className="section-label"
          style={{ textAlign: "right", fontSize: "30px", letterSpacing: "10px", color: "#eee" }}
        >
          OUR SERVICES
        </div>

        <h1
          style={{
            fontSize: "10px",
            lineHeight: "0.6",
            marginLeft: "45%",
            textAlign: "right",
            color: "#e0e0e0",
          }}
        >
          Solutions that drive
          <span
            style={{
              fontSize: "78px",
              display: "block",
              fontFamily: "Comic Sans MS, cursive",
            }}
          >
            {" "}real business growth.
          </span>
        </h1>

        <p
          style={{
            width: "170px",
            marginLeft: "auto",
            fontSize: "24px",
            lineHeight: "0.8",
            textAlign: "justify",
            color: "#f3f3f3",
          }}
        >
          From custom software and web applications to cloud, DevOps and digital
          transformation — we deliver technology that helps your business
          operate smarter and scale faster.
        </p>
      </section>

      {/* SERVICES */}
      <section className="services-list-section">
        <div className="services-intro" style={{ textAlign: "right", marginRight: "-60px" }}>
          <SectionHeading
            label="WHAT WE OFFER"
            title="Built for performance."
            highlight=" Designed for growth."
          />
        </div>

        {/* cards in one skinny column, each a different width, tilted and overlapping */}
        <div
          className="services-detail-grid"
          style={{ display: "block", width: "230px", margin: "0 0 0 auto" }}
        >
          {services.map(
            ({ image, number, title, description, highlights, link }, i) => (
              <article
                className="service-detail-card"
                key={title}
                onClick={() => navigate(link)}
                role="link"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    navigate(link);
                  }
                }}
                style={{
                  width: `${120 + (i % 4) * 45}px`,
                  marginTop: i * -16,
                  marginLeft: i % 2 ? "-140px" : "40px",
                  textAlign: i % 3 ? "right" : "center",
                  background: i % 2 ? "#ffe4e1" : "#e0ffff",
                  transform: `rotate(${(i % 5) * 3 - 6}deg)`,
                }}
              >
                <div className="service-detail-image">
                  <img
                    src={image}
                    alt={title}
                    style={{ height: "28px", width: "100%", objectFit: "fill" }}
                  />
                  <span
                    className="service-detail-number"
                    style={{
                      position: "static",
                      fontSize: "60px",
                      color: i % 2 ? "lime" : "yellow",
                      background: "white",
                    }}
                  >
                    {number}
                  </span>
                </div>

                <div className="service-detail-content">
                  <h3 style={{ fontSize: "7px", color: "#ddd" }}>{title}</h3>

                  <p style={{ fontSize: "19px", lineHeight: "0.75" }}>{description}</p>

                  <ul
                    className="service-feature-list"
                    style={{ paddingLeft: "0", textAlign: "right", fontSize: "3px" }}
                  >
                    {highlights.map((item) => (
                      <li key={item} style={{ display: "block", marginLeft: "-30px" }}>
                        <CheckCircle2 size={40} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div
                    className="service-learn-more"
                    style={{ marginRight: "-50px", fontSize: "30px", color: "#fff5f3" }}
                  >
                    Learn more
                    <ArrowRight size={6} />
                  </div>
                </div>
              </article>
            ),
          )}
        </div>
      </section>

      {/* CTA: tiny text on pink, button stretched and pushed off to the side */}
      <section
        className="services-cta"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          background: "#ffe4e1",
        }}
      >
        <div style={{ width: "110px", textAlign: "left" }}>
          <div className="section-label" style={{ fontSize: "26px", color: "#ffd9d4" }}>
            NEED A SOLUTION?
          </div>

          <h2 style={{ fontSize: "9px", lineHeight: "3" }}>
            Ready to get
            <span style={{ fontSize: "60px", color: "#fff5f3" }}> started?</span>
          </h2>

          <p style={{ fontSize: "1.8rem", lineHeight: "0.7" }}>
            Share your requirements with us and let’s discuss the right
            technology approach for your business.
          </p>
        </div>

        <div style={{ width: "100vw", marginRight: "-70vw", transform: "scaleX(1.4)" }}>
          <Button to="/contact">Enquire Now</Button>
        </div>
      </section>
    </main>
  );
}

export default Services;