---
title: "Entries: deciding when to get in"
module: build-a-system
order: 40
summary: A good entry is a clear, written trigger. Learn the common types, and why the entry matters less than most beginners think.
date: 2026-11-21
needs: market-structure, your-one-page-trade-plan
---

An **entry** is the rule for **when you open a trade**. Beginners obsess over it. It matters, but less than risk and exits. What it must be is **clear**, so you aren't deciding on a feeling.

## What a written entry has

1. **Context:** the situation where you'll even look (for example, "daily uptrend").
2. **Trigger:** the exact event that says "now".
3. **Order type:** how you'll get in (market or limit).
4. **Stop:** where the idea is wrong, decided **before** you enter.

## Common entry types

- **Breakout:** enter when price moves past a clear level. You get in as the move starts, but false breakouts are common.
- **Pullback:** in an uptrend, enter after a dip that holds above the last swing low. Better price, but it may never pull back.
- **Range edge:** in a sideways market, buy near the bottom of the range and sell near the top. It stops working when the range breaks.
- **Reversal:** trying to catch the turn. Tempting and often the costliest.

> **Hypothetical example.** Context: daily uptrend (higher highs and lows). Trigger: price dips to the 20-day average and closes back above it. Order: buy limit just above that candle's high. Stop: below the swing low. If any of those isn't true, no trade.

```viz
{
 "type": "chart",
 "x": "index",
 "xTicks": [],
 "padRight": 70,
 "compact": {
  "padRight": 60,
  "padLeft": 44,
  "levels": [
   {
    "y": 45.6,
    "tone": "loss",
    "label": "Stop",
    "align": "right",
    "below": true
   }
  ]
 },
 "title": "A written pullback entry",
 "alt": "Hypothetical uptrend. The price dips to its 20-day average, closes back above it, and the trader buys just above that candle, with a stop below the swing low.",
 "y": {
  "min": 38,
  "max": 57,
  "unit": "$",
  "ticks": 5
 },
 "levels": [
  {
   "y": 45.6,
   "tone": "loss",
   "label": "Stop: below the swing low",
   "align": "right",
   "below": true
  }
 ],
 "series": [
  {
   "kind": "line",
   "data": [
    [0, 38.5],
    [1, 39.3],
    [2, 40.1],
    [3, 40.8],
    [4, 41.5],
    [5, 42.2],
    [6, 42.9],
    [7, 43.6],
    [8, 44.3],
    [9, 45],
    [10, 45.6],
    [11, 46.2],
    [12, 46.6],
    [13, 46.9],
    [14, 47.1],
    [15, 47.2],
    [16, 47.3],
    [17, 47.5],
    [18, 47.8],
    [19, 48.1],
    [20, 48.5],
    [21, 48.9],
    [22, 49.4]
   ],
   "tone": "blue",
   "end": "20-day avg",
   "endDy": 10
  },
  {
   "kind": "line",
   "data": [
    [0, 40],
    [1, 41],
    [2, 42.5],
    [3, 42],
    [4, 43.5],
    [5, 45],
    [6, 44.5],
    [7, 46],
    [8, 47.5],
    [9, 47],
    [10, 48.5],
    [11, 50],
    [12, 49],
    [13, 48],
    [14, 47],
    [15, 46.2],
    [16, 46.9],
    [17, 48.4],
    [18, 49.6],
    [19, 51],
    [20, 52.5],
    [21, 53.2],
    [22, 54.8]
   ],
   "tone": "ink",
   "end": "Price",
   "endDy": -4
  }
 ],
 "marks": [
  {
   "x": 15,
   "y": 46.2,
   "dir": "up",
   "len": 26,
   "label": "Dips to the average",
   "anchor": "middle"
  },
  {
   "x": 17,
   "y": 48.4,
   "dir": "down",
   "len": 34,
   "tone": "gain",
   "label": "Closes back above: buy",
   "anchor": "end"
  }
 ],
 "caption": "Context (an uptrend), trigger (the close back above), order and stop: all four decided before the trade.",
 "provenance": {
  "constructed": true
 }
}
```

## Chasing

Entering after a big move because you can't bear to miss it is the FOMO lesson in action. If the stop would be far from your entry, the trade needs to be small, or you skip it. A distant stop means the position size has to shrink.

## Waiting is part of the entry

Many days won't have a setup. "No trade" is a position. The doing nothing lesson covers why that's a skill.

## Common mistakes

- Entering with no stop in mind.
- Changing the trigger so more trades qualify.
- Entering "a little early" to get a better price, then getting stopped.
- Using five indicators that all need to agree, so you never trade (or force it).

## Go deeper

<details><summary>Entry vs exit vs size</summary><p>Studies of trader behaviour often find that how much you risk and how you exit shape results more than the entry. A mediocre entry with good risk control beats a great entry with no plan.</p></details>

## Check yourself

<details><summary>1. What four parts does a written entry have?</summary><p>Context, trigger, order type and stop.</p></details>

<details><summary>2. What's a pullback entry?</summary><p>Entering after a dip in an uptrend that holds above the last swing low.</p></details>

<details><summary>3. Why is chasing risky?</summary><p>You enter after a big move, often near a short-term high, with a distant stop.</p></details>

<details><summary>4. What should you do when there's no setup?</summary><p>Don't trade. No trade is a valid position.</p></details>

<details><summary>5. Why is it a problem to loosen your trigger so more trades qualify?</summary><p>It drops quality and turns the rule into a feeling.</p></details>

## Try it (no real money)

Write one entry rule in four lines: context, trigger, order type, stop. Scroll through 20 past days on a chart and count how often it would have triggered.

**Key idea:** A good entry is written, specific and includes the stop. It matters, but less than sizing and exits.
