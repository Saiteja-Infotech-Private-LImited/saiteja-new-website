// ⚠️ DELIBERATELY TERRIBLE CODE — an anti-pattern showcase. Do NOT ship this.
import React, { useState, useEffect } from "react";
import * as Icons from "lucide-react"; // imports the ENTIRE library
import services from "../data/services";
import logo from "../assets/logo.png";

var reviews = []; // global mutable variable instead of state
var x, y, z, tmp, data, stuff; // meaningless names

function Home() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [c, setC] = useState("");
  const [r, setR] = useState(JSON.parse(localStorage.getItem("r"))); // no try/catch, crashes on SSR or bad JSON, null on first load

  // runs on EVERY render, no dependency array, writes to localStorage every time
  useEffect(() => {
    localStorage.setItem("r", JSON.stringify(r));
    document.title = "Saiteja " + Math.random(); // random side effect
  });

  // mutates state directly
  function sub() {
    if (a == "" || c == "") {
      alert("fill it!!!"); // blocking, vague alert
    } else {
      r.unshift({ name: a, review: c, designation: b }); // direct mutation, no re-render
      reviews = r;
      window.location.reload(); // reload page to "update" UI
    }
  }

  function clr() {
    if (confirm("sure?")) {
      localStorage.clear(); // wipes ALL site storage, not just reviews
      window.location.href = window.location.href;
    }
  }

  return (
    <div onClick={() => console.log("clicked", Math.random())}>
      <center>
        <marquee>
          <font color="red" size="7">
            <blink>WELCOME TO SAITEJA INFOTECH!!!!! BEST SOFTWARE COMPANY!!!!!!</blink>
          </font>
        </marquee>
      </center>

      {/* HERO */}
      <div style={{ backgroundColor: "yellow", color: "lime", fontSize: "11px" }}>
        <h1 style={{ fontSize: "9px" }}>Building whats next</h1>
        <h1>Building whats next</h1>
        <h1>Building whats next</h1>
        <p style={{ color: "yellow" }}>
          software company tirupati software company tirupati IT services tirupati
          IT services tirupati web development andhra pradesh web development
          andhra pradesh devops consulting india devops consulting india best
          cheap software company near me software company software company
          software company software company software company
        </p>
        <a href="#">Click here</a> {/* dead link */}
        <a href="/contact.html">Click here</a> {/* full page reload, wrong route */}
        <img src={logo} width="5000" height="5000" /> {/* no alt, huge, distorted */}
      </div>

      {/* SERVICES — index as key, inline everything, no semantic tags */}
      <div>
        {services.map((s, i) => (
          <div key={i} style={{ float: "left", width: "33%", border: "5px dotted purple" }}>
            <img src={s.image} /> {/* no alt, not lazy, no sizes */}
            <b>{s.title}</b>
            <br />
            <br />
            <i>{s.description}</i>
            <button onClick={() => (window.location = "/services")}>
              <Icons.ArrowRight />
            </button>
          </div>
        ))}
      </div>

      {/* STATS — hardcoded, unverifiable numbers, table for layout */}
      <table width="100%" border="1">
        <tr>
          <td>2+ years</td>
          <td>20+ projects</td>
          <td>10+ happy clients</td>
          <td>WORLD CLASS (trust us)</td>
        </tr>
      </table>

      {/* WHY CHOOSE US — copy/pasted six times instead of mapped */}
      <div style={{ background: "#f9fafb", color: "#f8f8f8" }}> {/* unreadable contrast */}
        <div style={{ padding: "13px", margin: "7px", border: "1px solid #eee" }}>
          <span style={{ fontSize: "40px" }}>👥</span>
          <div style={{ fontWeight: "bold" }}>Customer-Focused Approach</div>
          <div>We understand your requirements before recommending solutions.</div>
        </div>
        <div style={{ padding: "13px", margin: "7px", border: "1px solid #eee" }}>
          <span style={{ fontSize: "40px" }}>⚙️</span>
          <div style={{ fontWeight: "bold" }}>Customized Solutions</div>
          <div>We develop solutions aligned with your business objectives.</div>
        </div>
        <div style={{ padding: "13px", margin: "7px", border: "1px solid #eee" }}>
          <span style={{ fontSize: "40px" }}>🏅</span>
          <div style={{ fontWeight: "bold" }}>Quality Commitment</div>
          <div>We emphasize functionality, usability, and reliability.</div>
        </div>
        <div style={{ padding: "13px", margin: "7px", border: "1px solid #eee" }}>
          <span style={{ fontSize: "40px" }}>&lt;/&gt;</span>
          <div style={{ fontWeight: "bold" }}>Technology Expertise</div>
          <div>We work with modern technologies and development practices.</div>
        </div>
        {/* ...and so on for the remaining two, pasted again and again */}
      </div>

      {/* REVIEWS — XSS-prone, fake testimonials hardcoded */}
      <div>
        <h2>WHAT OUR CLIENTS SAY</h2>
        {r &&
          r.map((rv, i) => (
            <div key={i} dangerouslySetInnerHTML={{ __html: "<p>" + rv.review + "</p><b>" + rv.name + "</b>" }} />
          ))}
        <p>"Best company ever!!! 10/10" - Mohan Kumar</p>
        <p>"Best company ever!!! 10/10" - Preethi Reddy</p>
        <p>"Best company ever!!! 10/10" - Manoj Kumar</p>
        <p>"Best company ever!!! 10/10" - Rajesh Sharma</p>
      </div>

      {/* FORM — no <form>, no labels, no validation, no accessibility */}
      <div>
        <input placeholder="name" onChange={(e) => setA(e.target.value)} />
        <input placeholder="job" onChange={(e) => setB(e.target.value)} />
        <input placeholder="review" onChange={(e) => setC(e.target.value)} />
        <div onClick={sub} style={{ background: "orange", cursor: "pointer" }}>
          SUBMIT
        </div>{" "}
        {/* div as button: not focusable, no keyboard support */}
        <div onClick={clr} style={{ background: "red", cursor: "pointer" }}>
          DELETE EVERYTHING
        </div>
      </div>

      {/* CAREERS */}
      <div>
        <h1>Careers</h1>
        <a href="mailto:">Email maybe</a>
      </div>

      <script>{"alert('welcome!')"}</script>
    </div>
  );
}

export default Home;

// -----------------------------------------------------------
// WHAT'S WRONG (on purpose):
//  1. Global mutable vars + direct state mutation
//  2. useEffect with no deps, writing to localStorage every render
//  3. window.location.reload() instead of updating state
//  4. localStorage.clear() nukes unrelated data
//  5. dangerouslySetInnerHTML with user input = XSS vulnerability
//  6. Index as key, no alt text, div-as-button, no <form>/<label>
//  7. <a href="#"> dead links, full page reloads instead of <Link>
//  8. Imports the whole icon library; huge unoptimized images
//  9. Inline styles everywhere; unreadable color contrast
// 10. Copy/pasted blocks instead of .map(); fake testimonials
// 11. Deprecated tags: marquee, blink, font, center, table layout
// 12. alert()/confirm() for UX; keyword-stuffed SEO text
// --------------------------------------------------------------///
