import React from "react";
import "./CountUpStat.css";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

const CountUpStat = ({ end, label, prefix = "", suffix = "", index = 0 }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.25,
  });

  return (
    <article
      ref={ref}
      className="CountUpStat"
      style={{
        "--stat-delay": `${index * 120}ms`,
      }}
    >
      <div className="CountUpStat_inner">
        <span className="CountUpStat_index">0{index + 1}</span>

        <div className="countup-number">
          {inView ? (
            <CountUp
              start={0}
              end={end}
              duration={1.8}
              separator=","
              prefix={prefix}
              suffix={suffix}
            />
          ) : (
            `${prefix}0${suffix}`
          )}
        </div>

        <p className="countupLabel">{label}</p>

        <span className="CountUpStat_line" />
      </div>
    </article>
  );
};

export default CountUpStat;
