---
title: Risk and reward in plain words
module: survive-first
order: 50
summary: How to compare what a trade could make with what it could lose, and why that comparison tells you how often you need to be right.
date: 2026-11-21
needs: stop-losses
---

You now know how much you'll lose if a trade goes wrong. This lesson adds the other side: how much you might make if it goes right, and why the two belong together.

## Two words first

**Target** is the price where you plan to take your profit. Like a stop, you choose it before you trade.

**Reward to risk** is how much you could gain compared with how much you could lose. Written as a ratio, like 2:1 or "2R".

## The sum

**Reward to risk = (target − entry) ÷ (entry − stop)**

> **Hypothetical example.** The coin and prices are made up, but the arithmetic is exact.

- You buy at **$50**. Your stop is **$47.50**. Your target is **$55**.
- If you're wrong, you lose $2.50 per coin.
- If you're right, you make $5 per coin.
- $5 ÷ $2.50 = **2**. That's a **2:1** reward to risk.

If you're risking $20 (the 1% lesson), a 2:1 trade aims to make $40.

```viz
{
 "type": "chart",
 "x": "index",
 "xTicks": [],
 "padRight": 18,
 "title": "Entry, stop and target, set before you buy",
 "alt": "Chart of the hypothetical trade: entry at $50, stop at $47.50 ($2.50 below) and target at $55 ($5 above). The reward is twice the risk: 2 to 1.",
 "y": {
  "min": 46,
  "max": 56.5,
  "unit": "$",
  "ticks": 6
 },
 "levels": [
  {
   "y": 55,
   "tone": "gain",
   "label": "Target $55: +$5 a coin",
   "align": "left"
  },
  {
   "y": 50,
   "tone": "blue",
   "label": "You buy: $50",
   "align": "right",
   "below": true
  },
  {
   "y": 47.5,
   "tone": "loss",
   "label": "Stop $47.50: −$2.50 a coin",
   "align": "left",
   "below": true
  }
 ],
 "series": [
  {
   "kind": "line",
   "data": [
    [0, 50],
    [1, 49.2],
    [2, 48.4],
    [3, 49.5],
    [4, 50.6],
    [5, 51.2],
    [6, 50.4],
    [7, 51.8],
    [8, 52.9],
    [9, 52.2],
    [10, 53.6],
    [11, 54.4],
    [12, 55]
   ],
   "tone": "ink"
  }
 ],
 "caption": "Reward $5, risk $2.50: a **2:1** trade. At 2:1 you need to win at least one trade in three to break even.",
 "provenance": {
  "constructed": true
 }
}
```

## Why it matters: how often you need to be right

Here's the useful part. The ratio tells you the **win rate you need just to break even**.

**Break-even win rate = 1 ÷ (1 + reward to risk)**

| Reward to risk | You need to win at least |
| --- | --- |
| 0.5:1 | 67% of trades |
| 1:1 | 50% |
| 2:1 | 33% |
| 3:1 | 25% |

At 2:1, you can be wrong two times out of three and still break even (before fees). At 0.5:1, you need to be right two times out of three just to stand still.

<div class="calc" data-calc="rr">
  <p class="calc-row"><label>I buy at $<input data-in="entry" type="number" min="0" step="any" value="50" inputmode="decimal"></label></p>
  <p class="calc-row"><label>My stop is $<input data-in="stop" type="number" min="0" step="any" value="47.5" inputmode="decimal"></label></p>
  <p class="calc-row"><label>My target is $<input data-in="target" type="number" min="0" step="any" value="55" inputmode="decimal"></label></p>
  <p class="calc-out">Reward to risk: <strong data-out="rr">2:1</strong>. To break even I need to win at least <b data-out="be">33%</b> of trades like this.</p>
  <p class="calc-verdict" data-out="verdict"></p>
</div>

```viz
{
 "type": "bars",
 "unit": "%",
 "title": "The win rate you need just to break even",
 "alt": "Bar chart of break-even win rates: 67% at 0.5 to 1, 50% at 1 to 1, 33% at 2 to 1, 25% at 3 to 1.",
 "rows": [
  {
   "label": "Reward to risk 0.5:1",
   "value": 67
  },
  {
   "label": "Reward to risk 1:1",
   "value": 50
  },
  {
   "label": "Reward to risk 2:1",
   "value": 33
  },
  {
   "label": "Reward to risk 3:1",
   "value": 25
  }
 ],
 "caption": "Before fees. A bigger ratio needs fewer wins, but a far-away target is also reached less often.",
 "provenance": {
  "math": true
 }
}
```

## The trap: chasing big ratios

If 3:1 is good, isn't 10:1 better? Not automatically. A far-away target gets reached less often. Moving the target further out raises the ratio on paper and lowers your real win rate. The two always pull against each other.

The honest question isn't "how big is my ratio?" but "**is this target somewhere the price could realistically get to?**" For example, the last place it turned around, not a number you'd like it to reach.

## What this lesson doesn't tell you

The table shows what you *need*. It says nothing about what you'll *get*. Your actual win rate only shows up after many trades, written down honestly. That's the expectancy lesson, and the journal lesson later in Build a system.

## Common mistakes

- Choosing a target just to make the ratio look good.
- Ignoring win rate when picking a ratio.
- Counting reward without subtracting costs.

## Go deeper

<details><summary>Break-even win rate</summary><p>Break-even win rate = 1 ÷ (1 + reward-to-risk), before costs. At 1 to 1 it's 50%. At 2 to 1 it's about 33%. At 3 to 1 it's 25%.</p></details>

## Check yourself

<details><summary>1. Entry $100, stop $95, target $110. What's the reward to risk?</summary><p>You risk $5 to make $10, so 2:1.</p></details>

<details><summary>2. At 1:1, what share of trades do you need to win to break even?</summary><p>50%, before fees.</p></details>

<details><summary>3. Why not just set every target really far away for a huge ratio?</summary><p>Because far targets get reached less often. A higher ratio on paper usually means a lower win rate in practice.</p></details>

<details><summary>4. At 3 to 1, roughly what win rate breaks even before costs?</summary><p>About 25%.</p></details>

<details><summary>5. Why can a very high target ratio be a trap?</summary><p>Targets that far away are hit rarely, so the win rate falls and the plan may lose.</p></details>

## Try it (no real money)

On a chart, pick a pretend entry, a stop where your idea is wrong, and a target where the price last turned around. Work out the ratio and the break-even win rate. Would you honestly expect to win that often?

**Key idea:** Every trade has two sides. Compare what you could make with what you could lose, and you'll know how often you need to be right.
