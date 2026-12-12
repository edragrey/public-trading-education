# Public Trading Education

Keep this education site's code and content separate from the private crypto desk. Since 6 Dec 2026 the whole site is private to its owner behind one sign-in, with the Desk served at `/desk/` (see `docs/owner-gate.md`); still never copy Desk data into this repo. Never put private trades, transcripts, credentials, or individual learners' understanding marks in public content files.

## Course changes

- Read `site.config.json` for the stages, modules, and themed courses. Check the lesson frontmatter in `content/course/` and `content-es/course/` for its place in the syllabus and its prerequisites. Follow the [lesson authoring instructions](README.md#add-a-lesson).
- Teach prerequisites before lessons that depend on them. Keep lesson slugs, URLs, and saved progress stable when changing syllabus placement. Check the generated course pages and lesson links in English and Spanish.
- Give the learner a practical task they can do independently. For worked exercises, let them make a decision or calculation before revealing the answer and include a way to check their work. Keep trading examples educational and clearly label hypothetical data and simulated trades.
- Follow `docs/practice-tasks.md` for exercises: one idea per task, no invented names, show losses in red, and keep English and Spanish in step.
- If changing a published lesson slug is necessary, review `src/lesson-renames.js` and its tests, migrate saved progress, and provide a working old URL before publishing. A syllabus move alone does not require a rename.

## Every video/transcript explanation

Read `docs/transcript-learning.md` and `content/concepts.json` before explaining a new transcript. This is a standing user preference, not an optional summary format.

- Match English/Spanish terms and aliases to canonical concept IDs; do not create duplicate entries for translations or abbreviations.
- Check the actual course lesson before claiming a concept is covered. Related material is not full coverage.
- Do not repeat definitions already explained in earlier reviewed videos and present in the glossary. Give a compact glossary/course reference instead.
- Prioritize genuinely new concepts and concepts explicitly marked `review`. For reinforcement, use a different analogy or example rather than repeating the same wording.
- Concepts marked `understood` need no basic re-explanation unless requested. Still explain genuinely new applications and correct a misleading claim from the video.
- An unmarked concept is unknown, not mastered. Completing a lesson does not establish understanding.
- Obtain personal marks only from an authorized account response or the reader's exported checklist. If unavailable, say so; never pretend to know their saved state.
- Add missing concepts in both glossary languages, add their canonical metadata/aliases, and record the public video reference. Do not copy full transcripts or validate a speaker's price forecast by repeating it.
- Glossary entries are self-contained explanations: define the idea, explain how it works, and give a concrete hypothetical example or important limitation in short visible paragraphs. Apply this to every entry in both languages, not just selected terms.
- Keep origin/video references only in editorial metadata for deduplication. Do not show where a concept came from, a video-origin filter, or a separate "Help me understand" disclosure on the glossary. Keep related course links and personal understanding marks.

The automatic Explain tool uses account marks to omit understood definitions. Chat agents must apply the editorial rules above as well.

## Video work

Read `docs/video-rules.md` before making or editing any video, Short, script or thumbnail. It holds the standing video rules and points to the live rulebook. Never put private trading history, desk data, transcripts of unpublished videos or credentials in this repo.

## Dropdown and chevron spacing

Keep trailing chevrons at least 12px from the inside edge, with at least 8px between the label and icon. Use the shared native select rule in `src/style.css`. Set select backgrounds with `background-color` and use logical padding properties so the shared chevron and its reserved space stay in place. Check both themes and long labels on mobile.

## Verification

`npm ci`, `npm test`, `npm run build`. Preserve existing work from other agents. Public publishing needs user approval. Sign-up activation is separate work and may still be waiting for the owner to finish Brevo key creation.
