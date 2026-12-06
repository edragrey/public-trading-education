---
title: "Win rate isn't everything: expectancy"
module: survive-first
order: 60
summary: Why a strategy that wins most of the time can still lose money, and the one number that tells you whether it really works.
date: 2026-11-21
needs: think-in-probabilities, risk-and-reward
---

"This strategy wins 80% of the time!" is one of the most common lines on trading social media. It sounds great. On its own, it tells you almost nothing. This lesson shows why, and what to look at instead.

## Two words first

**Win rate** is the share of your trades that make money. 6 winners out of 10 trades is a 60% win rate.

**Expectancy** is what you make or lose **on average per trade**, over many trades. It combines how often you win with how much you win and lose.

## The sum

**Expectancy = (win rate × average win) − (loss rate × average loss)**

The loss rate is just 100% minus the win rate.

## Two hypothetical traders

> **Hypothetical example.** Both traders are made up, but the arithmetic is exact. Fees are left out.

**Trader A** wins **80%** of trades. Average win: **$10**. Average loss: **$50**.

- 0.8 × $10 = $8 in
- 0.2 × $50 = $10 out
- Expectancy: **−$2 per trade**. Over 100 trades, about **−$200**.

**Trader B** wins only **40%** of trades. Average win: **$30**. Average loss: **$10**.

- 0.4 × $30 = $12 in
- 0.6 × $10 = $6 out
- Expectancy: **+$6 per trade**. Over 100 trades, about **+$600**.

| | Win rate | Avg win | Avg loss | Per trade, on average |
| --- | --- | --- | --- | --- |
| Trader A | 80% | $10 | $50 | **−$2** |
| Trader B | 40% | $30 | $10 | **+$6** |

Trader A feels right most days and slowly loses money. Trader B is wrong most days and slowly makes it.

<div class="calc" data-calc="expectancy">
  <p class="calc-row"><label>I win <input data-in="win" type="number" min="0" max="100" step="1" value="40" inputmode="decimal">% of trades</label></p>
  <p class="calc-row"><label>My average win is $<input data-in="avgwin" type="number" min="0" step="any" value="30" inputmode="decimal"></label></p>
  <p class="calc-row"><label>My average loss is $<input data-in="avgloss" type="number" min="0" step="any" value="10" inputmode="decimal"></label></p>
  <p class="calc-out">On average I make <strong data-out="exp">$6</strong> per trade. Over 100 trades that's about <b data-out="hundred">$600</b>.</p>
  <p class="calc-verdict" data-out="verdict"></p>
</div>

```viz
{
 "type": "chart",
 "x": "index",
 "padRight": 118,
 "compact": {
  "padRight": 100,
  "padLeft": 52
 },
 "xTicks": [
  {
   "x": 0,
   "label": "0"
  },
  {
   "x": 50,
   "label": "50"
  },
  {
   "x": 100,
   "label": "100"
  }
 ],
 "xLabel": "Trades",
 "y": {
  "unit": "$",
  "min": -270,
  "max": 650,
  "ticks": 6
 },
 "title": "Trader A wins more often. Trader B makes money.",
 "alt": "Animation: running total over 100 simulated trades. Trader A wins 80% of trades, $10 each, but loses $50 when wrong, and ends near −$200. Trader B wins 40% of trades, $30 each, loses $10 when wrong, and ends near +$600.",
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
    [0, 0],
    [1, -50],
    [2, -40],
    [3, -30],
    [4, -20],
    [5, -10],
    [6, 0],
    [7, -50],
    [8, -40],
    [9, -30],
    [10, -20],
    [11, -10],
    [12, 0],
    [13, -50],
    [14, -40],
    [15, -90],
    [16, -140],
    [17, -190],
    [18, -180],
    [19, -170],
    [20, -160],
    [21, -210],
    [22, -200],
    [23, -190],
    [24, -180],
    [25, -170],
    [26, -160],
    [27, -150],
    [28, -140],
    [29, -130],
    [30, -120],
    [31, -110],
    [32, -100],
    [33, -90],
    [34, -80],
    [35, -70],
    [36, -60],
    [37, -110],
    [38, -100],
    [39, -90],
    [40, -80],
    [41, -130],
    [42, -120],
    [43, -110],
    [44, -100],
    [45, -90],
    [46, -80],
    [47, -70],
    [48, -60],
    [49, -50],
    [50, -40],
    [51, -90],
    [52, -80],
    [53, -70],
    [54, -60],
    [55, -50],
    [56, -40],
    [57, -30],
    [58, -80],
    [59, -70],
    [60, -60],
    [61, -50],
    [62, -40],
    [63, -90],
    [64, -80],
    [65, -70],
    [66, -60],
    [67, -50],
    [68, -40],
    [69, -30],
    [70, -20],
    [71, -70],
    [72, -60],
    [73, -50],
    [74, -40],
    [75, -30],
    [76, -20],
    [77, -10],
    [78, -60],
    [79, -50],
    [80, -40],
    [81, -30],
    [82, -20],
    [83, -70],
    [84, -60],
    [85, -50],
    [86, -40],
    [87, -30],
    [88, -20],
    [89, -70],
    [90, -60],
    [91, -50],
    [92, -40],
    [93, -30],
    [94, -80],
    [95, -130],
    [96, -180],
    [97, -170],
    [98, -220],
    [99, -210],
    [100, -200]
   ],
   "tone": "loss",
   "step": 1,
   "end": "A: −$200"
  },
  {
   "kind": "line",
   "data": [
    [0, 0],
    [1, 30],
    [2, 20],
    [3, 10],
    [4, 40],
    [5, 70],
    [6, 60],
    [7, 50],
    [8, 80],
    [9, 70],
    [10, 60],
    [11, 90],
    [12, 120],
    [13, 110],
    [14, 140],
    [15, 170],
    [16, 200],
    [17, 190],
    [18, 180],
    [19, 170],
    [20, 160],
    [21, 150],
    [22, 140],
    [23, 170],
    [24, 160],
    [25, 150],
    [26, 140],
    [27, 130],
    [28, 120],
    [29, 110],
    [30, 140],
    [31, 130],
    [32, 120],
    [33, 110],
    [34, 140],
    [35, 170],
    [36, 200],
    [37, 230],
    [38, 220],
    [39, 210],
    [40, 200],
    [41, 190],
    [42, 180],
    [43, 170],
    [44, 160],
    [45, 150],
    [46, 180],
    [47, 210],
    [48, 240],
    [49, 270],
    [50, 300],
    [51, 290],
    [52, 280],
    [53, 270],
    [54, 260],
    [55, 250],
    [56, 280],
    [57, 310],
    [58, 300],
    [59, 290],
    [60, 320],
    [61, 310],
    [62, 300],
    [63, 330],
    [64, 320],
    [65, 350],
    [66, 380],
    [67, 410],
    [68, 440],
    [69, 430],
    [70, 420],
    [71, 410],
    [72, 400],
    [73, 430],
    [74, 460],
    [75, 450],
    [76, 440],
    [77, 470],
    [78, 460],
    [79, 450],
    [80, 440],
    [81, 430],
    [82, 420],
    [83, 410],
    [84, 400],
    [85, 390],
    [86, 420],
    [87, 410],
    [88, 400],
    [89, 430],
    [90, 420],
    [91, 450],
    [92, 480],
    [93, 510],
    [94, 540],
    [95, 530],
    [96, 560],
    [97, 590],
    [98, 580],
    [99, 570],
    [100, 600]
   ],
   "tone": "gain",
   "step": 2,
   "end": "B: +$600"
  }
 ],
 "steps": [
  {
   "note": "**Trader A** wins 80 trades out of 100, but each loss costs five wins. Total: **−$200**."
  },
  {
   "note": "**Trader B** wins only 40, but each win pays three losses. Total: **+$600**."
  }
 ],
 "provenance": {
  "constructed": true,
  "text": "Constructed example: simulated trades with made-up results, not real ones."
 }
}
```

## Why high win rates are so tempting

Winning feels good, and losing feels bad. So it's natural to take profits quickly (lots of small wins) and hold losers hoping they come back (a few big losses). That's exactly Trader A's pattern. A stop (the stops lesson) and a planned target (the risk and reward lesson) are what stop it from creeping in.

## The honest small print

- **You need lots of trades.** Ten trades tell you very little. Expectancy only starts to mean something after 30, 50 or more, all written down honestly.
- **The past isn't a promise.** Even a good expectancy over 100 trades can change when the market changes.
- **Fees count.** Take them off your average win and add them to your average loss (the hidden costs lesson). A small positive expectancy can turn negative once you include them.

## Common mistakes

- Chasing a high win rate while ignoring how big the losses are.
- Judging expectancy from a handful of trades.
- Forgetting to include costs in the calculation.

## Go deeper

<details><summary>Expectancy in R</summary><p>Measure results in R (units of what you risked). Expectancy = (win rate × average win in R) - (loss rate × average loss in R). It lets you compare strategies with different sizes.</p></details>

## Check yourself

<details><summary>1. A strategy wins 90% of the time. Is it profitable?</summary><p>You can't tell. You also need the average win and the average loss. One large loss can wipe out many small wins.</p></details>

<details><summary>2. Win rate 50%, average win $20, average loss $10. What's the expectancy?</summary><p>(0.5 × $20) − (0.5 × $10) = $10 − $5 = +$5 per trade.</p></details>

<details><summary>3. Why isn't 10 trades enough to know your expectancy?</summary><p>Because luck dominates over a few trades. It takes many trades before the average settles down and means something.</p></details>

<details><summary>4. Win rate 35%, average win 3R, average loss 1R. Expectancy?</summary><p>0.35 × 3 - 0.65 × 1 = +0.40R.</p></details>

<details><summary>5. Win rate 80%, average win 0.2R, average loss 1R. Expectancy?</summary><p>0.8 × 0.2 - 0.2 × 1 = -0.04R, slightly negative despite winning most trades.</p></details>

## Try it (no real money)

If you've traded before, look back at your last 10 to 20 trades, even ones on paper. Count the wins and losses, and work out the average of each. Put them in the calculator. If you haven't traded, keep this lesson in mind for the journal lesson later.

**Key idea:** How often you win matters less than how much you win and lose. Expectancy puts the two together.
