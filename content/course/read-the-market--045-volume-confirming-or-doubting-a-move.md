---
title: "Volume on a chart: confirming or doubting a move"
module: read-the-market
order: 45
section: The chart
summary: How to read the volume bars under a chart, what a move with big volume tells you, and what a move with thin volume asks you to doubt.
date: 2026-11-26
needs: volume-and-liquidity
---

Price tells you **where** a market moved. **Volume** tells you **how many people** took part. A move that lots of people joined is usually more believable than one a few people pushed.

## Two words first

**Volume** is how much was traded in a period: coins, shares or dollars changing hands. Charts show it as bars at the bottom.

**Confirmation** means volume agrees with the price move, which makes the move more believable.

## What volume bars show

Each bar sits under a candle. A tall bar means many trades in that period; a short bar means few. Compare bars to the **recent normal**, not to a fixed number.

## Confirming a move

> **Hypothetical example.** A coin sits in a range for weeks with low, quiet volume. Then it closes above the top of the range on a candle with **three times the usual volume**. Many traders joined the break, so it is more believable than a break on thin volume.

- **Breakout with high volume:** more believable.
- **Trend moving with rising volume:** healthy participation.

## Doubting a move

- **Breakout on thin volume:** few people behind it, so it can fail and fall back.
- **Price makes a new high but volume is lower than on the last high:** fewer people are chasing. It may be tiring.
- **A huge spike in volume at the end of a long run:** sometimes a sign of excitement near a top, but it is only a clue.

```viz
{
 "type": "chart",
 "height": 200,
 "padRight": 18,
 "compact": {
  "padLeft": 56
 },
 "title": "Real Bitcoin: price, October to 5 December 2026",
 "alt": "Bitcoin daily closes from 1 October to 5 December 2026, falling from about $85,000 to about $43,100, with a sharp drop on 3 and 4 December.",
 "y": {
  "min": 40000,
  "max": 90000,
  "unit": "$",
  "ticks": 3
 },
 "series": [
  {
   "kind": "line",
   "data": [
    ["2026-10-01", 84877.4],
    ["2026-10-02", 84518.9],
    ["2026-10-03", 84754.9],
    ["2026-10-04", 86525.1],
    ["2026-10-05", 85759.7],
    ["2026-10-06", 85553.9],
    ["2026-10-07", 83323.0],
    ["2026-10-08", 81760.0],
    ["2026-10-09", 82626.6],
    ["2026-10-10", 82985.1],
    ["2026-10-11", 83760.4],
    ["2026-10-12", 81853.1],
    ["2026-10-13", 83172.2],
    ["2026-10-14", 81682.6],
    ["2026-10-15", 82232.4],
    ["2026-10-16", 81617.5],
    ["2026-10-17", 81489.4],
    ["2026-10-18", 82109.3],
    ["2026-10-19", 81943.8],
    ["2026-10-20", 83026.9],
    ["2026-10-21", 84097.6],
    ["2026-10-22", 81417.0],
    ["2026-10-23", 81188.2],
    ["2026-10-24", 80880.9],
    ["2026-10-25", 80157.0],
    ["2026-10-26", 80146.0],
    ["2026-10-27", 80907.5],
    ["2026-10-28", 81350.9],
    ["2026-10-29", 78007.2],
    ["2026-10-30", 77306.1],
    ["2026-10-31", 77532.2],
    ["2026-11-01", 78342.5],
    ["2026-11-02", 76809.0],
    ["2026-11-03", 77454.2],
    ["2026-11-04", 80508.0],
    ["2026-11-05", 76087.4],
    ["2026-11-06", 75848.1],
    ["2026-11-07", 75868.0],
    ["2026-11-08", 74846.4],
    ["2026-11-09", 75361.9],
    ["2026-11-10", 73795.8],
    ["2026-11-11", 74018.6],
    ["2026-11-12", 71461.0],
    ["2026-11-13", 68311.1],
    ["2026-11-14", 64155.0],
    ["2026-11-15", 65348.3],
    ["2026-11-16", 64879.4],
    ["2026-11-17", 64947.8],
    ["2026-11-18", 63070.6],
    ["2026-11-19", 61984.8],
    ["2026-11-20", 58952.7],
    ["2026-11-21", 60213.4],
    ["2026-11-22", 61268.8],
    ["2026-11-23", 61272.8],
    ["2026-11-24", 59827.3],
    ["2026-11-25", 60458.1],
    ["2026-11-26", 60574.4],
    ["2026-11-27", 59922.9],
    ["2026-11-28", 59374.2],
    ["2026-11-29", 60009.0],
    ["2026-11-30", 59616.0],
    ["2026-12-01", 59690.4],
    ["2026-12-02", 58934.2],
    ["2026-12-03", 52847.0],
    ["2026-12-04", 45492.2],
    ["2026-12-05", 43078.9]
   ],
   "tone": "ink"
  }
 ],
 "provenance": {
  "sources": "@btc-daily-2026",
  "note": "BTC in USDT, daily closes (UTC), values are OKX's. "
 }
}
```

```viz
{
 "type": "chart",
 "height": 200,
 "padRight": 18,
 "compact": {
  "padLeft": 56
 },
 "title": "…and its daily volume on OKX",
 "alt": "Daily Bitcoin volume on OKX from 1 October to 5 December 2026. Most days are a few hundred million USDT. On 3 and 4 December volume jumps to about 2,700 and 2,500 million.",
 "yLabel": "Million USDT",
 "y": {
  "min": 0,
  "max": 3000,
  "ticks": 4
 },
 "series": [
  {
   "kind": "columns",
   "data": [
    ["2026-10-01", 551.3],
    ["2026-10-02", 883.8],
    ["2026-10-03", 218.8],
    ["2026-10-04", 194.2],
    ["2026-10-05", 498.5],
    ["2026-10-06", 395.8],
    ["2026-10-07", 537.1],
    ["2026-10-08", 842.7],
    ["2026-10-09", 376.2],
    ["2026-10-10", 152.1],
    ["2026-10-11", 156.6],
    ["2026-10-12", 499.7],
    ["2026-10-13", 499.3],
    ["2026-10-14", 514.7],
    ["2026-10-15", 695.6],
    ["2026-10-16", 481.1],
    ["2026-10-17", 107.6],
    ["2026-10-18", 277.7],
    ["2026-10-19", 403.5],
    ["2026-10-20", 408.2],
    ["2026-10-21", 580.4],
    ["2026-10-22", 506.0],
    ["2026-10-23", 294.7],
    ["2026-10-24", 299.6],
    ["2026-10-25", 173.9],
    ["2026-10-26", 348.6],
    ["2026-10-27", 284.2],
    ["2026-10-28", 395.2],
    ["2026-10-29", 755.8],
    ["2026-10-30", 1273.8],
    ["2026-10-31", 273.3],
    ["2026-11-01", 289.9],
    ["2026-11-02", 497.5],
    ["2026-11-03", 476.5],
    ["2026-11-04", 863.1],
    ["2026-11-05", 1178.1],
    ["2026-11-06", 608.4],
    ["2026-11-07", 156.5],
    ["2026-11-08", 394.9],
    ["2026-11-09", 555.9],
    ["2026-11-10", 690.9],
    ["2026-11-11", 518.1],
    ["2026-11-12", 612.2],
    ["2026-11-13", 1110.5],
    ["2026-11-14", 1007.9],
    ["2026-11-15", 871.5],
    ["2026-11-16", 720.5],
    ["2026-11-17", 503.9],
    ["2026-11-18", 526.3],
    ["2026-11-19", 501.7],
    ["2026-11-20", 1362.9],
    ["2026-11-21", 1117.7],
    ["2026-11-22", 465.1],
    ["2026-11-23", 931.4],
    ["2026-11-24", 459.8],
    ["2026-11-25", 581.3],
    ["2026-11-26", 265.9],
    ["2026-11-27", 564.6],
    ["2026-11-28", 175.7],
    ["2026-11-29", 279.1],
    ["2026-11-30", 449.9],
    ["2026-12-01", 488.5],
    ["2026-12-02", 305.4],
    ["2026-12-03", 2697.2],
    ["2026-12-04", 2472.2],
    ["2026-12-05", 1847.0]
   ],
   "tone": "blue"
  }
 ],
 "caption": "On 3 and 4 December the price fell from about $58,900 to about $45,500, on roughly four times November's average daily volume. Many traders took part in that move. It says nothing about what came next.",
 "provenance": {
  "sources": "@btc-daily-2026",
  "note": "BTC in USDT, daily closes (UTC), values are OKX's. Volume is OKX's BTC-USDT market only, not all exchanges."
 }
}
```

## Pullbacks

In a healthy uptrend, dips often have **lower** volume than the rises. Few sellers join the dip. A dip with **big** volume asks a harder question.

## The honest limits

- Volume is a clue, not a signal. A high-volume move can still fail.
- In crypto, volume can be reported differently on different exchanges, and some is fake (the volume and liquidity lesson covers this).
- Volume has daily rhythms: it is usually lower at quiet hours. Compare like with like.

## Common mistakes

- Reading volume without comparing it to recent bars.
- Treating one tall bar as a signal on its own.
- Trusting volume figures from unknown venues.

## Go deeper

<details><summary>Why volume helps at all</summary><p>Price is set by the people who trade. More participants make a move harder to explain as one person's push. That is why a move with broad participation is usually more reliable.</p></details>

## Check yourself

<details><summary>1. What does volume measure?</summary><p>How much was traded in a period.</p></details>

<details><summary>2. A breakout on very low volume. What should you think?</summary><p>Be cautious. Few people are behind it, so it may fail.</p></details>

<details><summary>3. A new high on lower volume than the last high?</summary><p>Fewer people are chasing. It may be tiring, but it is only a clue.</p></details>

<details><summary>4. What should you compare a volume bar to?</summary><p>The recent normal, not a fixed number.</p></details>

<details><summary>5. Can a high-volume breakout still fail?</summary><p>Yes. Volume is a clue, not a guarantee.</p></details>

## Try it (no real money)

On a daily chart, find a breakout above a range. Look at the volume bar under it and compare it with the previous ten.

**Key idea:** volume shows how many people joined a move, so a move with strong volume is more believable than one on thin volume.
