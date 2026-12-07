---
title: "Market breadth: how many stocks join a move"
module: the-big-markets
order: 20
summary: Breadth counts how many stocks rise and fall behind a headline index move. A simple check that tells you whether a rally is wide or narrow.
date: 2026-12-07
section: Stocks
needs: what-a-stock-index-is
---

An index can rise even when most stocks fall, as the last lesson showed. **Market breadth** is how you check.

## What breadth means

**Breadth** is how many stocks take part in a move. If most stocks in an index rise together, breadth is **wide**. If only a few rise and many fall, breadth is **narrow**.

**Why it matters:** a rise held up by a handful of giants rests on fewer things. If those few stumble, there are fewer other winners to cushion the index. A rise that many stocks share is spread across more companies. Neither tells you what happens next. Breadth only describes the present.

## Simple ways to measure it

- **Advancers and decliners.** On a given day, how many stocks closed higher and how many lower? Exchanges and data sites publish both counts.
- **Share above a moving average.** What percentage of stocks trade above their 50-day or 200-day average? (Moving averages are explained in [Moving averages](/course/read-the-market/moving-averages/).)
- **Equal-weight versus normal.** Compare the usual index with a version where every company counts the same. If the normal one rises much more, the giants are doing the work.

> **Hypothetical example.** On a day the S&P 500 rises 0.6%, 180 of its stocks rise and 320 fall. The headline looks calm and positive, but the move came from a minority.

```viz
{
 "type": "bars",
 "unit": "",
 "title": "Same headline, two different days",
 "alt": "Bar chart with two hypothetical days when the index rises. On the wide day 380 stocks rise and 120 fall. On the narrow day 180 stocks rise and 320 fall.",
 "rows": [
  {"label": "Wide day: stocks that rose (out of 500)", "value": 380, "tone": "gain"},
  {"label": "Narrow day: stocks that rose (out of 500)", "value": 180, "tone": "gain"}
 ],
 "caption": "On both days the index closed higher. Only the first had most stocks joining in.",
 "provenance": {"constructed": true}
}
```

## Common mistakes

- Reading a narrow rally as a sell signal. It is a description, not a countdown.
- Reading breadth from one day. Look at a few weeks.
- Forgetting that crypto has no official breadth number. Traders compare how many coins rise against Bitcoin, but that is a rougher measure.

## Key takeaway

The headline number says how far the index moved. Breadth says how many stocks moved with it.
