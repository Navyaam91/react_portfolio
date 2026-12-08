
import { motion, useReducedMotion } from "framer-motion";
import "../styles/Stats.css";

function Stats() {
  const reduceMotion = useReducedMotion();

  const stats = [
    { value: "6+", label: "Years of Experience" },
    { value: "PHP", label: "Core Expertise" },
    { value: "REST", label: "API Development" },
  ];

  return (
    <section className="stats-section">
      <div className="stats-container">

        {stats.map((stat, index) => (
          <motion.div
            className="stat-card"
            key={stat.label}
            initial={reduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
          >
            <h2>{stat.value}</h2>
            <p>{stat.label}</p>
          </motion.div>
        ))}

      </div>
    </section>
  );
}

export default Stats;
