# Video rules (handoff for any assistant)

Standing rules for Vendara videos (long videos, Shorts/Reels, concept series). Any assistant (Claude, Codex) should read this before making or editing a video. It consolidates the live rules so nobody has to be re-briefed.

**Where the live files are.** The video code and assets are not in this repo. They live in the project's shared files and on the owner's computer:

- `reels/reel-template/REEL-RULES.md` is the full, dated rulebook. If it and this page disagree, `REEL-RULES.md` wins; update this page afterwards.
- `reels/reel-template/HOW-WE-MAKE-VIDEOS.md` and `EXPLAINER-REFERENCE.md` cover the pipeline and the explainer structure (structure only, never its wording).
- `reels/scene-library/` holds the scene types and the build checks.
- `concept-series/COLA-CONCEPTOS.md` is the concept-video queue; `reels/RUN-LOG.md` logs finished runs.
- `reels/tools/youtube/` and `reels/tools/thumbnails/` hold the upload and thumbnail scripts. Tool: HyperFrames.

## What is private (never put it here)

Keep this page free of API keys, tokens, account IDs, the owner's trading history, private desk data and journal photos. Credentials live in each environment's secrets, never in files. The desk's briefings are read-only research input: use public-safe summaries only and never copy private figures into a video or a repo file. This repo is public: do not add transcripts or scripts of unpublished videos.

## Schedule

Monday macro (long), Friday crypto recap (long), concept videos Tuesday and Thursday (evergreen, the main growth bet), a few Shorts per week, plus one optional daily attention Short from the briefings when something qualifies. News videos: no predictions, price targets or hype; two sources per claim; money flows only if a source measures them; no unconfirmed items.

## Scripts

- Written by Opus (`claude-opus-5-5`) always, including scheduled runs. If the running session is not Opus, hand script, fact-check and clarity pass to an Opus subagent and say so in the report.
- Research first: read 3 to 5 sources in English and Spanish on how others explain the concept. Borrow the method, never the wording.
- Spain Spanish, natural headlines (never translated from English). Beginners to intermediate; calm, adult tone, never condescending.
- Concept videos: explain from zero, one idea per screen, define every term before use, say WHY after every step, introduce every object before it acts, at most 3 round numbers, close with a plain summary. Use an example close to the real problem, not a distant everyday metaphor.
- ONE worked example per video, carried start to end with the same numbers and chart. A second example needs a written justification in `fact-check.md`.
- NO invented names in examples (no "Pablo" etc.). Write in second person ("tú"), "una persona", or just numbers. Label figures "TU CUENTA", not a person. Real people or companies cited by a source are fine.
- Clarity before brevity. No ambiguous sentence: every line must be understood on first hearing (who does what, when, why). No vague quantities ("algo más") without a number.
- No obvious filler hedges ("lo que pase: no se sabe").
- Hook stands alone in the first 3 seconds (no bare pronouns). Shorts: punchline plus one big number early; about 50 s is fine.
- Endings: state facts or if-then consequences; do not tell viewers what to do. Exception: concept videos end with a plain invitation to the website. Never end with catchphrases.
- Sequence is not cause: write "un día después de..." unless a source states the cause. When events are connected, say how (cause, transmission, reaction) as far as sources state; otherwise say they are separate.
- Time: UTC only, never converted to Spanish or Brasilia time. Prices age fast: use closes, ranges and dated snapshots, never "hoy cotiza".
- Voice script uses numbers as words; captions use digits. Spoken sources are never voiced: sources and photo credits go on screen and in the description. Every video ends with "Education only; not financial advice." Label examples "hypothetical".

## Fact-check gate (required, before any voiceover or render)

No script approval step: videos are made automatically, and the gate replaces it.

1. Save `fact-check.md` next to the script: one row per claim (voice sentence, on-screen text, diagram arrow, caption, title, description) with exact words, source quote and link, verdict, fix.
2. Verdicts: Accurate, Overstated, Understated, Our inference, Unsupported, Outdated. Fix or cut anything not Accurate. If the video no longer works, stop and report.
3. Watch for wording stronger than the source, arrows to things the source never names, causation from sequence, and one-sided quoting.
4. Prices and figures: two sources with a timestamp. Min/max/level figures must be on the same basis as the plotted line and visibly reached by it (a "Price basis" table, ending "Price basis: PASS").
5. Visual continuity: trace every on-screen number to the script, show running totals stepwise, say resets out loud, review contact sheets before render and frame stills of the final file before upload; end with "Visual continuity: PASS".
6. Clarity pass, name check, one-example check, colour check, and a "Transitions" log for every section change.

## Visuals

- Light background, dark text, green accent; fonts Outfit and JetBrains Mono. No gold or amber. Losses and negative numbers are always RED, gains green, never mixed.
- Prefer real evidence (screenshots of official pages or X posts labelled as chatter, with credit) and real logos of every company named, shown briefly. Real photos (Commons, credited, each once). No AI images inside videos; AI art is allowed for thumbnails only.
- One element at a time, cards sized to their text with padding, at most three cards on screen, no overlaps, thin lines, no dots, hold scenes at least 1.8 s (Short) or 2.5 s (16:9). Content from frame 0.
- Charts: a plain topic title, a grey line saying what is plotted, a source line, labels on the line. At most one shaded band.
- Shorts are made for YouTube Shorts first; make a separate safer layout for Instagram if needed. End screens use large cards held at least 2.5 s after the last word.
- The build runs overflow, overlap and chart-basis checks automatically; do not voice or render while they fail.

## Voice, thumbnails, publishing

- Voiceover is generated with ElevenLabs (calm Spanish educational voice), one call per paragraph, only after the gate passes. Report credits used per run. Never print or commit a key.
- Thumbnails: one AI-generated art image per video with HTML text on top (separate layouts for Short and long); set automatically on upload.
- Descriptions: Spanish, sources as plain-text names and dates, photo credits, a not-advice line, 3 to 6 hashtags, NO links or domains.
- YouTube upload is public automatically only when every gate passes (`fact-check.md` present and passed, visual continuity passed, no unresolved claims); otherwise it is held private and reported at the top of the run report. Uploads are YouTube only, never Instagram or X.

## Keeping this page current

When the owner gives a new video rule, add it to `REEL-RULES.md` first, then summarise it here in the same session. Note whether it applies to future videos only.
