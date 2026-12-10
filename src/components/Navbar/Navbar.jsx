import React, { useState, useEffect } from "react";
import logo from "../../assets/Logo.svg";
import "./Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(false);

  // Detect whether the current page is the Privacy Policy page.
  const isPrivacyPolicy = window.location.pathname === "/privacy-policy";

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 250) {
        setShowNavbar(true);
      } else {
        setShowNavbar(false);
        setIsOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      className={`navbar ${
        showNavbar || isPrivacyPolicy ? "visible" : "hidden"
      }`}
      aria-label="Main navigation"
    >
      <a href="/" className="navbar-brand" onClick={closeMenu}>
        <img src={logo} alt="Ovena Logo" />
      </a>

      <button
        type="button"
        className={`navbar-toggler ${isOpen ? "active" : ""}`}
        aria-controls="navbar-menu"
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        onClick={toggleMenu}
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div
        className={`navbar-menu ${isOpen ? "is-open" : ""}`}
        id="navbar-menu"
      >
        <ul className="navbar-nav">
          <li className="nav-item">
            <a
              href="https://one.exnesstrack.org/a/wkhqiqviry"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-linkLogin"
              onClick={closeMenu}
            >
              Login
            </a>
          </li>

          <li className="nav-item nav-item-open-app">
            <a
              href="https://one.exnesstrack.org/a/wkhqiqviry"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-linkOpen_App"
              onClick={closeMenu}
            >
              Open App
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
