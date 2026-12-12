---
title: "How a trade settles: from order to ownership"
module: the-big-markets
order: 130
placement: how-markets-work
placement_order: 45
summary: What happens after you press buy: matching, clearing, settlement and custody, and why the system between your click and your ownership matters.
date: 2026-12-07
needs: order-types
---

When you press "buy", it feels instant. Behind the screen, several steps turn your click into real ownership. You rarely see them, but they decide what happens when things go wrong.

## The six steps

1. **Order.** You tell a broker or platform what you want.
2. **Matching.** An exchange, a dealer or another counterparty is found to take the other side.
3. **Price.** The trade happens where a buyer's **bid** meets a seller's **ask**. The gap between bid and ask is the **spread**.
4. **Clearing.** The trade is checked. In many markets a **clearinghouse** steps in between buyer and seller, so each deals with it rather than with a stranger. It also collects collateral to cover the risk that someone cannot pay.
5. **Settlement.** Cash and the asset actually change hands. For US stocks this has been one business day after the trade ("T+1") since 28 May 2024. Other markets settle on different timelines.
6. **Custody.** Someone has to hold the asset: a broker, a bank or a custodian.

**Why the steps exist:** buyers and sellers do not know each other. Clearing and settlement make sure both sides keep their promises, and custody keeps the asset safe afterwards.

```viz
{
 "type": "flow",
 "title": "From click to ownership",
 "items": [
  {"label": "1", "title": "Order", "text": "You ask to buy or sell.", "tone": "blue"},
  {"label": "2–3", "title": "Match and price", "text": "A seller is found at the ask.", "tone": "blue"},
  {"label": "4", "title": "Clearing", "text": "The trade is checked and risk is managed.", "tone": "blue"},
  {"label": "5", "title": "Settlement", "text": "Cash and asset change hands.", "tone": "gain"},
  {"label": "6", "title": "Custody", "text": "Someone holds the asset for you.", "tone": "gain"}
 ]
}
```

> **Hypothetical example.** You buy 10 shares on Monday. The broker shows them in your account at once, but the official transfer of cash and shares completes on Tuesday under T+1. If your broker fails in between, the clearing and custody rules decide what happens to your shares.

## Crypto is different

On a crypto exchange, trades inside the exchange are matched and recorded in its own database. When you withdraw to your own wallet, the transfer settles on the blockchain. If you leave coins on an exchange, the exchange holds them for you, which is **third-party custody**: convenient, but you depend on that company. In **self-custody** you hold the private keys yourself and you are responsible for keeping them safe.

## Common mistakes

- Thinking you own the asset the moment the screen updates. The legal and technical steps may still be running.
- Forgetting that custody means trusting someone. This is the lesson of exchange failures (see [Case study: FTX](/course/going-further/case-study-ftx-failure/)).
- Believing a clearinghouse removes all risk. It manages risk, it does not remove it.

## Key takeaway

Between click and ownership there are matching, clearing, settlement and custody. Know who holds your asset.
