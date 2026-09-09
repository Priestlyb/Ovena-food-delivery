import React from "react";
import "./ProductPromo.css";

import DogSupplies from "../../assets/DogSupplies.svg";
import BeautyAndEssentials from "../../assets/BeautyAndEssentials.webp";
import MiniBar from "../../assets/MiniBar.webp";
import OfferingFlowers from "../../assets/OfferingFlowers.webp";
import FoodDelivery from "../../assets/FoodDelivery.png";

function ProductPromo() {
  const productItems = [
    {
      image: DogSupplies,
      alt: "Pet supplies",
      category: "FOR YOUR PETS",
      title: "What your pets need, and want.",
      description:
        "Shop pet food, chew toys, treats, and everything your four-legged friends need — delivered right to your door.",
      link: "Get Pet Supplies",
    },
    {
      image: BeautyAndEssentials,
      alt: "Beauty and personal care essentials",
      category: "BEAUTY & SELF-CARE",
      title: "Discover beauty essentials.",
      description:
        "Have your beauty, skincare, and self-care favorites delivered straight to you, wherever you are.",
      link: "Shop Beauty",
    },
    {
      image: MiniBar,
      alt: "Drinks and minibar essentials",
      category: "MINIBAR",
      title: "Need a minibar restock?",
      description:
        "Stock up for your next gathering with drinks and party essentials delivered conveniently to your door.",
      link: "Shop Drinks",
      disclaimer: "*Must be 21+. Enjoy responsibly.",
    },
    {
      image: OfferingFlowers,
      alt: "Fresh flowers",
      category: "FLOWERS & GIFTS",
      title: "Get flowers for any occasion.",
      description:
        "Send something thoughtful with beautifully arranged flowers and fresh blooms from florists near you.",
      link: "Send Flowers",
    },
  ];

  return (
    <section className="product-promo">
      {/* ================================================================
          Hero / Convenience Section
          ================================================================ */}

      <div className="product-promo_hero">
        <div className="product-promo_hero_content">
          <span className="product-promo_kicker">CONVENIENCE, DELIVERED</span>

          <h1>
            We bring convenience
            <span> to your doorstep.</span>
          </h1>

          <p>
            From everyday essentials to last-minute needs, get what you want
            delivered quickly and conveniently.
          </p>

          <a href="/" className="product-promo_hero_button">
            <span>Shop Now</span>

            <span className="product-promo_arrow" aria-hidden="true">
              →
            </span>
          </a>
        </div>

        <div className="product-promo_hero_visual">
          <div className="product-promo_hero_glow" />

          <div className="product-promo_hero_ring product-promo_hero_ring_one" />

          <div className="product-promo_hero_ring product-promo_hero_ring_two" />

          <img
            className="product-promo_hero_image"
            src={FoodDelivery}
            alt="Ovena food and convenience delivery"
          />

          <div className="product-promo_hero_badge">
            <span className="product-promo_badge_dot" />
            <span>Delivered to your door</span>
          </div>
        </div>
      </div>

      {/* ================================================================
          Section Introduction
          ================================================================ */}

      <div className="product-promo_intro">
        <span className="product-promo_section_kicker">MORE TO EXPLORE</span>

        <h2>
          Taking the hassle out of your
          <span> to-dos and gift-giving.</span>
        </h2>

        <p>
          Whatever you need, Ovena helps you find it, order it, and get it
          delivered without the extra trip.
        </p>
      </div>

      {/* ================================================================
          Product Cards
          ================================================================ */}

      <div className="product-promo__items">
        {productItems.map((item, index) => (
          <article className="product-promo__card" key={item.title}>
            <div className="product-promo__image_wrapper">
              <div className="product-promo__image_glow" />

              <img
                className="product-promo__image"
                src={item.image}
                alt={item.alt}
              />

              <span className="product-promo__number">0{index + 1}</span>
            </div>

            <div className="product-promo__card_content">
              <span className="product-promo__category">{item.category}</span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <a href="/" className="product-promo__link">
                <span>{item.link}</span>

                <span className="product-promo_arrow" aria-hidden="true">
                  →
                </span>
              </a>

              {item.disclaimer && (
                <small className="product-promo__disclaimer">
                  {item.disclaimer}
                </small>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ProductPromo;
