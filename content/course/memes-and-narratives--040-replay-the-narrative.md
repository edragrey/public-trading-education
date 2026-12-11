---
title: Replay the narrative and review the decision
module: memes-and-narratives
order: 40
summary: Decide with the evidence available at the time, reveal the outcome and grade your process.
date: 2026-12-11
needs: write-a-trade-or-pass-plan
---

## Freeze the tape at noon

This is a **hypothetical replay**. Token A is a fictional memecoin. All prices and quotes are invented. Cover later information until you have written your decision.

| Time (UTC) | Chart price | What you can see |
|---|---:|---|
| 09:00 | $0.42 | One community starts sharing a meme. |
| 10:30 | $0.56 | A large account picks it up. Most mentions link back to the same post. |
| 12:00 | $0.70 | The story is spreading. The quoted exit is deteriorating for the amount under consideration. |

At noon, a simulated buy would cost **$80** with fees. The normal-exit scenario returns **$74** net. The thin-liquidity scenario returns **$66** net. Your exercise rule excludes a trade with a modeled loss greater than **$8** in the thin-liquidity scenario.

```viz
{
  "type": "chart",
  "x": "index",
  "title": "Token A at noon",
  "alt": "The hypothetical price rises from $0.42 at 09:00 to $0.70 at 12:00 UTC.",
  "xTicks": [
    {
      "x": 9,
      "label": "09:00"
    },
    {
      "x": 10.5,
      "label": "10:30"
    },
    {
      "x": 12,
      "label": "12:00"
    }
  ],
  "xLabel": "UTC",
  "y": {
    "unit": "usd",
    "tickDecimals": 2
  },
  "series": [
    {
      "kind": "line",
      "tone": "blue",
      "data": [
        [
          9,
          0.42
        ],
        [
          10.5,
          0.56
        ],
        [
          12,
          0.7
        ]
      ]
    }
  ],
  "provenance": {
    "constructed": true
  }
}
```

## Make a decision

Write down one thing the evidence supports, one uncertainty, the two potential losses, and your decision to **simulate, wait or pass**. If you choose wait, name the new information that would make you reconsider.

<details>
<summary>Reveal the rest of the session</summary>

At 13:00 the chart reaches $0.90. A sale of the full simulated position would have quoted $89 net. At 16:00 the chart shows $0.56 and the same sale quotes $51 net. If those quotes had held, the same $80 entry would show a $9 gain at the first snapshot or a $29 loss at the second. Neither quote was available at noon.

</details>

<details>
<summary>Read the worked review</summary>

At noon there was evidence the meme was spreading. Independent demand was uncertain because many posts shared the same source. The normal modeled loss was **$6**, and the thin-liquidity loss was **$14**. Passing on the proposed trade fits the $8 rule. Waiting could also fit if you specified a fresh observation, such as a net sell quote at the same size that changes the risk estimate. The later $89 quote does not retroactively justify a rule break.

</details>

## Check yourself

<details>
<summary>What should you grade in your review?</summary>

Give yourself one point each for using only noon's evidence, calculating losses after fees, following the written rule, and naming what would change your decision. Score the decision before looking at the simulated profit or loss.

</details>
