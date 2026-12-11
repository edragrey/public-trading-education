---
title: Daily loss limits and knowing when to stop
module: the-traders-mind
order: 170
summary: A hard limit on how much you can lose in one day (and one week), why it works when willpower doesn't, and how to set yours.
date: 2026-11-21
needs: how-much-to-risk-on-one-trade
section: Protect yourself
---

Willpower is weakest exactly when you need it most: after losses, when you're tired, frustrated or desperate to turn the day around. A daily loss limit replaces willpower with a rule you set while calm.

## Two words first

**Daily loss limit** is the most you allow yourself to lose in one day. Reach it, and you stop trading until tomorrow. No exceptions.

**Weekly loss limit** works the same way, over a week.

## Why it works

Survive first showed that small losses are easy to recover from and big ones aren't. The revenge trading lesson showed that the biggest losses usually come from a spiral, not one trade. A daily limit **cuts the spiral off** before it can get deep.

> **Hypothetical example.** A made-up account of $2,000, risking 1% ($20) per trade, with a daily limit of 3% ($60).

- Loss one: −$20. Loss two: −$20. Loss three: −$20. **Limit reached. Stop.**
- Worst possible day: about **−3%**. Easily recovered.
- Without the limit, the revenge spiral from the revenge trading lesson cost **over 11%** in one afternoon.

```viz
{
 "type": "bars",
 "unit": "$",
 "animate": true,
 "title": "The worst day, with and without a limit ($2,000 account)",
 "alt": "Bars: with a 3% daily limit the worst day is $60 lost; the revenge spiral without a limit lost $230, about 11.5%.",
 "rows": [
  {
   "label": "Three losses, then the 3% limit stops you",
   "value": -60
  },
  {
   "label": "No limit: the revenge spiral",
   "value": -230
  }
 ],
 "caption": "−3% is easily recovered. −11.5% needs about +13% just to get back.",
 "provenance": {
  "constructed": true,
  "text": "Constructed example: the numbers are made up."
 }
}
```

## Setting your limits

Common starting points (pick your own, and write them down):

| Risk per trade | A typical daily limit | A typical weekly limit |
| --- | --- | --- |
| 0.5% | 1.5% | 3% |
| 1% | 2% to 3% | 5% to 6% |
| 2% | 4% | 8% |

A simple rule of thumb: **daily limit = 2 or 3 losing trades**. Weekly = about twice the daily.

## Making it real

- **Write it in your trade plan** (line 9 of the one-page plan in Build a system).
- **Count open risk too.** If a stop on a trade you're still in would take you past the limit, don't open another one.
- **Use platform tools** if they exist. Some brokers and exchanges let you set loss limits or "cool-off" periods that lock you out.
- **When you hit it, leave.** Close the app. Don't "just watch". Watching leads to trading.

## A limit is a success, not a failure

Hitting your daily limit means the system did its job: it stopped a bad day from becoming a disaster. Log it in your journal as "limit reached, stopped" and be proud of that line.

## Common mistakes

- Setting a limit and breaking it.
- Setting it so wide it never triggers.
- Feeling a limit means failure.

## Go deeper

<details><summary>Weekly limit as well</summary><p>Many traders add a weekly loss limit as well as a daily one, for example two or three times the daily limit. Hitting it means stopping until the next week.</p></details>

## Check yourself

<details><summary>1. You risk 1% per trade with a 3% daily limit. You've lost three trades today. What now?</summary><p>Stop for the day. You've hit your limit.</p></details>

<details><summary>2. Why is a daily limit better than "I'll stop when it feels like a bad day"?</summary><p>Because after losses, your feelings push you to keep trading. A rule set in advance doesn't change with your mood.</p></details>

<details><summary>3. You're at −2.5% with a 3% limit, and the next trade risks 1%. Should you take it?</summary><p>No. If it hits the stop, you'd be at −3.5%, past your limit.</p></details>

<details><summary>4. What do you do when you reach your daily limit?</summary><p>Stop trading for the day.</p></details>

<details><summary>5. Why decide the limit before the day starts?</summary><p>Because you won't judge it well after losing.</p></details>

## Try it (no real money)

Choose your daily and weekly limits, write them on line 9 of your trade plan, and check whether your platform has a loss-limit or cool-off feature.

```practice
{
 "id": "mind-daily-limit",
 "title": "Set your daily and weekly limits",
 "intro": "Decide now, before the day starts. These go on line 9 of your trade plan.",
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
   "label": "Daily loss limit",
   "unit": "%",
   "min": 0.1,
   "max": 100
  },
  {
   "key": "weekly",
   "type": "number",
   "label": "Weekly loss limit",
   "unit": "%",
   "min": 0.1,
   "max": 100
  },
  {
   "key": "action",
   "type": "long",
   "label": "When I reach a limit, I…",
   "placeholder": "close the platform, go for a walk, write the date here"
  }
 ],
 "calc": "risk-amount",
 "revisit": {
  "days": 14,
  "prompt": "Did you reach a limit? If so, did you stop? If you never came close, is the limit too loose to matter?"
 }
}
```

**Key idea:** Decide how much you can lose in a day before the day starts. When you reach it, stop. That's the system working.
