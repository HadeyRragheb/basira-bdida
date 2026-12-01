# Basira · بصيرة · בסירה

**Merged release build — 2026-12-01.** Serve this folder with `node server.mjs`.
Published website: https://hadeyrragheb.github.io/basira-bdida/
Versioned asset URLs keep returning visitors on one consistent build.

The reading view now follows idea → definition → example → pitfall → full interactive lab → six inline questions → proof. Focus mode retains all seven original labs, diagrams, motion, preferences and proof workshops. Header search covers Arabic and Hebrew lessons, questions, proof workshops and glossary terms, and opens the matching section directly. Existing version-1 browser progress is retained; inline answers are optional additions to the same backup format.

Interactive Discrete Mathematics 1 learning website in Arabic and Hebrew.

**Open the website:** https://HadeyRragheb.github.io/basira-bdida/

Switch languages using **עברית / العربية** at the top. Progress is saved locally in each visitor’s browser.

# بصيرة · مختبر بدידה

A buildless, Arabic/Hebrew Discrete Mathematics 1 learning app. All core operations and student progress run locally. The shipped `docs/` includes KaTeX and its fonts, with its MIT license.

## Run

Use Node 20+ and run `node server.mjs`, then open http://127.0.0.1:4173. Run `npm test` for the mathematical tests. No install is needed to serve the shipped site. If updating KaTeX, use `npm ci` and copy the distribution into `docs/vendor/`.

## Features

- Seven topic modules: logic/quantifiers, finite and nested sets/power sets, intervals/families, relations/powers, functions/images/preimages, lambda, induction.
- Structured controls and a deterministic expression parser with explicit limits.
- 42 authored questions, diagnostic and timed modes, concept-level progress.
- Six formal proof workshops with ordering, missing steps, error analysis, notes, and drawing.
- RTL interface; isolated LTR math; searchable Arabic/Hebrew glossary.
- Local storage and JSON export/import. No AI service, telemetry, account, or external database required for app functionality.

## Learning workspace

The desktop labs keep inputs alongside a sticky result panel. Explanations expand separately; narrow screens offer editor/result navigation and a compact result bar. Incomplete input retains a clearly labelled last valid result.

Arabic explanations annotate mathematical vocabulary in Hebrew at the first occurrence in each section. Learning preferences can show every occurrence or disable educational motion; device reduced-motion preferences take priority. Set elements, relation/function arrows and interval endpoints use stable visual identities, while results are calculated immediately. Preferences and existing progress remain in browser-local storage.

## Mathematical scope

Finite sets use structural equality, not JavaScript object identity. Ordered pairs preserve order. Relations use right-to-left composition. Function equality follows the course's extensional convention. Infinite interval examples have separately authored proofs; finite plots are not treated as proofs of infinite claims. Lambda substitution is capture-avoiding and domain-aware for the supported numeric domains. Open proofs are self-reviewed, never represented as automatically graded.

Numeric expressions use JavaScript finite precision. The parser supports a documented subset of notation, not arbitrary LaTeX or general symbolic algebra. Input limits protect power sets and rendering. These limits are described in the app's sources page.

## Content and maintenance

`docs/engine.js` is the pure mathematics engine, `content.js` contains topic lessons/questions/glossary/proofs, `app.js` contains UI and storage, and `style.css` contains responsive styling. Content is newly worded based on reviewed TAU course definitions. The app links to its course notebook and design reference. No source PDFs, recordings, private chat history, or credentials are bundled.

Review log: rec4_defs.pdf, rec5_defs.pdf, and rec6_defs.pdf were re-read in NotebookLM during this build. Prior review covered rec1–6 definitions/examples and selected lecture 6 pages. Not every recording or image was re-read. Original reference site inspected visually. Treat future notebook updates as new material requiring review.


## GitHub export

This copy excludes Sites hosting metadata, Git history, local dependencies, and student progress. All static website files are in `docs/`. The interface can switch between Arabic and Hebrew.


## GitHub Pages

Published from the `main` branch, `/docs` folder. No build step or external API key is required.
