---
title: "Bitcoin's bear markets in numbers"
module: how-markets-really-work
order: 62
summary: How deep Bitcoin's big falls went, how long they lasted and how long the old high took to come back, using real daily closes since 2011.
date: 2026-12-07
needs: market-cycles, losing-streaks-and-drawdowns
---

The previous lesson showed the **shape** of a cycle. This one puts real numbers on the falling part, for Bitcoin only, so you know what a bad stretch has looked like in the past.

## Two words first

A **drawdown** is how far a price sits below its last high, in percent. If Bitcoin closed at $100 at its high and now closes at $40, the drawdown is −60%.

Here a **bear market** means a fall of 50% or more from an all-time high that lasted more than 90 days. That is the definition used by Galaxy Research, and all numbers below use **daily closes** (the price at midnight UTC), not the brief lows inside a day.

## Six finished bears and one open one

| Bear | Peak close | Low close | Fall | Days from peak to low | Old high back after |
| --- | --- | --- | --- | --- | --- |
| 2011 | 8 Jun 2011, $29.03 | 18 Nov 2011, $2.11 | −92.7% | 163 | 622 days |
| 2013 | 9 Apr 2013, $230.68 | 6 Jul 2013, $66.34 | −71.2% | 88 | 210 days |
| 2013–15 | 4 Dec 2013, $1,135 | 14 Jan 2015, $176 | −84.5% | 406 | 1,177 days |
| 2017–18 | 16 Dec 2017, $19,641 | 15 Dec 2018, $3,185 | −83.8% | 364 | 1,080 days |
| 2021 | 13 Apr 2021, $63,446 | 20 Jul 2021, $29,767 | −53.1% | 98 | 189 days |
| 2021–22 | 8 Nov 2021, $67,542 | 9 Nov 2022, $15,758 | −76.7% | 366 | 847 days |
| 2025–26 (open) | 6 Oct 2025, $124,824 | 5 Dec 2026, about $43,000 | about −65% | 425 so far | not yet |

"Old high back after" counts days from the peak until a daily close above it.

```viz
{
 "type": "bars",
 "unit": "%",
 "dec": 1,
 "title": "How far each Bitcoin bear fell, peak close to low close",
 "alt": "Red bars for the fall in each Bitcoin bear market: 2011 −92.7%, 2013 −71.2%, 2013–15 −84.5%, 2017–18 −83.8%, 2021 −53.1%, 2021–22 −76.7%, and the open 2025–26 bear −65.5% at the 5 December 2026 close.",
 "rows": [
  {"label": "2011", "value": -92.7},
  {"label": "2013", "value": -71.2},
  {"label": "2013–15", "value": -84.5},
  {"label": "2017–18", "value": -83.8},
  {"label": "2021", "value": -53.1},
  {"label": "2021–22", "value": -76.7},
  {"label": "2025–26, to the 5 Dec 2026 close", "value": -65.5}
 ],
 "caption": "The four long bears (2011, 2013–15, 2017–18, 2021–22) fell between −76.7% and −92.7%. The 2025–26 figure is provisional: it is measured to the 5 Dec 2026 close.",
 "provenance": {"sources": "@btc-bear-markets", "note": "Daily closes, UTC."}
}
```

## What the numbers show

- **Depth.** The four long bears fell between 77% and 93%. The two short ones inside a bigger rise (2013 and 2021) fell 53% to 71%.
- **Time down.** The three long bears after 2011 hit their low after 364 to 406 days, roughly a year.
- **Time to get back.** For those same three, the old high came back **847 to 1,177 days** after the peak, which is about two and a half to three and a quarter years.
- **The arithmetic of getting back.** A −84% fall needs a rise of about +525% to return to the start, because the rise starts from a much smaller number (see [losing streaks and drawdowns](/course/survive-first/losing-streaks-and-drawdowns/)).

```viz
{
 "type": "bars",
 "unit": "",
 "title": "Days from the peak until the old high came back",
 "alt": "Blue bars for the days from each Bitcoin peak until a daily close above it: 2011 622 days, 2013 210, 2013–15 1,177, 2017–18 1,080, 2021 189, 2021–22 847.",
 "rows": [
  {"label": "2011", "value": 622, "text": "622 days"},
  {"label": "2013", "value": 210, "text": "210 days"},
  {"label": "2013–15", "value": 1177, "text": "1,177 days"},
  {"label": "2017–18", "value": 1080, "text": "1,080 days"},
  {"label": "2021", "value": 189, "text": "189 days"},
  {"label": "2021–22", "value": 847, "text": "847 days"}
 ],
 "caption": "Someone who bought at one of the three long-bear peaks after 2011 waited between 847 and 1,177 days to be back to even.",
 "provenance": {"sources": "@btc-bear-markets"}
}
```

## Why so few numbers should make you careful

Six finished bears is a very small sample. Each one had a different background, for example the collapse of the Mt. Gox exchange in 2014 or the [Terra](/course/going-further/case-study-terra-ust-collapse/) and [FTX](/course/going-further/case-study-ftx-failure/) failures in 2022. A table of past falls tells you what has **already happened**, so it is a guide to how bad things have been, not a forecast of how bad they will be. It also cannot tell you whether a fall in progress is finished.

## What a trader can take from it

- Size crypto positions so that a fall of 70% to 90% would hurt but not break you. Those falls have happened four times.
- Be ready for years, not months, before an old high comes back.
- Leverage and a long bear do not mix: a 3× position is wiped out by a fall of about a third.

## Common mistakes

- Using the brief intraday low instead of the close, then comparing it with a table built on closes.
- Treating "it always came back" as a promise. The sample is six bears of one asset.
- Reading a current drawdown as "already as deep as last time, so it must be the bottom".

## Check yourself

<details><summary>1. What is a drawdown?</summary><p>How far a price sits below its last high, in percent.</p></details>

<details><summary>2. How deep did the four long Bitcoin bears go?</summary><p>Between −76.7% and −92.7% on daily closes.</p></details>

<details><summary>3. For the three long bears after 2011, how long until the old high came back?</summary><p>847 to 1,177 days after the peak.</p></details>

<details><summary>4. Why is a table of past falls not a forecast?</summary><p>It has only six finished cases with different causes, and it describes what already happened.</p></details>

## Try it (no real money)

Pick a date when you would have liked to buy Bitcoin. Find the next bear in the table and work out how long you would have waited to be back to even.

**Key idea:** Bitcoin's long bears have fallen 77% to 93% and taken years to recover. Plan your position size for that history, and remember how few cases it rests on.
