import React, { useMemo, useState } from "react";
import ControlsPanel from "./components/ControlsPanel";
import ChartsPanel from "./components/ChartsPanel";
import MetricsPanel from "./components/MetricsPanel";
import { simulateEconomics } from "./sim/Simulation";
import "./index.css";

export default function App(){
  const [stakedCapital, setStakedCapital] = useState(10000);
  const [dappDemand, setDappDemand] = useState(5000);
  const [slashingPenalty, setSlashingPenalty] = useState(15);
  const [protocolFeeRate, setProtocolFeeRate] = useState(0.01);

  const [scenarios, setScenarios] = useState([]);

  const sim = useMemo(()=> {
    return simulateEconomics({
      stakedCapital,
      dappDemand,
      slashingPenalty,
      protocolFeeRate,
      periods: 24
    });
  }, [stakedCapital, dappDemand, slashingPenalty, protocolFeeRate]);

  const timeseries = sim.timeseries;
  const projectedAPR = sim.projectedAPR;
  const totalFees = sim.totalFees;
  const latestReward = timeseries[timeseries.length - 1]?.rewardDistributed || 0;

  function saveScenario(){
    const sc = { stakedCapital, dappDemand, slashingPenalty, protocolFeeRate, id: Date.now() };
    setScenarios(prev => [sc, ...prev].slice(0,8)); // keep recent 8
  }

  function applyScenario(sc){
    setStakedCapital(sc.stakedCapital); 
    setDappDemand(sc.dappDemand); 
    setSlashingPenalty(sc.slashingPenalty); 
    setProtocolFeeRate(sc.protocolFeeRate);
  }

  return (
    <div className="app">
      <ControlsPanel
        stakedCapital={stakedCapital} setStakedCapital={setStakedCapital}
        dappDemand={dappDemand} setDappDemand={setDappDemand}
        slashingPenalty={slashingPenalty} setSlashingPenalty={setSlashingPenalty}
        protocolFeeRate={protocolFeeRate} setProtocolFeeRate={setProtocolFeeRate}
        onSaveScenario={saveScenario}
      />

      <div style={{display:'flex', flexDirection:'column', gap:12}}>
        <ChartsPanel timeseries={timeseries} scenarios={scenarios} />
        <div style={{display:'flex', gap:8, alignItems:'center', justifyContent:'space-between'}}>
          <div style={{display:'flex', gap:8, alignItems:'center'}}>
            <div style={{color:'var(--muted)'}}>Saved Scenarios</div>
            <div style={{display:'flex', gap:8}}>
              {scenarios.map((s)=>( 
                <div key={s.id} className="scenario-item">
                  <div style={{fontSize:12}}>{s.stakedCapital.toLocaleString()}</div>
                  <div style={{display:'flex', gap:6}}>
                    <button className="btn" onClick={()=>applyScenario(s)} style={{padding:'6px 8px'}}>Apply</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{display:'flex', gap:8}}>
            <button className="btn btn-purple" onClick={()=>{ setScenarios([]); }}>Clear</button>
          </div>
        </div>
      </div>

      <MetricsPanel projectedAPR={projectedAPR} totalFees={totalFees} latestReward={latestReward} />
    </div>
  );
}
