import React from "react";
import "./HeroSection.css";

import logo from "../../assets/Light_Color_Logo.svg";
import Rice from "../../assets/Rice.png";
import Pizza from "../../assets/Pizza.webp";
import HandWithRice from "../../assets/HandWithRice.svg";
import Groceries from "../../assets/Groceries.webp";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faLocationDot,
  faChevronDown,
} from "@fortawesome/free-solid-svg-icons";

function HeroSection() {
  return (
    <section className="hero">

      {/* Decorative background */}
      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />

      {/* ================= NAVBAR ================= */}
      <nav className="HeroSection_navbar">

        <div className="navbar-left">
          <div className="mini-food">
            <img src={Pizza} alt="" />
          </div>
        </div>

        <div className="Ovena_Toplogo">
          <img src={logo} alt="Ovena" />
          <span>Ovena</span>
        </div>

        <div className="auth-buttons">
          <button className="signin">
            Login
          </button>

          <button className="signup">
            Open App
          </button>
        </div>

      </nav>

      {/* ================= HERO CONTENT ================= */}
      <div
        className="hero-content"
        data-aos="fade-up"
        data-aos-duration="1200"
      >

        <div className="hero-badge">
          <span className="badge-dot" />
          Fast delivery. Fresh food.
        </div>

        <h1>
          Your favorite food,
          <br />
          <span>delivered to you.</span>
        </h1>

        <p className="hero-description">
          Discover delicious meals from your favorite restaurants
          and get them delivered right to your doorstep.
        </p>

        {/* ================= SEARCH ================= */}
        <div className="search-box">

          <div className="location-icon">
            <FontAwesomeIcon icon={faLocationDot} />
          </div>

          <input
            type="text"
            placeholder="Enter your delivery address"
          />

          <button className="search-btn">
            <FontAwesomeIcon icon={faArrowRight} />
          </button>

        </div>

        <div className="location-hint">
          <FontAwesomeIcon icon={faLocationDot} />
          <span>Use my current location</span>
        </div>

      </div>

      {/* ================= FOOD DECORATIONS ================= */}

      <div className="food-decoration pizza-decoration">
        <img src={Pizza} alt="" />
      </div>

      <div className="food-decoration rice-decoration">
        <img src={Rice} alt="" />
      </div>

      <div className="food-decoration hand-decoration">
        <img src={HandWithRice} alt="" />
      </div>

      <div className="food-decoration groceries-decoration">
        <img src={Groceries} alt="" />
      </div>

      {/* Decorative floating circles */}
      <div className="floating-circle circle-one" />
      <div className="floating-circle circle-two" />
      <div className="floating-circle circle-three" />

      {/* Bottom fade */}
      <div className="hero-bottom-fade" />

    </section>
  );
}

export default HeroSection;