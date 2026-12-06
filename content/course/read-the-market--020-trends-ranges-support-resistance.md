---
title: Trends, ranges, support and resistance
module: read-the-market
order: 20
summary: Four words traders use to describe what a chart has been doing, what they really mean, and why they're areas to watch, not promises.
date: 2026-11-21
section: The chart
needs: how-to-read-a-candlestick, timeframes, stop-losses
---

Now you can read candles and choose a timeframe, you can start describing what a chart has been doing. Traders use four words for this all the time. This lesson explains them plainly, and is honest about what they can't do.

## Trend

A **trend** is a general direction over time.

- **Uptrend:** the price keeps making higher highs and higher lows. Each dip stops above the last dip.
- **Downtrend:** lower highs and lower lows. Each bounce stops below the last bounce.

A trend is a description of the past. It can continue, pause or reverse, and nobody knows in advance which.

## Range

A **range** is when the price moves sideways, bouncing between a rough ceiling and a rough floor, without going clearly up or down. Many markets spend a lot of their time in ranges.

## Support and resistance

**Support** is a price area where falls have stopped before, because buyers stepped in.

**Resistance** is a price area where rises have stopped before, because sellers stepped in.

> **Hypothetical example.** A made-up coin over three months.

- It fell to around **$48** three times, and each time bounced. Traders would call **$48 an area of support**.
- It rose to around **$60** twice, and each time fell back. They'd call **$60 an area of resistance**.
- Between them, the coin was in a **range** from about $48 to $60.

```viz
{
 "type": "chart",
 "x": "index",
 "title": "A range, step by step",
 "alt": "Animation of the hypothetical coin over three months: the price moves between about $48 and $60. A support line at $48 is drawn where it bounced three times, and a resistance line at $60 where it turned down twice.",
 "padRight": 130,
 "compact": {
  "padRight": 116,
  "padLeft": 44
 },
 "xTicks": [
  {
   "x": 0,
   "label": "Month 1"
  },
  {
   "x": 13,
   "label": "Month 2"
  },
  {
   "x": 26,
   "label": "Month 3"
  }
 ],
 "y": {
  "min": 44,
  "max": 64,
  "unit": "$"
 },
 "series": [
  {
   "kind": "line",
   "data": [
    [
     0,
     54
    ],
    [
     1,
     55.5
    ],
    [
     2,
     56.8
    ],
    [
     3,
     58
    ],
    [
     4,
     59.2
    ],
    [
     5,
     59.8
    ],
    [
     6,
     59.6
    ],
    [
     7,
     58
    ],
    [
     8,
     56
    ],
    [
     9,
     53.8
    ],
    [
     10,
     51.5
    ],
    [
     11,
     49.6
    ],
    [
     12,
     48.3
    ],
    [
     13,
     49.8
    ],
    [
     14,
     52
    ],
    [
     15,
     54.5
    ],
    [
     16,
     56.9
    ],
    [
     17,
     58.6
    ],
    [
     18,
     59.5
    ],
    [
     19,
     59.8
    ],
    [
     20,
     58.2
    ],
    [
     21,
     55.6
    ],
    [
     22,
     53
    ],
    [
     23,
     50.5
    ],
    [
     24,
     48.9
    ],
    [
     25,
     47.9
    ],
    [
     26,
     48.6
    ],
    [
     27,
     50.6
    ],
    [
     28,
     53
    ],
    [
     29,
     55.2
    ],
    [
     30,
     56.1
    ],
    [
     31,
     54.6
    ],
    [
     32,
     52.4
    ],
    [
     33,
     50.2
    ],
    [
     34,
     48.8
    ],
    [
     35,
     48.4
    ],
    [
     36,
     49.5
    ],
    [
     37,
     50.8
    ],
    [
     38,
     51.5
    ]
   ],
   "tone": "ink",
   "step": 1
  }
 ],
 "levels": [
  {
   "y": 48,
   "label": "Support ~$48",
   "tone": "blue",
   "align": "out",
   "step": 2
  },
  {
   "y": 60,
   "label": "Resistance ~$60",
   "tone": "blue",
   "align": "out",
   "step": 3
  }
 ],
 "marks": [
  {
   "x": 12,
   "y": 48.3,
   "dir": "up",
   "label": "",
   "tone": "blue",
   "step": 2,
   "len": 18
  },
  {
   "x": 25,
   "y": 47.9,
   "dir": "up",
   "label": "",
   "tone": "blue",
   "step": 2,
   "len": 18
  },
  {
   "x": 35,
   "y": 48.4,
   "dir": "up",
   "label": "",
   "tone": "blue",
   "step": 2,
   "len": 18
  },
  {
   "x": 5,
   "y": 59.8,
   "dir": "down",
   "label": "",
   "tone": "blue",
   "step": 3,
   "len": 18
  },
  {
   "x": 19,
   "y": 59.8,
   "dir": "down",
   "label": "",
   "tone": "blue",
   "step": 3,
   "len": 18
  }
 ],
 "steps": [
  {
   "note": "Three months of a made-up coin."
  },
  {
   "note": "It fell to about **$48** three times and bounced: an area of **support**."
  },
  {
   "note": "It rose to about **$60** twice and fell back: an area of **resistance**."
  },
  {
   "note": "Between them, the coin moved sideways: a **range** from about $48 to $60. The chart describes the past only."
  }
 ],
 "caption": "",
 "provenance": {
  "constructed": true
 }
}
```

## Why these areas can matter

There's no magic in a number. These areas matter only because **people remember them**. Buyers who missed the last bounce at $48 may place orders there. Sellers who were stuck at $60 may sell when they get their money back. Lots of people watching the same area can make it act like a floor or ceiling, for a while.

## Areas, not lines

Support and resistance are **zones**, not exact prices. A price might bounce at $48.30 one time and $47.60 the next. Drawing a thin line and expecting the price to respect it to the cent leads to frustration.

## They break

Every support eventually breaks and every resistance eventually gives way. When support breaks, it sometimes becomes resistance later (and the other way round), but not always. **Nothing on this page tells you what the price will do next.**

## How this helps you, honestly

The real use of these ideas for a beginner is **planning**, not predicting:

- **Placing stops.** Survive first said: put your stop where your idea is proven wrong. If your idea is "buyers keep stepping in around $48", then a clear break below that zone is where you're wrong.
- **Choosing targets.** A realistic target is often near the last area where the price turned around, not a number you'd like it to reach.
- **Staying out.** If the price is in the middle of a range, with no clear area near your entry, there may be no trade at all. That's fine.

## Common mistakes

- Treating support and resistance as exact lines.
- Assuming a level that held twice will hold a third time.
- Trading a range as if it were a trend.

## Go deeper

<details><summary>Role reversal</summary><p>When support breaks it can become resistance, and the other way round. Some traders watch for price to retest a broken level, but retests don't always happen.</p></details>

## Check yourself

<details><summary>1. A chart keeps making lower highs and lower lows. What would you call that?</summary><p>A downtrend.</p></details>

<details><summary>2. Why do support and resistance areas sometimes hold?</summary><p>Because many people remember them and place orders around them. There's nothing special about the number itself.</p></details>

<details><summary>3. Does a support area mean the price will bounce there again?</summary><p>No. It's an area to watch, not a promise. Supports break, and your stop should be ready for that.</p></details>

<details><summary>4. Why call them areas, not lines?</summary><p>Price reacts around a zone, not at one exact number.</p></details>

<details><summary>5. What is a range?</summary><p>A period when price moves sideways between a high and a low without a clear trend.</p></details>

## Try it (no real money)

On a daily chart, find one area where the price turned around at least twice. Mark it as a zone, not a line. If you have a Trade 1, check whether its stop sits at a sensible zone. Then ask: if I bought near here, where would my idea be proven wrong? That's your stop.

**Key idea:** Trends, ranges, support and resistance describe where a price has been. Use them to plan stops and targets, never as promises about where it's going.
