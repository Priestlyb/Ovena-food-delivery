import React from "react";
import "./Footer.css";

import GooglePlay from "../../assets/google-play.png";
import AppleStore from "../../assets/app_logo.png";
import OvenaIcon from "../../assets/ovena-icon.svg";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="Footer">
      {/* ================================================================
          Decorative Elements
          ================================================================ */}

      <div className="Footer__glow Footer__glow_one" aria-hidden="true" />

      <div className="Footer__glow Footer__glow_two" aria-hidden="true" />

      <div className="Footer__grid" aria-hidden="true" />

      {/* ================================================================
          Brand
          ================================================================ */}

      <div className="Footer__brand" data-aos="fade-up" data-aos-duration="800">
        <div className="Footer__logo">
          <img src={OvenaIcon} alt="Ovena" />
        </div>

        <div className="Footer__brand_text">
          <span>OVENA</span>

          <p>Food, groceries, and everyday essentials — delivered.</p>
        </div>
      </div>

      {/* ================================================================
          Footer Content
          ================================================================ */}

      <div className="Footer__content">
        {/* Partner With Us */}
        <div
          className="content"
          data-aos="fade-up"
          data-aos-delay="100"
          data-aos-duration="800"
        >
          <span className="content__eyebrow">PARTNER WITH US</span>

          <h3>Let’s do it together</h3>

          <a href="/">Ovena Riders</a>

          <a href="/">Ovena for Partners</a>

          <a href="/">Ovena Business</a>
        </div>

        {/* Social */}
        <div
          className="content"
          data-aos="fade-up"
          data-aos-delay="200"
          data-aos-duration="800"
        >
          <span className="content__eyebrow">CONNECT</span>

          <h3>Follow us</h3>

          <a href="/" aria-label="Visit Ovena on Instagram">
            Instagram
          </a>

          <a href="/" aria-label="Visit Ovena on Facebook">
            Facebook
          </a>
        </div>

        {/* Legal  */}
        <div
          className="content"
          data-aos="fade-up"
          data-aos-delay="200"
          data-aos-duration="800"
        >
          <span className="content__eyebrow">LEGAL</span>

          <h3>Your privacy matters</h3>

          <a href="/privacy-policy" aria-label="Visit Ovena on Instagram">
            Privacy Policy
          </a>
        </div>

        {/* App Downloads */}
        <div
          className="content content_link"
          data-aos="fade-up"
          data-aos-delay="300"
          data-aos-duration="800"
        >
          <span className="content__eyebrow">GET THE APP</span>

          <h3>Ovena in your pocket</h3>

          <a
            href="#"
            className="footer-link"
            aria-label="Download Ovena on Google Play"
          >
            <img
              src={GooglePlay}
              alt=""
              className="store-logo"
              aria-hidden="true"
            />

            <span>
              <small>GET IT ON</small>
              Google Play
            </span>

            <strong aria-hidden="true">→</strong>
          </a>

          <a
            href="#"
            className="footer-link"
            aria-label="Download Ovena on the App Store"
          >
            <img
              src={AppleStore}
              alt=""
              className="store-logo"
              aria-hidden="true"
            />

            <span>
              <small>DOWNLOAD ON THE</small>
              App Store
            </span>

            <strong aria-hidden="true">→</strong>
          </a>
        </div>
      </div>

      {/* ================================================================
          Bottom Bar
          ================================================================ */}

      <div className="Footer__bottom">
        <div className="Footer__rights">
          <p>&copy; {currentYear} Ovena Food Delivery. All rights reserved.</p>

          <a href="/privacy-policy" aria-label="Read Ovena's Privacy Policy">
            Privacy Policy
          </a>
        </div>

        <div className="Footer__status">
          <span className="Footer__status_dot" aria-hidden="true" />

          <span>Delivering happiness</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
