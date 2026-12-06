---
title: "Reading a chart top-down, start to finish"
module: read-the-market
order: 65
section: The chart
summary: A repeatable order for reading any chart, from the big picture to a plan, worked through one hypothetical example.
date: 2026-11-26
needs: trends-ranges-support-resistance, volatility-and-atr
---

You now know several tools. The skill is using them in a sensible **order**, so you don't jump straight to a tiny chart and get lost. This lesson puts them together.

## Two words first

**Top-down** means starting with the big picture (a long timeframe) and zooming in step by step.

**Confluence** means several separate clues pointing the same way. One clue is weak; several together are stronger. None is a guarantee.

## The six steps

1. **Higher timeframe: what is the trend?** Weekly or daily. Up, down or sideways?
2. **Mark the key areas:** support, resistance and trendlines.
3. **Where is price now?** Near an area, or in the middle of nowhere?
4. **Check the extras:** moving averages, volume, RSI. Do they agree or disagree?
5. **Zoom in for timing:** a lower timeframe (4-hour or 1-hour) for a precise entry and stop.
6. **Write the plan:** entry, stop (sized with ATR), target, size.

## A worked example

> **Hypothetical coin, made-up numbers.**
> 1. **Weekly:** higher highs and higher lows for months. Uptrend.
> 2. **Daily:** support around $80 (touched three times); a rising trendline close to it; resistance at $120.
> 3. **Now:** price has pulled back from $115 to about $84, near that support and trendline.
> 4. **Extras:** the pullback came on **lower volume**; the 50-day moving average sits near $82; RSI has cooled from overbought to the middle. They broadly agree.
> 5. **4-hour:** price made a higher low and bounced on a bullish candle at $85.
> 6. **Plan:** buy $85. ATR is $4, so stop 2 × ATR below = **$77**. Target near $115, about 3.75R (risk $8, reward $30). Risk 1% of the account.
>
> Several clues agree. It is still only a plan. If the stop is hit, the plan was wrong and the loss is small.

```viz
{
 "type": "chart",
 "x": "index",
 "xTicks": [],
 "padRight": 18,
 "title": "The worked example as a plan",
 "alt": "Hypothetical coin pulls back from $115 to about $84, near support at $80. Plan: buy at $85, stop at $77 (2 × ATR of $4 below), target near $115.",
 "y": {
  "min": 70,
  "max": 125,
  "unit": "$",
  "ticks": 5
 },
 "levels": [
  {
   "y": 115,
   "tone": "gain",
   "label": "Target near $115: +$30",
   "align": "right"
  },
  {
   "y": 85,
   "tone": "blue",
   "label": "Buy $85",
   "align": "right"
  },
  {
   "y": 80,
   "tone": "muted",
   "label": "Support about $80",
   "align": "left"
  },
  {
   "y": 77,
   "tone": "loss",
   "label": "Stop $77: −$8",
   "align": "left",
   "below": true
  }
 ],
 "series": [
  {
   "kind": "line",
   "data": [
    [0, 92],
    [1, 100],
    [2, 108],
    [3, 115],
    [4, 109],
    [5, 102],
    [6, 95],
    [7, 89],
    [8, 84],
    [9, 85]
   ],
   "tone": "ink"
  }
 ],
 "caption": "Risk $8, reward $30: about 3.75R. Several clues agree, and it is still only a plan.",
 "provenance": {
  "constructed": true
 }
}
```

## What you do when clues disagree

If the weekly trend is down but you want a daily buy, or volume rises on a drop, **wait** or skip. A chart with mixed signals is not a failure. It is a chart telling you there is no clear trade.

## Common mistakes

- Starting on a 1-minute chart.
- Counting indicators instead of understanding them.
- Looking only for clues that agree with what you want.
- Skipping the plan, so there is no stop and no size.

## Go deeper

<details><summary>Why timeframes agree or fight</summary><p>A buy on the 1-hour chart inside a weekly downtrend is trading against the bigger current. It can work, but you are swimming upstream, so size smaller or skip.</p></details>

## Check yourself

<details><summary>1. What do you check first, top-down?</summary><p>The trend on a higher timeframe.</p></details>

<details><summary>2. What is confluence?</summary><p>Several separate clues pointing the same way.</p></details>

<details><summary>3. Why zoom in last?</summary><p>The lower timeframe gives better timing and a tighter stop, once the big picture is clear.</p></details>

<details><summary>4. The weekly trend is down and you want a daily buy. What now?</summary><p>Be cautious: wait, skip or size smaller. You are trading against the larger trend.</p></details>

<details><summary>5. What ends the process?</summary><p>A written plan: entry, stop, target and size.</p></details>

## Try it (no real money)

Pick a coin. Walk the six steps on paper, from weekly to 4-hour, and write the plan. Don't trade it; follow it for a week.

**Key idea:** read a chart in order, big picture first, then areas, then extras, then timing, and finish with a written plan.
