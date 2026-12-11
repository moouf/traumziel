# Avatar fixed sentences — قائمة جمل الأفتار الثابتة

For Instinct: generate recorded clips from this list. Decision (Mohamed,
2026-12-11): **recorded voice only, NO speechSynthesis for Arabic ever.**
Arabic clips go in `audio/egy1/` (German word clips are `audio/thorsten1/`),
one MP3 per sentence, filename = `tzClipKey(ttsClean(text))` exactly as
listed below. **Rule: if a sentence has no clip file, the buddy shows it
as text silently — never fall back to device voice for Arabic.**

Audited 2026-12-11 against current main + `feature/avatar-speak-v2`:
`src/pages/buddy.js`, `src/pages/avatar-review.js`,
`src/pages/languages.js`, `src/pages/study.js`, and every
`buddySay`/`rvSay`/`avaSpeak` call site in `src/`. The earlier
`tools/avatar_lines.json` (46 lines for Nabra) was checked, not reused
blindly: it stripped streak numbers and included count variants, and it
missed frame fragments (greeting tail, announce frames, study frame).
This list is segment-based: the bubble is split by script, so each row
is one spoken segment. Emoji are stripped by `ttsClean` before hashing —
generate from the **clean spoken text** column.

Counts: **46 Arabic fixed segments, 5 German, 2 Turkish/Japanese.**
Templated/variable sentences are listed separately below — do not
generate clips for the raw templates.

## A. Arabic fixed sentences (46) — generate these in audio/egy1/

| # | raw bubble text | clean spoken text (ttsClean) | tzClipKey | where used |
|---|---|---|---|---|
| 1 | برافو! 👏 | برافو! | `ss1epxktvq` | buddy B_OK / review feedback |
| 2 | أيوه كده! 🔥 | أيوه كده! | `25po3blqxh` | buddy B_OK |
| 3 | جامد جداً! 💪 | جامد جداً! | `2csvu7z7i57` | buddy B_OK |
| 4 | صح! ماشي حلو 🌟 | صح! ماشي حلو | `pup0334hgy` | buddy B_OK |
| 5 | عاش! كمّل كده 🚀 | عاش! كمّل كده | `1q5u9jdv9gf` | buddy B_OK |
| 6 | ممتاز! 😍 | ممتاز! | `k39umd3zc3` | buddy B_OK |
| 7 | الله ينوّر! ✨ | الله ينوّر! | `15bj7jitwig` | buddy B_OK |
| 8 | في الجون! ⚽ | في الجون! | `1h8dtyarjz4` | buddy B_OK |
| 9 | ولا يهمك! 💙 | ولا يهمك! | `nyww9ozkvx` | buddy B_BAD / review feedback; buddyQuizEnd head / rvEnd (clean text duplicates B_BAD entry) |
| 10 | عادي، كلنا بنغلط 🤍 | عادي، كلنا بنغلط | `3in7vqt3mh` | buddy B_BAD |
| 11 | المرة الجاية هتجيبها 💪 | المرة الجاية هتجيبها | `1jjf7xl99y8` | buddy B_BAD |
| 12 | ولا يهمك، الغلط بيعلّم 😉 | ولا يهمك، الغلط بيعلّم | `jr8rayz1ti` | buddy B_BAD |
| 13 | ركّز وهتجيبها 🙌 | ركّز وهتجيبها | `14kugawhdg8` | buddy B_BAD |
| 14 | قرّبت! جرّب تاني 💫 | قرّبت! جرّب تاني | `2fcoruqn023` | buddy B_BAD |
| 15 | 3 صح ورا بعض! مولّع 🔥 | 3 صح ورا بعض! مولّع | `lkwl4tkgqe` | buddy B_STREAK[3] (fixed variant) |
| 16 | 5 ورا بعض! مفيش حاجة توقفك 💥 | 5 ورا بعض! مفيش حاجة توقفك | `loevflipn5` | buddy B_STREAK[5] (fixed variant) |
| 17 | 10 ورا بعض!! أسطورة 🏆 | 10 ورا بعض!! أسطورة | `1oym6ru2d53` | buddy B_STREAK[10] (fixed variant) |
| 18 | برافو عليك! 🎉 | برافو عليك! | `1mx8vtkt4gn` | buddyQuizEnd head (pct follows, see templated) |
| 19 | حلو أوي! 👏 | حلو أوي! | `fm9kb8n3w9` | buddyQuizEnd head / rvEnd |
| 20 | أنا فخور بيك — كمّل كده | أنا فخور بيك — كمّل كده | `bx9tbjifl0` | buddyQuizEnd sub ≥90 |
| 21 | شوية مراجعة وتبقى 100% | شوية مراجعة وتبقى 100% | `22yivcrjlsm` | buddyQuizEnd sub ≥60 |
| 22 | راجع غلطاتك وجرّب تاني، أنا معاك | راجع غلطاتك وجرّب تاني، أنا معاك | `xsv3ngnp19` | buddyQuizEnd sub <60 |
| 23 | خلصت هدف النهارده! 🎯 | خلصت هدف النهارده! | `177ahulaks7` | buddyCountWord daily goal |
| 24 | أنا مبسوط منك أوي! 🥳 | أنا مبسوط منك أوي! | `mue2r60k9z` | buddyCountWord milestone |
| 25 | عامل إيه النهارده؟ | عامل إيه النهارده؟ | `17cjusxj5kz` | rv greeting hi |
| 26 | ازيك؟ عامل إيه؟ | ازيك؟ عامل إيه؟ | `16g9xfk7sln` | rv greeting hi |
| 27 | وحشتني! عامل إيه؟ | وحشتني! عامل إيه؟ | `1apharhdv64` | rv greeting hi |
| 28 | أخبارك إيه؟ | أخبارك إيه؟ | `vde51vky5z` | rv greeting hi |
| 29 | يلا نراجع شوية؟ | يلا نراجع شوية؟ | `1hun2ncthr6` | rv greeting frame (count follows) |
| 30 | بس من اللي ذاكرته 💪 | بس من اللي ذاكرته | `d7fdz2p8dm` | rv greeting frame tail |
| 31 | ولا | ولا | `j0p7j37pkc` | rv art prompt middle: der ولا die ولا das؟ |
| 32 | إزاي تقولها بالألماني؟ | إزاي تقولها بالألماني؟ | `e35lx0h399` | rv ar2de prompt (de) |
| 33 | إزاي تقولها بالتركي؟ | إزاي تقولها بالتركي؟ | `wzjhuhq7e4` | rv ar2de prompt (tr) |
| 34 | إزاي تقولها بالياباني؟ | إزاي تقولها بالياباني؟ | `1lyd8fsj9ns` | rv ar2de prompt (ja) |
| 35 | فاكر معناها إيه؟ | فاكر معناها إيه؟ | `1l27njlsvlx` | rv de2ar prompt |
| 36 | برافو عليك! جاوبت كله صح 🎉 | برافو عليك! جاوبت كله صح | `14u51lvpj0l` | rvEnd all correct |
| 37 | نشوفك المرة الجاية 👋 | نشوفك المرة الجاية | `mchlv9l17g` | rvEnd sub all correct |
| 38 | الكلمات اللي غلطت فيها راحت للمراجعة | الكلمات اللي غلطت فيها راحت للمراجعة | `2ejr212pau4` | rvEnd sub otherwise |
| 39 | عندي ليك خبر حلو | عندي ليك خبر حلو | `1dg6ki2rwtd` | languages announce (name precedes) |
| 40 | أهلاً | أهلاً | `1t2b1mwqbmi` | rv greeting gloss tr/ja (أهلاً) + announce frame أهلاً يا <name> |
| 41 | بقوا موجودين في | بقوا موجودين في | `fnejtwuvb5` | languages announce plural frame |
| 42 | بقى موجود في | بقى موجود في | `mwbwxablyr` | languages announce singular frame |
| 43 | تحب تذاكرهم كمان؟ | تحب تذاكرهم كمان؟ | `1rgcrkao3lz` | languages announce plural |
| 44 | تحب تذاكره كمان؟ | تحب تذاكره كمان؟ | `j5xwrxij8d` | languages announce singular |
| 45 | هيفضل محفوظ زي ما هو. | هيفضل محفوظ زي ما هو. | `1lk5bjkuj9p` | languages announce tail (course name precedes) |
| 46 | قولها ورايا: | قولها ورايا: | `ig7qgdtc4g` | study avatar frame (word follows; currently bubble text only, word spoken via spkWord) |

Notes:
- Rows 15–17 (streak 3/5/10) and 21 (100%) contain numbers, but they are
  constants in code (`B_STREAK`, fixed sub), so they are fixed variants.
- Row 9 covers both `ولا يهمك! 💙` and `ولا يهمك! 💪` — same clean text,
  same key, one clip.
- Rows 29–30, 39–46 are frame fragments around a variable (count, name,
  course, word). Record them as listed; Muse will sequence
  fragment clip → variable part (clip or silence) → fragment clip.
  If a fragment sounds unnatural alone, flag it in the zip README
  instead of changing the text (text change = key change).

## B. German fixed sentences (5)

| # | raw bubble text | clean spoken text (ttsClean) | tzClipKey | where used |
|---|---|---|---|---|
| 1 | Hallo | Hallo | `1mxuqfkdozu` | rv greeting hi1 (de) |
| 2 | der | der | `zo4swqru1v` | rv art prompt |
| 3 | die | die | `1du7r8yvt2a` | rv art prompt |
| 4 | das | das | `185ghf159cm` | rv art prompt |
| 5 | Traumziel | Traumziel | `uszpupm44z` | languages announce brand name |

These are the only fixed German avatar segments. German word
pronunciation already comes from shipped clips (`audio/thorsten1/`,
index-driven via `spkWord`); no per-word clips are needed here.
`Hallo`/`der`/`die`/`das` may already exist in the German index —
check before generating duplicates; if present, reuse and say so.

## C. Turkish / Japanese fixed greetings (2, for completeness)

| # | raw bubble text | clean spoken text (ttsClean) | tzClipKey | where used |
|---|---|---|---|---|
| 1 | Merhaba | Merhaba | `fv1h22z1a9` | tr rv greeting |
| 2 | こんにちは | こんにちは | `28wfslaocxu` | ja rv greeting |

## D. Templated / variable sentences — EXCLUDED, handling per row

| template | variable | where | handling |
|---|---|---|---|
| `Hallo <name>!` / `Merhaba <name>!` / `こんにちは <name>!` | user name | avatar-review greeting | greeting clip (B/C) + name text-only, or whole greeting text-only. Never device-voice the name in Arabic context. |
| `أهلاً يا <name>! 🎉 عندي ليك خبر حلو` | user name | languages announce | `أهلاً` clip (A40) + name silent + `عندي ليك خبر حلو` clip (A39). |
| `يلا نراجع شوية؟ <3–6 أسئلة / سؤالين / سؤال واحد> بس من اللي ذاكرته` | question count 3–6 (`_pdQs`) | avatar-review greeting | A29 clip + count silent (or record 4 count variants: سؤال واحد/سؤالين/3 أسئلة/4 أسئلة/5 أسئلة/6 أسئلة — optional, say if included) + A30 clip. |
| `السؤال <i> من <n>` | question index/total | avatar-review prompt + feedback sub | text-only, never spoken. Currently part of bubble text — Muse will exclude it from the spoken path when wiring clips. |
| `برافو عليك! 🎉 <pct>%` / `حلو أوي! 👏 <pct>%` / `ولا يهمك! 💪 <pct>%` | percentage | buddyQuizEnd head | head clip (A18/A19/A9) + sub clip; percentage text-only. |
| `<wordsAr(n)> صح — عاش` (n = daily goal) | word count | buddyCountWord daily goal | text-only sub, or record common variants (25/50/100 كلمة صح — عاش) as optional extras. Head A23 is the fixed part. |
| `ذاكرت <25/50/100/150…> كلمة النهارده` | milestone count, every 50 after 100 | buddyCountWord milestone | text-only sub, or record 25/50/100 variants as optional extras. Head A24 is the fixed part. |
| `<course list> بقوا موجودين في Traumziel.` / `تقدمك في <course> هيفضل محفوظ زي ما هو.` | course names | languages announce | fragments A41/A42/A45 + course names silent or from course-name clips if generated; `Traumziel` is B5. |
| `قولها ورايا: <word>` | study word | study avatar bubble | A46 frame clip (optional; today frame is bubble text only) + word via existing `spkWord` clip. |
| `der ولا die ولا das؟` | — (mixed fixed) | avatar-review art prompt | sequence B2 + A31 + B3 + A31 + B4 clips. |

Not spoken at all (excluded deliberately): `msgs` in `src/core/ui.js`
(feedback text only, never passed to avaSpeak), button labels
(يلا بينا / مش دلوقتي / قلتها / تاني), and the competition intro sheet
(no rvSay/buddySay call).

## E. Wiring acceptance (for the zip + Muse side)

- Every A-row has `audio/egy1/<tzClipKey>.mp3`; index file lists exactly
  those keys (plus any optional variants, listed separately in README).
- Filenames equal hash keys exactly; zero 404 on every key on preview.
- No speechSynthesis Arabic fallback anywhere in the avatar path:
  missing clip = silent text.
- German segments keep existing clip lookup; missing German clip may
  fall back per current course behaviour (decision was Arabic-specific).
