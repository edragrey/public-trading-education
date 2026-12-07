---
title: "The Bitcoin halving in numbers"
module: how-markets-really-work
order: 64
summary: What the halving actually changes, the four real dates, what Bitcoin did afterwards, and why four cases are not a timetable.
date: 2026-12-07
needs: market-cycles
---

The halving is the most quoted reason for Bitcoin's "four-year cycle". This lesson looks at what it changes, what it does not change, and what the record shows.

## Two words first

Bitcoin's network adds a new **block** of transactions about every ten minutes. The computer that adds it (the **miner**) is paid new bitcoins for it. That payment of new coins is the **block subsidy**.

The **halving** cuts the block subsidy in half. It happens every 210,000 blocks, which works out at roughly every four years. The rule is written into Bitcoin's software, so the date is known years in advance.

## The four halvings so far

```viz
{
 "type": "chart",
 "title": "New bitcoins paid per block",
 "alt": "Step chart of the Bitcoin block subsidy: 50 new bitcoins per block from 2009, 25 from 28 November 2012, 12.5 from 9 July 2016, 6.25 from 11 May 2020 and 3.125 from 20 April 2024.",
 "yLabel": "New bitcoins per block",
 "y": {"min": 0, "max": 50, "ticks": 6},
 "padLeft": 48,
 "series": [
  {"kind": "step", "data": "@btc-halvings", "column": 1, "tone": "blue"}
 ],
 "marks": [
  {"x": "2012-11-28", "y": 25, "dir": "up", "label": "28 Nov 2012: 25", "tone": "ink", "anchor": "start", "dx": 6, "len": 26},
  {"x": "2016-07-09", "y": 12.5, "dir": "up", "label": "9 Jul 2016: 12.5", "tone": "ink", "anchor": "start", "dx": 6, "len": 26},
  {"x": "2020-05-11", "y": 6.25, "dir": "down", "label": "11 May 2020: 6.25", "tone": "ink", "anchor": "end", "dx": -4, "len": 40},
  {"x": "2024-04-20", "y": 3.125, "dir": "down", "label": "20 Apr 2024: 3.125", "tone": "ink", "anchor": "end", "dx": -4, "len": 64}
 ],
 "compact": {"marks": [], "padLeft": 40},
 "caption": "Each step is one halving: 50, then 25, 12.5, 6.25 and 3.125 new bitcoins per block.",
 "provenance": {"sources": "@btc-halvings", "note": "Dates in UTC."}
}
```

## What changes and what does not

**Changes:** how many **new** coins come into existence each day. After the 2024 halving, about 450 new bitcoins a day instead of about 900 (144 blocks a day times 3.125).

**Does not change:**

- The coins that already exist. Holders can still sell exactly as before.
- How much people want to buy. Price still comes from buyers and sellers (see [supply and demand](/course/how-markets-really-work/supply-and-demand-in-plain-words/)).
- The date being a surprise. Everyone can see it coming years ahead, so part of any effect may be **priced in** before it happens.

## What Bitcoin did afterwards

The highest daily close of each cycle came well after each halving:

```viz
{
 "type": "bars",
 "unit": "",
 "title": "Days from each halving to that cycle's highest close",
 "alt": "Blue bars: 371 days from the 2012 halving to the 4 December 2013 peak, 525 days from 2016 to 16 December 2017, 546 days from 2020 to 8 November 2021, 534 days from 2024 to 6 October 2025.",
 "rows": [
  {"label": "2012 halving → 4 Dec 2013 peak", "value": 371, "text": "371 days"},
  {"label": "2016 halving → 16 Dec 2017 peak", "value": 525, "text": "525 days"},
  {"label": "2020 halving → 8 Nov 2021 peak", "value": 546, "text": "546 days"},
  {"label": "2024 halving → 6 Oct 2025 peak", "value": 534, "text": "534 days"}
 ],
 "caption": "Four cases, between 371 and 546 days. In 2024 Bitcoin had already closed above its old record on 4 March, six weeks before the halving.",
 "provenance": {"sources": [{"name": "Coin Metrics", "url": "https://github.com/coinmetrics/data"}, {"name": "mempool.space", "url": "https://mempool.space/api/v1/blocks/840000"}], "checked": "2026-12-07", "note": "Peak dates are daily closes (see the bear-market table, also checked against Galaxy Research); halving dates from the block data."}
}
```

## Why four cases are not a timetable

- **Four is a tiny sample.** A pattern that fits four points can break on the fifth.
- **Other things changed at the same time.** Rates, the arrival of funds that hold Bitcoin, and how many people use it all moved between cycles. The halving is one cause among several, and the data cannot separate them.
- **The new-coin effect keeps shrinking.** Each halving removes fewer coins per day than the last one, compared with the coins already out there.
- **2024 broke the order.** The record came **before** the halving, not after.

## Common mistakes

- Thinking the halving halves the price, or halves the number of coins. It halves only the flow of **new** coins.
- Counting days from a halving to "predict" a top or a bottom.
- Forgetting that miners and everyone else can see the date coming.

## Check yourself

<details><summary>1. What does the halving cut in half?</summary><p>The block subsidy: the new bitcoins paid to miners for each block.</p></details>

<details><summary>2. When were the four halvings?</summary><p>28 Nov 2012, 9 Jul 2016, 11 May 2020 and 20 Apr 2024.</p></details>

<details><summary>3. How long after each halving did the cycle's highest close come?</summary><p>Between 371 and 546 days in the four cases.</p></details>

<details><summary>4. Name two reasons the pattern is not a timetable.</summary><p>For example: only four cases; other causes changed at the same time; the date is known in advance; in 2024 the record came before the halving.</p></details>

## Try it (no real money)

Write down three things besides the halving that changed between 2020 and 2024 and could have moved Bitcoin's price. Then ask whether you could tell which one mattered most.

**Key idea:** the halving cuts the flow of new bitcoins on a fixed schedule. It is a real supply change, but four past cycles cannot turn it into a calendar for prices.
