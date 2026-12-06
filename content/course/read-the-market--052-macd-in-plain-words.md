---
title: "MACD, in plain words"
module: read-the-market
order: 52
summary: The MACD compares a fast and a slow moving average to show whether momentum is building or fading. Here is how to read it without the jargon.
date: 2026-11-26
section: The chart
needs: moving-averages, momentum-and-rsi
---

You already know a moving average smooths price. The **MACD** (say "mack-dee") uses two of them to show whether price is speeding up or slowing down. It's drawn under the chart, like the RSI.

## Two words first

- **Fast average:** reacts quickly to recent prices (usually the last 12 candles).
- **Slow average:** reacts slowly (usually the last 26 candles).

## What it is made of

1. **The MACD line:** the fast average minus the slow average. When price has been rising, the fast one sits above the slow one, so the line is above zero. When price has been falling, it's below zero.
2. **The signal line:** a smoothed version of the MACD line (usually 9 candles). It's slower, so the MACD line crosses it from time to time.
3. **The histogram:** the little bars showing the gap between the MACD line and the signal line. Bars growing means momentum is building; bars shrinking means it's fading.

> **Hypothetical example.** A coin has been climbing. The fast average is $104 and the slow average is $100, so the MACD line reads +4. A week later the climb slows: fast $105, slow $103, MACD +2. Price is still rising, but the MACD is falling. Momentum is fading even though the price hasn't turned yet.

## How people read it

- **Above or below zero:** above zero means the recent trend is up; below zero, down.
- **Crossovers:** the MACD line crossing above the signal line is read as momentum turning up; crossing below, turning down.
- **Divergence:** price makes a new high but the MACD makes a lower high. Like the RSI, it hints the push is weakening.

```viz
{
 "type": "chart",
 "height": 260,
 "padRight": 70,
 "compact": {
  "padRight": 60,
  "padLeft": 50
 },
 "title": "Real Bitcoin MACD (12, 26, 9), August to 5 December 2026",
 "alt": "Bitcoin's MACD line and signal line. In early September the lines cross three times in three days. The MACD line crosses below its signal on 21 September, the day of the price peak, goes below zero on 23 October and keeps falling into December.",
 "y": {
  "ticks": 5,
  "unit": "$"
 },
 "levels": [
  {
   "y": 0,
   "tone": "muted",
   "dash": false
  }
 ],
 "series": [
  {
   "kind": "line",
   "data": [
    ["2026-08-01", 180],
    ["2026-08-02", 127],
    ["2026-08-03", 78],
    ["2026-08-04", 45],
    ["2026-08-05", 31],
    ["2026-08-06", 25],
    ["2026-08-07", 33],
    ["2026-08-08", 51],
    ["2026-08-09", 73],
    ["2026-08-10", 81],
    ["2026-08-11", 74],
    ["2026-08-12", 55],
    ["2026-08-13", 31],
    ["2026-08-14", -3],
    ["2026-08-15", -41],
    ["2026-08-16", -82],
    ["2026-08-17", -96],
    ["2026-08-18", -90],
    ["2026-08-19", 3],
    ["2026-08-20", 203],
    ["2026-08-21", 546],
    ["2026-08-22", 937],
    ["2026-08-23", 1348],
    ["2026-08-24", 1766],
    ["2026-08-25", 2155],
    ["2026-08-26", 2509],
    ["2026-08-27", 2835],
    ["2026-08-28", 3083],
    ["2026-08-29", 3268],
    ["2026-08-30", 3386],
    ["2026-08-31", 3465],
    ["2026-09-01", 3487],
    ["2026-09-02", 3464],
    ["2026-09-03", 3468],
    ["2026-09-04", 3456],
    ["2026-09-05", 3428],
    ["2026-09-06", 3393],
    ["2026-09-07", 3328],
    ["2026-09-08", 3230],
    ["2026-09-09", 3105],
    ["2026-09-10", 2937],
    ["2026-09-11", 2753],
    ["2026-09-12", 2563],
    ["2026-09-13", 2368],
    ["2026-09-14", 2195],
    ["2026-09-15", 2000],
    ["2026-09-16", 1805],
    ["2026-09-17", 1620],
    ["2026-09-18", 1518],
    ["2026-09-19", 1477],
    ["2026-09-20", 1471],
    ["2026-09-21", 1571],
    ["2026-09-22", 1722],
    ["2026-09-23", 1863],
    ["2026-09-24", 1988],
    ["2026-09-25", 2086],
    ["2026-09-26", 2163],
    ["2026-09-27", 2219],
    ["2026-09-28", 2237],
    ["2026-09-29", 2228],
    ["2026-09-30", 2198],
    ["2026-10-01", 2170],
    ["2026-10-02", 2135],
    ["2026-10-03", 2095],
    ["2026-10-04", 2079],
    ["2026-10-05", 2062],
    ["2026-10-06", 2036],
    ["2026-10-07", 1966],
    ["2026-10-08", 1843],
    ["2026-10-09", 1703],
    ["2026-10-10", 1561],
    ["2026-10-11", 1434],
    ["2026-10-12", 1289],
    ["2026-10-13", 1160],
    ["2026-10-14", 1020],
    ["2026-10-15", 887],
    ["2026-10-16", 754],
    ["2026-10-17", 624],
    ["2026-10-18", 511],
    ["2026-10-19", 411],
    ["2026-10-20", 341],
    ["2026-10-21", 309],
    ["2026-10-22", 259],
    ["2026-10-23", 197],
    ["2026-10-24", 125],
    ["2026-10-25", 39],
    ["2026-10-26", -53],
    ["2026-10-27", -130],
    ["2026-10-28", -187],
    ["2026-10-29", -281],
    ["2026-10-30", -404],
    ["2026-10-31", -534],
    ["2026-11-01", -648],
    ["2026-11-02", -768],
    ["2026-11-03", -875],
    ["2026-11-04", -916],
    ["2026-11-05", -983],
    ["2026-11-06", -1063],
    ["2026-11-07", -1146],
    ["2026-11-08", -1239],
    ["2026-11-09", -1322],
    ["2026-11-10", -1418],
    ["2026-11-11", -1508],
    ["2026-11-12", -1629],
    ["2026-11-13", -1809],
    ["2026-11-14", -2078],
    ["2026-11-15", -2366],
    ["2026-11-16", -2652],
    ["2026-11-17", -2915],
    ["2026-11-18", -3173],
    ["2026-11-19", -3425],
    ["2026-11-20", -3700],
    ["2026-11-21", -3946],
    ["2026-11-22", -4136],
    ["2026-11-23", -4271],
    ["2026-11-24", -4378],
    ["2026-11-25", -4442],
    ["2026-11-26", -4463],
    ["2026-11-27", -4457],
    ["2026-11-28", -4432],
    ["2026-11-29", -4377],
    ["2026-11-30", -4302],
    ["2026-12-01", -4208],
    ["2026-12-02", -4108],
    ["2026-12-03", -4099],
    ["2026-12-04", -4255],
    ["2026-12-05", -4534]
   ],
   "tone": "muted",
   "end": "Signal",
   "endDy": -8
  },
  {
   "kind": "line",
   "data": [
    ["2026-08-01", -56],
    ["2026-08-02", -87],
    ["2026-08-03", -115],
    ["2026-08-04", -90],
    ["2026-08-05", -24],
    ["2026-08-06", 1],
    ["2026-08-07", 68],
    ["2026-08-08", 123],
    ["2026-08-09", 160],
    ["2026-08-10", 113],
    ["2026-08-11", 44],
    ["2026-08-12", -18],
    ["2026-08-13", -67],
    ["2026-08-14", -140],
    ["2026-08-15", -192],
    ["2026-08-16", -245],
    ["2026-08-17", -154],
    ["2026-08-18", -65],
    ["2026-08-19", 373],
    ["2026-08-20", 1007],
    ["2026-08-21", 1915],
    ["2026-08-22", 2504],
    ["2026-08-23", 2990],
    ["2026-08-24", 3437],
    ["2026-08-25", 3711],
    ["2026-08-26", 3923],
    ["2026-08-27", 4142],
    ["2026-08-28", 4074],
    ["2026-08-29", 4006],
    ["2026-08-30", 3862],
    ["2026-08-31", 3778],
    ["2026-09-01", 3577],
    ["2026-09-02", 3371],
    ["2026-09-03", 3485],
    ["2026-09-04", 3406],
    ["2026-09-05", 3319],
    ["2026-09-06", 3254],
    ["2026-09-07", 3068],
    ["2026-09-08", 2835],
    ["2026-09-09", 2608],
    ["2026-09-10", 2262],
    ["2026-09-11", 2017],
    ["2026-09-12", 1807],
    ["2026-09-13", 1586],
    ["2026-09-14", 1504],
    ["2026-09-15", 1218],
    ["2026-09-16", 1025],
    ["2026-09-17", 880],
    ["2026-09-18", 1113],
    ["2026-09-19", 1313],
    ["2026-09-20", 1447],
    ["2026-09-21", 1970],
    ["2026-09-22", 2324],
    ["2026-09-23", 2431],
    ["2026-09-24", 2488],
    ["2026-09-25", 2479],
    ["2026-09-26", 2471],
    ["2026-09-27", 2440],
    ["2026-09-28", 2310],
    ["2026-09-29", 2194],
    ["2026-09-30", 2075],
    ["2026-10-01", 2059],
    ["2026-10-02", 1994],
    ["2026-10-03", 1939],
    ["2026-10-04", 2015],
    ["2026-10-05", 1991],
    ["2026-10-06", 1933],
    ["2026-10-07", 1687],
    ["2026-10-08", 1351],
    ["2026-10-09", 1141],
    ["2026-10-10", 992],
    ["2026-10-11", 926],
    ["2026-10-12", 712],
    ["2026-10-13", 641],
    ["2026-10-14", 460],
    ["2026-10-15", 356],
    ["2026-10-16", 221],
    ["2026-10-17", 103],
    ["2026-10-18", 59],
    ["2026-10-19", 11],
    ["2026-10-20", 59],
    ["2026-10-21", 182],
    ["2026-10-22", 62],
    ["2026-10-23", -51],
    ["2026-10-24", -163],
    ["2026-10-25", -307],
    ["2026-10-26", -418],
    ["2026-10-27", -438],
    ["2026-10-28", -414],
    ["2026-10-29", -657],
    ["2026-10-30", -896],
    ["2026-10-31", -1055],
    ["2026-11-01", -1103],
    ["2026-11-02", -1250],
    ["2026-11-03", -1300],
    ["2026-11-04", -1081],
    ["2026-11-05", -1249],
    ["2026-11-06", -1386],
    ["2026-11-07", -1475],
    ["2026-11-08", -1610],
    ["2026-11-09", -1657],
    ["2026-11-10", -1799],
    ["2026-11-11", -1872],
    ["2026-11-12", -2112],
    ["2026-11-13", -2528],
    ["2026-11-14", -3156],
    ["2026-11-15", -3517],
    ["2026-11-16", -3797],
    ["2026-11-17", -3968],
    ["2026-11-18", -4206],
    ["2026-11-19", -4431],
    ["2026-11-20", -4799],
    ["2026-11-21", -4932],
    ["2026-11-22", -4896],
    ["2026-11-23", -4812],
    ["2026-11-24", -4806],
    ["2026-11-25", -4696],
    ["2026-11-26", -4548],
    ["2026-11-27", -4431],
    ["2026-11-28", -4334],
    ["2026-11-29", -4157],
    ["2026-11-30", -4002],
    ["2026-12-01", -3830],
    ["2026-12-02", -3711],
    ["2026-12-03", -4062],
    ["2026-12-04", -4877],
    ["2026-12-05", -5652]
   ],
   "tone": "blue",
   "end": "MACD",
   "endDy": 10
  }
 ],
 "marks": [
  {
   "x": "2026-09-03",
   "y": 3485,
   "dir": "down",
   "len": 16,
   "label": "2-4 Sep: three crosses",
   "anchor": "middle"
  }
 ],
 "caption": "Crosses can flip back and forth in a quiet stretch, as in early September. The 21 September cross came near the top. Read it as a description of momentum, after the fact, not as a signal that predicts.",
 "provenance": {
  "sources": "@btc-daily-2026",
  "note": "BTC in USDT, daily closes (UTC), values are OKX's. MACD calculated by us from those closes (12 and 26-day exponential averages, 9-day signal)."
 }
}
```

## The honest limits

- The MACD is built from moving averages, so it **lags**. By the time it crosses, the move has already started.
- In a sideways range it crosses back and forth again and again, giving many false signals.
- It adds no new information beyond price. It's another view of the same history.

## Common mistakes

- Buying every upward crossover without checking the trend or placing a stop.
- Stacking MACD, RSI and a moving average and calling it three confirmations. They are all made from price.
- Using it in a choppy range, where it whipsaws.

## Go deeper

<details><summary>Why "12, 26, 9"?</summary><p>They're just the traditional settings from the 1970s. They aren't magic numbers. Changing them changes how fast the lines react, but not the idea. Don't spend days optimising them.</p></details>

<details><summary>Exponential averages</summary><p>The MACD uses a version of the moving average that gives more weight to recent candles, called an <em>exponential</em> average. It reacts a little faster than the simple average from the moving averages lesson.</p></details>

## Check yourself

<details><summary>1. What does the MACD line measure?</summary><p>The gap between a fast and a slow moving average. Above zero means the fast one is above the slow one.</p></details>

<details><summary>2. What does a shrinking histogram suggest?</summary><p>Momentum is fading, even if price is still moving the same way.</p></details>

<details><summary>3. Why does the MACD give false signals in a range?</summary><p>Price drifts sideways, so the two averages keep crossing without a real trend behind them.</p></details>

<details><summary>4. Is MACD plus RSI plus a moving average three independent confirmations?</summary><p>No. All three are calculated from the same price history.</p></details>

<details><summary>5. What should come before any MACD crossover trade?</summary><p>A view of the bigger trend and a planned stop.</p></details>

## Try it (no real money)

Add the MACD to a chart. Mark five crossovers. For each, write down what price did over the next ten candles and whether the market was trending or ranging at the time. Count how many worked in each condition.

**Key idea:** The MACD shows whether momentum is building or fading by comparing a fast and a slow average. It lags, it fails in ranges, and it's context, not a command.
