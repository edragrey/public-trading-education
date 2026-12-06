---
title: "Market structure: highs, lows and what a trend is made of"
module: read-the-market
order: 30
summary: A trend is a pattern of swing highs and swing lows. Learn to mark them, and to see when the pattern has changed.
date: 2026-11-21
section: The chart
needs: trends-ranges-support-resistance
---

The last lesson used the word "trend". Here is the exact way traders decide whether one is there.

## Swing highs and swing lows

Prices don't move in a straight line. They move up, pause, pull back, and move again. The turning points are:

- **Swing high:** a peak, with lower prices on both sides of it.
- **Swing low:** a trough, with higher prices on both sides of it.

## How they define a trend

- **Uptrend:** a series of **higher highs and higher lows**. Each peak and each dip ends above the previous one.
- **Downtrend:** a series of **lower highs and lower lows**.
- **Range (sideways):** highs and lows stay in roughly the same band.

> **Hypothetical example.** A coin makes swing lows at $50, $54, $58 and swing highs at $60, $65, $70. Each is higher than the last: that's an uptrend. If it then falls to $55, below the last low of $58, the pattern of higher lows has **broken**.

## A break in structure

A **break of structure** is when the pattern fails. In an uptrend, the first lower low is a warning that buyers may be losing control. It's not proof of a new downtrend. It simply means the old description no longer fits.

This is a useful way to use structure: not to predict, but to know **when your idea is wrong**. If you bought because of higher lows, a break below the last higher low is a natural place to admit you were wrong.

```viz
{
 "type": "chart",
 "x": "index",
 "xTicks": [],
 "padRight": 18,
 "title": "Higher highs, higher lows, then a break",
 "alt": "Animation of the hypothetical coin: swing lows at $50, $54 and $58, swing highs at $60, $65 and $70: an uptrend. Then the price falls to $55, below the last swing low at $58: the structure breaks.",
 "y": {
  "min": 45,
  "max": 75,
  "unit": "$",
  "ticks": 4
 },
 "levels": [
  {
   "y": 58,
   "tone": "loss",
   "label": "Last swing low $58",
   "align": "left",
   "below": true,
   "step": 2
  }
 ],
 "series": [
  {
   "kind": "line",
   "data": [
    [0, 52],
    [1, 50],
    [2, 55],
    [3, 60],
    [4, 57],
    [5, 54],
    [6, 59],
    [7, 65],
    [8, 61],
    [9, 58],
    [10, 63],
    [11, 70],
    [12, 64],
    [13, 59],
    [14, 55]
   ],
   "tone": "ink",
   "step": 1,
   "breaks": [11]
  }
 ],
 "marks": [
  {
   "x": 1,
   "y": 50,
   "dir": "up",
   "len": 14,
   "label": "$50",
   "anchor": "middle",
   "tone": "blue",
   "step": 1
  },
  {
   "x": 5,
   "y": 54,
   "dir": "up",
   "len": 14,
   "label": "$54",
   "anchor": "middle",
   "tone": "blue",
   "step": 1
  },
  {
   "x": 9,
   "y": 58,
   "dir": "up",
   "len": 14,
   "label": "$58",
   "anchor": "middle",
   "tone": "blue",
   "step": 1
  },
  {
   "x": 3,
   "y": 60,
   "dir": "down",
   "len": 14,
   "label": "$60",
   "anchor": "middle",
   "step": 1
  },
  {
   "x": 7,
   "y": 65,
   "dir": "down",
   "len": 14,
   "label": "$65",
   "anchor": "middle",
   "step": 1
  },
  {
   "x": 11,
   "y": 70,
   "dir": "down",
   "len": 14,
   "label": "$70",
   "anchor": "middle",
   "step": 1
  }
 ],
 "steps": [
  {
   "note": "Each low is higher than the last, and so is each high: an **uptrend**."
  },
  {
   "note": "The price falls to **$55**, below the last swing low at $58. The uptrend's structure is **broken**."
  }
 ],
 "provenance": {
  "constructed": true
 }
}
```

## Structure depends on timeframe

The same chart can show an uptrend on the daily chart and a downtrend on the 15-minute chart. Always say which timeframe you mean. A common habit is to read the bigger timeframe first, then look closer.

## Common mistakes

- Drawing the swing points after the fact, when the answer is obvious. Practise on a chart you scroll forward one candle at a time.
- Marking every tiny wiggle as a swing. Pick a timeframe and ignore noise below it.
- Treating a break as a certainty.

## Go deeper

<details><summary>Why traders look for "pullbacks"</summary><p>In an uptrend, a drop that stays above the previous swing low is called a <strong>pullback</strong>. Some traders wait for these instead of buying after a long run. Nothing guarantees a pullback will stop where they hope. It just gives a clear point where the idea is wrong.</p></details>

## Check yourself

<details><summary>1. What makes an uptrend?</summary><p>Higher highs and higher lows.</p></details>

<details><summary>2. Lows at $20, $18, $15. Highs at $25, $22, $19. Trend?</summary><p>Downtrend: lower highs and lower lows.</p></details>

<details><summary>3. What does a break of structure tell you?</summary><p>The pattern that defined the trend has failed. It's a warning, not a forecast.</p></details>

<details><summary>4. Can one chart be in an uptrend and a downtrend at once?</summary><p>Yes, on different timeframes.</p></details>

<details><summary>5. Why mark swings on a chart you reveal one candle at a time?</summary><p>Marking them with hindsight makes everything look obvious. Live, it isn't.</p></details>

## Try it (no real money)

Open a daily chart. Mark the last six swing highs and lows. Decide the trend. Then reveal the next ten candles and note whether the structure held or broke.

**Key idea:** A trend is higher highs and higher lows (or the reverse). Structure helps you see when your idea is wrong, not what comes next.
