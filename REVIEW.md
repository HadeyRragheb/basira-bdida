# Merged review build — 2026-11-30

Status: reviewed release build selected for publication on 2026-12-01. The checks below were completed before release. Asset URLs are versioned so cached modules do not mix with the new build.

## Implemented

- Sequential topic reading with seven anchors: idea, definition, example, pitfall, full lab, six questions, proof.
- All seven original mathematical labs, diagrams, educational transitions and preferences retained. Desktop editor and result panels scroll independently; narrower layouts stack naturally and offer result navigation.
- Bilingual content search with normalized Arabic spelling/diacritics, Hebrew, mathematical symbols and supported LaTeX equivalents. Results open the exact lesson section, question, proof workshop or glossary entry.
- Inline questions save answers, hints and attempts. Existing quiz/exam modes and six proof workshops remain available.
- Existing `basira.bdida.v1` data and backup format retained. Optional inline answers are validated when loading/importing; old backups without them remain accepted.
- Function-only property checks reject relations that are not functions. Existing subset/domain validation remains active.
- New version's incorrect tautology translation, mixed abbreviation and mismatched Hebrew relation adjectives were not imported. Existing vocabulary and KaTeX rendering are retained.
- Phone result navigation truncates long summaries while keeping the full result in its panel. Long mathematical expressions stay isolated and contained. Search excerpts have a readable preview without nested vertical scrollbars.

## Verification

- `npm test`: 34 passed, 0 failed.
- Strict KaTeX rendering: all 233 authored Arabic/Hebrew formula occurrences passed.
- Seven topic lessons: lab present, six questions, seven sections, no KaTeX errors in both languages.
- Responsive checks at 320, 390, 768, 1024 and 1366 px. Failures found during implementation were repaired and the affected cases rerun. Final checks had no page-level horizontal overflow.
- Phone checks also covered home, proofs, quiz, progress, sources, glossary and search.
- Verified language switching retains edited lab inputs, inline answers survive reload, and an answered inline question increases visible progress by one.
- Verified search-to-question, search-to-proof and search-to-glossary navigation; cross-language queries; prioritized bilingual title matching.
- Verified invalid image subsets produce a visible validation message, focus/reading mode switches retain lab inputs, and the set intersection transition correctly identifies an added element.
- Browser console: no errors observed in final checks.

UI checks used browser viewport emulation, not a physical phone. The original finite-precision numeric limits and supported expression syntax remain as documented in the site's Sources page.

## Run

Run `node server.mjs` in this folder and open `http://127.0.0.1:4173/`.
