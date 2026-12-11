---
title: Practice comparing spot and leveraged positions
module: survive-first
order: 135
section: Leverage
summary: Compare the same exposure in spot and leveraged positions, then test how a price gap can change the exit.
date: 2026-12-11
needs: perpetual-futures-and-funding, size-your-trade-from-your-stop
---

## Set up the exercise

You are comparing three **fictional** long positions in an asset priced at $100. Each position gives you $1,000 of exposure. Ignore fees and funding for the first calculation.

| Position | Exposure | Funds committed |
|---|---:|---:|
| Spot | $1,000 | $1,000 |
| 5× perpetual | $1,000 | $200 margin |
| 10× perpetual | $1,000 | $100 margin |

Assume isolated margin for the two contracts. In this simplified exercise, liquidation becomes possible when remaining margin reaches $50. Real platforms calculate margin and liquidation differently. Write down the dollar loss in each position after a 4% fall, and the remaining margin in each perpetual.

<details>
<summary>Check the first calculation</summary>

Each position loses **$40 before costs**, because each has the same $1,000 exposure. The 5× position has $160 of margin remaining and the 10× position has $60. For spot, the holding is worth $960. The leveraged losses are a larger percentage of the margin committed.

</details>

## Change the exit

You planned a stop at 4% below entry. Imagine the next available execution price is 6% lower and the stop-market order fills there. For this exercise, assume the mark price also falls 6% and liquidation is assessed before your stop fills. What happens to the two leveraged positions?

<details>
<summary>Compare the outcomes</summary>

At a 6% loss, the $1,000 position has lost **$60 before costs**. The 5× position has $140 of margin left and remains above this exercise's $50 threshold. The 10× position would have $40 left, below the threshold, so it becomes eligible for liquidation under the stated assumptions. Actual execution, liquidation prices and fees depend on the platform and can be worse than the planned stop.

</details>

## Write your review

In your own words, explain why the three positions had the same initial dollar exposure, what changed between the 5× and 10× positions, and which assumptions you would check on a real platform. No real trade is needed.

## Check yourself

<details><summary>Does a stop guarantee the planned loss?</summary><p>No. A stop-market order can execute at a different price, and a stop-limit order may not fill. Gaps, liquidity, fees and platform rules matter.</p></details>

## Sources

- [FINRA on stop-order execution](https://www.finra.org/investors/insights/stop-orders-factors-consider-during-volatile-markets)
- [Coinbase on margin and liquidation](https://help.coinbase.com/en/coinbase/derivatives/us-derivatives-risk-management-and-liquidations)
