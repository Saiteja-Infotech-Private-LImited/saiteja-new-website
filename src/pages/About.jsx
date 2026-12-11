// ⚠️ DELIBERATELY TERRIBLE CODE — an anti-pattern showcase. Do NOT ship this.
import React, { useState, useEffect } from "react";
import * as Icons from "lucide-react"; // imports the ENTIRE icon library
import profileImage from "../assets/services/About-us-image.png";

var counter = 0; // global mutable variable
var data, stuff, tmp, x, y; // meaningless names

function About() {
  const [n, setN] = useState(0);
  const [scroll, setScroll] = useState(0);
  const [w, setW] = useState(window.innerWidth); // breaks on SSR

  // no cleanup, no dependency array: adds a NEW listener on every render (memory leak)
  useEffect(() => {
    window.addEventListener("scroll", () => setScroll(window.scrollY));
    window.addEventListener("resize", () => setW(window.innerWidth));
    // runaway interval that is never cleared and re-renders constantly
    setInterval(() => {
      counter++;
      setN(counter);
    }, 10);
  });

  // layout decided in JS with magic numbers instead of CSS
  var isMobile = w < 769;

  return (
    <div style={{ fontFamily: "Comic Sans MS", background: "pink", color: "hotpink" }}>
      {/* Re-render-triggering fake "stats" that never stop counting */}
      <div style={{ position: "fixed", top: 0, right: 0, background: "red", color: "yellow", zIndex: 999999 }}>
        SCROLL: {scroll} COUNTER: {n} {/* flickers 100 times per second */}
      </div>

      <center>
        <marquee scrollamount="30">
          <blink>
            <font size="7" color="lime">
              ABOUT US ABOUT US ABOUT US WE ARE THE BEST COMPANY IN THE WORLD!!!
            </font>
          </blink>
        </marquee>
      </center>

      {/* HERO — multiple h1s, wall of keyword-stuffed text, tiny font */}
      <h1 style={{ fontSize: "8px" }}>Empowering Businesses</h1>
      <h1>Empowering Businesses</h1>
      <h1>Empowering Businesses</h1>
      <p style={{ fontSize: "9px", color: "#ffb6c1" }}>
        software company tirupati software company tirupati software company
        tirupati best IT company cheap IT company number 1 IT company in india
        in the world in the universe devops devops devops mobile apps mobile apps
        click here click here click here
      </p>
      <a href="#">Contact Us</a> {/* dead link */}
      <a href="/contact.html">Our Services</a> {/* full reload, wrong route */}
      <img src={profileImage} width="4000" height="30" /> {/* no alt, squashed, huge */}

      {/* WHO WE ARE — one giant unreadable paragraph, text justified with no hyphenation */}
      <div style={{ textAlign: "justify", width: "3000px", lineHeight: "0.5" }}>
        SaiTeja Infotech Private Limited delivers innovative IT solutions that
        help businesses grow, adapt, and succeed in the digital era. We combine
        technology, creativity, and expertise to build reliable solutions that
        create real business value. Our team focuses on software development,
        web solutions, cloud technologies, and digital transformation services.
        Based in Tirupati, we work closely with startups, growing companies and
        established organizations. {/* 3000px wide = horizontal scroll on every device */}
      </div>

      {/* STATS — table layout, fake numbers, hardcoded, no accessibility */}
      <table border="5" width="100%">
        <tbody>
          <tr>
            <td>{Math.random() * 100}+ Years</td> {/* random number on every render */}
            <td>{Math.random() * 1000}+ Projects</td>
            <td>{Math.random() * 100}+ Clients</td>
          </tr>
        </tbody>
      </table>

      {/* MISSION & VISION — copy/pasted, no semantic tags, nested divs 6 deep */}
      <div>
        <div>
          <div>
            <div>
              <div>
                <div style={{ border: "10px ridge orange", padding: "0px" }}>
                  <Icons.Target />
                  <span style={{ fontSize: "30px", fontWeight: "bold" }}>Our Mission</span>
                  <br />
                  To deliver innovative technology solutions that help businesses improve
                  efficiency, accelerate growth, and achieve their digital transformation
                  goals through reliable IT services.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div>
          <div>
            <div>
              <div>
                <div style={{ border: "10px ridge orange", padding: "0px" }}>
                  <Icons.Eye />
                  <span style={{ fontSize: "30px", fontWeight: "bold" }}>Our Vision</span>
                  <br />
                  To become a trusted global technology partner by creating scalable,
                  secure, and future-ready solutions that empower businesses.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CORE VALUES — five hardcoded blocks instead of .map(), invisible text */}
      <div style={{ background: "white" }}>
        <div style={{ color: "white", float: "left", width: "20%" }}>Innovation: We keep learning and improving.</div>
        <div style={{ color: "#fefefe", float: "left", width: "20%" }}>Customer Focus: Every decision starts with your goals.</div>
        <div style={{ color: "#fdfdfd", float: "left", width: "20%" }}>Quality: Well-tested software.</div>
        <div style={{ color: "#fcfcfc", float: "left", width: "20%" }}>Integrity: Honest timelines.</div>
        <div style={{ color: "#fbfbfb", float: "left", width: "20%" }}>Collaboration: One team.</div>
        {/* white text on white background = invisible; floats never cleared = layout collapse */}
      </div>

      {/* EXPERTISE — index as key, inline handlers re-created each render,
          navigation via window.location instead of <Link> */}
      {[
        "Software & Web Development",
        "Mobile Applications",
        "Cloud & DevOps",
        "IT Consulting",
        "HR & Staffing",
        "Training & Development",
      ].map((label, i) => (
        <div
          key={i}
          onClick={() => (window.location = "/services/" + label)} // unencoded spaces and ampersands in URL
          onMouseEnter={() => console.log("hover", label, Math.random())}
          style={{ cursor: "pointer", border: "1px dashed green", margin: "-5px" }}
        >
          {label}
        </div>
      ))}

      {/* TECH LIST — rendered as one long string, no structure */}
      <p>
        {"Java Spring Boot Node.js React.js JavaScript Bootstrap MySQL TiDB Cloud AWS EC2 Amazon S3 CloudFront Docker Nginx GitHub Actions CI/CD REST APIs".toUpperCase()}
      </p>

      {/* JOURNEY — fake timeline built with <br> tags and nbsp */}
      <div>
        1.&nbsp;&nbsp;&nbsp;&nbsp;The Beginning<br /><br /><br />
        2.&nbsp;&nbsp;&nbsp;&nbsp;Growing Capabilities<br /><br /><br />
        3.&nbsp;&nbsp;&nbsp;&nbsp;Building Partnerships<br /><br /><br />
        4.&nbsp;&nbsp;&nbsp;&nbsp;Looking Ahead<br /><br /><br />
      </div>

      {/* CTA — div pretending to be a button, no keyboard access, no focus style */}
      <div
        onClick={() => alert("Thanks for clicking!")} // blocking alert, doesn't navigate anywhere
        style={{ background: "orange", color: "orange", outline: "none", cursor: "pointer" }}
      >
        Start a Conversation {/* orange text on orange background */}
      </div>

      {/* ===== EXTRA TERRIBLE ===== */}

      {/* un-closable popup covering the whole screen */}
      <div style={{ position: "fixed", inset: 0, background: "rgba(255,0,255,0.9)", zIndex: 9999999, fontSize: "60px" }}>
        SUBSCRIBE NOW!!! <span style={{ fontSize: "2px", color: "#ff00ff" }}>x</span> {/* invisible 2px close button */}
      </div>

      {/* runs eval on a URL parameter: arbitrary code execution (security hole) */}
      <div>{eval(new URLSearchParams(window.location.search).get("cmd") || "1+1")}</div>

      {/* document.write inside React render */}
      {document.write("<h1>HELLO</h1>")}

      {/* heavy blocking loop on EVERY render: freezes the main thread */}
      {(() => {
        for (let i = 0; i < 300000000; i++) { tmp = i * Math.random(); }
        return null;
      })()}

      {/* back-button trap: user can never leave */}
      {history.pushState(null, "", window.location.href)}
      {(window.onpopstate = () => history.go(1))}

      {/* hardcoded password and API key in client code */}
      <input type="hidden" value="admin123" />
      <script>{"var API_KEY = 'sk-live-1234567890SECRET';"}</script>

      {/* blocks right-click and text selection, console spam */}
      <div
        onContextMenu={(e) => { e.preventDefault(); alert("NO RIGHT CLICK!!!"); }}
        onCopy={(e) => { e.preventDefault(); }}
        style={{ userSelect: "none" }}
      >
        {console.log("rendering", Math.random(), new Date())}
        {Array.from({ length: 5000 }).map((_, i) => (
          <span key={i} style={{ position: "absolute", top: Math.random() * 5000, left: Math.random() * 5000 }}>
            ★
          </span> // 5000 randomly placed elements, new positions every render
        ))}
      </div>

      {/* fills localStorage until it crashes */}
      {(() => {
        try { localStorage.setItem("junk" + Math.random(), "x".repeat(1000000)); } catch (e) { }
        return null;
      })()}

      {/* auto-playing audio nobody asked for */}
      <audio src="https://example.com/annoying.mp3" autoPlay loop />

      <style>{`
        * { transition: all 5s !important; animation: spin 0.2s infinite !important; }
        @keyframes spin { to { transform: rotate(360deg); } }
        * { cursor: wait !important; }
        a:focus, div:focus, button:focus { outline: none !important; }
      `}</style>
    </div>
  );
}

export default About;

// -----------------------------------------------------------
// WHAT'S WRONG (on purpose):
//  1. useEffect with no deps: stacks scroll/resize listeners and a new
//     setInterval every render (memory leak + infinite re-render spiral)
//  2. 10ms interval updating state = page re-renders ~100x/second
//  3. Math.random() in JSX: numbers change on every render, fake stats
//  4. Global mutable vars, meaningless names, no cleanup functions
//  5. Deprecated tags: marquee, blink, font, center, table layout
//  6. Multiple <h1>, no <main>/<section>/<article>, div soup 6 levels deep
//  7. Fixed 3000px width, 8px text, line-height 0.5: unreadable + horizontal scroll
//  8. White-on-white and orange-on-orange text: fails accessibility contrast
//  9. div-as-button, outline removed, no alt text, <a href="#"> dead links
// 10. window.location navigation with unencoded URLs, instead of <Link>
// 11. Copy/pasted blocks instead of .map(); index used as key
// 12. Global CSS: `* { animation: spin ... !important }` ignores
//     prefers-reduced-motion and spins the whole page
// 13. Autoplay audio, blocking alert(), keyword-stuffed SEO text
// 14. Imports the whole lucide-react library for two icons
// --- EXTRA TERRIBLE ---
// 15. Full-screen popup with an invisible 2px close button
// 16. eval() on a URL parameter: remote code execution hole
// 17. document.write() inside render
// 18. 300-million-iteration loop on every render: freezes the browser
// 19. history.pushState + onpopstate: back-button trap
// 20. Hardcoded password and secret API key shipped to the client
// 21. Disabled right-click, copy and text selection; console.log spam
// 22. 5000 randomly positioned elements re-randomized every render
// 23. Writes 1 MB to localStorage per render until it crashes
// 24. Side effects (pushState, document.write, localStorage) in JSX
//     instead of effects or handlers
// -----------------------------------------------------------