import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import Button from "../components/Button";
import { CONTACT_DETAILS } from "../data/contact";

// NOTE: the logic is fine (validation, fetch, review saving) and there are NO alerts.
// The two alert() calls from the original are replaced by inline messages.
// Only the alignment and CSS are intentionally bad in some sections.

function Contact() {
  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const [clientName, setClientName] = useState("");
  const [clientDesignation, setClientDesignation] = useState("");
  const [clientReview, setClientReview] = useState("");
  const [reviewError, setReviewError] = useState("");

  const handleNameInput = (event) => {
    // Allow English letters and spaces only
    event.target.value = event.target.value.replace(/[^A-Za-z ]/g, "");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const form = event.currentTarget;

    setSuccessMessage("");
    setErrorMessage("");

    const formData = new FormData(form);

    const name = formData.get("name")?.trim();
    const email = formData.get("email")?.trim();
    const subject = formData.get("subject")?.trim();
    const message = formData.get("message")?.trim();

    if (!name || !email || !subject || !message) {
      setErrorMessage("Please fill in all required fields.");
      return;
    }

    const namePattern = /^[A-Za-z]+(?: [A-Za-z]+)*$/;

    if (!namePattern.test(name)) {
      setErrorMessage("Name can contain letters and spaces only.");
      return;
    }

    const contactData = { name, email, subject, message };

    try {
      setIsSubmitting(true);

      const response = await fetch("http://localhost:8080/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactData),
      });

      if (!response.ok) {
        throw new Error("Failed to submit contact message");
      }

      setSuccessMessage(
        "Your message has been sent successfully. We'll get back to you soon."
      );
      setErrorMessage("");
      form.reset();
    } catch (error) {
      console.error("Contact form submission error:", error);
      setSuccessMessage("");
      setErrorMessage("Unable to send your message. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();

    if (!clientName || !clientReview) {
      // inline message instead of alert()
      setReviewError("Please enter both Name and Review.");
      return;
    }

    setReviewError("");

    const newReview = {
      name: clientName,
      designation: clientDesignation || "Client Partner",
      review: clientReview,
    };

    const savedReviews = localStorage.getItem("saitejaProductionReviews");
    const existingReviews = savedReviews ? JSON.parse(savedReviews) : [];

    localStorage.setItem(
      "saitejaProductionReviews",
      JSON.stringify([newReview, ...existingReviews])
    );

    // no alert: go straight back to the home page
    navigate("/");
  };

  return (
    <main className="contact-page">
      {/* HERO: tiny heading, huge second line, pushed right, pale on pale */}
      <section className="contact-hero">
        <div
          className="section-label"
          style={{ textAlign: "right", fontSize: "30px", letterSpacing: "10px", color: "#eee" }}
        >
          CONTACT US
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
          Let's start
          <span
            style={{
              fontSize: "80px",
              display: "block",
              fontFamily: "Comic Sans MS, cursive",
            }}
          >
            {" "}a conversation.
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
          Have a question, project, hiring requirement or partnership idea?
          We'd love to hear from you.
        </p>
      </section>

      {/* CONTACT CONTENT: info and form stacked, form jammed to the right */}
      <section
        className="contact-main"
        style={{ display: "flex", flexDirection: "column-reverse", alignItems: "flex-end" }}
      >
        {/* CONTACT INFORMATION */}
        <div
          className="contact-information"
          style={{ width: "170px", textAlign: "right", marginRight: "-60px" }}
        >
          <div className="section-label" style={{ fontSize: "28px", color: "#ffd9d4" }}>
            CONTACT
          </div>

          <h2 style={{ fontSize: "9px", color: "#ddd" }}>
            Tell us what
            <span style={{ fontSize: "55px", display: "block", color: "#fff0ee" }}>
              {" "}you're building.
            </span>
          </h2>

          <p style={{ fontSize: "1.7rem", lineHeight: "0.7", textAlign: "justify" }}>
            Share a little about what you need and our team can help you
            identify the right next step.
          </p>

          <div className="contact-details" style={{ display: "block" }}>
            {/* EMAIL */}
            <a
              href={`mailto:${CONTACT_DETAILS.email}`}
              className="contact-detail-item"
              style={{ display: "flex", flexDirection: "row-reverse", marginTop: "-12px", transform: "rotate(-3deg)" }}
            >
              <Mail size={70} />
              <div>
                <small style={{ fontSize: "40px", color: "yellow", background: "white" }}>Email</small>
                <span style={{ fontSize: "5px" }}>{CONTACT_DETAILS.email}</span>
              </div>
            </a>

            {/* PHONE */}
            <a
              href={`tel:${CONTACT_DETAILS.phone}`}
              className="contact-detail-item"
              style={{ display: "flex", marginLeft: "-90px", transform: "rotate(4deg)" }}
            >
              <Phone size={6} />
              <div>
                <small style={{ fontSize: "3px" }}>Phone</small>
                <span style={{ fontSize: "26px", color: "#fff5f3" }}>
                  {CONTACT_DETAILS.phoneDisplay}
                </span>
              </div>
            </a>

            {/* WHATSAPP */}
            <a
              href={CONTACT_DETAILS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-detail-item"
              style={{ display: "flex", flexDirection: "row-reverse", marginTop: "-20px", marginRight: "40px" }}
            >
              <MessageCircle size={50} />
              <div>
                <small style={{ fontSize: "30px", color: "lime", background: "white" }}>WhatsApp</small>
                <span style={{ fontSize: "4px" }}>Chat with our team</span>
              </div>
            </a>

            {/* ADDRESS */}
            <a
              href={CONTACT_DETAILS.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-detail-item"
              style={{ display: "flex", marginLeft: "-60px", transform: "skewX(10deg)" }}
            >
              <MapPin size={4} />
              <div>
                <small style={{ fontSize: "2px" }}>Office</small>
                <span style={{ fontSize: "22px", lineHeight: "0.7", color: "#ffe9e6" }}>
                  {CONTACT_DETAILS.address}
                </span>
              </div>
            </a>
          </div>
        </div>

        {/* CONTACT FORM: tiny fields, labels reversed, pink on pink */}
        <form
          className="contact-form"
          onSubmit={handleSubmit}
          style={{ width: "200px", background: "#ffe4e1", transform: "rotate(2deg)", marginLeft: "-80px" }}
        >
          <div className="form-row" style={{ display: "flex", flexDirection: "column-reverse" }}>
            <label style={{ textAlign: "right", fontSize: "2px" }}>
              Name *
              <span className="required"></span>
              <input
                type="text"
                name="name"
                placeholder="Your name"
                required
                autoComplete="name"
                onInput={handleNameInput}
                style={{ width: "40px", fontSize: "4px" }}
              />
            </label>

            <label style={{ textAlign: "center", fontSize: "35px", color: "#ffd0cc" }}>
              Email *
              <span className="required"> </span>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                required
                autoComplete="email"
                style={{ width: "260px", fontSize: "30px", marginLeft: "-60px" }}
              />
            </label>
          </div>

          <label style={{ textAlign: "left", fontSize: "5px" }}>
            Subject *
            <span className="required"></span>
            <input
              type="text"
              name="subject"
              placeholder="How can we help?"
              required
              style={{ width: "70px", marginLeft: "90px" }}
            />
          </label>

          <label style={{ textAlign: "right", fontSize: "28px", color: "#fff0ee" }}>
            Message *
            <span className="required"></span>
            <textarea
              name="message"
              rows="6"
              placeholder="Tell us a little about your requirement..."
              required
              style={{ width: "30px", height: "200px", fontSize: "3px" }}
            />
          </label>

          {successMessage && (
            <p
              className="contact-success"
              role="status"
              style={{ fontSize: "3px", color: "#e6f7ed", textAlign: "right" }}
            >
              {successMessage}
            </p>
          )}

          {errorMessage && (
            <p
              className="contact-error"
              role="alert"
              style={{ fontSize: "3px", color: "#ffe4e1", textAlign: "right" }}
            >
              {errorMessage}
            </p>
          )}

          <div style={{ width: "100vw", marginLeft: "-50vw", transform: "scaleX(1.4)" }}>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "Send Message"}
            </Button>
          </div>
        </form>
      </section>

      {/* REVIEW SECTION: card squeezed to the left, mixed alignment, clashing colours */}
      <section
        className="review-form-section"
        style={{
          padding: "2px",
          backgroundColor: "#ffe4e1",
          borderTop: "6px dashed teal",
          textAlign: "right",
        }}
      >
        <div
          style={{
            maxWidth: "240px",
            margin: "0 auto 0 -30px",
            textAlign: "center",
            backgroundColor: "#00ffff",
            padding: "0px",
            borderRadius: "0 80px 0 80px",
            border: "5px ridge orange",
            transform: "rotate(-2deg)",
          }}
        >
          <div
            style={{
              color: "#ffe9d6",
              fontSize: "30px",
              fontWeight: "bold",
              letterSpacing: "8px",
              textTransform: "uppercase",
              textAlign: "right",
            }}
          >
            Share Your Experience
          </div>

          <h2
            style={{
              fontSize: "7px",
              color: "#d9fcfc",
              margin: "0 0 -20px 0",
              textAlign: "left",
            }}
          >
            Share Your Experience with Us
          </h2>

          <form
            onSubmit={handleSubmitReview}
            style={{ display: "flex", flexDirection: "column-reverse", gap: "0px" }}
          >
            <label style={{ display: "flex", flexDirection: "row-reverse", fontSize: "2px", color: "#00ffee" }}>
              Your Name *
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="E.g., John Doe"
                required
                style={{ width: "30px", fontSize: "3px", border: "6px double red" }}
              />
            </label>

            <label style={{ display: "flex", flexDirection: "column", fontSize: "38px", color: "#ff00ff" }}>
              Designation / Company
              <input
                type="text"
                value={clientDesignation}
                onChange={(e) => setClientDesignation(e.target.value)}
                placeholder="E.g., CEO at Nexus Retail"
                style={{ width: "280px", fontSize: "30px", marginLeft: "-70px" }}
              />
            </label>

            <label style={{ display: "flex", flexDirection: "row", fontSize: "4px", textAlign: "right" }}>
              Review Message *
              <textarea
                value={clientReview}
                onChange={(e) => setClientReview(e.target.value)}
                rows="4"
                placeholder="Write your experience with Saiteja Infotech..."
                required
                style={{ width: "25px", height: "180px", fontSize: "3px", resize: "none" }}
              />
            </label>

            {reviewError && (
              <p role="alert" style={{ fontSize: "3px", color: "#ffe4e1", textAlign: "right" }}>
                {reviewError}
              </p>
            )}

            <button
              type="submit"
              style={{
                backgroundColor: "#ffe9c4",
                color: "#fff5e0",
                padding: "1px",
                fontSize: "6px",
                fontWeight: "100",
                borderRadius: "0 40px 0 40px",
                border: "4px dotted lime",
                cursor: "help",
                width: "100vw",
                marginLeft: "-40vw",
                transition: "all 2s",
              }}
              onMouseOver={(e) => (e.currentTarget.style.transform = "rotate(8deg) scale(1.4)")}
              onMouseOut={(e) => (e.currentTarget.style.transform = "none")}
            >
              Submit
            </button>
          </form>
        </div>
      </section>

      {/* MAP: tiny, off to one side */}
      <section className="map-section">
        <div className="contact-map" style={{ width: "120px", height: "60px", marginLeft: "auto", transform: "skewY(5deg)" }}>
          <iframe
            title="Saiteja Infotech Office Location"
            src={CONTACT_DETAILS.mapEmbedUrl}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            style={{ width: "100%", height: "100%" }}
          />
        </div>
      </section>
    </main>
  );
}

export default Contact;