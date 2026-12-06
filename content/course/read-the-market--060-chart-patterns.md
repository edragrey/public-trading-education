---
title: "Chart patterns: what they are and how much to trust them"
module: read-the-market
order: 60
summary: Triangles, flags, double tops and the rest. What patterns describe, why they're easy to see only afterwards, and how to treat them.
date: 2026-11-21
optional: true
section: The chart
needs: trends-ranges-support-resistance
---

Traders name shapes that prices often draw. Here are the common ones, and a warning about all of them.

## What a pattern is

A **chart pattern** is a recognisable shape in price, built from swing highs and lows (see the structure lesson). People name it because they've seen similar shapes before, and because many people watch the same ones.

## A few common patterns

- **Double top:** price hits a high, falls, rises to about the same high, and fails. Some read it as buyers failing twice at the same area. A **double bottom** is the mirror image.
- **Triangle:** highs get lower while lows get higher, so price squeezes into a point. It describes pressure building, with no promise about direction.
- **Flag:** a sharp move, then a small, tidy drift against it, before the move may continue.
- **Head and shoulders:** three peaks with the middle one highest. Some read it as an uptrend losing strength.
- **Range breakout:** price leaves a long sideways band.

## The honest part

- **Patterns are clearer afterwards.** On a finished chart every shape looks obvious. Live, many "patterns" never complete.
- **They're subjective.** Two traders can draw different lines on the same chart.
- **Results are mixed.** No pattern works every time. A pattern is a guide to where you'd be wrong, not a forecast.
- **Breakouts often fail.** Price pokes out, pulls people in, and returns. That's a **false breakout**.

> **Hypothetical example.** A coin forms a double top near $80. A trader sells and puts a stop just above $80. If it breaks above, they're out with a small loss. If it falls, they've profited. The pattern gave a clear place to be wrong, and that is its real use.

```viz
{
 "type": "chart",
 "x": "index",
 "xTicks": [],
 "padRight": 18,
 "title": "A possible double top, with the exit decided first",
 "alt": "Hypothetical chart: the price reaches about $80 twice and turns down both times. A trader sells after the second top, with a stop just above $80.",
 "y": {
  "min": 62,
  "max": 86,
  "unit": "$",
  "ticks": 4
 },
 "levels": [
  {
   "y": 81.5,
   "tone": "loss",
   "label": "Stop just above $80: the idea fails here",
   "align": "left"
  }
 ],
 "compact": {
  "levels": [
   {
    "y": 81.5,
    "tone": "loss",
    "label": "Stop above $80",
    "align": "left"
   }
  ]
 },
 "series": [
  {
   "kind": "line",
   "data": [
    [0, 66],
    [1, 69],
    [2, 73],
    [3, 77],
    [4, 79.5],
    [5, 76],
    [6, 72.5],
    [7, 74.5],
    [8, 77.5],
    [9, 79.7],
    [10, 76.5],
    [11, 73],
    [12, 71.5],
    [13, 69],
    [14, 66]
   ],
   "tone": "ink"
  }
 ],
 "marks": [
  {
   "x": 4,
   "y": 79.5,
   "dir": "up",
   "len": 50,
   "label": "Top 1",
   "anchor": "middle"
  },
  {
   "x": 9,
   "y": 79.7,
   "dir": "up",
   "len": 50,
   "label": "Top 2",
   "anchor": "middle"
  }
 ],
 "caption": "If it breaks above $80, the trader is out with a small, planned loss. The pattern is a reason to look, not a promise.",
 "provenance": {
  "constructed": true
 }
}
```

## A better way to use a pattern

1. See a possible pattern.
2. Ask: **where does this idea fail?** Put the stop there.
3. Size the trade so that failing costs about 1% of your account.
4. Accept that it may simply not work.

## Common mistakes

- Seeing patterns that are not there because you want to trade.
- Entering before the pattern is complete.
- Ignoring the bigger trend and the timeframe.
- Treating a name like "head and shoulders" as a prediction.

## Go deeper

<details><summary>Volume with patterns</summary><p>Some traders want a breakout to come with higher volume as extra evidence that many people are involved. Even then, it improves odds a little; it doesn't remove failure.</p></details>

## Check yourself

<details><summary>1. What does a double top describe?</summary><p>Price failing twice at about the same high.</p></details>

<details><summary>2. Does a triangle tell you which way price will break?</summary><p>No. It shows pressure building, not direction.</p></details>

<details><summary>3. What is a false breakout?</summary><p>Price leaves a range, then returns, trapping people who entered.</p></details>

<details><summary>4. Why are patterns easy to see on old charts?</summary><p>You already know how they ended.</p></details>

<details><summary>5. What's the best practical use of a pattern?</summary><p>To define where the idea is wrong, so you can place a stop and size the trade.</p></details>

## Try it (no real money)

Find five "double tops" on any chart. For each, note whether price fell, ranged or broke up afterwards. Count how many worked.

**Key idea:** Patterns are shapes people agree on, easy to see afterwards and uncertain live. Use them to decide where you're wrong, not to predict.
