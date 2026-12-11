---
title: What you own as a liquidity provider
module: defi-in-practice
order: 30
summary: Calculate the result of a liquidity position, compare it with holding, and see what happens outside a concentrated range.
date: 2026-12-11
needs: swap-pricing-and-execution
---

## The pool changes your inventory

A liquidity provider, or LP, gives a pool inventory to trade against. When traders buy the rising asset from that pool, the pool's share of it falls. This means your deposit and your withdrawal can contain different quantities. Fees can compensate you for taking this inventory risk. Their total depends on activity, fee rules and your share of active liquidity.

## Compare with simply holding

This hypothetical position starts with **1 ETH and 2,000 USD-A**, each side worth $2,000. Assume a full-range constant-product pool, no fees, stable USD-A and pool prices that follow the outside market. ETH rises to $3,000.

- The starting product for this proportional share is 2,000.
- At the new price, the USD-A side equals 3,000 times the ETH side. Solving those two relationships gives **0.8165 ETH and about 2,449.49 USD-A**.
- The position is worth **$4,898.98**. Holding the initial quantities would be worth **$5,000**.
- The difference is **$101.02**, or about **2.02% of the hold value**, before fees. This is the divergence commonly called impermanent loss. The pool position gained in dollar terms and still lagged the hold benchmark.

If your share of fees was $60 at exit, it would reduce the shortfall to $41.02 before other costs. The gap can narrow if relative prices return to where they began. It can also persist through withdrawal.

## Concentrated liquidity changes the exposure

A range-based position only supplies active liquidity within its specified prices. A narrower range concentrates exposure where trading may happen. When the price leaves the range, the position is fully in one of the two assets and stops earning swap fees until it becomes active again. The full-range example above cannot size that narrower position. Read the position's current composition, range and fee history separately.

## Try it

Someone shows $60 in accrued fees and says their LP strategy clearly beat holding. What else belongs in the comparison?

<details>
<summary>Compare your answer</summary>

Value the present inventory and fees in the same currency. Subtract execution costs. Then value the initial token quantities at the same prices. Also specify the time frame and range to make the comparison repeatable.

</details>

## Check yourself

<details>
<summary>Does a pool price moving outside your range mean you keep collecting fees?</summary>

The position is inactive while the price is outside its range. Its one-sided inventory still has market value and exposure.

</details>

## Sources

- [Uniswap on impermanent loss](https://support.uniswap.org/hc/en-us/articles/20904453751693-What-is-Impermanent-Loss)
- [Uniswap on concentrated liquidity](https://developers.uniswap.org/docs/get-started/concepts/liquidity-providers/concentrated-liquidity)
