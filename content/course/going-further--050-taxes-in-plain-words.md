---
title: "Taxes in plain words"
module: going-further
order: 50
summary: A general guide to why trading creates tax questions, what records to keep, and a few examples from the US and Spain. Not tax advice.
date: 2026-11-22
needs: keeping-a-trading-journal
---

**This is general education, not tax advice.** Rules differ by country and change often. Check your own country's tax authority or a qualified adviser before you rely on any of this.

## Why trading creates tax questions

In most countries, **profit from selling an investment is taxable**, and sometimes losses can reduce the tax you owe. The details vary:

- **What counts as a taxable event:** usually selling, and in many places also swapping one coin for another, or spending crypto.
- **How long you held it** can change the rate (in some countries short holdings are taxed more than long ones).
- **Which category of income** it falls into (investment gains, ordinary income, business income).
- **Where you must report it**, including assets held abroad.

## Records are the real job

Nobody can work out gains without records. Keep, for every trade:

- date and time
- what you bought or sold
- price in your local currency
- amount and fees
- which platform or wallet

Export your history from each platform regularly. Platforms close, change formats or lose old data. Keep copies yourself. A spreadsheet works, and so does your trading journal.

## Gains, losses and cost basis

Your **cost basis** is what you paid, including fees. Your gain is what you sold for minus the cost basis.

> **Hypothetical example.** You buy 10 coins at $50 ($500 plus $5 fees = $505 cost basis) and sell all at $60 ($600, minus $6 fees = $594). Gain = $594 - $505 = **$89**.

If you bought at different prices at different times, rules about **which coins count as sold first** matter (for example first-in-first-out or others). These differ by country.

```viz
{
 "type": "bars",
 "unit": "$",
 "animate": true,
 "title": "Cost basis, proceeds and gain",
 "alt": "Bars for the hypothetical example: cost basis $505 ($500 plus $5 fees), sale proceeds $594 ($600 minus $6 fees), gain $89.",
 "rows": [
  {
   "label": "Cost basis: $500 + $5 fees",
   "value": 505,
   "tone": "muted"
  },
  {
   "label": "Sale: $600 − $6 fees",
   "value": 594,
   "tone": "blue"
  },
  {
   "label": "Gain: $594 − $505",
   "value": 89,
   "tone": "gain"
  }
 ],
 "caption": "Fees count on both sides. Forget them and you report a gain of $100 instead of $89.",
 "provenance": {
  "math": true,
  "note": "Hypothetical numbers from the example above."
 }
}
```

## A few examples (check current rules)

**United States.** The IRS treats crypto as property, and selling or swapping it can create a capital gain or loss. In general, gains on assets held a year or less are taxed differently from those held longer. For stocks, there is also a **wash sale rule**: if you sell at a loss and buy the same stock again within a short window, you may not be able to claim the loss right away. Brokers send forms of your sales for stocks; for crypto, you may need to track more yourself.

**Spain.** Gains from selling investments, including crypto, are generally reported in the annual income tax return as capital gains, with losses sometimes offset against gains within limits. Crypto held on platforms outside Spain may also trigger **extra reporting obligations** above certain values. Check the Agencia Tributaria's pages or an adviser for the current thresholds, forms and deadlines.

**Elsewhere.** Many countries have their own versions. Search for your tax authority's guidance on "crypto" and "capital gains".

## Practical habits

1. **Keep records from day one.**
2. **Don't spend money you'll owe in tax.** Some traders set aside a share of each gain.
3. **Learn what counts as a taxable event** before you swap or spend.
4. **Use reputable tax software or an adviser** if you trade often.
5. **Never hide income.** The cost of getting it wrong is higher than the tax.

## Common mistakes

- Thinking an unrealised gain isn't tracked, and a withdrawal to a bank is the only event.
- Losing exchange history after a platform shuts down.
- Ignoring small trades. They still count.
- Waiting until deadline week.

## Go deeper

<details><summary>Tax and costs belong in your system</summary><p>Taxes are a cost like fees. When you backtest or journal, think about results after costs and, if you can, after tax. It can change which style suits you, since frequent trading can create more tax events and paperwork.</p></details>

## Check yourself

<details><summary>1. Name three things to record for each trade.</summary><p>For example: date, asset and amount, price, fees, platform.</p></details>

<details><summary>2. Buy at $100 plus $2 fee, sell at $130 minus $2 fee. What's the gain?</summary><p>Cost basis $102, proceeds $128, gain $26.</p></details>

<details><summary>3. Why export your history regularly?</summary><p>Platforms can close or lose old data.</p></details>

<details><summary>4. Is swapping one coin for another always tax-free?</summary><p>No. In many countries it counts as a sale.</p></details>

<details><summary>5. Who should you ask for exact rules?</summary><p>Your country's tax authority or a qualified adviser.</p></details>

## Try it (no real money)

Create a simple spreadsheet with the record columns above and enter your last five trades. Note anything you couldn't fill in, and where you'd find it.

**Key idea:** Taxes depend on your country, and good records make every answer easier. Keep them from day one and check the current rules.
