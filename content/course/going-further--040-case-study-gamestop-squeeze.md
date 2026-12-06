---
title: "Case study: the GameStop squeeze of January 2021"
module: going-further
order: 40
summary: A video game retailer's share price exploded in days, and brokers restricted buying. What a regulator's own report says, and what it teaches about crowds, shorts and costs.
date: 2026-11-22
needs: going-long-and-short, leverage-in-plain-words
---

Fourth case study, based on the US Securities and Exchange Commission's staff report on the event.

## What happened

In January 2021 the share price of **GameStop (GME)** and several other stocks rose dramatically. The SEC staff report says bullish sentiment among individual investors on social media was a major factor, and that GME combined five things: large price moves, large volume changes, large **short interest** (many traders betting on a fall), frequent Reddit mentions, and heavy mainstream media coverage.

Some numbers from the report:

- On **22 January 2021**, GME rose from $43 to $72, a **71%** increase in about three hours.
- Volume reached about **100 million shares a day**, an increase of **over 1,400%** from earlier levels.
- In the last week of January, daily moves ranged from a **rise of about $200** between January 26 and 27 to a **fall of about $154** between January 27 and 28.
- Bid-ask spreads **widened significantly**.
- As the end of January approached, several retail brokers **temporarily prohibited certain activity** (for example opening new positions) in these stocks and options.

```viz
{
 "type": "chart",
 "padRight": 18,
 "compact": {
  "padLeft": 52
 },
 "title": "Real GameStop (GME) closes, January to mid-February 2021",
 "alt": "GME daily closes from 4 January to 12 February 2021, in 2021 prices. About $17 in early January, $43 on 21 January, $347.51 on 27 January, $193.60 the next day, then down to about $52 by 12 February.",
 "y": {
  "min": 0,
  "max": 400,
  "unit": "$",
  "ticks": 5
 },
 "series": [
  {
   "kind": "line",
   "data": [
    ["2021-01-04", 17.25],
    ["2021-01-05", 17.37],
    ["2021-01-06", 18.36],
    ["2021-01-07", 18.08],
    ["2021-01-08", 17.69],
    ["2021-01-11", 19.94],
    ["2021-01-12", 19.95],
    ["2021-01-13", 31.4],
    ["2021-01-14", 39.91],
    ["2021-01-15", 35.5],
    ["2021-01-19", 39.36],
    ["2021-01-20", 39.12],
    ["2021-01-21", 43.03],
    ["2021-01-22", 65.01],
    ["2021-01-25", 76.79],
    ["2021-01-26", 147.98],
    ["2021-01-27", 347.51],
    ["2021-01-28", 193.6],
    ["2021-01-29", 325.0],
    ["2021-02-01", 225.0],
    ["2021-02-02", 90.0],
    ["2021-02-03", 92.41],
    ["2021-02-04", 53.5],
    ["2021-02-05", 63.77],
    ["2021-02-08", 60.0],
    ["2021-02-09", 50.31],
    ["2021-02-10", 51.2],
    ["2021-02-11", 51.1],
    ["2021-02-12", 52.4]
   ],
   "tone": "ink",
   "step": 1,
   "breaks": [12, 16]
  }
 ],
 "marks": [
  {
   "x": "2021-01-27",
   "y": 347.51,
   "dir": "down",
   "len": 12,
   "label": "27 Jan: $347.51",
   "anchor": "end",
   "step": 2
  }
 ],
 "steps": [
  {
   "note": "**Early January:** about $17 to $20 a share."
  },
  {
   "note": "**21 to 27 January:** from $43 to **$347.51**, with a rise of about $200 on the last day."
  },
  {
   "note": "**28 January:** **−$154** in one day. By 12 February: about $52."
  }
 ],
 "caption": "Someone who bought at the 27 January close and held to 12 February lost about 85%. Prices are as traded in 2021; today's charts show them divided by 4 because of a 2022 share split.",
 "provenance": {
  "sources": "@gme-daily-2021",
  "note": "Daily closes in US dollars."
 }
}
```

## The mechanics, in plain words

1. Many traders had **shorted** the stock (see the long and short lesson).
2. Buying pushed the price up. Shorts who needed to close had to **buy back**, which pushed it up further. That's a **short squeeze**.
3. Prices moved so fast that brokers faced higher **margin and capital requirements** and some limited trading.

```viz
{
 "type": "flow",
 "title": "How a short squeeze feeds itself",
 "arrows": true,
 "items": [
  {
   "title": "Many traders are short",
   "tone": "ink",
   "text": "They bet on a fall.",
   "label": "1"
  },
  {
   "title": "Buyers push the price up",
   "tone": "gain",
   "label": "2"
  },
  {
   "title": "Shorts must buy back",
   "tone": "ink",
   "text": "To close, or because margin runs out.",
   "label": "3"
  },
  {
   "title": "Their buying pushes it higher",
   "tone": "gain",
   "text": "Back to step 3 for the next short.",
   "label": "4"
  },
  {
   "title": "Brokers raise margin and limit trading",
   "tone": "loss",
   "text": "You may not be able to act.",
   "label": "5"
  }
 ]
}
```

## What it teaches a trader

- **Crowd-driven moves can be extreme and sudden.** In either direction.
- **Shorts have no ceiling.** (See the shorting lesson.)
- **Spreads widen and slippage rises** in a frenzy. Your fill can be far from the price you saw.
- **Brokers can restrict you.** You may not be able to trade when you most want to.
- **A move already up 1,000% is not "cheap" or "expensive". It's unknowable.** Chasing late is the FOMO lesson at full volume.
- **Position size is the only protection.** Stops can gap.

```viz
{
 "type": "image",
 "kind": "source",
 "src": "/visuals/sec-gamestop-report-2021-212.webp",
 "width": 700,
 "height": 605,
 "alt": "Screenshot of the SEC press release 2021-212 of 18 October 2021: SEC Staff Releases Report on Equity and Options Market Structure Conditions in Early 2021. The text says the report focuses on the January 2021 trading activity of GameStop Corp, the most famous of the meme stocks.",
 "caption": "The source for the numbers in this lesson: the SEC staff report on January 2021, announced on 18 October 2021.",
 "credit": {
  "text": "U.S. Securities and Exchange Commission, press release 2021-212, 18 Oct 2021. Screenshot taken 6 Dec 2026.",
  "licence": "Public domain (work of the US federal government)",
  "url": "https://www.sec.gov/newsroom/press-releases/2021-212"
 }
}
```

## Both sides lost money

Some late buyers lost heavily after the peak. Some shorts lost heavily on the way up. Others gained. The point isn't who "won", it's how little control any participant had.

## Sources

- US Securities and Exchange Commission, *Staff Report on Equity and Options Market Structure Conditions in Early 2021*, 18 October 2021 (sec.gov).
- SEC press release 2021-212 and Chair Gensler's statement of the same date (sec.gov).

## Check yourself

<details><summary>1. What's a short squeeze?</summary><p>Rising prices force short sellers to buy back, which pushes the price up further.</p></details>

<details><summary>2. Why can a short lose more than its starting amount?</summary><p>A price can rise without a limit.</p></details>

<details><summary>3. What happened to spreads during the frenzy?</summary><p>They widened significantly.</p></details>

<details><summary>4. Why might a broker restrict trading?</summary><p>Higher margin and capital requirements from fast, extreme moves.</p></details>

<details><summary>5. What was the only real protection for participants?</summary><p>Small position size, since stops can gap in such moves.</p></details>

## Try it (no real money)

Imagine you're short 100 shares at $20 with a stop at $25, and the price opens at $60. Work out your loss vs the loss you planned. Write down what position size would have kept it tolerable.

**Key idea:** Crowds can move prices far beyond anything you plan for. Keep size small, avoid chasing, and never short without a limit on the damage.
