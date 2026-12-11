---
title: From a swap quote to the actual fill
module: defi-in-practice
order: 20
summary: Use pool reserves to price a swap and distinguish price impact, slippage and transaction costs.
date: 2026-12-11
needs: wallets-approvals-and-signatures
---

## The pool is the other side of the swap

A decentralised exchange can use an automated market maker, or AMM. A pool holds reserves of two tokens. A classic constant-product pool prices a swap by keeping the product of the reserves constant before fees. Other designs use different curves or liquidity ranges. The curve and the liquidity available at the prices you trade both matter.

Consider a frictionless pool with 100 A and 10,000 USD-A. Its starting spot price is 100 USD-A per A. The reserve product is 1,000,000. Add 1,000 USD-A, so the stablecoin reserve is 11,000. Divide 1,000,000 by 11,000 to get about 90.91 A left in the pool. You receive **9.09 A**. Your average execution price is about **110 USD-A per A**. The 100 spot price described the next tiny trade at the starting balances.

## Read four numbers

| Quote field | What it tells you |
|---|---|
| Expected amount out | An estimate using the route and pool state at quote time. |
| Price impact | How much the trade itself moves execution away from the pre-trade price. Checking two sizes reveals how quickly the quote deteriorates. |
| Minimum received | The output floor the transaction will accept. A 1.5% tolerance on a 9.09 A quote sets a floor near 8.954 A. |
| Network fee | What it costs to submit on-chain. The swap fee may already be included in the quote. A reverted transaction can still cost gas. |

Slippage is the change between the quoted and realised execution. If 9.09 A was quoted and 9.00 arrived, the shortfall is about **0.99%**. Your size caused the impact already present in the quote. Changes in the pool before inclusion can cause the later shortfall. A wider tolerance permits a worse fill before the transaction reverts.

## Try it

Imagine swapping 100 USD-A in the same pool. Ignoring fees, what arrives and what is the average price? Compare it with the larger swap.

<details>
<summary>See the calculation</summary>

The stablecoin reserve becomes 10,100. The token reserve becomes about 99.0099 A. You receive 0.9901 A at an average of about 101 USD-A per A. The cost per token moved much less than in the 1,000 USD-A example.

</details>

## Check yourself

<details>
<summary>Does the minimum received include a prediction of what you will get?</summary>

It defines the least the transaction can accept under that constraint. Use expected output for the quote and minimum received for the worst allowed output.

</details>

## Sources

- [Uniswap v2 pricing](https://developers.uniswap.org/docs/protocols/v2/concepts/pricing)
- [Uniswap on price impact and slippage](https://support.uniswap.org/hc/en-us/articles/8643794102669-Price-Impact-vs-Price-Slippage)
