
import { useState } from "react";
import { motion } from "framer-motion";
import { FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";
import "../styles/Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const menus = [
    "Home",
    "About",
    "Skills",
    "Experience",
    "Projects",
    "Contact",
  ];

  return (
    <motion.header
      className="header"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
    >
      <nav className="navbar">

        <a href="#home" className="logo">
          Navya<span>.dev</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          {menus.map((menu) => (
            <li key={menu}>
              <a
                href={`#${menu.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
              >
                {menu}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="nav-contact">
          Let's Talk <FiArrowUpRight />
        </a>

      </nav>
    </motion.header>
  );
}

export default Navbar;
