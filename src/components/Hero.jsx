
import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";

import {
  FiArrowUpRight,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiCode,
  FiZap,
} from "react-icons/fi";

import {
  SiPhp,
  SiCodeigniter,
  SiMysql,
  SiJavascript,
  SiPython,
} from "react-icons/si";

import "../styles/Hero.css";

const roles = [
  "Senior PHP Developer",
  "Backend Developer",
  "REST API Developer",
  "Software Engineer",
];

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;

    const currentRole = roles[roleIndex];

    let delay = deleting ? 45 : 90;

    if (!deleting && text === currentRole) {
      delay = 1800;
    }

    const timer = setTimeout(() => {
      if (!deleting && text === currentRole) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      } else {
        setText(
          currentRole.substring(
            0,
            text.length + (deleting ? -1 : 1)
          )
        );
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, roleIndex, reduceMotion]);

  return (
    <section id="home" className="hero">

      {/* Animated background */}
      <div className="hero-grid"></div>
      <div className="glow glow-purple"></div>
      <div className="glow glow-blue"></div>
      <div className="glow glow-cyan"></div>

      <div className="hero-container">

        {/* Left content */}
        <motion.div
          className="hero-content"
          initial={reduceMotion ? false : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >

          <div className="availability">
            <span className="status-dot"></span>
            Open to opportunities
          </div>

          <p className="hero-intro">
            HELLO WORLD, I'M
          </p>

          <h1 className="hero-name">
            Navya A M.
          </h1>

          <h2 className="typing-text">
            {reduceMotion ? roles[0] : text}
            {!reduceMotion && <span className="cursor">|</span>}
          </h2>

          <p className="hero-description">
            I turn complex business requirements into
            elegant, scalable and secure digital solutions.
            With 6 years of professional experience,
            I specialize in backend development,
            REST APIs and database-driven applications.
          </p>

          <div className="hero-buttons">

            <motion.a
              href="#projects"
              className="btn btn-gradient"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              Explore My Work <FiArrowUpRight />
            </motion.a>

            <motion.a
              href="/resume.pdf"
              download
              className="btn btn-glass"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              <FiDownload /> Resume
            </motion.a>

          </div>

          {/* Social links */}
          <div className="social-icons">
            <a
              href="https://github.com/YOUR_USERNAME"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FiGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/YOUR_USERNAME/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FiLinkedin />
            </a>
          </div>

          {/* Technology icons */}
          <div className="hero-technologies">
            <span title="PHP"><SiPhp /></span>
            <span title="CodeIgniter"><SiCodeigniter /></span>
            <span title="MySQL"><SiMysql /></span>
            <span title="JavaScript"><SiJavascript /></span>
            <span title="Python"><SiPython /></span>
          </div>

        </motion.div>

        {/* Right side - animated code editor */}
        <motion.div
          className="hero-visual"
          initial={reduceMotion ? false : { opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >

          <div className="code-wrapper">

            <div className="floating-badge badge-top">
              <FiZap />
              Backend Expert
            </div>

            <div className="code-editor">

              <div className="editor-header">
                <div className="editor-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

                <span className="filename">
                  developer.php
                </span>
              </div>

              <pre className="code-content">
                <code>
                  <span className="code-purple">{"<?php"}</span>
                  {"\n\n"}

                  <span className="code-purple">class </span>
                  <span className="code-yellow">Developer</span>
                  {" {\n\n"}

                  {"  "}
                  <span className="code-purple">public </span>
                  {"$name = "}
                  <span className="code-green">"Navya"</span>
                  {";\n"}

                  {"  "}
                  <span className="code-purple">public </span>
                  {"$experience = "}
                  <span className="code-orange">6</span>
                  {";\n"}

                  {"  "}
                  <span className="code-purple">public </span>
                  {"$role = "}
                  <span className="code-green">"Senior PHP Dev"</span>
                  {";\n\n"}

                  {"  "}
                  <span className="code-purple">
                    public function
                  </span>
                  <span className="code-blue"> build</span>
                  {"() {\n"}

                  {"    "}
                  <span className="code-purple">return </span>
                  <span className="code-green">
                    "Great solutions"
                  </span>
                  {";\n  }\n}"}

                </code>
              </pre>

            </div>

            <div className="floating-badge badge-bottom">
              <FiCode />
              Clean & Scalable Code
            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default Hero;
