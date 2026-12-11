import Button from "../components/Button";

// NOTE: the policy text is unchanged and there are no alerts.
// Only the alignment and CSS are intentionally bad in some sections.
// The eight repeated <article> blocks now come from one array + map.
// The unused ArrowRight and Link imports from the original were removed.

const sections = [
  {
    number: "01",
    title: "Information We Collect",
    text: "We may collect personal information such as your name, email address, phone number, and business details when you contact us or use our services.",
  },
  {
    number: "02",
    title: "How We Use Information",
    text: "We use your information to provide services, respond to inquiries, improve our offerings, and communicate important updates.",
  },
  {
    number: "03",
    title: "Data Protection",
    text: "We implement appropriate security measures to protect your data from unauthorized access, misuse, or disclosure.",
  },
  {
    number: "04",
    title: "Sharing of Information",
    text: "We do not sell or share your personal information with third parties except when required by law or for service delivery purposes.",
  },
  {
    number: "05",
    title: "Cookies",
    text: "Our website may use cookies to enhance user experience and analyze website traffic.",
  },
  {
    number: "06",
    title: "Your Rights",
    text: "You have the right to access, update, or request deletion of your personal information at any time.",
  },
  {
    number: "07",
    title: "Changes to Policy",
    text: "We may update this Privacy Policy from time to time. Continued use of our services means you accept these changes.",
  },
  {
    number: "08",
    title: "Contact Information",
    text: "If you have any questions about this Privacy Policy, please contact us.",
  },
];

function PrivacyPolicy() {
  return (
    <main className="legal-page">
      {/* HERO: tiny heading, huge second line, pushed right, pale on pale */}
      <section className="legal-hero">
        <div
          className="section-label"
          style={{ textAlign: "right", fontSize: "30px", letterSpacing: "10px", color: "#eee" }}
        >
          PRIVACY POLICY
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
          Your privacy
          <span
            style={{
              fontSize: "80px",
              display: "block",
              fontFamily: "Comic Sans MS, cursive",
            }}
          >
            {" "}matters to us.
          </span>
        </h1>

        <p
          style={{
            width: "160px",
            marginLeft: "auto",
            fontSize: "24px",
            lineHeight: "0.8",
            textAlign: "justify",
            color: "#f3f3f3",
          }}
        >
          Your privacy is important to us. This Privacy Policy explains how we
          collect, use, and protect your information when you use our website
          and services.
        </p>
      </section>

      {/* CONTENT: skinny column, different widths, tilted and overlapping */}
      <section className="legal-content-section">
        <div className="legal-content" style={{ width: "260px", margin: "0 0 0 auto" }}>
          {sections.map(({ number, title, text }, i) => (
            <article
              className="legal-section"
              key={number}
              style={{
                width: `${130 + (i % 3) * 55}px`,
                marginTop: i * -14,
                marginLeft: i % 2 ? "-120px" : "30px",
                background: i % 2 ? "#ffe4e1" : "#e0ffff",
                flexDirection: i % 2 ? "row-reverse" : "row",
                textAlign: i % 3 ? "right" : "center",
                transform: `rotate(${(i % 4) * 3 - 4}deg)`,
              }}
            >
              <span
                className="legal-number"
                style={{
                  fontSize: i % 2 ? "2px" : "60px",
                  color: i % 2 ? "lime" : "yellow",
                  background: "white",
                }}
              >
                {number}
              </span>

              <div>
                <h2 style={{ fontSize: i % 2 ? "6px" : "26px", color: "#ddd" }}>{title}</h2>

                <p
                  style={{
                    fontSize: i % 2 ? "3px" : "19px",
                    lineHeight: "0.75",
                    color: "#ffe9e6",
                  }}
                >
                  {text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA: tiny text on pink, button stretched and pushed off to the side */}
      <section
        className="legal-cta"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          background: "#ffe4e1",
        }}
      >
        <div style={{ width: "110px", textAlign: "left" }}>
          <div className="section-label" style={{ fontSize: "26px", color: "#ffd9d4" }}>
            HAVE A QUESTION?
          </div>

          <h2 style={{ fontSize: "9px", lineHeight: "3" }}>
            We're here to
            <span style={{ fontSize: "60px", color: "#fff5f3" }}> help.</span>
          </h2>

          <p style={{ fontSize: "1.8rem", lineHeight: "0.7" }}>
            If you have any questions regarding our Privacy Policy, feel free
            to get in touch with our team.
          </p>
        </div>

        <div style={{ width: "100vw", marginRight: "-70vw", transform: "scaleX(1.4)" }}>
          <Button to="/contact">Contact Us</Button>
        </div>
      </section>
    </main>
  );
}

export default PrivacyPolicy;