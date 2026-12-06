---
title: Market cap, supply and token unlocks
module: read-the-market
order: 70
summary: Why a $0.01 coin isn't "cheap", how to work out what the whole thing is valued at, and how new supply can weigh on a price.
date: 2026-11-21
section: The story
needs: what-a-market-is
---

"It's only one cent, imagine if it goes to a dollar!" This is one of the most common beginner thoughts in crypto. This lesson explains why the price of a single coin tells you almost nothing about whether it's cheap or expensive.

## Words first

**Market cap** (market capitalisation) is the total value of everything that's out there: **price × number of coins (or shares) in circulation**.

**Circulating supply** is how many coins are actually out in the market now.

**Total or maximum supply** is how many will exist eventually, including ones not released yet.

**Fully diluted value (FDV)** is the price × the maximum supply: what the whole thing would be valued at if every coin were already out.

**Unlock** is when coins that were held back (often for the team, early investors or rewards) are released and can be sold.

## Price alone is meaningless

> **Hypothetical example.** Two made-up coins.

| | Coin A | Coin B |
| --- | --- | --- |
| Price | $0.01 | $50 |
| Circulating supply | 500 billion | 10 million |
| Market cap | **$5 billion** | **$500 million** |

Coin A looks cheap at one cent. But the market already values it at **ten times** coin B. For coin A to reach $1, its market cap would have to become **$500 billion**, bigger than most companies on Earth.

<div class="calc" data-calc="market-cap">
  <p class="calc-row"><label>Price $<input data-in="price" type="number" min="0" step="any" value="0.01" inputmode="decimal"></label></p>
  <p class="calc-row"><label>Circulating supply <input class="wide" data-in="circ" type="number" min="0" step="any" value="500000000000" inputmode="decimal"></label></p>
  <p class="calc-row"><label>Maximum supply <input class="wide" data-in="max" type="number" min="0" step="any" value="1000000000000" inputmode="decimal"></label></p>
  <p class="calc-out">Market cap: <strong data-out="mcap">$5 billion</strong>. Fully diluted value: <b data-out="fdv">$10 billion</b>. Still to be released: <b data-out="locked">50%</b> of the supply.</p>
</div>

```viz
{
 "type": "bars",
 "unit": "$",
 "title": "Price per coin vs the whole market value",
 "alt": "Bar chart of market cap: coin A at $0.01 with 500 billion coins is worth $5 billion. Coin B at $50 with 10 million coins is worth $500 million.",
 "rows": [
  {
   "label": "Coin A: $0.01 × 500 billion coins",
   "value": 5000,
   "text": "$5 billion"
  },
  {
   "label": "Coin B: $50 × 10 million coins",
   "value": 500,
   "text": "$500 million"
  }
 ],
 "caption": "The “cheap” coin is already valued at ten times the other one.",
 "provenance": {
  "math": true
 }
}
```

## Stocks work the same way

A share priced at $500 isn't more "expensive" than one priced at $5. What matters is the company's total value compared with what it earns and owns. Sites that list companies by market cap show this side by side.

## Supply that hasn't arrived yet

Here's where FDV matters. If a coin has only **20%** of its supply circulating, the other **80%** will arrive over time. Every unlock adds coins that their owners may want to sell.

This doesn't mean the price must fall on an unlock day. Sometimes unlocks are expected and already reflected in the price. But **more supply needs more buyers just to keep the price steady**. A big gap between market cap and FDV is worth knowing about before you buy.

## Where to find this

Most crypto data sites show circulating supply, maximum supply, market cap and FDV for each coin, and many show an unlock schedule. The project's own documents usually list who holds what and when it unlocks. Treat any single source as a starting point, and check a second.

## Common mistakes

- Judging a coin as 'cheap' because its price is low.
- Ignoring the gap between market cap and fully diluted value.
- Not checking the unlock schedule.

## Go deeper

<details><summary>Circulating vs total supply</summary><p>Circulating supply is what's tradable now. Total supply includes coins not yet released. A coin with low circulating supply can look cheaper than it is on a fully diluted basis.</p></details>

## Check yourself

<details><summary>1. A coin costs $0.001. Is it cheap?</summary><p>You can't tell from the price. Multiply by the circulating supply to get the market cap, and compare that.</p></details>

<details><summary>2. Market cap $200 million, FDV $2 billion. What does the gap tell you?</summary><p>Only about 10% of the supply is out. The other 90% will be released over time, which adds potential sellers.</p></details>

<details><summary>3. For a coin at $0.01 with 500 billion coins out to reach $1, what would its market cap need to be?</summary><p>$500 billion (500 billion × $1).</p></details>

<details><summary>4. A coin costs $0.01 and has 100 billion coins in circulation. What's its market cap?</summary><p>$1 billion. Price alone says nothing about value.</p></details>

<details><summary>5. Why can an unlock matter for the price?</summary><p>New supply arrives and some holders may want to sell, so it needs more buyers to hold the price.</p></details>

## Try it (no real money)

Pick a coin you've heard of. Find its price, circulating supply and maximum supply. Use the calculator to work out the market cap, the FDV and how much is still to be released.

**Key idea:** A single price tells you nothing about value. Look at the market cap, and at how much supply is still on its way.
