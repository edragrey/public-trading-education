---
title: "Consistency: trade the series, not the trade"
module: the-traders-mind
order: 70
summary: Doing the same sensible thing again and again is where an edge pays off. Here's what that looks like day to day.
date: 2026-11-22
needs: think-in-probabilities, a-pre-trade-checklist
section: Understand yourself
---

**Consistency** means following your plan the same way each time, whatever the last result was. It's less exciting than it sounds. That's the point.

## Think in sets of trades

Instead of asking "will this trade win?", ask "if I take my next 20 setups exactly by the rules, how do I expect it to go?"

> **Hypothetical example.** Plan: 40% win rate, 2 to 1 reward, risk 1%. In 20 trades you'd expect about 8 wins and 12 losses: 8 × 2 − 12 × 1 = +4R. But a particular 20 could easily look quite different. The aim is to take all 20 the same way.

```viz
{
 "type": "chart",
 "x": "index",
 "padRight": 30,
 "title": "8 wins, 12 losses, still +4R",
 "alt": "Running total over 20 hypothetical trades with a 40% win rate and 2-to-1 reward: 8 wins of +2R and 12 losses of −1R. It goes below zero early and ends at +4R.",
 "xLabel": "Trade number",
 "y": {
  "min": -4,
  "max": 6,
  "ticks": 6
 },
 "levels": [
  {
   "y": 0,
   "tone": "muted"
  }
 ],
 "series": [
  {
   "kind": "line",
   "data": [
    [0, 0],
    [1, -1],
    [2, 1],
    [3, 0],
    [4, -1],
    [5, -2],
    [6, 0],
    [7, -1],
    [8, -2],
    [9, 0],
    [10, -1],
    [11, 1],
    [12, 0],
    [13, -1],
    [14, 1],
    [15, 0],
    [16, 2],
    [17, 1],
    [18, 3],
    [19, 2],
    [20, 4]
   ],
   "tone": "ink",
   "step": 1,
   "end": "+4R"
  }
 ],
 "caption": "8 × 2R - 12 × 1R = +4R. Skip three of the winners out of doubt and the same set ends at −2R.",
 "provenance": {
  "constructed": true,
  "text": "Constructed example: the trades are made up."
 }
}
```

## What consistency includes

- Same risk per trade (a fixed percentage).
- Same checklist before entry.
- Same exit rules, including stops.
- Same journal entry afterwards.
- Taking **every** valid setup, and **only** valid setups.

## What breaks it

- Winning streaks that raise confidence and size.
- Losing streaks that make you doubt a good plan.
- Boredom that pushes you into low-quality trades.
- Changing rules mid-trade.

## Boring is good

When your trading feels routine, with the same steps and little drama, that's often a sign you're doing it right. Excitement and dread both suggest emotion is steering.

## Review in batches

Check the plan after a set number of trades (say 20 or 30), not after each one. If the data says it's not working, change it deliberately, one thing at a time, as the earlier lessons on reviews and rule changes describe.

## Common mistakes

- Changing size with recent results.
- Skipping valid setups after a loss.
- Reviewing the plan after every single trade.

## Go deeper

<details><summary>Variance and sample size</summary><p>The fewer the trades, the wider the spread of possible results. That's why batches of 20 to 30 are a minimum for a first look, and more is better.</p></details>

## Check yourself

<details><summary>1. What does 'trade the series' mean?</summary><p>Judge and follow your plan across a set of trades, not one trade at a time.</p></details>

<details><summary>2. Plan: 40% win rate, 2 to 1 reward. Roughly what's the expected result over 20 trades, in R?</summary><p>8 wins × 2 − 12 losses × 1 = +4R, though the real result can differ.</p></details>

<details><summary>3. Name two things consistency includes.</summary><p>For example fixed risk per trade, the same checklist, the same exits, the same journal entry.</p></details>

<details><summary>4. Why can a routine, dull feeling be a good sign?</summary><p>It suggests emotion isn't steering the decisions.</p></details>

<details><summary>5. When should you review the plan?</summary><p>After a set batch of trades (for example 20 or 30), not after each trade.</p></details>

## Try it (no real money)

Write your own consistency list: risk, checklist, exits, journal. Tick it off for every paper trade.

**Key idea:** Consistency is doing the same sensible thing, trade after trade, and letting the edge play out.


*This lesson is inspired by the ideas in Mark Douglas's *Trading in the Zone*. It's written in our own words, and the book is well worth reading in full.*

**Educational, not financial advice.**
