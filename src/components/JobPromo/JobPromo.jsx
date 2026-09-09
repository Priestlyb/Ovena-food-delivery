import React from "react";
import "./JobPromo.css";

import DeliveryManAds from "../../assets/DeliveryManAds.webp";
import growBusiness from "../../assets/DeliciousFood.webp";

function JobPromo() {
  return (
    <section className="job_promo">

      {/* ================================================================
          Section Introduction
          ================================================================ */}

      <div
        className="job_promo_intro"
        data-aos="fade-up"
        data-aos-duration="900"
      >
        <span className="job_promo_kicker">
          OVENA PARTNERS
        </span>

        <h1 className="job_promo_title">
          Creating partnerships that unlock{" "}
          <span>growth for everyone.</span>
        </h1>

        <p className="job_promo_intro_text">
          Whether you're delivering great food or growing your
          business, Ovena gives you the tools and opportunities
          to move forward.
        </p>
      </div>

      {/* ================================================================
          Partner Cards
          ================================================================ */}

      <div className="job_promo_contents">

        {/* Rider */}
        <article
          className="job_promo_content"
          data-aos="fade-right"
          data-aos-duration="900"
        >
          <div className="job_promo_content_text">

            <span className="job_promo_content_label">
              FOR RIDERS
            </span>

            <h2>
              Get paid to ride with Ovena.
            </h2>

            <p>
              Deliver with Ovena and make money on your own
              schedule. Be your own boss, choose when you work,
              and get started in just minutes.
            </p>

            <a
              href="/"
              className="job_promo_button"
            >
              <span>Become a Rider</span>
              <span className="job_promo_arrow" aria-hidden="true">
                →
              </span>
            </a>

          </div>

          <div className="job_promo_content_image_wrapper">
            <img
              className="job_promo_content_image"
              src={DeliveryManAds}
              alt="Ovena delivery rider"
            />
          </div>
        </article>

        {/* Business */}
        <article
          className="job_promo_content job_promo_content_reverse"
          data-aos="fade-left"
          data-aos-duration="1100"
        >
          <div className="job_promo_content_text">

            <span className="job_promo_content_label">
              FOR BUSINESSES
            </span>

            <h2>
              Grow your business with Ovena.
            </h2>

            <p>
              Reach new customers, increase your order volume,
              and grow your sales with a delivery platform
              designed to help your business move further.
            </p>

            <a
              href="/"
              className="job_promo_button"
            >
              <span>Become a Partner</span>
              <span className="job_promo_arrow" aria-hidden="true">
                →
              </span>
            </a>

          </div>

          <div className="job_promo_content_image_wrapper">
            <img
              className="job_promo_content_image"
              src={growBusiness}
              alt="Delicious food from an Ovena business partner"
            />
          </div>
        </article>

      </div>

      {/* ================================================================
          Grocery CTA
          ================================================================ */}

      <section
        className="job_promo_heading"
        data-aos="fade-up"
        data-aos-duration="1000"
      >
        <div className="job_promo_overlay" />

        <div className="job_promo_heading_content">

          <span className="job_promo_hero_kicker">
            MORE THAN FOOD
          </span>

          <h2>
            Everything you need,
            <span> delivered.</span>
          </h2>

          <div className="job_promo_hero_badge">
            <span className="badge_dot" />
            <span>Fresh groceries. Everyday essentials.</span>
          </div>

          <p>
            Fill your cart with fresh produce, frozen favorites,
            pantry essentials, and everyday necessities without
            leaving home.
          </p>

          <a
            href="/"
            className="job_promo_hero_button"
            data-aos="zoom-in"
            data-aos-delay="300"
            data-aos-duration="700"
          >
            <span>Shop Groceries</span>
            <span className="job_promo_arrow" aria-hidden="true">
              →
            </span>
          </a>

        </div>

        <div className="job_promo_hero_grid" />
      </section>

    </section>
  );
}

export default JobPromo;