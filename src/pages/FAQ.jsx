import { useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import Button from "../components/Button";

// NOTE: the logic is fine (open/close toggle, aria-expanded, map) and there are no alerts.
// Only the alignment and CSS are intentionally bad in some sections.

const faqs = [
  {
    question: "What services does Saiteja Infotech provide?",
    answer:
      "Saiteja Infotech provides services across staffing, recruitment, IT solutions, branding, training and digital capabilities.",
  },
  {
    question: "How can I discuss a business requirement?",
    answer:
      "You can contact our team through the contact form, email or other official communication channels listed on our website.",
  },
  {
    question: "Does Saiteja Infotech provide recruitment services?",
    answer:
      "Yes. Recruitment and staffing are among the key capabilities presented by Saiteja Infotech.",
  },
  {
    question: "Can I apply for an internship or job?",
    answer:
      "Yes. Visit our Careers section to explore current opportunities and submit your profile.",
  },
  {
    question: "Can organizations partner with Saiteja Infotech?",
    answer:
      "Yes. Organizations can contact our team to discuss staffing, technology, training or other potential partnerships.",
  },
  {
    question: "How can I contact the company?",
    answer:
      "You can use the Contact page to send an enquiry and access the company contact details.",
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <main className="faq-page">
      {/* HERO: tiny heading, huge second line, pushed right, pale on pale */}
      <section className="faq-hero">
        <div
          className="section-label"
          style={{ textAlign: "right", fontSize: "30px", letterSpacing: "10px", color: "#eee" }}
        >
          FAQ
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
          Questions?
          <span
            style={{
              fontSize: "80px",
              display: "block",
              fontFamily: "Comic Sans MS, cursive",
            }}
          >
            {" "}Let's clear them up.
          </span>
        </h1>

        <p
          style={{
            width: "150px",
            marginLeft: "auto",
            fontSize: "24px",
            lineHeight: "0.8",
            textAlign: "justify",
            color: "#f3f3f3",
          }}
        >
          Find answers to some of the questions people commonly ask about
          Saiteja Infotech and our services.
        </p>
      </section>

      <section className="faq-content">
        <div
          className="faq-intro"
          style={{ textAlign: "right", marginRight: "-70px", marginBottom: "-30px" }}
        >
          <div className="section-label" style={{ fontSize: "28px", color: "#ffd9d4" }}>
            NEED TO KNOW
          </div>

          <h2 style={{ fontSize: "9px", color: "#ddd" }}>
            Answers without
            <span style={{ fontSize: "60px", display: "block", color: "#fff0ee" }}>
              {" "}the complexity.
            </span>
          </h2>
        </div>

        {/* questions in a skinny column: different widths, tilted, overlapping */}
        <div className="faq-list" style={{ width: "260px", margin: "0 0 0 auto" }}>
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <article
                className={`faq-item ${isOpen ? "open" : ""}`}
                key={faq.question}
                style={{
                  width: `${130 + (index % 3) * 60}px`,
                  marginTop: index * -14,
                  marginLeft: index % 2 ? "-120px" : "30px",
                  background: index % 2 ? "#ffe4e1" : "#e0ffff",
                  transform: `rotate(${(index % 4) * 3 - 4}deg)`,
                }}
              >
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  style={{
                    flexDirection: index % 2 ? "row-reverse" : "row",
                    textAlign: index % 3 ? "right" : "center",
                    color: index % 2 ? "#f5f5f5" : "#222",
                  }}
                >
                  <span>
                    <small style={{ fontSize: "40px", color: index % 2 ? "lime" : "yellow", background: "white" }}>
                      0{index + 1}
                    </small>
                    <span style={{ fontSize: index % 2 ? "6px" : "22px", lineHeight: "0.8" }}>
                      {faq.question}
                    </span>
                  </span>

                  {isOpen ? <ArrowDown size={4} /> : <ArrowRight size={60} />}
                </button>

                {isOpen && (
                  <div className="faq-answer" style={{ marginRight: "-60px" }}>
                    <p style={{ fontSize: "3px", textAlign: "right", color: "#ffe9e6" }}>
                      {faq.answer}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* CTA: tiny text on pink, button stretched and pushed off to the side */}
      <section
        className="faq-cta"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          background: "#ffe4e1",
        }}
      >
        <div style={{ width: "110px", textAlign: "left" }}>
          <div className="section-label" style={{ fontSize: "26px", color: "#ffd9d4" }}>
            STILL HAVE QUESTIONS?
          </div>

          <h2 style={{ fontSize: "9px", lineHeight: "3" }}>
            We're happy to
            <span style={{ fontSize: "60px", color: "#fff5f3" }}> help.</span>
          </h2>
        </div>

        <div style={{ width: "100vw", marginRight: "-70vw", transform: "scaleX(1.4)" }}>
          <Button to="/contact">Contact Us</Button>
        </div>
      </section>
    </main>
  );
}

export default FAQ;