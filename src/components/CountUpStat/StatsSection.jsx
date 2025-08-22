import 'react';
import "./StatsSection.css";
import CountUpStat from './CountUpStat.js';
import roughEdgeSVG from '../../assets/rough-edge.svg';

function StatsSection() {
  return (
    <div className="StatsSection">
      <div style={{ clipPath: `url(${roughEdgeSVG})` }} className="rough-edge-clip">
        {/* The rest of your content goes here */}
        <CountUpStat end={187} label="Burgers at Hour" suffix="+" />
        <CountUpStat end={83} label="Skilled Professionals" suffix="" />
        <CountUpStat end={2450} label="Orders Everyday" suffix="+" />
        <CountUpStat end={371} label="Cups of Coffee" suffix="+" />
      </div>
    </div>
  );
}
export default StatsSection;