import React, { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";

function AnimatedValue({ value, color='var(--neon-green)' }) {
  const controls = useAnimation();
  const [prev, setPrev] = useState(value);

  useEffect(()=>{
    if (value !== prev) {
      controls.start({ scale: [1, 1.08, 1], transition: { duration: 0.45 } });
      setPrev(value);
    }
  }, [value]);

  return (
    <motion.div animate={controls} style={{fontSize:28, fontWeight:700, color}}>
      {typeof value === 'number' ? value : value}
    </motion.div>
  );
}

export default function MetricsPanel({ projectedAPR, totalFees, latestReward }) {
  return (
    <div className="metrics-panel">
      <div className="metric">
        <div className="label">Projected APR</div>
        <AnimatedValue value={`${projectedAPR.toFixed(2)}%`} />
      </div>

      <div className="metric">
        <div className="label">Total Fees (period)</div>
        <AnimatedValue value={`${totalFees.toFixed(2)} ETH`} />
      </div>

      <div className="metric">
        <div className="label">Latest Monthly Reward</div>
        <AnimatedValue value={`${latestReward.toFixed(4)} ETH`} color="var(--neon-purple)" />
      </div>
    </div>
  );
}
