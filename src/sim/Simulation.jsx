export function simulateEconomics({ stakedCapital = 10000, dappDemand = 5000, slashingPenalty = 15, protocolFeeRate = 0.01, periods = 24 }) {
  const results = [];
  let totalFees = 0;

  const baseProtocolYield = 0.12;
  const monthlyBaseYield = Math.pow(1 + baseProtocolYield, 1/12) - 1;

  for (let month = 1; month <= periods; month++) {
    const demandFactor = 1 + (Math.sin(month / 6) * 0.08);
    const securityAllocated = Math.min(dappDemand * demandFactor, stakedCapital * 0.8);
    const fees = securityAllocated * protocolFeeRate;
    totalFees += fees;
    const penaltyFactor = 1 - (slashingPenalty / 100);
    const rewardDistributed = fees * penaltyFactor;
    const monthlyRewardRate = rewardDistributed / Math.max(1, stakedCapital);
    const apr = monthlyRewardRate * 12;

    results.push({
      month,
      securityAllocated,
      fees,
      rewardDistributed,
      apr,
      stakedCapital
    });

    const autoCompound = rewardDistributed * 0.5;
    stakedCapital += autoCompound;
  }

  const projectedAPR = results[results.length - 1].apr * 100;
  return { timeseries: results, projectedAPR, totalFees };
}
