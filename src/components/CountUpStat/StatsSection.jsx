import 'react';
import "./CountUpStat.css";
import CountUpStat from './CountUpStat.js';
import roughEdgeSVG from '../../assets/rough-edge.svg';

function StatsSection() {
  return (
    <div className="StatsSection">
      <div style={{ clipPath: `url(${roughEdgeSVG})` }} className="rough-edge-clip">
        {/* The rest of your content goes here */}
        <CountUpStat end={500} label="Delivery Riders
" suffix="+" />
        <CountUpStat end={1000} label="Cuisines and Groceries Available
" suffix="" />
        <CountUpStat end={2450} label="Orders Everyday" suffix="+" />
        <CountUpStat end={50000} label="satisfied customers" suffix="+" />
      </div>
    </div>
  );
}
export default StatsSection;