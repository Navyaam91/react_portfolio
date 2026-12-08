
import { useState } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import {
  SiPhp,
  SiCodeigniter,
  SiPython,
  SiDjango,
  SiMysql,
  SiPostgresql,
  SiJavascript,
  SiReact,
  SiHtml5,
  SiGit,
  SiGitlab,
  SiGithub,
  SiPostman,
  SiJquery,
} from "react-icons/si";

import { FaCss3Alt } from "react-icons/fa";
import { FiServer } from "react-icons/fi";

import "../styles/Skills.css";

const skills = [
  {
    name: "PHP",
    icon: SiPhp,
    category: "Backend",
    color: "#a5b4fc",
  },
  {
    name: "CodeIgniter",
    icon: SiCodeigniter,
    category: "Backend",
    color: "#ef4444",
  },
  {
    name: "Python",
    icon: SiPython,
    category: "Backend",
    color: "#60a5fa",
  },
  {
    name: "Django",
    icon: SiDjango,
    category: "Backend",
    color: "#4ade80",
  },
  {
    name: "REST API",
    icon: FiServer,
    category: "Backend",
    color: "#a78bfa",
  },
  {
    name: "MySQL",
    icon: SiMysql,
    category: "Database",
    color: "#38bdf8",
  },
  {
    name: "PostgreSQL",
    icon: SiPostgresql,
    category: "Database",
    color: "#60a5fa",
  },
  {
    name: "JavaScript",
    icon: SiJavascript,
    category: "Frontend",
    color: "#facc15",
  },
  {
    name: "React",
    icon: SiReact,
    category: "Frontend",
    color: "#22d3ee",
  },
  {
    name: "HTML5",
    icon: SiHtml5,
    category: "Frontend",
    color: "#f97316",
  },

  {
    name: "jQuery",
    icon: SiJquery,
    category: "Frontend",
    color: "#38bdf8",
  },
  {
    name: "Git",
    icon: SiGit,
    category: "Tools",
    color: "#f97316",
  },
  {
    name: "GitHub",
    icon: SiGithub,
    category: "Tools",
    color: "#e2e8f0",
  },
  {
    name: "GitLab",
    icon: SiGitlab,
    category: "Tools",
    color: "#fb923c",
  },
  {
    name: "Postman",
    icon: SiPostman,
    category: "Tools",
    color: "#f97316",
  },
];

const categories = [
  "All",
  "Backend",
  "Frontend",
  "Database",
  "Tools",
];

function Skills() {
  const [activeCategory, setActiveCategory] =
    useState("All");

  const reduceMotion = useReducedMotion();

  const filteredSkills =
    activeCategory === "All"
      ? skills
      : skills.filter(
          (skill) => skill.category === activeCategory
        );

  return (
    <section id="skills" className="portfolio-section">

      <motion.div
        className="section-heading"
        initial={reduceMotion ? false : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="section-label">
          02 / MY EXPERTISE
        </p>

        <h2 className="section-title">
          Technical <span>Arsenal.</span>
        </h2>

        <p className="section-description">
          Technologies and tools I use to build
          reliable and scalable applications.
        </p>
      </motion.div>

      {/* Category Filters */}
      <div className="skill-filters">

        {categories.map((category) => (
          <button
            key={category}
            className={`filter-btn ${
              activeCategory === category ? "active" : ""
            }`}
            onClick={() => setActiveCategory(category)}
            aria-pressed={activeCategory === category}
          >
            {category}
          </button>
        ))}

      </div>

      {/* Skills Grid */}
      <motion.div
        className="skills-grid"
        layout={!reduceMotion}
      >
        <AnimatePresence mode="popLayout">

          {filteredSkills.map((skill) => {
            const Icon = skill.icon;

            return (
              <motion.article
                layout={!reduceMotion}
                key={skill.name}
                className="skill-card"
                style={{ "--skill-color": skill.color }}
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, scale: 0.85 }
                }
                animate={{ opacity: 1, scale: 1 }}
                exit={{
                  opacity: 0,
                  scale: reduceMotion ? 1 : 0.85,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.3,
                }}
                whileHover={
                  reduceMotion ? {} : { y: -7 }
                }
              >
                <div className="skill-icon">
                  <Icon />
                </div>

                <h3>{skill.name}</h3>

                <p>{skill.category}</p>

              </motion.article>
            );
          })}

        </AnimatePresence>
      </motion.div>

    </section>
  );
}

export default Skills;
