---
title: "Why bond prices and yields move in opposite directions"
module: the-big-markets
order: 40
summary: The bond price you pay changes the return you get. Current yield, why price and yield move opposite ways, and what duration says about how much.
date: 2026-12-07
section: Bonds and credit
needs: what-a-bond-is
---

Most of what you read about bonds is about **yields**, not prices. This lesson shows why the two are linked, using one number you can calculate yourself.

## Yield: what you earn for the price you pay

The **current yield** of a bond is its yearly coupon divided by its current price.

A bond pays $50 a year on $1,000 of face value. People can buy and sell it before maturity, so its price changes.

- Price $1,000: $50 ÷ $1,000 = **5.00%**
- Price $900: $50 ÷ $900 = **5.56%**
- Price $1,100: $50 ÷ $1,100 = **4.55%**

The coupon never changed. Only the price did, and so the yield did.

## Why they move in opposite directions

Suppose new bonds are now being issued that pay 6%. Nobody wants to pay $1,000 for your 5% bond when $1,000 buys a 6% bond. To compete, your bond's price must fall until its yield looks attractive too. If new bonds pay only 4%, your 5% bond becomes more attractive and its price rises.

**Why it matters:** when you read "yields rose", it means bond prices fell. Existing bondholders lose on paper.

> **Hypothetical example.** You hold the 5% bond and rates on new bonds jump. Your bond's price falls from $1,000 to $900. If you must sell, you lose $100. If you hold to maturity and the issuer pays, you still receive $1,000 back. The loss is only locked in if you sell.

```viz
{
 "type": "bars",
 "unit": "%",
 "dec": 2,
 "title": "Same $50 coupon, three prices",
 "alt": "Bar chart of current yield for a bond that pays $50 a year. At a price of $1,100 the yield is 4.55%. At $1,000 it is 5.00%. At $900 it is 5.56%.",
 "rows": [
  {"label": "Price $1,100", "value": 4.55, "tone": "blue"},
  {"label": "Price $1,000", "value": 5, "tone": "blue"},
  {"label": "Price $900", "value": 5.56, "tone": "blue"}
 ],
 "caption": "A lower price gives a higher yield, because the same $50 is divided by a smaller number.",
 "provenance": {"math": true, "text": "Arithmetic: coupon ÷ price."}
}
```

## Two refinements

- **Yield to maturity** is a fuller measure. It also counts the gain or loss from buying below or above the face value and the time left. Current yield is the simple version used here.
- **Duration** shows how sensitive a bond's price is to changes in yields. Higher duration, usually a longer time to maturity, means a bigger price move for the same change in yields. A bond that matures next month barely moves. A 30-year bond can move a lot.

## Common mistakes

- Reading "yields up" as good news for bond owners. It means prices are down.
- Assuming long bonds are as steady as short ones. More time means more duration.
- Mixing up coupon, current yield and yield to maturity.

## Key takeaway

The coupon is fixed. The price moves, and the yield is what the price makes it.
