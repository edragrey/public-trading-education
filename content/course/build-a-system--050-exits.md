---
title: "Exits: stops, targets and knowing when to leave"
module: build-a-system
order: 50
summary: Every trade has two exits. Learn to plan both before you enter, and the honest trade-offs of targets, trailing stops and time exits.
date: 2026-11-21
needs: stop-losses, risk-and-reward
---

Beginners plan the entry and hope for the exit. A system plans **both exits first**.

## The two exits

1. **The loss exit (stop):** where the idea is wrong. This protects you. See the stops lesson.
2. **The win exit:** how and where you take profit.

## Ways to take profit

- **Fixed target:** a set price, often chosen from a recent high or a multiple of your risk (for example 2R, twice the amount you risked). Clear and simple. You may leave gains on the table if the move runs.
- **Trailing stop:** the stop follows price up as it moves in your favour. You can stay in a long trend, but you give back some gain when it turns.
- **Partial exits:** sell part at a target and let the rest run. It trades some upside for calmer nerves.
- **Time exit:** leave after a set number of days if nothing has happened. It stops money sitting in dead trades.
- **Signal exit:** leave when a condition fails (for example, price closes below a moving average).

> **Hypothetical example.** You buy at $50 with a stop at $48 (risk $2, so 1R = $2). A fixed target at 2R is $54. Alternatively, once price reaches $52 you move the stop to $50 (your entry), so the trade can no longer lose, and let it run with a trailing stop.

```viz
{
 "type": "chart",
 "x": "index",
 "xTicks": [],
 "padRight": 18,
 "title": "Both exits, planned before the entry",
 "alt": "Animation: buy at $50 with a stop at $48 and a target at $54, which is 2R. When the price reaches $52, the stop moves up to $50, the entry, so the trade can no longer lose. The price then reaches the $54 target.",
 "y": {
  "min": 47,
  "max": 55,
  "unit": "$",
  "ticks": 5
 },
 "levels": [
  {
   "y": 54,
   "tone": "gain",
   "label": "Target $54 (2R)",
   "align": "left"
  },
  {
   "y": 48,
   "tone": "loss",
   "label": "Stop $48",
   "align": "left",
   "below": true
  },
  {
   "y": 50,
   "tone": "blue",
   "label": "Stop moved to $50",
   "align": "right",
   "below": true,
   "step": 2
  }
 ],
 "series": [
  {
   "kind": "line",
   "data": [
    [0, 50],
    [1, 50.6],
    [2, 49.4],
    [3, 50.8],
    [4, 51.5],
    [5, 52.1],
    [6, 51.4],
    [7, 52.6],
    [8, 53.2],
    [9, 52.7],
    [10, 54]
   ],
   "tone": "ink",
   "step": 1,
   "breaks": [5]
  }
 ],
 "steps": [
  {
   "note": "You buy at **$50**. 1R = $2, so the stop is $48 and a 2R target is $54."
  },
  {
   "note": "At **$52** you move the stop up to your entry, **$50**. The worst case is now break-even."
  },
  {
   "note": "The price reaches **$54**: the target, +2R."
  }
 ],
 "provenance": {
  "constructed": true
 }
}
```

## The trade-offs

No exit is best. Each costs something:

- Tight stop: more small losses.
- Wide stop: bigger losses, but it needs a smaller position.
- Early targets: a higher win rate, but each win is small.
- Letting winners run: fewer wins, bigger ones.

The win rate and expectancy lesson shows that what matters is the **combination** of how often you win and how much you win or lose.

## Never move a stop further away

You can move a stop to **reduce** risk (for example up to break-even). Moving it further out because you don't want to take the loss turns a planned loss into an open-ended one.

## Common mistakes

- Setting targets from hope instead of structure.
- Taking small profits early and holding losers.
- Moving the stop wider "just this once".
- Having no exit for a winning trade, then giving it all back.

## Go deeper

<details><summary>What is R?</summary><p><strong>R</strong> is the amount you risk on a trade. If you risk $50 and win $100, that's +2R. Measuring in R lets you compare trades of different sizes.</p></details>

## Check yourself

<details><summary>1. What are the two exits every trade has?</summary><p>A loss exit (stop) and a win exit.</p></details>

<details><summary>2. Entry $20, stop $19, target $22. What's the reward-to-risk?</summary><p>Risk $1, reward $2: 2 to 1 (2R).</p></details>

<details><summary>3. What does a trailing stop do?</summary><p>It follows price up so you can stay in a trend while protecting gains.</p></details>

<details><summary>4. When is moving a stop acceptable?</summary><p>When you move it to reduce risk, never further away.</p></details>

<details><summary>5. What's a time exit for?</summary><p>To leave trades that go nowhere so money isn't stuck.</p></details>

## Try it (no real money)

Add two exit lines to your trade plan: your stop rule and your profit rule. Test them on three past setups on a chart and write down what each would have done.

**Key idea:** Plan both exits before you enter. Every exit style has a cost, so pick one, write it down and keep it.
