// src/components/CountUpStat.js
import 'react';
import "./CountUpStat.css";
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';

const CountUpStat = ({ end, label, prefix = '', suffix = '' }) => {
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });

  return (
    <div ref={ref} className="CountUpStat">
      <div className="countup-number">
        {inView ? (
          <CountUp
            start={0}
            end={end}
            duration={1.2}
            separator=","
            prefix={prefix}
            suffix={suffix}
          />
        ) : (
          `${prefix}${0}${suffix}`
        )}
      </div>
      <p className="countupLabel">{label}</p>
    </div>
  );
};

export default CountUpStat;