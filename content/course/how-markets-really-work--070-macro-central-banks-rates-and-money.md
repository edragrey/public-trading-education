---
title: "Macro 1: central banks, interest rates and the money supply"
module: how-markets-really-work
order: 70
summary: Who sets the price of money, how that reaches crypto and stocks, and what "liquidity" means when central banks talk about it.
date: 2026-11-26
needs: interest-rates-inflation-and-the-dollar
---

Macroeconomics looks at the whole economy at once. The big idea for traders: **the price and amount of money change what people do with risky assets.**

## Two words first

A **central bank** (such as the US Federal Reserve) is the public body that manages a country's money and sets its main interest rate.

The **policy rate** is that main interest rate. It influences what banks charge each other and, through that, what loans cost for everyone.

## How rates reach markets

- **Higher rates:** borrowing is more expensive, and savings pay more. Safe options like bank deposits and government bonds look better, so riskier assets can be less attractive.
- **Lower rates:** borrowing is cheaper and savings pay little. People look for returns elsewhere, which can support stocks and crypto.

It is not a rule, but the **direction of travel** often matters more than the level. Markets react to what they expect rates to do next, not only to what they are now.

> **Hypothetical example.** Rates are 5%, and the central bank hints it may cut them. Even before any cut, prices of risky assets may rise as people expect cheaper money. If the cut was already expected, the announcement can be a non-event.

## The money supply and "liquidity"

Central banks can also change how much money is in the system:

- **Creating money to buy bonds** (often called quantitative easing) adds money to the system.
- **Letting bonds mature without replacing them** (quantitative tightening) removes it.

When people say "global liquidity is rising", they usually mean there is more money around looking for a home. Many traders think this helps risky assets, but it is a **tendency, not a guarantee**.

```viz
{
 "type": "logos",
 "alt": "fed seal",
 "caption": "The seal of the US Federal Reserve System, the central bank in the chart below. Shown only to identify it: it does not mean the Fed endorses this course.",
 "items": [
  {
   "name": "Federal Reserve",
   "src": "/visuals/fed-seal.webp",
   "width": 40,
   "height": 40,
   "credit": {
    "text": "U.S. Government, via Wikimedia Commons",
    "licence": "Public domain",
    "url": "https://commons.wikimedia.org/wiki/File:Seal_of_the_United_States_Federal_Reserve_System.svg",
    "urlLabel": "commons.wikimedia.org"
   }
  }
 ]
}
```

## The US Federal Reserve, concretely

The US central bank is the **Federal Reserve** (the Fed). Its rate-setting committee, the **FOMC**, meets about eight times a year. Each meeting ends with three things markets read closely:

1. **The rate decision:** raise, cut or hold the policy rate.
2. **The statement:** a short text. Small word changes ("patient", "data dependent") get studied for clues.
3. **The press conference:** the chair answers questions, and tone can move markets in minutes.

Four times a year the Fed also publishes projections, including the **dot plot**: where each member expects rates to be later. Traders compare it with what markets already expected.

The Fed's two jobs are low unemployment and stable prices, and it aims for about **2% inflation** over time. That is why inflation data (next lesson) and jobs data matter so much: they shape what the Fed does next.

> **Hypothetical example.** Before a meeting, markets expect a hold. The Fed holds, but the chair sounds more worried about inflation than expected, hinting at future hikes. Even with no rate change, stocks and crypto may fall, because the **message** was tighter than expected.

Rate moves in the US matter globally because the dollar sits at the centre of world finance. Other central banks (the European Central Bank, the Bank of England, the Bank of Japan, the People's Bank of China) matter too, and differences between them move currencies and capital.

*A longer article on how to follow a Fed meeting is planned in the Articles section.*

```viz
{
 "type": "chart",
 "title": "The Fed's policy rate since 2019",
 "alt": "Step chart of the top of the US Federal Reserve's target range from 2019 to December 2026: 2.50% in early 2019, cut to 0.25% in March 2020, raised to 5.50% by July 2023, cut to 3.75% by December 2025, and raised to 4.00% in September 2026.",
 "yLabel": "Top of the target range",
 "until": "2026-12-06",
 "y": {
  "min": 0,
  "max": 7,
  "unit": "%",
  "ticks": 8
 },
 "compact": {
  "padLeft": 44,
  "marks": [
   {
    "x": "2023-07-27",
    "y": 5.5,
    "dir": "down",
    "label": "Jul 2023: 5.25–5.50%",
    "tone": "ink",
    "len": 22
   },
   {
    "x": "2026-09-17",
    "y": 3.75,
    "dir": "up",
    "label": "Sep 2026:\nraised to 3.75–4.00%",
    "tone": "ink",
    "anchor": "end",
    "dx": 4,
    "len": 30
   }
  ]
 },
 "series": [
  {
   "kind": "step",
   "data": "@fed-funds-target-2019-2026",
   "column": 2,
   "tone": "blue"
  }
 ],
 "marks": [
  {
   "x": "2020-03-16",
   "y": 0.25,
   "dir": "down",
   "label": "Mar 2020: 0–0.25%",
   "tone": "ink",
   "anchor": "start",
   "dx": 6,
   "len": 40
  },
  {
   "x": "2023-07-27",
   "y": 5.5,
   "dir": "down",
   "label": "Jul 2023: 5.25–5.50%",
   "tone": "ink",
   "len": 22
  },
  {
   "x": "2026-09-17",
   "y": 3.75,
   "dir": "up",
   "label": "Sep 2026: raised to 3.75–4.00%",
   "tone": "ink",
   "anchor": "end",
   "dx": 4,
   "len": 36
  }
 ],
 "caption": "Each step is an FOMC decision. Cut to almost zero in March 2020, raised fast in 2022 and 2023, cut from September 2024 to December 2025, then raised in September 2026.",
 "provenance": {
  "sources": "@fed-funds-target-2019-2026",
  "note": "Decision dates from the Fed; levels match in both sources."
 }
}
```

## Why traders watch central banks

- Meetings and statements can move many markets at once.
- Surprises matter more than the news itself.
- Words and tone can move prices as much as numbers.

## What not to do

- Do not trade the exact minute of a big announcement without a plan: spreads widen and moves are wild.
- Do not assume a rate cut always means prices go up.
- Do not build one big bet on a macro story.

## Common mistakes

- Thinking "rates up means crypto down" always holds.
- Ignoring expectations: it is the surprise that moves things.
- Mixing up the interest rate with the amount of money in the system.

## Go deeper

<details><summary>Real interest rates</summary><p>A "real" rate is the interest rate minus inflation. 5% interest with 4% inflation is only about 1% real. What matters to many investors is the real return on safe assets, not the headline number.</p></details>

## Check yourself

<details><summary>1. What does a central bank do?</summary><p>Manages a country's money and sets its main interest rate.</p></details>

<details><summary>2. Why can higher rates hurt risky assets?</summary><p>Safe options pay more, and borrowing costs rise.</p></details>

<details><summary>3. What is quantitative tightening?</summary><p>Reducing the money in the system, for example by letting bonds mature without replacing them.</p></details>

<details><summary>4. Why can an announced rate cut do nothing?</summary><p>If it was already expected, it was already priced in.</p></details>

<details><summary>5. Does "more liquidity" guarantee higher prices?</summary><p>No. It is a tendency, not a guarantee.</p></details>

## Try it (no real money)

Find the date of the next central bank meeting. Write what the market expects, and what a surprise in each direction might do.

**Key idea:** the price and amount of money influence risky assets, but markets react to what changes against expectations.
