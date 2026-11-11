# Multi-course plan (German + Turkish + Japanese)

Started 2026-11-11 on branch `feature/turkish-japanese`. Nothing from this branch goes to production
until the owner has tried it and says so.

## Sources (local only, gitignored under `Language/`)

| Course | Book | Pages | Audio |
|---|---|---|---|
| Japanese | Irodori: Japanese for Life in Japan, Starter (A1), The Japan Foundation | 515, real text | `Japanes/X_audio_all.zip`, 465 tracks named `X_[LL-NN]_kind.mp3` (kiku = listen, hanasu = speak, kaiwa = dialog, katachi = form) |
| Turkish | Yedi İklim Türkçe A1, Yunus Emre Enstitüsü | 192, scanned images (no text layer) | 33 tracks `NN_sayfa_PPP_title.mp3`, one per listening text |

- `Language/_tools/extract.py` writes `Language/_text/ja/lesson-NN.txt` (furigana dropped, audio ids like `01-01` kept).
- The Turkish book has no text layer and Windows has no Turkish OCR installed, so pages are read as images
  (`pymupdf` renders them). Unit 1 also exists as text in the older partial PDFs.
- Content is written for the app: our own structure, Arabic explanations and examples. The books give the
  syllabus (topics, vocabulary, grammar order) and the listening audio.

## Architecture

1. `src/courses.js` (loaded first): `COURSES = { de, tr, ja }` with name, flag, speech language, audio index,
   lesson count and feature flags (articles, conjugation tables, special keyboard keys, kana).
   `COURSE` = the active one, from `localStorage.tz_course` (default `de`). Switching = save + reload.
2. Data per course in `src/data/<id>/`. index.html writes the active course's script tags at load
   (`document.write`, same-origin, ordered). The build emits one minified `dist/courses/<id>.js` per course.
3. Every course's data defines `LESSONS = [{ n, title, topic, color, words, cats, grammar, reading, bookQuiz }]`
   plus `FINAL_EXAM`, `SUMMARY_CATS`, `SUMMARY_DATA`, `ALL_VERBS_EXTRA` (may be empty).
   German keeps its files as they are; `src/data/de/lessons.js` builds `LESSONS` from `W`…`W12`.
4. Code that hard-codes `[W, W2 … W12]` reads `LESSONS` instead. German-only features (Artikel challenge,
   der/die/das pills, the lesson 1–2 special screens) only run when `COURSE.id === 'de'`.
   Turkish and Japanese lessons use one dynamic lesson screen instead of 12 static ones.
5. Word fields: `de` = the word in the course language (historical name, kept to avoid touching every file),
   `ar` = Arabic, `ex`/`exar` = example. Japanese adds `rd` (kana reading) and `ro` (romaji).
6. Storage: profile keys stay global (`de_userName`, `de_avatar`, `de_theme`, …). Progress keys are per course:
   German keeps `de_lrnW` etc. so existing users lose nothing; Turkish uses `tr_…`, Japanese `ja_…`.
   Cloud sync keeps the German state where it is and adds `courses: { tr, ja }`. Competition XP = all courses.
7. Speech: `spk` defaults to `COURSE.speechLang`. Recorded clips per course (`audio/<id>/…`).
   Turkish words: Piper Turkish voice. Japanese words: device voice for now (no free Piper voice).
   Book listening tracks are re-encoded small (mono) and played in the reading/listening sections.

## Order of work

1. Architecture with German unchanged (verified with the smoke test and the 12-lesson check).
2. Japanese: kana tables + lessons 1–18.
3. Turkish: units 1–8.
4. Audio: book tracks wired in, missing words recorded.
5. Course picker in the welcome screen and profile, wording per course, tests, docs.
