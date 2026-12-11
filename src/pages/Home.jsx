import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

import companyLogo from "../assets/logo.png";
import SectionHeading from "../components/SectionHeading";
import services from "../data/services";
import introImage from "../assets/services/it-solutions.jpg";
import careersImage from "../assets/services/recruitment.jpg";

// NOTE: the logic is fine and there are no alerts.
// Only the alignment and CSS are intentionally bad in some sections.

const whyChooseUs = [
  { icon: "👥", title: "Customer-Focused Approach", text: "We understand your requirements before recommending solutions." },
  { icon: "⚙️", title: "Customized Solutions", text: "We develop solutions aligned with your business objectives." },
  { icon: "🏅", title: "Quality Commitment", text: "We emphasize functionality, usability, and reliability." },
  { icon: "</>", title: "Technology Expertise", text: "We work with modern technologies and development practices." },
  { icon: "💬", title: "Transparent Communication", text: "We maintain clear communication throughout the project." },
  { icon: "🎧", title: "Continuous Support", text: "We aim to build long-term relationships through ongoing technical support." },
];

const testimonials = [
  { name: "Mohan Kumar", role: "paxsat", quote: "Saiteja Infotech provides excellent IT services with a professional and supportive team. Their solutions are reliable, innovative, and delivered with great attention to quality. I truly appreciate their commitment and customer service. Highly recommended!" },
  { name: "Preethi Reddy", role: "Managing Director", quote: "We had a great experience working with Saiteja Infotech. Their team understood our business requirements and delivered a reliable software solution. Their technical support and dedication were impressive." },
  { name: "Manoj Kumar", role: "Business Owner", quote: "Saiteja Infotech helped us improve our business operations through their technology solutions. Their support and innovative approach made our work easier and more efficient. We appreciate their commitment and professionalism." },
  { name: "Rajesh Sharma", role: "Operations Manager", quote: "Their web development support was exceptional. The custom workflow applications built by their developers significantly optimized our digital infrastructure and saved us countless operation hours." },
];

function Home() {
  return (
    <main>
      {/* HERO: text pushed to the right edge, tiny, light grey on white */}
      <section className="hero-section" id="home">
        <div
          className="hero-content"
          style={{ textAlign: "right", marginLeft: "40%", marginTop: "-30px" }}
        >
          <div className="eyebrow" style={{ justifyContent: "flex-end", fontSize: "9px" }}>
            <Sparkles size={40} />
            Technology • Talent • Transformation
          </div>

          <h1 style={{ fontSize: "12px", letterSpacing: "12px", color: "#dddddd" }}>
            Building what's next
            <span style={{ fontSize: "70px", display: "block", lineHeight: "0.5" }}>
              {" "}for ambitious businesses.
            </span>
          </h1>

          <p style={{ fontSize: "22px", lineHeight: "0.9", textAlign: "justify", color: "#f3f3f3" }}>
            SAITEJA INFOTECH PRIVATE LIMITED is a top-tier{" "}
            <strong>Software Development Company in Tirupati</strong>,
            delivering premium <strong>IT Services Tirupati</strong> wide.
            As a leading <strong>Web Development Company Andhra Pradesh</strong>,
            we provide custom business software, staffing, and premium
            <strong> DevOps Consulting India</strong> solutions to help
            organizations move forward with confidence.
          </p>

          <div className="hero-actions" style={{ flexDirection: "column", alignItems: "flex-start", gap: "0px" }}>
            <a className="primary-button" href="#services" style={{ marginLeft: "-60px" }}>
              Explore Services <ArrowRight size={18} />
            </a>

            <Link className="secondary-button" to="/contact" style={{ marginTop: "-8px", marginLeft: "90px" }}>
              Start a Conversation
            </Link>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true" style={{ position: "absolute", top: "5px", left: "-40px", opacity: 0.2 }}>
          <div className="hero-logo-container">
            <img src={companyLogo} alt="" className="hero-company-logo" style={{ width: "700px", transform: "rotate(7deg)" }} />
          </div>
        </div>
      </section>

      {/* FEATURED SERVICES: cards squashed into one skinny column */}
      <section className="services-section" id="featured-services">
        <SectionHeading
          label="OUR KEY SERVICES"
          title="Explore our"
          highlight=" core services."
          description="Discover our key technology capabilities."
        />

        <div className="services-grid" style={{ display: "block", width: "180px", margin: "0 0 0 auto" }}>
          {services.slice(0, 3).map(({ image, number, title, description }) => (
            <article className="service-card" key={`featured-${title}`} style={{ marginBottom: "-25px", transform: "skewY(-3deg)" }}>
              <div className="service-image">
                <img src={image} alt={title} style={{ height: "30px", objectFit: "fill" }} />
                <span className="service-image-number" style={{ position: "static", fontSize: "50px" }}>
                  {number}
                </span>
              </div>

              <div className="service-card-content">
                <h3 style={{ fontSize: "8px" }}>{title}</h3>
                <p style={{ fontSize: "20px", textAlign: "center" }}>{description}</p>
                <a href="#services">
                  Explore all services <ArrowRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* STATS: stacked with random spacing and clashing colours */}
      <section className="stats-strip">
        <div className="stats-strip-inner" style={{ display: "block", textAlign: "center" }}>
          <div className="stat-item" style={{ marginLeft: "120px" }}>
            <strong style={{ color: "yellow", background: "white" }}>2+</strong>
            <span style={{ color: "lime" }}>Years of Experience</span>
          </div>
          <div className="stat-item" style={{ marginRight: "200px", marginTop: "-14px" }}>
            <strong style={{ color: "yellow", background: "white" }}>20+</strong>
            <span style={{ color: "lime" }}>Projects Delivered</span>
          </div>
          <div className="stat-item" style={{ float: "right" }}>
            <strong style={{ color: "yellow", background: "white" }}>10+</strong>
            <span style={{ color: "lime" }}>Happy Clients</span>
          </div>
        </div>
      </section>

      {/* ABOUT: image overlaps the text */}
      <section className="intro-section" id="about">
        <div className="section-label" style={{ textAlign: "right" }}>WHO WE ARE</div>

        <div className="intro-grid" style={{ display: "flex", flexDirection: "column-reverse", alignItems: "flex-end" }}>
          <h2 style={{ fontSize: "10px" }}>
            One partner.
            <br />
            <span style={{ fontSize: "80px", fontFamily: "Comic Sans MS, cursive" }}>Multiple possibilities.</span>
          </h2>

          <div>
            <p style={{ textAlign: "right", fontSize: "30px", lineHeight: "0.8" }}>
              We combine technology, talent and business understanding.
            </p>
            <Link className="text-link" to="/about" style={{ marginLeft: "-150px" }}>
              Discover SAITEJA INFOTECH <ArrowRight size={17} />
            </Link>
          </div>
        </div>

        <figure className="section-photo" style={{ marginTop: "-220px", width: "120%", opacity: 0.6 }}>
          <img src={introImage} alt="" loading="lazy" />
        </figure>
      </section>

      {/* ALL SERVICES: cards centered in a tiny box, left-aligned and right-aligned text mixed */}
      <section className="services-section" id="services">
        <SectionHeading
          label="WHAT WE DO"
          title="Solutions built around"
          highlight=" your goals."
          description="Capabilities designed to work together."
        />

        <div className="services-grid" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-around", padding: "0 400px" }}>
          {services.map(({ image, number, title, description }, i) => (
            <article
              className="service-card"
              key={title}
              style={{ textAlign: i % 2 ? "right" : "left", marginTop: i * 7, width: `${90 + i * 15}px` }}
            >
              <div className="service-image">
                <img src={image} alt={title} />
                <span className="service-image-number">{number}</span>
              </div>
              <div className="service-card-content">
                <h3>{title}</h3>
                <p>{description}</p>
                <Link to="/services">
                  Learn more <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* VISION: dark text on dark background */}
      <section className="vision-section">
        <div className="vision-box" style={{ background: "#111", color: "#1a1a1a", padding: "2px", textAlign: "left" }}>
          <h2 style={{ color: "#222" }}>
            Technology should
            <span style={{ color: "#181818" }}> create momentum.</span>
          </h2>
          <p style={{ color: "#111" }}>We believe the best solutions solve problems.</p>
        </div>
      </section>

      {/* WHY CHOOSE US: one card per row, huge gaps, mixed alignment */}
      <section
        className="why-choose-us-section"
        style={{ padding: "5px", backgroundColor: "#ffe4e1", border: "6px dashed teal" }}
      >
        <div style={{ maxWidth: "300px", margin: "0 0 0 30%" }}>
          <div style={{ textAlign: "right", marginBottom: "-20px" }}>
            <div style={{ color: "#ff7a00", fontSize: "30px", textTransform: "uppercase" }}>Why Choose Us</div>
            <h2 style={{ fontSize: "9px", color: "#ffd9d4" }}>Why Choose Saiteja Infotech?</h2>
            <p style={{ color: "#888", fontSize: "1.05rem", textAlign: "center" }}>
              We deliver reliable technology solutions through innovation,
              quality, and customer-focused services.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "140px" }}>
            {whyChooseUs.map(({ icon, title, text }, i) => (
              <div
                key={title}
                style={{
                  backgroundColor: i % 2 ? "#00ffff" : "#ff00ff",
                  padding: "0px",
                  border: "3px ridge orange",
                  display: "flex",
                  flexDirection: i % 2 ? "row-reverse" : "column",
                  alignItems: "flex-end",
                  textAlign: i % 3 ? "right" : "center",
                  transform: `translateX(${i * 25 - 60}px)`,
                }}
              >
                <div style={{ fontSize: "90px", color: "#fff" }}>{icon}</div>
                <h3 style={{ fontSize: "0.6rem", color: "#00ff00" }}>{title}</h3>
                <p style={{ fontSize: "1.6rem", lineHeight: "0.7", color: "#ffff00" }}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS: cards overlap each other, tiny fixed height */}
      <section
        style={{
          display: "flex",
          flexDirection: "column-reverse",
          alignItems: "flex-start",
          padding: "10px 0 10px 70%",
          backgroundColor: "#fff",
          gap: "0px",
          margin: "0 auto",
        }}
      >
        <div style={{ textAlign: "justify", width: "120px" }}>
          <span style={{ color: "#ffeedd", fontSize: "0.8rem" }}>WHAT OUR CLIENTS SAY</span>

          <h2 style={{ fontSize: "0.7rem", color: "#0f172a", lineHeight: "3" }}>
            Trusted by innovative companies worldwide.
          </h2>

          <p style={{ color: "#64748b", fontSize: "2rem", marginBottom: "-35px" }}>
            Your Experience inspires us to deliver better technology
            solutions and create lasting partnerships.
          </p>

          <Link
            to="/contact"
            style={{
              backgroundColor: "#ffb870",
              color: "#ffd9b0",
              textDecoration: "underline wavy red",
              padding: "1px 2px",
              fontSize: "0.5rem",
              borderRadius: "0 50px 0 50px",
              display: "block",
            }}
          >
            Share Your Experience <ArrowRight size={16} />
          </Link>
        </div>

        <div style={{ width: "100%", position: "relative", height: "150px" }}>
          {testimonials.map(({ name, role, quote }, i) => (
            <div
              key={name}
              style={{
                position: "absolute",
                top: i * 12,
                left: -i * 180,
                width: "260px",
                height: "70px",
                overflow: "hidden",
                backgroundColor: i % 2 ? "#fde68a" : "#bfdbfe",
                borderRadius: "16px",
                padding: "2px",
                border: "1px solid #f1f5f9",
                textAlign: i % 2 ? "right" : "left",
                transform: `rotate(${i * 4 - 6}deg)`,
              }}
            >
              <p style={{ color: "#334155", fontSize: "0.95rem", lineHeight: "1.6", margin: 0 }}>"{quote}"</p>
              <h4 style={{ margin: 0 }}>{name}</h4>
              <span style={{ color: "#ff7a00", fontSize: "0.8rem" }}>{role}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CAREERS: image and text swapped, button stretched off-centre */}
      <section className="careers-section" id="careers">
        <div className="careers-grid" style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
          <figure className="section-photo" style={{ width: "40px", height: "400px", margin: "0 0 0 -90px" }}>
            <img src={careersImage} alt="" loading="lazy" style={{ objectFit: "cover", width: "100%", height: "100%" }} />
          </figure>

          <div className="careers-content" style={{ textAlign: "right", marginTop: "-380px", marginRight: "-50px" }}>
            <div className="section-label" style={{ fontSize: "40px" }}>CAREERS</div>

            <h2 style={{ fontSize: "11px" }}>
              Grow your career
              <br />
              <span style={{ fontSize: "60px", color: "#fdf6e3" }}>with us.</span>
            </h2>

            <p style={{ fontSize: "3px" }}>
              We are always looking for passionate people to join our
              expanding team.
            </p>

            <Link className="primary-button" to="/careers" style={{ width: "100vw", marginLeft: "-60vw" }}>
              View Openings <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;