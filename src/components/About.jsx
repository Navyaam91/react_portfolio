
import { motion, useReducedMotion } from "framer-motion";

import {
  FiCode,
  FiMapPin,
  FiBookOpen,
  FiLayers,
} from "react-icons/fi";

import "../styles/About.css";

function About() {
  const reduceMotion = useReducedMotion();

  const cards = [
    {
      icon: <FiMapPin />,
      title: "Based In",
      description: "Kerala, India",
    },
    {
      icon: <FiBookOpen />,
      title: "Continuous Learning",
      description:
        "Exploring Python, Django, AI and modern web technologies.",
    },
    {
      icon: <FiLayers />,
      title: "My Approach",
      description:
        "Clean code, secure systems and scalable architecture.",
    },
  ];

  const animation = {
    initial: reduceMotion ? false : { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
  };

  return (
    <section id="about" className="portfolio-section">

      <motion.div
        className="section-heading"
        {...animation}
        transition={{ duration: 0.6 }}
      >
        <p className="section-label">
          01 / GET TO KNOW ME
        </p>

        <h2 className="section-title">
          Beyond the <span>Code.</span>
        </h2>

        <p className="section-description">
          Passionate about building solutions that
          make a difference.
        </p>
      </motion.div>

      <div className="bento-grid">

        {/* Main About Card */}
        <motion.article
          className="bento-card about-main"
          {...animation}
          transition={{ duration: 0.6 }}
        >
          <div className="about-icon">
            <FiCode />
          </div>

          <h3>Who I Am</h3>

          <p>
            I am a Senior PHP Developer with 6 years
            of professional experience in developing
            and maintaining web applications.
          </p>

          <p>
            My expertise includes backend development,
            REST API integrations, database management,
            business logic implementation and application
            performance optimization.
          </p>

          <p>
            I enjoy solving complex technical challenges
            and transforming business requirements into
            reliable, maintainable software solutions.
          </p>

          <div className="about-tags">
            <span>Problem Solver</span>
            <span>Backend Developer</span>
            <span>Continuous Learner</span>
          </div>
        </motion.article>

        {/* Experience Card */}
        <motion.article
          className="bento-card experience-highlight"
          {...animation}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h3>6+</h3>
          <p>Years of Professional Experience</p>
        </motion.article>

        {/* Other Cards */}
        {cards.map((card, index) => (
          <motion.article
            key={card.title}
            className="bento-card"
            {...animation}
            transition={{
              duration: 0.5,
              delay: reduceMotion ? 0 : index * 0.12,
            }}
          >
            <div className="about-icon">
              {card.icon}
            </div>

            <h3>{card.title}</h3>

            <p>{card.description}</p>
          </motion.article>
        ))}

      </div>

    </section>
  );
}

export default About;
