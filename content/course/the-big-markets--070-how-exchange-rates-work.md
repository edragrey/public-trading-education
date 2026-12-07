---
title: "How an exchange rate works"
module: the-big-markets
order: 70
summary: How to read a currency pair like EUR/USD, what "stronger" and "weaker" mean, and the main things that move one currency against another.
date: 2026-12-07
section: Currencies and commodities
needs: what-a-bond-is
---

Every price you see is a price in some currency. The **foreign exchange (FX or forex) market** is where currencies are priced against each other.

## Reading a pair

A currency price is always **one money measured in another**. It is written as a **pair**: the first currency is the one being priced, the second is the one you pay in.

**EUR/USD = 1.10** means 1 euro costs $1.10.

- If EUR/USD rises to 1.20, the euro has become **stronger** against the dollar: one euro now costs more dollars.
- If it falls to 1.00, the euro is **weaker**.

The same move in the other direction is the dollar being weaker or stronger. A currency is never strong or weak on its own, only compared with another.

## What moves exchange rates

Several things matter, and they work together:

- **Interest rates.** Higher expected interest in one country attracts savers and investors who need that currency to invest. Their demand can lift it.
- **Inflation.** If prices in a country rise faster than elsewhere, its money loses buying power, which tends to weigh on it over time.
- **Growth and trade.** A country that sells many goods abroad sees foreign buyers needing its currency.
- **Capital flows.** Money moving to buy a country's stocks, bonds or property needs its currency first.
- **Perceived safety.** In scary times, many investors prefer a few currencies seen as safe.

**How the market works:** FX is mostly **decentralised**. There is no single exchange. Banks, dealers and electronic platforms trade with each other, around the clock on weekdays.

> **Hypothetical example.** EUR/USD is 1.10. A US trader needs to pay a European supplier €10,000. That costs $11,000. If EUR/USD rises to 1.20, the same bill costs $12,000. Nothing changed in the supplier's price. Only the exchange rate did.

```viz
{
 "type": "bars",
 "unit": "$",
 "dec": 0,
 "title": "What a €10,000 bill costs in dollars",
 "alt": "Bar chart: at EUR/USD 1.00 a 10,000 euro bill costs 10,000 dollars, at 1.10 it costs 11,000 dollars and at 1.20 it costs 12,000 dollars.",
 "rows": [
  {"label": "EUR/USD 1.00", "value": 10000, "tone": "blue"},
  {"label": "EUR/USD 1.10", "value": 11000, "tone": "blue"},
  {"label": "EUR/USD 1.20", "value": 12000, "tone": "blue"}
 ],
 "caption": "A stronger euro makes the same euro price cost more dollars.",
 "provenance": {"math": true, "text": "Arithmetic on made-up exchange rates."}
}
```

## Common mistakes

- Mixing up which currency is "up" in a pair. Read the pair left to right: how much of the second for one of the first.
- Explaining a move with one reason. Several forces act at once.
- Forgetting that crypto is also priced in a currency, usually dollars.

## Key takeaway

An exchange rate is a relative price. "Stronger" always needs "against what".
