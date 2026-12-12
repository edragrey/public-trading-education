---
title: "Money flows: where the money comes from and goes"
module: how-markets-really-work
order: 50
placement: the-big-markets
placement_order: 16
section: Stocks
summary: Prices need money to push them. A plain look at stablecoins, ETF and exchange flows, and why flow data is a clue and not a crystal ball.
date: 2026-11-26
needs: what-an-etf-is
---

Prices change when buyers and sellers agree to trade at different prices. Traders also follow **flows** into and out of funds and platforms for clues about demand, but those flows do not mechanically determine the price.

## Two words first

**Inflow** is money (or coins) entering a market, fund or exchange. **Outflow** is money leaving.

**Net flow** is inflows minus outflows over a period.

## Where money enters crypto

- **From banks and cards:** people buying coins with ordinary money.
- **From stablecoins:** tokens designed to track a currency such as the dollar, which people may use to buy other coins or hold for other reasons.
- **From funds:** exchange-traded funds (ETFs) that hold coins on behalf of investors.
- **From new coins** being created and sold.

## What traders watch

- **Stablecoin supply:** a growing amount of stablecoins is often read as "money waiting on the side". It is an interpretation, not a fact: the money may never be spent on other coins.
- **ETF flows:** some funds publish daily figures for money going in or out. These are measured, which makes them more reliable than most flow claims.
- **Exchange flows:** coins moving **to** exchanges may suggest people preparing to sell; moving **off** exchanges may suggest holding. Again, an interpretation.
- **Sector flows:** money moving between corners of the market, such as from big coins to small ones. Hard to measure well.

> **Hypothetical example.** Stablecoin supply has grown for three months and a fund reports its biggest weekly inflow of the year. Many commentators say "money is coming in". But if the price has already risen 40%, those buyers may be late. Flow data tells you what happened, not what happens next.

```viz
{
 "type": "flow",
 "title": "Measured, or interpreted?",
 "arrows": false,
 "items": [
  {
   "title": "ETF flows",
   "tone": "gain",
   "text": "Funds report money in and out. Measured.",
   "label": "Measured"
  },
  {
   "title": "Stablecoin supply",
   "tone": "blue",
   "text": "The amount is measured. “Money waiting to buy” is a guess.",
   "label": "Measured + guess"
  },
  {
   "title": "Exchange flows",
   "tone": "blue",
   "text": "Coins moving is measured. “Preparing to sell” is a guess.",
   "label": "Measured + guess"
  },
  {
   "title": "“Whales are buying”",
   "tone": "loss",
   "text": "Usually a story built from wallet data.",
   "label": "Mostly guess"
  }
 ]
}
```

## What to be careful about

- **Measured vs guessed.** ETF flows are reported. "Whales are buying" is often a guess from wallet data.
- **Lagging.** Flow data usually arrives after price has moved.
- **Double counting.** The same money moving between wallets is not new money.
- **Stories sell.** "Smart money is accumulating" is a popular headline. Ask what was actually measured.

## Money also leaves

When prices fall, money leaves crypto for banks and stablecoins. Liquidity drying up is part of why bear markets feel quiet and thin.

## Common mistakes

- Treating a flow number as a prediction.
- Believing a source that does not say how it measured.
- Buying after a big inflow headline, when the price has already moved.

## Go deeper

<details><summary>Why flows matter more in small markets</summary><p>A given amount of money has a bigger effect on a small market than a large one. A few million dollars can move a small coin a lot and barely move a large one. That is why "market size" and "who is buying" go together.</p></details>

## Check yourself

<details><summary>1. What is net flow?</summary><p>Inflows minus outflows over a period.</p></details>

<details><summary>2. Which flow figures are usually measured, not guessed?</summary><p>Fund (ETF) flows reported by the funds.</p></details>

<details><summary>3. Does growing stablecoin supply prove buyers are coming?</summary><p>No. It is a reading, not a fact.</p></details>

<details><summary>4. Why can flow data arrive late?</summary><p>It reports what already happened, and price may have moved.</p></details>

<details><summary>5. Why do flows matter more in small markets?</summary><p>The same amount of money is a larger share of the market.</p></details>

## Try it (no real money)

Look up the total stablecoin supply over the last year. Note its direction and write down what you can and cannot conclude.

**Key idea:** flows show where money went, not where price goes next, and measured data beats guesses.
