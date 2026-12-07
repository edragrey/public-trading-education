---
title: "The yield curve and what an inversion means"
module: the-big-markets
order: 60
summary: The yield curve compares yields across maturities. What a normal curve looks like, what inverted means, and why it is a signal to look closer, not a timer.
date: 2026-12-07
section: Bonds and credit
needs: credit-risk-and-spreads
---

A government borrows for different lengths of time: three months, two years, ten years, thirty years. Each length has its own yield. Put them side by side and you have the **yield curve**.

## A normal curve

Normally, longer loans pay more. Lenders want extra for tying up money longer and for the uncertainty over many years. So the curve slopes **upward**: for example 2-year at 3.0% and 10-year at 4.0%.

## An inverted curve

Sometimes shorter yields rise **above** longer ones. The curve is **inverted**. A common reason: markets expect the central bank to hold short rates high now, but to cut them later because the economy will slow. That expectation pulls longer yields down.

**Why it is watched:** an inverted curve has often appeared before slowdowns. "Often" is not "always", and the gap in time can be long and unpredictable. Treat it as a signal to investigate, not a clock.

## A real example

The chart below shows the gap between the 10-year and 2-year US Treasury yields at the end of each month. Above zero is a normal curve. Below zero is inverted.

```viz
{
 "type": "chart",
 "title": "US Treasury yield curve: 10-year minus 2-year, 2021 to 2026",
 "alt": "Line chart of the 10-year minus 2-year Treasury yield at each month-end. It is about 1.6 points in March 2021, falls below zero in July 2022, reaches minus 1.06 in June 2023, returns to zero in August 2024 and is 0.19 in November 2026.",
 "padRight": 18,
 "compact": {"padLeft": 44},
 "y": {"min": -1.5, "max": 2, "unit": " pts", "ticks": 4},
 "levels": [{"y": 0, "tone": "muted", "label": "Zero: the curve is flat", "align": "right", "below": true}],
 "series": [{"kind": "line", "data": "@t10y2y-month-end-2021-2026", "tone": "ink"}],
 "marks": [
  {"x": "2021-03-01", "y": 1.58, "dir": "down", "len": 14, "label": "Mar 2021: +1.58", "anchor": "start"},
  {"x": "2023-06-01", "y": -1.06, "dir": "up", "len": 16, "label": "Jun 2023: −1.06", "anchor": "middle", "tone": "loss"}
 ],
 "caption": "Month-end values. From mid-2022 to mid-2024 the curve was inverted at every month-end. This chart says nothing about what happened to the economy next.",
 "provenance": {"sources": "@t10y2y-month-end-2021-2026"}
}
```

## Common mistakes

- Treating an inversion as a recession date.
- Looking at one pair of maturities and calling it the curve. The 10-year minus 2-year gap is just the most quoted one.
- Forgetting that the curve reflects expectations, which change.

## Key takeaway

The curve is the market's price of time. Inverted means short rates exceed long ones, and the next step is to ask why.
