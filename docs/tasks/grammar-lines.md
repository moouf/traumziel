# Grammar explanation lines — نصوص شرح صفحات القواعد

For Instinct: generate recorded Kore clips for the spec v3 "اشرحلي"
grammar-page button. Decision (Mohamed, 2026-12-11): **recorded voice
only, never speechSynthesis.** Clips go in `audio/egy1/`, one MP3 per
segment below, filename = `tzClipKey(ttsClean(text))` exactly as
listed. **Rule: if a page/segment has no clip file, the "اشرحلي"
button stays hidden for it — never fall back to device voice.**

Audited 2026-12-11 against main: German `GR_DATA`…`GR_DATA12`
(`src/data/de/lesson-01.js`…`lesson-12.js`), Turkish units 1–8
(`src/data/tr/unit-*.js`), Japanese lessons incl. kana
(`src/data/ja/*.js`), rendered by `lessonGrammarOpen` /
`grOpen` as topic → sections, each section with optional `content`,
`rules` (example rows), `table`, and `note`.

## How the explanation is split (proposal — needs Instinct/Mohamed OK)

There is no single explanation field per page: a page (topic) has
several sections. The Arabic explanation text is each section's
`content` and `note`; `rules` example rows and `table` cells are
visual/target-language material and are **not** in the clip list
(counted and flagged per section instead). One clip per whole page
would concatenate up to 644 chars of mixed Arabic + target language,
so the proposal is **one clip per content/note segment, played in
page order** by the اشرحلي button. Every segment is listed below
with raw text exactly as rendered, clean spoken text, and hash key.
Do not rewrite any text — a text change changes the hash key; flag
problems in the zip README instead.

⚠️ Almost every segment mixes target-language words (German/Turkish
Latin, Japanese kana/kanji) into the Arabic explanation — flagged per
segment. Kore reading those fragments is the main quality risk;
Mohamed's ear decides before publish.

## Counts

| course | lessons/units | grammar topics (pages) | explanation segments = clips | tables (visual) | example rows (visual) |
|---|---|---|---|---|---|
| German — الألماني | 12 | 40 | 74 | 54 | 154 |
| Turkish — التركي | 8 | 24 | 34 | 10 | 13 |
| Japanese — الياباني | 19 | 42 | 77 | 9 | 71 |
| **Total** | | **106** | **185** | | |

All 185 segment texts are unique (no duplicates across
courses). New keys are **added** to the existing `audio/egy1/index.json`
(v stays `"egy1"`, zero keys removed); the 46 avatar clips already
there stay untouched.

## German — الألماني

### Lesson 1 · topic 1: W-Fragen — أسئلة الاستفسار

- Sections: 4 · tables: 2 · example rows: 10 · explanation chars (content+note): 191

#### de-L1-T1-S1-content — section "القاعدة الأساسية / ترتيب الجملة في الألماني"

Raw text exactly as on the page:

```text
في السؤال: أداة السؤال + الفعل + الضمير
في الإجابة: الضمير + الفعل + باقي الجملة
```

Clean spoken text (ttsClean) — generate from this:

```text
في السؤال: أداة السؤال + الفعل + الضمير
في الإجابة: الضمير + الفعل + باقي الجملة
```

- tzClipKey: `2u2abn6n9b` → `audio/egy1/2u2abn6n9b.mp3`
- Length: 80 chars raw / 80 clean
- Flags: multi-line/list; section also has 6 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

#### de-L1-T1-S3-note — section "حروف الجر / in vs. aus"

Raw text exactly as on the page:

```text
مع الأماكن التي تسكن فيها ← in
مع بلد أو مدينة أصلك ← aus
```

Clean spoken text (ttsClean) — generate from this:

```text
مع الأماكن التي تسكن فيها ← in
مع بلد أو مدينة أصلك ← aus
```

- tzClipKey: `11vlvitvv4h` → `audio/egy1/11vlvitvv4h.mp3`
- Length: 57 chars raw / 57 clean
- Flags: Latin/target-language words mixed in; multi-line/list; section also has 4 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

#### de-L1-T1-S4-note — section "تصريف الأفعال / الأفعال مع ich و du"

Raw text exactly as on the page:

```text
مع du ← الفعل ينتهي بـ st
مع ich ← نحذف n من آخر الفعل
```

Clean spoken text (ttsClean) — generate from this:

```text
مع du ← الفعل ينتهي بـ st
مع ich ← نحذف n من آخر الفعل
```

- tzClipKey: `2adpnr07suu` → `audio/egy1/2adpnr07suu.mp3`
- Length: 54 chars raw / 54 clean
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

### Lesson 2 · topic 1: Verben — تصريف الأفعال

- Sections: 5 · tables: 4 · example rows: 6 · explanation chars (content+note): 237

#### de-L2-T1-S1-content — section "القاعدة الأساسية / الفعل يتغير مع كل ضمير"

Raw text exactly as on the page:

```text
في الألماني الفعل يغيّر نهايته حسب الضمير.
محتاج تحفظ النهاية مع كل ضمير.
```

Clean spoken text (ttsClean) — generate from this:

```text
في الألماني الفعل يغيّر نهايته حسب الضمير.
محتاج تحفظ النهاية مع كل ضمير.
```

- tzClipKey: `mye0i8vgd0` → `audio/egy1/mye0i8vgd0.mp3`
- Length: 73 chars raw / 73 clean
- Flags: multi-line/list; section also has 6 example rows (not in clip)

#### de-L2-T1-S3-note — section "lesen — يقرأ / أفعال بتغيير صوتي e→ie"

Raw text exactly as on the page:

```text
مع du و er: e تصبح ie
du liest ✔ — du lesst ✗
```

Clean spoken text (ttsClean) — generate from this:

```text
مع du و er: e تصبح ie
du liest — du lesst ✗
```

- tzClipKey: `vmoiawi1v2` → `audio/egy1/vmoiawi1v2.mp3`
- Length: 45 chars raw / 43 clean
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

#### de-L2-T1-S4-note — section "sprechen — يتحدث / أفعال بتغيير صوتي e→i"

Raw text exactly as on the page:

```text
مع du و er: e تصبح i
du sprichst ✔ — du sprechst ✗
```

Clean spoken text (ttsClean) — generate from this:

```text
مع du و er: e تصبح i
du sprichst — du sprechst ✗
```

- tzClipKey: `29ebtjte2sp` → `audio/egy1/29ebtjte2sp.mp3`
- Length: 50 chars raw / 48 clean
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

#### de-L2-T1-S5-note — section "arbeiten — يعمل / أفعال تنتهي بـ t أو d"

Raw text exactly as on the page:

```text
لأن الفعل ينتهي بـ t — يُضاف e للنطق السهل
du arbeitest / er arbeitet
```

Clean spoken text (ttsClean) — generate from this:

```text
لأن الفعل ينتهي بـ t — يُضاف e للنطق السهل
du arbeitest, er arbeitet
```

- tzClipKey: `ndmfj8elzm` → `audio/egy1/ndmfj8elzm.mp3`
- Length: 69 chars raw / 68 clean
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip)

### Lesson 2 · topic 2: Ja-/Nein-Frage — سؤال نعم أو لا

- Sections: 3 · tables: 1 · example rows: 7 · explanation chars (content+note): 93

#### de-L2-T2-S1-content — section "القاعدة / الفعل يأتي أولًا في السؤال"

Raw text exactly as on the page:

```text
في سؤال نعم/لا:
الفعل + الفاعل + باقي الجملة

في الجملة العادية:
الفاعل + الفعل + باقي الجملة
```

Clean spoken text (ttsClean) — generate from this:

```text
في سؤال نعم, لا:
الفعل + الفاعل + باقي الجملة في الجملة العادية:
الفاعل + الفعل + باقي الجملة
```

- tzClipKey: `274e6ci0ty0` → `audio/egy1/274e6ci0ty0.mp3`
- Length: 93 chars raw / 93 clean
- Flags: multi-line/list; section also has 4 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

### Lesson 2 · topic 3: bestimmter Artikel — der/die/das

- Sections: 3 · tables: 1 · example rows: 4 · explanation chars (content+note): 160

#### de-L2-T3-S1-content — section "القاعدة / كل اسم في الألماني له جنس"

Raw text exactly as on the page:

```text
الألماني عنده 3 أجناس للأسماء:
مذكر → der
مؤنث → die
محايد → das
والجمع دائمًا → die
```

Clean spoken text (ttsClean) — generate from this:

```text
الألماني عنده 3 أجناس للأسماء:
مذكر, der
مؤنث, die
محايد, das
والجمع دائمًا, die
```

- tzClipKey: `2g2991n5eou` → `audio/egy1/2g2991n5eou.mp3`
- Length: 84 chars raw / 80 clean
- Flags: Latin/target-language words mixed in; contains digits; multi-line/list; section also has 4 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

#### de-L2-T3-S3-content — section "نصيحة مهمة / احفظ الكلمة مع الـ Artikel"

Raw text exactly as on the page:

```text
لا تحفظ: Buch فقط ❌
احفظ: das Buch ✔

لا تحفظ: Stift فقط ❌
احفظ: der Stift ✔
```

Clean spoken text (ttsClean) — generate from this:

```text
لا تحفظ: Buch فقط احفظ: das Buch لا تحفظ: Stift فقط احفظ: der Stift
```

- tzClipKey: `ur2l51a54z` → `audio/egy1/ur2l51a54z.mp3`
- Length: 76 chars raw / 67 clean
- Flags: Latin/target-language words mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

### Lesson 2 · topic 4: Zahlen ab 20 — الأرقام من 20

- Sections: 2 · tables: 1 · example rows: 6 · explanation chars (content+note): 122

#### de-L2-T4-S1-content — section "القاعدة / الوحدات تأتي قبل العشرات"

Raw text exactly as on the page:

```text
في الألماني الأرقام المركبة معكوسة!
الوحدات أولًا + und + العشرات

مثال: 45
fünf (5) + und + vierzig (40)
= fünfundvierzig
```

Clean spoken text (ttsClean) — generate from this:

```text
في الألماني الأرقام المركبة معكوسة!
الوحدات أولًا + und + العشرات مثال: 45
fünf 5 + und + vierzig 40
= fünfundvierzig
```

- tzClipKey: `21nkpdbdpqr` → `audio/egy1/21nkpdbdpqr.mp3`
- Length: 122 chars raw / 117 clean
- Flags: Latin/target-language words mixed in; contains digits; multi-line/list; section also has 6 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

### Lesson 2 · topic 5: sein & haben — يكون / يملك

- Sections: 5 · tables: 2 · example rows: 8 · explanation chars (content+note): 65

#### de-L2-T5-S5-content — section "تنبيه مهم / sein و haben أفعال شاذة"

Raw text exactly as on the page:

```text
لا يتبعان القواعد العادية للأفعال.
لازم تحفظهم كما هم عن ظهر قلب!
```

Clean spoken text (ttsClean) — generate from this:

```text
لا يتبعان القواعد العادية للأفعال.
لازم تحفظهم كما هم عن ظهر قلب!
```

- tzClipKey: `jsw7vxmgyz` → `audio/egy1/jsw7vxmgyz.mp3`
- Length: 65 chars raw / 65 clean
- Flags: multi-line/list

### Lesson 3 · topic 1: Artikel — bestimmt / unbestimmt / Negation

- Sections: 2 · tables: 1 · example rows: 4 · explanation chars (content+note): 130

#### de-L3-T1-S1-content — section "القاعدة / ثلاثة أنواع من الـ Artikel"

Raw text exactly as on the page:

```text
في الألماني عندنا ٣ أنواع:
① bestimmt (معروف): der / die / das
② unbestimmt (مجهول): ein / eine / –
③ Negation (نفي): kein / keine
```

Clean spoken text (ttsClean) — generate from this:

```text
في الألماني عندنا ٣ أنواع:
① bestimmt معروف: der, die, das
② unbestimmt مجهول: ein, eine, –
③ Negation نفي: kein, keine
```

- tzClipKey: `pvmqisy5b8` → `audio/egy1/pvmqisy5b8.mp3`
- Length: 130 chars raw / 119 clean
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip)

### Lesson 3 · topic 2: Imperativ mit Sie — الأمر الرسمي

- Sections: 2 · tables: 1 · example rows: 3 · explanation chars (content+note): 52

#### de-L3-T2-S1-content — section "القاعدة / تعليمات بطريقة رسمية"

Raw text exactly as on the page:

```text
الفعل أولاً + Sie

الفعل في الأمر يبقى في Position 1
```

Clean spoken text (ttsClean) — generate from this:

```text
الفعل أولاً + Sie الفعل في الأمر يبقى في Position 1
```

- tzClipKey: `lpylklfrxw` → `audio/egy1/lpylklfrxw.mp3`
- Length: 52 chars raw / 51 clean
- Flags: Latin/target-language words mixed in; contains digits; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

### Lesson 3 · topic 3: Adjektiv mit sein — الصفة مع يكون

- Sections: 2 · tables: 1 · example rows: 4 · explanation chars (content+note): 46

#### de-L3-T3-S1-content — section "القاعدة / وصف الأماكن والأشياء"

Raw text exactly as on the page:

```text
الاسم + ist/sind + الصفة

الصفة هنا ما بتتغيرش
```

Clean spoken text (ttsClean) — generate from this:

```text
الاسم + ist, sind + الصفة الصفة هنا ما بتتغيرش
```

- tzClipKey: `1lpbuakqiq2` → `audio/egy1/1lpbuakqiq2.mp3`
- Length: 46 chars raw / 46 clean
- Flags: Latin/target-language words mixed in; multi-line/list; section also has 4 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

### Lesson 4 · topic 1: Nominativ & Akkusativ — الحالة الفاعلية والمفعولية

- Sections: 2 · tables: 2 · example rows: 0 · explanation chars (content+note): 183

#### de-L4-T1-S1-content — section "القاعدة / الـ Artikel بيتغير في الـ Akkusativ"

Raw text exactly as on the page:

```text
في الألماني عندنا حالتين:
① Nominativ (فاعل): der/die/das/die
② Akkusativ (مفعول به): den/die/das/die

بس المذكر بيتغير: der → den
```

Clean spoken text (ttsClean) — generate from this:

```text
في الألماني عندنا حالتين:
① Nominativ فاعل: der, die, das, die
② Akkusativ مفعول به: den, die, das, die بس المذكر بيتغير: der, den
```

- tzClipKey: `1eyhemqr5h2` → `audio/egy1/1eyhemqr5h2.mp3`
- Length: 130 chars raw / 130 clean
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

#### de-L4-T1-S2-note — section "ein / kein في Akkusativ / التغيير في المذكر فقط"

Raw text exactly as on the page:

```text
بس المذكر بيتغير:
ein → einen
kein → keinen
der → den
```

Clean spoken text (ttsClean) — generate from this:

```text
بس المذكر بيتغير:
ein, einen
kein, keinen
der, den
```

- tzClipKey: `1bmcxg7cfz8` → `audio/egy1/1bmcxg7cfz8.mp3`
- Length: 53 chars raw / 50 clean
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

### Lesson 4 · topic 2: mögen & möchten — بيحب / يريد

- Sections: 3 · tables: 2 · example rows: 4 · explanation chars (content+note): 98

#### de-L4-T2-S1-note — section "mögen — يحب / تصريف mögen (الرغبة الدائمة)"

Raw text exactly as on the page:

```text
Ich esse gern Schokolade = Ich mag Schokolade.
معناهم واحد!
```

Clean spoken text (ttsClean) — generate from this:

```text
Ich esse gern Schokolade = Ich mag Schokolade.
معناهم واحد!
```

- tzClipKey: `1iglp7jg42n` → `audio/egy1/1iglp7jg42n.mp3`
- Length: 59 chars raw / 59 clean
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

#### de-L4-T2-S2-note — section "möchten — يريد / تصريف möchten (طلب شيء الآن)"

Raw text exactly as on the page:

```text
möchten = طلب مؤدب الآن
mögen = حب دائم
```

Clean spoken text (ttsClean) — generate from this:

```text
möchten = طلب مؤدب الآن
mögen = حب دائم
```

- tzClipKey: `qm6t4jn42g` → `audio/egy1/qm6t4jn42g.mp3`
- Length: 39 chars raw / 39 clean
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

### Lesson 4 · topic 3: Verben mit Akkusativ — أفعال المفعول به

- Sections: 2 · tables: 1 · example rows: 9 · explanation chars (content+note): 86

#### de-L4-T3-S1-content — section "القاعدة / أفعال بتحتاج Akkusativ"

Raw text exactly as on the page:

```text
بعض الأفعال بتحتاج مفعول به مباشر (Akkusativ).
المفعول به بيجاوب على سؤال: wen? / was?
```

Clean spoken text (ttsClean) — generate from this:

```text
بعض الأفعال بتحتاج مفعول به مباشر Akkusativ.
المفعول به بيجاوب على سؤال: wen?, was?
```

- tzClipKey: `au3i0bgvyq` → `audio/egy1/au3i0bgvyq.mp3`
- Length: 86 chars raw / 83 clean
- Flags: Latin/target-language words mixed in; multi-line/list; section also has 9 example rows (not in clip)

### Lesson 4 · topic 4: Positionen im Satz — ترتيب الجملة

- Sections: 2 · tables: 1 · example rows: 5 · explanation chars (content+note): 163

#### de-L4-T4-S1-content — section "القاعدة / الفعل دايماً في الموضع الثاني"

Raw text exactly as on the page:

```text
في الجملة الألمانية:
الفعل دايماً في الموضع 2
الفاعل بييجي قبله أو بعده
```

Clean spoken text (ttsClean) — generate from this:

```text
في الجملة الألمانية:
الفعل دايماً في الموضع 2
الفاعل بييجي قبله أو بعده
```

- tzClipKey: `1u4a89gvti2` → `audio/egy1/1u4a89gvti2.mp3`
- Length: 71 chars raw / 71 clean
- Flags: contains digits; multi-line/list; section also has a table (visual, not in clip)

#### de-L4-T4-S1-note — section "القاعدة / الفعل دايماً في الموضع الثاني"

Raw text exactly as on the page:

```text
لاحظ: لو بدأنا بـ Morgens
الفعل (isst) لازم يبقى في الموضع 2
والفاعل (Lina) بييجي بعد الفعل!
```

Clean spoken text (ttsClean) — generate from this:

```text
لاحظ: لو بدأنا بـ Morgens
الفعل isst لازم يبقى في الموضع 2
والفاعل Lina بييجي بعد الفعل!
```

- tzClipKey: `1g842rabuqr` → `audio/egy1/1g842rabuqr.mp3`
- Length: 92 chars raw / 88 clean
- Flags: Latin/target-language words mixed in; contains digits; multi-line/list; section also has a table (visual, not in clip)

### Lesson 5 · topic 1: Uhrzeit — الوقت والساعة

- Sections: 3 · tables: 1 · example rows: 7 · explanation chars (content+note): 105

#### de-L5-T1-S1-content — section "القاعدة / طريقتين لقول الوقت"

Raw text exactly as on the page:

```text
في الألماني فيه طريقتين:
① inoffiziell (غير رسمي) — للحياة اليومية
② offiziell (رسمي) — للمواعيد والجداول
```

Clean spoken text (ttsClean) — generate from this:

```text
في الألماني فيه طريقتين:
① inoffiziell غير رسمي — للحياة اليومية
② offiziell رسمي — للمواعيد والجداول
```

- tzClipKey: `1kkpxrfzjdp` → `audio/egy1/1kkpxrfzjdp.mp3`
- Length: 105 chars raw / 101 clean
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip)

### Lesson 5 · topic 2: Termine — المواعيد والاتفاقات

- Sections: 2 · tables: 1 · example rows: 5 · explanation chars (content+note): 147

#### de-L5-T2-S1-content — section "القاعدة / طلب موعد بأدب"

Raw text exactly as on the page:

```text
في الألماني فيه درجات أدب مختلفة:
غير مؤدب: Ich will einen Termin!
مؤدب: Kann ich bitte einen Termin haben?
مؤدب جداً: Ich hätte gern einen Termin.
```

Clean spoken text (ttsClean) — generate from this:

```text
في الألماني فيه درجات أدب مختلفة:
غير مؤدب: Ich will einen Termin!
مؤدب: Kann ich bitte einen Termin haben?
مؤدب جداً: Ich hätte gern einen Termin.
```

- tzClipKey: `11vi66fi1a1` → `audio/egy1/11vi66fi1a1.mp3`
- Length: 147 chars raw / 147 clean
- Flags: Latin/target-language words mixed in; multi-line/list; section also has 5 example rows (not in clip)

### Lesson 5 · topic 3: Possessivartikel — ضمائر الملكية

- Sections: 2 · tables: 2 · example rows: 0 · explanation chars (content+note): 193

#### de-L5-T3-S1-content — section "القاعدة / mein/meine — بتاعي"

Raw text exactly as on the page:

```text
ضمائر الملكية بتتغير حسب:
① الضمير (ich/du/er...)
② جنس الاسم (der/das/die)
③ الحالة (Nominativ/Akkusativ)
```

Clean spoken text (ttsClean) — generate from this:

```text
ضمائر الملكية بتتغير حسب:
① الضمير ich, du, er, ② جنس الاسم der, das, die
③ الحالة Nominativ, Akkusativ
```

- tzClipKey: `22wkbvstf61` → `audio/egy1/22wkbvstf61.mp3`
- Length: 106 chars raw / 103 clean
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip)

#### de-L5-T3-S2-note — section "Nominativ / Akkusativ / التغيير في Akkusativ (مذكر فقط)"

Raw text exactly as on the page:

```text
بس المذكر بيتغير في Akkusativ:
mein → meinen
نفس قاعدة ein/kein اللي اتعلمناها قبل كده!
```

Clean spoken text (ttsClean) — generate from this:

```text
بس المذكر بيتغير في Akkusativ:
mein, meinen
نفس قاعدة ein, kein اللي اتعلمناها قبل كده!
```

- tzClipKey: `z6i5wfxrt2` → `audio/egy1/z6i5wfxrt2.mp3`
- Length: 87 chars raw / 87 clean
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

### Lesson 5 · topic 4: Modalverben — الأفعال المساعدة

- Sections: 3 · tables: 2 · example rows: 4 · explanation chars (content+note): 90

#### de-L5-T4-S2-content — section "ترتيب الجملة / Modalverben في Satzklammer"

Raw text exactly as on the page:

```text
الفعل المساعد (Modalverb) بييجي في الموضع 2
والفعل الأساسي (Infinitiv) بييجي في آخر الجملة
```

Clean spoken text (ttsClean) — generate from this:

```text
الفعل المساعد Modalverb بييجي في الموضع 2
والفعل الأساسي Infinitiv بييجي في آخر الجملة
```

- tzClipKey: `our0r3wfeb` → `audio/egy1/our0r3wfeb.mp3`
- Length: 90 chars raw / 86 clean
- Flags: Latin/target-language words mixed in; contains digits; multi-line/list; section also has 4 example rows (not in clip)

### Lesson 6 · topic 1: Ordinalzahlen & Datum — الأرقام الترتيبية والتاريخ

- Sections: 2 · tables: 1 · example rows: 3 · explanation chars (content+note): 194

#### de-L6-T1-S1-content — section "القاعدة / إزاي نقول التاريخ"

Raw text exactly as on the page:

```text
الأرقام الترتيبية (الأول، التاني، الثالث...) بتتكون بإضافة -ten أو -sten
من 1 لـ 19: -ten
من 20 وأكتر: -sten
```

Clean spoken text (ttsClean) — generate from this:

```text
الأرقام الترتيبية الأول، التاني، الثالث, بتتكون بإضافة -ten أو -sten
من 1 لـ 19: -ten
من 20 وأكتر: -sten
```

- tzClipKey: `24o2clgkdqr` → `audio/egy1/24o2clgkdqr.mp3`
- Length: 108 chars raw / 104 clean
- Flags: Latin/target-language words mixed in; contains digits; multi-line/list; section also has a table (visual, not in clip)

#### de-L6-T1-S1-note — section "القاعدة / إزاي نقول التاريخ"

Raw text exactly as on the page:

```text
لاحظ الاستثناءات: dritten (مش drei+ten)، siebten (مش sieben+ten)، achten (مش acht+ten)
```

Clean spoken text (ttsClean) — generate from this:

```text
لاحظ الاستثناءات: dritten مش drei+ten، siebten مش sieben+ten، achten مش acht+ten
```

- tzClipKey: `ghyudyq7f9` → `audio/egy1/ghyudyq7f9.mp3`
- Length: 86 chars raw / 80 clean
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

### Lesson 6 · topic 2: Präteritum: haben & sein — الماضي البسيط

- Sections: 2 · tables: 1 · example rows: 5 · explanation chars (content+note): 130

#### de-L6-T2-S1-content — section "القاعدة / استخدام الماضي البسيط للحكي عن حدث فات"

Raw text exactly as on the page:

```text
في الألماني بنستخدم Präteritum لـ haben و sein عشان نحكي عن حاجة حصلت في الماضي — بدل Perfekt اللي بيستخدم لباقي الأفعال في الكلام
```

Clean spoken text (ttsClean) — generate from this:

```text
في الألماني بنستخدم Präteritum لـ haben و sein عشان نحكي عن حاجة حصلت في الماضي — بدل Perfekt اللي بيستخدم لباقي الأفعال في الكلام
```

- tzClipKey: `1w2wwp2shr2` → `audio/egy1/1w2wwp2shr2.mp3`
- Length: 130 chars raw / 130 clean
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip)

### Lesson 6 · topic 3: Personalpronomen im Akkusativ & für + Akkusativ

- Sections: 2 · tables: 1 · example rows: 6 · explanation chars (content+note): 90

#### de-L6-T3-S1-note — section "القاعدة / ضمائر المفعول به"

Raw text exactly as on the page:

```text
لاحظ: es و sie ما بيتغيروش، لكن ich→mich، du→dich، er→ihn، wir→uns، ihr→euch كلهم بيتغيروا
```

Clean spoken text (ttsClean) — generate from this:

```text
لاحظ: es و sie ما بيتغيروش، لكن ich, mich، du, dich، er, ihn، wir, uns، ihr, euch كلهم بيتغيروا
```

- tzClipKey: `44t01qmpgp` → `audio/egy1/44t01qmpgp.mp3`
- Length: 90 chars raw / 95 clean
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

### Lesson 6 · topic 4: Trennbare Verben — الأفعال المنفصلة

- Sections: 3 · tables: 1 · example rows: 5 · explanation chars (content+note): 93

#### de-L6-T4-S1-content — section "القاعدة / البادئة بتنفصل وتروح آخر الجملة"

Raw text exactly as on the page:

```text
بعض الأفعال الألمانية عندها بادئة (Präfix) بتنفصل عن الفعل في الجملة العادية وتروح آخر الجملة
```

Clean spoken text (ttsClean) — generate from this:

```text
بعض الأفعال الألمانية عندها بادئة Präfix بتنفصل عن الفعل في الجملة العادية وتروح آخر الجملة
```

- tzClipKey: `22ez5kl28i9` → `audio/egy1/22ez5kl28i9.mp3`
- Length: 93 chars raw / 91 clean
- Flags: Latin/target-language words mixed in; section also has 3 example rows (not in clip)

### Lesson 7 · topic 1: Dativ — Artikel والصفات

- Sections: 2 · tables: 1 · example rows: 4 · explanation chars (content+note): 187

#### de-L7-T1-S1-content — section "القاعدة / الـ Artikel في حالة Dativ"

Raw text exactly as on the page:

```text
في الألماني، حالة Dativ بتتغير فيها الـ Artikel بشكل مختلف عن Nominativ و Akkusativ
```

Clean spoken text (ttsClean) — generate from this:

```text
في الألماني، حالة Dativ بتتغير فيها الـ Artikel بشكل مختلف عن Nominativ و Akkusativ
```

- tzClipKey: `18bcbvg9yu2` → `audio/egy1/18bcbvg9yu2.mp3`
- Length: 83 chars raw / 83 clean
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip)

#### de-L7-T1-S1-note — section "القاعدة / الـ Artikel في حالة Dativ"

Raw text exactly as on the page:

```text
مهم جداً: في الجمع بحالة Dativ، الاسم بياخد -n في الآخر (لو مكانش عنده أصلاً)
Mitarbeiter → Mitarbeitern
```

Clean spoken text (ttsClean) — generate from this:

```text
مهم جداً: في الجمع بحالة Dativ، الاسم بياخد -n في الآخر لو مكانش عنده أصلاً
Mitarbeiter, Mitarbeitern
```

- tzClipKey: `cqxcef5ucj` → `audio/egy1/cqxcef5ucj.mp3`
- Length: 104 chars raw / 101 clean
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

### Lesson 7 · topic 2: Ortsangaben — zu / bei / aus / von + Dativ

- Sections: 3 · tables: 2 · example rows: 2 · explanation chars (content+note): 0

### Lesson 7 · topic 3: Sätze verbinden — und / oder / aber

- Sections: 2 · tables: 1 · example rows: 3 · explanation chars (content+note): 159

#### de-L7-T3-S1-content — section "القاعدة / ربط جملتين ببعض"

Raw text exactly as on the page:

```text
عشان نربط جملتين، بنستخدم:
und = و
oder = أو
aber = لكن (لازم فاصلة قبلها!)
```

Clean spoken text (ttsClean) — generate from this:

```text
عشان نربط جملتين، بنستخدم:
und = و
oder = أو
aber = لكن لازم فاصلة قبلها!
```

- tzClipKey: `1ib3z0yvufo` → `audio/egy1/1ib3z0yvufo.mp3`
- Length: 75 chars raw / 73 clean
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

#### de-L7-T3-S1-note — section "القاعدة / ربط جملتين ببعض"

Raw text exactly as on the page:

```text
⚠️ قاعدة مهمة: قبل aber لازم دايماً فاصلة (Komma)!
مع und و oder غالباً من غير فاصلة
```

Clean spoken text (ttsClean) — generate from this:

```text
قاعدة مهمة: قبل aber لازم دايماً فاصلة Komma!
مع und و oder غالباً من غير فاصلة
```

- tzClipKey: `pan8e6foh3` → `audio/egy1/pan8e6foh3.mp3`
- Length: 84 chars raw / 79 clean
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip)

### Lesson 7 · topic 4: Antworten auf Ja-/Nein-Fragen — ja / nein / doch

- Sections: 2 · tables: 1 · example rows: 3 · explanation chars (content+note): 208

#### de-L7-T4-S1-content — section "القاعدة / إزاي ترد على سؤال Ja/Nein"

Raw text exactly as on the page:

```text
لما السؤال إيجابي، بترد بـ Ja أو Nein عادي.
لكن لما السؤال يكون فيه نفي (nicht/kein)، وعايز ترد بالإيجاب، بتستخدم Doch بدل Ja!
```

Clean spoken text (ttsClean) — generate from this:

```text
لما السؤال إيجابي، بترد بـ Ja أو Nein عادي.
لكن لما السؤال يكون فيه نفي nicht, kein، وعايز ترد بالإيجاب، بتستخدم Doch بدل Ja!
```

- tzClipKey: `20y19x06n9l` → `audio/egy1/20y19x06n9l.mp3`
- Length: 126 chars raw / 125 clean
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip)

#### de-L7-T4-S1-note — section "القاعدة / إزاي ترد على سؤال Ja/Nein"

Raw text exactly as on the page:

```text
⚠️ Doch بتستخدم بس لما السؤال يبقى فيه نفي (nicht أو kein) وعايز ترد إن العكس صحيح
```

Clean spoken text (ttsClean) — generate from this:

```text
Doch بتستخدم بس لما السؤال يبقى فيه نفي nicht أو kein وعايز ترد إن العكس صحيح
```

- tzClipKey: `6y49yqsvi3` → `audio/egy1/6y49yqsvi3.mp3`
- Length: 82 chars raw / 77 clean
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip)

### Lesson 8 · topic 1: Imperativ — الأمر بالألماني

- Sections: 3 · tables: 2 · example rows: 4 · explanation chars (content+note): 258

#### de-L8-T1-S1-content — section "القاعدة / Imperativ mit du"

Raw text exactly as on the page:

```text
لما نحول فعل من du للأمر، بنشيل "du" وبنشيل الـ -st من آخر الفعل
```

Clean spoken text (ttsClean) — generate from this:

```text
لما نحول فعل من du للأمر، بنشيل "du" وبنشيل الـ -st من آخر الفعل
```

- tzClipKey: `gpq2z3anrd` → `audio/egy1/gpq2z3anrd.mp3`
- Length: 64 chars raw / 64 clean
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip)

#### de-L8-T1-S1-note — section "القاعدة / Imperativ mit du"

Raw text exactly as on the page:

```text
⚠️ du bist شاذة: الأمر منها Sei! مش Bist!
```

Clean spoken text (ttsClean) — generate from this:

```text
du bist شاذة: الأمر منها Sei! مش Bist!
```

- tzClipKey: `11e7w4n0fha` → `audio/egy1/11e7w4n0fha.mp3`
- Length: 41 chars raw / 38 clean
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip)

#### de-L8-T1-S2-note — section "القاعدة / Imperativ mit ihr و Sie"

Raw text exactly as on the page:

```text
مع ihr: بنشيل "ihr" بس وبنسيب الفعل زي هو.
مع Sie: الفعل + Sie (زي السؤال بس من غير علامة استفهام)
```

Clean spoken text (ttsClean) — generate from this:

```text
مع ihr: بنشيل "ihr" بس وبنسيب الفعل زي هو.
مع Sie: الفعل + Sie زي السؤال بس من غير علامة استفهام
```

- tzClipKey: `1v2i2vbg0pf` → `audio/egy1/1v2i2vbg0pf.mp3`
- Length: 98 chars raw / 96 clean
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

#### de-L8-T1-S3-note — section "ترتيب الجملة / Imperativsätze — ترتيب جملة الأمر"

Raw text exactly as on the page:

```text
الفعل دايماً في المكان الأول (Position 1) في جملة الأمر
```

Clean spoken text (ttsClean) — generate from this:

```text
الفعل دايماً في المكان الأول Position 1 في جملة الأمر
```

- tzClipKey: `3vl92j6nh8` → `audio/egy1/3vl92j6nh8.mp3`
- Length: 55 chars raw / 53 clean
- Flags: Latin/target-language words mixed in; contains digits; section also has 4 example rows (not in clip)

### Lesson 8 · topic 2: dürfen — müssen — sollen

- Sections: 3 · tables: 2 · example rows: 3 · explanation chars (content+note): 216

#### de-L8-T2-S1-note — section "القاعدة / müssen – nicht dürfen – dürfen"

Raw text exactly as on the page:

```text
müssen = لازم (واجب) / dürfen nicht = ممنوع / dürfen = مسموح
```

Clean spoken text (ttsClean) — generate from this:

```text
müssen = لازم واجب, dürfen nicht = ممنوع, dürfen = مسموح
```

- tzClipKey: `15ag1s82lh8` → `audio/egy1/15ag1s82lh8.mp3`
- Length: 60 chars raw / 56 clean
- Flags: Latin/target-language words mixed in; section also has 3 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

#### de-L8-T2-S3-note — section "تصريف sollen / تصريف الفعل sollen"

Raw text exactly as on the page:

```text
sollen بنستخدمه لما حد تاني (زي الدكتور) بيقولنا نعمل حاجة:
Die Ärztin sagt: "Wechseln Sie den Verband!"
Frau Pohn erzählt: "Ich soll den Verband wechseln."
```

Clean spoken text (ttsClean) — generate from this:

```text
sollen بنستخدمه لما حد تاني زي الدكتور بيقولنا نعمل حاجة:
Die Ärztin sagt: "Wechseln Sie den Verband!"
Frau Pohn erzählt: "Ich soll den Verband wechseln."
```

- tzClipKey: `1wza1xu7fyp` → `audio/egy1/1wza1xu7fyp.mp3`
- Length: 156 chars raw / 154 clean
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip)

### Lesson 9 · topic 1: sein + Adjektiv — وصف الشقة

- Sections: 1 · tables: 0 · example rows: 4 · explanation chars (content+note): 192

#### de-L9-T1-S1-content — section "القاعدة / sein + صفة لوصف حاجة"

Raw text exactly as on the page:

```text
بنستخدم sein + صفة عشان نوصف الشقة أو أي حاجة، وممكن نضيف كلمات زي nicht / sehr / zu قبل الصفة عشان نغير الدرجة
```

Clean spoken text (ttsClean) — generate from this:

```text
بنستخدم sein + صفة عشان نوصف الشقة أو أي حاجة، وممكن نضيف كلمات زي nicht, sehr, zu قبل الصفة عشان نغير الدرجة
```

- tzClipKey: `1rz4hayzd3x` → `audio/egy1/1rz4hayzd3x.mp3`
- Length: 111 chars raw / 109 clean
- Flags: Latin/target-language words mixed in; section also has 4 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

#### de-L9-T1-S1-note — section "القاعدة / sein + صفة لوصف حاجة"

Raw text exactly as on the page:

```text
sehr teuer = غالية جداً (وصف عادي) / zu teuer = غالية أكتر من اللازم (فيها مشكلة)
```

Clean spoken text (ttsClean) — generate from this:

```text
sehr teuer = غالية جداً وصف عادي, zu teuer = غالية أكتر من اللازم فيها مشكلة
```

- tzClipKey: `sz7mwfnk7a` → `audio/egy1/sz7mwfnk7a.mp3`
- Length: 81 chars raw / 76 clean
- Flags: Latin/target-language words mixed in; section also has 4 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

### Lesson 9 · topic 2: Wechselpräpositionen — Wohin? (Akkusativ) و Wo? (Dativ)

- Sections: 3 · tables: 3 · example rows: 0 · explanation chars (content+note): 164

#### de-L9-T2-S1-note — section "القاعدة / Wohin? → in + Akkusativ"

Raw text exactly as on the page:

```text
Wohin? = رايح فين؟ (في اتجاه/حركة) → in + Akkusativ
```

Clean spoken text (ttsClean) — generate from this:

```text
Wohin? = رايح فين؟ في اتجاه, حركة, in + Akkusativ
```

- tzClipKey: `1uhtga5pj24` → `audio/egy1/1uhtga5pj24.mp3`
- Length: 51 chars raw / 49 clean
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

#### de-L9-T2-S2-note — section "القاعدة / Wo? → in + Dativ"

Raw text exactly as on the page:

```text
Wo? = فين؟ (مكان ثابت) → in + Dativ
```

Clean spoken text (ttsClean) — generate from this:

```text
Wo? = فين؟ مكان ثابت, in + Dativ
```

- tzClipKey: `1eaoex6xkv` → `audio/egy1/1eaoex6xkv.mp3`
- Length: 35 chars raw / 32 clean
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

#### de-L9-T2-S3-note — section "الأشكال المختصرة / Kurzformen"

Raw text exactly as on the page:

```text
نفس القاعدة بتتطبق كمان مع: an, auf, hinter, neben, über, unter, vor, zwischen
```

Clean spoken text (ttsClean) — generate from this:

```text
نفس القاعدة بتتطبق كمان مع: an, auf, hinter, neben, über, unter, vor, zwischen
```

- tzClipKey: `uvt10cpzf1` → `audio/egy1/uvt10cpzf1.mp3`
- Length: 78 chars raw / 78 clean
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip)

### Lesson 9 · topic 3: Wo genau? — حروف جر المكان (an/auf/hinter/in/neben/über/unter/vor/zwischen)

- Sections: 1 · tables: 0 · example rows: 4 · explanation chars (content+note): 204

#### de-L9-T3-S1-content — section "القاعدة / حروف جر تحديد المكان + Dativ"

Raw text exactly as on the page:

```text
كل الحروف دي بتجاوب على سؤال 'Wo?' (فين بالظبط؟) وبتاخد Dativ لما تكون بتوصف مكان ثابت
```

Clean spoken text (ttsClean) — generate from this:

```text
كل الحروف دي بتجاوب على سؤال 'Wo?' فين بالظبط؟ وبتاخد Dativ لما تكون بتوصف مكان ثابت
```

- tzClipKey: `1mt7xbvwrd0` → `audio/egy1/1mt7xbvwrd0.mp3`
- Length: 86 chars raw / 84 clean
- Flags: Latin/target-language words mixed in; section also has 4 example rows (not in clip)

#### de-L9-T3-S1-note — section "القاعدة / حروف جر تحديد المكان + Dativ"

Raw text exactly as on the page:

```text
an=على/جمب / auf=فوق (ملاصق) / hinter=ورا / in=جوه / neben=جمب / über=فوق (معلق) / unter=تحت / vor=قدام / zwischen=بين
```

Clean spoken text (ttsClean) — generate from this:

```text
an=على, جمب, auf=فوق ملاصق, hinter=ورا, in=جوه, neben=جمب, über=فوق معلق, unter=تحت, vor=قدام, zwischen=بين
```

- tzClipKey: `nitccjf16` → `audio/egy1/nitccjf16.mp3`
- Length: 118 chars raw / 107 clean
- Flags: Latin/target-language words mixed in; section also has 4 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

### Lesson 10 · topic 1: Partizip II — تكوين الماضي التام

- Sections: 3 · tables: 3 · example rows: 0 · explanation chars (content+note): 169

#### de-L10-T1-S1-note — section "القاعدة / الأفعال المنتظمة (regelmäßige Verben)"

Raw text exactly as on the page:

```text
القاعدة: ge + جذر الفعل + t
```

Clean spoken text (ttsClean) — generate from this:

```text
القاعدة: ge + جذر الفعل + t
```

- tzClipKey: `1n3djfaebu0` → `audio/egy1/1n3djfaebu0.mp3`
- Length: 27 chars raw / 27 clean
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

#### de-L10-T1-S2-note — section "القاعدة / الأفعال اللي بتنتهي بـ -ieren"

Raw text exactly as on the page:

```text
الأفعال دي من غير ge- في الأول، بس بتاخد -t في الآخر: recherchieren → recherchiert
```

Clean spoken text (ttsClean) — generate from this:

```text
الأفعال دي من غير ge- في الأول، بس بتاخد -t في الآخر: recherchieren, recherchiert
```

- tzClipKey: `1rxq0w77zni` → `audio/egy1/1rxq0w77zni.mp3`
- Length: 82 chars raw / 81 clean
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

#### de-L10-T1-S3-note — section "القاعدة / الأفعال الشاذة (unregelmäßige Verben)"

Raw text exactly as on the page:

```text
القاعدة: ge + جذر متغير + en (لازم تحفظها، مفيش قاعدة ثابتة)
```

Clean spoken text (ttsClean) — generate from this:

```text
القاعدة: ge + جذر متغير + en لازم تحفظها، مفيش قاعدة ثابتة
```

- tzClipKey: `9pi7taezz7` → `audio/egy1/9pi7taezz7.mp3`
- Length: 60 chars raw / 58 clean
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

### Lesson 10 · topic 2: Perfekt mit haben — الزمن التام بـ haben

- Sections: 2 · tables: 1 · example rows: 2 · explanation chars (content+note): 107

#### de-L10-T2-S1-note — section "القاعدة / تصريف haben + Partizip II"

Raw text exactly as on the page:

```text
أغلب الأفعال بتاخد haben في الـ Perfekt
```

Clean spoken text (ttsClean) — generate from this:

```text
أغلب الأفعال بتاخد haben في الـ Perfekt
```

- tzClipKey: `1ncbmeckjuj` → `audio/egy1/1ncbmeckjuj.mp3`
- Length: 39 chars raw / 39 clean
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip)

#### de-L10-T2-S2-content — section "ترتيب الجملة / Satzklammer — القوس الفعلي"

Raw text exactly as on the page:

```text
haben/sein بييجي في المكان التاني، و Partizip II بييجي في آخر الجملة
```

Clean spoken text (ttsClean) — generate from this:

```text
haben, sein بييجي في المكان التاني، و Partizip II بييجي في آخر الجملة
```

- tzClipKey: `e510f8o2rj` → `audio/egy1/e510f8o2rj.mp3`
- Length: 68 chars raw / 69 clean
- Flags: Latin/target-language words mixed in; section also has 2 example rows (not in clip)

### Lesson 10 · topic 3: Perfekt mit sein — أفعال الحركة والتغيير

- Sections: 2 · tables: 1 · example rows: 0 · explanation chars (content+note): 286

#### de-L10-T3-S1-note — section "القاعدة / Verben der Ortsveränderung — أفعال الانتقال من مكان لمكان"

Raw text exactly as on the page:

```text
! bleiben → ist geblieben (شاذة، مش حركة بس بتاخد sein)
! passieren → ist passiert (شاذة برضو)
```

Clean spoken text (ttsClean) — generate from this:

```text
! bleiben, ist geblieben شاذة، مش حركة بس بتاخد sein! passieren, ist passiert شاذة برضو
```

- tzClipKey: `1mxlh0det4l` → `audio/egy1/1mxlh0det4l.mp3`
- Length: 94 chars raw / 87 clean
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

#### de-L10-T3-S2-content — section "القاعدة / متى نستخدم sein؟"

Raw text exactly as on the page:

```text
بنستخدم sein بدل haben مع:
1. أفعال الحركة من مكان لمكان (A → B): fahren, gehen, kommen, fliegen, laufen
2. أفعال التغيير: aufstehen, einschlafen
3. استثناءات: bleiben, passieren, sein, werden
```

Clean spoken text (ttsClean) — generate from this:

```text
بنستخدم sein بدل haben مع:
1. أفعال الحركة من مكان لمكان A, B: fahren, gehen, kommen, fliegen, laufen
2. أفعال التغيير: aufstehen, einschlafen
3. استثناءات: bleiben, passieren, sein, werden
```

- tzClipKey: `1bmfvw486b2` → `audio/egy1/1bmfvw486b2.mp3`
- Length: 192 chars raw / 189 clean
- Flags: Latin/target-language words mixed in; contains digits; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

### Lesson 11 · topic 1: Welcher? / dieser — السؤال والإشارة

- Sections: 2 · tables: 2 · example rows: 0 · explanation chars (content+note): 376

#### de-L11-T1-S1-content — section "القاعدة / Interrogativartikel: Welcher? Welches? Welche?"

Raw text exactly as on the page:

```text
بنستخدم Welcher/Welches/Welche عشان نسأل عن حاجة معينة من نوع معروف — زي 'أنهي بنطلون؟'
```

Clean spoken text (ttsClean) — generate from this:

```text
بنستخدم Welcher, Welches, Welche عشان نسأل عن حاجة معينة من نوع معروف — زي 'أنهي بنطلون؟'
```

- tzClipKey: `1ayxs9g3c20` → `audio/egy1/1ayxs9g3c20.mp3`
- Length: 87 chars raw / 89 clean
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip)

#### de-L11-T1-S1-note — section "القاعدة / Interrogativartikel: Welcher? Welches? Welche?"

Raw text exactly as on the page:

```text
مثال: Welcher Mantel gefällt dir? Welches T-Shirt kaufst du? Welche Jacke findest du gut?
```

Clean spoken text (ttsClean) — generate from this:

```text
مثال: Welcher Mantel gefällt dir? Welches T-Shirt kaufst du? Welche Jacke findest du gut?
```

- tzClipKey: `26d9jlhcw5q` → `audio/egy1/26d9jlhcw5q.mp3`
- Length: 89 chars raw / 89 clean
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip)

#### de-L11-T1-S2-content — section "القاعدة / Demonstrativartikel: dieser / dieses / diese"

Raw text exactly as on the page:

```text
بنستخدم dieser/dieses/diese عشان نشاور على حاجة معينة — زي 'البنطلون ده'
```

Clean spoken text (ttsClean) — generate from this:

```text
بنستخدم dieser, dieses, diese عشان نشاور على حاجة معينة — زي 'البنطلون ده'
```

- tzClipKey: `22q1yo71nh1` → `audio/egy1/22q1yo71nh1.mp3`
- Length: 72 chars raw / 74 clean
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip)

#### de-L11-T1-S2-note — section "القاعدة / Demonstrativartikel: dieser / dieses / diese"

Raw text exactly as on the page:

```text
مثال: Dieser Mantel ist toll. Ich finde diese Jacke hier daneben viel besser. Mit diesem T-Shirt kannst du nichts falsch machen.
```

Clean spoken text (ttsClean) — generate from this:

```text
مثال: Dieser Mantel ist toll. Ich finde diese Jacke hier daneben viel besser. Mit diesem T-Shirt kannst du nichts falsch machen.
```

- tzClipKey: `1gcdz30vupv` → `audio/egy1/1gcdz30vupv.mp3`
- Length: 128 chars raw / 128 clean
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip)

### Lesson 11 · topic 2: Personalpronomen im Dativ — أفعال بتاخد Dativ

- Sections: 2 · tables: 1 · example rows: 5 · explanation chars (content+note): 89

#### de-L11-T2-S1-note — section "القاعدة / ضمائر الـ Dativ"

Raw text exactly as on the page:

```text
دول نفس ضمائر الـ Dativ اللي اتعلمناها قبل كده — بس هنا بنستخدمهم مع أفعال اللبس والتسوق.
```

Clean spoken text (ttsClean) — generate from this:

```text
دول نفس ضمائر الـ Dativ اللي اتعلمناها قبل كده — بس هنا بنستخدمهم مع أفعال اللبس والتسوق.
```

- tzClipKey: `114ixijrbcn` → `audio/egy1/114ixijrbcn.mp3`
- Length: 89 chars raw / 89 clean
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip)

### Lesson 11 · topic 3: Partizip II — Verben mit Präfix

- Sections: 2 · tables: 2 · example rows: 0 · explanation chars (content+note): 365

#### de-L11-T3-S1-content — section "القاعدة / الأفعال المنفصلة (trennbare Verben)"

Raw text exactly as on the page:

```text
الفعل المنفصل بياخد -ge- في النص، بين البادئة وجذر الفعل
```

Clean spoken text (ttsClean) — generate from this:

```text
الفعل المنفصل بياخد -ge- في النص، بين البادئة وجذر الفعل
```

- tzClipKey: `pqpy9hips6` → `audio/egy1/pqpy9hips6.mp3`
- Length: 56 chars raw / 56 clean
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip)

#### de-L11-T3-S1-note — section "القاعدة / الأفعال المنفصلة (trennbare Verben)"

Raw text exactly as on the page:

```text
البادئات المنفصلة: ab-, an-, auf-, aus-, ein-, mit-, zu-, zurück- ... — وبتتنطق بالضغط عليها.
⚠️ an|probieren من غير ge- لأنه بينتهي بـ -ieren: anprobiert
```

Clean spoken text (ttsClean) — generate from this:

```text
البادئات المنفصلة: ab-, an-, auf-, aus-, ein-, mit-, zu-, zurück-, — وبتتنطق بالضغط عليها. an. probieren من غير ge- لأنه بينتهي بـ -ieren: anprobiert
```

- tzClipKey: `mh84s3qkdm` → `audio/egy1/mh84s3qkdm.mp3`
- Length: 154 chars raw / 149 clean
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip)

#### de-L11-T3-S2-content — section "القاعدة / الأفعال الغير منفصلة (nicht trennbare Verben)"

Raw text exactly as on the page:

```text
الفعل الغير منفصل ما بياخدش ge- خالص في الماضي التام
```

Clean spoken text (ttsClean) — generate from this:

```text
الفعل الغير منفصل ما بياخدش ge- خالص في الماضي التام
```

- tzClipKey: `1z37kveqlx` → `audio/egy1/1z37kveqlx.mp3`
- Length: 52 chars raw / 52 clean
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip)

#### de-L11-T3-S2-note — section "القاعدة / الأفعال الغير منفصلة (nicht trennbare Verben)"

Raw text exactly as on the page:

```text
البادئات الغير منفصلة: be-, emp(f)-, ent-, er-, ge-, ver-, zer- — دي ما بتاخدش -ge- في الـ Partizip II.
```

Clean spoken text (ttsClean) — generate from this:

```text
البادئات الغير منفصلة: be-, empf-, ent-, er-, ge-, ver-, zer- — دي ما بتاخدش -ge- في الـ Partizip II.
```

- tzClipKey: `wccue717d9` → `audio/egy1/wccue717d9.mp3`
- Length: 103 chars raw / 101 clean
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip)

### Lesson 12 · topic 1: Pronomen man — الضمير العام

- Sections: 1 · tables: 0 · example rows: 4 · explanation chars (content+note): 165

#### de-L12-T1-S1-content — section "القاعدة / man + الفعل في Person 3 Singular"

Raw text exactly as on the page:

```text
بنستخدم man لما نتكلم بشكل عام، من غير ما نحدد مين بالظبط — زي 'الواحد' أو 'الناس' بالعربي
```

Clean spoken text (ttsClean) — generate from this:

```text
بنستخدم man لما نتكلم بشكل عام، من غير ما نحدد مين بالظبط — زي 'الواحد' أو 'الناس' بالعربي
```

- tzClipKey: `1yd3cge7wjj` → `audio/egy1/1yd3cge7wjj.mp3`
- Length: 90 chars raw / 90 clean
- Flags: Latin/target-language words mixed in; section also has 4 example rows (not in clip)

#### de-L12-T1-S1-note — section "القاعدة / man + الفعل في Person 3 Singular"

Raw text exactly as on the page:

```text
man بتتصرف زي er/sie/es — يعني الفعل بياخد نفس صيغة الـ 3. Person Singular.
```

Clean spoken text (ttsClean) — generate from this:

```text
man بتتصرف زي er, sie, es — يعني الفعل بياخد نفس صيغة الـ 3. Person Singular.
```

- tzClipKey: `2rncgc2jhz` → `audio/egy1/2rncgc2jhz.mp3`
- Length: 75 chars raw / 77 clean
- Flags: Latin/target-language words mixed in; contains digits; section also has 4 example rows (not in clip)

### Lesson 12 · topic 2: Sätze verbinden: denn — الربط بالسبب

- Sections: 1 · tables: 0 · example rows: 3 · explanation chars (content+note): 202

#### de-L12-T2-S1-content — section "القاعدة / denn = لأن"

Raw text exactly as on the page:

```text
بنستخدم denn عشان نوضح السبب، وبعد denn الترتيب بيفضل زي الجملة العادية (الفعل في المركز التاني)
```

Clean spoken text (ttsClean) — generate from this:

```text
بنستخدم denn عشان نوضح السبب، وبعد denn الترتيب بيفضل زي الجملة العادية الفعل في المركز التاني
```

- tzClipKey: `p289ykrx0d` → `audio/egy1/p289ykrx0d.mp3`
- Length: 96 chars raw / 94 clean
- Flags: Latin/target-language words mixed in; section also has 3 example rows (not in clip)

#### de-L12-T2-S1-note — section "القاعدة / denn = لأن"

Raw text exactly as on the page:

```text
فرق بسيط عن weil: بعد denn الفعل في المكان التاني زي الجملة المستقلة، أما بعد weil الفعل بيروح آخر الجملة.
```

Clean spoken text (ttsClean) — generate from this:

```text
فرق بسيط عن weil: بعد denn الفعل في المكان التاني زي الجملة المستقلة، أما بعد weil الفعل بيروح آخر الجملة.
```

- tzClipKey: `7x76uzbvtt` → `audio/egy1/7x76uzbvtt.mp3`
- Length: 106 chars raw / 106 clean
- Flags: Latin/target-language words mixed in; section also has 3 example rows (not in clip)

### Lesson 12 · topic 3: Fragewörter — أدوات الاستفهام

- Sections: 2 · tables: 1 · example rows: 4 · explanation chars (content+note): 180

#### de-L12-T3-S1-note — section "القاعدة / السؤال عن شخص أو حاجة"

Raw text exactly as on the page:

```text
مثال: Wer hat dir geholfen? (مين ساعدك؟) — Wem gehören die Sachen? (الحاجات دي ملك مين؟)
```

Clean spoken text (ttsClean) — generate from this:

```text
مثال: Wer hat dir geholfen? مين ساعدك؟ — Wem gehören die Sachen? الحاجات دي ملك مين؟
```

- tzClipKey: `1x03tx5d9g0` → `audio/egy1/1x03tx5d9g0.mp3`
- Length: 88 chars raw / 84 clean
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip)

#### de-L12-T3-S2-note — section "القاعدة / أدوات استفهام تانية"

Raw text exactly as on the page:

```text
مثال: Wo hat Marco Urlaub gemacht? — Wie lange war er dort? — Warum war das Wetter schlecht?
```

Clean spoken text (ttsClean) — generate from this:

```text
مثال: Wo hat Marco Urlaub gemacht? — Wie lange war er dort? — Warum war das Wetter schlecht?
```

- tzClipKey: `118q3dkou8e` → `audio/egy1/118q3dkou8e.mp3`
- Length: 92 chars raw / 92 clean
- Flags: Latin/target-language words mixed in; section also has 4 example rows (not in clip)

### Lesson 12 · topic 4: Zeitangaben: Präpositionen mit Dativ

- Sections: 2 · tables: 1 · example rows: 4 · explanation chars (content+note): 53

#### de-L12-T4-S1-note — section "القاعدة / حروف جر الزمن اللي بتاخد Dativ"

Raw text exactly as on the page:

```text
كل الحروف دي بتاخد Dativ — فاكر: an+dem=am، in+dem=im
```

Clean spoken text (ttsClean) — generate from this:

```text
كل الحروف دي بتاخد Dativ — فاكر: an+dem=am، in+dem=im
```

- tzClipKey: `14zugi9wuvv` → `audio/egy1/14zugi9wuvv.mp3`
- Length: 53 chars raw / 53 clean
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

## Turkish — التركي

### Unit 1 · topic 1: bu · şu · o و burası · şurası · orası

- Sections: 1 · tables: 0 · example rows: 3 · explanation chars (content+note): 301

#### tr-L1-T1-S1-content — section "القاعدة / الإشارة"

Raw text exactly as on the page:

```text
bu = ده (قريب منك)، şu = ده (أبعد شوية)، o = ده (بعيد).
السؤال عن حاجة: Bu ne? = ده إيه؟
السؤال عن شخص: Bu kim? = ده مين؟

للأماكن: burası = هنا، şurası = هناك، orası = هناك بعيد.
والسؤال: … nerede? = … فين؟ ← burada / şurada / orada.

ملاحظة: مفيش «يكون» في الجملة التركي البسيطة: Bu kitap = ده كتاب.
```

Clean spoken text (ttsClean) — generate from this:

```text
bu = ده قريب منك، şu = ده أبعد شوية، o = ده بعيد.
السؤال عن حاجة: Bu ne? = ده إيه؟
السؤال عن شخص: Bu kim? = ده مين؟ للأماكن: burası = هنا، şurası = هناك، orası = هناك بعيد.
والسؤال:, nerede? =, فين؟ ← burada, şurada, orada. ملاحظة: مفيش «يكون» في الجملة التركي البسيطة: Bu kitap = ده كتاب.
```

- tzClipKey: `srt68o3uwm` → `audio/egy1/srt68o3uwm.mp3`
- Length: 301 chars raw / 289 clean
- Flags: Latin/target-language words mixed in; multi-line/list; long for one clip (301 chars); section also has 3 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

### Unit 1 · topic 2: السؤال بـ mi؟ والنفي بـ değil

- Sections: 2 · tables: 0 · example rows: 1 · explanation chars (content+note): 360

#### tr-L1-T2-S1-content — section "القاعدة / mı / mi / mu / mü"

Raw text exactly as on the page:

```text
عشان تسأل سؤال إجابته أيوه أو لأ، حط mı / mi / mu / mü بعد الكلمة (منفصلة).
الحرف المتحرك فيها بيمشي مع آخر حرف متحرك في الكلمة (ده اسمه «التوافق الصوتي»):
a / ı ← mı · e / i ← mi · o / u ← mu · ö / ü ← mü

Bu kedi mi? = ده قطة؟
Bu kitap mı? = ده كتاب؟
Bu okul mu? = دي مدرسة؟
```

Clean spoken text (ttsClean) — generate from this:

```text
عشان تسأل سؤال إجابته أيوه أو لأ، حط mı, mi, mu, mü بعد الكلمة منفصلة.
الحرف المتحرك فيها بيمشي مع آخر حرف متحرك في الكلمة ده اسمه «التوافق الصوتي»:
a, ı ← mı · e, i ← mi · o, u ← mu · ö, ü ← mü Bu kedi mi? = ده قطة؟
Bu kitap mı? = ده كتاب؟
Bu okul mu? = دي مدرسة؟
```

- tzClipKey: `1xczq0455dj` → `audio/egy1/1xczq0455dj.mp3`
- Length: 276 chars raw / 264 clean
- Flags: Latin/target-language words mixed in; multi-line/list; long for one clip (276 chars); symbols (✔/✗/→/=) — check Kore reading

#### tr-L1-T2-S2-content — section "النفي / değil = مش"

Raw text exactly as on the page:

```text
Hayır, o kedi değil. = لأ، دي مش قطة.
Öğretmen sınıfta değil. = المدرّس مش في الفصل.
```

Clean spoken text (ttsClean) — generate from this:

```text
Hayır, o kedi değil. = لأ، دي مش قطة.
Öğretmen sınıfta değil. = المدرّس مش في الفصل.
```

- tzClipKey: `18wdyx9glfw` → `audio/egy1/18wdyx9glfw.mp3`
- Length: 84 chars raw / 84 clean
- Flags: Latin/target-language words mixed in; multi-line/list; section also has 1 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

### Unit 1 · topic 3: var · yok و -de/-da (في)

- Sections: 3 · tables: 1 · example rows: 0 · explanation chars (content+note): 504

#### tr-L1-T3-S1-content — section "القاعدة / فيه ومفيش"

Raw text exactly as on the page:

```text
var = فيه، yok = مفيش.
Sınıfta kalem var. = فيه قلم في الفصل.
Sınıfta kanepe yok. = مفيش كنبة في الفصل.
السؤال: Sınıfta defter var mı? = فيه كشكول في الفصل؟
```

Clean spoken text (ttsClean) — generate from this:

```text
var = فيه، yok = مفيش.
Sınıfta kalem var. = فيه قلم في الفصل.
Sınıfta kanepe yok. = مفيش كنبة في الفصل.
السؤال: Sınıfta defter var mı? = فيه كشكول في الفصل؟
```

- tzClipKey: `mvvaq2i77v` → `audio/egy1/mvvaq2i77v.mp3`
- Length: 156 chars raw / 156 clean
- Flags: Latin/target-language words mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

#### tr-L1-T3-S2-content — section "القاعدة / لاحقة المكان: -de / -da / -te / -ta"

Raw text exactly as on the page:

```text
عشان تقول «في»، زوّد اللاحقة على المكان:
• -da بعد a ı o u: sınıf ← sınıfta (لأن f حرف ساكن «قاسي» تبقى -ta)
• -de بعد e i ö ü: ev ← evde
بعد الحروف ç f h k p s ş t بتبقى -ta / -te.
İstanbul’da (اسم العلم بفاصلة ').
```

Clean spoken text (ttsClean) — generate from this:

```text
عشان تقول «في»، زوّد اللاحقة على المكان:
• -da بعد a ı o u: sınıf ← sınıfta لأن f حرف ساكن «قاسي» تبقى -ta
• -de بعد e i ö ü: ev ← evde
بعد الحروف ç f h k p s ş t بتبقى -ta, -te.
İstanbul’da اسم العلم بفاصلة '.
```

- tzClipKey: `1klbkhq1j72` → `audio/egy1/1klbkhq1j72.mp3`
- Length: 215 chars raw / 210 clean
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

#### tr-L1-T3-S3-content — section "الجمع / -ler / -lar"

Raw text exactly as on the page:

```text
الجمع: -lar بعد a ı o u، و -ler بعد e i ö ü.
kitap ← kitaplar، kalem ← kalemler.
بعد رقم الاسم بيفضل مفرد: üç kitap (مش üç kitaplar).
```

Clean spoken text (ttsClean) — generate from this:

```text
الجمع: -lar بعد a ı o u، و -ler بعد e i ö ü.
kitap ← kitaplar، kalem ← kalemler.
بعد رقم الاسم بيفضل مفرد: üç kitap مش üç kitaplar.
```

- tzClipKey: `1xu3n8w5as7` → `audio/egy1/1xu3n8w5as7.mp3`
- Length: 133 chars raw / 131 clean
- Flags: Latin/target-language words mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

### Unit 2 · topic 1: الضماير ونهايات «أنا …»

- Sections: 2 · tables: 1 · example rows: 2 · explanation chars (content+note): 228

#### tr-L2-T1-S1-content — section "القاعدة / الضماير الشخصية"

Raw text exactly as on the page:

```text
ben = أنا، sen = إنت، o = هو/هي، biz = إحنا، siz = إنتوا/حضرتك، onlar = هم.

في التركي «أنا طالب» = Ben öğrenciyim. يعني بنحط نهاية على الكلمة بدل فعل «يكون».
والضمير نفسه ممكن يتشال لأن النهاية بتقول مين: Öğrenciyim = أنا طالب.
```

Clean spoken text (ttsClean) — generate from this:

```text
ben = أنا، sen = إنت، o = هو, هي، biz = إحنا، siz = إنتوا, حضرتك، onlar = هم. في التركي «أنا طالب» = Ben öğrenciyim. يعني بنحط نهاية على الكلمة بدل فعل «يكون».
والضمير نفسه ممكن يتشال لأن النهاية بتقول مين: Öğrenciyim = أنا طالب.
```

- tzClipKey: `jr5n62od2r` → `audio/egy1/jr5n62od2r.mp3`
- Length: 228 chars raw / 229 clean
- Flags: Latin/target-language words mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

### Unit 2 · topic 2: الملكية: annem · evim

- Sections: 2 · tables: 1 · example rows: 0 · explanation chars (content+note): 426

#### tr-L2-T2-S1-content — section "القاعدة / نهايات الملكية"

Raw text exactly as on the page:

```text
عشان تقول «بتاعي / بتاعك …» بنحط نهاية على الاسم:
benim ← -(I)m · senin ← -(I)n · onun ← -(s)I · bizim ← -(I)mIz · sizin ← -(I)nIz · onların ← -lArI

بعد حرف متحرك: anne ← annem، annen، annesi.
بعد حرف ساكن: ev ← evim، evin، evi.

k في الآخر بتبقى ğ قبل حرف متحرك: çocuk ← çocuğum، sokak ← sokağımız.
```

Clean spoken text (ttsClean) — generate from this:

```text
عشان تقول «بتاعي, بتاعك, » بنحط نهاية على الاسم:
benim ← -Im · senin ← -In · onun ← -sI · bizim ← -ImIz · sizin ← -InIz · onların ← -lArI بعد حرف متحرك: anne ← annem، annen، annesi.
بعد حرف ساكن: ev ← evim، evin، evi. k في الآخر بتبقى ğ قبل حرف متحرك: çocuk ← çocuğum، sokak ← sokağımız.
```

- tzClipKey: `gqkl6rajue` → `audio/egy1/gqkl6rajue.mp3`
- Length: 300 chars raw / 287 clean
- Flags: Latin/target-language words mixed in; multi-line/list; long for one clip (300 chars); section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

#### tr-L2-T2-S2-content — section "المِلك / var / yok مع الملكية"

Raw text exactly as on the page:

```text
عندي = (benim) … -(I)m var.
İki kardeşim var. = عندي اتنين إخوات.
Arabam yok. = معنديش عربية.
Kaç kardeşin var? = عندك كام أخ؟
```

Clean spoken text (ttsClean) — generate from this:

```text
عندي = benim, -Im var.
İki kardeşim var. = عندي اتنين إخوات.
Arabam yok. = معنديش عربية.
Kaç kardeşin var? = عندك كام أخ؟
```

- tzClipKey: `1cfgl2b3dxn` → `audio/egy1/1cfgl2b3dxn.mp3`
- Length: 126 chars raw / 121 clean
- Flags: Latin/target-language words mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

### Unit 2 · topic 3: المضارع المستمر -iyor و «إلى / من»

- Sections: 2 · tables: 1 · example rows: 2 · explanation chars (content+note): 487

#### tr-L2-T3-S1-content — section "القاعدة / -iyor = بـ / عمّال"

Raw text exactly as on the page:

```text
شيل -mek / -mak من الفعل وزوّد -ıyor / -iyor / -uyor / -üyor (حسب آخر حرف متحرك)، وبعدها نهاية الشخص.
gelmek ← geliyorum = أنا جاي
okumak ← okuyorum = بقرا
لو الفعل آخره حرف متحرك بيتشال: izlemek ← izliyorum، yemek ← yiyorum.
النفي: -m- قبل -iyor: gelmiyorum = مش جاي.
السؤال: geliyor musun? = إنت جاي؟
```

Clean spoken text (ttsClean) — generate from this:

```text
شيل -mek, -mak من الفعل وزوّد -ıyor, -iyor, -uyor, -üyor حسب آخر حرف متحرك، وبعدها نهاية الشخص.
gelmek ← geliyorum = أنا جاي
okumak ← okuyorum = بقرا
لو الفعل آخره حرف متحرك بيتشال: izlemek ← izliyorum، yemek ← yiyorum.
النفي: -m- قبل -iyor: gelmiyorum = مش جاي.
السؤال: geliyor musun? = إنت جاي؟
```

- tzClipKey: `capmepidyy` → `audio/egy1/capmepidyy.mp3`
- Length: 302 chars raw / 296 clean
- Flags: Latin/target-language words mixed in; multi-line/list; long for one clip (302 chars); section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

#### tr-L2-T3-S2-content — section "الاتجاه / -e / -a = إلى · -den / -dan = من"

Raw text exactly as on the page:

```text
Nereye? ← okula، eve، İstanbul’a (بعد حرف متحرك: -ya / -ye: Ankara’ya).
Nereden? ← okuldan، evden، işten (بعد الحروف الساكنة القاسية: -tan / -ten).
Nerede? ← okulda، evde (الدرس الأول).
```

Clean spoken text (ttsClean) — generate from this:

```text
Nereye? ← okula، eve، İstanbul’a بعد حرف متحرك: -ya, -ye: Ankara’ya.
Nereden? ← okuldan، evden، işten بعد الحروف الساكنة القاسية: -tan, -ten.
Nerede? ← okulda، evde الدرس الأول.
```

- tzClipKey: `4zftmdwrxn` → `audio/egy1/4zftmdwrxn.mp3`
- Length: 185 chars raw / 177 clean
- Flags: Latin/target-language words mixed in; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

### Unit 3 · topic 1: الساعة كام؟

- Sections: 1 · tables: 1 · example rows: 0 · explanation chars (content+note): 316

#### tr-L3-T1-S1-content — section "القاعدة / السؤال عن الساعة"

Raw text exactly as on the page:

```text
Saat kaç? = الساعة كام دلوقتي؟ ← Saat üç. / Saat üç buçuk.
Saat kaçta? = بيحصل الساعة كام؟ ← Saat üçte. / Saat üç buçukta.

بعد الساعة: (الساعة + -ı) … geçiyor
Saat beşi on geçiyor. = خمسة وعشرة.
قبل الساعة: (الساعة + -a) … var
Saat beşe on var. = خمسة إلا عشرة.
ربع = çeyrek: Saat ikiyi çeyrek geçiyor = اتنين وربع.
```

Clean spoken text (ttsClean) — generate from this:

```text
Saat kaç? = الساعة كام دلوقتي؟ ← Saat üç., Saat üç buçuk.
Saat kaçta? = بيحصل الساعة كام؟ ← Saat üçte., Saat üç buçukta. بعد الساعة: الساعة + -ı, geçiyor
Saat beşi on geçiyor. = خمسة وعشرة.
قبل الساعة: الساعة + -a, var
Saat beşe on var. = خمسة إلا عشرة.
ربع = çeyrek: Saat ikiyi çeyrek geçiyor = اتنين وربع.
```

- tzClipKey: `13h34iyvvk1` → `audio/egy1/13h34iyvvk1.mp3`
- Length: 316 chars raw / 307 clean
- Flags: Latin/target-language words mixed in; multi-line/list; long for one clip (316 chars); section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

### Unit 3 · topic 2: الماضي -dı

- Sections: 1 · tables: 1 · example rows: 2 · explanation chars (content+note): 247

#### tr-L3-T2-S1-content — section "القاعدة / شيل -mek وزوّد -dı"

Raw text exactly as on the page:

```text
-dı / -di / -du / -dü (حسب التوافق)، وبعد ç f h k p s ş t بتبقى -tı / -ti / -tu / -tü.
نهايات الشخص هنا قصيرة: -m، -n، —، -k، -nız، -lar.
gitmek ← gittim = رحت
yapmak ← yaptım = عملت
النفي: -me- / -ma-: gitmedim = مارحتش.
السؤال: gittin mi? = رحت؟
```

Clean spoken text (ttsClean) — generate from this:

```text
-dı, -di, -du, -dü حسب التوافق، وبعد ç f h k p s ş t بتبقى -tı, -ti, -tu, -tü.
نهايات الشخص هنا قصيرة: -m، -n، —، -k، -nız، -lar.
gitmek ← gittim = رحت
yapmak ← yaptım = عملت
النفي: -me-, -ma-: gitmedim = مارحتش.
السؤال: gittin mi? = رحت؟
```

- tzClipKey: `sq6ouimqpr` → `audio/egy1/sq6ouimqpr.mp3`
- Length: 247 chars raw / 238 clean
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip); section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

### Unit 3 · topic 3: قبل وبعد، والمفعول -ı

- Sections: 2 · tables: 0 · example rows: 0 · explanation chars (content+note): 372

#### tr-L3-T3-S1-content — section "القاعدة / -den önce / -den sonra"

Raw text exactly as on the page:

```text
قبل = (اسم + -den) önce: dersten önce = قبل الدرس
بعد = (اسم + -den) sonra: kahvaltıdan sonra = بعد الفطار
Kahvaltıdan sonra işe gidiyorum. = بعد الفطار بروح الشغل.
```

Clean spoken text (ttsClean) — generate from this:

```text
قبل = اسم + -den önce: dersten önce = قبل الدرس
بعد = اسم + -den sonra: kahvaltıdan sonra = بعد الفطار
Kahvaltıdan sonra işe gidiyorum. = بعد الفطار بروح الشغل.
```

- tzClipKey: `1jasjbjw3ya` → `audio/egy1/1jasjbjw3ya.mp3`
- Length: 164 chars raw / 160 clean
- Flags: Latin/target-language words mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

#### tr-L3-T3-S2-content — section "المفعول / لاحقة -ı / -i / -u / -ü (حاجة معيّنة)"

Raw text exactly as on the page:

```text
لما المفعول حاجة معروفة ومحددة بنزوّد -ı (وبعد حرف متحرك -yı):
Bir elma aldım. = اشتريت تفاحة (أي تفاحة).
Elmayı aldım. = اشتريت التفاحة (المعروفة).
Bu kitabı okudum. = قريت الكتاب ده.
Seni seviyorum. = بحبك.
```

Clean spoken text (ttsClean) — generate from this:

```text
لما المفعول حاجة معروفة ومحددة بنزوّد -ı وبعد حرف متحرك -yı:
Bir elma aldım. = اشتريت تفاحة أي تفاحة.
Elmayı aldım. = اشتريت التفاحة المعروفة.
Bu kitabı okudum. = قريت الكتاب ده.
Seni seviyorum. = بحبك.
```

- tzClipKey: `2dsq8m7w241` → `audio/egy1/2dsq8m7w241.mp3`
- Length: 208 chars raw / 202 clean
- Flags: Latin/target-language words mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

### Unit 4 · topic 1: فين؟ — yanında · karşısında

- Sections: 1 · tables: 1 · example rows: 0 · explanation chars (content+note): 215

#### tr-L4-T1-S1-content — section "القاعدة / تركيبة المكان"

Raw text exactly as on the page:

```text
المكان المرجعي + -(n)ın / -(n)in ثم الكلمة + -(s)ında:
banka ← bankanın yanında = جنب البنك
park ← parkın karşısında = قدام البارك
masa ← masanın üstünde / altında = على / تحت الترابيزة
X ile Y arasında = بين X و Y.
```

Clean spoken text (ttsClean) — generate from this:

```text
المكان المرجعي + -nın, -nin ثم الكلمة + -sında:
banka ← bankanın yanında = جنب البنك
park ← parkın karşısında = قدام البارك
masa ← masanın üstünde, altında = على, تحت الترابيزة
X ile Y arasında = بين X و Y.
```

- tzClipKey: `1dgcsn1oaza` → `audio/egy1/1dgcsn1oaza.mp3`
- Length: 215 chars raw / 206 clean
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

### Unit 4 · topic 2: وصف الطريق: الأمر و «لحد»

- Sections: 2 · tables: 0 · example rows: 0 · explanation chars (content+note): 383

#### tr-L4-T2-S1-content — section "القاعدة / الأمر"

Raw text exactly as on the page:

```text
للشخص اللي بتكلمه بدون رسميات: شيل -mek بس: git! = روح، dön! = لف، gel! = تعالى.
بأدب (حضرتك / إنتوا): زوّد -(y)in / -(y)ın: gidin، dönün، gelin، bekleyin.
النفي: gitme! / gitmeyin.
يلا نعمل: -(y)elim: gidelim = يلا نروح.
```

Clean spoken text (ttsClean) — generate from this:

```text
للشخص اللي بتكلمه بدون رسميات: شيل -mek بس: git! = روح، dön! = لف، gel! = تعالى.
بأدب حضرتك, إنتوا: زوّد -yin, -yın: gidin، dönün، gelin، bekleyin.
النفي: gitme!, gitmeyin.
يلا نعمل: -yelim: gidelim = يلا نروح.
```

- tzClipKey: `o57q4zcxuo` → `audio/egy1/o57q4zcxuo.mp3`
- Length: 221 chars raw / 210 clean
- Flags: Latin/target-language words mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

#### tr-L4-T2-S2-content — section "من … لحد / -den … -e kadar"

Raw text exactly as on the page:

```text
Evden okula kadar yürüyorum. = بمشي من البيت لحد المدرسة.
Saat dokuzdan beşe kadar çalışıyorum. = بشتغل من 9 لحد 5.
Pazartesiden cumaya kadar = من الاتنين للجمعة.
```

Clean spoken text (ttsClean) — generate from this:

```text
Evden okula kadar yürüyorum. = بمشي من البيت لحد المدرسة.
Saat dokuzdan beşe kadar çalışıyorum. = بشتغل من 9 لحد 5.
Pazartesiden cumaya kadar = من الاتنين للجمعة.
```

- tzClipKey: `1qkzhr9ctfv` → `audio/egy1/1qkzhr9ctfv.mp3`
- Length: 162 chars raw / 162 clean
- Flags: Latin/target-language words mixed in; contains digits; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

### Unit 4 · topic 3: المستقبل -ecek

- Sections: 1 · tables: 1 · example rows: 0 · explanation chars (content+note): 220

#### tr-L4-T3-S1-content — section "القاعدة / -ecek / -acak = هـ"

Raw text exactly as on the page:

```text
شيل -mek وزوّد -(y)ecek / -(y)acak وبعدها نهاية الشخص:
gitmek ← gideceğim = هروح (t ← d)
yapmak ← yapacağım = هعمل
k ← ğ قبل حرف متحرك: gideceğim، yapacağız.
النفي: gitmeyeceğim = مش هروح.
السؤال: gelecek misin? = هتيجي؟
```

Clean spoken text (ttsClean) — generate from this:

```text
شيل -mek وزوّد -yecek, -yacak وبعدها نهاية الشخص:
gitmek ← gideceğim = هروح t ← d
yapmak ← yapacağım = هعمل
k ← ğ قبل حرف متحرك: gideceğim، yapacağız.
النفي: gitmeyeceğim = مش هروح.
السؤال: gelecek misin? = هتيجي؟
```

- tzClipKey: `f8624wjlzh` → `audio/egy1/f8624wjlzh.mp3`
- Length: 220 chars raw / 213 clean
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

### Unit 5 · topic 1: إضافة الأسماء: Türkçe öğretmeni

- Sections: 1 · tables: 0 · example rows: 2 · explanation chars (content+note): 304

#### tr-L5-T1-S1-content — section "القاعدة / نوعين من الإضافة"

Raw text exactly as on the page:

```text
1) إضافة عامة (نوع الحاجة): الكلمة التانية بس بتاخد -(s)ı:
Türkçe öğretmeni = مدرّس تركي
otobüs şoförü = سواق أتوبيس
inşaat mühendisi = مهندس مدني

2) إضافة محددة (بتاع مين بالظبط): الأولى بتاخد -(n)ın والتانية -(s)ı:
okulun bahçesi = جنينة المدرسة
Ayşe’nin annesi = أم عائشة
benim kitabım = الكتاب بتاعي
```

Clean spoken text (ttsClean) — generate from this:

```text
1 إضافة عامة نوع الحاجة: الكلمة التانية بس بتاخد -sı:
Türkçe öğretmeni = مدرّس تركي
otobüs şoförü = سواق أتوبيس
inşaat mühendisi = مهندس مدني 2 إضافة محددة بتاع مين بالظبط: الأولى بتاخد -nın والتانية -sı:
okulun bahçesi = جنينة المدرسة
Ayşe’nin annesi = أم عائشة
benim kitabım = الكتاب بتاعي
```

- tzClipKey: `1hclvqzq5i1` → `audio/egy1/1hclvqzq5i1.mp3`
- Length: 304 chars raw / 291 clean
- Flags: Latin/target-language words mixed in; contains digits; multi-line/list; long for one clip (304 chars); section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

### Unit 5 · topic 2: عايز وبحب: -mek istemek · -meyi sevmek

- Sections: 2 · tables: 0 · example rows: 0 · explanation chars (content+note): 336

#### tr-L5-T2-S1-content — section "القاعدة / istemek + المصدر"

Raw text exactly as on the page:

```text
المصدر (-mek / -mak) + istemek = عايز أعمل:
Doktor olmak istiyorum. = عايز أبقى دكتور.
Türkiye’ye gitmek istiyoruz. = عايزين نروح تركيا.
Ne olmak istiyorsun? = عايز تبقى إيه؟
```

Clean spoken text (ttsClean) — generate from this:

```text
المصدر -mek, -mak + istemek = عايز أعمل:
Doktor olmak istiyorum. = عايز أبقى دكتور.
Türkiye’ye gitmek istiyoruz. = عايزين نروح تركيا.
Ne olmak istiyorsun? = عايز تبقى إيه؟
```

- tzClipKey: `1l6cu9g8qfo` → `audio/egy1/1l6cu9g8qfo.mp3`
- Length: 174 chars raw / 171 clean
- Flags: Latin/target-language words mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

#### tr-L5-T2-S2-content — section "القاعدة / sevmek + المصدر + -ı"

Raw text exactly as on the page:

```text
مع sevmek المصدر بياخد -ı: -meyi / -mayı:
Yüzmeyi seviyorum. = بحب العوم.
Kitap okumayı severim. = بحب قراية الكتب.
Erken kalkmayı sevmiyorum. = مابحبش أصحى بدري.
```

Clean spoken text (ttsClean) — generate from this:

```text
مع sevmek المصدر بياخد -ı: -meyi, -mayı:
Yüzmeyi seviyorum. = بحب العوم.
Kitap okumayı severim. = بحب قراية الكتب.
Erken kalkmayı sevmiyorum. = مابحبش أصحى بدري.
```

- tzClipKey: `1tuc09gtrxq` → `audio/egy1/1tuc09gtrxq.mp3`
- Length: 162 chars raw / 161 clean
- Flags: Latin/target-language words mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

### Unit 5 · topic 3: المضارع البسيط -ir / -er

- Sections: 1 · tables: 1 · example rows: 0 · explanation chars (content+note): 386

#### tr-L5-T3-S1-content — section "القاعدة / للعادات والحقايق"

Raw text exactly as on the page:

```text
بنستعمله للحاجات اللي بتحصل عادة أو للحقايق:
Doktor hastanede çalışır. = الدكتور بيشتغل في المستشفى (عموماً).
Her sabah çay içerim. = كل يوم الصبح بشرب شاي.

الشكل: فعل حرفه الأخير متحرك ← -r: okur، dinler.
فعل من مقطع واحد غالباً ← -ar / -er: yapar، içer، gider.
أكتر من مقطع ← -ır / -ir / -ur / -ür: çalışır، gelir (gelmek استثناء)، oturur.
النفي: -mez / -maz: içmem، içmezsin، içmez.
```

Clean spoken text (ttsClean) — generate from this:

```text
بنستعمله للحاجات اللي بتحصل عادة أو للحقايق:
Doktor hastanede çalışır. = الدكتور بيشتغل في المستشفى عموماً.
Her sabah çay içerim. = كل يوم الصبح بشرب شاي. الشكل: فعل حرفه الأخير متحرك ← -r: okur، dinler.
فعل من مقطع واحد غالباً ← -ar, -er: yapar، içer، gider.
أكتر من مقطع ← -ır, -ir, -ur, -ür: çalışır، gelir gelmek استثناء، oturur.
النفي: -mez, -maz: içmem، içmezsin، içmez.
```

- tzClipKey: `1ujidhik7j0` → `audio/egy1/1ujidhik7j0.mp3`
- Length: 386 chars raw / 376 clean
- Flags: Latin/target-language words mixed in; multi-line/list; long for one clip (386 chars); section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

### Unit 6 · topic 1: بالأتوبيس · مع صاحبي: ile / -le

- Sections: 1 · tables: 0 · example rows: 0 · explanation chars (content+note): 236

#### tr-L6-T1-S1-content — section "القاعدة / ile = بـ / مع"

Raw text exactly as on the page:

```text
ile بتتكتب منفصلة أو بتلزق في الكلمة كـ -le / -la (وبعد حرف متحرك -yle / -yla):
otobüs ile = otobüsle = بالأتوبيس
tren ile = trenle = بالقطر
taksi ile = taksiyle = بالتاكسي
arkadaşım ile = arkadaşımla = مع صاحبي
Ne ile? / Neyle? = بإيه؟
```

Clean spoken text (ttsClean) — generate from this:

```text
ile بتتكتب منفصلة أو بتلزق في الكلمة كـ -le, -la وبعد حرف متحرك -yle, -yla:
otobüs ile = otobüsle = بالأتوبيس
tren ile = trenle = بالقطر
taksi ile = taksiyle = بالتاكسي
arkadaşım ile = arkadaşımla = مع صاحبي
Ne ile?, Neyle? = بإيه؟
```

- tzClipKey: `ydc2qu3236` → `audio/egy1/ydc2qu3236.mp3`
- Length: 236 chars raw / 231 clean
- Flags: Latin/target-language words mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

### Unit 6 · topic 2: اللي في …: -ki / -deki

- Sections: 1 · tables: 0 · example rows: 0 · explanation chars (content+note): 301

#### tr-L6-T2-S1-content — section "القاعدة / -deki = اللي في"

Raw text exactly as on the page:

```text
المكان + -de/-da + -ki ← صفة قبل الاسم:
masadaki kitap = الكتاب اللي على الترابيزة
İstanbul’daki otel = الفندق اللي في إسطنبول
odadaki öğrenciler = الطلبة اللي في الأوضة

ومع الوقت: bugünkü hava = جو النهارده، yarınki sınav = امتحان بكره، dünkü ders = درس امبارح.
معلومة: -ki دايماً بالـ i ومش بتتغير.
```

Clean spoken text (ttsClean) — generate from this:

```text
المكان + -de, -da + -ki ← صفة قبل الاسم:
masadaki kitap = الكتاب اللي على الترابيزة
İstanbul’daki otel = الفندق اللي في إسطنبول
odadaki öğrenciler = الطلبة اللي في الأوضة ومع الوقت: bugünkü hava = جو النهارده، yarınki sınav = امتحان بكره، dünkü ders = درس امبارح.
معلومة: -ki دايماً بالـ i ومش بتتغير.
```

- tzClipKey: `18j5lt47mds` → `audio/egy1/18j5lt47mds.mp3`
- Length: 301 chars raw / 301 clean
- Flags: Latin/target-language words mixed in; multi-line/list; long for one clip (301 chars); symbols (✔/✗/→/=) — check Kore reading

### Unit 6 · topic 3: الأعداد الترتيبية -inci

- Sections: 1 · tables: 0 · example rows: 0 · explanation chars (content+note): 293

#### tr-L6-T3-S1-content — section "القاعدة / الأول، التاني، التالت …"

Raw text exactly as on the page:

```text
الرقم + -(ı)ncı / -(i)nci / -(u)ncu / -(ü)ncü:
bir ← birinci، iki ← ikinci، üç ← üçüncü، dört ← dördüncü (t ← d)، beş ← beşinci، altı ← altıncı، yedi ← yedinci، on ← onuncu.
بالأرقام بنكتب نقطة: 1. = birinci، 3. kat = üçüncü kat.
Kaçıncı? = الكام؟ (Kaçıncı kattasınız? = إنتوا في الدور الكام؟)
```

Clean spoken text (ttsClean) — generate from this:

```text
الرقم + -ıncı, -inci, -uncu, -üncü:
bir ← birinci، iki ← ikinci، üç ← üçüncü، dört ← dördüncü t ← d، beş ← beşinci، altı ← altıncı، yedi ← yedinci، on ← onuncu.
بالأرقام بنكتب نقطة: 1. = birinci، 3. kat = üçüncü kat.
Kaçıncı? = الكام؟ Kaçıncı kattasınız? = إنتوا في الدور الكام؟
```

- tzClipKey: `ucvag3dwal` → `audio/egy1/ucvag3dwal.mp3`
- Length: 293 chars raw / 278 clean
- Flags: Latin/target-language words mixed in; contains digits; multi-line/list; long for one clip (293 chars); symbols (✔/✗/→/=) — check Kore reading

### Unit 7 · topic 1: الرأي: bence · -e göre

- Sections: 1 · tables: 0 · example rows: 0 · explanation chars (content+note): 306

#### tr-L7-T1-S1-content — section "القاعدة / إزاي تقول رأيك"

Raw text exactly as on the page:

```text
bence = في رأيي، sence = في رأيك، bizce = في رأينا.
أو: (ضمير/اسم) + -e göre: bana göre، sana göre، öğretmene göre، habere göre = حسب الخبر.
Bence bu film çok güzel. = في رأيي الفيلم ده حلو جداً.
Sence hangisi daha iyi? = في رأيك أنهي أحسن؟
Hava durumuna göre yarın yağmur yağacak. = حسب النشرة بكره هتمطر.
```

Clean spoken text (ttsClean) — generate from this:

```text
bence = في رأيي، sence = في رأيك، bizce = في رأينا.
أو: ضمير, اسم + -e göre: bana göre، sana göre، öğretmene göre، habere göre = حسب الخبر.
Bence bu film çok güzel. = في رأيي الفيلم ده حلو جداً.
Sence hangisi daha iyi? = في رأيك أنهي أحسن؟
Hava durumuna göre yarın yağmur yağacak. = حسب النشرة بكره هتمطر.
```

- tzClipKey: `lebirqaukl` → `audio/egy1/lebirqaukl.mp3`
- Length: 306 chars raw / 305 clean
- Flags: Latin/target-language words mixed in; multi-line/list; long for one clip (306 chars); symbols (✔/✗/→/=) — check Kore reading

### Unit 7 · topic 2: المقارنة -den daha والأفضلية en

- Sections: 2 · tables: 0 · example rows: 0 · explanation chars (content+note): 383

#### tr-L7-T2-S1-content — section "القاعدة / أكتر من …"

Raw text exactly as on the page:

```text
X, Y + -den/-dan daha + صفة = X أكتر من Y:
Uçak trenden daha hızlı. = الطيارة أسرع من القطر.
Ahmet benden daha uzun. = أحمد أطول مني.
كلمة daha ممكن تتشال: Uçak trenden hızlı.
```

Clean spoken text (ttsClean) — generate from this:

```text
X, Y + -den, -dan daha + صفة = X أكتر من Y:
Uçak trenden daha hızlı. = الطيارة أسرع من القطر.
Ahmet benden daha uzun. = أحمد أطول مني.
كلمة daha ممكن تتشال: Uçak trenden hızlı.
```

- tzClipKey: `p1t7hi49bh` → `audio/egy1/p1t7hi49bh.mp3`
- Length: 175 chars raw / 176 clean
- Flags: Latin/target-language words mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

#### tr-L7-T2-S2-content — section "القاعدة / الأكتر = en"

Raw text exactly as on the page:

```text
en + صفة = أفعل حاجة:
en hızlı = الأسرع، en güzel = الأجمل، en iyi = الأحسن.
Türkiye’nin en büyük şehri İstanbul. = أكبر مدينة في تركيا إسطنبول.
Sınıfın en çalışkan öğrencisi Elif. = أشطر طالبة في الفصل أليف.
```

Clean spoken text (ttsClean) — generate from this:

```text
en + صفة = أفعل حاجة:
en hızlı = الأسرع، en güzel = الأجمل، en iyi = الأحسن.
Türkiye’nin en büyük şehri İstanbul. = أكبر مدينة في تركيا إسطنبول.
Sınıfın en çalışkan öğrencisi Elif. = أشطر طالبة في الفصل أليف.
```

- tzClipKey: `1jwbc57cs8y` → `audio/egy1/1jwbc57cs8y.mp3`
- Length: 208 chars raw / 208 clean
- Flags: Latin/target-language words mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

### Unit 7 · topic 3: سؤال بأدب: -ir misin?

- Sections: 1 · tables: 0 · example rows: 0 · explanation chars (content+note): 226

#### tr-L7-T3-S1-content — section "القاعدة / طلب مؤدب بالمضارع البسيط"

Raw text exactly as on the page:

```text
عشان تطلب حاجة بأدب: الفعل + -ir/-er + mi + نهاية الشخص:
Numaranı verir misin? = ممكن تديني رقمك؟
Bana yardım eder misiniz? = ممكن تساعدني (حضرتك)؟
Kapıyı açar mısın? = تفتح الباب لو سمحت؟
والإجابة: Tabii! / Tabii ki! = طبعاً!
```

Clean spoken text (ttsClean) — generate from this:

```text
عشان تطلب حاجة بأدب: الفعل + -ir, -er + mi + نهاية الشخص:
Numaranı verir misin? = ممكن تديني رقمك؟
Bana yardım eder misiniz? = ممكن تساعدني حضرتك؟
Kapıyı açar mısın? = تفتح الباب لو سمحت؟
والإجابة: Tabii!, Tabii ki! = طبعاً!
```

- tzClipKey: `6mwtrgt61c` → `audio/egy1/6mwtrgt61c.mp3`
- Length: 226 chars raw / 224 clean
- Flags: Latin/target-language words mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

### Unit 8 · topic 1: من إمتى؟ -den beri · -dir

- Sections: 2 · tables: 0 · example rows: 0 · explanation chars (content+note): 440

#### tr-L8-T1-S1-content — section "القاعدة / من وقت معيّن: -den beri"

Raw text exactly as on the page:

```text
بداية الوقت + -den/-dan beri (والفعل عادة بالمضارع المستمر):
Sabahtan beri çalışıyorum. = بشتغل من الصبح.
2020’den beri İstanbul’da oturuyorum. = ساكن في إسطنبول من 2020.
Ne zamandan beri? = من إمتى؟
```

Clean spoken text (ttsClean) — generate from this:

```text
بداية الوقت + -den, -dan beri والفعل عادة بالمضارع المستمر:
Sabahtan beri çalışıyorum. = بشتغل من الصبح.
2020’den beri İstanbul’da oturuyorum. = ساكن في إسطنبول من 2020.
Ne zamandan beri? = من إمتى؟
```

- tzClipKey: `1d8pn1gmkm2` → `audio/egy1/1d8pn1gmkm2.mp3`
- Length: 199 chars raw / 198 clean
- Flags: Latin/target-language words mixed in; contains digits; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

#### tr-L8-T1-S2-content — section "القاعدة / بقالي مدة: -dir"

Raw text exactly as on the page:

```text
المدة + -dır / -dir / -dur / -dür (وبعد الحروف القاسية -tır / -tir …):
İki yıldır Türkçe öğreniyorum. = بقالي سنتين بتعلم تركي.
Üç gündür hastayım. = بقالي 3 أيام عيان.
Bir saattir bekliyorum. = بقالي ساعة مستني.
Kaç yıldır? = بقالك كام سنة؟
```

Clean spoken text (ttsClean) — generate from this:

```text
المدة + -dır, -dir, -dur, -dür وبعد الحروف القاسية -tır, -tir:
İki yıldır Türkçe öğreniyorum. = بقالي سنتين بتعلم تركي.
Üç gündür hastayım. = بقالي 3 أيام عيان.
Bir saattir bekliyorum. = بقالي ساعة مستني.
Kaç yıldır? = بقالك كام سنة؟
```

- tzClipKey: `17y85pz8cnx` → `audio/egy1/17y85pz8cnx.mp3`
- Length: 241 chars raw / 233 clean
- Flags: Latin/target-language words mixed in; contains digits; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

### Unit 8 · topic 2: مراجعة الأزمنة

- Sections: 1 · tables: 1 · example rows: 1 · explanation chars (content+note): 208

#### tr-L8-T2-S1-content — section "المراجعة / الأزمنة اللي اتعلمتها في المستوى ده"

Raw text exactly as on the page:

```text
المضارع المستمر (دلوقتي): gidiyorum = أنا رايح
الماضي: gittim = رحت
المستقبل: gideceğim = هروح
المضارع البسيط (عادة / طلب): giderim = بروح عادة · gider misin? = تروح لو سمحت؟
الأمر: git / gidin · يلا: gidelim
```

Clean spoken text (ttsClean) — generate from this:

```text
المضارع المستمر دلوقتي: gidiyorum = أنا رايح
الماضي: gittim = رحت
المستقبل: gideceğim = هروح
المضارع البسيط عادة, طلب: giderim = بروح عادة · gider misin? = تروح لو سمحت؟
الأمر: git, gidin · يلا: gidelim
```

- tzClipKey: `16neeoezoey` → `audio/egy1/16neeoezoey.mp3`
- Length: 208 chars raw / 202 clean
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip); section also has 1 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

### Unit 8 · topic 3: كان: -di و -ydi

- Sections: 1 · tables: 0 · example rows: 0 · explanation chars (content+note): 252

#### tr-L8-T3-S1-content — section "القاعدة / كان / كانت مع الاسم والصفة"

Raw text exactly as on the page:

```text
عشان تقول «كان» مع اسم أو صفة: -dı / -di … (بعد حرف متحرك -ydı / -ydi):
Tatil harika ← Tatil harikaydı. = الإجازة كانت تحفة.
Hava sıcak ← Hava sıcaktı. = الجو كان حر.
Plajda ← Plajdaydık. = كنا على البلاج.
Evde değil ← Evde değildim. = ماكنتش في البيت.
```

Clean spoken text (ttsClean) — generate from this:

```text
عشان تقول «كان» مع اسم أو صفة: -dı, -di, بعد حرف متحرك -ydı, -ydi:
Tatil harika ← Tatil harikaydı. = الإجازة كانت تحفة.
Hava sıcak ← Hava sıcaktı. = الجو كان حر.
Plajda ← Plajdaydık. = كنا على البلاج.
Evde değil ← Evde değildim. = ماكنتش في البيت.
```

- tzClipKey: `dglqkih2kd` → `audio/egy1/dglqkih2kd.mp3`
- Length: 252 chars raw / 247 clean
- Flags: Latin/target-language words mixed in; multi-line/list; long for one clip (252 chars); symbols (✔/✗/→/=) — check Kore reading

## Japanese — الياباني

### Lesson 1 · topic 1: إزاي اليابانيين بيكتبوا؟

- Sections: 2 · tables: 0 · example rows: 3 · explanation chars (content+note): 644

#### ja-L1-T1-S1-content — section "الفكرة / ثلاث طرق كتابة مع بعض"

Raw text exactly as on the page:

```text
الياباني بيتكتب بـ 3 أنظمة في نفس الجملة:
① الهيراغانا (ひらがな): للكلمات اليابانية، ولآخر الأفعال والأدوات.
② الكاتاكانا (カタカナ): للكلمات الأجنبية والأسماء، زي コーヒー (قهوة).
③ الكانجي (漢字): رموز أصلها صيني وليها معنى، زي 人 (شخص). هنتعلمها شوية شوية مع الدروس.

كل حرف كانا = مقطع صوتي كامل (كا، كي، كو…) مش حرف لوحده زي العربي.
```

Clean spoken text (ttsClean) — generate from this:

```text
الياباني بيتكتب بـ 3 أنظمة في نفس الجملة:
① الهيراغانا ひらがな: للكلمات اليابانية، ولآخر الأفعال والأدوات.
② الكاتاكانا カタカナ: للكلمات الأجنبية والأسماء، زي コーヒー قهوة.
③ الكانجي 漢字: رموز أصلها صيني وليها معنى، زي 人 شخص. هنتعلمها شوية شوية مع الدروس. كل حرف كانا = مقطع صوتي كامل كا، كي، كو, مش حرف لوحده زي العربي.
```

- tzClipKey: `ngqz6aa22q` → `audio/egy1/ngqz6aa22q.mp3`
- Length: 323 chars raw / 310 clean
- Flags: Japanese script mixed in; contains digits; multi-line/list; long for one clip (323 chars); section also has 3 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

#### ja-L1-T1-S2-content — section "النطق / علامات صغيرة بتغيّر الصوت"

Raw text exactly as on the page:

```text
• الشَّرطة (ー) في الكاتاكانا بتطوّل الصوت اللي قبلها: コーヒー = كووهيي.
• っ الصغيرة بتشدّد الحرف اللي بعدها: きって (kitte) = طابع بوستة.
• العلامتين ( ゛) بيقلبوا الصوت: か ka ← が ga، さ sa ← ざ za، た ta ← だ da، は ha ← ば ba.
• الدايرة ( ゜) على حروف は بتقلبها p: ぱ pa.
• ゃ ゅ ょ الصغيرين بيتلزقوا في الحرف اللي قبلهم: き + ゃ = きゃ kya.
```

Clean spoken text (ttsClean) — generate from this:

```text
• الشَّرطة ー في الكاتاكانا بتطوّل الصوت اللي قبلها: コーヒー = كووهيي.
• っ الصغيرة بتشدّد الحرف اللي بعدها: きって kitte = طابع بوستة.
• العلامتين ゛ بيقلبوا الصوت: か ka ← が ga، さ sa ← ざ za، た ta ← だ da، は ha ← ば ba.
• الدايرة ゜ على حروف は بتقلبها p: ぱ pa.
• ゃ ゅ ょ الصغيرين بيتلزقوا في الحرف اللي قبلهم: き + ゃ = きゃ kya.
```

- tzClipKey: `128k370ogly` → `audio/egy1/128k370ogly.mp3`
- Length: 321 chars raw / 311 clean
- Flags: Latin/target-language words mixed in; Japanese script mixed in; multi-line/list; long for one clip (321 chars); symbols (✔/✗/→/=) — check Kore reading

### Lesson 2 · topic 1: الرسمي والعادي

- Sections: 2 · tables: 1 · example rows: 0 · explanation chars (content+note): 225

#### ja-L2-T1-S1-content — section "القاعدة / نفس التحية بشكلين"

Raw text exactly as on the page:

```text
في الياباني فيه كلام رسمي (مؤدب) وكلام عادي (مع الصحاب والعيلة).
الرسمي غالباً أطول وبيخلص بـ ございます أو なさい:
```

Clean spoken text (ttsClean) — generate from this:

```text
في الياباني فيه كلام رسمي مؤدب وكلام عادي مع الصحاب والعيلة.
الرسمي غالباً أطول وبيخلص بـ ございます أو なさい:
```

- tzClipKey: `20fawae8utg` → `audio/egy1/20fawae8utg.mp3`
- Length: 107 chars raw / 103 clean
- Flags: Japanese script mixed in; multi-line/list; section also has a table (visual, not in clip)

#### ja-L2-T1-S2-content — section "نصيحة / لو مش متأكد: استخدم الرسمي"

Raw text exactly as on the page:

```text
مع المدير، الزباين، الناس اللي لسه عارفهم، أو أي حد أكبر منك: قول الرسمي دايماً.
العادي بس مع الصحاب المقربين والعيلة.
```

Clean spoken text (ttsClean) — generate from this:

```text
مع المدير، الزباين، الناس اللي لسه عارفهم، أو أي حد أكبر منك: قول الرسمي دايماً.
العادي بس مع الصحاب المقربين والعيلة.
```

- tzClipKey: `1dl5j9xekq4` → `audio/egy1/1dl5j9xekq4.mp3`
- Length: 118 chars raw / 118 clean
- Flags: multi-line/list

### Lesson 2 · topic 2: すみません: كلمة بتلات معاني

- Sections: 2 · tables: 0 · example rows: 2 · explanation chars (content+note): 253

#### ja-L2-T2-S1-content — section "القاعدة / كلمة واحدة في مواقف كتير"

Raw text exactly as on the page:

```text
すみません من أكتر الكلمات استخداماً في اليابان:
① آسف: لما تغلط في حد.
② لو سمحت: لما تنادي على حد، زي الجرسون.
③ شكراً: لما حد يعمل لك حاجة تعبته، زي ما يرجّع لك حاجة وقعت منك.
```

Clean spoken text (ttsClean) — generate from this:

```text
すみません من أكتر الكلمات استخداماً في اليابان:
① آسف: لما تغلط في حد.
② لو سمحت: لما تنادي على حد، زي الجرسون.
③ شكراً: لما حد يعمل لك حاجة تعبته، زي ما يرجّع لك حاجة وقعت منك.
```

- tzClipKey: `1bjbw5fgelp` → `audio/egy1/1bjbw5fgelp.mp3`
- Length: 173 chars raw / 173 clean
- Flags: Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip)

#### ja-L2-T2-S2-content — section "الرد / لما حد يشكرك"

Raw text exactly as on the page:

```text
لو حد قال لك ありがとうございます، ترد بـ いいえ (العفو).
ولما تدّي حد حاجة تقول どうぞ (اتفضل).
```

Clean spoken text (ttsClean) — generate from this:

```text
لو حد قال لك ありがとうございます، ترد بـ いいえ العفو.
ولما تدّي حد حاجة تقول どうぞ اتفضل.
```

- tzClipKey: `k7rn1u8inh` → `audio/egy1/k7rn1u8inh.mp3`
- Length: 80 chars raw / 76 clean
- Flags: Japanese script mixed in; multi-line/list

### Lesson 3 · topic 1: الفعل المؤدب: 〜ます و 〜ません

- Sections: 2 · tables: 1 · example rows: 2 · explanation chars (content+note): 235

#### ja-L3-T1-S1-content — section "القاعدة / الإثبات والنفي والسؤال"

Raw text exactly as on the page:

```text
الأفعال المؤدبة بتخلص بـ ます. عشان تنفي، غيّر ます لـ ません.
وعشان تسأل، زوّد か في الآخر (زي علامة الاستفهام).
```

Clean spoken text (ttsClean) — generate from this:

```text
الأفعال المؤدبة بتخلص بـ ます. عشان تنفي، غيّر ます لـ ません.
وعشان تسأل، زوّد か في الآخر زي علامة الاستفهام.
```

- tzClipKey: `qdke1jl197` → `audio/egy1/qdke1jl197.mp3`
- Length: 105 chars raw / 103 clean
- Flags: Japanese script mixed in; multi-line/list; section also has a table (visual, not in clip)

#### ja-L3-T1-S2-content — section "الرد / إزاي ترد"

Raw text exactly as on the page:

```text
• أيوه: はい、わかります。 / はい、できます。
• شوية: はい、少し。
• لأ: すみません。わかりません。

لاحظ: في الياباني الضمير (أنا، إنت) غالباً بيتشال لما يكون مفهوم.
```

Clean spoken text (ttsClean) — generate from this:

```text
• أيوه: はい、わかります。, はい、できます。
• شوية: はい、少し。
• لأ: すみません。わかりません。 لاحظ: في الياباني الضمير أنا، إنت غالباً بيتشال لما يكون مفهوم.
```

- tzClipKey: `146aiwnbhhq` → `audio/egy1/146aiwnbhhq.mp3`
- Length: 130 chars raw / 126 clean
- Flags: Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip)

### Lesson 3 · topic 2: إزاي تسأل عن اسم حاجة

- Sections: 2 · tables: 0 · example rows: 2 · explanation chars (content+note): 268

#### ja-L3-T2-S1-content — section "القاعدة / السؤال"

Raw text exactly as on the page:

```text
عشان تعرف الكلمة اليابانية لحاجة:
• これは、日本語で何ですか？ = ده بالياباني اسمه إيه؟
• 〜は、日本語で何と言いますか？ = ... بيتقال إزاي بالياباني؟

は (بتتنطق wa) = أداة الموضوع، بتيجي بعد الحاجة اللي بتتكلم عنها.
日本語で = بالياباني.
```

Clean spoken text (ttsClean) — generate from this:

```text
عشان تعرف الكلمة اليابانية لحاجة:
• これは、日本語で何ですか？ = ده بالياباني اسمه إيه؟
• 〜は、日本語で何と言いますか？ =, بيتقال إزاي بالياباني؟ は بتتنطق wa = أداة الموضوع، بتيجي بعد الحاجة اللي بتتكلم عنها.
日本語で = بالياباني.
```

- tzClipKey: `akcyazrekp` → `audio/egy1/akcyazrekp.mp3`
- Length: 205 chars raw / 199 clean
- Flags: Latin/target-language words mixed in; Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

#### ja-L3-T2-S2-content — section "الرد / 〜です"

Raw text exactly as on the page:

```text
الإجابة بتكون: الكلمة + です (يعني «هو / هي»).
スマホです = ده موبايل.
```

Clean spoken text (ttsClean) — generate from this:

```text
الإجابة بتكون: الكلمة + です يعني «هو, هي».
スマホです = ده موبايل.
```

- tzClipKey: `1jxfaxa43ic` → `audio/egy1/1jxfaxa43ic.mp3`
- Length: 63 chars raw / 60 clean
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

### Lesson 3 · topic 3: الطلب المؤدب: 〜てください

- Sections: 1 · tables: 0 · example rows: 4 · explanation chars (content+note): 62

#### ja-L3-T3-S1-content — section "القاعدة / لما حد يطلب منك حاجة"

Raw text exactly as on the page:

```text
〜てください = من فضلك ...
هتسمعها كتير في المكاتب والأماكن الرسمية:
```

Clean spoken text (ttsClean) — generate from this:

```text
〜てください = من فضلك, هتسمعها كتير في المكاتب والأماكن الرسمية:
```

- tzClipKey: `2ajqokjn455` → `audio/egy1/2ajqokjn455.mp3`
- Length: 62 chars raw / 59 clean
- Flags: Japanese script mixed in; multi-line/list; section also has 4 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

### Lesson 4 · topic 1: N です و N1 は N2 です

- Sections: 2 · tables: 0 · example rows: 2 · explanation chars (content+note): 291

#### ja-L4-T1-S1-content — section "القاعدة / إزاي تقول اسمك"

Raw text exactly as on the page:

```text
です بتيجي بعد الاسم عشان تعمل جملة: トンです = أنا تون.
N1 は N2 です = N1 هو N2:
私はマルシアです = أنا مارسيا.

は (بتتنطق wa) = أداة بتوضح الموضوع اللي هتتكلم عنه.
في التعارف بيقولوا «トンです» من غير 私، لأن مفهوم إنك بتتكلم عن نفسك.
```

Clean spoken text (ttsClean) — generate from this:

```text
です بتيجي بعد الاسم عشان تعمل جملة: トンです = أنا تون.
N1 は N2 です = N1 هو N2:
私はマルシアです = أنا مارسيا. は بتتنطق wa = أداة بتوضح الموضوع اللي هتتكلم عنه.
في التعارف بيقولوا «トンです» من غير 私، لأن مفهوم إنك بتتكلم عن نفسك.
```

- tzClipKey: `2fhv1zoexx7` → `audio/egy1/2fhv1zoexx7.mp3`
- Length: 215 chars raw / 212 clean
- Flags: Latin/target-language words mixed in; Japanese script mixed in; contains digits; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

#### ja-L4-T1-S2-content — section "البلد / 〜から来ました"

Raw text exactly as on the page:

```text
から = من. 来ました = جيت.
エジプトから来ました = أنا جاي من مصر.
احفظها كجملة واحدة دلوقتي.
```

Clean spoken text (ttsClean) — generate from this:

```text
から = من. 来ました = جيت.
エジプトから来ました = أنا جاي من مصر.
احفظها كجملة واحدة دلوقتي.
```

- tzClipKey: `28br5tafaje` → `audio/egy1/28br5tafaje.mp3`
- Length: 76 chars raw / 76 clean
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

### Lesson 4 · topic 2: السؤال: 〜は？ و 〜か？

- Sections: 2 · tables: 0 · example rows: 0 · explanation chars (content+note): 312

#### ja-L4-T2-S1-content — section "القاعدة / سؤال قصير بـ は؟"

Raw text exactly as on the page:

```text
تقدر تسأل عن موضوع بس بـ «は؟» وصوتك طالع لفوق:
お名前は？ = اسمك؟
ご出身は？ = منين؟
チャンさんは？ = وإنتي يا تشان؟

お / ご قبل الكلمة بيخلّوها أكثر أدباً.
```

Clean spoken text (ttsClean) — generate from this:

```text
تقدر تسأل عن موضوع بس بـ «は؟» وصوتك طالع لفوق:
お名前は？ = اسمك؟
ご出身は？ = منين؟
チャンさんは？ = وإنتي يا تشان؟ お, ご قبل الكلمة بيخلّوها أكثر أدباً.
```

- tzClipKey: `1rr3u219ua3` → `audio/egy1/1rr3u219ua3.mp3`
- Length: 138 chars raw / 136 clean
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

#### ja-L4-T2-S2-content — section "القاعدة / سؤال بـ か"

Raw text exactly as on the page:

```text
أي جملة تنتهي بـ です، زوّد か تبقى سؤال:
友だちです (إحنا صحاب) ← 友だちですか？ (إنتم صحاب؟)

ملاحظة: كلمة あなた (إنت) نادراً ما بتتقال. قول اسم الشخص + さん بدلها.
وさん متقولهاش على اسمك إنت.
```

Clean spoken text (ttsClean) — generate from this:

```text
أي جملة تنتهي بـ です، زوّد か تبقى سؤال:
友だちです إحنا صحاب ← 友だちですか？ إنتم صحاب؟ ملاحظة: كلمة あなた إنت نادراً ما بتتقال. قول اسم الشخص + さん بدلها.
وさん متقولهاش على اسمك إنت.
```

- tzClipKey: `11xigqglils` → `audio/egy1/11xigqglils.mp3`
- Length: 174 chars raw / 167 clean
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

### Lesson 4 · topic 3: も و じゃないです

- Sections: 2 · tables: 0 · example rows: 2 · explanation chars (content+note): 217

#### ja-L4-T3-S1-content — section "القاعدة / も = كمان"

Raw text exactly as on the page:

```text
も بتيجي مكان は لما تقول «كمان»:
私もベトナムです = أنا كمان من فيتنام.
وجملة قصيرة: 私もです = وأنا كمان.
```

Clean spoken text (ttsClean) — generate from this:

```text
も بتيجي مكان は لما تقول «كمان»:
私もベトナムです = أنا كمان من فيتنام.
وجملة قصيرة: 私もです = وأنا كمان.
```

- tzClipKey: `176d4wfbzx2` → `audio/egy1/176d4wfbzx2.mp3`
- Length: 93 chars raw / 93 clean
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

#### ja-L4-T3-S2-content — section "القاعدة / النفي: じゃないです"

Raw text exactly as on the page:

```text
عشان تنفي جملة بـ です، غيّرها لـ じゃないです:
ベトナムです ← ベトナムじゃないです (مش من فيتنام).
في الكتابة بتبقى ではないです، وفيه شكل تاني: じゃありません.
```

Clean spoken text (ttsClean) — generate from this:

```text
عشان تنفي جملة بـ です، غيّرها لـ じゃないです:
ベトナムです ← ベトナムじゃないです مش من فيتنام.
في الكتابة بتبقى ではないです، وفيه شكل تاني: じゃありません.
```

- tzClipKey: `1mtoudvy7ed` → `audio/egy1/1mtoudvy7ed.mp3`
- Length: 124 chars raw / 122 clean
- Flags: Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

### Lesson 5 · topic 1: N1 と N2: و

- Sections: 2 · tables: 0 · example rows: 1 · explanation chars (content+note): 200

#### ja-L5-T1-S1-content — section "القاعدة / と بتربط الأسماء"

Raw text exactly as on the page:

```text
と = و، بس بين الأسماء:
夫と子どもです = ده جوزي وابني.
父と母と姉です = ده أبويا وأمي وأختي.
```

Clean spoken text (ttsClean) — generate from this:

```text
と = و، بس بين الأسماء:
夫と子どもです = ده جوزي وابني.
父と母と姉です = ده أبويا وأمي وأختي.
```

- tzClipKey: `1p27erz22ac` → `audio/egy1/1p27erz22ac.mp3`
- Length: 78 chars raw / 78 clean
- Flags: Japanese script mixed in; multi-line/list; section also has 1 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

#### ja-L5-T1-S2-content — section "مهم / عيلتك وعيلة غيرك"

Raw text exactly as on the page:

```text
في الياباني بتقول على عيلتك كلام متواضع (父، 母)، وعلى عيلة غيرك كلام محترم (お父さん، お母さん).
في الدرس ده بنتعلم كلام عيلتك انت.
```

Clean spoken text (ttsClean) — generate from this:

```text
في الياباني بتقول على عيلتك كلام متواضع 父، 母، وعلى عيلة غيرك كلام محترم お父さん، お母さん.
في الدرس ده بنتعلم كلام عيلتك انت.
```

- tzClipKey: `23h6238rqnu` → `audio/egy1/23h6238rqnu.mp3`
- Length: 122 chars raw / 118 clean
- Flags: Japanese script mixed in; multi-line/list

### Lesson 5 · topic 2: السؤال بكلمة استفهام + ですか

- Sections: 2 · tables: 0 · example rows: 4 · explanation chars (content+note): 226

#### ja-L5-T2-S1-content — section "القاعدة / كلمات الاستفهام"

Raw text exactly as on the page:

```text
حط كلمة الاستفهام + ですか؟:
何歳ですか？ = عندك كام سنة؟
だれですか？ = مين؟
どこですか？ = فين؟

おいくつですか؟ أكتر أدباً لما تسأل عن السن.
مع الصحاب تقدر تقول 何歳？ بس.
```

Clean spoken text (ttsClean) — generate from this:

```text
حط كلمة الاستفهام + ですか؟:
何歳ですか？ = عندك كام سنة؟
だれですか？ = مين؟
どこですか？ = فين؟ おいくつですか؟ أكتر أدباً لما تسأل عن السن.
مع الصحاب تقدر تقول 何歳？ بس.
```

- tzClipKey: `13o2d42wp5k` → `audio/egy1/13o2d42wp5k.mp3`
- Length: 143 chars raw / 142 clean
- Flags: Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

#### ja-L5-T2-S2-content — section "السكن / 〜に住んでいます"

Raw text exactly as on the page:

```text
المكان + に住んでいます = ساكن في ...
والسؤال: どこに住んでいますか？ = ساكن فين؟
احفظها كجملة واحدة.
```

Clean spoken text (ttsClean) — generate from this:

```text
المكان + に住んでいます = ساكن في, والسؤال: どこに住んでいますか？ = ساكن فين؟
احفظها كجملة واحدة.
```

- tzClipKey: `ean0oh2lv5` → `audio/egy1/ean0oh2lv5.mp3`
- Length: 83 chars raw / 80 clean
- Flags: Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

### Lesson 5 · topic 3: N1 の N2: بتاع

- Sections: 1 · tables: 0 · example rows: 2 · explanation chars (content+note): 161

#### ja-L5-T3-S1-content — section "القاعدة / の بتربط اسمين"

Raw text exactly as on the page:

```text
の بتخلّي الاسم الأول يوصف التاني (زي «بتاع» أو الإضافة في العربي):
私の母 = أمي (أم أنا)
姉の子ども = ابن أختي
ペットのジョン = جون، الحيوان الأليف بتاعي
日本語の先生 = مدرس الياباني
```

Clean spoken text (ttsClean) — generate from this:

```text
の بتخلّي الاسم الأول يوصف التاني زي «بتاع» أو الإضافة في العربي:
私の母 = أمي أم أنا
姉の子ども = ابن أختي
ペットのジョン = جون، الحيوان الأليف بتاعي
日本語の先生 = مدرس الياباني
```

- tzClipKey: `15z8nr9g2hy` → `audio/egy1/15z8nr9g2hy.mp3`
- Length: 161 chars raw / 157 clean
- Flags: Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

### Lesson 6 · topic 1: N が好きです

- Sections: 2 · tables: 0 · example rows: 3 · explanation chars (content+note): 272

#### ja-L6-T1-S1-content — section "القاعدة / إزاي تقول بتحب إيه"

Raw text exactly as on the page:

```text
الحاجة + が好きです = بحب ...
الحاجة + は好きじゃないです = مش بحب ...
السؤال: 〜、好きですか？ (بتحب ...؟) و 何が好きですか？ (بتحب إيه؟)

لاحظ: مع النفي غالباً بيتغيّر が لـ は.
```

Clean spoken text (ttsClean) — generate from this:

```text
الحاجة + が好きです = بحب, الحاجة + は好きじゃないです = مش بحب, السؤال: 〜、好きですか？ بتحب, ؟ و 何が好きですか？ بتحب إيه؟ لاحظ: مع النفي غالباً بيتغيّر が لـ は.
```

- tzClipKey: `19rzrz15pfb` → `audio/egy1/19rzrz15pfb.mp3`
- Length: 147 chars raw / 134 clean
- Flags: Japanese script mixed in; multi-line/list; section also has 3 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

#### ja-L6-T1-S2-content — section "الأدب / 〜は、ちょっと…"

Raw text exactly as on the page:

```text
اليابانيين نادراً يقولوا «لأ» مباشرة.
لو مش بتحب حاجة قول: 〜は、ちょっと… وسيب الجملة من غير ما تكمّلها. معناها «مش أوي» بشكل مؤدب.
```

Clean spoken text (ttsClean) — generate from this:

```text
اليابانيين نادراً يقولوا «لأ» مباشرة.
لو مش بتحب حاجة قول: 〜は、ちょっと, وسيب الجملة من غير ما تكمّلها. معناها «مش أوي» بشكل مؤدب.
```

- tzClipKey: `5jhu7maea6` → `audio/egy1/5jhu7maea6.mp3`
- Length: 125 chars raw / 125 clean
- Flags: Japanese script mixed in; multi-line/list

### Lesson 6 · topic 2: تقبل أو ترفض مشروب

- Sections: 2 · tables: 0 · example rows: 3 · explanation chars (content+note): 245

#### ja-L6-T2-S1-content — section "القاعدة / لما حد يعزم عليك"

Raw text exactly as on the page:

```text
السؤال المؤدب: お茶、飲みますか？ (تشرب شاي؟)
مع الصحاب: 飲む？ (الشكل العادي للفعل).

تقبل: はい、お願いします。
ترفض: いえ、けっこうです。
تختار: じゃあ、コーヒー、お願いします。
```

Clean spoken text (ttsClean) — generate from this:

```text
السؤال المؤدب: お茶、飲みますか？ تشرب شاي؟
مع الصحاب: 飲む？ الشكل العادي للفعل. تقبل: はい、お願いします。
ترفض: いえ、けっこうです。
تختار: じゃあ、コーヒー、お願いします。
```

- tzClipKey: `1qhmikus4cn` → `audio/egy1/1qhmikus4cn.mp3`
- Length: 132 chars raw / 127 clean
- Flags: Japanese script mixed in; multi-line/list; section also has 3 example rows (not in clip)

#### ja-L6-T2-S2-content — section "نصيحة / لو مش بتشرب كحول"

Raw text exactly as on the page:

```text
في اليابان بيعزموا بالبيرة والساكي كتير في الحفلات. تقدر ترفض بأدب: いえ、けっこうです。 أو تطلب حاجة تانية: じゃあ、お茶、お願いします。
```

Clean spoken text (ttsClean) — generate from this:

```text
في اليابان بيعزموا بالبيرة والساكي كتير في الحفلات. تقدر ترفض بأدب: いえ、けっこうです。 أو تطلب حاجة تانية: じゃあ、お茶、お願いします。
```

- tzClipKey: `1eaaj0qpymf` → `audio/egy1/1eaaj0qpymf.mp3`
- Length: 113 chars raw / 113 clean
- Flags: Japanese script mixed in

### Lesson 6 · topic 3: N を V ます: الفعل والمفعول

- Sections: 2 · tables: 0 · example rows: 2 · explanation chars (content+note): 299

#### ja-L6-T3-S1-content — section "القاعدة / ترتيب الجملة"

Raw text exactly as on the page:

```text
في الياباني الفعل بييجي في الآخر دايماً:
パンを食べます = باكل عيش (عيش + を + آكل).
を (بتتنطق o) = أداة المفعول.
في السؤال غالباً بيشيلوا を: 何、食べますか？

النفي: ます ← ません: 食べません (مش باكل).
وفي الكلام بتسمع كمان: 食べないです.
```

Clean spoken text (ttsClean) — generate from this:

```text
في الياباني الفعل بييجي في الآخر دايماً:
パンを食べます = باكل عيش عيش + を + آكل.
を بتتنطق o = أداة المفعول.
في السؤال غالباً بيشيلوا を: 何、食べますか？ النفي: ます ← ません: 食べません مش باكل.
وفي الكلام بتسمع كمان: 食べないです.
```

- tzClipKey: `y3dlokwy5w` → `audio/egy1/y3dlokwy5w.mp3`
- Length: 208 chars raw / 201 clean
- Flags: Latin/target-language words mixed in; Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

#### ja-L6-T3-S2-content — section "كام مرة؟ / いつも · よく · あまり"

Raw text exactly as on the page:

```text
いつも = دايماً
よく = كتير
あまり + ません = نادراً (لازم معاها نفي)
朝ご飯は、あまり食べません = نادراً لما بفطر.
```

Clean spoken text (ttsClean) — generate from this:

```text
いつも = دايماً
よく = كتير
あまり + ません = نادراً لازم معاها نفي
朝ご飯は、あまり食べません = نادراً لما بفطر.
```

- tzClipKey: `1zd648y53h2` → `audio/egy1/1zd648y53h2.mp3`
- Length: 91 chars raw / 89 clean
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

### Lesson 7 · topic 1: إزاي تطلب: 〜ください / 〜お願いします

- Sections: 2 · tables: 0 · example rows: 2 · explanation chars (content+note): 271

#### ja-L7-T1-S1-content — section "القاعدة / الطلب"

Raw text exactly as on the page:

```text
الحاجة + ください = ... لو سمحت.
الحاجة + お願いします = نفس المعنى بس أكتر أدباً.
مش لازم تقول «عايز». ده لوحده كفاية:
これ、ください = ده لو سمحت (وانت بتشاور على المنيو).
```

Clean spoken text (ttsClean) — generate from this:

```text
الحاجة + ください =, لو سمحت.
الحاجة + お願いします = نفس المعنى بس أكتر أدباً.
مش لازم تقول «عايز». ده لوحده كفاية:
これ、ください = ده لو سمحت وانت بتشاور على المنيو.
```

- tzClipKey: `a8y57cc0dc` → `audio/egy1/a8y57cc0dc.mp3`
- Length: 156 chars raw / 151 clean
- Flags: Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

#### ja-L7-T1-S2-content — section "الموظف / كلام هتسمعه في المحل"

Raw text exactly as on the page:

```text
الموظفين بيتكلموا بأدب زيادة (敬語):
いらっしゃいませ = أهلاً وسهلاً.
こちらでおめしあがりですか？ = هتاكل هنا؟ ← ترد: はい、ここで / いえ、テイクアウトで.
```

Clean spoken text (ttsClean) — generate from this:

```text
الموظفين بيتكلموا بأدب زيادة 敬語:
いらっしゃいませ = أهلاً وسهلاً.
こちらでおめしあがりですか？ = هتاكل هنا؟ ← ترد: はい、ここで, いえ、テイクアウトで.
```

- tzClipKey: `149dr21j6ja` → `audio/egy1/149dr21j6ja.mp3`
- Length: 115 chars raw / 112 clean
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

### Lesson 7 · topic 2: 〜にします: هاخد ...

- Sections: 1 · tables: 0 · example rows: 2 · explanation chars (content+note): 129

#### ja-L7-T2-S1-content — section "القاعدة / قرارك"

Raw text exactly as on the page:

```text
السؤال: 何にしますか？ = هتاخد إيه؟
الرد: الحاجة + にします = هاخد ...
私は、うどんにします = أنا هاخد أودون.
じゃあ、私もカレーにします = طيب، أنا كمان هاخد كاري.
```

Clean spoken text (ttsClean) — generate from this:

```text
السؤال: 何にしますか？ = هتاخد إيه؟
الرد: الحاجة + にします = هاخد, 私は、うどんにします = أنا هاخد أودون.
じゃあ、私もカレーにします = طيب، أنا كمان هاخد كاري.
```

- tzClipKey: `qtkfwyj3pf` → `audio/egy1/qtkfwyj3pf.mp3`
- Length: 129 chars raw / 126 clean
- Flags: Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

### Lesson 7 · topic 3: العدّ: ひとつ、ふたつ…

- Sections: 2 · tables: 1 · example rows: 1 · explanation chars (content+note): 148

#### ja-L7-T3-S1-content — section "القاعدة / أرقام العدّ اليابانية"

Raw text exactly as on the page:

```text
لما تعدّ حاجات (أكل، مشروبات، أشياء) بيستخدموا أرقام خاصة:
```

Clean spoken text (ttsClean) — generate from this:

```text
لما تعدّ حاجات أكل، مشروبات، أشياء بيستخدموا أرقام خاصة:
```

- tzClipKey: `25m6lysrh82` → `audio/egy1/25m6lysrh82.mp3`
- Length: 58 chars raw / 56 clean
- Flags: section also has a table (visual, not in clip)

#### ja-L7-T3-S2-content — section "الترتيب / الحاجة + العدد"

Raw text exactly as on the page:

```text
الحاجة الأول وبعدين العدد:
生ビール、みっつ = تلات بيرة.
وعشان تسأل عن حاجة: 〜、ありますか？ = عندكم ...؟
```

Clean spoken text (ttsClean) — generate from this:

```text
الحاجة الأول وبعدين العدد:
生ビール、みっつ = تلات بيرة.
وعشان تسأل عن حاجة: 〜、ありますか？ = عندكم, ؟
```

- tzClipKey: `74nym8y71g` → `audio/egy1/74nym8y71g.mp3`
- Length: 90 chars raw / 88 clean
- Flags: Japanese script mixed in; multi-line/list; section also has 1 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

### Lesson 8 · topic 1: ここは N です و N に N があります

- Sections: 2 · tables: 0 · example rows: 3 · explanation chars (content+note): 293

#### ja-L8-T1-S1-content — section "القاعدة / لما حد يفرّجك على مكان"

Raw text exactly as on the page:

```text
ここは〜です = هنا ... / ده ...:
ここは台所です = ده المطبخ.

المكان + に + الحاجة + があります = في المكان فيه ...:
1階に部屋が4つあります = في الدور الأول فيه 4 أوض.
近くに公園があります = فيه حديقة قريبة.
```

Clean spoken text (ttsClean) — generate from this:

```text
ここは〜です = هنا, ده:
ここは台所です = ده المطبخ. المكان + に + الحاجة + があります = في المكان فيه:
1階に部屋が4つあります = في الدور الأول فيه 4 أوض.
近くに公園があります = فيه حديقة قريبة.
```

- tzClipKey: `15lz39grq2s` → `audio/egy1/15lz39grq2s.mp3`
- Length: 168 chars raw / 154 clean
- Flags: Japanese script mixed in; contains digits; multi-line/list; section also has 1 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

#### ja-L8-T1-S2-content — section "القاعدة / فيه ... ؟"

Raw text exactly as on the page:

```text
السؤال: 〜はありますか？ = فيه ...؟
أيوه: はい、あります。
لأ: いいえ、ありません。 أو في الكلام: ないです。

ملاحظة: あります للحاجات بس (مش للناس والحيوانات).
```

Clean spoken text (ttsClean) — generate from this:

```text
السؤال: 〜はありますか？ = فيه, ؟
أيوه: はい、あります。
لأ: いいえ、ありません。 أو في الكلام: ないです。 ملاحظة: あります للحاجات بس مش للناس والحيوانات.
```

- tzClipKey: `detr5k2yh2` → `audio/egy1/detr5k2yh2.mp3`
- Length: 125 chars raw / 120 clean
- Flags: Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

### Lesson 8 · topic 2: الصفات: い و な

- Sections: 3 · tables: 1 · example rows: 0 · explanation chars (content+note): 332

#### ja-L8-T2-S1-content — section "القاعدة / نوعين صفات"

Raw text exactly as on the page:

```text
في الياباني نوعين صفات:
① صفات い: بتخلص بـ い زي 広い، 古い، 大きい.
② صفات な: زي きれい، 静か.
الاتنين بيتقالوا عادي + です: 広いです، 静かです.
```

Clean spoken text (ttsClean) — generate from this:

```text
في الياباني نوعين صفات:
① صفات い: بتخلص بـ い زي 広い، 古い، 大きい.
② صفات な: زي きれい، 静か.
الاتنين بيتقالوا عادي + です: 広いです، 静かです.
```

- tzClipKey: `20hkfmb9pb5` → `audio/egy1/20hkfmb9pb5.mp3`
- Length: 122 chars raw / 122 clean
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

#### ja-L8-T2-S2-content — section "النفي / إزاي تنفي"

Raw text exactly as on the page:

```text
• صفات い: شيل い وحط くないです: 広い ← 広くないです، 大きい ← 大きくないです.
• صفات な: حط じゃないです: 静か ← 静かじゃないです.
• استثناء: いい ← よくないです.
```

Clean spoken text (ttsClean) — generate from this:

```text
• صفات い: شيل い وحط くないです: 広い ← 広くないです، 大きい ← 大きくないです.
• صفات な: حط じゃないです: 静か ← 静かじゃないです.
• استثناء: いい ← よくないです.
```

- tzClipKey: `1rfx98oe0j1` → `audio/egy1/1rfx98oe0j1.mp3`
- Length: 114 chars raw / 114 clean
- Flags: Japanese script mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

#### ja-L8-T2-S3-content — section "كلمات مساعدة / とても · ちょっと · でも"

Raw text exactly as on the page:

```text
とても = جداً، ちょっと = شوية، でも = بس (في أول الجملة التانية):
ちょっと古いです。でも、広いです = قديم شوية، بس واسع.
```

Clean spoken text (ttsClean) — generate from this:

```text
とても = جداً، ちょっと = شوية، でも = بس في أول الجملة التانية:
ちょっと古いです。でも、広いです = قديم شوية، بس واسع.
```

- tzClipKey: `1ect4m10u2h` → `audio/egy1/1ect4m10u2h.mp3`
- Length: 96 chars raw / 94 clean
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

### Lesson 9 · topic 1: في المكان + で + الفعل

- Sections: 1 · tables: 0 · example rows: 1 · explanation chars (content+note): 183

#### ja-L9-T1-S1-content — section "القاعدة / で = في (مكان بيحصل فيه حاجة)"

Raw text exactly as on the page:

```text
المكان + で + الفعل = بنعمل الحاجة دي في المكان ده:
ここでお茶をいれます = بنعمل الشاي هنا.
食堂でご飯を食べます = بناكل في الكافتيريا.

خلي بالك: で مع الأفعال (حاجة بتحصل)، و に مع あります/います (حاجة موجودة).
```

Clean spoken text (ttsClean) — generate from this:

```text
المكان + で + الفعل = بنعمل الحاجة دي في المكان ده:
ここでお茶をいれます = بنعمل الشاي هنا.
食堂でご飯を食べます = بناكل في الكافتيريا. خلي بالك: で مع الأفعال حاجة بتحصل، و に مع あります, います حاجة موجودة.
```

- tzClipKey: `2a3tq5qfn4e` → `audio/egy1/2a3tq5qfn4e.mp3`
- Length: 183 chars raw / 179 clean
- Flags: Japanese script mixed in; multi-line/list; section also has 1 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

### Lesson 9 · topic 2: います و あります

- Sections: 1 · tables: 1 · example rows: 0 · explanation chars (content+note): 163

#### ja-L9-T2-S1-content — section "القاعدة / الفرق المهم"

Raw text exactly as on the page:

```text
います للناس والحيوانات: 山田さんは食堂にいます.
あります للحاجات: はさみは机の上にあります.

السؤال: 〜は、どこにいますか？ / どこにありますか？
أو ببساطة: 〜は、どこですか？
النفي: いません (في الكلام: いないです) / ありません (ないです).
```

Clean spoken text (ttsClean) — generate from this:

```text
います للناس والحيوانات: 山田さんは食堂にいます.
あります للحاجات: はさみは机の上にあります. السؤال: 〜は、どこにいますか？, どこにありますか？
أو ببساطة: 〜は、どこですか？
النفي: いません في الكلام: いないです, ありません ないです.
```

- tzClipKey: `1ebl84xaz2c` → `audio/egy1/1ebl84xaz2c.mp3`
- Length: 163 chars raw / 156 clean
- Flags: Japanese script mixed in; multi-line/list; section also has a table (visual, not in clip)

### Lesson 9 · topic 3: ここ · そこ · あそこ + الأماكن

- Sections: 2 · tables: 0 · example rows: 2 · explanation chars (content+note): 195

#### ja-L9-T3-S1-content — section "القاعدة / تلات كلمات للمكان"

Raw text exactly as on the page:

```text
ここ = هنا (جنب اللي بيتكلم).
そこ = عندك (جنب اللي بيسمع).
あそこ = هناك (بعيد عن الاتنين).
```

Clean spoken text (ttsClean) — generate from this:

```text
ここ = هنا جنب اللي بيتكلم.
そこ = عندك جنب اللي بيسمع.
あそこ = هناك بعيد عن الاتنين.
```

- tzClipKey: `kig9r5utpk` → `audio/egy1/kig9r5utpk.mp3`
- Length: 85 chars raw / 79 clean
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

#### ja-L9-T3-S2-content — section "القاعدة / الحاجة の مكان"

Raw text exactly as on the page:

```text
الحاجة + の + 上/下/中/横 = فوق/تحت/جوه/جنب الحاجة:
机の上 = على المكتب
引き出しの中 = جوه الدرج
コピー機の横 = جنب ماكينة التصوير
```

Clean spoken text (ttsClean) — generate from this:

```text
الحاجة + の + 上, 下, 中, 横 = فوق, تحت, جوه, جنب الحاجة:
机の上 = على المكتب
引き出しの中 = جوه الدرج
コピー機の横 = جنب ماكينة التصوير
```

- tzClipKey: `1m5m54vvd1f` → `audio/egy1/1m5m54vvd1f.mp3`
- Length: 110 chars raw / 116 clean
- Flags: Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

### Lesson 10 · topic 1: الساعة: 〜時〜分 و 〜に

- Sections: 2 · tables: 0 · example rows: 2 · explanation chars (content+note): 370

#### ja-L10-T1-S1-content — section "القاعدة / إزاي تقول الساعة"

Raw text exactly as on the page:

```text
الرقم + 時 (ji) = الساعة، والرقم + 分 (fun/pun) = الدقايق، و半 = ونص:
7時 = 7، 8時15分 = 8 وربع، 10時半 = 10 ونص.
خلي بالك من الاستثناءات: 4時 = yoji، 7時 = shichiji، 9時 = kuji.

الوقت المحدد + に + الفعل: 5時に起きます = بصحى الساعة 5.
الوقت التقريبي: 7時ごろ起きます = بصحى حوالي 7 (من غير に).
```

Clean spoken text (ttsClean) — generate from this:

```text
الرقم + 時 ji = الساعة، والرقم + 分 fun, pun = الدقايق، و半 = ونص:
7時 = 7، 8時15分 = 8 وربع، 10時半 = 10 ونص.
خلي بالك من الاستثناءات: 4時 = yoji، 7時 = shichiji، 9時 = kuji. الوقت المحدد + に + الفعل: 5時に起きます = بصحى الساعة 5.
الوقت التقريبي: 7時ごろ起きます = بصحى حوالي 7 من غير に.
```

- tzClipKey: `1djy4bo94sj` → `audio/egy1/1djy4bo94sj.mp3`
- Length: 271 chars raw / 265 clean
- Flags: Latin/target-language words mixed in; Japanese script mixed in; contains digits; multi-line/list; long for one clip (271 chars); section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

#### ja-L10-T1-S2-content — section "القاعدة / من ... لـ ..."

Raw text exactly as on the page:

```text
〜から〜まで = من ... لـ ...:
12時から1時まで、昼休みです = من 12 لـ 1 استراحة.
وممكن لوحدها: 仕事は9時からです = الشغل من 9.
```

Clean spoken text (ttsClean) — generate from this:

```text
〜から〜まで = من, لـ:
12時から1時まで、昼休みです = من 12 لـ 1 استراحة.
وممكن لوحدها: 仕事は9時からです = الشغل من 9.
```

- tzClipKey: `c7e4ozb8kt` → `audio/egy1/c7e4ozb8kt.mp3`
- Length: 99 chars raw / 92 clean
- Flags: Japanese script mixed in; contains digits; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

### Lesson 10 · topic 2: تحديد ميعاد

- Sections: 1 · tables: 0 · example rows: 1 · explanation chars (content+note): 142

#### ja-L10-T2-S1-content — section "القاعدة / إزاي تتفقوا"

Raw text exactly as on the page:

```text
السؤال: いつがいいですか？ = إمتى أحسن؟
رأيك: 私は、〜がいいです = ... أحسن ليا.
مينفعش: 〜はちょっと…… (مؤدب) أو 〜はだめです (أوضح).
القرار: じゃあ、〜にしましょう = خلاص نخليها ...
```

Clean spoken text (ttsClean) — generate from this:

```text
السؤال: いつがいいですか？ = إمتى أحسن؟
رأيك: 私は、〜がいいです =, أحسن ليا.
مينفعش: 〜はちょっと, مؤدب أو 〜はだめです أوضح.
القرار: じゃあ、〜にしましょう = خلاص نخليها
```

- tzClipKey: `8g7ykdqtyl` → `audio/egy1/8g7ykdqtyl.mp3`
- Length: 142 chars raw / 130 clean
- Flags: Japanese script mixed in; multi-line/list; section also has 1 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

### Lesson 11 · topic 1: صيغة て: 〜てください · 〜て · 〜てくれる？

- Sections: 2 · tables: 0 · example rows: 3 · explanation chars (content+note): 341

#### ja-L11-T1-S1-content — section "القاعدة / تلات طرق تطلب بيها"

Raw text exactly as on the page:

```text
صيغة て من الفعل بتستخدم في الطلب:
① 〜てください: مؤدب (من المدير أو للزبون): 置いてください = حطه لو سمحت.
② 〜て: عادي مع الزمايل والصحاب: 取って = ناولني.
③ 〜てくれる？: طلب لطيف على شكل سؤال: 閉めてくれる？ = ممكن تقفل؟

كلهم معناهم «اعمل كذا»، والفرق في درجة الأدب بس.
```

Clean spoken text (ttsClean) — generate from this:

```text
صيغة て من الفعل بتستخدم في الطلب:
① 〜てください: مؤدب من المدير أو للزبون: 置いてください = حطه لو سمحت.
② 〜て: عادي مع الزمايل والصحاب: 取って = ناولني.
③ 〜てくれる？: طلب لطيف على شكل سؤال: 閉めてくれる？ = ممكن تقفل؟ كلهم معناهم «اعمل كذا»، والفرق في درجة الأدب بس.
```

- tzClipKey: `keb64uzhym` → `audio/egy1/keb64uzhym.mp3`
- Length: 243 chars raw / 240 clean
- Flags: Japanese script mixed in; multi-line/list; section also has 3 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

#### ja-L11-T1-S2-content — section "الرد / إزاي ترد على التعليمات"

Raw text exactly as on the page:

```text
فهمت: はい、わかりました。
لما تدّي حاجة: はい、どうぞ。
مسمعتش الرقم: すみません。いくつですか？ / 何時ですか？
تأكيد: 30ですね = 30 صح؟
```

Clean spoken text (ttsClean) — generate from this:

```text
فهمت: はい、わかりました。
لما تدّي حاجة: はい、どうぞ。
مسمعتش الرقم: すみません。いくつですか？, 何時ですか？
تأكيد: 30ですね = 30 صح؟
```

- tzClipKey: `29c7dwze14d` → `audio/egy1/29c7dwze14d.mp3`
- Length: 98 chars raw / 97 clean
- Flags: Japanese script mixed in; contains digits; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

### Lesson 11 · topic 2: الاستلاف

- Sections: 2 · tables: 0 · example rows: 2 · explanation chars (content+note): 252

#### ja-L11-T2-S1-content — section "القاعدة / تطلب تستلف حاجة"

Raw text exactly as on the page:

```text
• 〜、貸してください = سلفني ... لو سمحت.
• 〜、ありますか？ = عندك ...؟
• 借りてもいいですか？ = ممكن أستلفه؟
• これ、いいですか？ = ممكن ده؟ (وانت بتشاور)
الرد: どうぞ / いいよ / ありますよ.
```

Clean spoken text (ttsClean) — generate from this:

```text
• 〜、貸してください = سلفني, لو سمحت.
• 〜、ありますか？ = عندك, ؟
• 借りてもいいですか？ = ممكن أستلفه؟
• これ、いいですか？ = ممكن ده؟ وانت بتشاور
الرد: どうぞ, いいよ, ありますよ.
```

- tzClipKey: `1dnf37vq62q` → `audio/egy1/1dnf37vq62q.mp3`
- Length: 145 chars raw / 136 clean
- Flags: Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

#### ja-L11-T2-S2-content — section "خلي بالك / 貸す و 借りる"

Raw text exactly as on the page:

```text
貸す (kasu) = يسلّف (يدّي لحد).
借りる (kariru) = يستلف (ياخد من حد).
عشان كده: 貸してください = سلفني، و 借ります = هستلف.
```

Clean spoken text (ttsClean) — generate from this:

```text
貸す kasu = يسلّف يدّي لحد.
借りる kariru = يستلف ياخد من حد.
عشان كده: 貸してください = سلفني، و 借ります = هستلف.
```

- tzClipKey: `m9u9xddrm8` → `audio/egy1/m9u9xddrm8.mp3`
- Length: 107 chars raw / 99 clean
- Flags: Latin/target-language words mixed in; Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

### Lesson 12 · topic 1: السؤال عن الهواية و どんな

- Sections: 2 · tables: 0 · example rows: 1 · explanation chars (content+note): 192

#### ja-L12-T1-S1-content — section "القاعدة / الهواية"

Raw text exactly as on the page:

```text
趣味は、何ですか？ = هوايتك إيه؟
الرد: 〜です (趣味はゲームです) أو 〜が好きです.
أكتر من هواية: 読書と映画です.
```

Clean spoken text (ttsClean) — generate from this:

```text
趣味は、何ですか？ = هوايتك إيه؟
الرد: 〜です 趣味はゲームです أو 〜が好きです.
أكتر من هواية: 読書と映画です.
```

- tzClipKey: `2ajxulqb4hu` → `audio/egy1/2ajxulqb4hu.mp3`
- Length: 79 chars raw / 77 clean
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

#### ja-L12-T1-S2-content — section "القاعدة / どんな + اسم"

Raw text exactly as on the page:

```text
どんな + الاسم = أنهي نوع من ...؟
どんなスポーツが好きですか？ = بتحب أنهي رياضة؟
どんなマンガが好きですか？ = بتحب أنهي مانجا؟
大好き = بحب جداً.
```

Clean spoken text (ttsClean) — generate from this:

```text
どんな + الاسم = أنهي نوع من, ؟
どんなスポーツが好きですか？ = بتحب أنهي رياضة؟
どんなマンガが好きですか？ = بتحب أنهي مانجا؟
大好き = بحب جداً.
```

- tzClipKey: `2foiyj2rkm` → `audio/egy1/2foiyj2rkm.mp3`
- Length: 113 chars raw / 111 clean
- Flags: Japanese script mixed in; multi-line/list; section also has 1 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

### Lesson 12 · topic 2: كام مرة؟ いつも → ぜんぜん

- Sections: 2 · tables: 1 · example rows: 0 · explanation chars (content+note): 111

#### ja-L12-T2-S1-content — section "القاعدة / من الأكتر للأقل"

Raw text exactly as on the page:

```text
الكلمات دي بتيجي قبل الفعل:
```

Clean spoken text (ttsClean) — generate from this:

```text
الكلمات دي بتيجي قبل الفعل:
```

- tzClipKey: `1xpaf7crvq` → `audio/egy1/1xpaf7crvq.mp3`
- Length: 27 chars raw / 27 clean
- Flags: section also has a table (visual, not in clip)

#### ja-L12-T2-S2-content — section "مهم / あまり و ぜんぜん مع النفي"

Raw text exactly as on the page:

```text
テレビは、あまり見ません = نادراً لما بتفرج على التليفزيون.
スポーツは、ぜんぜんしません = مش بلعب رياضة خالص.
```

Clean spoken text (ttsClean) — generate from this:

```text
テレビは、あまり見ません = نادراً لما بتفرج على التليفزيون.
スポーツは、ぜんぜんしません = مش بلعب رياضة خالص.
```

- tzClipKey: `iauvgac51s` → `audio/egy1/iauvgac51s.mp3`
- Length: 84 chars raw / 84 clean
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

### Lesson 13 · topic 1: فيه مناسبة: 〜で〜があります

- Sections: 2 · tables: 0 · example rows: 1 · explanation chars (content+note): 317

#### ja-L13-T1-S1-content — section "القاعدة / إمتى وفين"

Raw text exactly as on the page:

```text
الوقت + に، المكان + で، المناسبة + があります:
日曜日に、さくら公園で、タイフェスティバルがあります = يوم الحد فيه مهرجان تايلاندي في حديقة ساكورا.

مع المناسبات بنستخدم で للمكان (مش に)، لأن المناسبة «بتحصل» هناك.
السؤال عن المكان: どこでありますか？
```

Clean spoken text (ttsClean) — generate from this:

```text
الوقت + に، المكان + で، المناسبة + があります:
日曜日に、さくら公園で、タイフェスティバルがあります = يوم الحد فيه مهرجان تايلاندي في حديقة ساكورا. مع المناسبات بنستخدم で للمكان مش に، لأن المناسبة «بتحصل» هناك.
السؤال عن المكان: どこでありますか？
```

- tzClipKey: `1vx6y4dn00p` → `audio/egy1/1vx6y4dn00p.mp3`
- Length: 209 chars raw / 206 clean
- Flags: Japanese script mixed in; multi-line/list; section also has 1 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

#### ja-L13-T1-S2-content — section "القاعدة / رايح؟ 〜に行きますか"

Raw text exactly as on the page:

```text
المكان أو المناسبة + に行きます = رايح ...
忘年会に行きますか？ = رايح حفلة آخر السنة؟
الرد: はい、行きます / いえ、行きません / まだわかりません.
```

Clean spoken text (ttsClean) — generate from this:

```text
المكان أو المناسبة + に行きます = رايح, 忘年会に行きますか？ = رايح حفلة آخر السنة؟
الرد: はい、行きます, いえ、行きません, まだわかりません.
```

- tzClipKey: `1rr3t2e8358` → `audio/egy1/1rr3t2e8358.mp3`
- Length: 108 chars raw / 103 clean
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

### Lesson 13 · topic 2: العزومة: 〜ませんか？ و 〜ましょう

- Sections: 2 · tables: 0 · example rows: 2 · explanation chars (content+note): 335

#### ja-L13-T2-S1-content — section "القاعدة / تعزم وتتفق"

Raw text exactly as on the page:

```text
〜ませんか？ = ما تيجي ...؟ (عزومة مؤدبة، شكلها نفي بس معناها دعوة):
いっしょに行きませんか？ = ما تيجي معانا؟
〜ましょう = يلا نعمل ...: じゃあ、行きましょう.

عشان تقول هدف الروحة: الفعل من غير ます + に行きます:
飲みます ← 飲みに行きます (نروح نشرب)، 見ます ← 見に行きます (نروح نتفرج).
```

Clean spoken text (ttsClean) — generate from this:

```text
〜ませんか？ = ما تيجي, ؟ عزومة مؤدبة، شكلها نفي بس معناها دعوة:
いっしょに行きませんか？ = ما تيجي معانا؟
〜ましょう = يلا نعمل: じゃあ、行きましょう. عشان تقول هدف الروحة: الفعل من غير ます + に行きます:
飲みます ← 飲みに行きます نروح نشرب، 見ます ← 見に行きます نروح نتفرج.
```

- tzClipKey: `1p8mcpx51c3` → `audio/egy1/1p8mcpx51c3.mp3`
- Length: 229 chars raw / 216 clean
- Flags: Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

#### ja-L13-T2-S2-content — section "الرد / توافق أو ترفض بأدب"

Raw text exactly as on the page:

```text
توافق: いいですね。 / だいじょうぶです。
ترفض: 〜はちょっと……。すみません。 / 今日はだめです。
اللي عزم يقول: そうですか。じゃあ、また今度 = خلاص مرة تانية.
```

Clean spoken text (ttsClean) — generate from this:

```text
توافق: いいですね。, だいじょうぶです。
ترفض: 〜はちょっと, 。すみません。, 今日はだめです。
اللي عزم يقول: そうですか。じゃあ、また今度 = خلاص مرة تانية.
```

- tzClipKey: `1zh184zu8tb` → `audio/egy1/1zh184zu8tb.mp3`
- Length: 106 chars raw / 104 clean
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

### Lesson 14 · topic 1: من ... لـ ... بإيه؟

- Sections: 2 · tables: 0 · example rows: 2 · explanation chars (content+note): 259

#### ja-L14-T1-S1-content — section "القاعدة / وسيلة المواصلات بـ で"

Raw text exactly as on the page:

```text
الوسيلة + で + الفعل = بـ ...:
バイクで来ます = باجي بالموتوسيكل.
بس «ماشي» = 歩いて (من غير で).
السؤال: どうやって来ますか？ / 何で来ますか？ = بتيجي إزاي؟ / بإيه؟

〜から〜まで = من ... لـ ...: 家から会社まで = من البيت للشركة.
```

Clean spoken text (ttsClean) — generate from this:

```text
الوسيلة + で + الفعل = بـ:
バイクで来ます = باجي بالموتوسيكل.
بس «ماشي» = 歩いて من غير で.
السؤال: どうやって来ますか？, 何で来ますか？ = بتيجي إزاي؟, بإيه؟ 〜から〜まで = من, لـ: 家から会社まで = من البيت للشركة.
```

- tzClipKey: `1j73ruzl2in` → `audio/egy1/1j73ruzl2in.mp3`
- Length: 188 chars raw / 172 clean
- Flags: Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

#### ja-L14-T1-S2-content — section "القاعدة / بياخد قد إيه؟"

Raw text exactly as on the page:

```text
どのぐらい、かかりますか？ = بياخد قد إيه؟
الرد: 20分ぐらいです / 1時間半かかります.
〜ぐらい = حوالي.
```

Clean spoken text (ttsClean) — generate from this:

```text
どのぐらい、かかりますか？ = بياخد قد إيه؟
الرد: 20分ぐらいです, 1時間半かかります.
〜ぐらい = حوالي.
```

- tzClipKey: `hsffnrnldr` → `audio/egy1/hsffnrnldr.mp3`
- Length: 71 chars raw / 70 clean
- Flags: Japanese script mixed in; contains digits; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

### Lesson 14 · topic 2: أركب · أنزل · أغيّر

- Sections: 2 · tables: 0 · example rows: 3 · explanation chars (content+note): 256

#### ja-L14-T2-S1-content — section "القاعدة / الأدوات مع كل فعل"

Raw text exactly as on the page:

```text
الوسيلة + に乗ります = أركب ...
الوسيلة + を降ります = أنزل من ...
المكان + で乗り換えます = أغيّر في ...
المكان + で降ります = أنزل في ...
```

Clean spoken text (ttsClean) — generate from this:

```text
الوسيلة + に乗ります = أركب, الوسيلة + を降ります = أنزل من, المكان + で乗り換えます = أغيّر في, المكان + で降ります = أنزل في
```

- tzClipKey: `1rl2msgtt7i` → `audio/egy1/1rl2msgtt7i.mp3`
- Length: 117 chars raw / 104 clean
- Flags: Japanese script mixed in; multi-line/list; section also has 3 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

#### ja-L14-T2-S2-content — section "سؤال / القطر ده رايح ...؟"

Raw text exactly as on the page:

```text
この + الوسيلة + は、المكان + に行きますか？
この電車は、大阪駅に行きますか？ = القطر ده رايح محطة أوساكا؟
وفي القطر: ここは、どこですか？ (إحنا فين؟) / 次は、どこですか？ (الجاية إيه؟)
```

Clean spoken text (ttsClean) — generate from this:

```text
この + الوسيلة + は、المكان + に行きますか？
この電車は、大阪駅に行きますか？ = القطر ده رايح محطة أوساكا؟
وفي القطر: ここは、どこですか？ إحنا فين؟, 次は、どこですか？ الجاية إيه؟
```

- tzClipKey: `185e3woznw6` → `audio/egy1/185e3woznw6.mp3`
- Length: 139 chars raw / 134 clean
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

### Lesson 15 · topic 1: السؤال عن مكان: この近くに〜はありますか？

- Sections: 2 · tables: 0 · example rows: 1 · explanation chars (content+note): 259

#### ja-L15-T1-S1-content — section "القاعدة / تسأل عن خدمة"

Raw text exactly as on the page:

```text
〜は、どこですか？ / どこにありますか？ = ... فين؟
この近くに、〜はありますか？ = فيه ... قريب من هنا؟

الرد بكلمات الاتجاه: あちら (مؤدب) / あっち (عادي) = هناك، この先 = قدام، この奥 = جوه.
```

Clean spoken text (ttsClean) — generate from this:

```text
〜は、どこですか？, どこにありますか？ =, فين؟
この近くに、〜はありますか？ = فيه, قريب من هنا؟ الرد بكلمات الاتجاه: あちら مؤدب, あっち عادي = هناك، この先 = قدام، この奥 = جوه.
```

- tzClipKey: `muuuhtv2c1` → `audio/egy1/muuuhtv2c1.mp3`
- Length: 147 chars raw / 134 clean
- Flags: Japanese script mixed in; multi-line/list; section also has 1 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

#### ja-L15-T1-S2-content — section "القاعدة / أنا فين: 〜の前/中/横にいます"

Raw text exactly as on the page:

```text
المكان + の + 前/後ろ/中/横/下 + にいます = أنا ...
改札の前にいます = أنا قدام بوابة التذاكر.
مفيدة جداً في التليفون لما تقابل حد.
```

Clean spoken text (ttsClean) — generate from this:

```text
المكان + の + 前, 後ろ, 中, 横, 下 + にいます = أنا, 改札の前にいます = أنا قدام بوابة التذاكر.
مفيدة جداً في التليفون لما تقابل حد.
```

- tzClipKey: `1a7u08fugfq` → `audio/egy1/1a7u08fugfq.mp3`
- Length: 112 chars raw / 113 clean
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

### Lesson 15 · topic 2: الصفة قبل الاسم

- Sections: 2 · tables: 1 · example rows: 0 · explanation chars (content+note): 319

#### ja-L15-T2-S1-content — section "القاعدة / صفات い و な قبل الاسم"

Raw text exactly as on the page:

```text
• صفة い: زي ما هي قبل الاسم: 広い公園 = حديقة واسعة، 高いビル = عمارة عالية.
• صفة な: بنزود な قبل الاسم: にぎやかな通り = شارع فيه حركة، きれいな水 = مية نضيفة، 有名な川 = نهر مشهور.
• استثناء: 大きい ← 大きな建物 (كمان 大きい建物 صح).
```

Clean spoken text (ttsClean) — generate from this:

```text
• صفة い: زي ما هي قبل الاسم: 広い公園 = حديقة واسعة، 高いビル = عمارة عالية.
• صفة な: بنزود な قبل الاسم: にぎやかな通り = شارع فيه حركة، きれいな水 = مية نضيفة، 有名な川 = نهر مشهور.
• استثناء: 大きい ← 大きな建物 كمان 大きい建物 صح.
```

- tzClipKey: `1frbwv00v37` → `audio/egy1/1frbwv00v37.mp3`
- Length: 198 chars raw / 196 clean
- Flags: Japanese script mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

#### ja-L15-T2-S2-content — section "تعليق / تقول رأيك"

Raw text exactly as on the page:

```text
〜ですね = ... صح؟ / ... أوي! (لما توافق أو تعجب):
広い公園ですね = حديقة واسعة أوي!
وصاحبك ممكن يسأل: いいお寺でしょう？ = معبد حلو، مش كده؟
```

Clean spoken text (ttsClean) — generate from this:

```text
〜ですね =, صح؟, أوي! لما توافق أو تعجب:
広い公園ですね = حديقة واسعة أوي!
وصاحبك ممكن يسأل: いいお寺でしょう？ = معبد حلو، مش كده؟
```

- tzClipKey: `20glmyy5ck5` → `audio/egy1/20glmyy5ck5.mp3`
- Length: 121 chars raw / 111 clean
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

### Lesson 16 · topic 1: 〜がほしいんですが、どこで買えますか？

- Sections: 2 · tables: 0 · example rows: 2 · explanation chars (content+note): 245

#### ja-L16-T1-S1-content — section "القاعدة / طلب مؤدب"

Raw text exactly as on the page:

```text
N + がほしいんですが = كنت عايز ... (والجملة بتفضل مفتوحة بأدب).
どこで買えますか？ = أقدر أشتريه منين؟
الرد: المحل + で買えますよ / المحل + にありますよ.

في المحل: 〜は、どこですか？ أو 〜は、何階ですか？
```

Clean spoken text (ttsClean) — generate from this:

```text
N + がほしいんですが = كنت عايز, والجملة بتفضل مفتوحة بأدب.
どこで買えますか？ = أقدر أشتريه منين؟
الرد: المحل + で買えますよ, المحل + にありますよ. في المحل: 〜は、どこですか？ أو 〜は、何階ですか？
```

- tzClipKey: `1swzi5o9am1` → `audio/egy1/1swzi5o9am1.mp3`
- Length: 159 chars raw / 152 clean
- Flags: Latin/target-language words mixed in; Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

#### ja-L16-T1-S2-content — section "الموظفين / كلام المحلات المؤدب جداً"

Raw text exactly as on the page:

```text
〜でございます = 〜です، こちらになります = هنا، ご案内いたします = اتفضل معايا.
مش لازم تقولهم، بس لازم تفهمهم.
```

Clean spoken text (ttsClean) — generate from this:

```text
〜でございます = 〜です، こちらになります = هنا، ご案内いたします = اتفضل معايا.
مش لازم تقولهم، بس لازم تفهمهم.
```

- tzClipKey: `1eq3sergsed` → `audio/egy1/1eq3sergsed.mp3`
- Length: 86 chars raw / 86 clean
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

### Lesson 16 · topic 2: تعليق على حاجة: この + N

- Sections: 1 · tables: 0 · example rows: 2 · explanation chars (content+note): 146

#### ja-L16-T2-S1-content — section "القاعدة / この / その / あの"

Raw text exactly as on the page:

```text
この + الاسم = ... ده (جنبي)، その = ... ده (جنبك)، あの = ... ده (بعيد).
この帽子 = الكاب ده.
تعليق سريع: この + N、صفة！ = このバッグ、かわいい！
أو أكتر أدباً: かわいいですね.
```

Clean spoken text (ttsClean) — generate from this:

```text
この + الاسم =, ده جنبي، その =, ده جنبك، あの =, ده بعيد.
この帽子 = الكاب ده.
تعليق سريع: この + N、صفة！ = このバッグ、かわいい！
أو أكتر أدباً: かわいいですね.
```

- tzClipKey: `2feilefigel` → `audio/egy1/2feilefigel.mp3`
- Length: 146 chars raw / 131 clean
- Flags: Latin/target-language words mixed in; Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

### Lesson 17 · topic 1: これ · それ · あれ و この · その · あの

- Sections: 2 · tables: 1 · example rows: 0 · explanation chars (content+note): 287

#### ja-L17-T1-S1-content — section "القاعدة / لوحدها أو قبل اسم"

Raw text exactly as on the page:

```text
これ/それ/あれ = ده (لوحدها): これ、いくらですか？
この/その/あの + اسم = ... ده: このお菓子、そのカレンダー، あのTシャツ.

こ = جنبي، そ = جنبك، あ = بعيد عننا الاتنين.
```

Clean spoken text (ttsClean) — generate from this:

```text
これ, それ, あれ = ده لوحدها: これ、いくらですか？
この, その, あの + اسم =, ده: このお菓子、そのカレンダー، あのTシャツ. こ = جنبي، そ = جنبك، あ = بعيد عننا الاتنين.
```

- tzClipKey: `1ukyxviif4f` → `audio/egy1/1ukyxviif4f.mp3`
- Length: 126 chars raw / 124 clean
- Flags: Latin/target-language words mixed in; Japanese script mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

#### ja-L17-T1-S2-content — section "الأرقام / الأسعار"

Raw text exactly as on the page:

```text
ひゃく = 100، せん = 1000، まん = 10,000 (اليابانيين بيعدّوا بالعشرة آلاف).
انتبه للنطق: 300 さんびゃく، 600 ろっぴゃく، 800 はっぴゃく، 3000 さんぜん، 8000 はっせん.
34,500 = さんまん よんせん ごひゃく.
```

Clean spoken text (ttsClean) — generate from this:

```text
ひゃく = 100، せん = 1000، まん = 10,000 اليابانيين بيعدّوا بالعشرة آلاف.
انتبه للنطق: 300 さんびゃく، 600 ろっぴゃく، 800 はっぴゃく، 3000 さんぜん، 8000 はっせん.
34,500 = さんまん よんせん ごひゃく.
```

- tzClipKey: `1lyoivlpxfy` → `audio/egy1/1lyoivlpxfy.mp3`
- Length: 161 chars raw / 159 clean
- Flags: Japanese script mixed in; contains digits; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

### Lesson 17 · topic 2: الكمية: 〜つ · 〜個 · 〜ずつ

- Sections: 2 · tables: 0 · example rows: 1 · explanation chars (content+note): 315

#### ja-L17-T2-S1-content — section "القاعدة / تطلب كمية"

Raw text exactly as on the page:

```text
الحاجة + العدد + ください:
たい焼き8つ、ください.
للحاجات الصغيرة ممكن 〜個 (ko): シュウマイ10個.
〜ずつ = من كل واحد: 2個ずつ = اتنين من كل نوع.
بالوزن: 200g (にひゃくグラム).
```

Clean spoken text (ttsClean) — generate from this:

```text
الحاجة + العدد + ください:
たい焼き8つ、ください.
للحاجات الصغيرة ممكن 〜個 ko: シュウマイ10個.
〜ずつ = من كل واحد: 2個ずつ = اتنين من كل نوع.
بالوزن: 200g にひゃくグラム.
```

- tzClipKey: `22gi4lmu78r` → `audio/egy1/22gi4lmu78r.mp3`
- Length: 141 chars raw / 137 clean
- Flags: Latin/target-language words mixed in; Japanese script mixed in; contains digits; multi-line/list; section also has 1 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

#### ja-L17-T2-S2-content — section "الكاشير / أسئلة الكونبيني"

Raw text exactly as on the page:

```text
こちら、温めますか？ = أسخنه؟ ← はい、お願いします / いえ、けっこうです.
スプーンは、いくつ、おつけしますか？ = أحطلك كام معلقة؟
袋は、どうしますか？ = كيس؟ ← だいじょうぶです (مش محتاج).
お会計、〜円になります = الحساب ... ← 〜でお願いします (هدفع بـ ...).
```

Clean spoken text (ttsClean) — generate from this:

```text
こちら、温めますか？ = أسخنه؟ ← はい、お願いします, いえ、けっこうです.
スプーンは、いくつ、おつけしますか？ = أحطلك كام معلقة؟
袋は、どうしますか？ = كيس؟ ← だいじょうぶです مش محتاج.
お会計、〜円になります = الحساب, ← 〜でお願いします هدفع بـ.
```

- tzClipKey: `h437536qjh` → `audio/egy1/h437536qjh.mp3`
- Length: 174 chars raw / 162 clean
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

### Lesson 18 · topic 1: الماضي: 〜ました و 〜ませんでした

- Sections: 2 · tables: 1 · example rows: 0 · explanation chars (content+note): 235

#### ja-L18-T1-S1-content — section "القاعدة / غيّر ます"

Raw text exactly as on the page:

```text
الماضي المثبت: ます ← ました: 行きます ← 行きました (رحت).
الماضي المنفي: ます ← ませんでした: 行きません ← 行きませんでした (مرحتش).
السؤال: 何をしましたか？ = عملت إيه؟
```

Clean spoken text (ttsClean) — generate from this:

```text
الماضي المثبت: ます ← ました: 行きます ← 行きました رحت.
الماضي المنفي: ます ← ませんでした: 行きません ← 行きませんでした مرحتش.
السؤال: 何をしましたか？ = عملت إيه؟
```

- tzClipKey: `1b80b7smsfy` → `audio/egy1/1b80b7smsfy.mp3`
- Length: 127 chars raw / 123 clean
- Flags: Japanese script mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

#### ja-L18-T1-S2-content — section "الرأي / どうでしたか？"

Raw text exactly as on the page:

```text
كان عامل إزاي؟ = どうでしたか？
صفات い: い ← かったです: 楽しい ← 楽しかったです. (いい ← よかったです)
صفات な والأسماء: です ← でした: いまいちでした.
```

Clean spoken text (ttsClean) — generate from this:

```text
كان عامل إزاي؟ = どうでしたか？
صفات い: い ← かったです: 楽しい ← 楽しかったです. いい ← よかったです
صفات な والأسماء: です ← でした: いまいちでした.
```

- tzClipKey: `yj24mze9gc` → `audio/egy1/yj24mze9gc.mp3`
- Length: 108 chars raw / 106 clean
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

### Lesson 19 · topic 1: نفسي أعمل: 〜たいです

- Sections: 2 · tables: 0 · example rows: 2 · explanation chars (content+note): 280

#### ja-L19-T1-S1-content — section "القاعدة / إزاي تعملها"

Raw text exactly as on the page:

```text
شيل ます من الفعل وحط たいです:
見ます ← 見たいです (نفسي أشوف)
行きます ← 行きたいです (نفسي أروح)
入ります ← 入りたいです (نفسي أدخل / أنزل)

المفعول ممكن ييجي بـ を أو が: 雪が見たいです / 雪を見たいです.
السؤال: 何がしたいですか？ = نفسك تعمل إيه؟
```

Clean spoken text (ttsClean) — generate from this:

```text
شيل ます من الفعل وحط たいです:
見ます ← 見たいです نفسي أشوف
行きます ← 行きたいです نفسي أروح
入ります ← 入りたいです نفسي أدخل, أنزل المفعول ممكن ييجي بـ を أو が: 雪が見たいです, 雪を見たいです.
السؤال: 何がしたいですか？ = نفسك تعمل إيه؟
```

- tzClipKey: `1atocl7zfaj` → `audio/egy1/1atocl7zfaj.mp3`
- Length: 192 chars raw / 183 clean
- Flags: Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

#### ja-L19-T1-S2-content — section "الاتجاه / へ و に"

Raw text exactly as on the page:

```text
المكان + へ / に + 行きます: 京都へ行きたいです = نفسي أروح كيوتو.
へ (بتتنطق e) و に الاتنين صح للاتجاه.
```

Clean spoken text (ttsClean) — generate from this:

```text
المكان + へ, に + 行きます: 京都へ行きたいです = نفسي أروح كيوتو.
へ بتتنطق e و に الاتنين صح للاتجاه.
```

- tzClipKey: `to7btw6zbq` → `audio/egy1/to7btw6zbq.mp3`
- Length: 88 chars raw / 85 clean
- Flags: Latin/target-language words mixed in; Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

### Lesson 19 · topic 2: كلمات الربط في الحكاية

- Sections: 1 · tables: 0 · example rows: 3 · explanation chars (content+note): 130

#### ja-L19-T2-S1-content — section "القاعدة / تحكي رحلة"

Raw text exactly as on the page:

```text
あと = وكمان (حاجة تانية عايز تقولها).
それに = وكمان (ميزة زيادة لنفس الحاجة).
それから = وبعدين (ترتيب الأحداث).
でも = بس (عكس اللي قبله).
```

Clean spoken text (ttsClean) — generate from this:

```text
あと = وكمان حاجة تانية عايز تقولها.
それに = وكمان ميزة زيادة لنفس الحاجة.
それから = وبعدين ترتيب الأحداث.
でも = بس عكس اللي قبله.
```

- tzClipKey: `kpliqr9n5n` → `audio/egy1/kpliqr9n5n.mp3`
- Length: 130 chars raw / 122 clean
- Flags: Japanese script mixed in; multi-line/list; section also has 3 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading
