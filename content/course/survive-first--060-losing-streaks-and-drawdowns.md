---
title: Losing streaks and drawdowns happen to everyone
module: survive-first
order: 70
summary: Why runs of losses are normal even for a good strategy, how deep they can go, and how to plan for them before they arrive.
date: 2026-11-21
needs: win-rate-and-expectancy
---

Sooner or later you'll lose five, six, maybe ten trades in a row. It feels personal. It usually isn't. This lesson shows why streaks are normal, and how to make sure one doesn't end your trading.

## Two words first

**Losing streak** is a run of losing trades one after another.

**Drawdown** is how far your account has fallen from its last high point. If you were at $2,000 and you're now at $1,700, that's a 15% drawdown.

## Streaks are normal, even for good strategies

> **Hypothetical example.** These are rough odds from simple probability, not a forecast for any real strategy.

If you win **50%** of trades, then over **100 trades** a run of about **5 or 6 losses in a row** is likely to show up somewhere. If you win **40%** of trades, runs of **7 or 8** are not unusual.

That's not because the strategy broke. It's what randomness looks like. Coins land tails six times in a row more often than people think.

## How deep does the hole get?

It depends almost entirely on how much you risk per trade (the 1% lesson).

| Losses in a row | At 1% risk | At 2% risk | At 5% risk | At 10% risk |
| --- | --- | --- | --- | --- |
| 5 | −5% | −10% | −23% | −41% |
| 10 | −10% | −18% | −40% | −65% |
| 15 | −14% | −26% | −54% | −79% |

These use the same percentage of whatever is left after each loss, so the numbers are a bit smaller than simple multiplication.

<div class="calc" data-calc="streak">
  <p class="calc-row"><label>I risk <input data-in="risk" type="number" min="0.1" max="50" step="0.1" value="2" inputmode="decimal">% per trade</label></p>
  <p class="calc-row"><label>and lose <input data-in="n" type="number" min="1" max="50" step="1" value="10" inputmode="numeric"> trades in a row</label></p>
  <p class="calc-out">My account falls by about <strong data-out="dd">18%</strong>. To get back I need a gain of about <b data-out="back">22%</b>.</p>
</div>

```viz
{
 "type": "pairs",
 "title": "The climb back is always steeper than the fall",
 "alt": "Paired bars. Down 10% needs a gain of 11% to get back. Down 18% needs 22%. Down 40% needs 67%. Down 65% needs 186%.",
 "leftTitle": "Fall",
 "rightTitle": "Gain needed to get back",
 "rows": [
  {
   "label": "10 losses at 1% risk",
   "a": -10,
   "b": 11
  },
  {
   "label": "10 losses at 2% risk",
   "a": -18,
   "b": 22
  },
  {
   "label": "10 losses at 5% risk",
   "a": -40,
   "b": 67
  },
  {
   "label": "10 losses at 10% risk",
   "a": -65,
   "b": 186
  }
 ],
 "caption": "The 10-loss row of the table, and what each fall needs to get back to where you started.",
 "provenance": {
  "math": true
 }
}
```

## Planning for it in advance

The time to decide what you'll do in a drawdown is **before** it happens, while you're calm. A few common rules people write down:

- **Cut size in a drawdown.** For example: "If I'm down 10% from my high, I halve my risk per trade until I'm back."
- **Pause after a streak.** For example: "After 5 losses in a row, I stop for the day and review."
- **A hard floor.** For example: "If I'm down 20%, I stop trading real money for a month and go back to paper."

The exact numbers are yours to choose. Having them written down is what matters.

## What a streak can tell you

Usually a streak is just noise. But it's worth one honest check: **did I follow my plan on these trades?** If you did, it's probably normal variance. If you didn't (moved stops, traded bigger, skipped your checklist), the problem isn't the strategy. The Trader's mind module covers this.

## Common mistakes

- Raising risk after a loss to catch up.
- Taking a normal streak as proof the system is broken.
- Having no written plan for a drawdown.

## Go deeper

<details><summary>Typical streak length</summary><p>With a 50% win rate, a streak of six or seven losses somewhere in 100 trades is normal. At 40%, expect longer runs. Plan for more than you've seen.</p></details>

## Check yourself

<details><summary>1. You win half your trades. You've just lost 6 in a row. Is your strategy broken?</summary><p>Not necessarily. Over 100 trades, a run of 5 or 6 losses is quite likely even with a 50% win rate. Check whether you followed your plan.</p></details>

<details><summary>2. 10 losses in a row at 10% risk per trade leaves you down about how much?</summary><p>About 65%. Getting back would need a gain of nearly 190%.</p></details>

<details><summary>3. When should you decide what to do in a drawdown?</summary><p>Before it starts, while you're calm, and write it down.</p></details>

<details><summary>4. You risk 2% and lose 10 in a row. Roughly how much is left?</summary><p>About 82% of the account, a fall of roughly 18%.</p></details>

<details><summary>5. Name one rule you could write in advance for a drawdown.</summary><p>For example cut size by half after a 10% drawdown, or pause after five losses.</p></details>

## Try it (no real money)

Write your own three drawdown rules: when you cut size, when you pause, and your hard floor. Keep them next to your 1% sentence from the 1% lesson.

**Key idea:** Losing streaks are part of trading, not a sign you've failed. Small risk keeps them survivable, and rules written in advance keep you calm.
