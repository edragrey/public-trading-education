---
title: "When crypto falls on its own"
module: the-big-markets
order: 174
summary: Some Bitcoin falls happen while stocks rise; others come with a wider sell-off. Real episodes show how to tell the two apart, and what research says about the link.
date: 2026-12-07
section: Putting it together
needs: which-liquidity, what-a-stock-index-is
---

When Bitcoin falls hard, the first question is simple: **did other markets fall too?** The answer points you to very different explanations.

## Two words first

A **crypto-only fall** is one where crypto drops while stocks and the wider economy hold up. The cause is usually inside crypto: an exchange failing, a big project collapsing, a rule change aimed at crypto.

A **whole-market fall** is one where crypto drops together with stocks, often while interest rates rise. The cause is usually the price of money or fear spreading across all markets.

## Three real episodes

To compare like with like, each bar below is the change in the **monthly average price** from the month of Bitcoin's peak to the month of its low. The Nasdaq is a US stock index full of technology companies.

```viz
{
 "type": "bars",
 "unit": "%",
 "dec": 1,
 "signed": true,
 "title": "Bitcoin and the Nasdaq over the same months",
 "alt": "Bars for three episodes, monthly averages. December 2013 to January 2015: Bitcoin −68.4%, Nasdaq +14.7%. April to July 2021: Bitcoin −39.7%, Nasdaq +5.3%. November 2021 to November 2022: Bitcoin −71.0%, Nasdaq −30.6%.",
 "rows": [
  {"label": "Dec 2013 → Jan 2015: Bitcoin", "value": -68.4},
  {"label": "Dec 2013 → Jan 2015: Nasdaq", "value": 14.7, "tone": "gain"},
  {"label": "Apr → Jul 2021: Bitcoin", "value": -39.7},
  {"label": "Apr → Jul 2021: Nasdaq", "value": 5.3, "tone": "gain"},
  {"label": "Nov 2021 → Nov 2022: Bitcoin", "value": -71.0},
  {"label": "Nov 2021 → Nov 2022: Nasdaq", "value": -30.6}
 ],
 "caption": "Two crypto-only falls, then one where both fell. Monthly averages are smoother than the peak-to-low closes in the bear-market lesson, so the falls look smaller here.",
 "provenance": {"sources": [{"name": "Coin Metrics (Bitcoin)", "url": "https://github.com/coinmetrics/data"}, {"name": "OKX (Bitcoin, 2021–22 cross-check)", "url": "https://www.okx.com/api/v5/market/history-candles?instId=BTC-USDT&bar=1Dutc"}, {"name": "FRED, NASDAQCOM (Nasdaq)", "url": "https://fred.stlouisfed.org/series/NASDAQCOM"}], "checked": "2026-12-07", "note": "Bitcoin monthly averages for 2021–22 are the same in Coin Metrics and OKX. The 2013–15 peak and low closes also match Galaxy Research."}
}
```

**2013–15: crypto alone.** Bitcoin fell while US stocks rose and the Federal Reserve's balance sheet grew 12.9%. The fall came during the collapse of Mt. Gox, once the biggest Bitcoin exchange, in early 2014.

**2021: crypto alone.** From April to July, Bitcoin's average fell about 40% while the Nasdaq rose 5% and the Fed's balance sheet grew. The fall came during China's crackdown on Bitcoin mining.

**2021–22: both, but crypto deeper.** The Fed raised rates fast through 2022 and the real 10-year yield went from −1.06% to +1.52% (November averages). Stocks fell, and so did crypto. On top of that, crypto had its own failures: [Terra](/course/going-further/case-study-terra-ust-collapse/) in May and [FTX](/course/going-further/case-study-ftx-failure/) in November.

## The order of the lows in 2022

```viz
{
 "type": "flow",
 "title": "Three markets, three different lows",
 "items": [
  {"label": "18 Jun 2022", "tone": "loss", "title": "Ether's low close", "text": "$992.79, a month after Terra failed."},
  {"label": "12 Oct 2022", "tone": "loss", "title": "S&P 500's low close", "text": "3,577.03, as rate rises continued."},
  {"label": "9 Nov 2022", "tone": "loss", "title": "Bitcoin's low close", "text": "$15,758, during the FTX failure."}
 ],
 "caption": "Bitcoin made its low almost a month after US stocks did, during a crypto-only event.",
 "provenance": {"sources": [{"name": "Coin Metrics", "url": "https://github.com/coinmetrics/data"}, {"name": "FRED, SP500", "url": "https://fred.stlouisfed.org/series/SP500"}], "checked": "2026-12-07"}
}
```

## What research has found

- **The link with stocks grew.** The IMF measured the correlation of daily Bitcoin and S&P 500 moves at 0.01 in 2017–19 and 0.36 in 2020–21: from no link to a clear one.
- **Crypto shares one big common swing.** An IMF working paper (2023) found that one common factor explains about 80% of price changes across cryptocurrencies, that tighter US monetary policy weighs on it, and that its link with stocks grew as institutional investors arrived. This is why most coins fall together, and why owning several coins protects you little (see [diversification and correlation](/course/survive-first/diversification-and-correlation/)).
- **Crypto failures stayed mostly inside crypto.** The BIS looked at Terra and FTX and found little effect on wider financial conditions. It also found that large holders sold while small users were more likely to buy.

## How to use this

When crypto drops sharply, check three things in a few minutes:

1. Did the S&P 500 or the Nasdaq fall over the same days?
2. Did real yields or the dollar rise sharply?
3. Is there crypto news: an exchange, a stablecoin, a hack, a rule aimed at crypto?

If only the third is true, you are probably looking at a crypto-only fall. Those have been some of the deepest, because the problem sits inside the market you hold.

## Common mistakes

- Blaming "the Fed" for every crypto fall without checking whether stocks moved.
- Assuming a crypto-only fall must be small because "the economy is fine". 2013–15 says otherwise.
- Comparing a peak-to-low close for Bitcoin with a monthly average for stocks. Use the same measure for both.

## Check yourself

<details><summary>1. What is a crypto-only fall?</summary><p>Crypto drops while stocks and the wider economy hold up, usually because of a problem inside crypto.</p></details>

<details><summary>2. Give one real crypto-only fall.</summary><p>Dec 2013 to Jan 2015 (Bitcoin −68.4%, Nasdaq +14.7%) or April to July 2021 (Bitcoin about −40%, Nasdaq +5.3%).</p></details>

<details><summary>3. In 2022, which came first: Bitcoin's low or the S&P 500's?</summary><p>The S&P 500's (12 Oct). Bitcoin's came on 9 Nov, during FTX.</p></details>

<details><summary>4. Why does owning several coins protect you little?</summary><p>One common factor explains about 80% of crypto price moves, so most coins fall together.</p></details>

## Try it (no real money)

Pick the last day Bitcoin fell more than 5%. Write down what the S&P 500 and the 10-year yield did that day, and whether there was crypto news. Which kind of fall was it?

**Key idea:** first ask whether other markets fell too. Whole-market falls point to money and rates; crypto-only falls point to problems inside crypto, and they can be the deepest.
