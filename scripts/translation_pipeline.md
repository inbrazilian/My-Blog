# Portuguese → Literary French Translation Pipeline

## Objective
Produce a full French literary manuscript from the source Portuguese text while preserving meaning, tone, and continuity.

## Steps
1. Extract manuscript text from PDF into chapter chunks.
2. Normalize punctuation, dialogue marks, and OCR artifacts.
3. Build canonical glossary (names, places, magical terms).
4. Translate in chapter-sized batches with style constraints.
5. Run consistency checks against glossary and timeline.
6. Run literary revision pass for cadence and idiomatic French.
7. Generate final per-book `.md` or `.docx` packages.

## Recommended QA Checklist
- No translated proper names unless explicitly intended.
- Gothic-poetic tone preserved in introspective segments.
- Magic system terms remain canonically stable.
- Verb tense continuity preserved across flashbacks.
- Political titles translated consistently across all books.

## Tooling Notes
- `pypdf` for extraction.
- Optional local LLM/API for chapter-by-chapter translation.
- Maintain versioned glossary file (`glossary_fr.json`).
