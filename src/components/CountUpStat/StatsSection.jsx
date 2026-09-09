import React from "react";
import "./CountUpStat.css";
import CountUpStat from "./CountUpStat.js";

function StatsSection() {
  const stats = [
    {
      end: 500,
      label: "Delivery Riders",
      suffix: "+",
    },
    {
      end: 1000,
      label: "Cuisines + Groceries Available",
      suffix: "+",
    },
    {
      end: 2450,
      label: "Orders Everyday",
      suffix: "+",
    },
    {
      end: 50000,
      label: "Satisfied Customers",
      suffix: "+",
    },
  ];

  return (
    <section className="StatsSection">
      {/* Decorative background elements */}
      <div className="stats_glow stats_glow_one" />
      <div className="stats_glow stats_glow_two" />

      <div className="stats_grid" />

      {/* Section header */}
      <div className="stats_header">
        <span className="stats_kicker">OVENA BY THE NUMBERS</span>

        <h2>
          Moving more of what
          <span> matters.</span>
        </h2>

        <p>
          Thousands of customers and delivery partners trust Ovena to make
          everyday delivery simpler.
        </p>
      </div>

      {/* Statistics */}
      <div className="rough-edge-clip">
        {stats.map((stat, index) => (
          <CountUpStat
            key={stat.label}
            end={stat.end}
            label={stat.label}
            suffix={stat.suffix}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}

export default StatsSection;
