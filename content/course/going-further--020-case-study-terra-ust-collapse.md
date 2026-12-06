---
title: "Case study: the TerraUSD collapse of May 2022"
module: going-further
order: 20
summary: A stablecoin that wasn't backed by dollars lost its peg in days. What an algorithmic stablecoin is, and the warning signs a beginner can learn to see.
date: 2026-11-22
needs: defi-stablecoins-and-nfts
---

Second case study. We stick to widely reported facts and say where a figure comes from.

## What happened

**TerraUSD (UST)** was a stablecoin meant to stay worth $1. It wasn't backed by dollars. Instead it relied on an **algorithm**: a linked token, **LUNA**, was supposed to absorb the price swings (users could swap one for the other).

Starting on **9 May 2022**, UST began to lose its $1 peg. As it slipped, more people rushed to swap UST for LUNA, which created more LUNA, which pushed LUNA's price down, which made the peg harder to defend. Within about a week, reports say almost **$45 billion** in market value disappeared (figure from a public encyclopedia summary of press reports; treat it as approximate). The Terra blockchain was temporarily halted.

Before the collapse, the linked **Anchor Protocol** was reported to pay about **19.45%** yield to people who deposited UST. That's far above ordinary savings rates.

```viz
{
 "type": "flow",
 "title": "The loop that ran in reverse",
 "arrows": true,
 "items": [
  {
   "title": "UST slips below $1",
   "tone": "loss",
   "text": "Holders start to worry.",
   "label": "1"
  },
  {
   "title": "People swap UST for LUNA",
   "tone": "ink",
   "text": "To get out at close to $1.",
   "label": "2"
  },
  {
   "title": "More LUNA is created",
   "tone": "ink",
   "text": "Supply grows fast.",
   "label": "3"
  },
  {
   "title": "LUNA's price falls",
   "tone": "loss",
   "text": "Each swap is worth less.",
   "label": "4"
  },
  {
   "title": "The peg is harder to defend",
   "tone": "loss",
   "text": "More holders rush out. Back to step 1.",
   "label": "5"
  }
 ],
 "caption": "The same swap that was meant to hold UST at $1 fed the fall once confidence broke. There were no assets underneath to stop it."
}
```

## What the design depended on

A stable coin backed by assets can be redeemed for those assets. This one was held up by **confidence and by the price of its sister token**. If confidence broke, there was nothing underneath. That kind of loop can run in reverse very fast, a bank-run style event with no bank.

## Warning signs, in hindsight

These are things a beginner can check **before** buying anything, using the crypto project lesson:

- **A very high yield with no clear source.** Ask: who is paying, and where does the money come from?
- **"Stable" without clear backing.** What can you redeem it for?
- **A design that needs growth to keep working.**
- **Both tokens rely on each other.**
- **Huge concentration:** a lot of the ecosystem depended on one coin.

Not every warning sign means failure, and many projects with these traits survive for a while. But when several are present, size should be zero or tiny.

```viz
{
 "type": "image",
 "kind": "source",
 "src": "/visuals/sec-terra-2023-32.webp",
 "width": 700,
 "height": 605,
 "alt": "Screenshot of the SEC press release 2023-32 of 16 February 2023: SEC Charges Terraform and CEO Do Kwon with Defrauding Investors in Crypto Schemes. The text says Terra USD was called an algorithmic stablecoin that supposedly kept its peg by being interchangeable with LUNA.",
 "caption": "An official record. On 16 February 2023 the US Securities and Exchange Commission charged Terraform Labs and its CEO with fraud. These are the SEC's allegations, as stated in its complaint.",
 "credit": {
  "text": "U.S. Securities and Exchange Commission, press release 2023-32, 16 Feb 2023. Screenshot taken 6 Dec 2026.",
  "licence": "Public domain (work of the US federal government)",
  "url": "https://www.sec.gov/newsroom/press-releases/2023-32"
 }
}
```

## Lessons for a trader

1. **Stablecoin doesn't mean safe.** Look at what backs it, who audits it and what happens if everyone leaves.
2. **High yield is a price for risk.** If it looks too good, find where the risk is hidden.
3. **Stops don't work on a coin that falls straight through.** Position sizing does.
4. **Don't put your whole balance in one thing**, however stable it claims to be.

## What this doesn't say

It doesn't say all stablecoins or all of crypto are the same. It shows what happens when a promise isn't backed by assets.

## Sources

- Public summary of the event: "Terra (blockchain)", Wikipedia, which cites contemporary press reports. Figures are approximate and drawn from secondary reporting.
- For primary documents, search court and regulator filings on the Terraform Labs case (for example the US SEC litigation releases).

## Check yourself

<details><summary>1. What was UST supposed to be worth?</summary><p>$1.</p></details>

<details><summary>2. What backed it?</summary><p>An algorithm tied to a sister token (LUNA), not dollars.</p></details>

<details><summary>3. Why is a very high yield a warning sign?</summary><p>Yield is the price of risk. Someone has to pay it, and it can come from a source that can't last.</p></details>

<details><summary>4. What does it mean when a stablecoin "depegs"?</summary><p>Its price moves away from the value it promises to hold, here $1.</p></details>

<details><summary>5. What protects you better than a stop in a collapse like this?</summary><p>Small position size, and not holding your whole account in one asset.</p></details>

## Try it (no real money)

Pick a stablecoin. Write down what backs it, who holds those assets, how you can redeem it, and what could go wrong. Mark any answer you couldn't verify as "unverified".

**Key idea:** A promise of stability is only as good as what backs it. High yield and unclear backing mean small size or none.
