---
title: "Which “liquidity”? Five gauges that can disagree"
module: the-big-markets
order: 172
summary: “Liquidity is drying up” can mean five different measurements. Using Bitcoin from October 2025 to December 2026, see how they pointed in different directions at the same time.
date: 2026-12-07
section: Putting it together
needs: macro-central-banks-rates-and-money, where-the-money-comes-from-and-goes, real-interest-rates
---

When Bitcoin falls, a common explanation is "liquidity is drying up". The trouble is that **liquidity** is used for several different things, and they do not always move together. Before you accept the explanation, ask: **which one?**

## Two words first

In this lesson, **liquidity** means how easy and cheap it is for money to reach risky assets. (In [volume and liquidity](/course/how-markets-work/volume-and-liquidity/) the same word means how easily one market absorbs a trade. That is a different idea.)

A **gauge** is one measurement you can look up, with a date and a source.

## Five gauges

1. **The policy rate.** The interest rate the central bank sets: the price of borrowing money (see [Macro 1](/course/how-markets-really-work/macro-central-banks-rates-and-money/)).
2. **The real 10-year yield.** What a 10-year US government bond pays after expected inflation (see [real interest rates](/course/the-big-markets/real-interest-rates/)). The higher it is, the more a safe asset pays, and the less attractive a risky one that pays nothing.
3. **The central bank's balance sheet.** Everything the Federal Reserve owns. When it buys bonds, it adds money to the banking system; when it lets them run off, it removes money.
4. **The money supply (M2).** Cash plus bank deposits in the US.
5. **Crypto's own flows.** The value of dollar stablecoins in circulation, and the money going in or out of Bitcoin funds (see [money flows](/course/how-markets-really-work/where-the-money-comes-from-and-goes/)).

## A real case: Bitcoin's peak to December 2026

Bitcoin's highest close was on 6 Oct 2025. By the 5 Dec 2026 close it was about 65% lower. Here is what each gauge did over roughly the same time:

| Gauge | Around the peak | December 2026 | Direction for risky assets |
| --- | --- | --- | --- |
| Fed policy rate (target range) | 4.00–4.25% | 3.75–4.00% | Looser: money is cheaper |
| Fed balance sheet | $6.59 trillion (8 Oct 2025) | $6.74 trillion (2 Dec 2026) | Looser: it grew |
| US money supply (M2) | $22.22 trillion (Oct 2025) | $23.53 trillion (Oct 2026), +5.9% | Looser: more money |
| Real 10-year yield (monthly average) | 1.76% (Oct 2025) | 2.77% (Nov 2026) | Tighter: safe bonds pay more |
| Dollar stablecoins | $291.1 billion (6 Nov 2026) | $278.1 billion (6 Dec 2026), −4.4% | Tighter: less dollar money inside crypto |
| US Bitcoin funds | | Nearly $7 billion out in the month to 7 Dec 2026 | Tighter: money leaving |

```viz
{
 "type": "flow",
 "arrows": false,
 "title": "Same months, opposite readings",
 "items": [
  {"label": "Looser", "tone": "gain", "title": "Rates, Fed balance sheet, M2", "text": "Policy rate lower than at the peak. Fed assets and US money supply higher."},
  {"label": "Tighter", "tone": "loss", "title": "Real yields, stablecoins, fund flows", "text": "Real 10-year yield up a full point. Stablecoins −4.4% in a month. Nearly $7 billion out of Bitcoin funds."}
 ],
 "caption": "\"Liquidity is falling\" was true for three of the six readings and false for the other three.",
 "provenance": {"sources": [{"name": "FRED (FEDFUNDS, FII10, M2SL, WALCL)", "url": "https://fred.stlouisfed.org/series/WALCL"}, {"name": "Federal Reserve Board", "url": "https://www.federalreserve.gov/monetarypolicy/openmarket.htm"}, {"name": "DefiLlama", "url": "https://defillama.com/stablecoins"}, {"name": "Reuters, citing LSEG/Lipper, 7 Dec 2026", "url": "https://www.reuters.com/world/china/bitcoin-hovers-lowest-almost-3-years-hurt-by-ai-threat-encryption-2026-12-07/"}], "checked": "2026-12-07", "note": "Each row uses the latest figure published by 7 Dec 2026, so the dates differ slightly."}
}
```

## How to read a split like this

- **Name the gauge.** "Liquidity fell" without a measure cannot be checked. "The real 10-year yield rose from 1.76% to 2.77%" can.
- **Some gauges sit closer to crypto than others.** Stablecoin supply and fund flows measure money inside or next to crypto. M2 measures US bank deposits, most of which never go near crypto.
- **Moving together is not proof of cause.** Funds can see outflows **because** the price is falling, not only the other way round. The numbers above cannot say how much of Bitcoin's fall came from each gauge.
- **Check the dates.** Monthly data arrive weeks late. A December story told with an October number may be out of date.

## Common mistakes

- Treating one chart of "global liquidity" as the whole picture.
- Assuming a lower policy rate means easier money everywhere. Long-term real yields can rise while the policy rate falls.
- Reading a fall in stablecoins as fear only. Supply also changes when issuers redeem coins or when lists of tracked coins change.

## Check yourself

<details><summary>1. Name the five gauges.</summary><p>Policy rate, real 10-year yield, central bank balance sheet, money supply (M2), crypto's own flows (stablecoins and fund flows).</p></details>

<details><summary>2. From the October 2025 peak to December 2026, which gauges pointed looser?</summary><p>The policy rate, the Fed's balance sheet and M2.</p></details>

<details><summary>3. Which pointed tighter?</summary><p>The real 10-year yield, dollar stablecoin supply and Bitcoin fund flows.</p></details>

<details><summary>4. Why can fund outflows not prove what caused a fall?</summary><p>Investors may sell because the price is already falling, so the direction of cause is unclear.</p></details>

## Try it (no real money)

The next time you read "liquidity is drying up", write down which of the five gauges the writer means. If you cannot tell, look up two of them yourself and see if they agree.

**Key idea:** liquidity is several measurements, not one. Name the gauge, check its date, and expect them to disagree sometimes.
