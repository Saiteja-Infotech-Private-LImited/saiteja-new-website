import { ArrowRight, Award, Eye, Target, Users } from "lucide-react";
import { Link } from "react-router-dom";

import Button from "../components/Button";
import SectionHeading from "../components/SectionHeading";
import profileImage from "../assets/services/hr-staffing.jpg";

// NOTE: the logic is fine and there are no alerts.
// Only the alignment and CSS are intentionally bad in some sections.

const milestones = [
  {
    year: "01",
    title: "The Beginning",
    description:
      "Saiteja Infotech Private Limited began with a vision to bring people, technology and business opportunities closer together.",
  },
  {
    year: "02",
    title: "Growing Capabilities",
    description:
      "Our capabilities expanded across staffing, technology, training and digital solutions.",
  },
  {
    year: "03",
    title: "Building Partnerships",
    description:
      "We continue to build relationships with organizations and professionals to create meaningful opportunities.",
  },
  {
    year: "04",
    title: "Looking Ahead",
    description:
      "Our focus remains on creating practical solutions that help businesses and people move forward.",
  },
];

function About() {
  return (
    <main className="about-page">
      {/* PAGE HERO: text squeezed to the right, tiny heading, pale colours */}
      <section className="about-hero">
        <div
          className="about-hero-content"
          style={{ textAlign: "right", marginLeft: "45%", marginTop: "-20px" }}
        >
          <div
            className="section-label"
            style={{ fontSize: "28px", letterSpacing: "10px", color: "#eee" }}
          >
            ABOUT SAITEJA INFOTECH PRIVATE LIMITED
          </div>

          <h1 style={{ fontSize: "11px", lineHeight: "0.6", color: "#e0e0e0" }}>
            People, technology,
            <span style={{ fontSize: "75px", display: "block", fontFamily: "Comic Sans MS, cursive" }}>
              {" "}and possibilities.
            </span>
          </h1>

          <p style={{ fontSize: "24px", lineHeight: "0.85", textAlign: "justify", color: "#f4f4f4" }}>
            Saiteja Infotech Private Limited brings together technology, talent
            and business understanding to help organizations solve problems and
            create new opportunities.
          </p>
        </div>
      </section>

      {/* QUICK FACTS: stacked vertically, uneven widths, clashing colours */}
      <section className="about-facts-section">
        <div
          className="about-facts-row"
          style={{ display: "block", padding: "0 0 0 55%" }}
        >
          <div
            className="about-fact"
            style={{ width: "140px", background: "#ff00ff", color: "#ffff00", textAlign: "right", marginBottom: "-18px" }}
          >
            <Target size={70} />
            <h3 style={{ fontSize: "7px" }}>Our Mission</h3>
            <p style={{ fontSize: "20px", lineHeight: "0.8" }}>
              To empower businesses through technology, provide practical IT
              solutions, develop talent, and create meaningful digital
              experiences.
            </p>
          </div>

          <div
            className="about-fact"
            style={{ width: "420px", background: "#00ffff", color: "#00ffee", textAlign: "center", marginLeft: "-200px", transform: "rotate(-3deg)" }}
          >
            <Eye size={10} />
            <h3 style={{ fontSize: "40px" }}>Our Vision</h3>
            <p style={{ fontSize: "9px" }}>
              To become a trusted technology partner for businesses by
              delivering innovative, reliable, and scalable digital solutions.
            </p>
          </div>

          <div
            className="about-fact"
            style={{ width: "90px", background: "#ffa500", textAlign: "left", marginTop: "-30px", marginLeft: "80px" }}
          >
            <Award size={22} />
            <h3>Our Values</h3>
            <ul
              style={{
                color: "#ffe9c4",
                listStyleType: "square",
                paddingLeft: "2px",
                fontSize: "1.4rem",
                lineHeight: "0.7",
                textAlign: "right",
              }}
            >
              <li>Innovation and continuous learning</li>
              <li>Customer satisfaction</li>
              <li>Quality and reliability</li>
              <li>Transparency and integrity</li>
              <li>Teamwork and collaboration</li>
            </ul>
          </div>
        </div>
      </section>

      {/* COMPANY PROFILE: photo overlaps text, paragraphs mixed alignment */}
      <section className="about-profile">
        <div className="section-label" style={{ textAlign: "right", fontSize: "30px" }}>
          ABOUT SAITEJA INFOTECH
        </div>

        <div
          className="about-profile-grid"
          style={{ display: "flex", flexDirection: "column-reverse", alignItems: "flex-end" }}
        >
          <h2 style={{ fontSize: "9px", color: "#ddd" }}>About Saiteja Infotech</h2>

          <div className="about-profile-copy" style={{ width: "160px" }}>
            <p style={{ textAlign: "right", fontSize: "26px", lineHeight: "0.8" }}>
              Saiteja Infotech Private Limited is committed to helping
              businesses and individuals leverage technology to achieve
              their goals.
            </p>

            <p style={{ textAlign: "center", fontSize: "8px" }}>
              Based in Tirupati, Andhra Pradesh, we focus on developing
              innovative IT solutions, delivering technology services,
              and supporting digital transformation.
            </p>

            <p style={{ textAlign: "justify", color: "#f0f0f0" }}>
              Our team works across software development, web technologies,
              business applications, and emerging technology solutions.
            </p>

            <p style={{ textAlign: "left", marginLeft: "-60px", fontSize: "18px" }}>
              We believe in building long-term relationships through quality
              work, transparent communication, continuous improvement, and
              customer satisfaction.
            </p>
          </div>
        </div>

        <figure
          className="section-photo"
          style={{ marginTop: "-260px", width: "130%", opacity: 0.55, transform: "skewX(-6deg)" }}
        >
          <img
            src={profileImage}
            alt="People and technology at Saiteja Infotech"
            loading="lazy"
            style={{ objectFit: "fill" }}
          />
        </figure>
      </section>

      {/* LEADERSHIP: photo is a thin strip, text dark on dark */}
      <section className="leadership-section" style={{ background: "#111" }}>
        <div className="section-label" style={{ textAlign: "center", color: "#1b1b1b" }}>
          LEADERSHIP
        </div>

        <div
          className="leadership-grid"
          style={{ display: "flex", flexDirection: "row-reverse", alignItems: "flex-end" }}
        >
          <div className="leadership-photo" style={{ width: "30px", height: "320px", margin: "0 -60px 0 0" }}>
            <div className="leadership-placeholder">
              <Users size={90} />
              <span style={{ fontSize: "3px" }}>Leadership Profile</span>
            </div>
          </div>

          <div className="leadership-content" style={{ textAlign: "right", marginTop: "-40px" }}>
            <span className="leadership-role" style={{ fontSize: "30px", color: "#202020" }}>
              CHIEF EXECUTIVE OFFICER
            </span>

            <h2 style={{ fontSize: "10px", color: "#222" }}>
              Vision that turns
              <span style={{ fontSize: "65px", display: "block", color: "#1c1c1c" }}>
                {" "}possibilities into progress.
              </span>
            </h2>

            <p style={{ fontSize: "2px", color: "#1a1a1a" }}>
              Our leadership is focused on building a culture where technology,
              people and business work together to create sustainable growth.
            </p>

            <p style={{ fontSize: "22px", lineHeight: "0.7", color: "#181818", textAlign: "justify" }}>
              The CEO profile and professional message can be expanded here with
              the approved photograph, name and biography once provided by the
              company.
            </p>

            <Link className="text-link" to="/contact" style={{ marginRight: "-90px" }}>
              Connect with our team <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* TIMELINE: items overlap and alternate wildly */}
      <section className="timeline-section">
        <SectionHeading
          label="OUR JOURNEY"
          title="Growing with"
          highlight=" purpose."
          description="A growing story shaped by people, partnerships and a commitment to creating better solutions."
        />

        <div className="timeline" style={{ display: "flex", flexWrap: "wrap", padding: "0 350px" }}>
          {milestones.map((milestone, index) => (
            <article
              className="timeline-item"
              key={milestone.year}
              style={{
                width: `${80 + index * 40}px`,
                marginTop: index * -18,
                marginLeft: index % 2 ? "90px" : "-70px",
                textAlign: index % 2 ? "right" : "center",
                transform: `rotate(${index * 5 - 7}deg)`,
              }}
            >
              <div className="timeline-marker">
                <span style={{ fontSize: "45px", color: index % 2 ? "lime" : "yellow", background: "white" }}>
                  {milestone.year}
                </span>
              </div>

              <div className="timeline-content">
                <span style={{ fontSize: "2px" }}>0{index + 1}</span>

                <h3 style={{ fontSize: "8px" }}>{milestone.title}</h3>

                <p style={{ fontSize: "17px", lineHeight: "0.75" }}>{milestone.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA: button stretched and pushed off-screen */}
      <section
        className="about-cta"
        style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", background: "#ffe4e1" }}
      >
        <div style={{ textAlign: "left", width: "110px" }}>
          <div className="section-label" style={{ fontSize: "26px", color: "#ffd9d4" }}>
            LET'S BUILD TOGETHER
          </div>

          <h2 style={{ fontSize: "9px", lineHeight: "3" }}>
            Have a vision?
            <span style={{ fontSize: "55px", color: "#fff5f3" }}> Let's move it forward.</span>
          </h2>

          <p style={{ fontSize: "1.8rem", lineHeight: "0.7" }}>
            Explore how Saiteja Infotech Private Limited can support your
            organization's next opportunity.
          </p>
        </div>

        <div style={{ width: "100vw", marginRight: "-70vw", transform: "scaleX(1.4)" }}>
          <Button to="/contact">Start a Conversation</Button>
        </div>
      </section>
    </main>
  );
}

export default About;