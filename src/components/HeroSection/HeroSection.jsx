import React from "react";
import "./HeroSection.css";
import logo from '../../assets/Light_Color_Logo.svg';
import Spaghetti from '../../assets/Spaghetti.svg';
import Pizza from '../../assets/Pizza.png';
import HandWithRice from '../../assets/HandWithRice.svg';
import Groceries from '../../assets/Groceries.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';


function HeroSection() {
  return (
    <section className="hero">
      {/* Navbar */}
      <nav className="HeroSection_navbar">
        <div className="LogoPizza">
          <img src={Pizza} alt="LogoPizza" />
        </div>
        <div className="Ovena_Toplogo">
          <img data-aos="fade-right"
            data-aos-anchor="#example-anchor"
            data-aos-offset="500"
            data-aos-duration="7000" src={logo} alt="Ovena_Toplogo" /> Ovena
        </div>
        <div className="auth-buttons">
          <button className="signin">Login</button>
          <button className="signup">Open App</button>
        </div>
      </nav>

      {/* Main Content */}
      <div
        data-aos="fade-up"
        data-aos-duration="2000" className="hero-content">
        <h1>Get your first order delivered for ₦0</h1>

        {/* Input Section */}
        <div className="search-box">
          <input type="text" placeholder="Enter delivery address" />
          <button className="search-btn"><FontAwesomeIcon icon={faArrowRight} className="big-icon" /></button>
        </div>

        {/* Location Box 
        <div className="location-box">
          <h3>Nearby Addresses</h3>
          <p>📍 Use current location <br /><span>Enable location service</span></p>
        </div>*/}
      </div>

      {/* Food Images */}
      <img
        src={Pizza}
        data-aos="fade-down-right"
        className="food-img top"
      />
      <img
        src={HandWithRice}
        alt="HandWithRice"
        data-aos="fade-right"
        data-aos-anchor="#example-anchor"
        data-aos-offset="500"
        data-aos-duration="8000"
        className="food-img left"
      />
      <img
        src={Spaghetti}
        alt="Spaghetti"
        data-aos="fade-left"
        data-aos-anchor="#example-anchor"
        data-aos-offset="500"
        data-aos-duration="8000"
        className="food-img right"
      />
      <img
        src={Groceries}
        alt="Chips"
        className="food-img chips"
      />
    </section>
  );
}

export default HeroSection;
