# Lesson visuals

Lessons can carry charts, short animated explainers, real source pages, photos and logos. They are written as
` ```viz ` blocks of JSON inside the lesson markdown and turned into static SVG/HTML at build time by
`lib/visuals.js`. No chart library, no client-side rendering: a lesson page only gains `visuals.css` (about 9 KB)
and, when it has an animation, `visuals.js` (under 1 KB). Images are compressed WebP, lazy-loaded, with their
real width and height so the page does not jump.

## The rules every visual follows

- **Real evidence first.** Real price data, official source pages (regulators, central banks, courts), real
  photos. Our own constructed charts are for ideas that need made-up numbers, and they say so on the figure.
- **Every chart says where its numbers come from**, in a line under it: *Constructed example*, *Arithmetic only*,
  or *Data: source A; source B, checked <date>*. Market data needs **two sources** and a checked date (the build
  fails otherwise). Data lives in `content/data/*.json` with its sources and how they were compared.
- **Every image is credited** with author or publisher, licence and a link (the build fails without them).
  Only public domain or openly licensed images (Wikimedia Commons, US government works). **No AI images.**
- **Colours:** green for gains and the accent, **red for losses and every negative number** (a `−` amount in a
  note or caption turns red on its own), blue for neutral information, ink and grey for the rest. **No gold.**
- **Calm motion.** Animations play **once** when scrolled into view, in steps, with a Replay button. With reduced
  motion, without JavaScript, or when printed, the figure shows its finished state.
- **Readable on phones.** Each SVG is drawn twice, 640 wide and about 360 wide; phones get the narrow drawing, so
  text never shrinks to unreadable. `"compact"` in a block overrides fields for the phone drawing only.
- **Both languages.** Every visual exists in the English lesson and its Spanish twin (a test checks the counts match).
  Prices use each language's format (`$47.50` / `47,50 $`). Times are UTC.
- Alt text describes what the figure shows; numbered step notes repeat the animation in words.

## Block types

| type | use it for | key fields |
| --- | --- | --- |
| `chart` | line, step or candle charts; animated "story" charts | `series` (`kind`: line, step, candles; `data` inline or `"@file"`; `step`, `breaks` for animation), `levels` (horizontal lines), `marks` (label + thin arrow), `steps` (notes, one per animation step), `y`, `x` (`"index"` or dates), `provenance` |
| `candle-build` | a candle forming from the price moves in one period | `path` (prices in order), `steps` (`at`, `label`, `note`), `labels` |
| `pairs` | a red loss bar against the green gain needed to get back | `rows` (`label`, `a`, `b`), `leftTitle`, `rightTitle` |
| `image` | a real photo (`kind: "photo"`) or a screenshot of an official page (`kind: "source"`) | `src`, `width`, `height`, `alt`, `caption`, `credit` (`text`, `licence`, `url`) |
| `logos` | real logos of companies a lesson names | `items` (`name`, `src`, `width`, `height`, `credit`) |

Minimal example:

````md
```viz
{
 "type": "chart", "x": "index", "title": "A stop doing its job", "alt": "…",
 "series": [{"kind": "line", "data": [[0, 55], [1, 53.5]], "step": 1}],
 "levels": [{"y": 47.5, "label": "Stop $47.50", "tone": "loss", "align": "out", "step": 2}],
 "steps": [{"note": "…"}, {"note": "…"}],
 "provenance": {"constructed": true}
}
```
````

Tones: `ink`, `muted`, `blue`, `gain`, `loss`. Images go in `src/visuals/` (served at `/visuals/`), under 250 KB
(aim for 50 to 130 KB): `convert in.jpg -strip -resize 1000x -quality 72 out.webp`.

## Which lesson gets which visual (plan)

| Lesson type | Visual | Source of truth |
| --- | --- | --- |
| Risk ideas (stop loss, position size, liquidation, leverage, drawdowns, expectancy) | animated story chart or `pairs`, step notes | constructed example or pure arithmetic, labelled |
| Chart reading (candles, timeframes, trends, support/resistance, volume, indicators) | a constructed animation to explain, then a **real chart** of the same idea | real data from two sources (OKX + CoinGecko for crypto; official sources for others) |
| Order types and platforms | photos of real exchanges; order screens from **official exchange help/docs pages** quoted with credit where their terms allow, otherwise a **rebuilt order form clearly labelled as an illustration** | Commons, exchange help centres. Never ask Edra for screenshots. |
| Macro (rates, inflation, the dollar) | real step/line charts | central banks and statistics offices, plus FRED |
| Case studies (March 2020, Terra, FTX, GameStop) | **real source pages** (court, SEC, CFTC, company statements) + real price chart of the episode | official pages, public domain |
| Companies and projects named in a lesson | `logos`, shown once, credited | official or Commons files |
| Psychology lessons | few visuals: simple diagrams only where they explain (for example the losing-streak odds) | constructed, labelled |

## Pilot (December 2026)

| Lesson | Visual |
| --- | --- |
| How to read a candlestick | animated candle forming; real Bitcoin daily candles 10 to 30 Nov 2026 (OKX + CoinGecko) |
| Where you trade | real photo: NYSE trading floor (Carol M. Highsmith, public domain) |
| Stop losses | animated story of the lesson's own example ($50 buy, $47.50 stop, −$20 vs −$80) |
| How much to risk on one trade | $2,000 after ten losses at 1/2/5/10% risk, drawn in turn |
| Losing streaks and drawdowns | fall vs gain needed to get back (−10% / +11% … −65% / +186%) |
| Trends, ranges, support and resistance | animated range: support at $48, resistance at $60 |
| Macro 1: central banks | real Fed target range 2019 to Dec 2026 (Federal Reserve Board + FRED) |
| Case study: FTX | real SEC press release 2022-219, screenshot |

## Rolling out to the rest

About 106 core lessons (quizzes and cheat sheets excluded); 14 already have hand-drawn figures and 8 are in the
pilot. A batch of 12 to 20 lessons per PR, in this order:

1. **Survive first** (rest of the module): liquidation, leverage, expectancy, hidden costs, perps and funding.
2. **Taking profits and selling** (Build a system exits, taking profits, trailing stops, protecting a big win; Trader's
   mind "why selling is harder than buying"): animated trailing-stop and partial-exit stories.
3. **How markets work**: order types, timeframes (the same real days on 1h / 1d / 1w), volume, long and short.
4. **Read the market**: real Bitcoin charts with each indicator computed from the two-source data (moving averages,
   RSI, MACD, ATR, Bollinger bands), plus constructed explainers.
5. **Case studies**: real source pages and real price charts for March 2020, Terra/UST and GameStop.
6. **How markets really work** and the macro lessons: real CPI, dollar index and rate charts.
7. **Trader's mind**, **Trading math**, **Start here**: light diagrams only where they help.
