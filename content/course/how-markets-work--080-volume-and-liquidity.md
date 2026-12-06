---
title: "Volume and liquidity: is anyone actually trading this?"
module: how-markets-work
order: 80
summary: How much trading is really happening behind a price, why thin markets are dangerous for beginners, and two quick checks before you trade anything.
date: 2026-11-21
needs: what-a-price-is
---

A price on a chart looks the same whether millions of dollars changed hands or almost nothing did. This lesson shows how to tell the difference, and why it matters a lot for your risk.

## Two words first

**Volume** is how much was traded in a period: how many coins or shares changed hands, or their total value. Most charts show it as bars along the bottom.

**Liquidity** is how easily you can buy or sell without moving the price much. Lots of orders waiting in the book, close to the current price, means high liquidity.

## Why they matter

> **Hypothetical example.** Two made-up coins, both priced at $1.

| | Coin A | Coin B |
| --- | --- | --- |
| Traded in the last 24 hours | $500 million | $40,000 |
| Spread | 0.01% | 3% |
| Selling $2,000 straight away | Barely moves the price | Might push it down 5% or more |

Both charts show "$1". But in coin B, just getting in and out could cost you several percent, before the price has moved at all. And your stop might fill far below where you set it, because there's nobody waiting to buy.

```viz
{
 "type": "bars",
 "unit": "$",
 "dec": 2,
 "title": "Selling $2,000 straight away: what it can cost",
 "alt": "Bar chart: in coin A the spread costs about $0.20 on $2,000. In coin B the spread and the price impact can cost $100 or more.",
 "rows": [
  {
   "label": "Coin A: $500 million traded a day, spread 0.01%",
   "value": -0.2
  },
  {
   "label": "Coin B: $40,000 traded a day, spread 3%",
   "value": -100,
   "text": "−$100 or more"
  }
 ],
 "caption": "Both charts say $1. Only one lets you get out near that price.",
 "provenance": {
  "constructed": true
 }
}
```

## What thin markets do to your plan

Thin markets cause three problems (Survive first looks at the costs in detail):

- **Spread** is wider, so every trade starts with a bigger loss.
- **Slippage** is bigger, so stops fill at worse prices.
- **Sudden moves** are easier, because a single large order can push the price a long way.

All of this makes your planned loss less reliable. A 1% risk on paper can become 2% or 3% in reality.

## Volume and price moves

Volume also adds context to a move:

- A price move on **high volume** means lots of people took part.
- A move on **very low volume** means only a few trades made it happen. It may say little about what most participants think.

This describes what happened. It doesn't tell you what happens next.

## Be careful with reported volume

Some smaller exchanges and tokens have been found to inflate their volume with fake trades (sometimes called wash trading). If a tiny token shows huge volume on one little-known exchange only, be sceptical. Volume spread across several well-known venues is more believable.

## Two quick checks before any trade

1. **What's the spread?** Look at the order book. If it's more than a fraction of a percent, think twice.
2. **Could you get out?** Look at how much is waiting on the bid side near the price. If your position is a big chunk of it, you'll struggle to sell without moving the price.

**See it happen.** What happens when liquidity disappears: [Read the March 2020 case study](/course/going-further/case-study-march-2020/).

## Common mistakes

- Trusting a chart on a coin with almost no volume.
- Judging a market by volume numbers you haven't checked.
- Ignoring the spread when comparing two markets.

## Go deeper

<details><summary>Reported volume can be inflated</summary><p>Some venues have reported trading volume far above what real activity supports, for example through wash trading. Prefer well-known venues, compare several sources and treat odd numbers as unverified.</p></details>

## Check yourself

<details><summary>1. Two coins have the same price. One trades $1 billion a day, the other $50,000. Which is riskier to trade, and why?</summary><p>The $50,000 one. Wider spreads, more slippage, and your stop may fill far from where you set it.</p></details>

<details><summary>2. A price jumps 20% on very low volume. What does that tell you?</summary><p>Only a few trades moved it. It may not reflect what most participants think, and it can reverse just as easily.</p></details>

<details><summary>3. Why might you be sceptical of huge volume on a tiny token?</summary><p>Some venues inflate volume with fake trades. Check whether the volume is spread across several well-known exchanges.</p></details>

<details><summary>4. What does a wide spread tell you about liquidity?</summary><p>Few buyers and sellers are close to the price, so it's less liquid and costs more to trade.</p></details>

<details><summary>5. Name two quick checks before any trade.</summary><p>Check recent volume and check the current spread.</p></details>

## Try it (no real money)

Pick two coins or stocks: one very well known, one small. For each, find the 24-hour volume and the spread in the order book. Write them side by side.

**Key idea:** A price is only as reliable as the trading behind it. Check the volume and the spread before you trust a chart.
