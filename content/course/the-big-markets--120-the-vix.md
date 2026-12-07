---
title: "The VIX: a gauge of expected swings"
module: the-big-markets
order: 120
summary: What the VIX measures, how to turn it into an expected range, why it often jumps when stocks fall, and why it does not say which way the market will go.
date: 2026-12-07
section: Gauges and plumbing
needs: market-breadth
---

News reports sometimes call the **VIX** the "fear gauge". The nickname is catchy but misleading, so here is exactly what it is.

## What it measures

The **VIX** is an index published by Cboe. It is calculated from the prices of **options** on the S&P 500. (An option is a contract whose price rises when traders expect bigger moves. See [Futures and options](/course/how-markets-work/futures-and-options/).) From those prices it estimates how much the S&P 500 is expected to swing over the next 30 days, as an annual percentage. That expected size of swings is called **implied volatility**.

**Why it is built this way:** when investors expect big swings, they pay more for protection, so option prices rise and so does the VIX.

The VIX says **how big** a move the options market expects. It does **not** say whether the index will go up or down.

## Turning it into a rough range

You can scale the annual figure down to 30 days: VIX × √(30 ÷ 365).

> **Hypothetical example.** A VIX of 20 gives 20 × √(30 ÷ 365) ≈ **5.7%**. Options are pricing a typical 30-day move of about 5.7% in either direction. That is a rough one-standard-deviation size, so moves beyond it are not unusual. It is not a promise that the index will stay inside it.

## What it looks like in a crisis

In February 2020 the VIX closed near 14. During the market fall of March 2020, it closed at 82.69 on 16 March, and by late May it was back near 27.5.

```viz
{
 "type": "chart",
 "title": "The VIX, February to May 2020",
 "alt": "Line chart of VIX daily closes. It is near 14 in mid-February 2020, jumps above 40 by the end of February and early March, closes at 82.69 on 16 March and is down to about 27.5 on 29 May.",
 "padRight": 18,
 "compact": {"padLeft": 44},
 "y": {"min": 0, "max": 90, "unit": "", "ticks": 4},
 "series": [{"kind": "line", "data": "@vix-daily-2020", "tone": "ink"}],
 "marks": [
  {"x": "2020-02-14", "y": 13.68, "dir": "down", "len": 22, "label": "14 Feb: 13.68", "anchor": "start"},
  {"x": "2020-03-16", "y": 82.69, "dir": "down", "len": 12, "label": "16 Mar: 82.69", "anchor": "end", "tone": "loss"},
  {"x": "2020-05-29", "y": 27.51, "dir": "up", "len": 22, "label": "29 May: 27.51", "anchor": "end"}
 ],
 "caption": "In the same weeks the S&P 500 fell about a third. A rising VIX shows traders paying more for protection, as stocks fell.",
 "provenance": {"sources": "@vix-daily-2020"}
}
```

## Limits to keep in mind

- **Stocks and the VIX do not always move opposite.** They usually do, because falling stocks raise demand for protection, but they can also rise together or fall together.
- **You cannot buy the VIX itself.** It is a calculation. Products linked to it use futures and have extra costs and complications.
- **A low VIX is not safety.** It only says the options market is not expecting big swings right now.

## Key takeaway

The VIX measures the size of the swings priced into options, not their direction.
