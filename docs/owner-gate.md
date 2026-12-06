# Owner gate: the whole site is private

Since 6 Dec 2026 Vendara is one private app for its owner: the lessons here and the Desk at `/desk/`
(forwarded to the Desk's Vercel project by the rewrites in `vercel.json`). Nothing is public.

## Switch on

Set both in this Vercel project (Production) and redeploy:

- `AUTH_SECRET`: a long random string. The Desk project needs the **same value**.
- `OWNER_PASSWORD`: the owner's password (long; it is the only key).

Until both are set the site behaves as before (open lessons, optional accounts).

## How it works

- `middleware.js` runs on every request. Signed out, only `/login/`, `/api/auth/owner` and the few files
  that page needs (`lib/owner-gate.js`, `OPEN`) load. Pages redirect to `/login/`; APIs and other methods get 401.
- `/api/auth/owner` checks the password and sets `vendara_owner` (HttpOnly, Secure, SameSite=Lax,
  Domain=vendara.app, 30 days, signed with `AUTH_SECRET`). The footer's "Sign out" clears it.
- Every page is sent with `cache-control: private, no-store` and `x-robots-tag: noindex`; `robots.txt` disallows all.
- The Desk checks the same cookie itself too (defence in depth).

## Privacy rules (unchanged)

Private trading data never goes into this repo or the built pages. The Desk keeps its own database and
storage; this project never gets the Desk's database URL or Blob token.

`tests/owner-gate.test.mjs` is the signed-out check: it fails if any page or API passes without the owner cookie.
Add any new top-level path to its `PRIVATE` list.

## Progress follows the owner across devices

With the gate on, every page loads `src/owner-sync.js`. It syncs four browser keys (`tb-learn-v1`,
`tb-course-completed-v1`, `tb-quiz-v1`, `tb-concept-progress-v1`) with the owner's private copy on the Desk,
`/desk/api/vendara-progress` (a private Blob document there; nothing is stored in this project). It pulls on page
load, pushes a few seconds after a change, and merges when two devices changed (`src/progress-merge.js`:
answers from both are kept, never lost). The export/import buttons on Today still work as a spare backup.
