---
title: "What a price actually is: buyers, sellers and the order book"
module: how-markets-work
order: 30
summary: The number on your screen is just the last deal between a buyer and a seller. Here's how that deal happens, and why there are really two prices, not one.
date: 2026-11-21
---

Now the smallest piece of any market: a single price.

## A price is a deal

The price you see for a stock or a coin is simply **the last price at which someone bought and someone else sold**. That's all. It isn't a fair value, a forecast or an opinion. It's the most recent deal.

## Two words first

**Bid** is the highest price any buyer is currently offering.

**Ask** (or offer) is the lowest price any seller is currently willing to accept.

The gap between them is the **spread**. It's a small cost you pay every time you trade, and the hidden costs lesson in Survive first looks at it in detail.

## The order book

Every exchange keeps a list of everyone waiting to buy and sell, at what price and how much. That list is the **order book**.

> **Hypothetical example.** A made-up order book for a made-up coin.

| Waiting to buy (bids) | Price | Waiting to sell (asks) |
| --- | --- | --- |
| | $100.20 | 15 coins |
| | $100.10 | 8 coins |
| | $100.05 | 5 coins |
| 6 coins | $100.00 | |
| 10 coins | $99.90 | |
| 20 coins | $99.80 | |

- The best bid is **$100.00**. The best ask is **$100.05**. The spread is **5 cents**.
- If you want to buy **right now**, you pay the ask: **$100.05**.
- If you want to sell **right now**, you get the bid: **$100.00**.

```viz
{
 "type": "bars",
 "animate": false,
 "title": "The hypothetical order book",
 "alt": "Order book as bars. Sellers wait at $100.20 (15 coins), $100.10 (8) and $100.05 (5). Buyers wait at $100.00 (6 coins), $99.90 (10) and $99.80 (20).",
 "rows": [
  {
   "label": "Selling at $100.20",
   "value": 15,
   "text": "15 coins",
   "tone": "muted"
  },
  {
   "label": "Selling at $100.10",
   "value": 8,
   "text": "8 coins",
   "tone": "muted"
  },
  {
   "label": "Selling at $100.05",
   "value": 5,
   "text": "5 coins",
   "tone": "muted"
  },
  {
   "label": "Buying at $100.00",
   "value": 6,
   "text": "6 coins",
   "tone": "blue"
  },
  {
   "label": "Buying at $99.90",
   "value": 10,
   "text": "10 coins",
   "tone": "blue"
  },
  {
   "label": "Buying at $99.80",
   "value": 20,
   "text": "20 coins",
   "tone": "blue"
  }
 ],
 "caption": "Grey: sellers waiting (asks). Blue: buyers waiting (bids). The gap between $100.05 and $100.00 is the spread: 5 cents.",
 "provenance": {
  "constructed": true
 }
}
```

## Two kinds of order

**Market order** says "buy (or sell) now, at the best price available". It fills straight away, and takes from the book.

**Limit order** says "buy (or sell) only at this price or better". It waits in the book until someone takes it, and it may never fill.

## How a price moves, one deal at a time

Using the book above: someone sends a market order to buy **10 coins**.

1. They take the **5 coins** at $100.05.
2. Then **5** of the 8 coins at $100.10.
3. The last deal happened at **$100.10**, so that's the new price on your screen.

Nothing "happened" in the news. A buyer was simply more eager than the sellers waiting, and used up the cheapest coins on offer. That is how every price move works, big or small.

## Why this matters to you

- **Bigger orders move the price more** when the book is thin. That's called **slippage**: the gap between the price you expected and the price you actually got.
- **The chart price isn't always the price you'll get.** You buy at the ask and sell at the bid.
- In quiet markets, or for small coins, the spread can be wide. That's a cost every time.

## Common mistakes

- Thinking the price on screen is the price you'll get.
- Using market orders in thin books and being surprised by slippage.
- Believing every price move has a news story behind it.

## Go deeper

<details><summary>Reading depth</summary><p>Many exchanges show how many units wait at each price level. A thin book (few units near the price) means a modest order can move the price. A thick book absorbs it.</p></details>

## Check yourself

<details><summary>1. The best bid is $50.00 and the best ask is $50.10. You place a market order to buy. Roughly what do you pay?</summary><p>About $50.10, the ask. Possibly a little more if your order is bigger than what's waiting at that price.</p></details>

<details><summary>2. What's the difference between a market order and a limit order?</summary><p>A market order fills now at the best price available. A limit order only fills at your price or better, and may not fill at all.</p></details>

<details><summary>3. Does a price move always mean there was news?</summary><p>No. Every move is just buyers and sellers making deals. Sometimes one side is simply more eager.</p></details>

<details><summary>4. The book shows 5 coins at $100.05 and 8 at $100.10. A market buy for 10 coins fills at which prices?</summary><p>5 at $100.05 and 5 of the 8 at $100.10, so it uses up the cheapest sellers first.</p></details>

<details><summary>5. Why is the spread a cost even if the price doesn't move?</summary><p>You buy at the ask and sell at the bid, so a round trip loses the gap straight away.</p></details>

## Try it (no real money)

Many exchanges and broker apps let you view the order book without logging in or trading. Open one for any coin or stock. Find the best bid, the best ask, and work out the spread.

**Key idea:** A price is just the last deal. Behind it there are always two prices, the bid and the ask, and a queue of people waiting.
