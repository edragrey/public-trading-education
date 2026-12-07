# Fact-check: "Bitcoin through five market cycles" (Codex, 7 Dec 2026)

Checked 7 Dec 2026 (UTC) against primary data, re-downloaded or re-read by me, not taken from the document's own links.
Gate rule: two sources per number where possible. "Own calc" = the document's own arithmetic, re-done here.

**Sources used**
- Coin Metrics community data (github.com/coinmetrics/data, btc.csv and eth.csv: PriceUSD, IssTotNtv, BlkCnt; ends 23 May 2026)
- OKX daily candles (BTC-USDT, ETH-USDT, 1Dutc) and CoinGecko market_chart (00:00 UTC) for 2025 to 2026
- Galaxy Research, "All Eyes on BTC's 50-Week Moving Average" (bear table, Aug 2026)
- mempool.space block data (halving blocks 210,000 / 420,000 / 630,000 / 840,000)
- FRED: FEDFUNDS, GS10, FII10, M2SL, WALCL, NASDAQCOM, SP500, VIXCLS, POILBREUSDM, DCOILBRENTEU, PCOPPUSDM, WDTGAL, WRESBAL, SOFR, EFFR, BAMLH0A0HYM2
- Repo data already two-source checked: sp500-daily-2020, vix-daily-2020, fed-funds-target-2019-2026
- DefiLlama stablecoincharts/all (peggedUSD), Farside BTC ETF flows, Reuters 7 Dec 2026, AP 4 Dec 2026, NSA/ONCD/CISA joint statement (2 Dec 2026), BIS end-June 2026 release, IMF WP 2023/163, IMF blog 11 Jan 2022, NY Fed SR 1052, Lyn Alden/Callahan (Sep 2024), BIS Bulletin 69

## Verdict in one line

The price history, halving dates and US macro numbers are right (a few rounding slips). Cut or flag: gold and DXY changes (not re-checked), the correlation table (own calc, not replicated), the ESMA $19B figure (not found), two source labels that point to the wrong publisher, and the NSA wording, which leaves out "not an immediate and widespread threat".

## 1. Bitcoin peaks, lows, drawdowns

| Claim | Source + check | Verdict | Fix |
| --- | --- | --- | --- |
| 2011: 8 Jun $29.03 → 18 Nov $2.11, −92.7%, 163 days, regained 19 Feb 2013 | Coin Metrics recomputed; Galaxy table identical | PASS | |
| 2013 spring: 9 Apr $231 → 6 Jul $66.34, −71.3%, 88 d | CM: $230.68 → $66.34 = −71.2%; Galaxy −71.2% | FIX | −71.2% |
| 2013–15: 4 Dec 2013 $1,135 → 14 Jan 2015 $176, −84.5%, 406 d, regained 23 Feb 2017 | CM + Galaxy | PASS | |
| 2017–18: 16 Dec 2017 $19,641 → 15 Dec 2018 $3,185, −83.8%, 364 d, regained 30 Nov 2020 | CM + Galaxy | PASS | |
| 2019–20: 26 Jun 2019 $12,863 → 12 Mar 2020 $4,959, −61.4%, 260 d, "regained —" | CM | PASS (fix) | Regained 22 Oct 2020 (224 d after the low). Not an all-time-high bear, so Galaxy leaves it out. |
| 2021: 13 Apr $63,446 → 20 Jul $29,767, −53.1%, 98 d, regained 19 Oct | CM + Galaxy | PASS | |
| 2021–22: 8 Nov 2021 $67,542 → 9 Nov 2022 $15,758, −76.7%, 366 d, regained 4 Mar 2024 | CM + Galaxy | PASS | |
| "Days low to recovery" 459/122/771/716/91/481 | CM, own calc | PASS | Galaxy counts from the peak instead (622/210/1,177/1,080/189/847). Say which. |
| Regaining old high took 847–1,177 days from the peak (mature bears) | CM, own calc | PASS | |
| Low → next peak 1,067 / 1,059 / 1,062 days | CM, own calc | PASS | Three points chosen afterwards (the doc says so). |
| 2025–26 peak 6 Oct 2025 close ~$124,824 | CM $124,824; OKX close $124,673 | PASS | |
| Low close 5 Dec 2026 ~$42,835, −65.7%, 425 days | OKX close $43,079; CoinGecko 00:00 6 Dec $43,042; CM figure not re-checkable (public file ends May 2026) | PASS (rounded) | Say "about $43,000, about −65%". Provisional: no one knows it is the low. |
| Intraday high $126,198 (CoinGlass) | OKX high $126,200 | PASS | |
| Intraday low $40,863.90 (CoinGlass), Reuters weekend low $40,952.89 | OKX low $40,787; Reuters article quote matches | PASS | Low varies by venue: about $40,800–41,000. |
| Mar 2024 record close $73,082 (13 Mar); 5 Aug 2024 $54,344 | CM only | PASS (one source) | |
| First CM price $0.086 on 18 Jul 2010; low $0.051 on 25 Jul 2010 | CM file | PASS | |
| New Liberty Standard 5 Oct 2009, $0.000764 | not opened | UNVERIFIED | Not used. |

## 2. Halvings

| Claim | Source + check | Verdict | Fix |
| --- | --- | --- | --- |
| Halvings 28 Nov 2012, 9 Jul 2016, 11 May 2020, 20 Apr 2024 (UTC) | mempool.space block timestamps (15:24, 16:46, 19:23, 00:09 UTC); CM daily issuance per block drops 50→25→12.5→6.25→3.125 on those days | PASS | |
| Peaks came 371, 525, 546, 534 days after | own calc | PASS | Sample of four. |
| BTC closed above its 2021 record in March 2024, before the halving | CM: 4 Mar 2024 $68,092 > $67,542 | PASS | |
| Source label "Grayscale SEC filing" | The link is LM Funding America's 2024 annual report | FIX | Wrong publisher name. |

## 3. Other markets (monthly averages, peak month → low month)

| Claim | Source + check | Verdict | Fix |
| --- | --- | --- | --- |
| Nasdaq column (−3.0, +9.5, +14.7, −1.1, −0.7, +5.3, −30.6, +6.8) | FRED NASDAQCOM monthly avg: every row matches to 0.1 | PASS | |
| S&P column, 2017 onward (−3.6, −8.2, +5.4, −16.1, +9.7) | FRED SP500 monthly avg: matches | PASS | |
| S&P 2011 −4.7, 2013 +6.2, 2013–15 +12.2 | FRED keeps only 10 years | UNVERIFIED | Not used. Nasdaq tells the same story. |
| VIX points (+12.8, 0.0, +4.9, +14.7, +41.9, +0.2, +4.8, +5.6) | FRED VIXCLS | PASS | |
| Copper (−16.4, −4.5, −19.2, −11.1, −11.9, +1.4, −17.3) | FRED PCOPPUSDM | PASS | 2025–26 +22.1 not checked (Nov 2026 not out). |
| Brent (e.g. 2017–18 −12.0%, 2025–26 +47.3%) | FRED/EIA: 2017–18 −9.5%, 2013–15 −55.9%, 2025–26 +48.2% (daily avg) | SOURCE-DEPENDENT | Differences up to 2.5 points vs World Bank. Give direction, not decimals. |
| Gold column | Not re-checked (FRED no longer carries LBMA gold) | UNVERIFIED | Not used. |
| DXY column, and 104.9 vs 98.1 | Yahoo shows 104.66 on 7 Dec, 52-week high 105.31; peak-day value not re-checked | PARTLY | Not used. |
| Correlation table | own calc, not replicated | UNVERIFIED | Not used. Use IMF figures instead. |

## 4. Rates, money, Fed balance sheet

| Claim | Source + check | Verdict |
| --- | --- | --- |
| Fed funds, 10Y nominal, 10Y real columns (all 8 episodes) | FRED FEDFUNDS, GS10, FII10 monthly: all match | PASS |
| M2 changes (+5.0, +1.3, +6.7, +3.6, +8.3, +2.3, +0.3) | FRED M2SL | PASS |
| Fed assets changes (−0.1, +8.3, +12.9, −8.2, +20.2, +5.3, −0.1, +2.4) | FRED WALCL monthly avg | PASS |
| 2013 real yield +1.11 points (taper tantrum) | FII10 −0.65 → +0.46 | PASS |
| Feb→Jun 2020: Fed assets $4.17T → $7.13T, M2 $15.49T → $18.18T | FRED | PASS |
| 12 Mar 2020: S&P 2,480.64, VIX 75.47; VIX 82.69 on 16 Mar; S&P 2,237.40 on 23 Mar, about −34% from Feb record | repo files (FRED + second source) | PASS |
| 2022: Fed +425 bp; real 10Y −1.06% → +1.52%; Nasdaq −30.6% | Fed target file + FRED | PASS |
| S&P low 12 Oct 2022, ETH low 18 Jun 2022, BTC low 9 Nov 2022 (FTX) | CM (ETH, BTC); S&P date widely recorded | PASS |
| Stablecoins Apr→Jul 2021 ~$75B → $112B (+50%); 2021–22 +1.8%; 2025–26 −4.4% | DefiLlama monthly avg: 74.8 → 112.3; 141.8 → 144.3; 299.6 → 286.4 | PASS (one source) |

## 5. December 2026 readings

| Claim | Source + check | Verdict | Fix |
| --- | --- | --- | --- |
| S&P 4 Dec close 7,297.07, −1.5% on the day, >8% above 6 Oct 2025 | AP; FRED 3 Dec 7,405.98 − 108.91 = 7,297.07; vs 6,740.28 = +8.3% | PASS | |
| VIX 21.67 (4 Dec) vs 16.37 (6 Oct 2025) | FRED VIXCLS | PASS | |
| Nov 2026 10Y 4.97% nominal, 2.77% real | FRED | PASS | |
| Fed target 3.75–4.00% | repo Fed file; EFFR 3.89 | PASS | |
| "Hike expected at 9 Dec decision" | Reuters headline "likely Fed rate hike this week" | EXPECTATION | Keep out of lessons (no predictions). |
| Farside −$535.7M on 4 Dec | Farside table | PASS | |
| Reuters: nearly $7B ETF outflows in a month (LSEG/Lipper) | Reuters 7 Dec | PASS | |
| Fed assets $6.59T (8 Oct 2025) → $6.74T (2 Dec 2026) | FRED WALCL | PASS | |
| Treasury cash $794B → $945B | FRED WDTGAL | PASS | |
| Reserves ~$3.00T → $2.91T | FRED WRESBAL | PASS | |
| M2 $22.22T (Oct 2025) → $23.53T (Oct 2026), +5.9% | FRED M2SL | PASS | |
| SOFR − EFFR: 14 bp on 30 Nov, 2 bp on 4 Dec | FRED SOFR 4.03/3.91, EFFR 3.89 | PASS | |
| High-yield spread 3.55 points on 4 Dec | FRED BAMLH0A0HYM2 | PASS | |
| QT ended Dec 2025 | WALCL bottoms 3 Dec 2025, then rises; Fed page not opened | CONSISTENT | Say "the Fed's balance sheet stopped shrinking around December 2025". |
| BIS: cross-border bank credit +11% y/y to $40.7T at end-June 2026 | BIS release 29 Oct 2026 | PASS | |
| Stablecoins $291.1B (6 Nov) → $278.1B (6 Dec), −4.4% | DefiLlama daily | PASS (one source) | |
| ESMA: ~$19B liquidations on 10 Oct 2025 | ESMA PDF not opened; search found nothing | UNVERIFIED | Cut. |
| "Amberdata's venue analysis" | The link is a Kaiko article | FIX | Credit Kaiko, or cut. |
| Joint statement "describes ... the urgency of transitioning" | NSA/ONCD/CISA, 2 Dec 2026: "do not present an immediate and widespread threat", but industry and government must "expeditiously upgrade" | FIX (one-sided) | Quote both halves. |

## 6. Ethereum

| Claim | Check | Verdict |
| --- | --- | --- |
| Early low $0.42 on 21 Oct 2015 | CM | PASS |
| 2016: $20.73 → $6.73, −67.5%, 172 d | CM | PASS |
| 2018: 13 Jan $1,380 → 15 Dec $82.83, −94.0%, 336 d | CM | PASS |
| 2021–22: 8 Nov $4,811 → 18 Jun 2022 $992.79, −79.4%, 222 d | CM | PASS |
| 2025–26: 22 Aug 2025 $4,831 → 5 Dec 2026 ~$1,323, −72.6% | CM peak; OKX close $1,329.84; CoinGecko $1,328.51 | PASS (rounded, −72.5%) |
| Intraday record ~$4,946–4,954 (24 Aug 2025); low $1,245.50 | OKX high $4,957.98, low $1,243 | PASS (range slightly wider) |

## 7. Studies

| Claim | Check | Verdict |
| --- | --- | --- |
| IMF (Che, Copestake, Furceri, Terracciano 2023): one factor explains ~80% of crypto price variation; link with equities rose as institutions entered | IMF WP 2023/163 summary | PASS |
| IMF (Iyer 2022): BTC–S&P daily correlation 0.01 (2017–19) → 0.36 (2020–21) | IMF blog 11 Jan 2022 (Adrian, Iyer, Qureshi) | PASS |
| NY Fed (Benigno, Rosa 2023): BTC does not react systematically to US macro and monetary news, unlike other assets | SR 1052 abstract: "orthogonal to monetary and macroeconomic news" | PASS |
| Callahan / Lyn Alden 2024: same direction as global M2 83% of 12-month windows | Lyn Alden page | PASS |
| Same study: 74% at 6 months, 0.94 → 0.51 correlation | not found on the page summary | UNVERIFIED |
| BIS WP 1219 (stablecoins fall after tightening shocks) | title and link only, paper not opened | UNVERIFIED |
| BIS Bulletin 69 (Cornelli, Doerr, Frost, Gambacorta 2023): large holders sold, small ones bought around Terra and FTX; little spillover to wider markets | BIS PDF + RePEc | PASS |

## What went into lessons

Only rows marked PASS. Nothing marked UNVERIFIED, SOURCE-DEPENDENT or EXPECTATION, and no gold, DXY or correlation-table figures.
