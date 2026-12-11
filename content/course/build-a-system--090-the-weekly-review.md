---
title: The weekly review
module: build-a-system
order: 90
summary: A 20-minute weekly routine that turns your journal into lessons, without overreacting to one good or bad week.
date: 2026-11-21
needs: keeping-a-trading-journal
---

A journal on its own is just a pile of notes. Once a week, you sit down and read it. That's the **weekly review**: the moment your trades turn into lessons.

## One word first

**Review** here means looking back over the week's trades with fresh eyes, outside market hours, to spot patterns. It's not about the result. It's about how you got it.

## The 20-minute routine

Pick a fixed time when markets are quiet for you, like Sunday morning. Then go through five questions.

**1. The numbers (5 minutes).**
How many trades? Total result in R? Biggest win and loss in R? Any loss bigger than −1R?

**2. Did I follow the plan? (5 minutes)**
Count the trades where you answered "no". Add up their results separately. This is usually the most useful number of the week.

**3. Patterns (5 minutes).**
Anything that keeps coming up? Same time of day, same mood, same mistake, same market?

**4. One thing to keep, one thing to change (3 minutes).**
Just one of each. Not a list.

**5. Next week (2 minutes).**
Any big scheduled events (see the news and big events lesson)? Any rule you'll pay special attention to?

## A hypothetical review

> **Hypothetical example.** A made-up week for a made-up beginner.

- **Numbers:** 6 trades, total −1.4R. One loss of −1.8R.
- **Plan followed:** 4 trades yes (total +0.9R), 2 trades no (total −2.3R).
- **Pattern:** both rule-breaks happened within an hour of a loss.
- **Keep:** waiting for the daily close before entering. **Change:** after a loss, no new trade until the next day.
- **Next week:** interest rate decision on Wednesday; no new trades that day.

The week was down. But the system's trades were up, and the whole loss came from two impulsive trades. That's a very different lesson from "my strategy doesn't work".

```viz
{
 "type": "bars",
 "title": "Where the week's loss came from",
 "alt": "Bar chart: 4 trades that followed the plan made +0.9R, 2 trades that broke it lost 2.3R, and the week ended at minus 1.4R.",
 "rows": [
  {
   "label": "4 trades, plan followed",
   "value": 0.9,
   "text": "+0.9R",
   "tone": "gain"
  },
  {
   "label": "2 trades, plan broken",
   "value": -2.3,
   "text": "−2.3R"
  },
  {
   "label": "The whole week",
   "value": -1.4,
   "text": "−1.4R"
  }
 ],
 "caption": "The system's trades were up. The whole loss came from two impulsive trades.",
 "provenance": {
  "constructed": true,
  "text": "Constructed example: the trades are made up."
 }
}
```

## Don't overreact to one week

One week is a tiny sample. A bad week **following your plan** is not a reason to change the plan. A good week **breaking your plan** is not a reason to keep breaking it. The lesson on changing your rules covers when changes are justified.

## Common mistakes

- Reviewing only the biggest wins and losses.
- Changing several things after one week.
- Skipping the review when results are good.

## Go deeper

<details><summary>Compare process, not just profit</summary><p>Split trades into 'followed the plan' and 'broke the plan'. If rule breaks cost money, fix behaviour before you change the system.</p></details>

## Check yourself

<details><summary>1. Your week was down overall, but every trade that followed your plan was up. What's the lesson?</summary><p>The losses came from breaking the plan. Fix the behaviour, not the system.</p></details>

<details><summary>2. How many things should you change after a weekly review?</summary><p>One. Changing many things at once makes it impossible to tell what helped.</p></details>

<details><summary>3. You had a great week by ignoring your stop rules. Should you keep doing that?</summary><p>No. One good week is luck-heavy. Breaking stop rules is how the big losses from Survive first happen.</p></details>

<details><summary>4. How many things should you change after one review?</summary><p>One at most.</p></details>

<details><summary>5. Why split followed-plan from broke-plan trades?</summary><p>It shows whether the system or your behaviour is the problem.</p></details>

## Try it (no real money)

Put a 20-minute weekly review in your calendar for the same time each week. Use the five questions, even if you only have paper trades.

```practice
{
 "id": "system-weekly-review",
 "title": "Do your first weekly review",
 "intro": "Twenty minutes with your journal. Count honestly, then pick one change at most. Each new review replaces this answer.",
 "fields": [
  {
   "key": "when",
   "type": "text",
   "label": "My review day and time"
  },
  {
   "key": "followed",
   "type": "number",
   "label": "Trades where I followed the plan",
   "min": 0,
   "step": 1
  },
  {
   "key": "broke",
   "type": "number",
   "label": "Trades where I broke the plan",
   "min": 0,
   "step": 1
  },
  {
   "key": "change",
   "type": "long",
   "label": "The one thing I change this week (or “nothing”)"
  }
 ],
 "revisit": {
  "days": 7,
  "prompt": "A week later: did the change help? Keep it, drop it, or try something else."
 }
}
```

**Key idea:** Once a week, read your journal, split followed-the-plan from broke-the-plan, and change one thing at most.
