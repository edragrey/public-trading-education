---
title: "Five truths worth accepting"
module: the-traders-mind
order: 30
summary: Five plain statements about markets that, once you really accept them, make trading calmer and less personal.
date: 2026-11-22
needs: think-in-probabilities
section: Understand yourself
---

Mark Douglas sets out a handful of basic truths about markets. Here they are in our own words, with a simple example for each.

## 1. Anything can happen

No matter how good a setup looks, price can do something unexpected. A surprise announcement, a big order, a sudden mood shift.

**Use it:** always have a stop. Treat "it can't fall further" as a thought, not a fact.

## 2. You don't need to know what happens next to make money

You need an edge and good risk control. The casino analogy again: it makes money without predicting any single hand.

**Use it:** stop hunting for certainty. Look for a repeatable plan.

## 3. Wins and losses are spread out at random

Even with a real edge, winners and losers arrive in an order you can't predict. Three losses in a row can happen right before a big winner.

**Use it:** expect streaks. Don't change a good plan because of a short run.

```viz
{
 "type": "chart",
 "x": "index",
 "padRight": 18,
 "title": "20 trades from a plan with an edge",
 "alt": "A running total in R over 20 simulated trades. It drops below zero after three early losses, recovers, falls back to zero during four losses in a row, and ends at +4R.",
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
    [1, 1.5],
    [2, 0.5],
    [3, -0.5],
    [4, -1.5],
    [5, 0.5],
    [6, 2.0],
    [7, 1.0],
    [8, 2.5],
    [9, 1.5],
    [10, 0.5],
    [11, 2.5],
    [12, 4.0],
    [13, 3.0],
    [14, 2.0],
    [15, 1.0],
    [16, 0.0],
    [17, 2.0],
    [18, 3.5],
    [19, 2.5],
    [20, 4.0]
   ],
   "tone": "ink",
   "step": 1,
   "end": "+4R"
  }
 ],
 "marks": [
  {
   "x": 4,
   "y": -1.5,
   "dir": "up",
   "len": 14,
   "label": "3 losses in a row",
   "anchor": "start",
   "tone": "loss",
   "step": 1
  },
  {
   "x": 16,
   "y": 0,
   "dir": "up",
   "len": 14,
   "label": "4 in a row",
   "anchor": "end",
   "tone": "loss",
   "step": 1
  }
 ],
 "caption": "Same plan, same rules, all 20 trades. The streaks were in the order, not in the plan.",
 "provenance": {
  "constructed": true,
  "text": "Constructed example: the trades are made up."
 }
}
```

## 4. An edge is just a higher chance of one outcome

It's a tilt, not a guarantee. 55% is still 45% the other way.

**Use it:** judge the plan over a series. A single loss doesn't disprove it.

## 5. Every moment in the market is unique

Two charts can look alike, yet the people, news and money behind them differ. Patterns repeat in a rough way, not in an exact way.

**Use it:** stay flexible, size small and let the stop do its job.

## Why accepting beats agreeing

Many people nod along to these. Acceptance is different: it shows up in what you do after a loss. If a stop-out still feels like a personal failure, the truth hasn't sunk in yet. That's normal, and it improves with practice.

## Common mistakes

- Agreeing with the ideas but not changing behaviour.
- Hunting for a setup that can't fail.
- Dropping a sound plan after a short bad run.

## Go deeper

<details><summary>Why 'uniqueness' matters</summary><p>If every moment were identical, you could memorise outcomes. Because it isn't, the best you can do is act on probabilities and manage the downside.</p></details>

## Check yourself

<details><summary>1. Truth 1: if anything can happen, what should you always have?</summary><p>A stop, so a surprise has a limited cost.</p></details>

<details><summary>2. Do you need to predict the next move to make money?</summary><p>No. You need an edge and good risk control.</p></details>

<details><summary>3. Why can three losses in a row come right before a big winner?</summary><p>Wins and losses are spread randomly, so streaks happen even with an edge.</p></details>

<details><summary>4. What does a 55% edge still mean for the other outcome?</summary><p>45% of the time it goes the other way, so losses are normal.</p></details>

<details><summary>5. How can you tell the truths have really sunk in?</summary><p>You react calmly to a stop-out and judge the plan over many trades, not one.</p></details>

## Try it (no real money)

Write the five truths in your own words, one line each, and keep them near your screen.

**Key idea:** Acceptance shows up in what you do after a loss, not in what you agree with.


*This lesson is inspired by the ideas in Mark Douglas's *Trading in the Zone*. It's written in our own words, and the book is well worth reading in full.*

**Educational, not financial advice.**
