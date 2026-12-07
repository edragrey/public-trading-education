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

## Path extras (6 Dec 2026)

Content in `content/learn-extras.json` (every text in English and Spanish; `tests/learn-path.test.mjs` checks it):

- **Module checkpoint.** The questions of each module quiz page (`<module>--990-module-quiz.md`) become cards `q:<module>#<n>`. Once every lesson with questions in a module is met, they join the review pool, at most one checkpoint question a day. The map offers "Take the checkpoint" for the whole set. A module shows "Checkpoint passed" when every question has been answered right at least once. No score is kept; checkpoint answers never count toward a lesson.
- **Needs a refresh.** A mastered lesson with a card more than 3 days overdue shows lighter (dashed) on the map. It stays mastered; one right answer clears it.
- **Check what I know.** On the map, for any module with lessons not met yet: one question per such lesson (quick-check first), up to 10. A right answer marks the lesson as met (`intro`), so it comes back as reviews instead of as a new idea. Wrong answers change nothing except bringing that card back tomorrow.
- **You'll be able to.** One plain line per module (`canDo`) under its name on the map.
- **No backlog.** Reviews stay capped at 4 a session however many are due. Last answer wrong first, then the longest overdue. The page never shows how many are waiting.
- **Focus.** Optional (`focus`, e.g. "Selling in profit"). New ideas take the focus lessons first, in the focus's order, then the course order as before. Saved as `state.focus`.
- **Try it.** One optional practical task per module (`tryIt`), offered at the end of a daily session once all the module's lessons are met. "Done" logs `[day, "t:<module>", 1]`; "Not now" logs `0` and brings it back after 7 days. The map shows "Tried it".

Everything except `focus` is stored in `intro`, `cards` and `log`, so the cross-device merge keeps it without changes. `focus` is a short string; a merge should keep this browser's value.

## Where progress is stored

Accounts are off until DATABASE_URL, RESEND_API_KEY, EMAIL_FROM and AUTH_SECRET are set (see `docs/accounts.md`). So v1 keeps progress **in the browser** (`localStorage`, key `tb-learn-v1`), and the page says so. Learners can download their progress as JSON and load it on another device.

Path to accounts later: add a `learn` field to the progress payload (`api/_lib/http.js` `cleanProgress`, reuse `cleanState` from `src/learn-model.js`), push it from `learn.js` the way `site.js` pushes lesson ticks, and merge the browser copy into the account on first sign-in.

## Later (not built)

- Personalised scenarios from the private Vendara Desk trading history. That data must never enter this public repo; it would need a private, signed-in source.
- Module-quiz questions as review cards (they aren't tied to single lessons yet).
