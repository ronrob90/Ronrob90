// Run with Node.js 22: node reproduce.mjs
// Source: NVIDIA Form 10-Q for quarter ended October 25, 2026, Notes 7, 10, 13.
// https://www.sec.gov/Archives/edgar/data/1045810/000104581026000101/nvda-20261025.htm
// AI-assisted transcription and calculation; author confirms independent replication and verification.
import assert from "node:assert/strict";

const percent = (part, total) => (100 * part) / total;
const currentDataCenterShare = percent(107610, 115844);
const priorDataCenterShare = percent(51215, 57006);
const guarantees = [3.5, 105, 9.5];
const grossGuarantees = guarantees.reduce((sum, value) => sum + value, 0);
assert.equal(grossGuarantees, 118);
assert.equal((14 + 11 + 11), 36);
assert.equal(18 + 17, 35);

console.table({
  dataCenterRevenueSharePercent: currentDataCenterShare.toFixed(2),
  priorYearDataCenterRevenueSharePercent: priorDataCenterShare.toFixed(2),
  dataCenterShareChangePercentagePoints: (currentDataCenterShare - priorDataCenterShare).toFixed(2),
  disclosedDirectCustomerRevenueSharePercent: 14 + 11 + 11,
  topTwoDirectCustomerReceivablesSharePercent: 18 + 17,
  maximumGrossGuaranteesBillions: grossGuarantees,
  sbEnergyShareOfGrossGuaranteesPercent: percent(105, grossGuarantees).toFixed(2),
});

// Hypothetical stress test, USD billions; not estimated default probabilities.
function liquidityGap(withdrawals, cash, saleableAssets, haircut, borrowing) {
  return Math.max(0, withdrawals - cash - saleableAssets * (1 - haircut) - borrowing);
}
assert.equal(liquidityGap(40, 15, 20, 0.15, 0), 8);
const rows = [];
for (const withdrawals of [5, 10, 15, 20, 25, 30, 40, 50, 60]) {
  for (const haircut of [0.05, 0.15, 0.3]) {
    for (const borrowing of [0, 15]) {
      rows.push({ withdrawals, haircut, borrowing, gap: liquidityGap(withdrawals, 15, 20, haircut, borrowing) });
    }
  }
}
assert.equal(rows.length, 54);
console.table(rows);
console.log("Arithmetic checks passed. Guarantees are contingent maximums, not expected losses; the liquidity scenarios reproduce the original illustrative gap grid, not observed bank data.");
