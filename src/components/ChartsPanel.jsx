import React, { useMemo } from "react";
import { Line, Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { motion } from "framer-motion";
import { simulateEconomics } from "../sim/Simulation";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend);

export default function ChartsPanel({ timeseries, scenarios }) {
  const labels = timeseries.map(t => `M${t.month}`);

  const aprDataset = useMemo(()=>([{
    label: 'Current APR %',
    data: timeseries.map(t => +(t.apr * 100).toFixed(3)),
    borderColor: '#39FF14',
    backgroundColor: 'rgba(57,255,20,0.06)',
    tension: 0.3,
    pointRadius: 2,
    pointHoverRadius:4
  }]), [timeseries]);

  const securityDataset = useMemo(()=>([{
    label: 'Security Allocated',
    data: timeseries.map(t => +(t.securityAllocated).toFixed(2)),
    backgroundColor: '#9b4dff88',
    borderColor: '#9b4dff',
  }]), [timeseries]);

  const comparisonDatasets = useMemo(()=> {
    return scenarios.map((s, i) => {
      const sim = simulateEconomics({ ...s, periods: 24 });
      return {
        label: `Scenario ${i+1}`,
        data: sim.timeseries.map(t => +(t.apr * 100).toFixed(3)),
        borderColor: `hsla(${i*60},100%,50%,0.4)`,
        backgroundColor: 'transparent',
        borderDash: [6,6],
        pointRadius: 0
      };
    });
  }, [scenarios]);

  const commonOptions = {
    plugins: { legend: { display: false }, tooltip: { enabled: true } },
    scales: {
      x: { grid: { display: false }, ticks: { color:'#9a9a9a' } },
      y: { grid: { color: 'rgba(255,255,255,0.03)' }, ticks: { color:'#9a9a9a' } }
    },
    maintainAspectRatio: false
  };

  return (
    <div className="charts-panel">
      <motion.div initial={{opacity:0, y:6}} animate={{opacity:1, y:0}} transition={{duration:0.4}}>
        
        {/* First row */}
        <div style={{
          display:'flex',
          flexWrap:'wrap',
          alignItems:'stretch',
          marginBottom:12
        }}>
          <div style={{flex:1, minWidth:260}}>
            <div className="chart-title">Projected APR (monthly)</div>
            <div style={{height:220}}>
              <Line data={{ labels, datasets: [...aprDataset, ...comparisonDatasets] }} options={commonOptions} />
            </div>
          </div>

          <div style={{flex:'0 1 260px', minWidth:220}}>
            <div className="chart-title">Security Allocated</div>
            <div style={{height:220}}>
              <Bar data={{ labels, datasets: securityDataset }} options={commonOptions} />
            </div>
          </div>
        </div>

        {/* Second row */}
        <div style={{
          display:'flex',
          flexWrap:'wrap',
          gap:12,
          marginTop:8,
          alignItems:'stretch'
        }}>
          <div style={{flex:1, minWidth:240}}>
            <div className="chart-title">Fees (monthly)</div>
            <div style={{height:80}}>
              <Line data={{
                labels,
                datasets:[{ data: timeseries.map(t => +t.fees.toFixed(4)), borderColor:'#00FF88', tension:0.3, pointRadius:0 }]
              }} options={{...commonOptions, plugins:{legend:{display:false}}, scales:{x:{display:false}, y:{display:false}}, maintainAspectRatio:false}} />
            </div>
          </div>

          <div style={{flex:'0 1 200px', minWidth:180}}>
            <div className="chart-title">Pool Utilization</div>
            <div style={{height:80, display:'flex', alignItems:'center', justifyContent:'center'}}>
              <div style={{fontSize:20, color:'var(--neon-green)'}}>78%</div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
