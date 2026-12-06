---
title: "Market cycles: why markets come in waves"
module: how-markets-really-work
order: 60
summary: Bull and bear phases, the four-stage cycle, the halving and money-supply cycles, and what a cycle can and cannot tell you.
date: 2026-11-26
needs: sentiment-and-market-cycles
---

Markets rarely rise forever or fall forever. They move in **waves**, from optimism to fear and back. Knowing the shape helps you stay calm, but it is not a timetable.

## Two words first

A **bull market** is a long period of generally rising prices. A **bear market** is a long period of generally falling prices.

A **cycle** is one full swing from a low, up through a high, and back down.

## The four phases

1. **Accumulation:** after a long fall, prices are low and quiet. Few are interested. Patient buyers start to build positions.
2. **Markup (bull):** prices climb, news turns good and more people join.
3. **Distribution:** prices stall near highs. Excitement is highest and people who bought early quietly sell to late buyers.
4. **Markdown (bear):** prices fall, hope turns to fear, and many sell at a loss.

> **Hypothetical example.** A coin sits near $10 for months while nobody talks about it (accumulation). Then it rises to $50 as more people notice (markup). It then zigzags between $45 and $55 for weeks while headlines are glowing (distribution), and finally slides to $15 (markdown).

```viz
{
 "type": "chart",
 "x": "index",
 "xTicks": [],
 "padRight": 18,
 "title": "One cycle in four phases",
 "alt": "Animation of the hypothetical coin: quiet near $10 (accumulation), rising to $50 (markup), zigzagging between $45 and $55 (distribution), then sliding to $15 (markdown).",
 "y": {
  "min": 0,
  "max": 60,
  "unit": "$",
  "ticks": 4
 },
 "series": [
  {
   "kind": "line",
   "data": [
    [0, 10],
    [1, 10.5],
    [2, 9.6],
    [3, 10.4],
    [4, 9.9],
    [5, 10.2],
    [6, 14],
    [7, 20],
    [8, 27],
    [9, 35],
    [10, 43],
    [11, 50],
    [12, 46],
    [13, 54],
    [14, 47],
    [15, 55],
    [16, 45],
    [17, 52],
    [18, 44],
    [19, 36],
    [20, 29],
    [21, 22],
    [22, 18],
    [23, 15]
   ],
   "tone": "ink",
   "step": 1,
   "breaks": [5, 11, 17]
  }
 ],
 "steps": [
  {
   "note": "**Accumulation:** near $10 for months. Few are interested."
  },
  {
   "note": "**Markup:** up to $50 as more people notice."
  },
  {
   "note": "**Distribution:** $45 to $55 for weeks, headlines glowing. Early buyers sell to late ones."
  },
  {
   "note": "**Markdown:** a slide to $15, −70% from the top."
  }
 ],
 "caption": "On a real chart the phases are only clear afterwards. Nobody rings a bell at the turn.",
 "provenance": {
  "constructed": true,
  "text": "Constructed example: the prices are made up."
 }
}
```

## Why cycles happen

- **Psychology:** fear and greed feed on themselves.
- **Money:** cheap borrowing and more money in the system tend to support risk assets; the opposite hurts them (the macro lessons).
- **Leverage:** debt builds up in good times and unwinds in bad ones.
- **Supply:** in Bitcoin, the reward for creating new coins is cut roughly every four years (the **halving**). Many traders watch the cycles around it. It is a popular idea, but only a handful of cycles exist, so be humble about it.

## What a cycle can and cannot tell you

- It can remind you that **extremes do not last**, and that quiet lows follow loud highs.
- It cannot tell you **when** the turn will come. Many people have called tops and bottoms wrongly for years.
- Each cycle differs in size, speed and causes.

## How to use the idea sensibly

- In euphoria, ask what could go wrong. In despair, ask what is already priced in.
- Size positions smaller late in a long run-up.
- Do not make big, all-in bets based on a cycle theory.

## Common mistakes

- Treating a past cycle as an exact template.
- Buying at the top because "it is a bull market".
- Selling the bottom because "it is a bear market".
- Confusing a pullback with the end of the cycle.

## Go deeper

<details><summary>Cycles in other markets</summary><p>Stocks and housing also have cycles, though usually longer. The same human emotions drive them. It is one reason why old books about markets still read as modern.</p></details>

## Check yourself

<details><summary>1. Name the four phases.</summary><p>Accumulation, markup, distribution, markdown.</p></details>

<details><summary>2. Which phase has the highest excitement?</summary><p>Distribution, near the highs.</p></details>

<details><summary>3. What is the halving?</summary><p>Roughly every four years the reward for creating new Bitcoin is cut in half.</p></details>

<details><summary>4. Can a cycle tell you when the top is?</summary><p>No. It shows the shape, not the timing.</p></details>

<details><summary>5. Name two causes of cycles.</summary><p>For example psychology, money conditions, leverage, or supply changes.</p></details>

## Try it (no real money)

On a long chart of a large coin, mark where you think each phase happened. Then write what the news mood was in each.

**Key idea:** markets move in waves driven by emotion, money and leverage, but a cycle shows the shape, not the schedule.
