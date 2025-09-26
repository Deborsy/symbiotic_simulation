import { motion} from 'framer-motion'

export default function ControlsPanel({
  stakedCapital, setStakedCapital,
  dappDemand, setDappDemand,
  slashingPenalty, setSlashingPenalty,
  protocolFeeRate, setProtocolFeeRate,
  onSaveScenario
}) {
  return (
    <div className="controls-panel">
      <h3 style={{marginBottom:12}}>Simulation Controls</h3>

      <div className="control-row">
        <label>Staked Capital (ETH)</label>
        <div className="row-inline">
          <input className="slider" type="range" min="1000" max="200000" value={stakedCapital} onChange={(e)=>setStakedCapital(Number(e.target.value))} />
          <div className="small-card">{stakedCapital.toLocaleString()} ETH</div>
        </div>
      </div>

      <div className="control-row">
        <label>dApp Demand (ETH)</label>
        <div className="row-inline">
          <input className="slider" type="range" min="0" max="200000" value={dappDemand} onChange={(e)=>setDappDemand(Number(e.target.value))} />
          <div className="small-card">{dappDemand.toLocaleString()} ETH</div>
        </div>
      </div>

      <div className="control-row">
        <label>Slashing Penalty (%)</label>
        <div className="row-inline">
          <input className="slider purple" type="range" min="0" max="100" value={slashingPenalty} onChange={(e)=>setSlashingPenalty(Number(e.target.value))} />
          <div className="small-card">{slashingPenalty}%</div>
        </div>
      </div>

      <div className="control-row">
        <label>Protocol Fee Rate (%)</label>
        <div className="row-inline">
          <input className="slider" type="range" min="0" max="5" step="0.1" value={protocolFeeRate*100} onChange={(e)=>setProtocolFeeRate(Number(e.target.value)/100)} />
          <div className="small-card">{(protocolFeeRate*100).toFixed(2)}%</div>
        </div>
      </div>

      <div style={{display:'flex', gap:8, marginTop:10}}>
        <motion.button whileHover={{ scale: 1.03 }} className="btn btn-green" onClick={()=>{
          if (onSaveScenario) onSaveScenario();
        }}>Save Scenario</motion.button>
        <motion.button whileHover={{ scale:1.03 }} className="btn btn-gray" onClick={()=>{
          // quick reset
          setStakedCapital(10000); setDappDemand(5000); setSlashingPenalty(15); setProtocolFeeRate(0.01);
        }}>Reset</motion.button>
      </div>
    </div>
  );
}
