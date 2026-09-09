import React, { useEffect, useRef } from "react";
import "./WorkWithUs.css";

import DeliveryMan from "../../assets/DeliveryMan.webp";
import SmartPhoneAd from "../../assets/SmartPhoneAd.svg";
import CoffeeStore from "../../assets/Restuarant.svg";

const workItems = [
  {
    image: DeliveryMan,
    imageAlt: "Delivery driver",
    eyebrow: "FOR DRIVERS",
    title: "Ride and earn",
    description:
      "Earn money on your own schedule. As a delivery driver, you can sign up in minutes.",
    linkText: "Start Earning",
  },
  {
    image: CoffeeStore,
    imageAlt: "Restaurant business",
    eyebrow: "FOR BUSINESSES",
    title: "Start Your Business",
    description:
      "Gain new customers and grow your business — your first 30 days are commission-free.",
    linkText: "Sign up for Ovena",
  },
  {
    image: SmartPhoneAd,
    imageAlt: "Ovena food delivery app",
    eyebrow: "FOR CUSTOMERS",
    title: "Delicious, delivered",
    description:
      "Discover your next favorite meal and have it delivered effortlessly, wherever you are.",
    linkText: "Get the app",
  },
];

function WorkWithUs() {
  const cardsRef = useRef([]);

  useEffect(() => {
    const cards = cardsRef.current;

    const handlePointerMove = (event, card) => {
      if (!card) return;

      // Disable the 3D effect on touch devices.
      if (window.matchMedia("(hover: none)").matches) return;

      const rect = card.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const normalizedX = (x - centerX) / centerX;
      const normalizedY = (y - centerY) / centerY;

      // Trigonometric easing creates a softer, more natural tilt.
      const rotateY =
        Math.sin(normalizedX * (Math.PI / 2)) * 7;

      const rotateX =
        -Math.sin(normalizedY * (Math.PI / 2)) * 7;

      const translateX =
        Math.sin(normalizedX * (Math.PI / 2)) * 5;

      const translateY =
        Math.sin(normalizedY * (Math.PI / 2)) * 5;

      card.style.setProperty("--rotate-x", `${rotateX}deg`);
      card.style.setProperty("--rotate-y", `${rotateY}deg`);
      card.style.setProperty("--translate-x", `${translateX}px`);
      card.style.setProperty("--translate-y", `${translateY}px`);

      // Move the glow according to the pointer position.
      card.style.setProperty(
        "--pointer-x",
        `${(x / rect.width) * 100}%`
      );

      card.style.setProperty(
        "--pointer-y",
        `${(y / rect.height) * 100}%`
      );

      card.classList.add("is-hovered");
    };

    const handlePointerLeave = (card) => {
      if (!card) return;

      card.style.setProperty("--rotate-x", "0deg");
      card.style.setProperty("--rotate-y", "0deg");
      card.style.setProperty("--translate-x", "0px");
      card.style.setProperty("--translate-y", "0px");

      card.classList.remove("is-hovered");
    };

    cards.forEach((card) => {
      if (!card) return;

      const moveHandler = (event) =>
        handlePointerMove(event, card);

      const leaveHandler = () =>
        handlePointerLeave(card);

      card.addEventListener("pointermove", moveHandler);
      card.addEventListener("pointerleave", leaveHandler);

      card._cleanup = () => {
        card.removeEventListener("pointermove", moveHandler);
        card.removeEventListener("pointerleave", leaveHandler);
      };
    });

    return () => {
      cards.forEach((card) => {
        if (card?._cleanup) {
          card._cleanup();
        }
      });
    };
  }, []);

  return (
    <section className="work_with_us_section">
      <div
        className="work_with_us_header"
        data-aos="fade-up"
        data-aos-duration="900"
      >
        <span className="work_with_us_kicker">
          WORK WITH US
        </span>

        <h1>
          Be part of the{" "}
          <span>Ovena experience.</span>
        </h1>

        <p>
          Whether you deliver, run a business, or simply love
          great food, there&apos;s a place for you here.
        </p>
      </div>

      <div className="work_with_us">
        {workItems.map((item, index) => (
          <article
            key={item.title}
            ref={(element) => {
              cardsRef.current[index] = element;
            }}
            className={`work_with_us_item ${
              index === 0 ? "first_child" : ""
            }`}
            data-aos="fade-up"
            data-aos-duration={700 + index * 250}
          >
            <div className="work_card_glow" />

            <div className="work_with_us_image">
              <div className="image_orbit orbit_one" />
              <div className="image_orbit orbit_two" />

              <img
                src={item.image}
                alt={item.imageAlt}
              />
            </div>

            <div className="work_with_us_content">
              <span className="work_with_us_eyebrow">
                {item.eyebrow}
              </span>

              <h2>{item.title}</h2>

              <p>{item.description}</p>

              <a
                href="https://one.exnesstrack.org/a/wkhqiqviry"
                target="_blank"
                rel="noopener noreferrer"
                className="work_with_us_link"
              >
                <span>{item.linkText}</span>
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default WorkWithUs;