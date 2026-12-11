# Practice tasks in lessons

A practice task is a small form inside a lesson ("Try it" section). The learner fills it in, it is saved, and (optionally) the task comes back after a few days for a look-back. It turns the lesson's suggestion into something recorded and reviewed.

## Block format

Put a fenced `practice` JSON block in the lesson, in both `content/` and `content-es/`, before the `**Key idea:**` line:

````
```practice
{
 "id": "survive-size-from-stop",
 "title": "Size your next trade from its stop",
 "intro": "One or two plain sentences.",
 "calc": "position-size",
 "fields": [
  { "key": "account", "type": "number", "unit": "$", "label": "My account" },
  { "key": "why", "type": "long", "label": "Why does the stop go there?", "hint": "optional grey line" }
 ],
 "revisit": { "days": 7, "prompt": "A question to answer in your head when the date comes." }
}
```
````

- `id`: unique kebab-case, same in EN and ES. `key`: lower-case, same in EN and ES.
- Field `type`: `number` (optional `unit` `$` or `%`, `min`, `max`, `step`), `text`, `long`. Optional `hint`, `placeholder`.
- `calc` (optional) shows a sum under the form: `position-size` (needs fields `account`, `risk`, `entry`, `stop`) or `risk-amount` (`account`, `pct`). Loss amounts show in red.
- `revisit` (optional): after saving, the task shows "Come back on <date>"; from that date it shows the prompt and an "I have looked back at it" button.
- Rules: beginner-clear wording, no invented names, losses red, no gold, one idea per task, two or three tasks per module (not one per lesson). Never ask the learner to type secrets (the safety task says so).

`tests/practice.test.mjs` fails the build if EN and ES differ in ids, lesson or fields.

## Where answers are saved

Browser key `tb-practice-v1`: `{ [taskId]: { v: {field: value}, at, due?, reviewed? } }`. One saved answer per task; saving again replaces it. It is in `SYNC_KEYS`, so the owner sync (`owner-sync.js`) sends it to the private copy on the Desk (`/desk/api/vendara-progress`, same Blob document, no new tables). Merge rule across devices: the later save of each task wins (`src/practice-model.js`). The Desk's `PROGRESS_KEYS` must include `tb-practice-v1` (vendara-desk `src/lib/vendara-progress.ts`); until it does, answers stay in the browser only.

## Not built yet

- Showing due look-backs on Today and in the daily session.
- A log of many entries per task (journal after every trade); today a task keeps its latest answer.
- Practice kinds that need real data (replays, data checks) and paper positions (Desk practice ledger).
