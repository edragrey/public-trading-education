# Daily session and progress map (/learn/)

A calm daily practice layer on top of the course. The course content and structure are unchanged.

## What a session is (about 5 minutes)

1. **One new idea**: the next lesson in course order that isn't ticked as done, introduced or mastered. Shows the summary and the lesson's "Key idea", with links to the full and guided versions.
2. **Up to 4 review questions** from lessons you've already met (introduced on an earlier day, ticked as done, or answered before). Sources:
   - the lesson's *Check yourself* questions: answer in your head, show the answer, then "I knew it" / "Not yet";
   - the quick-check multiple-choice questions from the lesson's step file (auto-graded).
   Questions with money amounts are labelled "Constructed example".
3. **One real-world case** from `content/scenarios.json`.

No streaks, points or leaderboards. The week view shows sessions against a soft goal (default 4, learner can change it, 1 to 7). Missed days reset nothing.

## Spacing and mastery

- Leitner boxes with intervals 1, 2, 4, 8, 16, 32 days (`src/learn-model.js`). Right moves a card up a box; wrong sends it back to box 0 (due tomorrow).
- A lesson is **mastered** after right answers on at least two different days, with the most recent answer right. Opening or ticking a lesson only makes it **in progress**.
- **Weak spots**: lessons whose last answer was wrong or that have more wrong than right answers, plus real cases answered wrong.

## Real-world cases (`content/scenarios.json`)

Each case has `en` and `es` text, a date, linked lesson slugs, an answer index and sources. Rules:

- Every fact in `situation` must come from a listed source. Prefer primary sources (regulators, central banks, courts), then major outlets.
- Anything made up (for example "a trader with 10x leverage") sets `"constructed": true` and explains it in `constructedNote`; the page labels it.
- No predictions or price targets. Facts only.
- The build and `tests/learn.test.mjs` fail if a case is incomplete, cites no source or links an unknown lesson.

## Where progress is stored

Accounts are off until DATABASE_URL, RESEND_API_KEY, EMAIL_FROM and AUTH_SECRET are set (see `docs/accounts.md`). So v1 keeps progress **in the browser** (`localStorage`, key `tb-learn-v1`), and the page says so. Learners can download their progress as JSON and load it on another device.

Path to accounts later: add a `learn` field to the progress payload (`api/_lib/http.js` `cleanProgress`, reuse `cleanState` from `src/learn-model.js`), push it from `learn.js` the way `site.js` pushes lesson ticks, and merge the browser copy into the account on first sign-in.

## Later (not built)

- Personalised scenarios from the private Vendara Desk trading history. That data must never enter this public repo; it would need a private, signed-in source.
- Module-quiz questions as review cards (they aren't tied to single lessons yet).
