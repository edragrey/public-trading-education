---
title: "How much to risk on one trade: the 1% idea"
module: survive-first
order: 20
summary: Why careful traders decide the most they can lose before they think about what they might win, and why a small fixed percentage keeps you in the game.
date: 2026-11-21
needs: why-a-correct-forecast-can-still-lose-money
---

The first lesson showed that one big loss can undo a lot of good forecasting. This lesson gives you the simplest tool to stop that from happening: decide your loss *before* you trade.

## Two words first

**Account** is all the money you've set aside for trading. Not your savings, not your rent: only the part you can afford to lose.

**Risk per trade** is the most you're willing to lose on one trade if it goes wrong. You choose it before you enter.

## The 1% idea

Many careful traders risk about **1% of their account** on any one trade. Some use 0.5%, some use 2%. The exact number matters less than two things: it's **small**, and it's **the same every time**.

> **Hypothetical example.** The account is made up, but the arithmetic is exact.

- Your account is **$2,000**.
- 1% of $2,000 is **$20**.
- So on any single trade, if you're wrong, you lose about **$20**. Not $200. Not "whatever happens".

<div class="calc" data-calc="risk-amount">
  <p class="calc-row"><label>My account is $<input data-in="account" type="number" min="1" value="2000" inputmode="decimal"></label></p>
  <p class="calc-row"><label>I'll risk <input data-in="risk" type="number" min="0.1" max="100" step="0.1" value="1" inputmode="decimal">% per trade</label></p>
  <p class="calc-out">The most I lose on one trade is about <strong data-out="loss">$20</strong>. It would take <b data-out="streak">69</b> losses in a row to halve my account.</p>
</div>

## Why so small?

Because nobody knows which trades will lose. Even good traders often lose 4, 6 or 10 trades in a row. Small risk turns that bad week into a scratch instead of a wound.

| Risk per trade (hypothetical) | After 10 losses in a row, you have about |
| --- | --- |
| 1% | 90% of your account |
| 2% | 82% |
| 5% | 60% |
| 10% | 35% |

Remember the first lesson: getting back from 35% left (a 65% loss) needs a gain of about **186%**. Getting back from 90% needs about **11%**.

```viz
{
 "type": "chart",
 "x": "index",
 "title": "$2,000, then ten losses in a row",
 "alt": "Line chart: a $2,000 account after 0 to 10 losing trades in a row. Risking 1% per trade it ends near $1,809, 2% near $1,634, 5% near $1,197 and 10% near $697.",
 "padRight": 150,
 "xLabel": "Losses in a row",
 "xTicks": [
  {
   "x": 0,
   "label": "0"
  },
  {
   "x": 2,
   "label": "2"
  },
  {
   "x": 4,
   "label": "4"
  },
  {
   "x": 6,
   "label": "6"
  },
  {
   "x": 8,
   "label": "8"
  },
  {
   "x": 10,
   "label": "10"
  }
 ],
 "y": {
  "min": 0,
  "max": 2000,
  "unit": "$"
 },
 "series": [
  {
   "kind": "line",
   "data": [
    [
     0,
     2000
    ],
    [
     1,
     1980
    ],
    [
     2,
     1960
    ],
    [
     3,
     1941
    ],
    [
     4,
     1921
    ],
    [
     5,
     1902
    ],
    [
     6,
     1883
    ],
    [
     7,
     1864
    ],
    [
     8,
     1845
    ],
    [
     9,
     1827
    ],
    [
     10,
     1809
    ]
   ],
   "tone": "blue",
   "step": 1,
   "end": "1%: $1,809 (−10%)",
   "endShort": "1%: −10%",
   "endTone": "loss",
   "endDy": -2
  },
  {
   "kind": "line",
   "data": [
    [
     0,
     2000
    ],
    [
     1,
     1960
    ],
    [
     2,
     1921
    ],
    [
     3,
     1882
    ],
    [
     4,
     1845
    ],
    [
     5,
     1808
    ],
    [
     6,
     1772
    ],
    [
     7,
     1736
    ],
    [
     8,
     1702
    ],
    [
     9,
     1667
    ],
    [
     10,
     1634
    ]
   ],
   "tone": "ink",
   "step": 2,
   "end": "2%: $1,634 (−18%)",
   "endShort": "2%: −18%",
   "endTone": "loss",
   "endDy": 4
  },
  {
   "kind": "line",
   "data": [
    [
     0,
     2000
    ],
    [
     1,
     1900
    ],
    [
     2,
     1805
    ],
    [
     3,
     1715
    ],
    [
     4,
     1629
    ],
    [
     5,
     1548
    ],
    [
     6,
     1470
    ],
    [
     7,
     1397
    ],
    [
     8,
     1327
    ],
    [
     9,
     1260
    ],
    [
     10,
     1197
    ]
   ],
   "tone": "muted",
   "step": 3,
   "end": "5%: $1,197 (−40%)",
   "endShort": "5%: −40%",
   "endTone": "loss",
   "endDy": 0
  },
  {
   "kind": "line",
   "data": [
    [
     0,
     2000
    ],
    [
     1,
     1800
    ],
    [
     2,
     1620
    ],
    [
     3,
     1458
    ],
    [
     4,
     1312
    ],
    [
     5,
     1181
    ],
    [
     6,
     1063
    ],
    [
     7,
     957
    ],
    [
     8,
     861
    ],
    [
     9,
     775
    ],
    [
     10,
     697
    ]
   ],
   "tone": "muted",
   "step": 4,
   "end": "10%: $697 (−65%)",
   "endShort": "10%: −65%",
   "endTone": "loss",
   "endDy": 0
  }
 ],
 "compact": {
  "padRight": 92
 },
 "steps": [
  {
   "note": "Risking **1%** per trade: ten losses leave about $1,809 (−10%)."
  },
  {
   "note": "**2%**: about $1,634 (−18%)."
  },
  {
   "note": "**5%**: about $1,197 (−40%)."
  },
  {
   "note": "**10%**: about $697 (−65%). Getting back to $2,000 from here needs a gain of about 186%."
  }
 ],
 "caption": "Each loss is the same percentage of what is left, as in the table above.",
 "provenance": {
  "math": true
 }
}
```

## "But 1% is so little!"

This is the most common pushback, and it's fair. On a $2,000 account, $20 feels like nothing. Two honest answers:

- **It's not the whole trade, it's the loss if you're wrong.** Your trade can be much bigger than $20. The position size lesson shows how.
- **Small risk is what lets you learn.** While you're new, your trades are mostly lessons. Lessons should be cheap.

There's a real cost too: with small risk, your account grows slowly. That's the trade-off, and most experienced traders take it gladly.

## What 1% doesn't do

Being honest about the limits:

- It doesn't make a bad strategy good. It only makes the bad strategy fail slowly, which gives you time to notice.
- It only works if you actually stop at your planned loss. That needs a stop, which is covered in the stops lesson.
- Fees and slippage (see the hidden costs lesson) can make a $20 loss into $22 or $25. Plan for a little extra.

## Common mistakes

- Risking 5 to 10% per trade because you feel sure.
- Changing risk size after wins or losses.
- Calling it too small and thinking it isn't worth it.

## Go deeper

<details><summary>Risk per trade vs risk of ruin</summary><p>The smaller your fixed risk, the more losses in a row you can survive. At 1% you'd need dozens of consecutive losses to be badly hurt. At 10%, a handful can be.</p></details>

## Check yourself

<details><summary>1. Your account is $5,000 and you risk 1% per trade. What's the most you plan to lose on one trade?</summary><p>$50. That's 1% of $5,000.</p></details>

<details><summary>2. Does risking 1% mean you can only put $50 into the trade?</summary><p>No. The $50 is what you lose if the trade goes wrong. How big the trade is depends on where your stop is. That's the position size lesson.</p></details>

<details><summary>3. Why do traders keep the percentage the same every time?</summary><p>Because you never know which trade will lose. A fixed small percentage stops one bad trade, or one bad streak, from doing serious damage.</p></details>

<details><summary>4. Account $8,000, risk 0.5%. How much do you risk?</summary><p>$40.</p></details>

<details><summary>5. Why keep the risk percentage the same each trade?</summary><p>It keeps one lucky or unlucky run from distorting how much you stand to lose.</p></details>

## Try it (no real money)

Write down your trading account size, even if it's imaginary. Work out 1% of it. Then write one sentence: "On any one trade, I will lose no more than $___." Put it somewhere you'll see it.

```practice
{
 "id": "survive-risk-per-trade",
 "title": "Set your risk per trade",
 "intro": "Use your real account or an imaginary one. Pick the percentage you will risk on every trade, and see what that is in dollars.",
 "fields": [
  {
   "key": "account",
   "type": "number",
   "label": "My account",
   "unit": "$"
  },
  {
   "key": "pct",
   "type": "number",
   "label": "I will risk this much on one trade",
   "unit": "%",
   "hint": "Many careful traders use about 1%.",
   "min": 0.1,
   "max": 100
  },
  {
   "key": "sentence",
   "type": "text",
   "label": "My sentence: “On any one trade I will lose no more than…”",
   "placeholder": "…and what I do if a trade loses more"
  }
 ],
 "calc": "risk-amount",
 "revisit": {
  "days": 7,
  "prompt": "Look at every trade from the past week, real or practice. Did any lose more than your limit? If one did, what happened?"
 }
}
```

**Key idea:** Decide what you can lose before you think about what you might win. Keep it small and keep it the same.
