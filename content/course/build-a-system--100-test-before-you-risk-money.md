---
title: Test an idea before you risk real money
module: build-a-system
order: 100
summary: Three ways to check a trading idea cheaply first, what each can and can't tell you, and how to move to real money in small steps.
date: 2026-11-21
needs: win-rate-and-expectancy
---

You've written a plan. Before you risk real money on it, it makes sense to check whether it holds up at all. This lesson covers three cheap ways to test, and is honest about what each one misses.

## A few words first

**Backtest** means checking how your rules would have done on past charts.

**Paper trading** means following your rules in real time, but with pretend money. Many platforms offer a demo account for this.

**Sample size** is how many trades you've looked at. Bigger samples are more trustworthy.

## Way 1: look back (manual backtest)

Scroll back through charts of the market you trade. Every time your setup appears, note where you'd have entered, stopped and taken profit, using only what you could have seen at the time. Write each one in your journal format, in R.

**Good for:** quickly seeing if the setup appears often, and if the numbers aren't obviously terrible.

**Watch out for:** hindsight. It's very easy to "see" setups that were only obvious afterwards, or skip the ugly ones. Be strict with yourself.

## Way 2: paper trade forward

Follow your plan in real time with a demo account or on paper, for a set number of trades, say 30. Use the full checklist and journal.

**Good for:** testing whether you can **actually follow** the plan in real time, and whether the setup still works in today's market.

**Watch out for:** paper trades don't feel like real ones. There's no fear of losing, so it's easier to follow the rules. Fills can also look better than reality.

## Way 3: go small with real money

Trade the plan with real money, but at a **fraction** of your normal risk, for example 0.25% instead of 1%.

**Good for:** adding real emotions and real costs (fees, spread, slippage) without much damage.

**Watch out for:** small stakes can make you careless. Treat every trade as if it were full size.

## How many trades is enough?

There's no magic number, but **10 is far too few** and **30 is a sensible minimum** before drawing even rough conclusions. Expectancy (see the expectancy lesson in Survive first) jumps around a lot in small samples.

> **Hypothetical example.** A made-up setup that, over the long run, wins about 40% at 2:1. In the first 10 trades it could easily win only 2 (looking terrible) or 6 (looking brilliant) by chance alone. Only over many trades does the real picture settle.

## Moving up in steps

A common path: look back → paper trade 30 trades → real money at small size for 30 trades → normal size. Move up a step only if you **followed the plan** and the results are at least reasonable. Drop back a step if either fails.

```viz
{
 "type": "flow",
 "title": "Moving up in steps",
 "arrows": true,
 "items": [
  {
   "title": "Look back",
   "tone": "ink",
   "text": "Manual backtest on past charts.",
   "label": "1"
  },
  {
   "title": "Paper trade 30 trades",
   "tone": "ink",
   "text": "Real time, pretend money.",
   "label": "2"
  },
  {
   "title": "Small real money, 30 trades",
   "tone": "blue",
   "text": "For example 0.25% risk instead of 1%.",
   "label": "3"
  },
  {
   "title": "Normal size",
   "tone": "gain",
   "text": "Only if you followed the plan.",
   "label": "4"
  }
 ],
 "caption": "Move up a step only if you followed the plan and the results are at least reasonable."
}
```

## Common mistakes

- Judging a rule on ten trades.
- Going straight to big size after one good test.
- Tweaking the rule until the past looks perfect.

## Go deeper

<details><summary>Three steps</summary><p>Look back (manual backtest), paper trade forward, then trade very small. Each step catches different problems.</p></details>

## Check yourself

<details><summary>1. What's the biggest trap when testing on past charts?</summary><p>Hindsight. Seeing setups that only looked obvious afterwards, or skipping the bad ones.</p></details>

<details><summary>2. Why isn't paper trading enough on its own?</summary><p>There's no real fear or greed, and fills can look better than reality. It's easier to follow rules with pretend money.</p></details>

<details><summary>3. After 10 trades your setup has lost money. Is it a bad setup?</summary><p>You can't tell yet. 10 trades is a tiny sample. Keep testing before you judge.</p></details>

<details><summary>4. Name the three ways to test before risking real money.</summary><p>Look back, paper trade forward, and go small with real money.</p></details>

<details><summary>5. Why not trust ten trades?</summary><p>The sample is too small. Luck can easily dominate.</p></details>

## Try it (no real money)

Take your plan from the one-page trade plan lesson. Find 10 past examples of your setup on charts, being strict about hindsight. Record each one in R. It's a start, not a verdict.

**Key idea:** Test cheaply before you risk real money: look back, paper trade, then go small. And don't judge anything on 10 trades.
