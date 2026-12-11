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

> **EXPANDED VERSION (2026-12-11, Mohamed's 18-point spec point 14):**
> every explanation below was rewritten longer and clearer in Egyptian
> Arabic. **Generate the 185 clips from the "Expanded text" of each
> segment** — new texts mean **new hash keys** (listed per segment).
> The previous 185 clips/keys are superseded. App decision: the app's
> grammar data still shows the original texts and اشرحلي still resolves
> clips by the displayed text, so the current preview keeps working with
> the existing clips; when the expanded zip lands, app texts and clips
> switch together in one change. Until then this file is the source for
> generation only.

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
Expanded texts above are the approved rewrite (point 14); do not edit
them further — any change changes the hash key. Flag problems in the
zip README instead.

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

**Expanded text (generate THIS):**

```text
في السؤال بنبدأ بأداة السؤال، وبعدها الفعل، وبعدها الضمير، زي Wo wohnst du؟ وفي الإجابة بنبدأ بالضمير، وبعده الفعل، وبعدين باقي الجملة، زي Ich wohne in Kairo.
```

Clean spoken text (ttsClean) — generate from this:

```text
في السؤال بنبدأ بأداة السؤال، وبعدها الفعل، وبعدها الضمير، زي Wo wohnst du؟ وفي الإجابة بنبدأ بالضمير، وبعده الفعل، وبعدين باقي الجملة، زي Ich wohne in Kairo.
```

- tzClipKey: `1jnyc3prdz` → `audio/egy1/1jnyc3prdz.mp3`
- Length: 158 chars expanded / 158 clean (was 80 raw)
- Previous key (superseded, clip exists): `2u2abn6n9b`
- Flags: multi-line/list; section also has 6 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
في السؤال: أداة السؤال + الفعل + الضمير
في الإجابة: الضمير + الفعل + باقي الجملة
```

#### de-L1-T1-S3-note — section "حروف الجر / in vs. aus"

**Expanded text (generate THIS):**

```text
المكان اللي ساكن فيه بنستخدم معاه in، زي Ich wohne in Berlin. أما أصلك، بلدك أو مدينتك، فبنستخدم معاه aus، زي Ich komme aus Ägypten.
```

Clean spoken text (ttsClean) — generate from this:

```text
المكان اللي ساكن فيه بنستخدم معاه in، زي Ich wohne in Berlin. أما أصلك، بلدك أو مدينتك، فبنستخدم معاه aus، زي Ich komme aus Ägypten.
```

- tzClipKey: `2b0xevfh29a` → `audio/egy1/2b0xevfh29a.mp3`
- Length: 132 chars expanded / 132 clean (was 57 raw)
- Previous key (superseded, clip exists): `11vlvitvv4h`
- Flags: Latin/target-language words mixed in; multi-line/list; section also has 4 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
مع الأماكن التي تسكن فيها ← in
مع بلد أو مدينة أصلك ← aus
```

#### de-L1-T1-S4-note — section "تصريف الأفعال / الأفعال مع ich و du"

**Expanded text (generate THIS):**

```text
مع du الفعل بينتهي بـ st، زي du lernst. ومع ich بنحذف n من آخر الفعل، فـ lernen تبقى ich lerne. النهاية بتدل على الضمير.
```

Clean spoken text (ttsClean) — generate from this:

```text
مع du الفعل بينتهي بـ st، زي du lernst. ومع ich بنحذف n من آخر الفعل، فـ lernen تبقى ich lerne. النهاية بتدل على الضمير.
```

- tzClipKey: `j367vww9hd` → `audio/egy1/j367vww9hd.mp3`
- Length: 120 chars expanded / 120 clean (was 54 raw)
- Previous key (superseded, clip exists): `2adpnr07suu`
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
مع du ← الفعل ينتهي بـ st
مع ich ← نحذف n من آخر الفعل
```

### Lesson 2 · topic 1: Verben — تصريف الأفعال

- Sections: 5 · tables: 4 · example rows: 6 · explanation chars (content+note): 237

#### de-L2-T1-S1-content — section "القاعدة الأساسية / الفعل يتغير مع كل ضمير"

**Expanded text (generate THIS):**

```text
الفعل في الألماني نهايته بتتغير حسب الضمير، زي ich lerne وdu lernst وer lernt، رغم إن المعنى واحد. عشان كده احفظ النهاية مع كل ضمير، مش شكل واحد للفعل.
```

Clean spoken text (ttsClean) — generate from this:

```text
الفعل في الألماني نهايته بتتغير حسب الضمير، زي ich lerne وdu lernst وer lernt، رغم إن المعنى واحد. عشان كده احفظ النهاية مع كل ضمير، مش شكل واحد للفعل.
```

- tzClipKey: `1wm3ndrre3l` → `audio/egy1/1wm3ndrre3l.mp3`
- Length: 151 chars expanded / 151 clean (was 73 raw)
- Previous key (superseded, clip exists): `mye0i8vgd0`
- Flags: multi-line/list; section also has 6 example rows (not in clip)

Original page text (reference only — do NOT generate):

```text
في الألماني الفعل يغيّر نهايته حسب الضمير.
محتاج تحفظ النهاية مع كل ضمير.
```

#### de-L2-T1-S3-note — section "lesen — يقرأ / أفعال بتغيير صوتي e→ie"

**Expanded text (generate THIS):**

```text
في فعل lesen، مع du وer حرف e بيبقى ie، فنقول du liest وer liest. خلي بالك، ما نقولش du lesst، الصح هو liest.
```

Clean spoken text (ttsClean) — generate from this:

```text
في فعل lesen، مع du وer حرف e بيبقى ie، فنقول du liest وer liest. خلي بالك، ما نقولش du lesst، الصح هو liest.
```

- tzClipKey: `1xekflnkz1z` → `audio/egy1/1xekflnkz1z.mp3`
- Length: 109 chars expanded / 109 clean (was 45 raw)
- Previous key (superseded, clip exists): `vmoiawi1v2`
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
مع du و er: e تصبح ie
du liest ✔ — du lesst ✗
```

#### de-L2-T1-S4-note — section "sprechen — يتحدث / أفعال بتغيير صوتي e→i"

**Expanded text (generate THIS):**

```text
في فعل sprechen، مع du وer حرف e بيبقى i، فنقول du sprichst وer spricht. خلي بالك، ما نقولش du sprechst، الصح هو sprichst.
```

Clean spoken text (ttsClean) — generate from this:

```text
في فعل sprechen، مع du وer حرف e بيبقى i، فنقول du sprichst وer spricht. خلي بالك، ما نقولش du sprechst، الصح هو sprichst.
```

- tzClipKey: `em3wkxyhho` → `audio/egy1/em3wkxyhho.mp3`
- Length: 122 chars expanded / 122 clean (was 50 raw)
- Previous key (superseded, clip exists): `29ebtjte2sp`
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
مع du و er: e تصبح i
du sprichst ✔ — du sprechst ✗
```

#### de-L2-T1-S5-note — section "arbeiten — يعمل / أفعال تنتهي بـ t أو d"

**Expanded text (generate THIS):**

```text
جذر arbeiten بينتهي بـ t، فبنزود e قبل النهاية عشان النطق ما يبقاش تقيل، فنقول du arbeitest وer arbeitet. حرف e هنا بيساعد في النطق بس.
```

Clean spoken text (ttsClean) — generate from this:

```text
جذر arbeiten بينتهي بـ t، فبنزود e قبل النهاية عشان النطق ما يبقاش تقيل، فنقول du arbeitest وer arbeitet. حرف e هنا بيساعد في النطق بس.
```

- tzClipKey: `1ywpuse4wsz` → `audio/egy1/1ywpuse4wsz.mp3`
- Length: 135 chars expanded / 135 clean (was 69 raw)
- Previous key (superseded, clip exists): `ndmfj8elzm`
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip)

Original page text (reference only — do NOT generate):

```text
لأن الفعل ينتهي بـ t — يُضاف e للنطق السهل
du arbeitest / er arbeitet
```

### Lesson 2 · topic 2: Ja-/Nein-Frage — سؤال نعم أو لا

- Sections: 3 · tables: 1 · example rows: 7 · explanation chars (content+note): 93

#### de-L2-T2-S1-content — section "القاعدة / الفعل يأتي أولًا في السؤال"

**Expanded text (generate THIS):**

```text
سؤال نعم أو لا بيبدأ بالفعل، وبعده الفاعل، وبعدين باقي الجملة، زي Kommst du aus Ägypten؟ أما الجملة العادية فبتبدأ بالفاعل، وبعده الفعل، وبعدين الباقي، زي Du kommst aus Ägypten.
```

Clean spoken text (ttsClean) — generate from this:

```text
سؤال نعم أو لا بيبدأ بالفعل، وبعده الفاعل، وبعدين باقي الجملة، زي Kommst du aus Ägypten؟ أما الجملة العادية فبتبدأ بالفاعل، وبعده الفعل، وبعدين الباقي، زي Du kommst aus Ägypten.
```

- tzClipKey: `1qxt9htmfgx` → `audio/egy1/1qxt9htmfgx.mp3`
- Length: 177 chars expanded / 177 clean (was 93 raw)
- Previous key (superseded, clip exists): `274e6ci0ty0`
- Flags: multi-line/list; section also has 4 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
في سؤال نعم/لا:
الفعل + الفاعل + باقي الجملة

في الجملة العادية:
الفاعل + الفعل + باقي الجملة
```

### Lesson 2 · topic 3: bestimmter Artikel — der/die/das

- Sections: 3 · tables: 1 · example rows: 4 · explanation chars (content+note): 160

#### de-L2-T3-S1-content — section "القاعدة / كل اسم في الألماني له جنس"

**Expanded text (generate THIS):**

```text
كل اسم في الألماني له جنس بيحدد أداته: المذكر der، والمؤنث die، والمحايد das، والجمع دايمًا die. زي der Mann وdie Frau وdas Kind، وفي الجمع die Kinder. احفظ الأداة مع الاسم من الأول.
```

Clean spoken text (ttsClean) — generate from this:

```text
كل اسم في الألماني له جنس بيحدد أداته: المذكر der، والمؤنث die، والمحايد das، والجمع دايمًا die. زي der Mann وdie Frau وdas Kind، وفي الجمع die Kinder. احفظ الأداة مع الاسم من الأول.
```

- tzClipKey: `2bofihre14r` → `audio/egy1/2bofihre14r.mp3`
- Length: 182 chars expanded / 182 clean (was 84 raw)
- Previous key (superseded, clip exists): `2g2991n5eou`
- Flags: Latin/target-language words mixed in; contains digits; multi-line/list; section also has 4 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
الألماني عنده 3 أجناس للأسماء:
مذكر → der
مؤنث → die
محايد → das
والجمع دائمًا → die
```

#### de-L2-T3-S3-content — section "نصيحة مهمة / احفظ الكلمة مع الـ Artikel"

**Expanded text (generate THIS):**

```text
ما تحفظش الاسم لوحده أبدًا، احفظه مع أداته: das Buch مش Buch بس، وder Stift مش Stift بس. كده هتفتكر جنس الكلمة على طول لما تستخدمها في جملة.
```

Clean spoken text (ttsClean) — generate from this:

```text
ما تحفظش الاسم لوحده أبدًا، احفظه مع أداته: das Buch مش Buch بس، وder Stift مش Stift بس. كده هتفتكر جنس الكلمة على طول لما تستخدمها في جملة.
```

- tzClipKey: `1by6jind6ae` → `audio/egy1/1by6jind6ae.mp3`
- Length: 140 chars expanded / 140 clean (was 76 raw)
- Previous key (superseded, clip exists): `ur2l51a54z`
- Flags: Latin/target-language words mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
لا تحفظ: Buch فقط ❌
احفظ: das Buch ✔

لا تحفظ: Stift فقط ❌
احفظ: der Stift ✔
```

### Lesson 2 · topic 4: Zahlen ab 20 — الأرقام من 20

- Sections: 2 · tables: 1 · example rows: 6 · explanation chars (content+note): 122

#### de-L2-T4-S1-content — section "القاعدة / الوحدات تأتي قبل العشرات"

**Expanded text (generate THIS):**

```text
الأرقام المركبة معكوسة عندنا: بنقول الوحدات الأول، وبعدها und، وبعدين العشرات. مثال خمسة وأربعين: fünf وبعدها und وبعدها vierzig، فتبقى كلمة واحدة fünfundvierzig. يعني بنسمع الخمسة قبل الأربعين. ولاحظ إن واحد قبل und بتبقى ein، زي einundzwanzig.
```

Clean spoken text (ttsClean) — generate from this:

```text
الأرقام المركبة معكوسة عندنا: بنقول الوحدات الأول، وبعدها und، وبعدين العشرات. مثال خمسة وأربعين: fünf وبعدها und وبعدها vierzig، فتبقى كلمة واحدة fünfundvierzig. يعني بنسمع الخمسة قبل الأربعين. ولاحظ إن واحد قبل und بتبقى ein، زي einundzwanzig.
```

- tzClipKey: `28zrl1snaa5` → `audio/egy1/28zrl1snaa5.mp3`
- Length: 245 chars expanded / 245 clean (was 122 raw)
- Previous key (superseded, clip exists): `21nkpdbdpqr`
- Flags: Latin/target-language words mixed in; contains digits; multi-line/list; section also has 6 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
في الألماني الأرقام المركبة معكوسة!
الوحدات أولًا + und + العشرات

مثال: 45
fünf (5) + und + vierzig (40)
= fünfundvierzig
```

### Lesson 2 · topic 5: sein & haben — يكون / يملك

- Sections: 5 · tables: 2 · example rows: 8 · explanation chars (content+note): 65

#### de-L2-T5-S5-content — section "تنبيه مهم / sein و haben أفعال شاذة"

**Expanded text (generate THIS):**

```text
فعلا sein وhaben شاذين، تصريفهم ما بيمشيش على القواعد العادية. عشان كده احفظهم زي ما هم عن ظهر قلب، زي ich bin وdu bist، وich habe وdu hast. دول هتستخدمهم كل يوم.
```

Clean spoken text (ttsClean) — generate from this:

```text
فعلا sein وhaben شاذين، تصريفهم ما بيمشيش على القواعد العادية. عشان كده احفظهم زي ما هم عن ظهر قلب، زي ich bin وdu bist، وich habe وdu hast. دول هتستخدمهم كل يوم.
```

- tzClipKey: `1ub0dyvoqwz` → `audio/egy1/1ub0dyvoqwz.mp3`
- Length: 162 chars expanded / 162 clean (was 65 raw)
- Previous key (superseded, clip exists): `jsw7vxmgyz`
- Flags: multi-line/list

Original page text (reference only — do NOT generate):

```text
لا يتبعان القواعد العادية للأفعال.
لازم تحفظهم كما هم عن ظهر قلب!
```

### Lesson 3 · topic 1: Artikel — bestimmt / unbestimmt / Negation

- Sections: 2 · tables: 1 · example rows: 4 · explanation chars (content+note): 130

#### de-L3-T1-S1-content — section "القاعدة / ثلاثة أنواع من الـ Artikel"

**Expanded text (generate THIS):**

```text
عندنا تلات أنواع أدوات. bestimmt للحاجة المعروفة، وأدواتها der وdie وdas. وunbestimmt للحاجة المش معروفة أو اللي بنذكرها أول مرة، وأدواتها ein للمذكر والمحايد وeine للمؤنث، والجمع من غير أداة. وNegation للنفي، وأدواتها kein للمذكر والمحايد وkeine للمؤنث والجمع.
```

Clean spoken text (ttsClean) — generate from this:

```text
عندنا تلات أنواع أدوات. bestimmt للحاجة المعروفة، وأدواتها der وdie وdas. وunbestimmt للحاجة المش معروفة أو اللي بنذكرها أول مرة، وأدواتها ein للمذكر والمحايد وeine للمؤنث، والجمع من غير أداة. وNegation للنفي، وأدواتها kein للمذكر والمحايد وkeine للمؤنث والجمع.
```

- tzClipKey: `26gwrt5hkh9` → `audio/egy1/26gwrt5hkh9.mp3`
- Length: 261 chars expanded / 261 clean (was 130 raw)
- Previous key (superseded, clip exists): `pvmqisy5b8`
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip)

Original page text (reference only — do NOT generate):

```text
في الألماني عندنا ٣ أنواع:
① bestimmt (معروف): der / die / das
② unbestimmt (مجهول): ein / eine / –
③ Negation (نفي): kein / keine
```

### Lesson 3 · topic 2: Imperativ mit Sie — الأمر الرسمي

- Sections: 2 · tables: 1 · example rows: 3 · explanation chars (content+note): 52

#### de-L3-T2-S1-content — section "القاعدة / تعليمات بطريقة رسمية"

**Expanded text (generate THIS):**

```text
في الأمر الرسمي بنبدأ بالفعل وبعده Sie، زي Kommen Sie bitte. الفعل في المكان الأول، والشكل شبه السؤال بس المعنى طلب مؤدب.
```

Clean spoken text (ttsClean) — generate from this:

```text
في الأمر الرسمي بنبدأ بالفعل وبعده Sie، زي Kommen Sie bitte. الفعل في المكان الأول، والشكل شبه السؤال بس المعنى طلب مؤدب.
```

- tzClipKey: `2d0fq19sr11` → `audio/egy1/2d0fq19sr11.mp3`
- Length: 121 chars expanded / 121 clean (was 52 raw)
- Previous key (superseded, clip exists): `lpylklfrxw`
- Flags: Latin/target-language words mixed in; contains digits; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
الفعل أولاً + Sie

الفعل في الأمر يبقى في Position 1
```

### Lesson 3 · topic 3: Adjektiv mit sein — الصفة مع يكون

- Sections: 2 · tables: 1 · example rows: 4 · explanation chars (content+note): 46

#### de-L3-T3-S1-content — section "القاعدة / وصف الأماكن والأشياء"

**Expanded text (generate THIS):**

```text
بنقول الاسم، وبعده ist أو sind، وبعدين الصفة، زي Das Zimmer ist groß. والصفة هنا ما بتتغيرش ولا بتاخد نهاية.
```

Clean spoken text (ttsClean) — generate from this:

```text
بنقول الاسم، وبعده ist أو sind، وبعدين الصفة، زي Das Zimmer ist groß. والصفة هنا ما بتتغيرش ولا بتاخد نهاية.
```

- tzClipKey: `ylwt0onbaz` → `audio/egy1/ylwt0onbaz.mp3`
- Length: 108 chars expanded / 108 clean (was 46 raw)
- Previous key (superseded, clip exists): `1lpbuakqiq2`
- Flags: Latin/target-language words mixed in; multi-line/list; section also has 4 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
الاسم + ist/sind + الصفة

الصفة هنا ما بتتغيرش
```

### Lesson 4 · topic 1: Nominativ & Akkusativ — الحالة الفاعلية والمفعولية

- Sections: 2 · tables: 2 · example rows: 0 · explanation chars (content+note): 183

#### de-L4-T1-S1-content — section "القاعدة / الـ Artikel بيتغير في الـ Akkusativ"

**Expanded text (generate THIS):**

```text
عندنا حالتين: Nominativ للفاعل، وأدواتها der وdie وdas وdie للجمع. وAkkusativ للمفعول به، وأدواتها den وdie وdas وdie للجمع. لاحظ إن المذكر بس اللي بيتغير، der بتبقى den، والباقي زي ما هو. مثال: Ich sehe den Mann.
```

Clean spoken text (ttsClean) — generate from this:

```text
عندنا حالتين: Nominativ للفاعل، وأدواتها der وdie وdas وdie للجمع. وAkkusativ للمفعول به، وأدواتها den وdie وdas وdie للجمع. لاحظ إن المذكر بس اللي بيتغير، der بتبقى den، والباقي زي ما هو. مثال: Ich sehe den Mann.
```

- tzClipKey: `krzqylrf2x` → `audio/egy1/krzqylrf2x.mp3`
- Length: 213 chars expanded / 213 clean (was 130 raw)
- Previous key (superseded, clip exists): `1eyhemqr5h2`
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
في الألماني عندنا حالتين:
① Nominativ (فاعل): der/die/das/die
② Akkusativ (مفعول به): den/die/das/die

بس المذكر بيتغير: der → den
```

#### de-L4-T1-S2-note — section "ein / kein في Akkusativ / التغيير في المذكر فقط"

**Expanded text (generate THIS):**

```text
في Akkusativ المذكر بس اللي بيتغير: ein بتبقى einen، وkein بتبقى keinen، وder بتبقى den. المؤنث والمحايد زي ما هم.
```

Clean spoken text (ttsClean) — generate from this:

```text
في Akkusativ المذكر بس اللي بيتغير: ein بتبقى einen، وkein بتبقى keinen، وder بتبقى den. المؤنث والمحايد زي ما هم.
```

- tzClipKey: `1v6k7qf3uzt` → `audio/egy1/1v6k7qf3uzt.mp3`
- Length: 114 chars expanded / 114 clean (was 53 raw)
- Previous key (superseded, clip exists): `1bmcxg7cfz8`
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
بس المذكر بيتغير:
ein → einen
kein → keinen
der → den
```

### Lesson 4 · topic 2: mögen & möchten — بيحب / يريد

- Sections: 3 · tables: 2 · example rows: 4 · explanation chars (content+note): 98

#### de-L4-T2-S1-note — section "mögen — يحب / تصريف mögen (الرغبة الدائمة)"

**Expanded text (generate THIS):**

```text
طريقتين لمعنى بحب حاجة: Ich esse gern Schokolade، أو Ich mag Schokolade، والمعنى واحد تقريبًا. كلمة gern بعد الفعل بتدي معنى الحب والاستمتاع.
```

Clean spoken text (ttsClean) — generate from this:

```text
طريقتين لمعنى بحب حاجة: Ich esse gern Schokolade، أو Ich mag Schokolade، والمعنى واحد تقريبًا. كلمة gern بعد الفعل بتدي معنى الحب والاستمتاع.
```

- tzClipKey: `24nh48i9nuf` → `audio/egy1/24nh48i9nuf.mp3`
- Length: 141 chars expanded / 141 clean (was 59 raw)
- Previous key (superseded, clip exists): `1iglp7jg42n`
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
Ich esse gern Schokolade = Ich mag Schokolade.
معناهم واحد!
```

#### de-L4-T2-S2-note — section "möchten — يريد / تصريف möchten (طلب شيء الآن)"

**Expanded text (generate THIS):**

```text
möchten طلب مؤدب دلوقتي، زي Ich möchte einen Kaffee. وmögen حب دائم، زي Ich mag Kaffee.
```

Clean spoken text (ttsClean) — generate from this:

```text
möchten طلب مؤدب دلوقتي، زي Ich möchte einen Kaffee. وmögen حب دائم، زي Ich mag Kaffee.
```

- tzClipKey: `tze5lamse5` → `audio/egy1/tze5lamse5.mp3`
- Length: 87 chars expanded / 87 clean (was 39 raw)
- Previous key (superseded, clip exists): `qm6t4jn42g`
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
möchten = طلب مؤدب الآن
mögen = حب دائم
```

### Lesson 4 · topic 3: Verben mit Akkusativ — أفعال المفعول به

- Sections: 2 · tables: 1 · example rows: 9 · explanation chars (content+note): 86

#### de-L4-T3-S1-content — section "القاعدة / أفعال بتحتاج Akkusativ"

**Expanded text (generate THIS):**

```text
بعض الأفعال بتحتاج مفعول به مباشر في حالة Akkusativ. عشان تعرفه اسأل wen يعني مين، لو شخص، أو was يعني إيه، لو حاجة. مثال: Ich kaufe das Buch، فالكتاب هنا هو المفعول به.
```

Clean spoken text (ttsClean) — generate from this:

```text
بعض الأفعال بتحتاج مفعول به مباشر في حالة Akkusativ. عشان تعرفه اسأل wen يعني مين، لو شخص، أو was يعني إيه، لو حاجة. مثال: Ich kaufe das Buch، فالكتاب هنا هو المفعول به.
```

- tzClipKey: `2861mu7vr7m` → `audio/egy1/2861mu7vr7m.mp3`
- Length: 169 chars expanded / 169 clean (was 86 raw)
- Previous key (superseded, clip exists): `au3i0bgvyq`
- Flags: Latin/target-language words mixed in; multi-line/list; section also has 9 example rows (not in clip)

Original page text (reference only — do NOT generate):

```text
بعض الأفعال بتحتاج مفعول به مباشر (Akkusativ).
المفعول به بيجاوب على سؤال: wen? / was?
```

### Lesson 4 · topic 4: Positionen im Satz — ترتيب الجملة

- Sections: 2 · tables: 1 · example rows: 5 · explanation chars (content+note): 163

#### de-L4-T4-S1-content — section "القاعدة / الفعل دايماً في الموضع الثاني"

**Expanded text (generate THIS):**

```text
الفعل المصرف دايمًا في الموضع التاني، والفاعل ممكن ييجي قبله أو بعده حسب بداية الجملة. زي Ich lerne heute Deutsch، أو Heute lerne ich Deutsch.
```

Clean spoken text (ttsClean) — generate from this:

```text
الفعل المصرف دايمًا في الموضع التاني، والفاعل ممكن ييجي قبله أو بعده حسب بداية الجملة. زي Ich lerne heute Deutsch، أو Heute lerne ich Deutsch.
```

- tzClipKey: `1wti01m0e5h` → `audio/egy1/1wti01m0e5h.mp3`
- Length: 142 chars expanded / 142 clean (was 71 raw)
- Previous key (superseded, clip exists): `1u4a89gvti2`
- Flags: contains digits; multi-line/list; section also has a table (visual, not in clip)

Original page text (reference only — do NOT generate):

```text
في الجملة الألمانية:
الفعل دايماً في الموضع 2
الفاعل بييجي قبله أو بعده
```

#### de-L4-T4-S1-note — section "القاعدة / الفعل دايماً في الموضع الثاني"

**Expanded text (generate THIS):**

```text
لو بدأنا الجملة بـ Morgens، يعني في الصباح، فهي خدت المكان الأول. والفعل isst لازم يفضل في الموضع التاني، فالفاعل Lina بييجي بعده: Morgens isst Lina ein Brot. ما ينفعش الفاعل ييجي قبل الفعل هنا.
```

Clean spoken text (ttsClean) — generate from this:

```text
لو بدأنا الجملة بـ Morgens، يعني في الصباح، فهي خدت المكان الأول. والفعل isst لازم يفضل في الموضع التاني، فالفاعل Lina بييجي بعده: Morgens isst Lina ein Brot. ما ينفعش الفاعل ييجي قبل الفعل هنا.
```

- tzClipKey: `1dw070ytwhd` → `audio/egy1/1dw070ytwhd.mp3`
- Length: 194 chars expanded / 194 clean (was 92 raw)
- Previous key (superseded, clip exists): `1g842rabuqr`
- Flags: Latin/target-language words mixed in; contains digits; multi-line/list; section also has a table (visual, not in clip)

Original page text (reference only — do NOT generate):

```text
لاحظ: لو بدأنا بـ Morgens
الفعل (isst) لازم يبقى في الموضع 2
والفاعل (Lina) بييجي بعد الفعل!
```

### Lesson 5 · topic 1: Uhrzeit — الوقت والساعة

- Sections: 3 · tables: 1 · example rows: 7 · explanation chars (content+note): 105

#### de-L5-T1-S1-content — section "القاعدة / طريقتين لقول الوقت"

**Expanded text (generate THIS):**

```text
فيه طريقتين لقول الوقت: inoffiziell غير رسمية للحياة اليومية مع الناس، زي halb acht. وoffiziell رسمية للمواعيد والجداول، زي sieben Uhr dreißig. المعنى واحد، والموقف هو اللي بيحدد الطريقة.
```

Clean spoken text (ttsClean) — generate from this:

```text
فيه طريقتين لقول الوقت: inoffiziell غير رسمية للحياة اليومية مع الناس، زي halb acht. وoffiziell رسمية للمواعيد والجداول، زي sieben Uhr dreißig. المعنى واحد، والموقف هو اللي بيحدد الطريقة.
```

- tzClipKey: `20aafznkjtt` → `audio/egy1/20aafznkjtt.mp3`
- Length: 187 chars expanded / 187 clean (was 105 raw)
- Previous key (superseded, clip exists): `1kkpxrfzjdp`
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip)

Original page text (reference only — do NOT generate):

```text
في الألماني فيه طريقتين:
① inoffiziell (غير رسمي) — للحياة اليومية
② offiziell (رسمي) — للمواعيد والجداول
```

### Lesson 5 · topic 2: Termine — المواعيد والاتفاقات

- Sections: 2 · tables: 1 · example rows: 5 · explanation chars (content+note): 147

#### de-L5-T2-S1-content — section "القاعدة / طلب موعد بأدب"

**Expanded text (generate THIS):**

```text
درجة الأدب بتفرق لما تطلب موعد. Ich will einen Termin بتتسمع كأنها أمر ومش مؤدبة. الأحسن Kann ich bitte einen Termin haben؟ ولو عايز أدب أكتر، خصوصًا في الشغل أو عند الدكتور، قول Ich hätte gern einen Termin. كل ما الكلام بقى ألطف، الانطباع بقى أحسن.
```

Clean spoken text (ttsClean) — generate from this:

```text
درجة الأدب بتفرق لما تطلب موعد. Ich will einen Termin بتتسمع كأنها أمر ومش مؤدبة. الأحسن Kann ich bitte einen Termin haben؟ ولو عايز أدب أكتر، خصوصًا في الشغل أو عند الدكتور، قول Ich hätte gern einen Termin. كل ما الكلام بقى ألطف، الانطباع بقى أحسن.
```

- tzClipKey: `10u2fgsu7lb` → `audio/egy1/10u2fgsu7lb.mp3`
- Length: 249 chars expanded / 249 clean (was 147 raw)
- Previous key (superseded, clip exists): `11vi66fi1a1`
- Flags: Latin/target-language words mixed in; multi-line/list; section also has 5 example rows (not in clip)

Original page text (reference only — do NOT generate):

```text
في الألماني فيه درجات أدب مختلفة:
غير مؤدب: Ich will einen Termin!
مؤدب: Kann ich bitte einen Termin haben?
مؤدب جداً: Ich hätte gern einen Termin.
```

### Lesson 5 · topic 3: Possessivartikel — ضمائر الملكية

- Sections: 2 · tables: 2 · example rows: 0 · explanation chars (content+note): 193

#### de-L5-T3-S1-content — section "القاعدة / mein/meine — بتاعي"

**Expanded text (generate THIS):**

```text
ضمائر الملكية زي mein بتتغير حسب تلات حاجات: الضمير نفسه، ich أو du أو er، وجنس الاسم اللي بعدها، والحالة، Nominativ ولا Akkusativ. مثال: mein Vater وmeine Mutter، لأن الأب مذكر والأم مؤنث.
```

Clean spoken text (ttsClean) — generate from this:

```text
ضمائر الملكية زي mein بتتغير حسب تلات حاجات: الضمير نفسه، ich أو du أو er، وجنس الاسم اللي بعدها، والحالة، Nominativ ولا Akkusativ. مثال: mein Vater وmeine Mutter، لأن الأب مذكر والأم مؤنث.
```

- tzClipKey: `1mpzwfsw9ot` → `audio/egy1/1mpzwfsw9ot.mp3`
- Length: 189 chars expanded / 189 clean (was 106 raw)
- Previous key (superseded, clip exists): `22wkbvstf61`
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip)

Original page text (reference only — do NOT generate):

```text
ضمائر الملكية بتتغير حسب:
① الضمير (ich/du/er...)
② جنس الاسم (der/das/die)
③ الحالة (Nominativ/Akkusativ)
```

#### de-L5-T3-S2-note — section "Nominativ / Akkusativ / التغيير في Akkusativ (مذكر فقط)"

**Expanded text (generate THIS):**

```text
في Akkusativ المذكر بس اللي بيتغير، فـ mein بتبقى meinen، زي Ich sehe meinen Vater. دي نفس قاعدة ein وkein اللي اتعلمناها قبل كده، يعني مفيش قاعدة جديدة، هي نفس الفكرة بتتكرر.
```

Clean spoken text (ttsClean) — generate from this:

```text
في Akkusativ المذكر بس اللي بيتغير، فـ mein بتبقى meinen، زي Ich sehe meinen Vater. دي نفس قاعدة ein وkein اللي اتعلمناها قبل كده، يعني مفيش قاعدة جديدة، هي نفس الفكرة بتتكرر.
```

- tzClipKey: `1ytre8t0o3o` → `audio/egy1/1ytre8t0o3o.mp3`
- Length: 175 chars expanded / 175 clean (was 87 raw)
- Previous key (superseded, clip exists): `z6i5wfxrt2`
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
بس المذكر بيتغير في Akkusativ:
mein → meinen
نفس قاعدة ein/kein اللي اتعلمناها قبل كده!
```

### Lesson 5 · topic 4: Modalverben — الأفعال المساعدة

- Sections: 3 · tables: 2 · example rows: 4 · explanation chars (content+note): 90

#### de-L5-T4-S2-content — section "ترتيب الجملة / Modalverben في Satzklammer"

**Expanded text (generate THIS):**

```text
الفعل المساعد Modalverb بييجي في الموضع التاني، والفعل الأساسي بيروح آخر الجملة بصيغته الأصلية Infinitiv من غير تصريف. مثال: Ich kann gut Deutsch sprechen. كأن الفعلين عاملين قوس حوالين الجملة.
```

Clean spoken text (ttsClean) — generate from this:

```text
الفعل المساعد Modalverb بييجي في الموضع التاني، والفعل الأساسي بيروح آخر الجملة بصيغته الأصلية Infinitiv من غير تصريف. مثال: Ich kann gut Deutsch sprechen. كأن الفعلين عاملين قوس حوالين الجملة.
```

- tzClipKey: `aqilh811hx` → `audio/egy1/aqilh811hx.mp3`
- Length: 193 chars expanded / 193 clean (was 90 raw)
- Previous key (superseded, clip exists): `our0r3wfeb`
- Flags: Latin/target-language words mixed in; contains digits; multi-line/list; section also has 4 example rows (not in clip)

Original page text (reference only — do NOT generate):

```text
الفعل المساعد (Modalverb) بييجي في الموضع 2
والفعل الأساسي (Infinitiv) بييجي في آخر الجملة
```

### Lesson 6 · topic 1: Ordinalzahlen & Datum — الأرقام الترتيبية والتاريخ

- Sections: 2 · tables: 1 · example rows: 3 · explanation chars (content+note): 194

#### de-L6-T1-S1-content — section "القاعدة / إزاي نقول التاريخ"

**Expanded text (generate THIS):**

```text
الأرقام الترتيبية، زي الأول والتاني والتالت، بنستخدمها خصوصًا في التواريخ. من واحد لتسعتاشر غالبًا بنزود ten، زي vierten. ومن عشرين وطالع بنزود sten، زي zwanzigsten. شوف الرقم صغير ولا كبير واختار النهاية.
```

Clean spoken text (ttsClean) — generate from this:

```text
الأرقام الترتيبية، زي الأول والتاني والتالت، بنستخدمها خصوصًا في التواريخ. من واحد لتسعتاشر غالبًا بنزود ten، زي vierten. ومن عشرين وطالع بنزود sten، زي zwanzigsten. شوف الرقم صغير ولا كبير واختار النهاية.
```

- tzClipKey: `10l2t1blxp9` → `audio/egy1/10l2t1blxp9.mp3`
- Length: 205 chars expanded / 205 clean (was 108 raw)
- Previous key (superseded, clip exists): `24o2clgkdqr`
- Flags: Latin/target-language words mixed in; contains digits; multi-line/list; section also has a table (visual, not in clip)

Original page text (reference only — do NOT generate):

```text
الأرقام الترتيبية (الأول، التاني، الثالث...) بتتكون بإضافة -ten أو -sten
من 1 لـ 19: -ten
من 20 وأكتر: -sten
```

#### de-L6-T1-S1-note — section "القاعدة / إزاي نقول التاريخ"

**Expanded text (generate THIS):**

```text
فيه تلات استثناءات في الأرقام الترتيبية: التالت dritten مش drei وبعدها ten، والسابع siebten مش sieben وبعدها ten، والتامن achten مش acht وبعدها ten. دي أشكال مختصرة، احفظها زي ما هي.
```

Clean spoken text (ttsClean) — generate from this:

```text
فيه تلات استثناءات في الأرقام الترتيبية: التالت dritten مش drei وبعدها ten، والسابع siebten مش sieben وبعدها ten، والتامن achten مش acht وبعدها ten. دي أشكال مختصرة، احفظها زي ما هي.
```

- tzClipKey: `ee4a84gwya` → `audio/egy1/ee4a84gwya.mp3`
- Length: 182 chars expanded / 182 clean (was 86 raw)
- Previous key (superseded, clip exists): `ghyudyq7f9`
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
لاحظ الاستثناءات: dritten (مش drei+ten)، siebten (مش sieben+ten)، achten (مش acht+ten)
```

### Lesson 6 · topic 2: Präteritum: haben & sein — الماضي البسيط

- Sections: 2 · tables: 1 · example rows: 5 · explanation chars (content+note): 130

#### de-L6-T2-S1-content — section "القاعدة / استخدام الماضي البسيط للحكي عن حدث فات"

**Expanded text (generate THIS):**

```text
في الكلام عن الماضي، أغلب الأفعال بنستخدم معاها Perfekt، لكن haben وsein بنستخدم معاهم Präteritum، الماضي البسيط. فبنقول Ich war gestern krank، وبنقول Ich hatte keine Zeit. دول هتسمعهم وتستخدمهم كتير جدًا، فاحفظ أشكالهم كويس من دلوقتي.
```

Clean spoken text (ttsClean) — generate from this:

```text
في الكلام عن الماضي، أغلب الأفعال بنستخدم معاها Perfekt، لكن haben وsein بنستخدم معاهم Präteritum، الماضي البسيط. فبنقول Ich war gestern krank، وبنقول Ich hatte keine Zeit. دول هتسمعهم وتستخدمهم كتير جدًا، فاحفظ أشكالهم كويس من دلوقتي.
```

- tzClipKey: `1fwx8a8dteh` → `audio/egy1/1fwx8a8dteh.mp3`
- Length: 235 chars expanded / 235 clean (was 130 raw)
- Previous key (superseded, clip exists): `1w2wwp2shr2`
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip)

Original page text (reference only — do NOT generate):

```text
في الألماني بنستخدم Präteritum لـ haben و sein عشان نحكي عن حاجة حصلت في الماضي — بدل Perfekt اللي بيستخدم لباقي الأفعال في الكلام
```

### Lesson 6 · topic 3: Personalpronomen im Akkusativ & für + Akkusativ

- Sections: 2 · tables: 1 · example rows: 6 · explanation chars (content+note): 90

#### de-L6-T3-S1-note — section "القاعدة / ضمائر المفعول به"

**Expanded text (generate THIS):**

```text
ضمائر المفعول به شكلها مختلف: es وsie ما بيتغيروش، لكن ich بتبقى mich، وdu بتبقى dich، وer بتبقى ihn، وwir بتبقى uns، وihr بتبقى euch. مثال: Ich sehe dich، يعني أنا شايفك.
```

Clean spoken text (ttsClean) — generate from this:

```text
ضمائر المفعول به شكلها مختلف: es وsie ما بيتغيروش، لكن ich بتبقى mich، وdu بتبقى dich، وer بتبقى ihn، وwir بتبقى uns، وihr بتبقى euch. مثال: Ich sehe dich، يعني أنا شايفك.
```

- tzClipKey: `ansos5ajx7` → `audio/egy1/ansos5ajx7.mp3`
- Length: 171 chars expanded / 171 clean (was 90 raw)
- Previous key (superseded, clip exists): `44t01qmpgp`
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
لاحظ: es و sie ما بيتغيروش، لكن ich→mich، du→dich، er→ihn، wir→uns، ihr→euch كلهم بيتغيروا
```

### Lesson 6 · topic 4: Trennbare Verben — الأفعال المنفصلة

- Sections: 3 · tables: 1 · example rows: 5 · explanation chars (content+note): 93

#### de-L6-T4-S1-content — section "القاعدة / البادئة بتنفصل وتروح آخر الجملة"

**Expanded text (generate THIS):**

```text
بعض الأفعال عندها بادئة Präfix بتنفصل عنها في الجملة العادية وبتروح آخر الجملة. مثال aufstehen: بنقول Ich stehe um sieben Uhr auf، فكلمة auf انفصلت وراحت الآخر. يعني الفعل اتقسم حتتين حوالين الجملة.
```

Clean spoken text (ttsClean) — generate from this:

```text
بعض الأفعال عندها بادئة Präfix بتنفصل عنها في الجملة العادية وبتروح آخر الجملة. مثال aufstehen: بنقول Ich stehe um sieben Uhr auf، فكلمة auf انفصلت وراحت الآخر. يعني الفعل اتقسم حتتين حوالين الجملة.
```

- tzClipKey: `vfb791la65` → `audio/egy1/vfb791la65.mp3`
- Length: 198 chars expanded / 198 clean (was 93 raw)
- Previous key (superseded, clip exists): `22ez5kl28i9`
- Flags: Latin/target-language words mixed in; section also has 3 example rows (not in clip)

Original page text (reference only — do NOT generate):

```text
بعض الأفعال الألمانية عندها بادئة (Präfix) بتنفصل عن الفعل في الجملة العادية وتروح آخر الجملة
```

### Lesson 7 · topic 1: Dativ — Artikel والصفات

- Sections: 2 · tables: 1 · example rows: 4 · explanation chars (content+note): 187

#### de-L7-T1-S1-content — section "القاعدة / الـ Artikel في حالة Dativ"

**Expanded text (generate THIS):**

```text
في حالة Dativ الأدوات بتتغير بشكل مختلف عن Nominativ وAkkusativ: dem للمذكر والمحايد، وder للمؤنث، وden للجمع. خلي بالك، der هنا للمؤنث مش للمذكر، ودي نقطة بتلخبط ناس كتير في الأول.
```

Clean spoken text (ttsClean) — generate from this:

```text
في حالة Dativ الأدوات بتتغير بشكل مختلف عن Nominativ وAkkusativ: dem للمذكر والمحايد، وder للمؤنث، وden للجمع. خلي بالك، der هنا للمؤنث مش للمذكر، ودي نقطة بتلخبط ناس كتير في الأول.
```

- tzClipKey: `1q8bxw16btp` → `audio/egy1/1q8bxw16btp.mp3`
- Length: 181 chars expanded / 181 clean (was 83 raw)
- Previous key (superseded, clip exists): `18bcbvg9yu2`
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip)

Original page text (reference only — do NOT generate):

```text
في الألماني، حالة Dativ بتتغير فيها الـ Artikel بشكل مختلف عن Nominativ و Akkusativ
```

#### de-L7-T1-S1-note — section "القاعدة / الـ Artikel في حالة Dativ"

**Expanded text (generate THIS):**

```text
في الجمع مع Dativ، الاسم نفسه بياخد n في آخره لو ما كانش بينتهي بيها أصلًا. مثال Mitarbeiter بتبقى Mitarbeitern. يعني التغيير مش في الأداة بس، الاسم كمان بيتغير، فخلي بالك وانت بتتكلم أو بتكتب.
```

Clean spoken text (ttsClean) — generate from this:

```text
في الجمع مع Dativ، الاسم نفسه بياخد n في آخره لو ما كانش بينتهي بيها أصلًا. مثال Mitarbeiter بتبقى Mitarbeitern. يعني التغيير مش في الأداة بس، الاسم كمان بيتغير، فخلي بالك وانت بتتكلم أو بتكتب.
```

- tzClipKey: `1lfog5jtlxx` → `audio/egy1/1lfog5jtlxx.mp3`
- Length: 193 chars expanded / 193 clean (was 104 raw)
- Previous key (superseded, clip exists): `cqxcef5ucj`
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
مهم جداً: في الجمع بحالة Dativ، الاسم بياخد -n في الآخر (لو مكانش عنده أصلاً)
Mitarbeiter → Mitarbeitern
```

### Lesson 7 · topic 2: Ortsangaben — zu / bei / aus / von + Dativ

- Sections: 3 · tables: 2 · example rows: 2 · explanation chars (content+note): 0

### Lesson 7 · topic 3: Sätze verbinden — und / oder / aber

- Sections: 2 · tables: 1 · example rows: 3 · explanation chars (content+note): 159

#### de-L7-T3-S1-content — section "القاعدة / ربط جملتين ببعض"

**Expanded text (generate THIS):**

```text
عشان نربط جملتين: und معناها و، وoder معناها أو، وaber معناها لكن ولازم فاصلة قبلها. والحلو إن ترتيب الجملة بعدهم بيفضل عادي، الفعل في الموضع التاني زي ما هو.
```

Clean spoken text (ttsClean) — generate from this:

```text
عشان نربط جملتين: und معناها و، وoder معناها أو، وaber معناها لكن ولازم فاصلة قبلها. والحلو إن ترتيب الجملة بعدهم بيفضل عادي، الفعل في الموضع التاني زي ما هو.
```

- tzClipKey: `1dbl94nd45b` → `audio/egy1/1dbl94nd45b.mp3`
- Length: 158 chars expanded / 158 clean (was 75 raw)
- Previous key (superseded, clip exists): `1ib3z0yvufo`
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
عشان نربط جملتين، بنستخدم:
und = و
oder = أو
aber = لكن (لازم فاصلة قبلها!)
```

#### de-L7-T3-S1-note — section "القاعدة / ربط جملتين ببعض"

**Expanded text (generate THIS):**

```text
قبل aber لازم دايمًا فاصلة، والفاصلة بالألماني اسمها Komma. أما مع und وoder فغالبًا من غير فاصلة لما بنربط جملتين قصيرين. افتكر: aber بتحب الفاصلة قبلها، والباقي غالبًا من غير.
```

Clean spoken text (ttsClean) — generate from this:

```text
قبل aber لازم دايمًا فاصلة، والفاصلة بالألماني اسمها Komma. أما مع und وoder فغالبًا من غير فاصلة لما بنربط جملتين قصيرين. افتكر: aber بتحب الفاصلة قبلها، والباقي غالبًا من غير.
```

- tzClipKey: `1j5bm1brwup` → `audio/egy1/1j5bm1brwup.mp3`
- Length: 177 chars expanded / 177 clean (was 84 raw)
- Previous key (superseded, clip exists): `pan8e6foh3`
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip)

Original page text (reference only — do NOT generate):

```text
⚠️ قاعدة مهمة: قبل aber لازم دايماً فاصلة (Komma)!
مع und و oder غالباً من غير فاصلة
```

### Lesson 7 · topic 4: Antworten auf Ja-/Nein-Fragen — ja / nein / doch

- Sections: 2 · tables: 1 · example rows: 3 · explanation chars (content+note): 208

#### de-L7-T4-S1-content — section "القاعدة / إزاي ترد على سؤال Ja/Nein"

**Expanded text (generate THIS):**

```text
السؤال الإيجابي بنرد عليه بـ Ja أو Nein عادي. لكن لو السؤال فيه نفي، زي nicht أو kein، وعايز ترد بالإيجاب، يعني العكس هو الصح، بنستخدم Doch بدل Ja. مثال: Hast du keinen Hunger؟ والرد Doch، يعني لأ، أنا جعان فعلًا.
```

Clean spoken text (ttsClean) — generate from this:

```text
السؤال الإيجابي بنرد عليه بـ Ja أو Nein عادي. لكن لو السؤال فيه نفي، زي nicht أو kein، وعايز ترد بالإيجاب، يعني العكس هو الصح، بنستخدم Doch بدل Ja. مثال: Hast du keinen Hunger؟ والرد Doch، يعني لأ، أنا جعان فعلًا.
```

- tzClipKey: `wknw32amb7` → `audio/egy1/wknw32amb7.mp3`
- Length: 213 chars expanded / 213 clean (was 126 raw)
- Previous key (superseded, clip exists): `20y19x06n9l`
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip)

Original page text (reference only — do NOT generate):

```text
لما السؤال إيجابي، بترد بـ Ja أو Nein عادي.
لكن لما السؤال يكون فيه نفي (nicht/kein)، وعايز ترد بالإيجاب، بتستخدم Doch بدل Ja!
```

#### de-L7-T4-S1-note — section "القاعدة / إزاي ترد على سؤال Ja/Nein"

**Expanded text (generate THIS):**

```text
Doch بتتقال بس لما السؤال يكون فيه نفي، nicht أو kein، وانت عايز تقول إن العكس هو الصحيح. يعني هي رد إيجابي على سؤال منفي، ودي وظيفتها الوحيدة، فما تستخدمهاش في أي رد وخلاص.
```

Clean spoken text (ttsClean) — generate from this:

```text
Doch بتتقال بس لما السؤال يكون فيه نفي، nicht أو kein، وانت عايز تقول إن العكس هو الصحيح. يعني هي رد إيجابي على سؤال منفي، ودي وظيفتها الوحيدة، فما تستخدمهاش في أي رد وخلاص.
```

- tzClipKey: `1eg4xw3wqou` → `audio/egy1/1eg4xw3wqou.mp3`
- Length: 173 chars expanded / 173 clean (was 82 raw)
- Previous key (superseded, clip exists): `6y49yqsvi3`
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip)

Original page text (reference only — do NOT generate):

```text
⚠️ Doch بتستخدم بس لما السؤال يبقى فيه نفي (nicht أو kein) وعايز ترد إن العكس صحيح
```

### Lesson 8 · topic 1: Imperativ — الأمر بالألماني

- Sections: 3 · tables: 2 · example rows: 4 · explanation chars (content+note): 258

#### de-L8-T1-S1-content — section "القاعدة / Imperativ mit du"

**Expanded text (generate THIS):**

```text
لأمر du بنشيل كلمة du وبنشيل نهاية st من الفعل: du kommst بتبقى Komm، وdu lernst بتبقى Lern. ولو الفعل فيه تغيير صوتي زي sprechen، بنقول Sprich.
```

Clean spoken text (ttsClean) — generate from this:

```text
لأمر du بنشيل كلمة du وبنشيل نهاية st من الفعل: du kommst بتبقى Komm، وdu lernst بتبقى Lern. ولو الفعل فيه تغيير صوتي زي sprechen، بنقول Sprich.
```

- tzClipKey: `pvgeigjxkm` → `audio/egy1/pvgeigjxkm.mp3`
- Length: 144 chars expanded / 144 clean (was 64 raw)
- Previous key (superseded, clip exists): `gpq2z3anrd`
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip)

Original page text (reference only — do NOT generate):

```text
لما نحول فعل من du للأمر، بنشيل "du" وبنشيل الـ -st من آخر الفعل
```

#### de-L8-T1-S1-note — section "القاعدة / Imperativ mit du"

**Expanded text (generate THIS):**

```text
sein شاذة في الأمر: du bist أمرها Sei، مش Bist، زي Sei bitte pünktlich. احفظها زي ما هي.
```

Clean spoken text (ttsClean) — generate from this:

```text
sein شاذة في الأمر: du bist أمرها Sei، مش Bist، زي Sei bitte pünktlich. احفظها زي ما هي.
```

- tzClipKey: `2bxxulyakp1` → `audio/egy1/2bxxulyakp1.mp3`
- Length: 88 chars expanded / 88 clean (was 41 raw)
- Previous key (superseded, clip exists): `11e7w4n0fha`
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip)

Original page text (reference only — do NOT generate):

```text
⚠️ du bist شاذة: الأمر منها Sei! مش Bist!
```

#### de-L8-T1-S2-note — section "القاعدة / Imperativ mit ihr و Sie"

**Expanded text (generate THIS):**

```text
مع ihr بنشيل ihr بس وبنسيب الفعل زي ما هو، زي Kommt. ومع Sie الرسمية بنقول الفعل الأول وبعده Sie، زي Kommen Sie. الشكل شبه السؤال، بس من غير علامة استفهام، والمعنى طلب أو تعليمة.
```

Clean spoken text (ttsClean) — generate from this:

```text
مع ihr بنشيل ihr بس وبنسيب الفعل زي ما هو، زي Kommt. ومع Sie الرسمية بنقول الفعل الأول وبعده Sie، زي Kommen Sie. الشكل شبه السؤال، بس من غير علامة استفهام، والمعنى طلب أو تعليمة.
```

- tzClipKey: `1les12unh1f` → `audio/egy1/1les12unh1f.mp3`
- Length: 178 chars expanded / 178 clean (was 98 raw)
- Previous key (superseded, clip exists): `1v2i2vbg0pf`
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
مع ihr: بنشيل "ihr" بس وبنسيب الفعل زي هو.
مع Sie: الفعل + Sie (زي السؤال بس من غير علامة استفهام)
```

#### de-L8-T1-S3-note — section "ترتيب الجملة / Imperativsätze — ترتيب جملة الأمر"

**Expanded text (generate THIS):**

```text
في جملة الأمر الفعل دايمًا في المكان الأول، Position eins، زي Komm bitte her. بنبدأ بيه على طول عشان الطلب يبقى واضح.
```

Clean spoken text (ttsClean) — generate from this:

```text
في جملة الأمر الفعل دايمًا في المكان الأول، Position eins، زي Komm bitte her. بنبدأ بيه على طول عشان الطلب يبقى واضح.
```

- tzClipKey: `9bk71svedr` → `audio/egy1/9bk71svedr.mp3`
- Length: 117 chars expanded / 117 clean (was 55 raw)
- Previous key (superseded, clip exists): `3vl92j6nh8`
- Flags: Latin/target-language words mixed in; contains digits; section also has 4 example rows (not in clip)

Original page text (reference only — do NOT generate):

```text
الفعل دايماً في المكان الأول (Position 1) في جملة الأمر
```

### Lesson 8 · topic 2: dürfen — müssen — sollen

- Sections: 3 · tables: 2 · example rows: 3 · explanation chars (content+note): 216

#### de-L8-T2-S1-note — section "القاعدة / müssen – nicht dürfen – dürfen"

**Expanded text (generate THIS):**

```text
müssen يعني لازم، فيه واجب أو ضرورة. وdürfen nicht يعني ممنوع خالص. وdürfen لوحدها يعني مسموح، عندك إذن. الفرق هو كلمة nicht، فخلي بالك.
```

Clean spoken text (ttsClean) — generate from this:

```text
müssen يعني لازم، فيه واجب أو ضرورة. وdürfen nicht يعني ممنوع خالص. وdürfen لوحدها يعني مسموح، عندك إذن. الفرق هو كلمة nicht، فخلي بالك.
```

- tzClipKey: `24rdgqfoc1y` → `audio/egy1/24rdgqfoc1y.mp3`
- Length: 136 chars expanded / 136 clean (was 60 raw)
- Previous key (superseded, clip exists): `15ag1s82lh8`
- Flags: Latin/target-language words mixed in; section also has 3 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
müssen = لازم (واجب) / dürfen nicht = ممنوع / dürfen = مسموح
```

#### de-L8-T2-S3-note — section "تصريف sollen / تصريف الفعل sollen"

**Expanded text (generate THIS):**

```text
sollen بنستخدمه لما حد تاني، زي الدكتور، بيقولنا نعمل حاجة، يعني التعليمات جاية من بره مش من رغبتنا. مثال: Die Ärztin sagt: Wechseln Sie den Verband! وبعدين Frau Pohn erzählt: Ich soll den Verband wechseln. يعني هي بتحكي إنها المفروض تغير الرباط بناء على كلام الدكتورة.
```

Clean spoken text (ttsClean) — generate from this:

```text
sollen بنستخدمه لما حد تاني، زي الدكتور، بيقولنا نعمل حاجة، يعني التعليمات جاية من بره مش من رغبتنا. مثال: Die Ärztin sagt: Wechseln Sie den Verband! وبعدين Frau Pohn erzählt: Ich soll den Verband wechseln. يعني هي بتحكي إنها المفروض تغير الرباط بناء على كلام الدكتورة.
```

- tzClipKey: `g40mxm1vlz` → `audio/egy1/g40mxm1vlz.mp3`
- Length: 269 chars expanded / 269 clean (was 156 raw)
- Previous key (superseded, clip exists): `1wza1xu7fyp`
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip)

Original page text (reference only — do NOT generate):

```text
sollen بنستخدمه لما حد تاني (زي الدكتور) بيقولنا نعمل حاجة:
Die Ärztin sagt: "Wechseln Sie den Verband!"
Frau Pohn erzählt: "Ich soll den Verband wechseln."
```

### Lesson 9 · topic 1: sein + Adjektiv — وصف الشقة

- Sections: 1 · tables: 0 · example rows: 4 · explanation chars (content+note): 192

#### de-L9-T1-S1-content — section "القاعدة / sein + صفة لوصف حاجة"

**Expanded text (generate THIS):**

```text
بنستخدم sein وبعدها صفة عشان نوصف الشقة أو أي حاجة، زي Die Wohnung ist groß. وممكن نزود قبل الصفة nicht للنفي، أو sehr بمعنى جدًا، أو zu بمعنى أكتر من اللازم، عشان نغير الدرجة من غير ما نغير الصفة نفسها.
```

Clean spoken text (ttsClean) — generate from this:

```text
بنستخدم sein وبعدها صفة عشان نوصف الشقة أو أي حاجة، زي Die Wohnung ist groß. وممكن نزود قبل الصفة nicht للنفي، أو sehr بمعنى جدًا، أو zu بمعنى أكتر من اللازم، عشان نغير الدرجة من غير ما نغير الصفة نفسها.
```

- tzClipKey: `j9d2v5vieb` → `audio/egy1/j9d2v5vieb.mp3`
- Length: 203 chars expanded / 203 clean (was 111 raw)
- Previous key (superseded, clip exists): `1rz4hayzd3x`
- Flags: Latin/target-language words mixed in; section also has 4 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
بنستخدم sein + صفة عشان نوصف الشقة أو أي حاجة، وممكن نضيف كلمات زي nicht / sehr / zu قبل الصفة عشان نغير الدرجة
```

#### de-L9-T1-S1-note — section "القاعدة / sein + صفة لوصف حاجة"

**Expanded text (generate THIS):**

```text
sehr teuer يعني غالية جدًا، وده وصف عادي للدرجة. أما zu teuer فمعناها غالية أكتر من اللازم، يعني السعر بقى مشكلة ومش مناسب. كلمة zu دايمًا فيها إحساس إن الحاجة زادت عن حدها.
```

Clean spoken text (ttsClean) — generate from this:

```text
sehr teuer يعني غالية جدًا، وده وصف عادي للدرجة. أما zu teuer فمعناها غالية أكتر من اللازم، يعني السعر بقى مشكلة ومش مناسب. كلمة zu دايمًا فيها إحساس إن الحاجة زادت عن حدها.
```

- tzClipKey: `11k6nz2pze5` → `audio/egy1/11k6nz2pze5.mp3`
- Length: 173 chars expanded / 173 clean (was 81 raw)
- Previous key (superseded, clip exists): `sz7mwfnk7a`
- Flags: Latin/target-language words mixed in; section also has 4 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
sehr teuer = غالية جداً (وصف عادي) / zu teuer = غالية أكتر من اللازم (فيها مشكلة)
```

### Lesson 9 · topic 2: Wechselpräpositionen — Wohin? (Akkusativ) و Wo? (Dativ)

- Sections: 3 · tables: 3 · example rows: 0 · explanation chars (content+note): 164

#### de-L9-T2-S1-note — section "القاعدة / Wohin? → in + Akkusativ"

**Expanded text (generate THIS):**

```text
Wohin يعني رايح فين، وفيها اتجاه وحركة من مكان لمكان، فحرف in بياخد Akkusativ. مثال: Ich gehe in den Park. الحركة هي العلامة.
```

Clean spoken text (ttsClean) — generate from this:

```text
Wohin يعني رايح فين، وفيها اتجاه وحركة من مكان لمكان، فحرف in بياخد Akkusativ. مثال: Ich gehe in den Park. الحركة هي العلامة.
```

- tzClipKey: `1k8nqo06xgg` → `audio/egy1/1k8nqo06xgg.mp3`
- Length: 125 chars expanded / 125 clean (was 51 raw)
- Previous key (superseded, clip exists): `1uhtga5pj24`
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
Wohin? = رايح فين؟ (في اتجاه/حركة) → in + Akkusativ
```

#### de-L9-T2-S2-note — section "القاعدة / Wo? → in + Dativ"

**Expanded text (generate THIS):**

```text
Wo يعني فين، لمكان ثابت، فحرف in بياخد Dativ. مثال: Ich bin im Park. الثبات هو العلامة.
```

Clean spoken text (ttsClean) — generate from this:

```text
Wo يعني فين، لمكان ثابت، فحرف in بياخد Dativ. مثال: Ich bin im Park. الثبات هو العلامة.
```

- tzClipKey: `16gb98rxr33` → `audio/egy1/16gb98rxr33.mp3`
- Length: 87 chars expanded / 87 clean (was 35 raw)
- Previous key (superseded, clip exists): `1eaoex6xkv`
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
Wo? = فين؟ (مكان ثابت) → in + Dativ
```

#### de-L9-T2-S3-note — section "الأشكال المختصرة / Kurzformen"

**Expanded text (generate THIS):**

```text
نفس القاعدة مع حروف تانية: an وauf وhinter وneben وüber وunter وvor وzwischen. كلها بتاخد Akkusativ مع الحركة والاتجاه، وDativ مع المكان الثابت. اسأل نفسك: فيه حركة ولا ثبات؟
```

Clean spoken text (ttsClean) — generate from this:

```text
نفس القاعدة مع حروف تانية: an وauf وhinter وneben وüber وunter وvor وzwischen. كلها بتاخد Akkusativ مع الحركة والاتجاه، وDativ مع المكان الثابت. اسأل نفسك: فيه حركة ولا ثبات؟
```

- tzClipKey: `1tpoejdtkby` → `audio/egy1/1tpoejdtkby.mp3`
- Length: 174 chars expanded / 174 clean (was 78 raw)
- Previous key (superseded, clip exists): `uvt10cpzf1`
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip)

Original page text (reference only — do NOT generate):

```text
نفس القاعدة بتتطبق كمان مع: an, auf, hinter, neben, über, unter, vor, zwischen
```

### Lesson 9 · topic 3: Wo genau? — حروف جر المكان (an/auf/hinter/in/neben/über/unter/vor/zwischen)

- Sections: 1 · tables: 0 · example rows: 4 · explanation chars (content+note): 204

#### de-L9-T3-S1-content — section "القاعدة / حروف جر تحديد المكان + Dativ"

**Expanded text (generate THIS):**

```text
الحروف دي بتجاوب على سؤال Wo، يعني فين بالظبط، وبتوصف مكان الحاجة بدقة. ولما المكان يكون ثابت، الحاجة موجودة هناك ومش بتتحرك، الحروف دي بتاخد Dativ. افتكر: مكان ثابت يعني Dativ.
```

Clean spoken text (ttsClean) — generate from this:

```text
الحروف دي بتجاوب على سؤال Wo، يعني فين بالظبط، وبتوصف مكان الحاجة بدقة. ولما المكان يكون ثابت، الحاجة موجودة هناك ومش بتتحرك، الحروف دي بتاخد Dativ. افتكر: مكان ثابت يعني Dativ.
```

- tzClipKey: `1na9fpa6b4h` → `audio/egy1/1na9fpa6b4h.mp3`
- Length: 177 chars expanded / 177 clean (was 86 raw)
- Previous key (superseded, clip exists): `1mt7xbvwrd0`
- Flags: Latin/target-language words mixed in; section also has 4 example rows (not in clip)

Original page text (reference only — do NOT generate):

```text
كل الحروف دي بتجاوب على سؤال 'Wo?' (فين بالظبط؟) وبتاخد Dativ لما تكون بتوصف مكان ثابت
```

#### de-L9-T3-S1-note — section "القاعدة / حروف جر تحديد المكان + Dativ"

**Expanded text (generate THIS):**

```text
راجع معاني حروف المكان: an على سطح عمودي أو جمب، وauf فوق وملاصق للسطح، وhinter ورا، وin جوه، وneben جمب، وüber فوق بس معلق ومش لامس، وunter تحت، وvor قدام، وzwischen بين حاجتين. مثال: Das Buch liegt auf dem Tisch.
```

Clean spoken text (ttsClean) — generate from this:

```text
راجع معاني حروف المكان: an على سطح عمودي أو جمب، وauf فوق وملاصق للسطح، وhinter ورا، وin جوه، وneben جمب، وüber فوق بس معلق ومش لامس، وunter تحت، وvor قدام، وzwischen بين حاجتين. مثال: Das Buch liegt auf dem Tisch.
```

- tzClipKey: `ks48w1tp4w` → `audio/egy1/ks48w1tp4w.mp3`
- Length: 214 chars expanded / 214 clean (was 118 raw)
- Previous key (superseded, clip exists): `nitccjf16`
- Flags: Latin/target-language words mixed in; section also has 4 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
an=على/جمب / auf=فوق (ملاصق) / hinter=ورا / in=جوه / neben=جمب / über=فوق (معلق) / unter=تحت / vor=قدام / zwischen=بين
```

### Lesson 10 · topic 1: Partizip II — تكوين الماضي التام

- Sections: 3 · tables: 3 · example rows: 0 · explanation chars (content+note): 169

#### de-L10-T1-S1-note — section "القاعدة / الأفعال المنتظمة (regelmäßige Verben)"

**Expanded text (generate THIS):**

```text
المنتظم: ge، وبعدها الجذر، وt في الآخر، زي gelernt وgemacht.
```

Clean spoken text (ttsClean) — generate from this:

```text
المنتظم: ge، وبعدها الجذر، وt في الآخر، زي gelernt وgemacht.
```

- tzClipKey: `24let4o9fzd` → `audio/egy1/24let4o9fzd.mp3`
- Length: 60 chars expanded / 60 clean (was 27 raw)
- Previous key (superseded, clip exists): `1n3djfaebu0`
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
القاعدة: ge + جذر الفعل + t
```

#### de-L10-T1-S2-note — section "القاعدة / الأفعال اللي بتنتهي بـ -ieren"

**Expanded text (generate THIS):**

```text
الأفعال اللي بتنتهي بـ ieren ما بتاخدش ge في الأول، بس بتاخد t في الآخر: recherchieren بتبقى recherchiert، وstudieren بتبقى studiert. شيل ge من حسابك مع الأفعال دي وحط t بس.
```

Clean spoken text (ttsClean) — generate from this:

```text
الأفعال اللي بتنتهي بـ ieren ما بتاخدش ge في الأول، بس بتاخد t في الآخر: recherchieren بتبقى recherchiert، وstudieren بتبقى studiert. شيل ge من حسابك مع الأفعال دي وحط t بس.
```

- tzClipKey: `whgu6sgltx` → `audio/egy1/whgu6sgltx.mp3`
- Length: 173 chars expanded / 173 clean (was 82 raw)
- Previous key (superseded, clip exists): `1rxq0w77zni`
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
الأفعال دي من غير ge- في الأول، بس بتاخد -t في الآخر: recherchieren → recherchiert
```

#### de-L10-T1-S3-note — section "القاعدة / الأفعال الشاذة (unregelmäßige Verben)"

**Expanded text (generate THIS):**

```text
الشاذ: ge في الأول، وجذر متغير، وen في الآخر، زي gesehen وgetrunken. مفيش قاعدة ثابتة للجذر، فالأشكال دي لازم تتحفظ.
```

Clean spoken text (ttsClean) — generate from this:

```text
الشاذ: ge في الأول، وجذر متغير، وen في الآخر، زي gesehen وgetrunken. مفيش قاعدة ثابتة للجذر، فالأشكال دي لازم تتحفظ.
```

- tzClipKey: `1j2e6n62eqe` → `audio/egy1/1j2e6n62eqe.mp3`
- Length: 116 chars expanded / 116 clean (was 60 raw)
- Previous key (superseded, clip exists): `9pi7taezz7`
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
القاعدة: ge + جذر متغير + en (لازم تحفظها، مفيش قاعدة ثابتة)
```

### Lesson 10 · topic 2: Perfekt mit haben — الزمن التام بـ haben

- Sections: 2 · tables: 1 · example rows: 2 · explanation chars (content+note): 107

#### de-L10-T2-S1-note — section "القاعدة / تصريف haben + Partizip II"

**Expanded text (generate THIS):**

```text
أغلب الأفعال في Perfekt بتاخد haben، زي Ich habe gelernt. لو شاكك، اختارها.
```

Clean spoken text (ttsClean) — generate from this:

```text
أغلب الأفعال في Perfekt بتاخد haben، زي Ich habe gelernt. لو شاكك، اختارها.
```

- tzClipKey: `139vg91vitm` → `audio/egy1/139vg91vitm.mp3`
- Length: 75 chars expanded / 75 clean (was 39 raw)
- Previous key (superseded, clip exists): `1ncbmeckjuj`
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip)

Original page text (reference only — do NOT generate):

```text
أغلب الأفعال بتاخد haben في الـ Perfekt
```

#### de-L10-T2-S2-content — section "ترتيب الجملة / Satzklammer — القوس الفعلي"

**Expanded text (generate THIS):**

```text
في Perfekt، الفعل المساعد haben أو sein بييجي في المكان التاني، وPartizip II بيروح آخر الجملة خالص، زي Ich habe gestern Deutsch gelernt. كأنهم قوس بيحضن الجملة.
```

Clean spoken text (ttsClean) — generate from this:

```text
في Perfekt، الفعل المساعد haben أو sein بييجي في المكان التاني، وPartizip II بيروح آخر الجملة خالص، زي Ich habe gestern Deutsch gelernt. كأنهم قوس بيحضن الجملة.
```

- tzClipKey: `29ful3gso7n` → `audio/egy1/29ful3gso7n.mp3`
- Length: 160 chars expanded / 160 clean (was 68 raw)
- Previous key (superseded, clip exists): `e510f8o2rj`
- Flags: Latin/target-language words mixed in; section also has 2 example rows (not in clip)

Original page text (reference only — do NOT generate):

```text
haben/sein بييجي في المكان التاني، و Partizip II بييجي في آخر الجملة
```

### Lesson 10 · topic 3: Perfekt mit sein — أفعال الحركة والتغيير

- Sections: 2 · tables: 1 · example rows: 0 · explanation chars (content+note): 286

#### de-L10-T3-S1-note — section "القاعدة / Verben der Ortsveränderung — أفعال الانتقال من مكان لمكان"

**Expanded text (generate THIS):**

```text
فعلان شاذان بياخدوا sein في الماضي رغم إنهم مش حركة: bleiben وصيغتها ist geblieben، وpassieren وصيغتها ist passiert. دول استثناءات، احفظهم زي ما هم وما تطبقش عليهم قاعدة الحركة.
```

Clean spoken text (ttsClean) — generate from this:

```text
فعلان شاذان بياخدوا sein في الماضي رغم إنهم مش حركة: bleiben وصيغتها ist geblieben، وpassieren وصيغتها ist passiert. دول استثناءات، احفظهم زي ما هم وما تطبقش عليهم قاعدة الحركة.
```

- tzClipKey: `1h16px7nho4` → `audio/egy1/1h16px7nho4.mp3`
- Length: 177 chars expanded / 177 clean (was 94 raw)
- Previous key (superseded, clip exists): `1mxlh0det4l`
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
! bleiben → ist geblieben (شاذة، مش حركة بس بتاخد sein)
! passieren → ist passiert (شاذة برضو)
```

#### de-L10-T3-S2-content — section "القاعدة / متى نستخدم sein؟"

**Expanded text (generate THIS):**

```text
بنستخدم sein بدل haben مع تلات مجموعات: أفعال الحركة من مكان لمكان، زي fahren وgehen وkommen وfliegen وlaufen. وأفعال تغيير الحالة، زي aufstehen وeinschlafen. واستثناءات تتحفظ: bleiben وpassieren وsein وwerden. مثال: Ich bin nach Berlin gefahren، وIch bin um sieben Uhr aufgestanden. لو فيه انتقال أو تغيير، فكر في sein الأول.
```

Clean spoken text (ttsClean) — generate from this:

```text
بنستخدم sein بدل haben مع تلات مجموعات: أفعال الحركة من مكان لمكان، زي fahren وgehen وkommen وfliegen وlaufen. وأفعال تغيير الحالة، زي aufstehen وeinschlafen. واستثناءات تتحفظ: bleiben وpassieren وsein وwerden. مثال: Ich bin nach Berlin gefahren، وIch bin um sieben Uhr aufgestanden. لو فيه انتقال أو تغيير، فكر في sein الأول.
```

- tzClipKey: `1dg5rwzd4ju` → `audio/egy1/1dg5rwzd4ju.mp3`
- Length: 326 chars expanded / 326 clean (was 192 raw)
- Previous key (superseded, clip exists): `1bmfvw486b2`
- Flags: Latin/target-language words mixed in; contains digits; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
بنستخدم sein بدل haben مع:
1. أفعال الحركة من مكان لمكان (A → B): fahren, gehen, kommen, fliegen, laufen
2. أفعال التغيير: aufstehen, einschlafen
3. استثناءات: bleiben, passieren, sein, werden
```

### Lesson 11 · topic 1: Welcher? / dieser — السؤال والإشارة

- Sections: 2 · tables: 2 · example rows: 0 · explanation chars (content+note): 376

#### de-L11-T1-S1-content — section "القاعدة / Interrogativartikel: Welcher? Welches? Welche?"

**Expanded text (generate THIS):**

```text
Welcher وWelches وWelche بنسأل بيهم عن حاجة معينة من نوع معروف، زي أنهي بنطلون؟ الشكل حسب جنس الاسم: Welcher للمذكر، وWelches للمحايد، وWelche للمؤنث والجمع. إحنا عارفين النوع وعايزين نحدد واحد بعينه.
```

Clean spoken text (ttsClean) — generate from this:

```text
Welcher وWelches وWelche بنسأل بيهم عن حاجة معينة من نوع معروف، زي أنهي بنطلون؟ الشكل حسب جنس الاسم: Welcher للمذكر، وWelches للمحايد، وWelche للمؤنث والجمع. إحنا عارفين النوع وعايزين نحدد واحد بعينه.
```

- tzClipKey: `20vivujwup8` → `audio/egy1/20vivujwup8.mp3`
- Length: 200 chars expanded / 200 clean (was 87 raw)
- Previous key (superseded, clip exists): `1ayxs9g3c20`
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip)

Original page text (reference only — do NOT generate):

```text
بنستخدم Welcher/Welches/Welche عشان نسأل عن حاجة معينة من نوع معروف — زي 'أنهي بنطلون؟'
```

#### de-L11-T1-S1-note — section "القاعدة / Interrogativartikel: Welcher? Welches? Welche?"

**Expanded text (generate THIS):**

```text
شوف الأمثلة: Welcher Mantel gefällt dir؟ لأن Mantel مذكر. وWelches T-Shirt kaufst du؟ لأن T-Shirt محايد. وWelche Jacke findest du gut؟ لأن Jacke مؤنث. الأداة بتتغير حسب جنس الاسم بعدها.
```

Clean spoken text (ttsClean) — generate from this:

```text
شوف الأمثلة: Welcher Mantel gefällt dir؟ لأن Mantel مذكر. وWelches T-Shirt kaufst du؟ لأن T-Shirt محايد. وWelche Jacke findest du gut؟ لأن Jacke مؤنث. الأداة بتتغير حسب جنس الاسم بعدها.
```

- tzClipKey: `2ftn0968t9b` → `audio/egy1/2ftn0968t9b.mp3`
- Length: 185 chars expanded / 185 clean (was 89 raw)
- Previous key (superseded, clip exists): `26d9jlhcw5q`
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip)

Original page text (reference only — do NOT generate):

```text
مثال: Welcher Mantel gefällt dir? Welches T-Shirt kaufst du? Welche Jacke findest du gut?
```

#### de-L11-T1-S2-content — section "القاعدة / Demonstrativartikel: dieser / dieses / diese"

**Expanded text (generate THIS):**

```text
dieser وdieses وdiese بنشاور بيهم على حاجة معينة، زي البنطلون ده. الشكل حسب جنس الاسم: dieser للمذكر، وdieses للمحايد، وdiese للمؤنث والجمع.
```

Clean spoken text (ttsClean) — generate from this:

```text
dieser وdieses وdiese بنشاور بيهم على حاجة معينة، زي البنطلون ده. الشكل حسب جنس الاسم: dieser للمذكر، وdieses للمحايد، وdiese للمؤنث والجمع.
```

- tzClipKey: `mncwvedh29` → `audio/egy1/mncwvedh29.mp3`
- Length: 140 chars expanded / 140 clean (was 72 raw)
- Previous key (superseded, clip exists): `22q1yo71nh1`
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip)

Original page text (reference only — do NOT generate):

```text
بنستخدم dieser/dieses/diese عشان نشاور على حاجة معينة — زي 'البنطلون ده'
```

#### de-L11-T1-S2-note — section "القاعدة / Demonstrativartikel: dieser / dieses / diese"

**Expanded text (generate THIS):**

```text
أمثلة كاملة: Dieser Mantel ist toll، يعني المعطف ده رائع. وIch finde diese Jacke hier daneben viel besser، يعني الجاكيت اللي جمبه أحلى بكتير. وMit diesem T-Shirt kannst du nichts falsch machen، ولاحظ diesem في Dativ عشان قبلها mit.
```

Clean spoken text (ttsClean) — generate from this:

```text
أمثلة كاملة: Dieser Mantel ist toll، يعني المعطف ده رائع. وIch finde diese Jacke hier daneben viel besser، يعني الجاكيت اللي جمبه أحلى بكتير. وMit diesem T-Shirt kannst du nichts falsch machen، ولاحظ diesem في Dativ عشان قبلها mit.
```

- tzClipKey: `1ijujt8gutf` → `audio/egy1/1ijujt8gutf.mp3`
- Length: 231 chars expanded / 231 clean (was 128 raw)
- Previous key (superseded, clip exists): `1gcdz30vupv`
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip)

Original page text (reference only — do NOT generate):

```text
مثال: Dieser Mantel ist toll. Ich finde diese Jacke hier daneben viel besser. Mit diesem T-Shirt kannst du nichts falsch machen.
```

### Lesson 11 · topic 2: Personalpronomen im Dativ — أفعال بتاخد Dativ

- Sections: 2 · tables: 1 · example rows: 5 · explanation chars (content+note): 89

#### de-L11-T2-S1-note — section "القاعدة / ضمائر الـ Dativ"

**Expanded text (generate THIS):**

```text
دي نفس ضمائر Dativ اللي اتعلمناها، زي mir وdir وihm وihr وuns وeuch، بس هنا بنستخدمهم مع أفعال اللبس والتسوق. مثال: Die Jacke gefällt mir، يعني الجاكيت عاجبني. القاعدة قديمة والسياق جديد.
```

Clean spoken text (ttsClean) — generate from this:

```text
دي نفس ضمائر Dativ اللي اتعلمناها، زي mir وdir وihm وihr وuns وeuch، بس هنا بنستخدمهم مع أفعال اللبس والتسوق. مثال: Die Jacke gefällt mir، يعني الجاكيت عاجبني. القاعدة قديمة والسياق جديد.
```

- tzClipKey: `1mashuiwg49` → `audio/egy1/1mashuiwg49.mp3`
- Length: 187 chars expanded / 187 clean (was 89 raw)
- Previous key (superseded, clip exists): `114ixijrbcn`
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip)

Original page text (reference only — do NOT generate):

```text
دول نفس ضمائر الـ Dativ اللي اتعلمناها قبل كده — بس هنا بنستخدمهم مع أفعال اللبس والتسوق.
```

### Lesson 11 · topic 3: Partizip II — Verben mit Präfix

- Sections: 2 · tables: 2 · example rows: 0 · explanation chars (content+note): 365

#### de-L11-T3-S1-content — section "القاعدة / الأفعال المنفصلة (trennbare Verben)"

**Expanded text (generate THIS):**

```text
الفعل المنفصل بياخد ge في النص، بين البادئة والجذر، مش في الأول خالص. مثال: einkaufen بتبقى eingekauft، وaufstehen بتبقى aufgestanden.
```

Clean spoken text (ttsClean) — generate from this:

```text
الفعل المنفصل بياخد ge في النص، بين البادئة والجذر، مش في الأول خالص. مثال: einkaufen بتبقى eingekauft، وaufstehen بتبقى aufgestanden.
```

- tzClipKey: `1f23u94xau2` → `audio/egy1/1f23u94xau2.mp3`
- Length: 134 chars expanded / 134 clean (was 56 raw)
- Previous key (superseded, clip exists): `pqpy9hips6`
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip)

Original page text (reference only — do NOT generate):

```text
الفعل المنفصل بياخد -ge- في النص، بين البادئة وجذر الفعل
```

#### de-L11-T3-S1-note — section "القاعدة / الأفعال المنفصلة (trennbare Verben)"

**Expanded text (generate THIS):**

```text
البادئات المنفصلة المشهورة: ab وan وauf وaus وein وmit وzu وzurück، وبننطقها بالضغط عليها. وفي الماضي ge بتيجي بين البادئة والجذر، زي eingekauft. وخلي بالك: anprobieren ما بياخدش ge لأنه بينتهي بـ ieren، فصيغته anprobiert. قاعدة ieren بتكسب حتى مع الفعل المنفصل.
```

Clean spoken text (ttsClean) — generate from this:

```text
البادئات المنفصلة المشهورة: ab وan وauf وaus وein وmit وzu وzurück، وبننطقها بالضغط عليها. وفي الماضي ge بتيجي بين البادئة والجذر، زي eingekauft. وخلي بالك: anprobieren ما بياخدش ge لأنه بينتهي بـ ieren، فصيغته anprobiert. قاعدة ieren بتكسب حتى مع الفعل المنفصل.
```

- tzClipKey: `1paf56kdont` → `audio/egy1/1paf56kdont.mp3`
- Length: 262 chars expanded / 262 clean (was 154 raw)
- Previous key (superseded, clip exists): `mh84s3qkdm`
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip)

Original page text (reference only — do NOT generate):

```text
البادئات المنفصلة: ab-, an-, auf-, aus-, ein-, mit-, zu-, zurück- ... — وبتتنطق بالضغط عليها.
⚠️ an|probieren من غير ge- لأنه بينتهي بـ -ieren: anprobiert
```

#### de-L11-T3-S2-content — section "القاعدة / الأفعال الغير منفصلة (nicht trennbare Verben)"

**Expanded text (generate THIS):**

```text
الفعل غير المنفصل ما بياخدش ge خالص في Partizip II، زي besucht وerklärt. لو البادئة غير منفصلة، شيل ge من حسابك.
```

Clean spoken text (ttsClean) — generate from this:

```text
الفعل غير المنفصل ما بياخدش ge خالص في Partizip II، زي besucht وerklärt. لو البادئة غير منفصلة، شيل ge من حسابك.
```

- tzClipKey: `nrspwjeh17` → `audio/egy1/nrspwjeh17.mp3`
- Length: 112 chars expanded / 112 clean (was 52 raw)
- Previous key (superseded, clip exists): `1z37kveqlx`
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip)

Original page text (reference only — do NOT generate):

```text
الفعل الغير منفصل ما بياخدش ge- خالص في الماضي التام
```

#### de-L11-T3-S2-note — section "القاعدة / الأفعال الغير منفصلة (nicht trennbare Verben)"

**Expanded text (generate THIS):**

```text
البادئات غير المنفصلة: be وempf وent وer وge وver وzer. الأفعال اللي بتبدأ بيها ما بتاخدش ge إضافية في Partizip II، زي verstanden وbezahlt. احفظ البادئات دي وهتريحك في أفعال كتير.
```

Clean spoken text (ttsClean) — generate from this:

```text
البادئات غير المنفصلة: be وempf وent وer وge وver وzer. الأفعال اللي بتبدأ بيها ما بتاخدش ge إضافية في Partizip II، زي verstanden وbezahlt. احفظ البادئات دي وهتريحك في أفعال كتير.
```

- tzClipKey: `12fxg4hyejl` → `audio/egy1/12fxg4hyejl.mp3`
- Length: 179 chars expanded / 179 clean (was 103 raw)
- Previous key (superseded, clip exists): `wccue717d9`
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip)

Original page text (reference only — do NOT generate):

```text
البادئات الغير منفصلة: be-, emp(f)-, ent-, er-, ge-, ver-, zer- — دي ما بتاخدش -ge- في الـ Partizip II.
```

### Lesson 12 · topic 1: Pronomen man — الضمير العام

- Sections: 1 · tables: 0 · example rows: 4 · explanation chars (content+note): 165

#### de-L12-T1-S1-content — section "القاعدة / man + الفعل في Person 3 Singular"

**Expanded text (generate THIS):**

```text
man بنستخدمها للكلام العام عن الناس من غير تحديد مين بالظبط، زي الواحد أو الناس عمومًا. مثال: Man spricht hier Deutsch، يعني الناس هنا بتتكلم ألماني. وMan kann hier parken، يعني الواحد يقدر يركن هنا.
```

Clean spoken text (ttsClean) — generate from this:

```text
man بنستخدمها للكلام العام عن الناس من غير تحديد مين بالظبط، زي الواحد أو الناس عمومًا. مثال: Man spricht hier Deutsch، يعني الناس هنا بتتكلم ألماني. وMan kann hier parken، يعني الواحد يقدر يركن هنا.
```

- tzClipKey: `mkayoqfwaq` → `audio/egy1/mkayoqfwaq.mp3`
- Length: 199 chars expanded / 199 clean (was 90 raw)
- Previous key (superseded, clip exists): `1yd3cge7wjj`
- Flags: Latin/target-language words mixed in; section also has 4 example rows (not in clip)

Original page text (reference only — do NOT generate):

```text
بنستخدم man لما نتكلم بشكل عام، من غير ما نحدد مين بالظبط — زي 'الواحد' أو 'الناس' بالعربي
```

#### de-L12-T1-S1-note — section "القاعدة / man + الفعل في Person 3 Singular"

**Expanded text (generate THIS):**

```text
man بتتصرف زي er وsie وes، يعني الفعل بعدها بصيغة الشخص التالت المفرد: man kann وman ist وman spricht. ما تحفظش تصريف جديد، استخدم صيغة er وخلاص.
```

Clean spoken text (ttsClean) — generate from this:

```text
man بتتصرف زي er وsie وes، يعني الفعل بعدها بصيغة الشخص التالت المفرد: man kann وman ist وman spricht. ما تحفظش تصريف جديد، استخدم صيغة er وخلاص.
```

- tzClipKey: `aql6v6bbq3` → `audio/egy1/aql6v6bbq3.mp3`
- Length: 145 chars expanded / 145 clean (was 75 raw)
- Previous key (superseded, clip exists): `2rncgc2jhz`
- Flags: Latin/target-language words mixed in; contains digits; section also has 4 example rows (not in clip)

Original page text (reference only — do NOT generate):

```text
man بتتصرف زي er/sie/es — يعني الفعل بياخد نفس صيغة الـ 3. Person Singular.
```

### Lesson 12 · topic 2: Sätze verbinden: denn — الربط بالسبب

- Sections: 1 · tables: 0 · example rows: 3 · explanation chars (content+note): 202

#### de-L12-T2-S1-content — section "القاعدة / denn = لأن"

**Expanded text (generate THIS):**

```text
denn معناها لأن وبنوضح بيها السبب، وترتيب الجملة بعدها بيفضل عادي، الفعل في المركز التاني. مثال: Ich bleibe zu Hause, denn ich bin krank، يعني قاعد في البيت لأني تعبان.
```

Clean spoken text (ttsClean) — generate from this:

```text
denn معناها لأن وبنوضح بيها السبب، وترتيب الجملة بعدها بيفضل عادي، الفعل في المركز التاني. مثال: Ich bleibe zu Hause, denn ich bin krank، يعني قاعد في البيت لأني تعبان.
```

- tzClipKey: `2563btqmr84` → `audio/egy1/2563btqmr84.mp3`
- Length: 168 chars expanded / 168 clean (was 96 raw)
- Previous key (superseded, clip exists): `p289ykrx0d`
- Flags: Latin/target-language words mixed in; section also has 3 example rows (not in clip)

Original page text (reference only — do NOT generate):

```text
بنستخدم denn عشان نوضح السبب، وبعد denn الترتيب بيفضل زي الجملة العادية (الفعل في المركز التاني)
```

#### de-L12-T2-S1-note — section "القاعدة / denn = لأن"

**Expanded text (generate THIS):**

```text
denn وweil الاتنين معناهم لأن، والفرق في مكان الفعل: بعد denn الفعل في المكان التاني، زي denn ich bin krank. وبعد weil الفعل بيروح آخر الجملة، زي weil ich krank bin. المعنى واحد والترتيب مختلف.
```

Clean spoken text (ttsClean) — generate from this:

```text
denn وweil الاتنين معناهم لأن، والفرق في مكان الفعل: بعد denn الفعل في المكان التاني، زي denn ich bin krank. وبعد weil الفعل بيروح آخر الجملة، زي weil ich krank bin. المعنى واحد والترتيب مختلف.
```

- tzClipKey: `vamxvgr0v9` → `audio/egy1/vamxvgr0v9.mp3`
- Length: 193 chars expanded / 193 clean (was 106 raw)
- Previous key (superseded, clip exists): `7x76uzbvtt`
- Flags: Latin/target-language words mixed in; section also has 3 example rows (not in clip)

Original page text (reference only — do NOT generate):

```text
فرق بسيط عن weil: بعد denn الفعل في المكان التاني زي الجملة المستقلة، أما بعد weil الفعل بيروح آخر الجملة.
```

### Lesson 12 · topic 3: Fragewörter — أدوات الاستفهام

- Sections: 2 · tables: 1 · example rows: 4 · explanation chars (content+note): 180

#### de-L12-T3-S1-note — section "القاعدة / السؤال عن شخص أو حاجة"

**Expanded text (generate THIS):**

```text
مثالين: Wer hat dir geholfen؟ يعني مين ساعدك؟ وهنا Wer فاعل. وWem gehören die Sachen؟ يعني الحاجات دي ملك مين؟ وهنا Wem في Dativ لأن gehören بياخد Dativ. شكل الأداة بيتغير حسب وظيفتها.
```

Clean spoken text (ttsClean) — generate from this:

```text
مثالين: Wer hat dir geholfen؟ يعني مين ساعدك؟ وهنا Wer فاعل. وWem gehören die Sachen؟ يعني الحاجات دي ملك مين؟ وهنا Wem في Dativ لأن gehören بياخد Dativ. شكل الأداة بيتغير حسب وظيفتها.
```

- tzClipKey: `24kmvnnsaxc` → `audio/egy1/24kmvnnsaxc.mp3`
- Length: 184 chars expanded / 184 clean (was 88 raw)
- Previous key (superseded, clip exists): `1x03tx5d9g0`
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip)

Original page text (reference only — do NOT generate):

```text
مثال: Wer hat dir geholfen? (مين ساعدك؟) — Wem gehören die Sachen? (الحاجات دي ملك مين؟)
```

#### de-L12-T3-S2-note — section "القاعدة / أدوات استفهام تانية"

**Expanded text (generate THIS):**

```text
أدوات استفهام تانية: Wo hat Marco Urlaub gemacht؟ يعني ماركو قضى إجازته فين؟ وWie lange war er dort؟ يعني قعد هناك قد إيه؟ وWarum war das Wetter schlecht؟ يعني ليه الجو كان وحش؟ مكان ومدة وسبب.
```

Clean spoken text (ttsClean) — generate from this:

```text
أدوات استفهام تانية: Wo hat Marco Urlaub gemacht؟ يعني ماركو قضى إجازته فين؟ وWie lange war er dort؟ يعني قعد هناك قد إيه؟ وWarum war das Wetter schlecht؟ يعني ليه الجو كان وحش؟ مكان ومدة وسبب.
```

- tzClipKey: `1ivzeorbbsr` → `audio/egy1/1ivzeorbbsr.mp3`
- Length: 193 chars expanded / 193 clean (was 92 raw)
- Previous key (superseded, clip exists): `118q3dkou8e`
- Flags: Latin/target-language words mixed in; section also has 4 example rows (not in clip)

Original page text (reference only — do NOT generate):

```text
مثال: Wo hat Marco Urlaub gemacht? — Wie lange war er dort? — Warum war das Wetter schlecht?
```

### Lesson 12 · topic 4: Zeitangaben: Präpositionen mit Dativ

- Sections: 2 · tables: 1 · example rows: 4 · explanation chars (content+note): 53

#### de-L12-T4-S1-note — section "القاعدة / حروف جر الزمن اللي بتاخد Dativ"

**Expanded text (generate THIS):**

```text
حروف جر الزمن بتاخد Dativ. وافتكر المختصرات: an مع dem بتبقى am، زي am Montag، وin مع dem بتبقى im، زي im Januar.
```

Clean spoken text (ttsClean) — generate from this:

```text
حروف جر الزمن بتاخد Dativ. وافتكر المختصرات: an مع dem بتبقى am، زي am Montag، وin مع dem بتبقى im، زي im Januar.
```

- tzClipKey: `17i0kp12wpd` → `audio/egy1/17i0kp12wpd.mp3`
- Length: 113 chars expanded / 113 clean (was 53 raw)
- Previous key (superseded, clip exists): `14zugi9wuvv`
- Flags: Latin/target-language words mixed in; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
كل الحروف دي بتاخد Dativ — فاكر: an+dem=am، in+dem=im
```

## Turkish — التركي

### Unit 1 · topic 1: bu · şu · o و burası · şurası · orası

- Sections: 1 · tables: 0 · example rows: 3 · explanation chars (content+note): 301

#### tr-L1-T1-S1-content — section "القاعدة / الإشارة"

**Expanded text (generate THIS):**

```text
خلي بالك، كلمات الإشارة بتتغير حسب المسافة: bu يعني ده القريب منك، وşu يعني ده الأبعد شوية أو اللي بتشاور عليه، وo يعني ده البعيد. لو بتسأل عن حاجة قول Bu ne? يعني ده إيه؟ ولو بتسأل عن شخص قول Bu kim? يعني ده مين؟ أما الأماكن فقول burası يعني هنا، وşurası يعني هناك، وorası يعني هناك بعيد. والسؤال عن المكان بيكون nerede? يعني فين؟ والإجابة burada أو şurada أو orada. ولاحظ إن الجملة البسيطة مفيهاش فعل يكون، فبنقول Bu kitap ومعناها ده كتاب على طول.
```

Clean spoken text (ttsClean) — generate from this:

```text
خلي بالك، كلمات الإشارة بتتغير حسب المسافة: bu يعني ده القريب منك، وşu يعني ده الأبعد شوية أو اللي بتشاور عليه، وo يعني ده البعيد. لو بتسأل عن حاجة قول Bu ne? يعني ده إيه؟ ولو بتسأل عن شخص قول Bu kim? يعني ده مين؟ أما الأماكن فقول burası يعني هنا، وşurası يعني هناك، وorası يعني هناك بعيد. والسؤال عن المكان بيكون nerede? يعني فين؟ والإجابة burada أو şurada أو orada. ولاحظ إن الجملة البسيطة مفيهاش فعل يكون، فبنقول Bu kitap ومعناها ده كتاب على طول.
```

- tzClipKey: `17yk2wrzpki` → `audio/egy1/17yk2wrzpki.mp3`
- Length: 449 chars expanded / 449 clean (was 301 raw)
- Previous key (superseded, clip exists): `srt68o3uwm`
- Flags: Latin/target-language words mixed in; multi-line/list; long for one clip (301 chars); section also has 3 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
bu = ده (قريب منك)، şu = ده (أبعد شوية)، o = ده (بعيد).
السؤال عن حاجة: Bu ne? = ده إيه؟
السؤال عن شخص: Bu kim? = ده مين؟

للأماكن: burası = هنا، şurası = هناك، orası = هناك بعيد.
والسؤال: … nerede? = … فين؟ ← burada / şurada / orada.

ملاحظة: مفيش «يكون» في الجملة التركي البسيطة: Bu kitap = ده كتاب.
```

### Unit 1 · topic 2: السؤال بـ mi؟ والنفي بـ değil

- Sections: 2 · tables: 0 · example rows: 1 · explanation chars (content+note): 360

#### tr-L1-T2-S1-content — section "القاعدة / mı / mi / mu / mü"

**Expanded text (generate THIS):**

```text
عشان تعمل سؤال إجابته أيوه أو لأ، حط أداة السؤال بعد الكلمة اللي بتسأل عنها، وهي كلمة منفصلة مش لازقة فيها. الأداة ليها أربع صور حسب آخر حرف متحرك في الكلمة، وده اسمه التوافق الصوتي. لو آخر متحرك a أو ı بنستخدم mı، ولو e أو i بنستخدم mi، ولو o أو u بنستخدم mu، ولو ö أو ü بنستخدم mü. مثال بسيط: Bu kedi mi? يعني ده قطة؟ وBu kitap mı? يعني ده كتاب؟ وBu okul mu? يعني دي مدرسة؟ فبص دايماً على آخر متحرك قبل ما تختار الصورة الصح. وخليها منفصلة دايماً.
```

Clean spoken text (ttsClean) — generate from this:

```text
عشان تعمل سؤال إجابته أيوه أو لأ، حط أداة السؤال بعد الكلمة اللي بتسأل عنها، وهي كلمة منفصلة مش لازقة فيها. الأداة ليها أربع صور حسب آخر حرف متحرك في الكلمة، وده اسمه التوافق الصوتي. لو آخر متحرك a أو ı بنستخدم mı، ولو e أو i بنستخدم mi، ولو o أو u بنستخدم mu، ولو ö أو ü بنستخدم mü. مثال بسيط: Bu kedi mi? يعني ده قطة؟ وBu kitap mı? يعني ده كتاب؟ وBu okul mu? يعني دي مدرسة؟ فبص دايماً على آخر متحرك قبل ما تختار الصورة الصح. وخليها منفصلة دايماً.
```

- tzClipKey: `8k5bhjw8x2` → `audio/egy1/8k5bhjw8x2.mp3`
- Length: 448 chars expanded / 448 clean (was 276 raw)
- Previous key (superseded, clip exists): `1xczq0455dj`
- Flags: Latin/target-language words mixed in; multi-line/list; long for one clip (276 chars); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
عشان تسأل سؤال إجابته أيوه أو لأ، حط mı / mi / mu / mü بعد الكلمة (منفصلة).
الحرف المتحرك فيها بيمشي مع آخر حرف متحرك في الكلمة (ده اسمه «التوافق الصوتي»):
a / ı ← mı · e / i ← mi · o / u ← mu · ö / ü ← mü

Bu kedi mi? = ده قطة؟
Bu kitap mı? = ده كتاب؟
Bu okul mu? = دي مدرسة؟
```

#### tr-L1-T2-S2-content — section "النفي / değil = مش"

**Expanded text (generate THIS):**

```text
كلمة değil معناها مش، وبتيجي بعد الاسم أو الصفة أو المكان للنفي. زي Hayır, o kedi değil يعني لأ، دي مش قطة. وÖğretmen sınıfta değil يعني المدرّس مش في الفصل. وتقدر تقول Ben öğretmen değilim يعني أنا مش مدرّس.
```

Clean spoken text (ttsClean) — generate from this:

```text
كلمة değil معناها مش، وبتيجي بعد الاسم أو الصفة أو المكان للنفي. زي Hayır, o kedi değil يعني لأ، دي مش قطة. وÖğretmen sınıfta değil يعني المدرّس مش في الفصل. وتقدر تقول Ben öğretmen değilim يعني أنا مش مدرّس.
```

- tzClipKey: `1eg1glj5b47` → `audio/egy1/1eg1glj5b47.mp3`
- Length: 208 chars expanded / 208 clean (was 84 raw)
- Previous key (superseded, clip exists): `18wdyx9glfw`
- Flags: Latin/target-language words mixed in; multi-line/list; section also has 1 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
Hayır, o kedi değil. = لأ، دي مش قطة.
Öğretmen sınıfta değil. = المدرّس مش في الفصل.
```

### Unit 1 · topic 3: var · yok و -de/-da (في)

- Sections: 3 · tables: 1 · example rows: 0 · explanation chars (content+note): 504

#### tr-L1-T3-S1-content — section "القاعدة / فيه ومفيش"

**Expanded text (generate THIS):**

```text
كلمتين مهمين جداً: var معناها فيه أو موجود، وyok معناها مفيش أو مش موجود، وبييجوا في آخر الجملة. الترتيب المعتاد إنك تقول المكان الأول وبعده الحاجة وبعدين var أو yok. مثال: Sınıfta kalem var يعني فيه قلم في الفصل، وSınıfta kanepe yok يعني مفيش كنبة في الفصل. ولو عايز تسأل، حط mı بعد var وقول Sınıfta defter var mı? يعني فيه كشكول في الفصل؟ والإجابة ممكن تكون var أيوه فيه، أو yok لأ مفيش.
```

Clean spoken text (ttsClean) — generate from this:

```text
كلمتين مهمين جداً: var معناها فيه أو موجود، وyok معناها مفيش أو مش موجود، وبييجوا في آخر الجملة. الترتيب المعتاد إنك تقول المكان الأول وبعده الحاجة وبعدين var أو yok. مثال: Sınıfta kalem var يعني فيه قلم في الفصل، وSınıfta kanepe yok يعني مفيش كنبة في الفصل. ولو عايز تسأل، حط mı بعد var وقول Sınıfta defter var mı? يعني فيه كشكول في الفصل؟ والإجابة ممكن تكون var أيوه فيه، أو yok لأ مفيش.
```

- tzClipKey: `1oyiz4uu4m9` → `audio/egy1/1oyiz4uu4m9.mp3`
- Length: 389 chars expanded / 389 clean (was 156 raw)
- Previous key (superseded, clip exists): `mvvaq2i77v`
- Flags: Latin/target-language words mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
var = فيه، yok = مفيش.
Sınıfta kalem var. = فيه قلم في الفصل.
Sınıfta kanepe yok. = مفيش كنبة في الفصل.
السؤال: Sınıfta defter var mı? = فيه كشكول في الفصل؟
```

#### tr-L1-T3-S2-content — section "القاعدة / لاحقة المكان: -de / -da / -te / -ta"

**Expanded text (generate THIS):**

```text
عشان تقول في مكان معين، بنزوّد لاحقة على اسم المكان نفسه، واللاحقة بتتغير حسب التوافق الصوتي. لو آخر حرف متحرك a أو ı أو o أو u بنستخدم da، ولو e أو i أو ö أو ü بنستخدم de، زي evde يعني في البيت. خلي بالك من الحروف الساكنة القاسية وهي ç وf وh وk وp وs وş وt، لأن بعدها اللاحقة بتبدأ بحرف t فتبقى ta أو te، زي sınıf بتبقى sınıfta يعني في الفصل عشان آخرها f. وأسماء الأماكن والأعلام بنحط فاصلة قبل اللاحقة، زي İstanbul'da يعني في إسطنبول.
```

Clean spoken text (ttsClean) — generate from this:

```text
عشان تقول في مكان معين، بنزوّد لاحقة على اسم المكان نفسه، واللاحقة بتتغير حسب التوافق الصوتي. لو آخر حرف متحرك a أو ı أو o أو u بنستخدم da، ولو e أو i أو ö أو ü بنستخدم de، زي evde يعني في البيت. خلي بالك من الحروف الساكنة القاسية وهي ç وf وh وk وp وs وş وt، لأن بعدها اللاحقة بتبدأ بحرف t فتبقى ta أو te، زي sınıf بتبقى sınıfta يعني في الفصل عشان آخرها f. وأسماء الأماكن والأعلام بنحط فاصلة قبل اللاحقة، زي İstanbul'da يعني في إسطنبول.
```

- tzClipKey: `pe2dsfi52c` → `audio/egy1/pe2dsfi52c.mp3`
- Length: 436 chars expanded / 436 clean (was 215 raw)
- Previous key (superseded, clip exists): `1klbkhq1j72`
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
عشان تقول «في»، زوّد اللاحقة على المكان:
• -da بعد a ı o u: sınıf ← sınıfta (لأن f حرف ساكن «قاسي» تبقى -ta)
• -de بعد e i ö ü: ev ← evde
بعد الحروف ç f h k p s ş t بتبقى -ta / -te.
İstanbul’da (اسم العلم بفاصلة ').
```

#### tr-L1-T3-S3-content — section "الجمع / -ler / -lar"

**Expanded text (generate THIS):**

```text
الجمع سهل: بنزوّد lar أو ler على آخر الاسم حسب آخر حرف متحرك فيه. لو آخر متحرك a أو ı أو o أو u بنستخدم lar، زي kitap بتبقى kitaplar يعني كتب. ولو e أو i أو ö أو ü بنستخدم ler، زي kalem بتبقى kalemler يعني أقلام. بس خلي بالك: بعد الرقم الاسم بيفضل مفرد لأن الرقم بيقول العدد، فبنقول üç kitap يعني تلات كتب، ومش بنقول üç kitaplar.
```

Clean spoken text (ttsClean) — generate from this:

```text
الجمع سهل: بنزوّد lar أو ler على آخر الاسم حسب آخر حرف متحرك فيه. لو آخر متحرك a أو ı أو o أو u بنستخدم lar، زي kitap بتبقى kitaplar يعني كتب. ولو e أو i أو ö أو ü بنستخدم ler، زي kalem بتبقى kalemler يعني أقلام. بس خلي بالك: بعد الرقم الاسم بيفضل مفرد لأن الرقم بيقول العدد، فبنقول üç kitap يعني تلات كتب، ومش بنقول üç kitaplar.
```

- tzClipKey: `i4iuj00j4f` → `audio/egy1/i4iuj00j4f.mp3`
- Length: 329 chars expanded / 329 clean (was 133 raw)
- Previous key (superseded, clip exists): `1xu3n8w5as7`
- Flags: Latin/target-language words mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
الجمع: -lar بعد a ı o u، و -ler بعد e i ö ü.
kitap ← kitaplar، kalem ← kalemler.
بعد رقم الاسم بيفضل مفرد: üç kitap (مش üç kitaplar).
```

### Unit 2 · topic 1: الضماير ونهايات «أنا …»

- Sections: 2 · tables: 1 · example rows: 2 · explanation chars (content+note): 228

#### tr-L2-T1-S1-content — section "القاعدة / الضماير الشخصية"

**Expanded text (generate THIS):**

```text
الضماير هي ben يعني أنا، وsen يعني إنت، وo يعني هو أو هي لأن التركي مفيهوش مذكر ومؤنث، وbiz يعني إحنا، وsiz يعني إنتوا أو حضرتك، وonlar يعني هم. الفكرة المهمة إن مفيش فعل يكون في المضارع، وبداله بنحط نهاية على الكلمة بتدل على الشخص، فبنقول Ben öğrenciyim يعني أنا طالب. والضمير ممكن يتشال لأن النهاية بتقول مين المقصود، فكلمة Öğrenciyim لوحدها معناها أنا طالب. ولو بتكلم اللي قدامك قول Sen öğrencisin يعني إنت طالب.
```

Clean spoken text (ttsClean) — generate from this:

```text
الضماير هي ben يعني أنا، وsen يعني إنت، وo يعني هو أو هي لأن التركي مفيهوش مذكر ومؤنث، وbiz يعني إحنا، وsiz يعني إنتوا أو حضرتك، وonlar يعني هم. الفكرة المهمة إن مفيش فعل يكون في المضارع، وبداله بنحط نهاية على الكلمة بتدل على الشخص، فبنقول Ben öğrenciyim يعني أنا طالب. والضمير ممكن يتشال لأن النهاية بتقول مين المقصود، فكلمة Öğrenciyim لوحدها معناها أنا طالب. ولو بتكلم اللي قدامك قول Sen öğrencisin يعني إنت طالب.
```

- tzClipKey: `22szv5lipkv` → `audio/egy1/22szv5lipkv.mp3`
- Length: 415 chars expanded / 415 clean (was 228 raw)
- Previous key (superseded, clip exists): `jr5n62od2r`
- Flags: Latin/target-language words mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
ben = أنا، sen = إنت، o = هو/هي، biz = إحنا، siz = إنتوا/حضرتك، onlar = هم.

في التركي «أنا طالب» = Ben öğrenciyim. يعني بنحط نهاية على الكلمة بدل فعل «يكون».
والضمير نفسه ممكن يتشال لأن النهاية بتقول مين: Öğrenciyim = أنا طالب.
```

### Unit 2 · topic 2: الملكية: annem · evim

- Sections: 2 · tables: 1 · example rows: 0 · explanation chars (content+note): 426

#### tr-L2-T2-S1-content — section "القاعدة / نهايات الملكية"

**Expanded text (generate THIS):**

```text
لتقول بتاعي وبتاعك، بنحط نهاية ملكية على الاسم حسب التوافق. مع benim النهاية m، ومع senin النهاية n، ومع onun النهاية sı أو si أو su أو sü، ومع bizim النهاية mız أو miz أو muz أو müz، ومع sizin النهاية nız أو niz أو nuz أو nüz، ومع onların النهاية ları أو leri. بعد متحرك بنلزقها على طول، زي anne بتبقى annem وannen وannesi. وبعد ساكن بنحط متحرك قبلها، زي ev بتبقى evim وevin وevi. ولو آخره k بتتقلب ğ، زي çocuk بتبقى çocuğum وsokak بتبقى sokağımız.
```

Clean spoken text (ttsClean) — generate from this:

```text
لتقول بتاعي وبتاعك، بنحط نهاية ملكية على الاسم حسب التوافق. مع benim النهاية m، ومع senin النهاية n، ومع onun النهاية sı أو si أو su أو sü، ومع bizim النهاية mız أو miz أو muz أو müz، ومع sizin النهاية nız أو niz أو nuz أو nüz، ومع onların النهاية ları أو leri. بعد متحرك بنلزقها على طول، زي anne بتبقى annem وannen وannesi. وبعد ساكن بنحط متحرك قبلها، زي ev بتبقى evim وevin وevi. ولو آخره k بتتقلب ğ، زي çocuk بتبقى çocuğum وsokak بتبقى sokağımız.
```

- tzClipKey: `2el601quz8b` → `audio/egy1/2el601quz8b.mp3`
- Length: 449 chars expanded / 449 clean (was 300 raw)
- Previous key (superseded, clip exists): `gqkl6rajue`
- Flags: Latin/target-language words mixed in; multi-line/list; long for one clip (300 chars); section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
عشان تقول «بتاعي / بتاعك …» بنحط نهاية على الاسم:
benim ← -(I)m · senin ← -(I)n · onun ← -(s)I · bizim ← -(I)mIz · sizin ← -(I)nIz · onların ← -lArI

بعد حرف متحرك: anne ← annem، annen، annesi.
بعد حرف ساكن: ev ← evim، evin، evi.

k في الآخر بتبقى ğ قبل حرف متحرك: çocuk ← çocuğum، sokak ← sokağımız.
```

#### tr-L2-T2-S2-content — section "المِلك / var / yok مع الملكية"

**Expanded text (generate THIS):**

```text
عشان تقول عندي حاجة، بنستخدم نهاية الملكية مع كلمة var، يعني الحاجة بتاعتي وموجودة فعلاً. مثال: İki kardeşim var يعني عندي اتنين إخوات. والنفي بيكون بكلمة yok، زي Arabam yok يعني معنديش عربية. ولو بتسأل عن العدد قول Kaç kardeşin var? يعني عندك كام أخ؟ ولو سؤال أيوه أو لأ قول Evin var mı? يعني عندك بيت؟
```

Clean spoken text (ttsClean) — generate from this:

```text
عشان تقول عندي حاجة، بنستخدم نهاية الملكية مع كلمة var، يعني الحاجة بتاعتي وموجودة فعلاً. مثال: İki kardeşim var يعني عندي اتنين إخوات. والنفي بيكون بكلمة yok، زي Arabam yok يعني معنديش عربية. ولو بتسأل عن العدد قول Kaç kardeşin var? يعني عندك كام أخ؟ ولو سؤال أيوه أو لأ قول Evin var mı? يعني عندك بيت؟
```

- tzClipKey: `1foe0j7c3rv` → `audio/egy1/1foe0j7c3rv.mp3`
- Length: 303 chars expanded / 303 clean (was 126 raw)
- Previous key (superseded, clip exists): `1cfgl2b3dxn`
- Flags: Latin/target-language words mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
عندي = (benim) … -(I)m var.
İki kardeşim var. = عندي اتنين إخوات.
Arabam yok. = معنديش عربية.
Kaç kardeşin var? = عندك كام أخ؟
```

### Unit 2 · topic 3: المضارع المستمر -iyor و «إلى / من»

- Sections: 2 · tables: 1 · example rows: 2 · explanation chars (content+note): 487

#### tr-L2-T3-S1-content — section "القاعدة / -iyor = بـ / عمّال"

**Expanded text (generate THIS):**

```text
المضارع المستمر للي بيحصل دلوقتي: شيل mek أو mak من الفعل، وزوّد ıyor أو iyor أو uyor أو üyor حسب آخر متحرك، وبعدها نهاية الشخص. مثال: gelmek بتبقى geliyorum يعني أنا جاي، وokumak بتبقى okuyorum يعني بقرا دلوقتي. لو الجذر آخره a أو e الحرف بيتحول، زي izlemek بتبقى izliyorum وyemek بتبقى yiyorum. النفي بحرف m قبل اللاحقة، زي gelmiyorum يعني مش جاي. والسؤال بأداة منفصلة، زي geliyor musun? يعني إنت جاي؟ ونهاية الشخص بتيجي في الآخر خالص بعد اللاحقة.
```

Clean spoken text (ttsClean) — generate from this:

```text
المضارع المستمر للي بيحصل دلوقتي: شيل mek أو mak من الفعل، وزوّد ıyor أو iyor أو uyor أو üyor حسب آخر متحرك، وبعدها نهاية الشخص. مثال: gelmek بتبقى geliyorum يعني أنا جاي، وokumak بتبقى okuyorum يعني بقرا دلوقتي. لو الجذر آخره a أو e الحرف بيتحول، زي izlemek بتبقى izliyorum وyemek بتبقى yiyorum. النفي بحرف m قبل اللاحقة، زي gelmiyorum يعني مش جاي. والسؤال بأداة منفصلة، زي geliyor musun? يعني إنت جاي؟ ونهاية الشخص بتيجي في الآخر خالص بعد اللاحقة.
```

- tzClipKey: `rhjy0169cx` → `audio/egy1/rhjy0169cx.mp3`
- Length: 449 chars expanded / 449 clean (was 302 raw)
- Previous key (superseded, clip exists): `capmepidyy`
- Flags: Latin/target-language words mixed in; multi-line/list; long for one clip (302 chars); section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
شيل -mek / -mak من الفعل وزوّد -ıyor / -iyor / -uyor / -üyor (حسب آخر حرف متحرك)، وبعدها نهاية الشخص.
gelmek ← geliyorum = أنا جاي
okumak ← okuyorum = بقرا
لو الفعل آخره حرف متحرك بيتشال: izlemek ← izliyorum، yemek ← yiyorum.
النفي: -m- قبل -iyor: gelmiyorum = مش جاي.
السؤال: geliyor musun? = إنت جاي؟
```

#### tr-L2-T3-S2-content — section "الاتجاه / -e / -a = إلى · -den / -dan = من"

**Expanded text (generate THIS):**

```text
عندنا تلات أسئلة عن المكان وكل واحد ليه لاحقة مختلفة، فخلي بالك ما تخلطش بينهم. سؤال Nereye? معناه رايح فين أو إلى أين، وإجابته بلاحقة a أو e، زي okula يعني إلى المدرسة وeve يعني إلى البيت، ولو الاسم آخره متحرك بنحط y قبلها، زي Ankara'ya. وسؤال Nereden? معناه منين، وإجابته بلاحقة dan أو den، زي okuldan من المدرسة وevden من البيت، وبعد الحروف القاسية بتبقى tan أو ten، زي işten من الشغل. أما Nerede? فمعناها فين، وإجابتها okulda أو evde.
```

Clean spoken text (ttsClean) — generate from this:

```text
عندنا تلات أسئلة عن المكان وكل واحد ليه لاحقة مختلفة، فخلي بالك ما تخلطش بينهم. سؤال Nereye? معناه رايح فين أو إلى أين، وإجابته بلاحقة a أو e، زي okula يعني إلى المدرسة وeve يعني إلى البيت، ولو الاسم آخره متحرك بنحط y قبلها، زي Ankara'ya. وسؤال Nereden? معناه منين، وإجابته بلاحقة dan أو den، زي okuldan من المدرسة وevden من البيت، وبعد الحروف القاسية بتبقى tan أو ten، زي işten من الشغل. أما Nerede? فمعناها فين، وإجابتها okulda أو evde.
```

- tzClipKey: `12v7ja2u0dl` → `audio/egy1/12v7ja2u0dl.mp3`
- Length: 438 chars expanded / 438 clean (was 185 raw)
- Previous key (superseded, clip exists): `4zftmdwrxn`
- Flags: Latin/target-language words mixed in; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
Nereye? ← okula، eve، İstanbul’a (بعد حرف متحرك: -ya / -ye: Ankara’ya).
Nereden? ← okuldan، evden، işten (بعد الحروف الساكنة القاسية: -tan / -ten).
Nerede? ← okulda، evde (الدرس الأول).
```

### Unit 3 · topic 1: الساعة كام؟

- Sections: 1 · tables: 1 · example rows: 0 · explanation chars (content+note): 316

#### tr-L3-T1-S1-content — section "القاعدة / السؤال عن الساعة"

**Expanded text (generate THIS):**

```text
خلي بالك: Saat kaç? يعني الساعة كام دلوقتي، وإجابتها Saat üç تلاتة، أو Saat üç buçuk تلاتة ونص. أما Saat kaçta? فمعناها الحاجة بتحصل الساعة كام، وإجابتها Saat üçte أو Saat üç buçukta. وبعد الساعة بدقايق، حط لاحقة المفعول على الرقم وبعدين الدقايق وgeçiyor، زي Saat beşi on geçiyor يعني خمسة وعشرة. وقبل الساعة، حط لاحقة الاتجاه وvar، زي Saat beşe on var يعني خمسة إلا عشرة. والربع اسمه çeyrek، زي Saat ikiyi çeyrek geçiyor يعني اتنين وربع.
```

Clean spoken text (ttsClean) — generate from this:

```text
خلي بالك: Saat kaç? يعني الساعة كام دلوقتي، وإجابتها Saat üç تلاتة، أو Saat üç buçuk تلاتة ونص. أما Saat kaçta? فمعناها الحاجة بتحصل الساعة كام، وإجابتها Saat üçte أو Saat üç buçukta. وبعد الساعة بدقايق، حط لاحقة المفعول على الرقم وبعدين الدقايق وgeçiyor، زي Saat beşi on geçiyor يعني خمسة وعشرة. وقبل الساعة، حط لاحقة الاتجاه وvar، زي Saat beşe on var يعني خمسة إلا عشرة. والربع اسمه çeyrek، زي Saat ikiyi çeyrek geçiyor يعني اتنين وربع.
```

- tzClipKey: `kra6sbibqt` → `audio/egy1/kra6sbibqt.mp3`
- Length: 438 chars expanded / 438 clean (was 316 raw)
- Previous key (superseded, clip exists): `13h34iyvvk1`
- Flags: Latin/target-language words mixed in; multi-line/list; long for one clip (316 chars); section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
Saat kaç? = الساعة كام دلوقتي؟ ← Saat üç. / Saat üç buçuk.
Saat kaçta? = بيحصل الساعة كام؟ ← Saat üçte. / Saat üç buçukta.

بعد الساعة: (الساعة + -ı) … geçiyor
Saat beşi on geçiyor. = خمسة وعشرة.
قبل الساعة: (الساعة + -a) … var
Saat beşe on var. = خمسة إلا عشرة.
ربع = çeyrek: Saat ikiyi çeyrek geçiyor = اتنين وربع.
```

### Unit 3 · topic 2: الماضي -dı

- Sections: 1 · tables: 1 · example rows: 2 · explanation chars (content+note): 247

#### tr-L3-T2-S1-content — section "القاعدة / شيل -mek وزوّد -dı"

**Expanded text (generate THIS):**

```text
الماضي البسيط بلاحقة dı أو di أو du أو dü حسب التوافق، وبعد الحروف القاسية ç وf وh وk وp وs وş وt بتبقى tı أو ti أو tu أو tü. نهايات الشخص قصيرة: m لأنا، وn لإنت، ومفيش نهاية مع هو أو هي، وk لإحنا، وnız أو niz أو nuz أو nüz لإنتوا، وlar أو ler لهم. مثال: gitmek بتبقى gittim يعني رحت، وyapmak بتبقى yaptım يعني عملت. النفي بـ ma أو me قبل اللاحقة، زي gitmedim يعني مارحتش. والسؤال بأداة منفصلة، زي gittin mi? يعني رحت؟
```

Clean spoken text (ttsClean) — generate from this:

```text
الماضي البسيط بلاحقة dı أو di أو du أو dü حسب التوافق، وبعد الحروف القاسية ç وf وh وk وp وs وş وt بتبقى tı أو ti أو tu أو tü. نهايات الشخص قصيرة: m لأنا، وn لإنت، ومفيش نهاية مع هو أو هي، وk لإحنا، وnız أو niz أو nuz أو nüz لإنتوا، وlar أو ler لهم. مثال: gitmek بتبقى gittim يعني رحت، وyapmak بتبقى yaptım يعني عملت. النفي بـ ma أو me قبل اللاحقة، زي gitmedim يعني مارحتش. والسؤال بأداة منفصلة، زي gittin mi? يعني رحت؟
```

- tzClipKey: `yadxm1fpxf` → `audio/egy1/yadxm1fpxf.mp3`
- Length: 418 chars expanded / 418 clean (was 247 raw)
- Previous key (superseded, clip exists): `sq6ouimqpr`
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip); section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
-dı / -di / -du / -dü (حسب التوافق)، وبعد ç f h k p s ş t بتبقى -tı / -ti / -tu / -tü.
نهايات الشخص هنا قصيرة: -m، -n، —، -k، -nız، -lar.
gitmek ← gittim = رحت
yapmak ← yaptım = عملت
النفي: -me- / -ma-: gitmedim = مارحتش.
السؤال: gittin mi? = رحت؟
```

### Unit 3 · topic 3: قبل وبعد، والمفعول -ı

- Sections: 2 · tables: 0 · example rows: 0 · explanation chars (content+note): 372

#### tr-L3-T3-S1-content — section "القاعدة / -den önce / -den sonra"

**Expanded text (generate THIS):**

```text
كلمة önce معناها قبل، وكلمة sonra معناها بعد، بس الترتيب في التركي عكس العربي لأن الاسم بييجي الأول وبعده önce أو sonra. والاسم بياخد لاحقة dan أو den أو tan أو ten حسب التوافق وحرفه الأخير. مثال: dersten önce يعني قبل الدرس، وkahvaltıdan sonra يعني بعد الفطار. وفي جملة كاملة: Kahvaltıdan sonra işe gidiyorum يعني بعد الفطار بروح الشغل. فافتكر: الحاجة الأول بلاحقتها، وبعدين كلمة قبل أو بعد.
```

Clean spoken text (ttsClean) — generate from this:

```text
كلمة önce معناها قبل، وكلمة sonra معناها بعد، بس الترتيب في التركي عكس العربي لأن الاسم بييجي الأول وبعده önce أو sonra. والاسم بياخد لاحقة dan أو den أو tan أو ten حسب التوافق وحرفه الأخير. مثال: dersten önce يعني قبل الدرس، وkahvaltıdan sonra يعني بعد الفطار. وفي جملة كاملة: Kahvaltıdan sonra işe gidiyorum يعني بعد الفطار بروح الشغل. فافتكر: الحاجة الأول بلاحقتها، وبعدين كلمة قبل أو بعد.
```

- tzClipKey: `223sa0ibszm` → `audio/egy1/223sa0ibszm.mp3`
- Length: 392 chars expanded / 392 clean (was 164 raw)
- Previous key (superseded, clip exists): `1jasjbjw3ya`
- Flags: Latin/target-language words mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
قبل = (اسم + -den) önce: dersten önce = قبل الدرس
بعد = (اسم + -den) sonra: kahvaltıdan sonra = بعد الفطار
Kahvaltıdan sonra işe gidiyorum. = بعد الفطار بروح الشغل.
```

#### tr-L3-T3-S2-content — section "المفعول / لاحقة -ı / -i / -u / -ü (حاجة معيّنة)"

**Expanded text (generate THIS):**

```text
لما المفعول يكون حاجة معروفة ومحددة بالذات، بنزوّد عليه لاحقة المفعول ı أو i أو u أو ü حسب التوافق، ولو الاسم آخره متحرك بنحط y قبلها فتبقى yı أو yi أو yu أو yü. قارن: Bir elma aldım يعني اشتريت تفاحة، أي تفاحة وخلاص. أما Elmayı aldım فمعناها اشتريت التفاحة المعروفة اللي عارفينها. ونفس الفكرة في Bu kitabı okudum يعني قريت الكتاب ده، ولاحظ إن p اتقلبت b. والضماير بتاخد اللاحقة دي، زي Seni seviyorum يعني بحبك.
```

Clean spoken text (ttsClean) — generate from this:

```text
لما المفعول يكون حاجة معروفة ومحددة بالذات، بنزوّد عليه لاحقة المفعول ı أو i أو u أو ü حسب التوافق، ولو الاسم آخره متحرك بنحط y قبلها فتبقى yı أو yi أو yu أو yü. قارن: Bir elma aldım يعني اشتريت تفاحة، أي تفاحة وخلاص. أما Elmayı aldım فمعناها اشتريت التفاحة المعروفة اللي عارفينها. ونفس الفكرة في Bu kitabı okudum يعني قريت الكتاب ده، ولاحظ إن p اتقلبت b. والضماير بتاخد اللاحقة دي، زي Seni seviyorum يعني بحبك.
```

- tzClipKey: `9ne75pc5ft` → `audio/egy1/9ne75pc5ft.mp3`
- Length: 411 chars expanded / 411 clean (was 208 raw)
- Previous key (superseded, clip exists): `2dsq8m7w241`
- Flags: Latin/target-language words mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
لما المفعول حاجة معروفة ومحددة بنزوّد -ı (وبعد حرف متحرك -yı):
Bir elma aldım. = اشتريت تفاحة (أي تفاحة).
Elmayı aldım. = اشتريت التفاحة (المعروفة).
Bu kitabı okudum. = قريت الكتاب ده.
Seni seviyorum. = بحبك.
```

### Unit 4 · topic 1: فين؟ — yanında · karşısında

- Sections: 1 · tables: 1 · example rows: 0 · explanation chars (content+note): 215

#### tr-L4-T1-S1-content — section "القاعدة / تركيبة المكان"

**Expanded text (generate THIS):**

```text
عشان توصف مكان حاجة بالنسبة لحاجة تانية، التركيبة من جزئين: المكان المرجعي بياخد لاحقة nın أو nin أو nun أو nün، وكلمة المكان بتاخد نهاية ملكية وبعدها لاحقة المكان. مثال: bankanın yanında يعني جنب البنك، وparkın karşısında يعني قدام البارك، وmasanın üstünde يعني على الترابيزة، وmasanın altında يعني تحت الترابيزة. ولو الحاجة بين حاجتين بنقول arasında، زي ev ile okul arasında يعني بين البيت والمدرسة. الترتيب دايماً المرجع الأول وبعده كلمة المكان.
```

Clean spoken text (ttsClean) — generate from this:

```text
عشان توصف مكان حاجة بالنسبة لحاجة تانية، التركيبة من جزئين: المكان المرجعي بياخد لاحقة nın أو nin أو nun أو nün، وكلمة المكان بتاخد نهاية ملكية وبعدها لاحقة المكان. مثال: bankanın yanında يعني جنب البنك، وparkın karşısında يعني قدام البارك، وmasanın üstünde يعني على الترابيزة، وmasanın altında يعني تحت الترابيزة. ولو الحاجة بين حاجتين بنقول arasında، زي ev ile okul arasında يعني بين البيت والمدرسة. الترتيب دايماً المرجع الأول وبعده كلمة المكان.
```

- tzClipKey: `khguffea5q` → `audio/egy1/khguffea5q.mp3`
- Length: 448 chars expanded / 448 clean (was 215 raw)
- Previous key (superseded, clip exists): `1dgcsn1oaza`
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
المكان المرجعي + -(n)ın / -(n)in ثم الكلمة + -(s)ında:
banka ← bankanın yanında = جنب البنك
park ← parkın karşısında = قدام البارك
masa ← masanın üstünde / altında = على / تحت الترابيزة
X ile Y arasında = بين X و Y.
```

### Unit 4 · topic 2: وصف الطريق: الأمر و «لحد»

- Sections: 2 · tables: 0 · example rows: 0 · explanation chars (content+note): 383

#### tr-L4-T2-S1-content — section "القاعدة / الأمر"

**Expanded text (generate THIS):**

```text
الأمر بيختلف حسب بتكلم مين. لو شخص واحد بدون رسميات، استخدم جذر الفعل لوحده بعد شيل mek أو mak، زي git يعني روح، وdön يعني لف، وgel يعني تعالى. ولو بأدب مع حضرتك أو مجموعة، زوّد ın أو in أو un أو ün، ولو الجذر آخره متحرك حط y قبلها، زي gidin وdönün وgelin وbekleyin يعني استنوا. النفي بـ ma أو me، زي gitme يعني ما تروحش، وgitmeyin بصيغة الأدب. ويلا نعمل كذا بنزوّد elim أو alım، زي gidelim يعني يلا نروح.
```

Clean spoken text (ttsClean) — generate from this:

```text
الأمر بيختلف حسب بتكلم مين. لو شخص واحد بدون رسميات، استخدم جذر الفعل لوحده بعد شيل mek أو mak، زي git يعني روح، وdön يعني لف، وgel يعني تعالى. ولو بأدب مع حضرتك أو مجموعة، زوّد ın أو in أو un أو ün، ولو الجذر آخره متحرك حط y قبلها، زي gidin وdönün وgelin وbekleyin يعني استنوا. النفي بـ ma أو me، زي gitme يعني ما تروحش، وgitmeyin بصيغة الأدب. ويلا نعمل كذا بنزوّد elim أو alım، زي gidelim يعني يلا نروح.
```

- tzClipKey: `qwcwolu3c3` → `audio/egy1/qwcwolu3c3.mp3`
- Length: 405 chars expanded / 405 clean (was 221 raw)
- Previous key (superseded, clip exists): `o57q4zcxuo`
- Flags: Latin/target-language words mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
للشخص اللي بتكلمه بدون رسميات: شيل -mek بس: git! = روح، dön! = لف، gel! = تعالى.
بأدب (حضرتك / إنتوا): زوّد -(y)in / -(y)ın: gidin، dönün، gelin، bekleyin.
النفي: gitme! / gitmeyin.
يلا نعمل: -(y)elim: gidelim = يلا نروح.
```

#### tr-L4-T2-S2-content — section "من … لحد / -den … -e kadar"

**Expanded text (generate THIS):**

```text
عشان تقول من مكان لحد مكان، التركيبة ثابتة: البداية بتاخد لاحقة dan أو den، والنهاية بتاخد لاحقة a أو e وبعدها كلمة kadar ومعناها لحد. مثال: Evden okula kadar yürüyorum يعني بمشي من البيت لحد المدرسة. وبتشتغل مع الوقت كمان، زي Saat dokuzdan beşe kadar çalışıyorum يعني بشتغل من تسعة لحد خمسة. ومع الأيام، زي Pazartesiden cumaya kadar يعني من الاتنين للجمعة.
```

Clean spoken text (ttsClean) — generate from this:

```text
عشان تقول من مكان لحد مكان، التركيبة ثابتة: البداية بتاخد لاحقة dan أو den، والنهاية بتاخد لاحقة a أو e وبعدها كلمة kadar ومعناها لحد. مثال: Evden okula kadar yürüyorum يعني بمشي من البيت لحد المدرسة. وبتشتغل مع الوقت كمان، زي Saat dokuzdan beşe kadar çalışıyorum يعني بشتغل من تسعة لحد خمسة. ومع الأيام، زي Pazartesiden cumaya kadar يعني من الاتنين للجمعة.
```

- tzClipKey: `4fr51oclu5` → `audio/egy1/4fr51oclu5.mp3`
- Length: 357 chars expanded / 357 clean (was 162 raw)
- Previous key (superseded, clip exists): `1qkzhr9ctfv`
- Flags: Latin/target-language words mixed in; contains digits; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
Evden okula kadar yürüyorum. = بمشي من البيت لحد المدرسة.
Saat dokuzdan beşe kadar çalışıyorum. = بشتغل من 9 لحد 5.
Pazartesiden cumaya kadar = من الاتنين للجمعة.
```

### Unit 4 · topic 3: المستقبل -ecek

- Sections: 1 · tables: 1 · example rows: 0 · explanation chars (content+note): 220

#### tr-L4-T3-S1-content — section "القاعدة / -ecek / -acak = هـ"

**Expanded text (generate THIS):**

```text
المستقبل من جذر الفعل وبنزوّد ecek أو acak حسب التوافق، ولو الجذر آخره متحرك بنحط y قبلها فتبقى yecek أو yacak، وبعدين نهاية الشخص. مثال: gitmek بتبقى gideceğim يعني هروح، ولاحظ إن t اتقلبت d. وyapmak بتبقى yapacağım يعني هعمل. وحرف k في آخر اللاحقة بيبقى ğ لما ييجي بعده متحرك من نهاية الشخص، زي gideceğim وyapacağız يعني هنعمل. النفي بـ me أو ma قبل اللاحقة، زي gitmeyeceğim يعني مش هروح. والسؤال زي gelecek misin? يعني هتيجي؟
```

Clean spoken text (ttsClean) — generate from this:

```text
المستقبل من جذر الفعل وبنزوّد ecek أو acak حسب التوافق، ولو الجذر آخره متحرك بنحط y قبلها فتبقى yecek أو yacak، وبعدين نهاية الشخص. مثال: gitmek بتبقى gideceğim يعني هروح، ولاحظ إن t اتقلبت d. وyapmak بتبقى yapacağım يعني هعمل. وحرف k في آخر اللاحقة بيبقى ğ لما ييجي بعده متحرك من نهاية الشخص، زي gideceğim وyapacağız يعني هنعمل. النفي بـ me أو ma قبل اللاحقة، زي gitmeyeceğim يعني مش هروح. والسؤال زي gelecek misin? يعني هتيجي؟
```

- tzClipKey: `1udsq6zd6q9` → `audio/egy1/1udsq6zd6q9.mp3`
- Length: 428 chars expanded / 428 clean (was 220 raw)
- Previous key (superseded, clip exists): `f8624wjlzh`
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
شيل -mek وزوّد -(y)ecek / -(y)acak وبعدها نهاية الشخص:
gitmek ← gideceğim = هروح (t ← d)
yapmak ← yapacağım = هعمل
k ← ğ قبل حرف متحرك: gideceğim، yapacağız.
النفي: gitmeyeceğim = مش هروح.
السؤال: gelecek misin? = هتيجي؟
```

### Unit 5 · topic 1: إضافة الأسماء: Türkçe öğretmeni

- Sections: 1 · tables: 0 · example rows: 2 · explanation chars (content+note): 304

#### tr-L5-T1-S1-content — section "القاعدة / نوعين من الإضافة"

**Expanded text (generate THIS):**

```text
إضافة الأسماء نوعين والفرق مهم. الأول إضافة عامة بتقول نوع الحاجة أو وظيفتها، وفيها الكلمة التانية بس بتاخد نهاية الملكية، زي Türkçe öğretmeni يعني مدرّس تركي، وotobüs şoförü يعني سواق أتوبيس، وinşaat mühendisi يعني مهندس مدني. التاني إضافة محددة بتقول الحاجة بتاعة مين بالظبط، وفيها الأولى بتاخد nın أو nin والتانية نهاية الملكية، زي okulun bahçesi يعني جنينة المدرسة، وAyşe'nin annesi يعني أم عائشة. وعن نفسك قول benim kitabım يعني الكتاب بتاعي.
```

Clean spoken text (ttsClean) — generate from this:

```text
إضافة الأسماء نوعين والفرق مهم. الأول إضافة عامة بتقول نوع الحاجة أو وظيفتها، وفيها الكلمة التانية بس بتاخد نهاية الملكية، زي Türkçe öğretmeni يعني مدرّس تركي، وotobüs şoförü يعني سواق أتوبيس، وinşaat mühendisi يعني مهندس مدني. التاني إضافة محددة بتقول الحاجة بتاعة مين بالظبط، وفيها الأولى بتاخد nın أو nin والتانية نهاية الملكية، زي okulun bahçesi يعني جنينة المدرسة، وAyşe'nin annesi يعني أم عائشة. وعن نفسك قول benim kitabım يعني الكتاب بتاعي.
```

- tzClipKey: `1r47tz991q3` → `audio/egy1/1r47tz991q3.mp3`
- Length: 447 chars expanded / 447 clean (was 304 raw)
- Previous key (superseded, clip exists): `1hclvqzq5i1`
- Flags: Latin/target-language words mixed in; contains digits; multi-line/list; long for one clip (304 chars); section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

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

### Unit 5 · topic 2: عايز وبحب: -mek istemek · -meyi sevmek

- Sections: 2 · tables: 0 · example rows: 0 · explanation chars (content+note): 336

#### tr-L5-T2-S1-content — section "القاعدة / istemek + المصدر"

**Expanded text (generate THIS):**

```text
عشان تقول عايز أعمل حاجة، بنحط الفعل في صورة المصدر وهي mek أو mak، وبعده فعل istemek ومعناه عايز أو يريد، وهو اللي بيتصرف حسب الشخص والزمن. مثال: Doktor olmak istiyorum معناها عايز أبقى دكتور، وTürkiye'ye gitmek istiyoruz معناها عايزين نروح تركيا. ولو عايز تسأل حد عن حلمه أو خطته قول Ne olmak istiyorsun? يعني عايز تبقى إيه؟ خلي بالك إن المصدر بييجي الأول وفعل العايز بييجي بعده في آخر الجملة، عكس ترتيب العربي تماماً.
```

Clean spoken text (ttsClean) — generate from this:

```text
عشان تقول عايز أعمل حاجة، بنحط الفعل في صورة المصدر وهي mek أو mak، وبعده فعل istemek ومعناه عايز أو يريد، وهو اللي بيتصرف حسب الشخص والزمن. مثال: Doktor olmak istiyorum معناها عايز أبقى دكتور، وTürkiye'ye gitmek istiyoruz معناها عايزين نروح تركيا. ولو عايز تسأل حد عن حلمه أو خطته قول Ne olmak istiyorsun? يعني عايز تبقى إيه؟ خلي بالك إن المصدر بييجي الأول وفعل العايز بييجي بعده في آخر الجملة، عكس ترتيب العربي تماماً.
```

- tzClipKey: `1fdk6125fc6` → `audio/egy1/1fdk6125fc6.mp3`
- Length: 420 chars expanded / 420 clean (was 174 raw)
- Previous key (superseded, clip exists): `1l6cu9g8qfo`
- Flags: Latin/target-language words mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
المصدر (-mek / -mak) + istemek = عايز أعمل:
Doktor olmak istiyorum. = عايز أبقى دكتور.
Türkiye’ye gitmek istiyoruz. = عايزين نروح تركيا.
Ne olmak istiyorsun? = عايز تبقى إيه؟
```

#### tr-L5-T2-S2-content — section "القاعدة / sevmek + المصدر + -ı"

**Expanded text (generate THIS):**

```text
مع فعل sevmek ومعناه يحب، المصدر بياخد لاحقة المفعول فبيبقى meyi أو mayı حسب التوافق، وده فرق مهم عن istemek. مثال: Yüzmeyi seviyorum يعني بحب العوم، وKitap okumayı severim يعني بحب قراية الكتب. والنفي على فعل sevmek نفسه، زي Erken kalkmayı sevmiyorum يعني مابحبش أصحى بدري. فافتكر: مع عايز بنقول gitmek istiyorum، لكن مع بحب بنقول gitmeyi seviyorum.
```

Clean spoken text (ttsClean) — generate from this:

```text
مع فعل sevmek ومعناه يحب، المصدر بياخد لاحقة المفعول فبيبقى meyi أو mayı حسب التوافق، وده فرق مهم عن istemek. مثال: Yüzmeyi seviyorum يعني بحب العوم، وKitap okumayı severim يعني بحب قراية الكتب. والنفي على فعل sevmek نفسه، زي Erken kalkmayı sevmiyorum يعني مابحبش أصحى بدري. فافتكر: مع عايز بنقول gitmek istiyorum، لكن مع بحب بنقول gitmeyi seviyorum.
```

- tzClipKey: `oyhxcmeqdt` → `audio/egy1/oyhxcmeqdt.mp3`
- Length: 350 chars expanded / 350 clean (was 162 raw)
- Previous key (superseded, clip exists): `1tuc09gtrxq`
- Flags: Latin/target-language words mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
مع sevmek المصدر بياخد -ı: -meyi / -mayı:
Yüzmeyi seviyorum. = بحب العوم.
Kitap okumayı severim. = بحب قراية الكتب.
Erken kalkmayı sevmiyorum. = مابحبش أصحى بدري.
```

### Unit 5 · topic 3: المضارع البسيط -ir / -er

- Sections: 1 · tables: 1 · example rows: 0 · explanation chars (content+note): 386

#### tr-L5-T3-S1-content — section "القاعدة / للعادات والحقايق"

**Expanded text (generate THIS):**

```text
المضارع البسيط للعادات والحقايق، مش للي بيحصل دلوقتي. مثال: Doktor hastanede çalışır يعني الدكتور بيشتغل في المستشفى عموماً، وHer sabah çay içerim يعني كل يوم الصبح بشرب شاي. الشكل حسب الفعل: لو الجذر آخره متحرك بنزوّد r بس، زي okur وdinler. ولو الفعل مقطع واحد غالباً بنزوّد ar أو er، زي yapar وiçer وgider. ولو أكتر من مقطع بنزوّد ır أو ir أو ur أو ür، زي çalışır وoturur، وكلمة gelir استثناء مشهور. النفي بـ maz أو mez، زي içmem وiçmezsin وiçmez.
```

Clean spoken text (ttsClean) — generate from this:

```text
المضارع البسيط للعادات والحقايق، مش للي بيحصل دلوقتي. مثال: Doktor hastanede çalışır يعني الدكتور بيشتغل في المستشفى عموماً، وHer sabah çay içerim يعني كل يوم الصبح بشرب شاي. الشكل حسب الفعل: لو الجذر آخره متحرك بنزوّد r بس، زي okur وdinler. ولو الفعل مقطع واحد غالباً بنزوّد ar أو er، زي yapar وiçer وgider. ولو أكتر من مقطع بنزوّد ır أو ir أو ur أو ür، زي çalışır وoturur، وكلمة gelir استثناء مشهور. النفي بـ maz أو mez، زي içmem وiçmezsin وiçmez.
```

- tzClipKey: `25l3iou13cb` → `audio/egy1/25l3iou13cb.mp3`
- Length: 449 chars expanded / 449 clean (was 386 raw)
- Previous key (superseded, clip exists): `1ujidhik7j0`
- Flags: Latin/target-language words mixed in; multi-line/list; long for one clip (386 chars); section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
بنستعمله للحاجات اللي بتحصل عادة أو للحقايق:
Doktor hastanede çalışır. = الدكتور بيشتغل في المستشفى (عموماً).
Her sabah çay içerim. = كل يوم الصبح بشرب شاي.

الشكل: فعل حرفه الأخير متحرك ← -r: okur، dinler.
فعل من مقطع واحد غالباً ← -ar / -er: yapar، içer، gider.
أكتر من مقطع ← -ır / -ir / -ur / -ür: çalışır، gelir (gelmek استثناء)، oturur.
النفي: -mez / -maz: içmem، içmezsin، içmez.
```

### Unit 6 · topic 1: بالأتوبيس · مع صاحبي: ile / -le

- Sections: 1 · tables: 0 · example rows: 0 · explanation chars (content+note): 236

#### tr-L6-T1-S1-content — section "القاعدة / ile = بـ / مع"

**Expanded text (generate THIS):**

```text
كلمة ile معناها بـ أو مع، وممكن تتكتب منفصلة بعد الاسم أو تلزق فيه على صورة la أو le حسب التوافق، ولو الاسم آخره متحرك بنحط y قبلها فتبقى yla أو yle. مثال: otobüs ile هي otobüsle يعني بالأتوبيس، وtren ile هي trenle يعني بالقطر، وtaksi ile هي taksiyle يعني بالتاكسي. ومع الأشخاص معناها مع، زي arkadaşım ile أو arkadaşımla يعني مع صاحبي. والسؤال عن الوسيلة Ne ile? أو Neyle? يعني بإيه؟
```

Clean spoken text (ttsClean) — generate from this:

```text
كلمة ile معناها بـ أو مع، وممكن تتكتب منفصلة بعد الاسم أو تلزق فيه على صورة la أو le حسب التوافق، ولو الاسم آخره متحرك بنحط y قبلها فتبقى yla أو yle. مثال: otobüs ile هي otobüsle يعني بالأتوبيس، وtren ile هي trenle يعني بالقطر، وtaksi ile هي taksiyle يعني بالتاكسي. ومع الأشخاص معناها مع، زي arkadaşım ile أو arkadaşımla يعني مع صاحبي. والسؤال عن الوسيلة Ne ile? أو Neyle? يعني بإيه؟
```

- tzClipKey: `vadw1b7l1u` → `audio/egy1/vadw1b7l1u.mp3`
- Length: 383 chars expanded / 383 clean (was 236 raw)
- Previous key (superseded, clip exists): `ydc2qu3236`
- Flags: Latin/target-language words mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
ile بتتكتب منفصلة أو بتلزق في الكلمة كـ -le / -la (وبعد حرف متحرك -yle / -yla):
otobüs ile = otobüsle = بالأتوبيس
tren ile = trenle = بالقطر
taksi ile = taksiyle = بالتاكسي
arkadaşım ile = arkadaşımla = مع صاحبي
Ne ile? / Neyle? = بإيه؟
```

### Unit 6 · topic 2: اللي في …: -ki / -deki

- Sections: 1 · tables: 0 · example rows: 0 · explanation chars (content+note): 301

#### tr-L6-T2-S1-content — section "القاعدة / -deki = اللي في"

**Expanded text (generate THIS):**

```text
لاحقة ki بتحوّل المكان أو الوقت لصفة، ومعناها اللي في أو اللي على. مع الأماكن بنحط لاحقة المكان الأول وبعدها ki، زي masadaki kitap يعني الكتاب اللي على الترابيزة، وİstanbul'daki otel يعني الفندق اللي في إسطنبول، وodadaki öğrenciler يعني الطلبة اللي في الأوضة. ومع الوقت بنلزقها عليها، زي bugünkü hava يعني جو النهارده، وyarınki sınav يعني امتحان بكره، وdünkü ders يعني درس امبارح. وki غالباً ثابتة بحرف i، لكن bugünkü وdünkü استثناء بحرف ü.
```

Clean spoken text (ttsClean) — generate from this:

```text
لاحقة ki بتحوّل المكان أو الوقت لصفة، ومعناها اللي في أو اللي على. مع الأماكن بنحط لاحقة المكان الأول وبعدها ki، زي masadaki kitap يعني الكتاب اللي على الترابيزة، وİstanbul'daki otel يعني الفندق اللي في إسطنبول، وodadaki öğrenciler يعني الطلبة اللي في الأوضة. ومع الوقت بنلزقها عليها، زي bugünkü hava يعني جو النهارده، وyarınki sınav يعني امتحان بكره، وdünkü ders يعني درس امبارح. وki غالباً ثابتة بحرف i، لكن bugünkü وdünkü استثناء بحرف ü.
```

- tzClipKey: `fud5dk67g8` → `audio/egy1/fud5dk67g8.mp3`
- Length: 440 chars expanded / 440 clean (was 301 raw)
- Previous key (superseded, clip exists): `18j5lt47mds`
- Flags: Latin/target-language words mixed in; multi-line/list; long for one clip (301 chars); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
المكان + -de/-da + -ki ← صفة قبل الاسم:
masadaki kitap = الكتاب اللي على الترابيزة
İstanbul’daki otel = الفندق اللي في إسطنبول
odadaki öğrenciler = الطلبة اللي في الأوضة

ومع الوقت: bugünkü hava = جو النهارده، yarınki sınav = امتحان بكره، dünkü ders = درس امبارح.
معلومة: -ki دايماً بالـ i ومش بتتغير.
```

### Unit 6 · topic 3: الأعداد الترتيبية -inci

- Sections: 1 · tables: 0 · example rows: 0 · explanation chars (content+note): 293

#### tr-L6-T3-S1-content — section "القاعدة / الأول، التاني، التالت …"

**Expanded text (generate THIS):**

```text
الأعداد الترتيبية يعني الأول والتاني والتالت، وبنعملها بزيادة ıncı أو inci أو uncu أو üncü حسب التوافق، وبعد متحرك بنزوّد ncı أو nci. مثال: bir بتبقى birinci يعني الأول، وiki بتبقى ikinci التاني، وüç بتبقى üçüncü التالت، وdört بتبقى dördüncü الرابع ولاحظ إن t اتقلبت d، وبعدين beşinci وaltıncı وyedinci وonuncu العاشر. وبالأرقام بنحط نقطة بعد الرقم. والسؤال Kaçıncı? يعني الكام؟ زي Kaçıncı kattasınız? يعني إنتوا في الدور الكام؟
```

Clean spoken text (ttsClean) — generate from this:

```text
الأعداد الترتيبية يعني الأول والتاني والتالت، وبنعملها بزيادة ıncı أو inci أو uncu أو üncü حسب التوافق، وبعد متحرك بنزوّد ncı أو nci. مثال: bir بتبقى birinci يعني الأول، وiki بتبقى ikinci التاني، وüç بتبقى üçüncü التالت، وdört بتبقى dördüncü الرابع ولاحظ إن t اتقلبت d، وبعدين beşinci وaltıncı وyedinci وonuncu العاشر. وبالأرقام بنحط نقطة بعد الرقم. والسؤال Kaçıncı? يعني الكام؟ زي Kaçıncı kattasınız? يعني إنتوا في الدور الكام؟
```

- tzClipKey: `m2up5596kw` → `audio/egy1/m2up5596kw.mp3`
- Length: 428 chars expanded / 428 clean (was 293 raw)
- Previous key (superseded, clip exists): `ucvag3dwal`
- Flags: Latin/target-language words mixed in; contains digits; multi-line/list; long for one clip (293 chars); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
الرقم + -(ı)ncı / -(i)nci / -(u)ncu / -(ü)ncü:
bir ← birinci، iki ← ikinci، üç ← üçüncü، dört ← dördüncü (t ← d)، beş ← beşinci، altı ← altıncı، yedi ← yedinci، on ← onuncu.
بالأرقام بنكتب نقطة: 1. = birinci، 3. kat = üçüncü kat.
Kaçıncı? = الكام؟ (Kaçıncı kattasınız? = إنتوا في الدور الكام؟)
```

### Unit 7 · topic 1: الرأي: bence · -e göre

- Sections: 1 · tables: 0 · example rows: 0 · explanation chars (content+note): 306

#### tr-L7-T1-S1-content — section "القاعدة / إزاي تقول رأيك"

**Expanded text (generate THIS):**

```text
لتقول رأيك عندك طريقتين. الأولى كلمات: bence في رأيي، وsence في رأيك، وbizce في رأينا. والتانية تركيبة göre، وفيها الشخص أو الحاجة بتاخد لاحقة الاتجاه a أو e وبعدها göre، زي bana göre في رأيي، وsana göre في رأيك، وöğretmene göre حسب كلام المدرّس، وhabere göre حسب الخبر. مثال: Bence bu film çok güzel يعني في رأيي الفيلم حلو أوي. وSence hangisi daha iyi? يعني في رأيك أنهي أحسن؟ وHava durumuna göre yarın yağmur yağacak يعني حسب النشرة بكره هتمطر.
```

Clean spoken text (ttsClean) — generate from this:

```text
لتقول رأيك عندك طريقتين. الأولى كلمات: bence في رأيي، وsence في رأيك، وbizce في رأينا. والتانية تركيبة göre، وفيها الشخص أو الحاجة بتاخد لاحقة الاتجاه a أو e وبعدها göre، زي bana göre في رأيي، وsana göre في رأيك، وöğretmene göre حسب كلام المدرّس، وhabere göre حسب الخبر. مثال: Bence bu film çok güzel يعني في رأيي الفيلم حلو أوي. وSence hangisi daha iyi? يعني في رأيك أنهي أحسن؟ وHava durumuna göre yarın yağmur yağacak يعني حسب النشرة بكره هتمطر.
```

- tzClipKey: `h2kuo6j0eu` → `audio/egy1/h2kuo6j0eu.mp3`
- Length: 447 chars expanded / 447 clean (was 306 raw)
- Previous key (superseded, clip exists): `lebirqaukl`
- Flags: Latin/target-language words mixed in; multi-line/list; long for one clip (306 chars); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
bence = في رأيي، sence = في رأيك، bizce = في رأينا.
أو: (ضمير/اسم) + -e göre: bana göre، sana göre، öğretmene göre، habere göre = حسب الخبر.
Bence bu film çok güzel. = في رأيي الفيلم ده حلو جداً.
Sence hangisi daha iyi? = في رأيك أنهي أحسن؟
Hava durumuna göre yarın yağmur yağacak. = حسب النشرة بكره هتمطر.
```

### Unit 7 · topic 2: المقارنة -den daha والأفضلية en

- Sections: 2 · tables: 0 · example rows: 0 · explanation chars (content+note): 383

#### tr-L7-T2-S1-content — section "القاعدة / أكتر من …"

**Expanded text (generate THIS):**

```text
المقارنة تركيبتها ثابتة: الحاجة الأولى، وبعدين الحاجة التانية واخدة لاحقة dan أو den، وبعدين كلمة daha ومعناها أكتر، وفي الآخر الصفة. مثال: Uçak trenden daha hızlı يعني الطيارة أسرع من القطر، وAhmet benden daha uzun يعني أحمد أطول مني. خلي بالك إن الحاجة اللي بنقارن بيها هي اللي بتاخد لاحقة من. وكلمة daha ممكن تتشال والمعنى يفضل زي ما هو، فتقول Uçak trenden hızlı وتفضل معناها الطيارة أسرع من القطر.
```

Clean spoken text (ttsClean) — generate from this:

```text
المقارنة تركيبتها ثابتة: الحاجة الأولى، وبعدين الحاجة التانية واخدة لاحقة dan أو den، وبعدين كلمة daha ومعناها أكتر، وفي الآخر الصفة. مثال: Uçak trenden daha hızlı يعني الطيارة أسرع من القطر، وAhmet benden daha uzun يعني أحمد أطول مني. خلي بالك إن الحاجة اللي بنقارن بيها هي اللي بتاخد لاحقة من. وكلمة daha ممكن تتشال والمعنى يفضل زي ما هو، فتقول Uçak trenden hızlı وتفضل معناها الطيارة أسرع من القطر.
```

- tzClipKey: `1rf1iazpr1i` → `audio/egy1/1rf1iazpr1i.mp3`
- Length: 401 chars expanded / 401 clean (was 175 raw)
- Previous key (superseded, clip exists): `p1t7hi49bh`
- Flags: Latin/target-language words mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
X, Y + -den/-dan daha + صفة = X أكتر من Y:
Uçak trenden daha hızlı. = الطيارة أسرع من القطر.
Ahmet benden daha uzun. = أحمد أطول مني.
كلمة daha ممكن تتشال: Uçak trenden hızlı.
```

#### tr-L7-T2-S2-content — section "القاعدة / الأكتر = en"

**Expanded text (generate THIS):**

```text
عشان تقول الأكتر أو الأفضل على الإطلاق، حط كلمة en قبل الصفة على طول من غير ما تغيّر الصفة نفسها. مثال: en hızlı يعني الأسرع، وen güzel يعني الأجمل، وen iyi يعني الأحسن. ولو عايز تحدد المجموعة اللي بنقارن جواها، استخدم الإضافة المحددة، زي Türkiye'nin en büyük şehri İstanbul يعني أكبر مدينة في تركيا هي إسطنبول، وSınıfın en çalışkan öğrencisi Elif يعني أشطر طالبة في الفصل هي أليف. ولاحظ إن الاسم بعد الصفة بياخد نهاية الملكية.
```

Clean spoken text (ttsClean) — generate from this:

```text
عشان تقول الأكتر أو الأفضل على الإطلاق، حط كلمة en قبل الصفة على طول من غير ما تغيّر الصفة نفسها. مثال: en hızlı يعني الأسرع، وen güzel يعني الأجمل، وen iyi يعني الأحسن. ولو عايز تحدد المجموعة اللي بنقارن جواها، استخدم الإضافة المحددة، زي Türkiye'nin en büyük şehri İstanbul يعني أكبر مدينة في تركيا هي إسطنبول، وSınıfın en çalışkan öğrencisi Elif يعني أشطر طالبة في الفصل هي أليف. ولاحظ إن الاسم بعد الصفة بياخد نهاية الملكية.
```

- tzClipKey: `ileuo01mit` → `audio/egy1/ileuo01mit.mp3`
- Length: 427 chars expanded / 427 clean (was 208 raw)
- Previous key (superseded, clip exists): `1jwbc57cs8y`
- Flags: Latin/target-language words mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
en + صفة = أفعل حاجة:
en hızlı = الأسرع، en güzel = الأجمل، en iyi = الأحسن.
Türkiye’nin en büyük şehri İstanbul. = أكبر مدينة في تركيا إسطنبول.
Sınıfın en çalışkan öğrencisi Elif. = أشطر طالبة في الفصل أليف.
```

### Unit 7 · topic 3: سؤال بأدب: -ir misin?

- Sections: 1 · tables: 0 · example rows: 0 · explanation chars (content+note): 226

#### tr-L7-T3-S1-content — section "القاعدة / طلب مؤدب بالمضارع البسيط"

**Expanded text (generate THIS):**

```text
عشان تطلب حاجة بأدب، استخدم المضارع البسيط مع أداة السؤال ونهاية الشخص، وده ألطف بكتير من الأمر المباشر. الفعل بياخد لاحقة المضارع البسيط، وبعدها أداة السؤال منفصلة وملزوق فيها نهاية الشخص. مثال: Numaranı verir misin? يعني ممكن تديني رقمك؟ وBana yardım eder misiniz? يعني ممكن تساعدني يا حضرتك؟ وKapıyı açar mısın? يعني تفتح الباب لو سمحت؟ وأداة السؤال بتتغير مع التوافق فتبقى mısın أو misin أو musun أو müsün. والإجابة Tabii أو Tabii ki يعني طبعاً.
```

Clean spoken text (ttsClean) — generate from this:

```text
عشان تطلب حاجة بأدب، استخدم المضارع البسيط مع أداة السؤال ونهاية الشخص، وده ألطف بكتير من الأمر المباشر. الفعل بياخد لاحقة المضارع البسيط، وبعدها أداة السؤال منفصلة وملزوق فيها نهاية الشخص. مثال: Numaranı verir misin? يعني ممكن تديني رقمك؟ وBana yardım eder misiniz? يعني ممكن تساعدني يا حضرتك؟ وKapıyı açar mısın? يعني تفتح الباب لو سمحت؟ وأداة السؤال بتتغير مع التوافق فتبقى mısın أو misin أو musun أو müsün. والإجابة Tabii أو Tabii ki يعني طبعاً.
```

- tzClipKey: `1qh2hajbily` → `audio/egy1/1qh2hajbily.mp3`
- Length: 449 chars expanded / 449 clean (was 226 raw)
- Previous key (superseded, clip exists): `6mwtrgt61c`
- Flags: Latin/target-language words mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
عشان تطلب حاجة بأدب: الفعل + -ir/-er + mi + نهاية الشخص:
Numaranı verir misin? = ممكن تديني رقمك؟
Bana yardım eder misiniz? = ممكن تساعدني (حضرتك)؟
Kapıyı açar mısın? = تفتح الباب لو سمحت؟
والإجابة: Tabii! / Tabii ki! = طبعاً!
```

### Unit 8 · topic 1: من إمتى؟ -den beri · -dir

- Sections: 2 · tables: 0 · example rows: 0 · explanation chars (content+note): 440

#### tr-L8-T1-S1-content — section "القاعدة / من وقت معيّن: -den beri"

**Expanded text (generate THIS):**

```text
عشان تقول حاجة بدأت من وقت معين ولسه مكملة، حط بداية الوقت واخدة لاحقة dan أو den وبعدها كلمة beri، والفعل عادة في المضارع المستمر. مثال: Sabahtan beri çalışıyorum يعني بشتغل من الصبح، ولاحظ إن اللاحقة بقت tan عشان h حرف قاسي. ومثال تاني: 2020'den beri İstanbul'da oturuyorum يعني ساكن في إسطنبول من سنة ألفين وعشرين. والسؤال Ne zamandan beri? يعني من إمتى؟ فافتكر إن beri مع نقطة بداية محددة.
```

Clean spoken text (ttsClean) — generate from this:

```text
عشان تقول حاجة بدأت من وقت معين ولسه مكملة، حط بداية الوقت واخدة لاحقة dan أو den وبعدها كلمة beri، والفعل عادة في المضارع المستمر. مثال: Sabahtan beri çalışıyorum يعني بشتغل من الصبح، ولاحظ إن اللاحقة بقت tan عشان h حرف قاسي. ومثال تاني: 2020'den beri İstanbul'da oturuyorum يعني ساكن في إسطنبول من سنة ألفين وعشرين. والسؤال Ne zamandan beri? يعني من إمتى؟ فافتكر إن beri مع نقطة بداية محددة.
```

- tzClipKey: `2ah1lsdf1ht` → `audio/egy1/2ah1lsdf1ht.mp3`
- Length: 393 chars expanded / 393 clean (was 199 raw)
- Previous key (superseded, clip exists): `1d8pn1gmkm2`
- Flags: Latin/target-language words mixed in; contains digits; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
بداية الوقت + -den/-dan beri (والفعل عادة بالمضارع المستمر):
Sabahtan beri çalışıyorum. = بشتغل من الصبح.
2020’den beri İstanbul’da oturuyorum. = ساكن في إسطنبول من 2020.
Ne zamandan beri? = من إمتى؟
```

#### tr-L8-T1-S2-content — section "القاعدة / بقالي مدة: -dir"

**Expanded text (generate THIS):**

```text
لو عايز تقول بقالي مدة كذا، حط المدة وبنزوّد عليها dır أو dir أو dur أو dür حسب التوافق، وبعد الحروف القاسية بتبقى tır أو tir أو tur أو tür. مثال: İki yıldır Türkçe öğreniyorum يعني بقالي سنتين بتعلم تركي، وÜç gündür hastayım يعني بقالي تلات أيام عيان، وBir saattir bekliyorum يعني بقالي ساعة مستني ولاحظ إن اللاحقة بقت tir عشان saat آخرها t. والسؤال Kaç yıldır? يعني بقالك كام سنة؟ والفرق إن beri مع نقطة البداية، أما اللاحقة دي فمع طول المدة نفسها.
```

Clean spoken text (ttsClean) — generate from this:

```text
لو عايز تقول بقالي مدة كذا، حط المدة وبنزوّد عليها dır أو dir أو dur أو dür حسب التوافق، وبعد الحروف القاسية بتبقى tır أو tir أو tur أو tür. مثال: İki yıldır Türkçe öğreniyorum يعني بقالي سنتين بتعلم تركي، وÜç gündür hastayım يعني بقالي تلات أيام عيان، وBir saattir bekliyorum يعني بقالي ساعة مستني ولاحظ إن اللاحقة بقت tir عشان saat آخرها t. والسؤال Kaç yıldır? يعني بقالك كام سنة؟ والفرق إن beri مع نقطة البداية، أما اللاحقة دي فمع طول المدة نفسها.
```

- tzClipKey: `p3iymjeoy5` → `audio/egy1/p3iymjeoy5.mp3`
- Length: 450 chars expanded / 450 clean (was 241 raw)
- Previous key (superseded, clip exists): `17y85pz8cnx`
- Flags: Latin/target-language words mixed in; contains digits; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
المدة + -dır / -dir / -dur / -dür (وبعد الحروف القاسية -tır / -tir …):
İki yıldır Türkçe öğreniyorum. = بقالي سنتين بتعلم تركي.
Üç gündür hastayım. = بقالي 3 أيام عيان.
Bir saattir bekliyorum. = بقالي ساعة مستني.
Kaç yıldır? = بقالك كام سنة؟
```

### Unit 8 · topic 2: مراجعة الأزمنة

- Sections: 1 · tables: 1 · example rows: 1 · explanation chars (content+note): 208

#### tr-L8-T2-S1-content — section "المراجعة / الأزمنة اللي اتعلمتها في المستوى ده"

**Expanded text (generate THIS):**

```text
مراجعة سريعة للأزمنة على فعل gitmek يعني يروح. المضارع المستمر لدلوقتي: gidiyorum يعني أنا رايح دلوقتي. الماضي للي خلص: gittim يعني رحت. المستقبل للي لسه هيحصل: gideceğim يعني هروح. المضارع البسيط للعادة والطلب المهذب: giderim يعني بروح عادة، وgider misin? يعني تروح لو سمحت؟ والأمر: git يعني روح، وgidin بصيغة الأدب أو الجمع، وgidelim يعني يلا نروح. اربط كل زمن بكلمة وقت: دلوقتي مع المستمر، وامبارح مع الماضي، وبكره مع المستقبل، وكل يوم مع البسيط.
```

Clean spoken text (ttsClean) — generate from this:

```text
مراجعة سريعة للأزمنة على فعل gitmek يعني يروح. المضارع المستمر لدلوقتي: gidiyorum يعني أنا رايح دلوقتي. الماضي للي خلص: gittim يعني رحت. المستقبل للي لسه هيحصل: gideceğim يعني هروح. المضارع البسيط للعادة والطلب المهذب: giderim يعني بروح عادة، وgider misin? يعني تروح لو سمحت؟ والأمر: git يعني روح، وgidin بصيغة الأدب أو الجمع، وgidelim يعني يلا نروح. اربط كل زمن بكلمة وقت: دلوقتي مع المستمر، وامبارح مع الماضي، وبكره مع المستقبل، وكل يوم مع البسيط.
```

- tzClipKey: `rronxxov0o` → `audio/egy1/rronxxov0o.mp3`
- Length: 449 chars expanded / 449 clean (was 208 raw)
- Previous key (superseded, clip exists): `16neeoezoey`
- Flags: Latin/target-language words mixed in; multi-line/list; section also has a table (visual, not in clip); section also has 1 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
المضارع المستمر (دلوقتي): gidiyorum = أنا رايح
الماضي: gittim = رحت
المستقبل: gideceğim = هروح
المضارع البسيط (عادة / طلب): giderim = بروح عادة · gider misin? = تروح لو سمحت؟
الأمر: git / gidin · يلا: gidelim
```

### Unit 8 · topic 3: كان: -di و -ydi

- Sections: 1 · tables: 0 · example rows: 0 · explanation chars (content+note): 252

#### tr-L8-T3-S1-content — section "القاعدة / كان / كانت مع الاسم والصفة"

**Expanded text (generate THIS):**

```text
لتقول كان أو كانت مع اسم أو صفة أو مكان، زوّد لاحقة الماضي dı أو di أو du أو dü على الكلمة، ولو آخرها متحرك حط y قبلها فتبقى ydı أو ydi أو ydu أو ydü، وبعد الحروف القاسية بتبدأ بـ t. مثال: Tatil harika بتبقى Tatil harikaydı يعني الإجازة كانت تحفة، وHava sıcak بتبقى Hava sıcaktı يعني الجو كان حر. ومع الأماكن والضماير بنحط نهاية الشخص، زي Plajdaydık يعني كنا على البلاج، وEvde değildim يعني ماكنتش في البيت. فالمضارع مفيهوش كان، والماضي باللاحقة دي.
```

Clean spoken text (ttsClean) — generate from this:

```text
لتقول كان أو كانت مع اسم أو صفة أو مكان، زوّد لاحقة الماضي dı أو di أو du أو dü على الكلمة، ولو آخرها متحرك حط y قبلها فتبقى ydı أو ydi أو ydu أو ydü، وبعد الحروف القاسية بتبدأ بـ t. مثال: Tatil harika بتبقى Tatil harikaydı يعني الإجازة كانت تحفة، وHava sıcak بتبقى Hava sıcaktı يعني الجو كان حر. ومع الأماكن والضماير بنحط نهاية الشخص، زي Plajdaydık يعني كنا على البلاج، وEvde değildim يعني ماكنتش في البيت. فالمضارع مفيهوش كان، والماضي باللاحقة دي.
```

- tzClipKey: `1dbbeqv4jxc` → `audio/egy1/1dbbeqv4jxc.mp3`
- Length: 449 chars expanded / 449 clean (was 252 raw)
- Previous key (superseded, clip exists): `dglqkih2kd`
- Flags: Latin/target-language words mixed in; multi-line/list; long for one clip (252 chars); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
عشان تقول «كان» مع اسم أو صفة: -dı / -di … (بعد حرف متحرك -ydı / -ydi):
Tatil harika ← Tatil harikaydı. = الإجازة كانت تحفة.
Hava sıcak ← Hava sıcaktı. = الجو كان حر.
Plajda ← Plajdaydık. = كنا على البلاج.
Evde değil ← Evde değildim. = ماكنتش في البيت.
```

## Japanese — الياباني

### Lesson 1 · topic 1: إزاي اليابانيين بيكتبوا؟

- Sections: 2 · tables: 0 · example rows: 3 · explanation chars (content+note): 644

#### ja-L1-T1-S1-content — section "الفكرة / ثلاث طرق كتابة مع بعض"

**Expanded text (generate THIS):**

```text
خلي بالك، الياباني بيخلط تلات أنظمة كتابة في نفس الجملة. الهيراغانا ひらがな للكلمات اليابانية الأصلية ولنهايات الأفعال والأدوات الصغيرة. والكاتاكانا カタカナ للكلمات الأجنبية والأسماء الأجنبية، زي コーヒー ومعناها قهوة. أما الكانجي 漢字 فهي رموز أصلها صيني وكل رمز ليه معنى، زي 人 ومعناها شخص، وهنتعلمها شوية شوية مع الدروس. وكل حرف كانا بيمثل مقطع صوتي كامل زي كا وكي وكو، مش حرف واحد لوحده زي العربي. مع التكرار هتعرف كل نظام من شكله. متقلقش من الشكل في الأول.
```

Clean spoken text (ttsClean) — generate from this:

```text
خلي بالك، الياباني بيخلط تلات أنظمة كتابة في نفس الجملة. الهيراغانا ひらがな للكلمات اليابانية الأصلية ولنهايات الأفعال والأدوات الصغيرة. والكاتاكانا カタカナ للكلمات الأجنبية والأسماء الأجنبية، زي コーヒー ومعناها قهوة. أما الكانجي 漢字 فهي رموز أصلها صيني وكل رمز ليه معنى، زي 人 ومعناها شخص، وهنتعلمها شوية شوية مع الدروس. وكل حرف كانا بيمثل مقطع صوتي كامل زي كا وكي وكو، مش حرف واحد لوحده زي العربي. مع التكرار هتعرف كل نظام من شكله. متقلقش من الشكل في الأول.
```

- tzClipKey: `atpxtomtmu` → `audio/egy1/atpxtomtmu.mp3`
- Length: 448 chars expanded / 448 clean (was 323 raw)
- Previous key (superseded, clip exists): `ngqz6aa22q`
- Flags: Japanese script mixed in; contains digits; multi-line/list; long for one clip (323 chars); section also has 3 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
الياباني بيتكتب بـ 3 أنظمة في نفس الجملة:
① الهيراغانا (ひらがな): للكلمات اليابانية، ولآخر الأفعال والأدوات.
② الكاتاكانا (カタカナ): للكلمات الأجنبية والأسماء، زي コーヒー (قهوة).
③ الكانجي (漢字): رموز أصلها صيني وليها معنى، زي 人 (شخص). هنتعلمها شوية شوية مع الدروس.

كل حرف كانا = مقطع صوتي كامل (كا، كي، كو…) مش حرف لوحده زي العربي.
```

#### ja-L1-T1-S2-content — section "النطق / علامات صغيرة بتغيّر الصوت"

**Expanded text (generate THIS):**

```text
فيه علامات صغيرة بتغيّر النطق. الشرطة ー في الكاتاكانا بتطوّل الصوت اللي قبلها، فكلمة コーヒー بتتنطق كووهيي. وحرف っ الصغير بيشدد الحرف اللي بعده، زي きって وتتنطق kitte ومعناها طابع بوستة. والعلامتين ゛ بيقلبوا الصوت لمجهور، فـ か اللي هي ka بتبقى が اللي هي ga، وさ sa بتبقى ざ za، وた ta بتبقى だ da، وは ha بتبقى ば ba. والدايرة ゜ على حروف は بتقلبها صوت p، زي ぱ وتتنطق pa. أما ゃ وゅ وょ الصغيرين فبيتلزقوا في اللي قبلهم، زي き مع ゃ بتبقى きゃ وتتنطق kya. ركز.
```

Clean spoken text (ttsClean) — generate from this:

```text
فيه علامات صغيرة بتغيّر النطق. الشرطة ー في الكاتاكانا بتطوّل الصوت اللي قبلها، فكلمة コーヒー بتتنطق كووهيي. وحرف っ الصغير بيشدد الحرف اللي بعده، زي きって وتتنطق kitte ومعناها طابع بوستة. والعلامتين ゛ بيقلبوا الصوت لمجهور، فـ か اللي هي ka بتبقى が اللي هي ga، وさ sa بتبقى ざ za، وた ta بتبقى だ da، وは ha بتبقى ば ba. والدايرة ゜ على حروف は بتقلبها صوت p، زي ぱ وتتنطق pa. أما ゃ وゅ وょ الصغيرين فبيتلزقوا في اللي قبلهم، زي き مع ゃ بتبقى きゃ وتتنطق kya. ركز.
```

- tzClipKey: `ddg1ljbcqd` → `audio/egy1/ddg1ljbcqd.mp3`
- Length: 441 chars expanded / 441 clean (was 321 raw)
- Previous key (superseded, clip exists): `128k370ogly`
- Flags: Latin/target-language words mixed in; Japanese script mixed in; multi-line/list; long for one clip (321 chars); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
• الشَّرطة (ー) في الكاتاكانا بتطوّل الصوت اللي قبلها: コーヒー = كووهيي.
• っ الصغيرة بتشدّد الحرف اللي بعدها: きって (kitte) = طابع بوستة.
• العلامتين ( ゛) بيقلبوا الصوت: か ka ← が ga، さ sa ← ざ za، た ta ← だ da، は ha ← ば ba.
• الدايرة ( ゜) على حروف は بتقلبها p: ぱ pa.
• ゃ ゅ ょ الصغيرين بيتلزقوا في الحرف اللي قبلهم: き + ゃ = きゃ kya.
```

### Lesson 2 · topic 1: الرسمي والعادي

- Sections: 2 · tables: 1 · example rows: 0 · explanation chars (content+note): 225

#### ja-L2-T1-S1-content — section "القاعدة / نفس التحية بشكلين"

**Expanded text (generate THIS):**

```text
في الياباني نفس التحية ممكن تتقال بشكل رسمي مؤدب، أو بشكل عادي مع الصحاب والعيلة. الرسمي غالباً أطول وبيخلص بـ ございます أو なさい، والزيادة دي هي اللي بتدي إحساس الأدب. يعني المعنى واحد، والفرق في درجة الأدب حسب مين اللي بتكلمه.
```

Clean spoken text (ttsClean) — generate from this:

```text
في الياباني نفس التحية ممكن تتقال بشكل رسمي مؤدب، أو بشكل عادي مع الصحاب والعيلة. الرسمي غالباً أطول وبيخلص بـ ございます أو なさい، والزيادة دي هي اللي بتدي إحساس الأدب. يعني المعنى واحد، والفرق في درجة الأدب حسب مين اللي بتكلمه.
```

- tzClipKey: `1km4s4o05ay` → `audio/egy1/1km4s4o05ay.mp3`
- Length: 222 chars expanded / 222 clean (was 107 raw)
- Previous key (superseded, clip exists): `20fawae8utg`
- Flags: Japanese script mixed in; multi-line/list; section also has a table (visual, not in clip)

Original page text (reference only — do NOT generate):

```text
في الياباني فيه كلام رسمي (مؤدب) وكلام عادي (مع الصحاب والعيلة).
الرسمي غالباً أطول وبيخلص بـ ございます أو なさい:
```

#### ja-L2-T1-S2-content — section "نصيحة / لو مش متأكد: استخدم الرسمي"

**Expanded text (generate THIS):**

```text
نصيحة بسيطة هتريحك، لو مش متأكد تستخدم الرسمي ولا العادي، استخدم الرسمي دايماً لأنه أأمن. مع المدير والزباين والناس اللي لسه عارفهم من قريب، أو أي حد أكبر منك، قول الشكل الرسمي المؤدب. أما الكلام العادي فخليه بس للصحاب المقربين والعيلة، لأن استخدامه مع حد غريب ممكن يبان قلة ذوق.
```

Clean spoken text (ttsClean) — generate from this:

```text
نصيحة بسيطة هتريحك، لو مش متأكد تستخدم الرسمي ولا العادي، استخدم الرسمي دايماً لأنه أأمن. مع المدير والزباين والناس اللي لسه عارفهم من قريب، أو أي حد أكبر منك، قول الشكل الرسمي المؤدب. أما الكلام العادي فخليه بس للصحاب المقربين والعيلة، لأن استخدامه مع حد غريب ممكن يبان قلة ذوق.
```

- tzClipKey: `2dmsf7msn3` → `audio/egy1/2dmsf7msn3.mp3`
- Length: 279 chars expanded / 279 clean (was 118 raw)
- Previous key (superseded, clip exists): `1dl5j9xekq4`
- Flags: multi-line/list

Original page text (reference only — do NOT generate):

```text
مع المدير، الزباين، الناس اللي لسه عارفهم، أو أي حد أكبر منك: قول الرسمي دايماً.
العادي بس مع الصحاب المقربين والعيلة.
```

### Lesson 2 · topic 2: すみません: كلمة بتلات معاني

- Sections: 2 · tables: 0 · example rows: 2 · explanation chars (content+note): 253

#### ja-L2-T2-S1-content — section "القاعدة / كلمة واحدة في مواقف كتير"

**Expanded text (generate THIS):**

```text
كلمة すみません من أكتر الكلمات استخداماً في اليابان، وليها تلات استخدامات حسب الموقف. أولاً معناها آسف، لما تغلط في حق حد أو تزعجه. وثانياً معناها لو سمحت، لما تنادي على حد عشان ينتبه لك، زي ما تنادي على الجرسون في مطعم. وثالثاً ممكن تبقى شكراً، لما حد يعمل لك حاجة تعبته شوية، زي ما يرجع لك حاجة وقعت منك، فبتشكره وبتعتذر عن التعب في نفس الوقت.
```

Clean spoken text (ttsClean) — generate from this:

```text
كلمة すみません من أكتر الكلمات استخداماً في اليابان، وليها تلات استخدامات حسب الموقف. أولاً معناها آسف، لما تغلط في حق حد أو تزعجه. وثانياً معناها لو سمحت، لما تنادي على حد عشان ينتبه لك، زي ما تنادي على الجرسون في مطعم. وثالثاً ممكن تبقى شكراً، لما حد يعمل لك حاجة تعبته شوية، زي ما يرجع لك حاجة وقعت منك، فبتشكره وبتعتذر عن التعب في نفس الوقت.
```

- tzClipKey: `ifqzb4grsm` → `audio/egy1/ifqzb4grsm.mp3`
- Length: 341 chars expanded / 341 clean (was 173 raw)
- Previous key (superseded, clip exists): `1bjbw5fgelp`
- Flags: Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip)

Original page text (reference only — do NOT generate):

```text
すみません من أكتر الكلمات استخداماً في اليابان:
① آسف: لما تغلط في حد.
② لو سمحت: لما تنادي على حد، زي الجرسون.
③ شكراً: لما حد يعمل لك حاجة تعبته، زي ما يرجّع لك حاجة وقعت منك.
```

#### ja-L2-T2-S2-content — section "الرد / لما حد يشكرك"

**Expanded text (generate THIS):**

```text
لو حد شكرك وقال ありがとうございます، رد بـ いいえ ومعناها هنا العفو. ولما تدّي حد حاجة أو تعزم عليه قول どうぞ ومعناها اتفضل. كلمتين صغيرين هتستخدمهم كتير كل يوم.
```

Clean spoken text (ttsClean) — generate from this:

```text
لو حد شكرك وقال ありがとうございます، رد بـ いいえ ومعناها هنا العفو. ولما تدّي حد حاجة أو تعزم عليه قول どうぞ ومعناها اتفضل. كلمتين صغيرين هتستخدمهم كتير كل يوم.
```

- tzClipKey: `1ylottwqv11` → `audio/egy1/1ylottwqv11.mp3`
- Length: 147 chars expanded / 147 clean (was 80 raw)
- Previous key (superseded, clip exists): `k7rn1u8inh`
- Flags: Japanese script mixed in; multi-line/list

Original page text (reference only — do NOT generate):

```text
لو حد قال لك ありがとうございます، ترد بـ いいえ (العفو).
ولما تدّي حد حاجة تقول どうぞ (اتفضل).
```

### Lesson 3 · topic 1: الفعل المؤدب: 〜ます و 〜ません

- Sections: 2 · tables: 1 · example rows: 2 · explanation chars (content+note): 235

#### ja-L3-T1-S1-content — section "القاعدة / الإثبات والنفي والسؤال"

**Expanded text (generate THIS):**

```text
الأفعال المؤدبة بتخلص بـ ます. عشان تنفي، شيل ます وحط ません مكانها. وعشان تسأل، زوّد か في آخر الجملة، لأنها بتشتغل زي علامة الاستفهام. يعني تغيير بسيط في آخر الفعل يثبت أو ينفي أو يسأل.
```

Clean spoken text (ttsClean) — generate from this:

```text
الأفعال المؤدبة بتخلص بـ ます. عشان تنفي، شيل ます وحط ません مكانها. وعشان تسأل، زوّد か في آخر الجملة، لأنها بتشتغل زي علامة الاستفهام. يعني تغيير بسيط في آخر الفعل يثبت أو ينفي أو يسأل.
```

- tzClipKey: `2f3rmusa136` → `audio/egy1/2f3rmusa136.mp3`
- Length: 180 chars expanded / 180 clean (was 105 raw)
- Previous key (superseded, clip exists): `qdke1jl197`
- Flags: Japanese script mixed in; multi-line/list; section also has a table (visual, not in clip)

Original page text (reference only — do NOT generate):

```text
الأفعال المؤدبة بتخلص بـ ます. عشان تنفي، غيّر ます لـ ません.
وعشان تسأل، زوّد か في الآخر (زي علامة الاستفهام).
```

#### ja-L3-T1-S2-content — section "الرد / إزاي ترد"

**Expanded text (generate THIS):**

```text
لما حد يسألك إنت فاهم أو تقدر تعمل حاجة، الرد بيبقى بسيط. لو أيوه وفاهم تقول はい、わかります، ولو أيوه وتقدر تقول はい、できます. ولو فاهم شوية بس تقول はい、少し. ولو لأ ومش فاهم، قول بأدب すみません وبعدها わかりません. وخلي بالك، في الياباني الضمير زي أنا وإنت غالباً بيتشال من الجملة لما يكون مفهوم من الكلام، فمتستغربش لو الجملة بدأت بالفعل على طول.
```

Clean spoken text (ttsClean) — generate from this:

```text
لما حد يسألك إنت فاهم أو تقدر تعمل حاجة، الرد بيبقى بسيط. لو أيوه وفاهم تقول はい、わかります، ولو أيوه وتقدر تقول はい、できます. ولو فاهم شوية بس تقول はい、少し. ولو لأ ومش فاهم، قول بأدب すみません وبعدها わかりません. وخلي بالك، في الياباني الضمير زي أنا وإنت غالباً بيتشال من الجملة لما يكون مفهوم من الكلام، فمتستغربش لو الجملة بدأت بالفعل على طول.
```

- tzClipKey: `22dss7bs6qa` → `audio/egy1/22dss7bs6qa.mp3`
- Length: 324 chars expanded / 324 clean (was 130 raw)
- Previous key (superseded, clip exists): `146aiwnbhhq`
- Flags: Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip)

Original page text (reference only — do NOT generate):

```text
• أيوه: はい、わかります。 / はい、できます。
• شوية: はい、少し。
• لأ: すみません。わかりません。

لاحظ: في الياباني الضمير (أنا، إنت) غالباً بيتشال لما يكون مفهوم.
```

### Lesson 3 · topic 2: إزاي تسأل عن اسم حاجة

- Sections: 2 · tables: 0 · example rows: 2 · explanation chars (content+note): 268

#### ja-L3-T2-S1-content — section "القاعدة / السؤال"

**Expanded text (generate THIS):**

```text
لو عايز تعرف الكلمة اليابانية لحاجة معينة، عندك سؤالين جاهزين. الأول これは、日本語で何ですか؟ ومعناه ده بالياباني اسمه إيه، وده لما تكون بتشاور على الحاجة نفسها. والتاني 〜は、日本語で何と言いますか؟ ومعناه الحاجة دي بتتقال إزاي بالياباني. وخلي بالك من حتتين، は ودي بتتنطق wa وهي أداة الموضوع وبتيجي بعد الحاجة اللي بتتكلم عنها، وكلمة 日本語で ومعناها باللغة اليابانية.
```

Clean spoken text (ttsClean) — generate from this:

```text
لو عايز تعرف الكلمة اليابانية لحاجة معينة، عندك سؤالين جاهزين. الأول これは、日本語で何ですか؟ ومعناه ده بالياباني اسمه إيه، وده لما تكون بتشاور على الحاجة نفسها. والتاني 〜は、日本語で何と言いますか؟ ومعناه الحاجة دي بتتقال إزاي بالياباني. وخلي بالك من حتتين، は ودي بتتنطق wa وهي أداة الموضوع وبتيجي بعد الحاجة اللي بتتكلم عنها، وكلمة 日本語で ومعناها باللغة اليابانية.
```

- tzClipKey: `10yoqt9zvmp` → `audio/egy1/10yoqt9zvmp.mp3`
- Length: 340 chars expanded / 340 clean (was 205 raw)
- Previous key (superseded, clip exists): `akcyazrekp`
- Flags: Latin/target-language words mixed in; Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
عشان تعرف الكلمة اليابانية لحاجة:
• これは、日本語で何ですか？ = ده بالياباني اسمه إيه؟
• 〜は、日本語で何と言いますか？ = ... بيتقال إزاي بالياباني؟

は (بتتنطق wa) = أداة الموضوع، بتيجي بعد الحاجة اللي بتتكلم عنها.
日本語で = بالياباني.
```

#### ja-L3-T2-S2-content — section "الرد / 〜です"

**Expanded text (generate THIS):**

```text
الإجابة سهلة، قول الكلمة وبعدها です، ومعناها تقريباً هو أو هي وبتخلي الجملة مؤدبة وكاملة. مثال، スマホです ومعناها ده موبايل.
```

Clean spoken text (ttsClean) — generate from this:

```text
الإجابة سهلة، قول الكلمة وبعدها です، ومعناها تقريباً هو أو هي وبتخلي الجملة مؤدبة وكاملة. مثال، スマホです ومعناها ده موبايل.
```

- tzClipKey: `1r11hd1knmk` → `audio/egy1/1r11hd1knmk.mp3`
- Length: 119 chars expanded / 119 clean (was 63 raw)
- Previous key (superseded, clip exists): `1jxfaxa43ic`
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
الإجابة بتكون: الكلمة + です (يعني «هو / هي»).
スマホです = ده موبايل.
```

### Lesson 3 · topic 3: الطلب المؤدب: 〜てください

- Sections: 1 · tables: 0 · example rows: 4 · explanation chars (content+note): 62

#### ja-L3-T3-S1-content — section "القاعدة / لما حد يطلب منك حاجة"

**Expanded text (generate THIS):**

```text
لما حد يطلب منك حاجة بأدب هتسمع 〜てください، ومعناها من فضلك اعمل كذا. كلمة ください في الآخر هي اللي بتحول الكلام لطلب مؤدب، وهتسمعها كتير في المكاتب.
```

Clean spoken text (ttsClean) — generate from this:

```text
لما حد يطلب منك حاجة بأدب هتسمع 〜てください، ومعناها من فضلك اعمل كذا. كلمة ください في الآخر هي اللي بتحول الكلام لطلب مؤدب، وهتسمعها كتير في المكاتب.
```

- tzClipKey: `i4kwvqfhzn` → `audio/egy1/i4kwvqfhzn.mp3`
- Length: 142 chars expanded / 142 clean (was 62 raw)
- Previous key (superseded, clip exists): `2ajqokjn455`
- Flags: Japanese script mixed in; multi-line/list; section also has 4 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
〜てください = من فضلك ...
هتسمعها كتير في المكاتب والأماكن الرسمية:
```

### Lesson 4 · topic 1: N です و N1 は N2 です

- Sections: 2 · tables: 0 · example rows: 2 · explanation chars (content+note): 291

#### ja-L4-T1-S1-content — section "القاعدة / إزاي تقول اسمك"

**Expanded text (generate THIS):**

```text
عشان تقول اسمك بالياباني، حط です بعد الاسم على طول فتعمل جملة كاملة، زي トンです ومعناها أنا تون. والقاعدة العامة إن الموضوع بييجي الأول وبعده は وبعده الاسم التاني وبعده です، والمعنى إن الأول هو التاني، زي 私はマルシアです ومعناها أنا مارسيا. وخلي بالك، は هنا بتتنطق wa وهي أداة بتوضح الموضوع اللي هتتكلم عنه. وفي التعارف عادة بيقولوا トンです من غير 私 اللي معناها أنا، لأن واضح من الموقف إنك بتتكلم عن نفسك فمش محتاج تقولها.
```

Clean spoken text (ttsClean) — generate from this:

```text
عشان تقول اسمك بالياباني، حط です بعد الاسم على طول فتعمل جملة كاملة، زي トンです ومعناها أنا تون. والقاعدة العامة إن الموضوع بييجي الأول وبعده は وبعده الاسم التاني وبعده です، والمعنى إن الأول هو التاني، زي 私はマルシアです ومعناها أنا مارسيا. وخلي بالك، は هنا بتتنطق wa وهي أداة بتوضح الموضوع اللي هتتكلم عنه. وفي التعارف عادة بيقولوا トンです من غير 私 اللي معناها أنا، لأن واضح من الموقف إنك بتتكلم عن نفسك فمش محتاج تقولها.
```

- tzClipKey: `1tctu8eqkkm` → `audio/egy1/1tctu8eqkkm.mp3`
- Length: 407 chars expanded / 407 clean (was 215 raw)
- Previous key (superseded, clip exists): `2fhv1zoexx7`
- Flags: Latin/target-language words mixed in; Japanese script mixed in; contains digits; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
です بتيجي بعد الاسم عشان تعمل جملة: トンです = أنا تون.
N1 は N2 です = N1 هو N2:
私はマルシアです = أنا مارسيا.

は (بتتنطق wa) = أداة بتوضح الموضوع اللي هتتكلم عنه.
في التعارف بيقولوا «トンです» من غير 私، لأن مفهوم إنك بتتكلم عن نفسك.
```

#### ja-L4-T1-S2-content — section "البلد / 〜から来ました"

**Expanded text (generate THIS):**

```text
عشان تقول إنت منين، احفظ الجملة دي زي ما هي. كلمة から معناها من، و来ました معناها جيت، فتقول エジプトから来ました ومعناها أنا جاي من مصر. غير اسم البلد بس حسب حالتك.
```

Clean spoken text (ttsClean) — generate from this:

```text
عشان تقول إنت منين، احفظ الجملة دي زي ما هي. كلمة から معناها من، و来ました معناها جيت، فتقول エジプトから来ました ومعناها أنا جاي من مصر. غير اسم البلد بس حسب حالتك.
```

- tzClipKey: `gi4pgbm8ab` → `audio/egy1/gi4pgbm8ab.mp3`
- Length: 150 chars expanded / 150 clean (was 76 raw)
- Previous key (superseded, clip exists): `28br5tafaje`
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
から = من. 来ました = جيت.
エジプトから来ました = أنا جاي من مصر.
احفظها كجملة واحدة دلوقتي.
```

### Lesson 4 · topic 2: السؤال: 〜は？ و 〜か？

- Sections: 2 · tables: 0 · example rows: 0 · explanation chars (content+note): 312

#### ja-L4-T2-S1-content — section "القاعدة / سؤال قصير بـ は؟"

**Expanded text (generate THIS):**

```text
تقدر تسأل سؤال قصير جداً لو قلت الموضوع وبعده は؟ وخليت صوتك طالع لفوق في الآخر، وساعتها المعنى بيبقى مفهوم من غير جملة كاملة. مثال، お名前は؟ ومعناها اسمك إيه، وご出身は؟ ومعناها إنت منين، وチャンさんは؟ ومعناها وإنتي يا تشان. وخلي بالك، حرف お أو ご قبل الكلمة بيخليها أكثر أدباً واحتراماً، عشان كده بيستخدموهم في أسئلة التعارف.
```

Clean spoken text (ttsClean) — generate from this:

```text
تقدر تسأل سؤال قصير جداً لو قلت الموضوع وبعده は؟ وخليت صوتك طالع لفوق في الآخر، وساعتها المعنى بيبقى مفهوم من غير جملة كاملة. مثال، お名前は؟ ومعناها اسمك إيه، وご出身は؟ ومعناها إنت منين، وチャンさんは؟ ومعناها وإنتي يا تشان. وخلي بالك، حرف お أو ご قبل الكلمة بيخليها أكثر أدباً واحتراماً، عشان كده بيستخدموهم في أسئلة التعارف.
```

- tzClipKey: `o1801gfp52` → `audio/egy1/o1801gfp52.mp3`
- Length: 313 chars expanded / 313 clean (was 138 raw)
- Previous key (superseded, clip exists): `1rr3u219ua3`
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
تقدر تسأل عن موضوع بس بـ «は؟» وصوتك طالع لفوق:
お名前は？ = اسمك؟
ご出身は？ = منين؟
チャンさんは？ = وإنتي يا تشان؟

お / ご قبل الكلمة بيخلّوها أكثر أدباً.
```

#### ja-L4-T2-S2-content — section "القاعدة / سؤال بـ か"

**Expanded text (generate THIS):**

```text
أي جملة بتخلص بـ です تقدر تحولها لسؤال بسهولة، بس زوّد か في الآخر. مثال، 友だちです ومعناها إحنا صحاب، ولو زودت か بقت 友だちですか؟ ومعناها إنتم صحاب. وخلي بالك من ملاحظة مهمة، كلمة あなた ومعناها إنت نادراً ما بتتقال في الكلام الحقيقي، والأحسن تقول اسم الشخص وبعده さん. وكمان さん دي متقولهاش على اسمك إنت، دي بتتقال على أسماء الناس التانيين بس.
```

Clean spoken text (ttsClean) — generate from this:

```text
أي جملة بتخلص بـ です تقدر تحولها لسؤال بسهولة، بس زوّد か في الآخر. مثال، 友だちです ومعناها إحنا صحاب، ولو زودت か بقت 友だちですか؟ ومعناها إنتم صحاب. وخلي بالك من ملاحظة مهمة، كلمة あなた ومعناها إنت نادراً ما بتتقال في الكلام الحقيقي، والأحسن تقول اسم الشخص وبعده さん. وكمان さん دي متقولهاش على اسمك إنت، دي بتتقال على أسماء الناس التانيين بس.
```

- tzClipKey: `19spkdumq7u` → `audio/egy1/19spkdumq7u.mp3`
- Length: 328 chars expanded / 328 clean (was 174 raw)
- Previous key (superseded, clip exists): `11xigqglils`
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
أي جملة تنتهي بـ です، زوّد か تبقى سؤال:
友だちです (إحنا صحاب) ← 友だちですか？ (إنتم صحاب؟)

ملاحظة: كلمة あなた (إنت) نادراً ما بتتقال. قول اسم الشخص + さん بدلها.
وさん متقولهاش على اسمك إنت.
```

### Lesson 4 · topic 3: も و じゃないです

- Sections: 2 · tables: 0 · example rows: 2 · explanation chars (content+note): 217

#### ja-L4-T3-S1-content — section "القاعدة / も = كمان"

**Expanded text (generate THIS):**

```text
كلمة も معناها كمان، وبتيجي مكان は لما الكلام ينطبق عليك إنت كمان. مثال، 私もベトナムです ومعناها أنا كمان من فيتنام. وتقدر تختصر وتقول 私もです ومعناها وأنا كمان.
```

Clean spoken text (ttsClean) — generate from this:

```text
كلمة も معناها كمان، وبتيجي مكان は لما الكلام ينطبق عليك إنت كمان. مثال، 私もベトナムです ومعناها أنا كمان من فيتنام. وتقدر تختصر وتقول 私もです ومعناها وأنا كمان.
```

- tzClipKey: `pjg0s2ydg5` → `audio/egy1/pjg0s2ydg5.mp3`
- Length: 150 chars expanded / 150 clean (was 93 raw)
- Previous key (superseded, clip exists): `176d4wfbzx2`
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
も بتيجي مكان は لما تقول «كمان»:
私もベトナムです = أنا كمان من فيتنام.
وجملة قصيرة: 私もです = وأنا كمان.
```

#### ja-L4-T3-S2-content — section "القاعدة / النفي: じゃないです"

**Expanded text (generate THIS):**

```text
عشان تنفي جملة بتخلص بـ です، شيل です وحط مكانها じゃないです، فالمعنى يقلب للنفي. مثال، ベトナムです معناها من فيتنام، ولو نفيتها بقت ベトナムじゃないです ومعناها مش من فيتنام. وخلي بالك، في الكتابة الرسمية الشكل بيبقى ではないです، وفيه شكل تاني للنفي وهو じゃありません، وكلهم نفس المعنى تقريباً والفرق في الأسلوب.
```

Clean spoken text (ttsClean) — generate from this:

```text
عشان تنفي جملة بتخلص بـ です، شيل です وحط مكانها じゃないです، فالمعنى يقلب للنفي. مثال، ベトナムです معناها من فيتنام، ولو نفيتها بقت ベトナムじゃないです ومعناها مش من فيتنام. وخلي بالك، في الكتابة الرسمية الشكل بيبقى ではないです، وفيه شكل تاني للنفي وهو じゃありません، وكلهم نفس المعنى تقريباً والفرق في الأسلوب.
```

- tzClipKey: `4v8868gbrb` → `audio/egy1/4v8868gbrb.mp3`
- Length: 279 chars expanded / 279 clean (was 124 raw)
- Previous key (superseded, clip exists): `1mtoudvy7ed`
- Flags: Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
عشان تنفي جملة بـ です، غيّرها لـ じゃないです:
ベトナムです ← ベトナムじゃないです (مش من فيتنام).
في الكتابة بتبقى ではないです، وفيه شكل تاني: じゃありません.
```

### Lesson 5 · topic 1: N1 と N2: و

- Sections: 2 · tables: 0 · example rows: 1 · explanation chars (content+note): 200

#### ja-L5-T1-S1-content — section "القاعدة / と بتربط الأسماء"

**Expanded text (generate THIS):**

```text
كلمة と معناها و، بس بتربط الأسماء ببعضها بس مش الجمل. مثال، 夫と子どもです ومعناها ده جوزي وابني، و父と母と姉です ومعناها ده أبويا وأمي وأختي. كل اسم جديد حط と قبله.
```

Clean spoken text (ttsClean) — generate from this:

```text
كلمة と معناها و، بس بتربط الأسماء ببعضها بس مش الجمل. مثال، 夫と子どもです ومعناها ده جوزي وابني، و父と母と姉です ومعناها ده أبويا وأمي وأختي. كل اسم جديد حط と قبله.
```

- tzClipKey: `28pau1o4a2w` → `audio/egy1/28pau1o4a2w.mp3`
- Length: 151 chars expanded / 151 clean (was 78 raw)
- Previous key (superseded, clip exists): `1p27erz22ac`
- Flags: Japanese script mixed in; multi-line/list; section also has 1 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
と = و، بس بين الأسماء:
夫と子どもです = ده جوزي وابني.
父と母と姉です = ده أبويا وأمي وأختي.
```

#### ja-L5-T1-S2-content — section "مهم / عيلتك وعيلة غيرك"

**Expanded text (generate THIS):**

```text
في الياباني فيه فرق مهم بين كلامك عن عيلتك إنت وكلامك عن عيلة غيرك. لما تتكلم عن عيلتك بتستخدم كلام متواضع وبسيط زي 父 للأب و母 للأم، من غير أي إضافات احترام. لكن لما تتكلم عن عيلة حد تاني بتستخدم كلام محترم زي お父さん وお母さん. الفكرة إنك بتواضع نفسك وبتحترم غيرك، وفي الدرس ده إحنا بنتعلم كلمات عيلتك إنت بس.
```

Clean spoken text (ttsClean) — generate from this:

```text
في الياباني فيه فرق مهم بين كلامك عن عيلتك إنت وكلامك عن عيلة غيرك. لما تتكلم عن عيلتك بتستخدم كلام متواضع وبسيط زي 父 للأب و母 للأم، من غير أي إضافات احترام. لكن لما تتكلم عن عيلة حد تاني بتستخدم كلام محترم زي お父さん وお母さん. الفكرة إنك بتواضع نفسك وبتحترم غيرك، وفي الدرس ده إحنا بنتعلم كلمات عيلتك إنت بس.
```

- tzClipKey: `179icbjmuev` → `audio/egy1/179icbjmuev.mp3`
- Length: 302 chars expanded / 302 clean (was 122 raw)
- Previous key (superseded, clip exists): `23h6238rqnu`
- Flags: Japanese script mixed in; multi-line/list

Original page text (reference only — do NOT generate):

```text
في الياباني بتقول على عيلتك كلام متواضع (父، 母)، وعلى عيلة غيرك كلام محترم (お父さん، お母さん).
في الدرس ده بنتعلم كلام عيلتك انت.
```

### Lesson 5 · topic 2: السؤال بكلمة استفهام + ですか

- Sections: 2 · tables: 0 · example rows: 4 · explanation chars (content+note): 226

#### ja-L5-T2-S1-content — section "القاعدة / كلمات الاستفهام"

**Expanded text (generate THIS):**

```text
عشان تسأل سؤال، حط كلمة الاستفهام وبعدها ですか؟ على طول. مثال، 何歳ですか؟ ومعناها عندك كام سنة، وだれですか؟ ومعناها مين ده، وどこですか؟ ومعناها فين. وخلي بالك، لو بتسأل عن السن وعايز تبقى مؤدب أكتر قول おいくつですか؟، أما مع الصحاب فتقدر تختصر وتقول 何歳؟ بس، من غير ما تكمل الجملة.
```

Clean spoken text (ttsClean) — generate from this:

```text
عشان تسأل سؤال، حط كلمة الاستفهام وبعدها ですか؟ على طول. مثال، 何歳ですか؟ ومعناها عندك كام سنة، وだれですか؟ ومعناها مين ده، وどこですか؟ ومعناها فين. وخلي بالك، لو بتسأل عن السن وعايز تبقى مؤدب أكتر قول おいくつですか؟، أما مع الصحاب فتقدر تختصر وتقول 何歳؟ بس، من غير ما تكمل الجملة.
```

- tzClipKey: `187tvhtlzva` → `audio/egy1/187tvhtlzva.mp3`
- Length: 260 chars expanded / 260 clean (was 143 raw)
- Previous key (superseded, clip exists): `13o2d42wp5k`
- Flags: Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
حط كلمة الاستفهام + ですか؟:
何歳ですか？ = عندك كام سنة؟
だれですか？ = مين؟
どこですか？ = فين؟

おいくつですか؟ أكتر أدباً لما تسأل عن السن.
مع الصحاب تقدر تقول 何歳？ بس.
```

#### ja-L5-T2-S2-content — section "السكن / 〜に住んでいます"

**Expanded text (generate THIS):**

```text
عشان تقول ساكن فين، حط المكان وبعده に住んでいます. والسؤال どこに住んでいますか؟ ومعناه ساكن فين. احفظها كجملة واحدة وغير اسم المكان بس. وخلي بالك، に هنا بتوضح المكان اللي إنت ساكن فيه ومستقر.
```

Clean spoken text (ttsClean) — generate from this:

```text
عشان تقول ساكن فين، حط المكان وبعده に住んでいます. والسؤال どこに住んでいますか؟ ومعناه ساكن فين. احفظها كجملة واحدة وغير اسم المكان بس. وخلي بالك، に هنا بتوضح المكان اللي إنت ساكن فيه ومستقر.
```

- tzClipKey: `1v4ntw9684t` → `audio/egy1/1v4ntw9684t.mp3`
- Length: 176 chars expanded / 176 clean (was 83 raw)
- Previous key (superseded, clip exists): `ean0oh2lv5`
- Flags: Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
المكان + に住んでいます = ساكن في ...
والسؤال: どこに住んでいますか？ = ساكن فين؟
احفظها كجملة واحدة.
```

### Lesson 5 · topic 3: N1 の N2: بتاع

- Sections: 1 · tables: 0 · example rows: 2 · explanation chars (content+note): 161

#### ja-L5-T3-S1-content — section "القاعدة / の بتربط اسمين"

**Expanded text (generate THIS):**

```text
أداة の بتربط اسمين ببعض وبتخلي الاسم الأول يوصف التاني أو يوضح هو بتاع مين، وهي قريبة من معنى بتاع أو الإضافة في العربي. مثال، 私の母 ومعناها أمي، يعني أم أنا، و姉の子ども ومعناها ابن أختي، وペットのジョン ومعناها جون الحيوان الأليف بتاعي، و日本語の先生 ومعناها مدرس الياباني. يعني دايماً الكلمة اللي قبل の بتشرح أو بتخصص الكلمة اللي بعدها.
```

Clean spoken text (ttsClean) — generate from this:

```text
أداة の بتربط اسمين ببعض وبتخلي الاسم الأول يوصف التاني أو يوضح هو بتاع مين، وهي قريبة من معنى بتاع أو الإضافة في العربي. مثال، 私の母 ومعناها أمي، يعني أم أنا، و姉の子ども ومعناها ابن أختي، وペットのジョン ومعناها جون الحيوان الأليف بتاعي، و日本語の先生 ومعناها مدرس الياباني. يعني دايماً الكلمة اللي قبل の بتشرح أو بتخصص الكلمة اللي بعدها.
```

- tzClipKey: `28bth19zc7y` → `audio/egy1/28bth19zc7y.mp3`
- Length: 319 chars expanded / 319 clean (was 161 raw)
- Previous key (superseded, clip exists): `15z8nr9g2hy`
- Flags: Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
の بتخلّي الاسم الأول يوصف التاني (زي «بتاع» أو الإضافة في العربي):
私の母 = أمي (أم أنا)
姉の子ども = ابن أختي
ペットのジョン = جون، الحيوان الأليف بتاعي
日本語の先生 = مدرس الياباني
```

### Lesson 6 · topic 1: N が好きです

- Sections: 2 · tables: 0 · example rows: 3 · explanation chars (content+note): 272

#### ja-L6-T1-S1-content — section "القاعدة / إزاي تقول بتحب إيه"

**Expanded text (generate THIS):**

```text
عشان تقول بتحب إيه، حط الحاجة الأول وبعدها が好きです، فالمعنى يبقى بحب الحاجة دي. ولو مش بتحبها، الشكل بيبقى الحاجة وبعدها は好きじゃないです. والسؤال ليه شكلين، تقدر تسأل عن حاجة معينة وتقول 〜、好きですか؟ ومعناها بتحب الحاجة دي، أو تسأل سؤال مفتوح وتقول 何が好きですか؟ ومعناها بتحب إيه. وخلي بالك من نقطة صغيرة، مع النفي غالباً الأداة が بتتغير وبتبقى は.
```

Clean spoken text (ttsClean) — generate from this:

```text
عشان تقول بتحب إيه، حط الحاجة الأول وبعدها が好きです، فالمعنى يبقى بحب الحاجة دي. ولو مش بتحبها، الشكل بيبقى الحاجة وبعدها は好きじゃないです. والسؤال ليه شكلين، تقدر تسأل عن حاجة معينة وتقول 〜、好きですか؟ ومعناها بتحب الحاجة دي، أو تسأل سؤال مفتوح وتقول 何が好きですか؟ ومعناها بتحب إيه. وخلي بالك من نقطة صغيرة، مع النفي غالباً الأداة が بتتغير وبتبقى は.
```

- tzClipKey: `1dz0j8d2ruu` → `audio/egy1/1dz0j8d2ruu.mp3`
- Length: 330 chars expanded / 330 clean (was 147 raw)
- Previous key (superseded, clip exists): `19rzrz15pfb`
- Flags: Japanese script mixed in; multi-line/list; section also has 3 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
الحاجة + が好きです = بحب ...
الحاجة + は好きじゃないです = مش بحب ...
السؤال: 〜、好きですか？ (بتحب ...؟) و 何が好きですか？ (بتحب إيه؟)

لاحظ: مع النفي غالباً بيتغيّر が لـ は.
```

#### ja-L6-T1-S2-content — section "الأدب / 〜は、ちょっと…"

**Expanded text (generate THIS):**

```text
خلي بالك من عادة مهمة عند اليابانيين، هم نادراً ما بيقولوا لأ بشكل مباشر وصريح، لأن ده ممكن يبان قاسي. لو مش بتحب حاجة أو مش عايزها، قول 〜は、ちょっと… وسيب الجملة مفتوحة من غير ما تكملها، وساعتها اللي قدامك هيفهم إن معناها مش أوي أو مش مناسب ليا، بس بشكل مؤدب ولطيف. السكوت بعد ちょっと هو نفسه جزء من المعنى.
```

Clean spoken text (ttsClean) — generate from this:

```text
خلي بالك من عادة مهمة عند اليابانيين، هم نادراً ما بيقولوا لأ بشكل مباشر وصريح، لأن ده ممكن يبان قاسي. لو مش بتحب حاجة أو مش عايزها، قول 〜は、ちょっと, وسيب الجملة مفتوحة من غير ما تكملها، وساعتها اللي قدامك هيفهم إن معناها مش أوي أو مش مناسب ليا، بس بشكل مؤدب ولطيف. السكوت بعد ちょっと هو نفسه جزء من المعنى.
```

- tzClipKey: `q8fz2up926` → `audio/egy1/q8fz2up926.mp3`
- Length: 300 chars expanded / 300 clean (was 125 raw)
- Previous key (superseded, clip exists): `5jhu7maea6`
- Flags: Japanese script mixed in; multi-line/list

Original page text (reference only — do NOT generate):

```text
اليابانيين نادراً يقولوا «لأ» مباشرة.
لو مش بتحب حاجة قول: 〜は、ちょっと… وسيب الجملة من غير ما تكمّلها. معناها «مش أوي» بشكل مؤدب.
```

### Lesson 6 · topic 2: تقبل أو ترفض مشروب

- Sections: 2 · tables: 0 · example rows: 3 · explanation chars (content+note): 245

#### ja-L6-T2-S1-content — section "القاعدة / لما حد يعزم عليك"

**Expanded text (generate THIS):**

```text
لما حد يعزم عليك على مشروب، السؤال المؤدب بيبقى お茶、飲みますか؟ ومعناه تشرب شاي، أما مع الصحاب فبيختصروا ويقولوا 飲む؟ بس، وده الشكل العادي للفعل. لو عايز تقبل العزومة قول はい、お願いします، ولو عايز ترفض بأدب قول いえ、けっこうです. ولو عايز تختار حاجة تانية غير المعروض قول じゃあ、コーヒー、お願いします ومعناها طيب هاخد قهوة لو سمحت.
```

Clean spoken text (ttsClean) — generate from this:

```text
لما حد يعزم عليك على مشروب، السؤال المؤدب بيبقى お茶、飲みますか؟ ومعناه تشرب شاي، أما مع الصحاب فبيختصروا ويقولوا 飲む؟ بس، وده الشكل العادي للفعل. لو عايز تقبل العزومة قول はい、お願いします، ولو عايز ترفض بأدب قول いえ、けっこうです. ولو عايز تختار حاجة تانية غير المعروض قول じゃあ、コーヒー、お願いします ومعناها طيب هاخد قهوة لو سمحت.
```

- tzClipKey: `1liqcdi25p7` → `audio/egy1/1liqcdi25p7.mp3`
- Length: 297 chars expanded / 297 clean (was 132 raw)
- Previous key (superseded, clip exists): `1qhmikus4cn`
- Flags: Japanese script mixed in; multi-line/list; section also has 3 example rows (not in clip)

Original page text (reference only — do NOT generate):

```text
السؤال المؤدب: お茶、飲みますか？ (تشرب شاي؟)
مع الصحاب: 飲む？ (الشكل العادي للفعل).

تقبل: はい、お願いします。
ترفض: いえ、けっこうです。
تختار: じゃあ、コーヒー、お願いします。
```

#### ja-L6-T2-S2-content — section "نصيحة / لو مش بتشرب كحول"

**Expanded text (generate THIS):**

```text
في اليابان، في الحفلات والمناسبات، بيعزموا كتير بالبيرة والساكي، ولو إنت مش بتشرب كحول متقلقش، الرفض المؤدب مقبول تماماً. تقدر تقول いえ、けっこうです ومعناها لا شكراً كفاية كده، أو تطلب حاجة تانية بدلها وتقول じゃあ、お茶、お願いします ومعناها طيب هاخد شاي لو سمحت. كده رفضت من غير ما تحرج حد.
```

Clean spoken text (ttsClean) — generate from this:

```text
في اليابان، في الحفلات والمناسبات، بيعزموا كتير بالبيرة والساكي، ولو إنت مش بتشرب كحول متقلقش، الرفض المؤدب مقبول تماماً. تقدر تقول いえ、けっこうです ومعناها لا شكراً كفاية كده، أو تطلب حاجة تانية بدلها وتقول じゃあ、お茶、お願いします ومعناها طيب هاخد شاي لو سمحت. كده رفضت من غير ما تحرج حد.
```

- tzClipKey: `w46wet1nwl` → `audio/egy1/w46wet1nwl.mp3`
- Length: 272 chars expanded / 272 clean (was 113 raw)
- Previous key (superseded, clip exists): `1eaaj0qpymf`
- Flags: Japanese script mixed in

Original page text (reference only — do NOT generate):

```text
في اليابان بيعزموا بالبيرة والساكي كتير في الحفلات. تقدر ترفض بأدب: いえ、けっこうです。 أو تطلب حاجة تانية: じゃあ、お茶、お願いします。
```

### Lesson 6 · topic 3: N を V ます: الفعل والمفعول

- Sections: 2 · tables: 0 · example rows: 2 · explanation chars (content+note): 299

#### ja-L6-T3-S1-content — section "القاعدة / ترتيب الجملة"

**Expanded text (generate THIS):**

```text
ترتيب الجملة في الياباني مختلف، لأن الفعل بييجي في الآخر دايماً. مثال، パンを食べます ومعناها باكل عيش، فالعيش جه الأول وبعده を وبعده الفعل. والأداة を وبتتنطق o هي أداة المفعول. وفي السؤال غالباً بيشيلوها وبيقولوا 何、食べますか؟ ومعناها بتاكل إيه. والنفي بتغيير ます إلى ません، زي 食べません ومعناها مش باكل، وفي الكلام هتسمع كمان 食べないです. يعني افتكر دايماً، المفعول الأول وبعده を، والفعل يقفل الجملة في الآخر.
```

Clean spoken text (ttsClean) — generate from this:

```text
ترتيب الجملة في الياباني مختلف، لأن الفعل بييجي في الآخر دايماً. مثال، パンを食べます ومعناها باكل عيش، فالعيش جه الأول وبعده を وبعده الفعل. والأداة を وبتتنطق o هي أداة المفعول. وفي السؤال غالباً بيشيلوها وبيقولوا 何、食べますか؟ ومعناها بتاكل إيه. والنفي بتغيير ます إلى ません، زي 食べません ومعناها مش باكل، وفي الكلام هتسمع كمان 食べないです. يعني افتكر دايماً، المفعول الأول وبعده を، والفعل يقفل الجملة في الآخر.
```

- tzClipKey: `blv5pormxk` → `audio/egy1/blv5pormxk.mp3`
- Length: 387 chars expanded / 387 clean (was 208 raw)
- Previous key (superseded, clip exists): `y3dlokwy5w`
- Flags: Latin/target-language words mixed in; Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
في الياباني الفعل بييجي في الآخر دايماً:
パンを食べます = باكل عيش (عيش + を + آكل).
を (بتتنطق o) = أداة المفعول.
في السؤال غالباً بيشيلوا を: 何、食べますか？

النفي: ます ← ません: 食べません (مش باكل).
وفي الكلام بتسمع كمان: 食べないです.
```

#### ja-L6-T3-S2-content — section "كام مرة؟ / いつも · よく · あまり"

**Expanded text (generate THIS):**

```text
كلمة いつも معناها دايماً، وよく معناها كتير. أما あまり فمعناها نادراً، ولازم تيجي مع فعل منفي بيخلص بـ ません. مثال، 朝ご飯は、あまり食べません ومعناها نادراً لما بفطر.
```

Clean spoken text (ttsClean) — generate from this:

```text
كلمة いつも معناها دايماً، وよく معناها كتير. أما あまり فمعناها نادراً، ولازم تيجي مع فعل منفي بيخلص بـ ません. مثال، 朝ご飯は、あまり食べません ومعناها نادراً لما بفطر.
```

- tzClipKey: `dy3jpcvy4w` → `audio/egy1/dy3jpcvy4w.mp3`
- Length: 146 chars expanded / 146 clean (was 91 raw)
- Previous key (superseded, clip exists): `1zd648y53h2`
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
いつも = دايماً
よく = كتير
あまり + ません = نادراً (لازم معاها نفي)
朝ご飯は、あまり食べません = نادراً لما بفطر.
```

### Lesson 7 · topic 1: إزاي تطلب: 〜ください / 〜お願いします

- Sections: 2 · tables: 0 · example rows: 2 · explanation chars (content+note): 271

#### ja-L7-T1-S1-content — section "القاعدة / الطلب"

**Expanded text (generate THIS):**

```text
عشان تطلب حاجة في محل أو مطعم، حط الحاجة الأول وبعدها ください، والمعنى الحاجة دي لو سمحت. وفيه شكل تاني وهو الحاجة وبعدها お願いします، ونفس المعنى بس أكتر أدباً شوية. والمهم إنك مش محتاج تقول أنا عايز، لأن الطلب لوحده كفاية ومفهوم. مثال بسيط، これ、ください ومعناها ده لو سمحت، ودي بتقولها وإنت بتشاور على الحاجة في المنيو.
```

Clean spoken text (ttsClean) — generate from this:

```text
عشان تطلب حاجة في محل أو مطعم، حط الحاجة الأول وبعدها ください، والمعنى الحاجة دي لو سمحت. وفيه شكل تاني وهو الحاجة وبعدها お願いします، ونفس المعنى بس أكتر أدباً شوية. والمهم إنك مش محتاج تقول أنا عايز، لأن الطلب لوحده كفاية ومفهوم. مثال بسيط، これ、ください ومعناها ده لو سمحت، ودي بتقولها وإنت بتشاور على الحاجة في المنيو.
```

- tzClipKey: `lwrkqtrwmu` → `audio/egy1/lwrkqtrwmu.mp3`
- Length: 308 chars expanded / 308 clean (was 156 raw)
- Previous key (superseded, clip exists): `a8y57cc0dc`
- Flags: Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
الحاجة + ください = ... لو سمحت.
الحاجة + お願いします = نفس المعنى بس أكتر أدباً.
مش لازم تقول «عايز». ده لوحده كفاية:
これ、ください = ده لو سمحت (وانت بتشاور على المنيو).
```

#### ja-L7-T1-S2-content — section "الموظف / كلام هتسمعه في المحل"

**Expanded text (generate THIS):**

```text
الموظفين في المحلات والمطاعم بيتكلموا بأدب زيادة، وده اسمه 敬語 وهو كلام الاحترام الخاص بالخدمة. هتسمع いらっしゃいませ ومعناها أهلاً وسهلاً لما تدخل المحل. وممكن يسألوك こちらでおめしあがりですか؟ ومعناها هتاكل هنا، وساعتها ترد はい、ここで لو هتاكل في المكان، أو いえ、テイクアウトで لو هتاخد الأكل وتمشي.
```

Clean spoken text (ttsClean) — generate from this:

```text
الموظفين في المحلات والمطاعم بيتكلموا بأدب زيادة، وده اسمه 敬語 وهو كلام الاحترام الخاص بالخدمة. هتسمع いらっしゃいませ ومعناها أهلاً وسهلاً لما تدخل المحل. وممكن يسألوك こちらでおめしあがりですか؟ ومعناها هتاكل هنا، وساعتها ترد はい、ここで لو هتاكل في المكان، أو いえ、テイクアウトで لو هتاخد الأكل وتمشي.
```

- tzClipKey: `ge1up4ljhr` → `audio/egy1/ge1up4ljhr.mp3`
- Length: 268 chars expanded / 268 clean (was 115 raw)
- Previous key (superseded, clip exists): `149dr21j6ja`
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
الموظفين بيتكلموا بأدب زيادة (敬語):
いらっしゃいませ = أهلاً وسهلاً.
こちらでおめしあがりですか？ = هتاكل هنا؟ ← ترد: はい、ここで / いえ、テイクアウトで.
```

### Lesson 7 · topic 2: 〜にします: هاخد ...

- Sections: 1 · tables: 0 · example rows: 2 · explanation chars (content+note): 129

#### ja-L7-T2-S1-content — section "القاعدة / قرارك"

**Expanded text (generate THIS):**

```text
لما الموظف يسألك هتختار إيه، السؤال بيبقى 何にしますか؟ ومعناه هتاخد إيه. والرد بيبقى الحاجة اللي اخترتها وبعدها にします، والمعنى هاخد الحاجة دي، لأن にします هنا بتوضح قرارك واختيارك. مثال، 私は、うどんにします ومعناها أنا هاخد أودون. ولو عايز تاخد نفس اختيار اللي معاك أو حاجة تانية قول じゃあ、私もカレーにします ومعناها طيب أنا كمان هاخد كاري.
```

Clean spoken text (ttsClean) — generate from this:

```text
لما الموظف يسألك هتختار إيه، السؤال بيبقى 何にしますか؟ ومعناه هتاخد إيه. والرد بيبقى الحاجة اللي اخترتها وبعدها にします، والمعنى هاخد الحاجة دي، لأن にします هنا بتوضح قرارك واختيارك. مثال، 私は、うどんにします ومعناها أنا هاخد أودون. ولو عايز تاخد نفس اختيار اللي معاك أو حاجة تانية قول じゃあ、私もカレーにします ومعناها طيب أنا كمان هاخد كاري.
```

- tzClipKey: `1behc0ed7g7` → `audio/egy1/1behc0ed7g7.mp3`
- Length: 311 chars expanded / 311 clean (was 129 raw)
- Previous key (superseded, clip exists): `qtkfwyj3pf`
- Flags: Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
السؤال: 何にしますか？ = هتاخد إيه؟
الرد: الحاجة + にします = هاخد ...
私は、うどんにします = أنا هاخد أودون.
じゃあ、私もカレーにします = طيب، أنا كمان هاخد كاري.
```

### Lesson 7 · topic 3: العدّ: ひとつ、ふたつ…

- Sections: 2 · tables: 1 · example rows: 1 · explanation chars (content+note): 148

#### ja-L7-T3-S1-content — section "القاعدة / أرقام العدّ اليابانية"

**Expanded text (generate THIS):**

```text
لما تعد أكل أو مشروبات أو أشياء، اليابانيين بيستخدموا أرقام عد خاصة، مش الأرقام العادية. احفظها زي ما هي، لأنها هتتكرر معاك وانت بتطلب.
```

Clean spoken text (ttsClean) — generate from this:

```text
لما تعد أكل أو مشروبات أو أشياء، اليابانيين بيستخدموا أرقام عد خاصة، مش الأرقام العادية. احفظها زي ما هي، لأنها هتتكرر معاك وانت بتطلب.
```

- tzClipKey: `7p8pt47tyt` → `audio/egy1/7p8pt47tyt.mp3`
- Length: 135 chars expanded / 135 clean (was 58 raw)
- Previous key (superseded, clip exists): `25m6lysrh82`
- Flags: section also has a table (visual, not in clip)

Original page text (reference only — do NOT generate):

```text
لما تعدّ حاجات (أكل، مشروبات، أشياء) بيستخدموا أرقام خاصة:
```

#### ja-L7-T3-S2-content — section "الترتيب / الحاجة + العدد"

**Expanded text (generate THIS):**

```text
الترتيب بسيط، الحاجة الأول وبعدين العدد. مثال، 生ビール、みっつ ومعناها تلاتة بيرة. ولو عايز تسأل عندهم حاجة ولا لأ، قول اسمها وبعده ありますか؟ ومعناها عندكم الحاجة دي.
```

Clean spoken text (ttsClean) — generate from this:

```text
الترتيب بسيط، الحاجة الأول وبعدين العدد. مثال، 生ビール、みっつ ومعناها تلاتة بيرة. ولو عايز تسأل عندهم حاجة ولا لأ، قول اسمها وبعده ありますか؟ ومعناها عندكم الحاجة دي.
```

- tzClipKey: `3wg5ucgg5j` → `audio/egy1/3wg5ucgg5j.mp3`
- Length: 156 chars expanded / 156 clean (was 90 raw)
- Previous key (superseded, clip exists): `74nym8y71g`
- Flags: Japanese script mixed in; multi-line/list; section also has 1 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
الحاجة الأول وبعدين العدد:
生ビール、みっつ = تلات بيرة.
وعشان تسأل عن حاجة: 〜、ありますか？ = عندكم ...؟
```

### Lesson 8 · topic 1: ここは N です و N に N があります

- Sections: 2 · tables: 0 · example rows: 3 · explanation chars (content+note): 293

#### ja-L8-T1-S1-content — section "القاعدة / لما حد يفرّجك على مكان"

**Expanded text (generate THIS):**

```text
لما حد يفرجك على مكان ويعرفك عليه، بيقول ここは وبعدها اسم المكان وبعده です، والمعنى هنا كذا أو ده كذا، زي ここは台所です ومعناها ده المطبخ. وفيه شكل تاني لوصف اللي موجود في المكان، بتقول المكان وبعده に وبعده الحاجة وبعدها が وبعده あります، والمعنى في المكان ده فيه الحاجة دي. مثال، 1階に部屋が4つあります ومعناها في الدور الأول فيه أربع أوض، و近くに公園があります ومعناها فيه حديقة قريبة من هنا.
```

Clean spoken text (ttsClean) — generate from this:

```text
لما حد يفرجك على مكان ويعرفك عليه، بيقول ここは وبعدها اسم المكان وبعده です، والمعنى هنا كذا أو ده كذا، زي ここは台所です ومعناها ده المطبخ. وفيه شكل تاني لوصف اللي موجود في المكان، بتقول المكان وبعده に وبعده الحاجة وبعدها が وبعده あります، والمعنى في المكان ده فيه الحاجة دي. مثال، 1階に部屋が4つあります ومعناها في الدور الأول فيه أربع أوض، و近くに公園があります ومعناها فيه حديقة قريبة من هنا.
```

- tzClipKey: `1xana382pyl` → `audio/egy1/1xana382pyl.mp3`
- Length: 361 chars expanded / 361 clean (was 168 raw)
- Previous key (superseded, clip exists): `15lz39grq2s`
- Flags: Japanese script mixed in; contains digits; multi-line/list; section also has 1 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
ここは〜です = هنا ... / ده ...:
ここは台所です = ده المطبخ.

المكان + に + الحاجة + があります = في المكان فيه ...:
1階に部屋が4つあります = في الدور الأول فيه 4 أوض.
近くに公園があります = فيه حديقة قريبة.
```

#### ja-L8-T1-S2-content — section "القاعدة / فيه ... ؟"

**Expanded text (generate THIS):**

```text
عشان تسأل فيه حاجة معينة ولا لأ، قول اسم الحاجة وبعده はありますか؟ ومعناها فيه الحاجة دي. لو الإجابة أيوه هيقولوا はい、あります، ولو لأ هيقولوا いいえ、ありません، وفي الكلام العادي ممكن تسمع ないです بنفس معنى النفي. وخلي بالك من ملاحظة مهمة، كلمة あります بتستخدم للحاجات والأشياء بس، ومش بتتقال على الناس والحيوانات.
```

Clean spoken text (ttsClean) — generate from this:

```text
عشان تسأل فيه حاجة معينة ولا لأ، قول اسم الحاجة وبعده はありますか؟ ومعناها فيه الحاجة دي. لو الإجابة أيوه هيقولوا はい、あります، ولو لأ هيقولوا いいえ、ありません، وفي الكلام العادي ممكن تسمع ないです بنفس معنى النفي. وخلي بالك من ملاحظة مهمة، كلمة あります بتستخدم للحاجات والأشياء بس، ومش بتتقال على الناس والحيوانات.
```

- tzClipKey: `269knbi0i7t` → `audio/egy1/269knbi0i7t.mp3`
- Length: 291 chars expanded / 291 clean (was 125 raw)
- Previous key (superseded, clip exists): `detr5k2yh2`
- Flags: Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
السؤال: 〜はありますか？ = فيه ...؟
أيوه: はい、あります。
لأ: いいえ、ありません。 أو في الكلام: ないです。

ملاحظة: あります للحاجات بس (مش للناس والحيوانات).
```

### Lesson 8 · topic 2: الصفات: い و な

- Sections: 3 · tables: 1 · example rows: 0 · explanation chars (content+note): 332

#### ja-L8-T2-S1-content — section "القاعدة / نوعين صفات"

**Expanded text (generate THIS):**

```text
الصفات نوعين. صفات い بتخلص بـ い زي 広い واسع، و古い قديم، و大きい كبير. وصفات な زي きれい نضيف و静か هادي، وخلي بالك きれい شكلها بيخلص بـ い بس هي من نوع な. والاتنين يتحط بعدهم です، زي 広いです و静かです. معرفة نوع الصفة مهمة لأن النفي وتركيبها قبل الاسم بيختلفوا حسب نوعها.
```

Clean spoken text (ttsClean) — generate from this:

```text
الصفات نوعين. صفات い بتخلص بـ い زي 広い واسع، و古い قديم، و大きい كبير. وصفات な زي きれい نضيف و静か هادي، وخلي بالك きれい شكلها بيخلص بـ い بس هي من نوع な. والاتنين يتحط بعدهم です، زي 広いです و静かです. معرفة نوع الصفة مهمة لأن النفي وتركيبها قبل الاسم بيختلفوا حسب نوعها.
```

- tzClipKey: `1htugm1qfed` → `audio/egy1/1htugm1qfed.mp3`
- Length: 250 chars expanded / 250 clean (was 122 raw)
- Previous key (superseded, clip exists): `20hkfmb9pb5`
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
في الياباني نوعين صفات:
① صفات い: بتخلص بـ い زي 広い، 古い، 大きい.
② صفات な: زي きれい، 静か.
الاتنين بيتقالوا عادي + です: 広いです، 静かです.
```

#### ja-L8-T2-S2-content — section "النفي / إزاي تنفي"

**Expanded text (generate THIS):**

```text
نفي صفات い بنشيل い ونحط くないです، فـ 広い بتبقى 広くないです مش واسع، و大きい بتبقى 大きくないです مش كبير. وصفات な بنحط بعدها じゃないです، فـ 静か بتبقى 静かじゃないです مش هادي. واستثناء مشهور، いい نفيها よくないです. افتكرها كده، صفات い بتتغير من جواها، وصفات な بنزود عليها بس.
```

Clean spoken text (ttsClean) — generate from this:

```text
نفي صفات い بنشيل い ونحط くないです، فـ 広い بتبقى 広くないです مش واسع، و大きい بتبقى 大きくないです مش كبير. وصفات な بنحط بعدها じゃないです، فـ 静か بتبقى 静かじゃないです مش هادي. واستثناء مشهور، いい نفيها よくないです. افتكرها كده، صفات い بتتغير من جواها، وصفات な بنزود عليها بس.
```

- tzClipKey: `2eok01vkveb` → `audio/egy1/2eok01vkveb.mp3`
- Length: 237 chars expanded / 237 clean (was 114 raw)
- Previous key (superseded, clip exists): `1rfx98oe0j1`
- Flags: Japanese script mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
• صفات い: شيل い وحط くないです: 広い ← 広くないです، 大きい ← 大きくないです.
• صفات な: حط じゃないです: 静か ← 静かじゃないです.
• استثناء: いい ← よくないです.
```

#### ja-L8-T2-S3-content — section "كلمات مساعدة / とても · ちょっと · でも"

**Expanded text (generate THIS):**

```text
كلمة とても معناها جداً وبتقوي الصفة، وちょっと معناها شوية وبتخففها، وでも معناها بس وبتيجي في أول الجملة التانية. مثال، ちょっと古いです。でも、広いです ومعناها قديم شوية، بس واسع.
```

Clean spoken text (ttsClean) — generate from this:

```text
كلمة とても معناها جداً وبتقوي الصفة، وちょっと معناها شوية وبتخففها، وでも معناها بس وبتيجي في أول الجملة التانية. مثال، ちょっと古いです。でも、広いです ومعناها قديم شوية، بس واسع.
```

- tzClipKey: `15s9b64vp67` → `audio/egy1/15s9b64vp67.mp3`
- Length: 157 chars expanded / 157 clean (was 96 raw)
- Previous key (superseded, clip exists): `1ect4m10u2h`
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
とても = جداً، ちょっと = شوية، でも = بس (في أول الجملة التانية):
ちょっと古いです。でも、広いです = قديم شوية، بس واسع.
```

### Lesson 9 · topic 1: في المكان + で + الفعل

- Sections: 1 · tables: 0 · example rows: 1 · explanation chars (content+note): 183

#### ja-L9-T1-S1-content — section "القاعدة / で = في (مكان بيحصل فيه حاجة)"

**Expanded text (generate THIS):**

```text
أداة で بتستخدم مع المكان اللي بيحصل فيه فعل أو نشاط، فبتقول المكان وبعده で وبعده الفعل، والمعنى إننا بنعمل الحاجة دي في المكان ده. مثال، ここでお茶をいれます ومعناها بنعمل الشاي هنا، و食堂でご飯を食べます ومعناها بناكل في الكافتيريا. وخلي بالك من الفرق المهم، で بتيجي مع الأفعال لما حاجة بتحصل في المكان، أما に فبتيجي مع あります وいます لما حاجة موجودة في المكان بس.
```

Clean spoken text (ttsClean) — generate from this:

```text
أداة で بتستخدم مع المكان اللي بيحصل فيه فعل أو نشاط، فبتقول المكان وبعده で وبعده الفعل، والمعنى إننا بنعمل الحاجة دي في المكان ده. مثال، ここでお茶をいれます ومعناها بنعمل الشاي هنا، و食堂でご飯を食べます ومعناها بناكل في الكافتيريا. وخلي بالك من الفرق المهم، で بتيجي مع الأفعال لما حاجة بتحصل في المكان، أما に فبتيجي مع あります وいます لما حاجة موجودة في المكان بس.
```

- tzClipKey: `y4u2ut1qf6` → `audio/egy1/y4u2ut1qf6.mp3`
- Length: 340 chars expanded / 340 clean (was 183 raw)
- Previous key (superseded, clip exists): `2a3tq5qfn4e`
- Flags: Japanese script mixed in; multi-line/list; section also has 1 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
المكان + で + الفعل = بنعمل الحاجة دي في المكان ده:
ここでお茶をいれます = بنعمل الشاي هنا.
食堂でご飯を食べます = بناكل في الكافتيريا.

خلي بالك: で مع الأفعال (حاجة بتحصل)، و に مع あります/います (حاجة موجودة).
```

### Lesson 9 · topic 2: います و あります

- Sections: 1 · tables: 1 · example rows: 0 · explanation chars (content+note): 163

#### ja-L9-T2-S1-content — section "القاعدة / الفرق المهم"

**Expanded text (generate THIS):**

```text
فيه فرق مهم جداً بين كلمتين معناهم موجود. كلمة います بتتقال على الناس والحيوانات، زي 山田さんは食堂にいます ومعناها يامادا موجود في الكافتيريا. أما あります فبتتقال على الحاجات والأشياء، زي はさみは机の上にあります ومعناها المقص موجود على المكتب. والسؤال عن المكان بيبقى 〜は、どこにいますか؟ للناس، وどこにありますか؟ للحاجات، أو ببساطة تقول 〜は、どこですか؟. والنفي بيبقى いません وفي الكلام いないです، وありません وفي الكلام ないです.
```

Clean spoken text (ttsClean) — generate from this:

```text
فيه فرق مهم جداً بين كلمتين معناهم موجود. كلمة います بتتقال على الناس والحيوانات، زي 山田さんは食堂にいます ومعناها يامادا موجود في الكافتيريا. أما あります فبتتقال على الحاجات والأشياء، زي はさみは机の上にあります ومعناها المقص موجود على المكتب. والسؤال عن المكان بيبقى 〜は、どこにいますか؟ للناس، وどこにありますか؟ للحاجات، أو ببساطة تقول 〜は、どこですか؟. والنفي بيبقى いません وفي الكلام いないです، وありません وفي الكلام ないです.
```

- tzClipKey: `1vo9rvs7u7z` → `audio/egy1/1vo9rvs7u7z.mp3`
- Length: 366 chars expanded / 366 clean (was 163 raw)
- Previous key (superseded, clip exists): `1ebl84xaz2c`
- Flags: Japanese script mixed in; multi-line/list; section also has a table (visual, not in clip)

Original page text (reference only — do NOT generate):

```text
います للناس والحيوانات: 山田さんは食堂にいます.
あります للحاجات: はさみは机の上にあります.

السؤال: 〜は、どこにいますか？ / どこにありますか？
أو ببساطة: 〜は、どこですか？
النفي: いません (في الكلام: いないです) / ありません (ないです).
```

### Lesson 9 · topic 3: ここ · そこ · あそこ + الأماكن

- Sections: 2 · tables: 0 · example rows: 2 · explanation chars (content+note): 195

#### ja-L9-T3-S1-content — section "القاعدة / تلات كلمات للمكان"

**Expanded text (generate THIS):**

```text
كلمة ここ معناها هنا جنب اللي بيتكلم، وそこ معناها عندك جنب اللي بيسمع، وあそこ معناها هناك بعيد عن الاتنين. التلاتة دول بيوصفوا المكان حسب قربه منك ومن اللي قدامك.
```

Clean spoken text (ttsClean) — generate from this:

```text
كلمة ここ معناها هنا جنب اللي بيتكلم، وそこ معناها عندك جنب اللي بيسمع، وあそこ معناها هناك بعيد عن الاتنين. التلاتة دول بيوصفوا المكان حسب قربه منك ومن اللي قدامك.
```

- tzClipKey: `206wyd3wd0j` → `audio/egy1/206wyd3wd0j.mp3`
- Length: 157 chars expanded / 157 clean (was 85 raw)
- Previous key (superseded, clip exists): `kig9r5utpk`
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
ここ = هنا (جنب اللي بيتكلم).
そこ = عندك (جنب اللي بيسمع).
あそこ = هناك (بعيد عن الاتنين).
```

#### ja-L9-T3-S2-content — section "القاعدة / الحاجة の مكان"

**Expanded text (generate THIS):**

```text
عشان توصف مكان حاجة، قول الحاجة وبعدها の وبعدها كلمة المكان. 上 فوق، و下 تحت، و中 جوه، و横 جنب. مثال، 机の上 على المكتب، و引き出しの中 جوه الدرج، وコピー機の横 جنب ماكينة التصوير. الشكل ده هينفعك جداً وانت بتدور على حاجة أو بتوصف مكانها لحد.
```

Clean spoken text (ttsClean) — generate from this:

```text
عشان توصف مكان حاجة، قول الحاجة وبعدها の وبعدها كلمة المكان. 上 فوق، و下 تحت، و中 جوه، و横 جنب. مثال، 机の上 على المكتب، و引き出しの中 جوه الدرج، وコピー機の横 جنب ماكينة التصوير. الشكل ده هينفعك جداً وانت بتدور على حاجة أو بتوصف مكانها لحد.
```

- tzClipKey: `36ceiadszv` → `audio/egy1/36ceiadszv.mp3`
- Length: 222 chars expanded / 222 clean (was 110 raw)
- Previous key (superseded, clip exists): `1m5m54vvd1f`
- Flags: Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
الحاجة + の + 上/下/中/横 = فوق/تحت/جوه/جنب الحاجة:
机の上 = على المكتب
引き出しの中 = جوه الدرج
コピー機の横 = جنب ماكينة التصوير
```

### Lesson 10 · topic 1: الساعة: 〜時〜分 و 〜に

- Sections: 2 · tables: 0 · example rows: 2 · explanation chars (content+note): 370

#### ja-L10-T1-S1-content — section "القاعدة / إزاي تقول الساعة"

**Expanded text (generate THIS):**

```text
الرقم وبعده 時 وبتتنطق ji يعني الساعة، والرقم وبعده 分 وبتتنطق fun أو pun يعني الدقايق، و半 يعني ونص. مثال، 7時 سبعة، و8時15分 تمانية وربع، و10時半 عشرة ونص. وخلي بالك، 4時 بتتنطق yoji، و7時 بتتنطق shichiji، و9時 بتتنطق kuji. والوقت المحدد بياخد に، زي 5時に起きます بصحى خمسة، أما التقريبي فـ 7時ごろ起きます بصحى حوالي سبعة، من غير に. والدقايق نطقها بيختلف حسب الرقم اللي قبلها، فاسمعها وكررها زي ما هي. جرب تقول ساعة صحيانك كل يوم، وبكده الأرقام هتثبت بسرعة.
```

Clean spoken text (ttsClean) — generate from this:

```text
الرقم وبعده 時 وبتتنطق ji يعني الساعة، والرقم وبعده 分 وبتتنطق fun أو pun يعني الدقايق، و半 يعني ونص. مثال، 7時 سبعة، و8時15分 تمانية وربع، و10時半 عشرة ونص. وخلي بالك، 4時 بتتنطق yoji، و7時 بتتنطق shichiji، و9時 بتتنطق kuji. والوقت المحدد بياخد に، زي 5時に起きます بصحى خمسة، أما التقريبي فـ 7時ごろ起きます بصحى حوالي سبعة، من غير に. والدقايق نطقها بيختلف حسب الرقم اللي قبلها، فاسمعها وكررها زي ما هي. جرب تقول ساعة صحيانك كل يوم، وبكده الأرقام هتثبت بسرعة.
```

- tzClipKey: `ejnb4jz942` → `audio/egy1/ejnb4jz942.mp3`
- Length: 436 chars expanded / 436 clean (was 271 raw)
- Previous key (superseded, clip exists): `1djy4bo94sj`
- Flags: Latin/target-language words mixed in; Japanese script mixed in; contains digits; multi-line/list; long for one clip (271 chars); section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
الرقم + 時 (ji) = الساعة، والرقم + 分 (fun/pun) = الدقايق، و半 = ونص:
7時 = 7، 8時15分 = 8 وربع، 10時半 = 10 ونص.
خلي بالك من الاستثناءات: 4時 = yoji، 7時 = shichiji، 9時 = kuji.

الوقت المحدد + に + الفعل: 5時に起きます = بصحى الساعة 5.
الوقت التقريبي: 7時ごろ起きます = بصحى حوالي 7 (من غير に).
```

#### ja-L10-T1-S2-content — section "القاعدة / من ... لـ ..."

**Expanded text (generate THIS):**

```text
من كذا لكذا بنقول から بعد البداية وまで بعد النهاية. مثال، 12時から1時まで、昼休みです ومعناها من اتناشر لواحدة استراحة. وتقدر تستخدم から لوحدها للبداية بس، زي 仕事は9時からです الشغل من تسعة.
```

Clean spoken text (ttsClean) — generate from this:

```text
من كذا لكذا بنقول から بعد البداية وまで بعد النهاية. مثال، 12時から1時まで、昼休みです ومعناها من اتناشر لواحدة استراحة. وتقدر تستخدم から لوحدها للبداية بس، زي 仕事は9時からです الشغل من تسعة.
```

- tzClipKey: `26o9bm3nz7e` → `audio/egy1/26o9bm3nz7e.mp3`
- Length: 168 chars expanded / 168 clean (was 99 raw)
- Previous key (superseded, clip exists): `c7e4ozb8kt`
- Flags: Japanese script mixed in; contains digits; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
〜から〜まで = من ... لـ ...:
12時から1時まで、昼休みです = من 12 لـ 1 استراحة.
وممكن لوحدها: 仕事は9時からです = الشغل من 9.
```

### Lesson 10 · topic 2: تحديد ميعاد

- Sections: 1 · tables: 0 · example rows: 1 · explanation chars (content+note): 142

#### ja-L10-T2-S1-content — section "القاعدة / إزاي تتفقوا"

**Expanded text (generate THIS):**

```text
لما تتفقوا على معاد، السؤال بيبقى いつがいいですか؟ ومعناه إمتى أحسن ليك. ولو عايز تقول رأيك وتفضل وقت معين قول 私は وبعده الوقت وبعده がいいです، والمعنى الوقت ده أحسن ليا. ولو وقت معين مش مناسب، تقدر ترفض بأدب وتقول 〜はちょっと وتسيب الجملة مفتوحة، أو تقول 〜はだめです لو عايز تبقى أوضح. ولما توصلوا لقرار قول じゃあ وبعده الوقت وبعده にしましょう ومعناها خلاص نخليها في الوقت ده.
```

Clean spoken text (ttsClean) — generate from this:

```text
لما تتفقوا على معاد، السؤال بيبقى いつがいいですか؟ ومعناه إمتى أحسن ليك. ولو عايز تقول رأيك وتفضل وقت معين قول 私は وبعده الوقت وبعده がいいです، والمعنى الوقت ده أحسن ليا. ولو وقت معين مش مناسب، تقدر ترفض بأدب وتقول 〜はちょっと وتسيب الجملة مفتوحة، أو تقول 〜はだめです لو عايز تبقى أوضح. ولما توصلوا لقرار قول じゃあ وبعده الوقت وبعده にしましょう ومعناها خلاص نخليها في الوقت ده.
```

- tzClipKey: `3oh8bmsc39` → `audio/egy1/3oh8bmsc39.mp3`
- Length: 348 chars expanded / 348 clean (was 142 raw)
- Previous key (superseded, clip exists): `8g7ykdqtyl`
- Flags: Japanese script mixed in; multi-line/list; section also has 1 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
السؤال: いつがいいですか？ = إمتى أحسن؟
رأيك: 私は、〜がいいです = ... أحسن ليا.
مينفعش: 〜はちょっと…… (مؤدب) أو 〜はだめです (أوضح).
القرار: じゃあ、〜にしましょう = خلاص نخليها ...
```

### Lesson 11 · topic 1: صيغة て: 〜てください · 〜て · 〜てくれる？

- Sections: 2 · tables: 0 · example rows: 3 · explanation chars (content+note): 341

#### ja-L11-T1-S1-content — section "القاعدة / تلات طرق تطلب بيها"

**Expanded text (generate THIS):**

```text
صيغة て من الفعل بتستخدم في الطلب، وليها تلات درجات من الأدب حسب مين اللي بتكلمه. الشكل الأول 〜てください وده مؤدب، بتستخدمه مع المدير أو الزبون، زي 置いてください ومعناها حطه لو سمحت. والشكل التاني 〜て بس، وده عادي وخفيف مع الزمايل والصحاب، زي 取って ومعناها ناولني. والشكل التالت 〜てくれる؟ وده طلب لطيف على شكل سؤال، زي 閉めてくれる؟ ومعناها ممكن تقفل. وخلي بالك، التلاتة معناهم اعمل كذا، والفرق بينهم في درجة الأدب بس.
```

Clean spoken text (ttsClean) — generate from this:

```text
صيغة て من الفعل بتستخدم في الطلب، وليها تلات درجات من الأدب حسب مين اللي بتكلمه. الشكل الأول 〜てください وده مؤدب، بتستخدمه مع المدير أو الزبون، زي 置いてください ومعناها حطه لو سمحت. والشكل التاني 〜て بس، وده عادي وخفيف مع الزمايل والصحاب، زي 取って ومعناها ناولني. والشكل التالت 〜てくれる؟ وده طلب لطيف على شكل سؤال، زي 閉めてくれる؟ ومعناها ممكن تقفل. وخلي بالك، التلاتة معناهم اعمل كذا، والفرق بينهم في درجة الأدب بس.
```

- tzClipKey: `24gqo98uars` → `audio/egy1/24gqo98uars.mp3`
- Length: 395 chars expanded / 395 clean (was 243 raw)
- Previous key (superseded, clip exists): `keb64uzhym`
- Flags: Japanese script mixed in; multi-line/list; section also has 3 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
صيغة て من الفعل بتستخدم في الطلب:
① 〜てください: مؤدب (من المدير أو للزبون): 置いてください = حطه لو سمحت.
② 〜て: عادي مع الزمايل والصحاب: 取って = ناولني.
③ 〜てくれる？: طلب لطيف على شكل سؤال: 閉めてくれる？ = ممكن تقفل؟

كلهم معناهم «اعمل كذا»، والفرق في درجة الأدب بس.
```

#### ja-L11-T1-S2-content — section "الرد / إزاي ترد على التعليمات"

**Expanded text (generate THIS):**

```text
لو فهمت التعليمات قول はい、わかりました. ولو بتدي حد حاجة قول はい、どうぞ اتفضل. ولو مسمعتش الرقم اسأل すみません وبعدها いくつですか؟ للعدد أو 何時ですか؟ للساعة. وللتأكيد قول الرقم وبعده ですね، زي 30ですね تلاتين، صح.
```

Clean spoken text (ttsClean) — generate from this:

```text
لو فهمت التعليمات قول はい、わかりました. ولو بتدي حد حاجة قول はい、どうぞ اتفضل. ولو مسمعتش الرقم اسأل すみません وبعدها いくつですか؟ للعدد أو 何時ですか؟ للساعة. وللتأكيد قول الرقم وبعده ですね، زي 30ですね تلاتين، صح.
```

- tzClipKey: `1h7hxf3nfts` → `audio/egy1/1h7hxf3nfts.mp3`
- Length: 185 chars expanded / 185 clean (was 98 raw)
- Previous key (superseded, clip exists): `29c7dwze14d`
- Flags: Japanese script mixed in; contains digits; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
فهمت: はい、わかりました。
لما تدّي حاجة: はい、どうぞ。
مسمعتش الرقم: すみません。いくつですか？ / 何時ですか？
تأكيد: 30ですね = 30 صح؟
```

### Lesson 11 · topic 2: الاستلاف

- Sections: 2 · tables: 0 · example rows: 2 · explanation chars (content+note): 252

#### ja-L11-T2-S1-content — section "القاعدة / تطلب تستلف حاجة"

**Expanded text (generate THIS):**

```text
لاستلاف حاجة قول اسمها وبعده 貸してください ومعناها سلفني لو سمحت، أو اسأل الأول ありますか؟ عندك الحاجة دي، أو اطلب إذن بـ 借りてもいいですか؟ ممكن أستلفه. ولو بتشاور قول これ、いいですか؟ ممكن ده. والرد どうぞ أو いいよ أو ありますよ. خلي بالك، اختيار الطريقة بيفرق في الأدب، فطلب الإذن بـ 借りてもいいですか؟ ألطف من الطلب المباشر، خصوصاً لو الحاجة غالية أو صاحبها مش قريب منك أوي.
```

Clean spoken text (ttsClean) — generate from this:

```text
لاستلاف حاجة قول اسمها وبعده 貸してください ومعناها سلفني لو سمحت، أو اسأل الأول ありますか؟ عندك الحاجة دي، أو اطلب إذن بـ 借りてもいいですか؟ ممكن أستلفه. ولو بتشاور قول これ、いいですか؟ ممكن ده. والرد どうぞ أو いいよ أو ありますよ. خلي بالك، اختيار الطريقة بيفرق في الأدب، فطلب الإذن بـ 借りてもいいですか؟ ألطف من الطلب المباشر، خصوصاً لو الحاجة غالية أو صاحبها مش قريب منك أوي.
```

- tzClipKey: `6sva9pysx9` → `audio/egy1/6sva9pysx9.mp3`
- Length: 335 chars expanded / 335 clean (was 145 raw)
- Previous key (superseded, clip exists): `1dnf37vq62q`
- Flags: Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
• 〜、貸してください = سلفني ... لو سمحت.
• 〜、ありますか？ = عندك ...؟
• 借りてもいいですか？ = ممكن أستلفه؟
• これ、いいですか？ = ممكن ده؟ (وانت بتشاور)
الرد: どうぞ / いいよ / ありますよ.
```

#### ja-L11-T2-S2-content — section "خلي بالك / 貸す و 借りる"

**Expanded text (generate THIS):**

```text
خلي بالك، 貸す وبتتنطق kasu معناها يسلّف، يعني يدّي لحد. و借りる وبتتنطق kariru معناها يستلف، يعني ياخد من حد. عشان كده 貸してください معناها سلفني، و借ります معناها هستلف. لو عكستهم المعنى هيتقلب خالص، فافتكر مين اللي بيدّي ومين اللي بياخد قبل ما تتكلم.
```

Clean spoken text (ttsClean) — generate from this:

```text
خلي بالك، 貸す وبتتنطق kasu معناها يسلّف، يعني يدّي لحد. و借りる وبتتنطق kariru معناها يستلف، يعني ياخد من حد. عشان كده 貸してください معناها سلفني، و借ります معناها هستلف. لو عكستهم المعنى هيتقلب خالص، فافتكر مين اللي بيدّي ومين اللي بياخد قبل ما تتكلم.
```

- tzClipKey: `r4a9k62wrz` → `audio/egy1/r4a9k62wrz.mp3`
- Length: 238 chars expanded / 238 clean (was 107 raw)
- Previous key (superseded, clip exists): `m9u9xddrm8`
- Flags: Latin/target-language words mixed in; Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
貸す (kasu) = يسلّف (يدّي لحد).
借りる (kariru) = يستلف (ياخد من حد).
عشان كده: 貸してください = سلفني، و 借ります = هستلف.
```

### Lesson 12 · topic 1: السؤال عن الهواية و どんな

- Sections: 2 · tables: 0 · example rows: 1 · explanation chars (content+note): 192

#### ja-L12-T1-S1-content — section "القاعدة / الهواية"

**Expanded text (generate THIS):**

```text
السؤال 趣味は、何ですか؟ ومعناه هوايتك إيه. الرد اسم الهواية وبعده です، زي 趣味はゲームです هوايتي الألعاب، أو الهواية وبعدها が好きです. وأكتر من هواية اربطهم بـ と، زي 読書と映画です القراية والأفلام.
```

Clean spoken text (ttsClean) — generate from this:

```text
السؤال 趣味は、何ですか؟ ومعناه هوايتك إيه. الرد اسم الهواية وبعده です، زي 趣味はゲームです هوايتي الألعاب، أو الهواية وبعدها が好きです. وأكتر من هواية اربطهم بـ と، زي 読書と映画です القراية والأفلام.
```

- tzClipKey: `2eze0lza8tu` → `audio/egy1/2eze0lza8tu.mp3`
- Length: 172 chars expanded / 172 clean (was 79 raw)
- Previous key (superseded, clip exists): `2ajxulqb4hu`
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
趣味は、何ですか？ = هوايتك إيه؟
الرد: 〜です (趣味はゲームです) أو 〜が好きです.
أكتر من هواية: 読書と映画です.
```

#### ja-L12-T1-S2-content — section "القاعدة / どんな + اسم"

**Expanded text (generate THIS):**

```text
كلمة どんな بتيجي قبل الاسم وبتسأل عن النوع، فالشكل بيبقى どんな وبعده الاسم، والمعنى أنهي نوع من الحاجة دي. مثال، どんなスポーツが好きですか؟ ومعناها بتحب أنهي رياضة، وどんなマンガが好きですか؟ ومعناها بتحب أنهي مانجا. وخلي بالك، لو بتحب الحاجة جداً مش بس بتحبها، قول 大好き بدل 好き، ومعناها بحبها أوي.
```

Clean spoken text (ttsClean) — generate from this:

```text
كلمة どんな بتيجي قبل الاسم وبتسأل عن النوع، فالشكل بيبقى どんな وبعده الاسم، والمعنى أنهي نوع من الحاجة دي. مثال، どんなスポーツが好きですか؟ ومعناها بتحب أنهي رياضة، وどんなマンガが好きですか؟ ومعناها بتحب أنهي مانجا. وخلي بالك، لو بتحب الحاجة جداً مش بس بتحبها، قول 大好き بدل 好き، ومعناها بحبها أوي.
```

- tzClipKey: `7b33yen1y5` → `audio/egy1/7b33yen1y5.mp3`
- Length: 268 chars expanded / 268 clean (was 113 raw)
- Previous key (superseded, clip exists): `2foiyj2rkm`
- Flags: Japanese script mixed in; multi-line/list; section also has 1 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
どんな + الاسم = أنهي نوع من ...؟
どんなスポーツが好きですか？ = بتحب أنهي رياضة؟
どんなマンガが好きですか？ = بتحب أنهي مانجا؟
大好き = بحب جداً.
```

### Lesson 12 · topic 2: كام مرة؟ いつも → ぜんぜん

- Sections: 2 · tables: 1 · example rows: 0 · explanation chars (content+note): 111

#### ja-L12-T2-S1-content — section "القاعدة / من الأكتر للأقل"

**Expanded text (generate THIS):**

```text
كلمات التكرار، من الأكتر للأقل، بتيجي قبل الفعل على طول في الجملة.
```

Clean spoken text (ttsClean) — generate from this:

```text
كلمات التكرار، من الأكتر للأقل، بتيجي قبل الفعل على طول في الجملة.
```

- tzClipKey: `8wdmiup8n8` → `audio/egy1/8wdmiup8n8.mp3`
- Length: 66 chars expanded / 66 clean (was 27 raw)
- Previous key (superseded, clip exists): `1xpaf7crvq`
- Flags: section also has a table (visual, not in clip)

Original page text (reference only — do NOT generate):

```text
الكلمات دي بتيجي قبل الفعل:
```

#### ja-L12-T2-S2-content — section "مهم / あまり و ぜんぜん مع النفي"

**Expanded text (generate THIS):**

```text
كلمة あまり معناها نادراً، وぜんぜん معناها خالص، والاتنين لازم ييجوا مع فعل منفي. مثال، テレビは、あまり見ません نادراً ما بتفرج على التليفزيون، وスポーツは、ぜんぜんしません مش بلعب رياضة خالص.
```

Clean spoken text (ttsClean) — generate from this:

```text
كلمة あまり معناها نادراً، وぜんぜん معناها خالص، والاتنين لازم ييجوا مع فعل منفي. مثال، テレビは、あまり見ません نادراً ما بتفرج على التليفزيون، وスポーツは、ぜんぜんしません مش بلعب رياضة خالص.
```

- tzClipKey: `1tgo9gr9ng1` → `audio/egy1/1tgo9gr9ng1.mp3`
- Length: 162 chars expanded / 162 clean (was 84 raw)
- Previous key (superseded, clip exists): `iauvgac51s`
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
テレビは、あまり見ません = نادراً لما بتفرج على التليفزيون.
スポーツは、ぜんぜんしません = مش بلعب رياضة خالص.
```

### Lesson 13 · topic 1: فيه مناسبة: 〜で〜があります

- Sections: 2 · tables: 0 · example rows: 1 · explanation chars (content+note): 317

#### ja-L13-T1-S1-content — section "القاعدة / إمتى وفين"

**Expanded text (generate THIS):**

```text
لما تتكلم عن مناسبة أو حدث، رتب الجملة كده، الوقت وبعده に، والمكان وبعده で، واسم المناسبة وبعده が وبعده あります. مثال، 日曜日に、さくら公園で、タイフェスティバルがあります ومعناها يوم الحد فيه مهرجان تايلاندي في حديقة ساكورا. وخلي بالك، مع المناسبات بنستخدم で للمكان مش に، لأن المناسبة بتحصل هناك فهي نشاط مش مجرد حاجة موجودة. ولو عايز تسأل المناسبة فين قول どこでありますか؟.
```

Clean spoken text (ttsClean) — generate from this:

```text
لما تتكلم عن مناسبة أو حدث، رتب الجملة كده، الوقت وبعده に، والمكان وبعده で، واسم المناسبة وبعده が وبعده あります. مثال، 日曜日に、さくら公園で、タイフェスティバルがあります ومعناها يوم الحد فيه مهرجان تايلاندي في حديقة ساكورا. وخلي بالك، مع المناسبات بنستخدم で للمكان مش に، لأن المناسبة بتحصل هناك فهي نشاط مش مجرد حاجة موجودة. ولو عايز تسأل المناسبة فين قول どこでありますか؟.
```

- tzClipKey: `1ga4e8w945n` → `audio/egy1/1ga4e8w945n.mp3`
- Length: 339 chars expanded / 339 clean (was 209 raw)
- Previous key (superseded, clip exists): `1vx6y4dn00p`
- Flags: Japanese script mixed in; multi-line/list; section also has 1 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
الوقت + に، المكان + で، المناسبة + があります:
日曜日に、さくら公園で、タイフェスティバルがあります = يوم الحد فيه مهرجان تايلاندي في حديقة ساكورا.

مع المناسبات بنستخدم で للمكان (مش に)، لأن المناسبة «بتحصل» هناك.
السؤال عن المكان: どこでありますか？
```

#### ja-L13-T1-S2-content — section "القاعدة / رايح؟ 〜に行きますか"

**Expanded text (generate THIS):**

```text
المكان أو المناسبة وبعده に行きます معناها رايح هناك. مثال، 忘年会に行きますか؟ رايح حفلة آخر السنة. الرد はい、行きます رايح، أو いえ、行きません مش رايح، أو まだわかりません لسه مش عارف. لاحظ إن に هنا بتوضح الاتجاه، يعني المكان أو المناسبة اللي إنت رايح لها، مش مكانك الحالي.
```

Clean spoken text (ttsClean) — generate from this:

```text
المكان أو المناسبة وبعده に行きます معناها رايح هناك. مثال، 忘年会に行きますか؟ رايح حفلة آخر السنة. الرد はい、行きます رايح، أو いえ、行きません مش رايح، أو まだわかりません لسه مش عارف. لاحظ إن に هنا بتوضح الاتجاه، يعني المكان أو المناسبة اللي إنت رايح لها، مش مكانك الحالي.
```

- tzClipKey: `2fhf083l482` → `audio/egy1/2fhf083l482.mp3`
- Length: 240 chars expanded / 240 clean (was 108 raw)
- Previous key (superseded, clip exists): `1rr3t2e8358`
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
المكان أو المناسبة + に行きます = رايح ...
忘年会に行きますか？ = رايح حفلة آخر السنة؟
الرد: はい、行きます / いえ、行きません / まだわかりません.
```

### Lesson 13 · topic 2: العزومة: 〜ませんか？ و 〜ましょう

- Sections: 2 · tables: 0 · example rows: 2 · explanation chars (content+note): 335

#### ja-L13-T2-S1-content — section "القاعدة / تعزم وتتفق"

**Expanded text (generate THIS):**

```text
عشان تعزم حد بأدب، استخدم شكل 〜ませんか؟ ومعناه ما تيجي نعمل كذا، وخلي بالك شكله شبه النفي بس معناه دعوة لطيفة، زي いっしょに行きませんか؟ ومعناها ما تيجي معانا. ولو اتفقتوا وعايز تقول يلا نعمل كده قول 〜ましょう، زي じゃあ、行きましょう ومعناها طيب يلا نروح. ولو عايز توضح هدف الروحة، شيل ます من الفعل وحط بعده に行きます، ففعل 飲みます بيبقى 飲みに行きます ومعناها نروح نشرب، وفعل 見ます بيبقى 見に行きます ومعناها نروح نتفرج.
```

Clean spoken text (ttsClean) — generate from this:

```text
عشان تعزم حد بأدب، استخدم شكل 〜ませんか؟ ومعناه ما تيجي نعمل كذا، وخلي بالك شكله شبه النفي بس معناه دعوة لطيفة، زي いっしょに行きませんか؟ ومعناها ما تيجي معانا. ولو اتفقتوا وعايز تقول يلا نعمل كده قول 〜ましょう، زي じゃあ、行きましょう ومعناها طيب يلا نروح. ولو عايز توضح هدف الروحة، شيل ます من الفعل وحط بعده に行きます، ففعل 飲みます بيبقى 飲みに行きます ومعناها نروح نشرب، وفعل 見ます بيبقى 見に行きます ومعناها نروح نتفرج.
```

- tzClipKey: `2fn13ro4ukq` → `audio/egy1/2fn13ro4ukq.mp3`
- Length: 372 chars expanded / 372 clean (was 229 raw)
- Previous key (superseded, clip exists): `1p8mcpx51c3`
- Flags: Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
〜ませんか？ = ما تيجي ...؟ (عزومة مؤدبة، شكلها نفي بس معناها دعوة):
いっしょに行きませんか？ = ما تيجي معانا؟
〜ましょう = يلا نعمل ...: じゃあ、行きましょう.

عشان تقول هدف الروحة: الفعل من غير ます + に行きます:
飲みます ← 飲みに行きます (نروح نشرب)، 見ます ← 見に行きます (نروح نتفرج).
```

#### ja-L13-T2-S2-content — section "الرد / توافق أو ترفض بأدب"

**Expanded text (generate THIS):**

```text
لو موافق على عزومة قول いいですね فكرة حلوة، أو だいじょうぶです تمام. ولو هترفض قول 〜はちょっと وبعدها すみません، أو 今日はだめです النهارده مش مناسب. واللي عزمك هيقول そうですか وبعدها じゃあ、また今度، يعني خلاص مرة تانية.
```

Clean spoken text (ttsClean) — generate from this:

```text
لو موافق على عزومة قول いいですね فكرة حلوة، أو だいじょうぶです تمام. ولو هترفض قول 〜はちょっと وبعدها すみません، أو 今日はだめです النهارده مش مناسب. واللي عزمك هيقول そうですか وبعدها じゃあ、また今度، يعني خلاص مرة تانية.
```

- tzClipKey: `14zm4alwzd2` → `audio/egy1/14zm4alwzd2.mp3`
- Length: 183 chars expanded / 183 clean (was 106 raw)
- Previous key (superseded, clip exists): `1zh184zu8tb`
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
توافق: いいですね。 / だいじょうぶです。
ترفض: 〜はちょっと……。すみません。 / 今日はだめです。
اللي عزم يقول: そうですか。じゃあ、また今度 = خلاص مرة تانية.
```

### Lesson 14 · topic 1: من ... لـ ... بإيه؟

- Sections: 2 · tables: 0 · example rows: 2 · explanation chars (content+note): 259

#### ja-L14-T1-S1-content — section "القاعدة / وسيلة المواصلات بـ で"

**Expanded text (generate THIS):**

```text
عشان تقول وسيلة المواصلات اللي بتستخدمها، حط الوسيلة وبعدها で وبعدها الفعل، والمعنى بعمل الحاجة دي بالوسيلة دي. مثال، バイクで来ます ومعناها باجي بالموتوسيكل. بس خلي بالك من استثناء، كلمة ماشي على رجليا بتتقال 歩いて ومن غير で خالص. والسؤال عن الوسيلة بيبقى どうやって来ますか؟ ومعناه بتيجي إزاي، أو 何で来ますか؟ ومعناه بتيجي بإيه. وكمان تقدر توصف المشوار وتقول من مكان لمكان باستخدام から وまで، زي 家から会社まで ومعناها من البيت للشركة.
```

Clean spoken text (ttsClean) — generate from this:

```text
عشان تقول وسيلة المواصلات اللي بتستخدمها، حط الوسيلة وبعدها で وبعدها الفعل، والمعنى بعمل الحاجة دي بالوسيلة دي. مثال، バイクで来ます ومعناها باجي بالموتوسيكل. بس خلي بالك من استثناء، كلمة ماشي على رجليا بتتقال 歩いて ومن غير で خالص. والسؤال عن الوسيلة بيبقى どうやって来ますか؟ ومعناه بتيجي إزاي، أو 何で来ますか؟ ومعناه بتيجي بإيه. وكمان تقدر توصف المشوار وتقول من مكان لمكان باستخدام から وまで، زي 家から会社まで ومعناها من البيت للشركة.
```

- tzClipKey: `11818le3afp` → `audio/egy1/11818le3afp.mp3`
- Length: 404 chars expanded / 404 clean (was 188 raw)
- Previous key (superseded, clip exists): `1j73ruzl2in`
- Flags: Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
الوسيلة + で + الفعل = بـ ...:
バイクで来ます = باجي بالموتوسيكل.
بس «ماشي» = 歩いて (من غير で).
السؤال: どうやって来ますか？ / 何で来ますか？ = بتيجي إزاي؟ / بإيه؟

〜から〜まで = من ... لـ ...: 家から会社まで = من البيت للشركة.
```

#### ja-L14-T1-S2-content — section "القاعدة / بياخد قد إيه؟"

**Expanded text (generate THIS):**

```text
السؤال どのぐらい、かかりますか؟ ومعناه بياخد قد إيه. الرد زي 20分ぐらいです حوالي عشرين دقيقة، أو 1時間半かかります بياخد ساعة ونص. وكلمة ぐらい معناها حوالي.
```

Clean spoken text (ttsClean) — generate from this:

```text
السؤال どのぐらい、かかりますか؟ ومعناه بياخد قد إيه. الرد زي 20分ぐらいです حوالي عشرين دقيقة، أو 1時間半かかります بياخد ساعة ونص. وكلمة ぐらい معناها حوالي.
```

- tzClipKey: `1wr4tmx46er` → `audio/egy1/1wr4tmx46er.mp3`
- Length: 130 chars expanded / 130 clean (was 71 raw)
- Previous key (superseded, clip exists): `hsffnrnldr`
- Flags: Japanese script mixed in; contains digits; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
どのぐらい、かかりますか？ = بياخد قد إيه؟
الرد: 20分ぐらいです / 1時間半かかります.
〜ぐらい = حوالي.
```

### Lesson 14 · topic 2: أركب · أنزل · أغيّر

- Sections: 2 · tables: 0 · example rows: 3 · explanation chars (content+note): 256

#### ja-L14-T2-S1-content — section "القاعدة / الأدوات مع كل فعل"

**Expanded text (generate THIS):**

```text
كل فعل مواصلات ليه أداته. الوسيلة وبعدها に乗ります يعني أركبها، والوسيلة وبعدها を降ります يعني أنزل منها. والمكان وبعده で乗り換えます يعني أغيّر فيه، والمكان وبعده で降ります يعني أنزل فيه. احفظ كل فعل مع أداته كوحدة واحدة، لأن الأداة لوحدها من غير الفعل ممكن تلخبطك.
```

Clean spoken text (ttsClean) — generate from this:

```text
كل فعل مواصلات ليه أداته. الوسيلة وبعدها に乗ります يعني أركبها، والوسيلة وبعدها を降ります يعني أنزل منها. والمكان وبعده で乗り換えます يعني أغيّر فيه، والمكان وبعده で降ります يعني أنزل فيه. احفظ كل فعل مع أداته كوحدة واحدة، لأن الأداة لوحدها من غير الفعل ممكن تلخبطك.
```

- tzClipKey: `1pjhbql8g6r` → `audio/egy1/1pjhbql8g6r.mp3`
- Length: 248 chars expanded / 248 clean (was 117 raw)
- Previous key (superseded, clip exists): `1rl2msgtt7i`
- Flags: Japanese script mixed in; multi-line/list; section also has 3 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
الوسيلة + に乗ります = أركب ...
الوسيلة + を降ります = أنزل من ...
المكان + で乗り換えます = أغيّر في ...
المكان + で降ります = أنزل في ...
```

#### ja-L14-T2-S2-content — section "سؤال / القطر ده رايح ...؟"

**Expanded text (generate THIS):**

```text
لو عايز تسأل القطر أو الوسيلة دي رايحة مكان معين ولا لأ، قول この وبعدها الوسيلة وبعدها は وبعدها المكان وبعده に行きますか؟. مثال، この電車は、大阪駅に行きますか؟ ومعناها القطر ده رايح محطة أوساكا. ولو إنت راكب القطر وعايز تعرف إنت فين، قول ここは、どこですか؟ ومعناها إحنا فين دلوقتي، أو اسأل عن المحطة الجاية وقول 次は、どこですか؟ ومعناها الجاية إيه.
```

Clean spoken text (ttsClean) — generate from this:

```text
لو عايز تسأل القطر أو الوسيلة دي رايحة مكان معين ولا لأ، قول この وبعدها الوسيلة وبعدها は وبعدها المكان وبعده に行きますか؟. مثال، この電車は、大阪駅に行きますか؟ ومعناها القطر ده رايح محطة أوساكا. ولو إنت راكب القطر وعايز تعرف إنت فين، قول ここは、どこですか؟ ومعناها إحنا فين دلوقتي، أو اسأل عن المحطة الجاية وقول 次は、どこですか؟ ومعناها الجاية إيه.
```

- tzClipKey: `226figcvx36` → `audio/egy1/226figcvx36.mp3`
- Length: 313 chars expanded / 313 clean (was 139 raw)
- Previous key (superseded, clip exists): `185e3woznw6`
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
この + الوسيلة + は、المكان + に行きますか？
この電車は、大阪駅に行きますか？ = القطر ده رايح محطة أوساكا؟
وفي القطر: ここは、どこですか？ (إحنا فين؟) / 次は、どこですか？ (الجاية إيه؟)
```

### Lesson 15 · topic 1: السؤال عن مكان: この近くに〜はありますか？

- Sections: 2 · tables: 0 · example rows: 1 · explanation chars (content+note): 259

#### ja-L15-T1-S1-content — section "القاعدة / تسأل عن خدمة"

**Expanded text (generate THIS):**

```text
عشان تسأل عن مكان خدمة أو محل، تقدر تقول اسم الحاجة وبعده は、どこですか؟ أو どこにありますか؟، والاتنين معناهم الحاجة دي فين. ولو عايز تسأل فيه حاجة قريبة من هنا ولا لأ قول この近くに وبعدها اسم الحاجة وبعده はありますか؟. والرد ممكن ييجي بكلمات اتجاه، زي あちら وهي الشكل المؤدب ومعناها هناك، وあっち وهي الشكل العادي بنفس المعنى، وこの先 ومعناها قدام على طول، وこの奥 ومعناها جوه على الآخر.
```

Clean spoken text (ttsClean) — generate from this:

```text
عشان تسأل عن مكان خدمة أو محل، تقدر تقول اسم الحاجة وبعده は、どこですか؟ أو どこにありますか؟، والاتنين معناهم الحاجة دي فين. ولو عايز تسأل فيه حاجة قريبة من هنا ولا لأ قول この近くに وبعدها اسم الحاجة وبعده はありますか؟. والرد ممكن ييجي بكلمات اتجاه، زي あちら وهي الشكل المؤدب ومعناها هناك، وあっち وهي الشكل العادي بنفس المعنى، وこの先 ومعناها قدام على طول، وこの奥 ومعناها جوه على الآخر.
```

- tzClipKey: `1txu9w5dkns` → `audio/egy1/1txu9w5dkns.mp3`
- Length: 355 chars expanded / 355 clean (was 147 raw)
- Previous key (superseded, clip exists): `muuuhtv2c1`
- Flags: Japanese script mixed in; multi-line/list; section also has 1 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
〜は、どこですか？ / どこにありますか？ = ... فين؟
この近くに、〜はありますか？ = فيه ... قريب من هنا؟

الرد بكلمات الاتجاه: あちら (مؤدب) / あっち (عادي) = هناك، この先 = قدام، この奥 = جوه.
```

#### ja-L15-T1-S2-content — section "القاعدة / أنا فين: 〜の前/中/横にいます"

**Expanded text (generate THIS):**

```text
المكان وبعده の وبعده كلمة الاتجاه وبعده にいます، يعني أنا هناك بالنسبة للمكان. 前 قدام، و後ろ ورا، و中 جوه، و横 جنب، و下 تحت. مثال، 改札の前にいます أنا قدام بوابة التذاكر، ومفيدة في التليفون لما تقابل حد.
```

Clean spoken text (ttsClean) — generate from this:

```text
المكان وبعده の وبعده كلمة الاتجاه وبعده にいます، يعني أنا هناك بالنسبة للمكان. 前 قدام، و後ろ ورا، و中 جوه، و横 جنب، و下 تحت. مثال، 改札の前にいます أنا قدام بوابة التذاكر، ومفيدة في التليفون لما تقابل حد.
```

- tzClipKey: `222agraz6mh` → `audio/egy1/222agraz6mh.mp3`
- Length: 188 chars expanded / 188 clean (was 112 raw)
- Previous key (superseded, clip exists): `1a7u08fugfq`
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
المكان + の + 前/後ろ/中/横/下 + にいます = أنا ...
改札の前にいます = أنا قدام بوابة التذاكر.
مفيدة جداً في التليفون لما تقابل حد.
```

### Lesson 15 · topic 2: الصفة قبل الاسم

- Sections: 2 · tables: 1 · example rows: 0 · explanation chars (content+note): 319

#### ja-L15-T2-S1-content — section "القاعدة / صفات い و な قبل الاسم"

**Expanded text (generate THIS):**

```text
الصفات قبل الاسم بتتصرف حسب نوعها، فخلي بالك. صفة い بتتحط زي ما هي قبل الاسم على طول، زي 広い公園 ومعناها حديقة واسعة، و高いビル ومعناها عمارة عالية. أما صفة な فلازم تزود な بينها وبين الاسم، زي にぎやかな通り ومعناها شارع فيه حركة، وきれいな水 ومعناها مية نضيفة، و有名な川 ومعناها نهر مشهور. وفيه استثناء مشهور، كلمة 大きい ممكن تبقى 大きな قبل الاسم زي 大きな建物، وكمان الشكل العادي 大きい建物 صح.
```

Clean spoken text (ttsClean) — generate from this:

```text
الصفات قبل الاسم بتتصرف حسب نوعها، فخلي بالك. صفة い بتتحط زي ما هي قبل الاسم على طول، زي 広い公園 ومعناها حديقة واسعة، و高いビル ومعناها عمارة عالية. أما صفة な فلازم تزود な بينها وبين الاسم، زي にぎやかな通り ومعناها شارع فيه حركة، وきれいな水 ومعناها مية نضيفة، و有名な川 ومعناها نهر مشهور. وفيه استثناء مشهور، كلمة 大きい ممكن تبقى 大きな قبل الاسم زي 大きな建物، وكمان الشكل العادي 大きい建物 صح.
```

- tzClipKey: `fxy8rrpa1z` → `audio/egy1/fxy8rrpa1z.mp3`
- Length: 359 chars expanded / 359 clean (was 198 raw)
- Previous key (superseded, clip exists): `1frbwv00v37`
- Flags: Japanese script mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
• صفة い: زي ما هي قبل الاسم: 広い公園 = حديقة واسعة، 高いビル = عمارة عالية.
• صفة な: بنزود な قبل الاسم: にぎやかな通り = شارع فيه حركة، きれいな水 = مية نضيفة، 有名な川 = نهر مشهور.
• استثناء: 大きい ← 大きな建物 (كمان 大きい建物 صح).
```

#### ja-L15-T2-S2-content — section "تعليق / تقول رأيك"

**Expanded text (generate THIS):**

```text
عشان تقول رأيك وتشارك اللي قدامك إحساسك، حط ね في آخر الجملة، وساعتها المعنى بيبقى صح أو أوي، على حسب الموقف. مثال، 広い公園ですね ومعناها حديقة واسعة أوي، وانت بتقولها وانت معجب أو موافق اللي معاك. وصاحبك ممكن يسألك ويقول いいお寺でしょう？ ومعناها معبد حلو، مش كده، وهو بيستنى منك توافق على رأيه.
```

Clean spoken text (ttsClean) — generate from this:

```text
عشان تقول رأيك وتشارك اللي قدامك إحساسك، حط ね في آخر الجملة، وساعتها المعنى بيبقى صح أو أوي، على حسب الموقف. مثال، 広い公園ですね ومعناها حديقة واسعة أوي، وانت بتقولها وانت معجب أو موافق اللي معاك. وصاحبك ممكن يسألك ويقول いいお寺でしょう？ ومعناها معبد حلو، مش كده، وهو بيستنى منك توافق على رأيه.
```

- tzClipKey: `1d9r8nwfiwh` → `audio/egy1/1d9r8nwfiwh.mp3`
- Length: 281 chars expanded / 281 clean (was 121 raw)
- Previous key (superseded, clip exists): `20glmyy5ck5`
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
〜ですね = ... صح؟ / ... أوي! (لما توافق أو تعجب):
広い公園ですね = حديقة واسعة أوي!
وصاحبك ممكن يسأل: いいお寺でしょう？ = معبد حلو، مش كده؟
```

### Lesson 16 · topic 1: 〜がほしいんですが、どこで買えますか？

- Sections: 2 · tables: 0 · example rows: 2 · explanation chars (content+note): 245

#### ja-L16-T1-S1-content — section "القاعدة / طلب مؤدب"

**Expanded text (generate THIS):**

```text
في المحل قول اسم الحاجة وبعده がほしいんですが، ومعناه كنت عايز الحاجة دي، والجملة المفتوحة دي جزء من الأدب. واسأل どこで買えますか؟ أشتريه منين. الرد المحل وبعده で買えますよ تقدر تشتريه منه، أو المحل وبعده にありますよ موجود فيه. واسأل كمان 〜は、どこですか؟ أو 〜は、何階ですか؟ في أنهي دور. ولاحظ إن よ في آخر الرد بتدي إحساس إن الموظف بيبلغك معلومة مفيدة ليك.
```

Clean spoken text (ttsClean) — generate from this:

```text
في المحل قول اسم الحاجة وبعده がほしいんですが، ومعناه كنت عايز الحاجة دي، والجملة المفتوحة دي جزء من الأدب. واسأل どこで買えますか؟ أشتريه منين. الرد المحل وبعده で買えますよ تقدر تشتريه منه، أو المحل وبعده にありますよ موجود فيه. واسأل كمان 〜は、どこですか؟ أو 〜は、何階ですか؟ في أنهي دور. ولاحظ إن よ في آخر الرد بتدي إحساس إن الموظف بيبلغك معلومة مفيدة ليك.
```

- tzClipKey: `2d8fsoyza2i` → `audio/egy1/2d8fsoyza2i.mp3`
- Length: 319 chars expanded / 319 clean (was 159 raw)
- Previous key (superseded, clip exists): `1swzi5o9am1`
- Flags: Latin/target-language words mixed in; Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
N + がほしいんですが = كنت عايز ... (والجملة بتفضل مفتوحة بأدب).
どこで買えますか？ = أقدر أشتريه منين؟
الرد: المحل + で買えますよ / المحل + にありますよ.

في المحل: 〜は、どこですか？ أو 〜は、何階ですか？
```

#### ja-L16-T1-S2-content — section "الموظفين / كلام المحلات المؤدب جداً"

**Expanded text (generate THIS):**

```text
كلام موظفين المحلات مؤدب جداً، مش لازم تقوله بس لازم تفهمه. 〜でございます زي 〜です بأدب زيادة، وこちらになります معناها هنا، وご案内いたします معناها اتفضل معايا.
```

Clean spoken text (ttsClean) — generate from this:

```text
كلام موظفين المحلات مؤدب جداً، مش لازم تقوله بس لازم تفهمه. 〜でございます زي 〜です بأدب زيادة، وこちらになります معناها هنا، وご案内いたします معناها اتفضل معايا.
```

- tzClipKey: `1vlb6uzzght` → `audio/egy1/1vlb6uzzght.mp3`
- Length: 138 chars expanded / 138 clean (was 86 raw)
- Previous key (superseded, clip exists): `1eq3sergsed`
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
〜でございます = 〜です، こちらになります = هنا، ご案内いたします = اتفضل معايا.
مش لازم تقولهم، بس لازم تفهمهم.
```

### Lesson 16 · topic 2: تعليق على حاجة: この + N

- Sections: 1 · tables: 0 · example rows: 2 · explanation chars (content+note): 146

#### ja-L16-T2-S1-content — section "القاعدة / この / その / あの"

**Expanded text (generate THIS):**

```text
この قبل الاسم يعني الحاجة دي جنبي، وその يعني جنبك، وあの يعني بعيدة عننا. مثال، この帽子 الكاب ده. وتعليق سريع، このバッグ、かわいい！ الشنطة دي حلوة، وبأدب أكتر かわいいですね. الفرق بين التلاتة هو المسافة بس، فلو الحاجة في إيدك أو جنبك قول この، ولو جنب اللي بتكلمه قول その، ولو بعيدة عنكم انتوا الاتنين قول あの. وبنفس الفكرة دي هتفهم كلمات تانية كتير بعد كده.
```

Clean spoken text (ttsClean) — generate from this:

```text
この قبل الاسم يعني الحاجة دي جنبي، وその يعني جنبك، وあの يعني بعيدة عننا. مثال، この帽子 الكاب ده. وتعليق سريع، このバッグ、かわいい！ الشنطة دي حلوة، وبأدب أكتر かわいいですね. الفرق بين التلاتة هو المسافة بس، فلو الحاجة في إيدك أو جنبك قول この، ولو جنب اللي بتكلمه قول その، ولو بعيدة عنكم انتوا الاتنين قول あの. وبنفس الفكرة دي هتفهم كلمات تانية كتير بعد كده.
```

- tzClipKey: `17oqy06xqlq` → `audio/egy1/17oqy06xqlq.mp3`
- Length: 332 chars expanded / 332 clean (was 146 raw)
- Previous key (superseded, clip exists): `2feilefigel`
- Flags: Latin/target-language words mixed in; Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
この + الاسم = ... ده (جنبي)، その = ... ده (جنبك)، あの = ... ده (بعيد).
この帽子 = الكاب ده.
تعليق سريع: この + N、صفة！ = このバッグ、かわいい！
أو أكتر أدباً: かわいいですね.
```

### Lesson 17 · topic 1: これ · それ · あれ و この · その · あの

- Sections: 2 · tables: 1 · example rows: 0 · explanation chars (content+note): 287

#### ja-L17-T1-S1-content — section "القاعدة / لوحدها أو قبل اسم"

**Expanded text (generate THIS):**

```text
خلي بالك من فرق صغير. كلمات これ وそれ وあれ معناها ده وبتتقال لوحدها، زي これ、いくらですか؟ ده بكام. أما この وその وあの فلازم بعدهم اسم، زي このお菓子 الحلويات دي، وそのカレンダー النتيجة دي، وあのTシャツ التيشيرت اللي هناك. وこ جنبي، وそ جنبك، وあ بعيد عننا الاتنين.
```

Clean spoken text (ttsClean) — generate from this:

```text
خلي بالك من فرق صغير. كلمات これ وそれ وあれ معناها ده وبتتقال لوحدها، زي これ、いくらですか؟ ده بكام. أما この وその وあの فلازم بعدهم اسم، زي このお菓子 الحلويات دي، وそのカレンダー النتيجة دي، وあのTシャツ التيشيرت اللي هناك. وこ جنبي، وそ جنبك، وあ بعيد عننا الاتنين.
```

- tzClipKey: `4iallm6g3d` → `audio/egy1/4iallm6g3d.mp3`
- Length: 230 chars expanded / 230 clean (was 126 raw)
- Previous key (superseded, clip exists): `1ukyxviif4f`
- Flags: Latin/target-language words mixed in; Japanese script mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
これ/それ/あれ = ده (لوحدها): これ、いくらですか？
この/その/あの + اسم = ... ده: このお菓子、そのカレンダー، あのTシャツ.

こ = جنبي، そ = جنبك، あ = بعيد عننا الاتنين.
```

#### ja-L17-T1-S2-content — section "الأرقام / الأسعار"

**Expanded text (generate THIS):**

```text
أرقام الأسعار الكبيرة ليها كلمات خاصة لازم تعرفها. كلمة ひゃく معناها مية، وكلمة せん معناها ألف، وكلمة まん معناها عشرة آلاف، وخلي بالك اليابانيين بيعدوا بالعشرة آلاف مش بالألف زي ما إحنا متعودين. وانتبه لتغيرات في النطق، فتلتمية بتتقال さんびゃく، وستمية ろっぴゃく، وتمنمية はっぴゃく، وتلات آلاف さんぜん، وتمن آلاف はっせん. ومثال كامل، الرقم 34,500 بيتقال さんまん よんせん ごひゃく.
```

Clean spoken text (ttsClean) — generate from this:

```text
أرقام الأسعار الكبيرة ليها كلمات خاصة لازم تعرفها. كلمة ひゃく معناها مية، وكلمة せん معناها ألف، وكلمة まん معناها عشرة آلاف، وخلي بالك اليابانيين بيعدوا بالعشرة آلاف مش بالألف زي ما إحنا متعودين. وانتبه لتغيرات في النطق، فتلتمية بتتقال さんびゃく، وستمية ろっぴゃく، وتمنمية はっぴゃく، وتلات آلاف さんぜん، وتمن آلاف はっせん. ومثال كامل، الرقم 34,500 بيتقال さんまん よんせん ごひゃく.
```

- tzClipKey: `17wqfqtw1xl` → `audio/egy1/17wqfqtw1xl.mp3`
- Length: 347 chars expanded / 347 clean (was 161 raw)
- Previous key (superseded, clip exists): `1lyoivlpxfy`
- Flags: Japanese script mixed in; contains digits; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
ひゃく = 100، せん = 1000، まん = 10,000 (اليابانيين بيعدّوا بالعشرة آلاف).
انتبه للنطق: 300 さんびゃく، 600 ろっぴゃく، 800 はっぴゃく، 3000 さんぜん، 8000 はっせん.
34,500 = さんまん よんせん ごひゃく.
```

### Lesson 17 · topic 2: الكمية: 〜つ · 〜個 · 〜ずつ

- Sections: 2 · tables: 0 · example rows: 1 · explanation chars (content+note): 315

#### ja-L17-T2-S1-content — section "القاعدة / تطلب كمية"

**Expanded text (generate THIS):**

```text
عشان تطلب كمية معينة، قول الحاجة الأول وبعدين العدد وبعده ください، زي たい焼き8つ、ください ومعناها تمانية تاياكي لو سمحت. وللحاجات الصغيرة ممكن تستخدم العداد 〜個 وبيتنطق ko، زي シュウマイ10個 ومعناها عشر حبات شوماي. وكلمة 〜ずつ معناها من كل واحد، فلو قلت 2個ずつ يبقى معناها اتنين من كل نوع. ولو بتشتري بالوزن قول الرقم وبعده グラム، زي 200g وبتتقال にひゃくグラム.
```

Clean spoken text (ttsClean) — generate from this:

```text
عشان تطلب كمية معينة، قول الحاجة الأول وبعدين العدد وبعده ください، زي たい焼き8つ、ください ومعناها تمانية تاياكي لو سمحت. وللحاجات الصغيرة ممكن تستخدم العداد 〜個 وبيتنطق ko، زي シュウマイ10個 ومعناها عشر حبات شوماي. وكلمة 〜ずつ معناها من كل واحد، فلو قلت 2個ずつ يبقى معناها اتنين من كل نوع. ولو بتشتري بالوزن قول الرقم وبعده グラム، زي 200g وبتتقال にひゃくグラム.
```

- tzClipKey: `15gluqehgin` → `audio/egy1/15gluqehgin.mp3`
- Length: 331 chars expanded / 331 clean (was 141 raw)
- Previous key (superseded, clip exists): `22gi4lmu78r`
- Flags: Latin/target-language words mixed in; Japanese script mixed in; contains digits; multi-line/list; section also has 1 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
الحاجة + العدد + ください:
たい焼き8つ、ください.
للحاجات الصغيرة ممكن 〜個 (ko): シュウマイ10個.
〜ずつ = من كل واحد: 2個ずつ = اتنين من كل نوع.
بالوزن: 200g (にひゃくグラム).
```

#### ja-L17-T2-S2-content — section "الكاشير / أسئلة الكونبيني"

**Expanded text (generate THIS):**

```text
في الكونبيني، وهو المحل الصغير اللي شغال طول اليوم، الكاشير هيسألك أسئلة ثابتة. ممكن يسألك こちら、温めますか؟ ومعناها أسخن لك ده، وترد はい、お願いします لو أيوه أو いえ、けっこうです لو لأ. وممكن يسألك スプーンは、いくつ、おつけしますか؟ ومعناها أحط لك كام معلقة. ويسألك 袋は、どうしますか؟ ومعناها عايز كيس، وترد だいじょうぶです لو مش محتاج. وفي الآخر هيقول الحساب 〜円になります، وترد باسم وسيلة الدفع وبعده でお願いします لو هتدفع بيها.
```

Clean spoken text (ttsClean) — generate from this:

```text
في الكونبيني، وهو المحل الصغير اللي شغال طول اليوم، الكاشير هيسألك أسئلة ثابتة. ممكن يسألك こちら、温めますか؟ ومعناها أسخن لك ده، وترد はい、お願いします لو أيوه أو いえ、けっこうです لو لأ. وممكن يسألك スプーンは、いくつ、おつけしますか؟ ومعناها أحط لك كام معلقة. ويسألك 袋は、どうしますか؟ ومعناها عايز كيس، وترد だいじょうぶです لو مش محتاج. وفي الآخر هيقول الحساب 〜円になります، وترد باسم وسيلة الدفع وبعده でお願いします لو هتدفع بيها.
```

- tzClipKey: `75aadldp0m` → `audio/egy1/75aadldp0m.mp3`
- Length: 367 chars expanded / 367 clean (was 174 raw)
- Previous key (superseded, clip exists): `h437536qjh`
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
こちら、温めますか？ = أسخنه؟ ← はい、お願いします / いえ、けっこうです.
スプーンは、いくつ、おつけしますか？ = أحطلك كام معلقة؟
袋は、どうしますか？ = كيس؟ ← だいじょうぶです (مش محتاج).
お会計、〜円になります = الحساب ... ← 〜でお願いします (هدفع بـ ...).
```

### Lesson 18 · topic 1: الماضي: 〜ました و 〜ませんでした

- Sections: 2 · tables: 1 · example rows: 0 · explanation chars (content+note): 235

#### ja-L18-T1-S1-content — section "القاعدة / غيّر ます"

**Expanded text (generate THIS):**

```text
عشان تحول الفعل المؤدب للماضي، غيّر آخره بس. الماضي المثبت بيبقى بتغيير ます إلى ました، ففعل 行きます بيبقى 行きました ومعناه رحت. والماضي المنفي بيبقى بتغيير ます إلى ませんでした، ففعل 行きません بيبقى 行きませんでした ومعناه مرحتش. والسؤال عن اللي عملته بيبقى 何をしましたか؟ ومعناه عملت إيه. لاحظ إن التغيير كله في آخر الفعل، وأول الفعل بيفضل زي ما هو.
```

Clean spoken text (ttsClean) — generate from this:

```text
عشان تحول الفعل المؤدب للماضي، غيّر آخره بس. الماضي المثبت بيبقى بتغيير ます إلى ました، ففعل 行きます بيبقى 行きました ومعناه رحت. والماضي المنفي بيبقى بتغيير ます إلى ませんでした، ففعل 行きません بيبقى 行きませんでした ومعناه مرحتش. والسؤال عن اللي عملته بيبقى 何をしましたか؟ ومعناه عملت إيه. لاحظ إن التغيير كله في آخر الفعل، وأول الفعل بيفضل زي ما هو.
```

- tzClipKey: `6v2ciblsr9` → `audio/egy1/6v2ciblsr9.mp3`
- Length: 315 chars expanded / 315 clean (was 127 raw)
- Previous key (superseded, clip exists): `1b80b7smsfy`
- Flags: Japanese script mixed in; multi-line/list; section also has a table (visual, not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
الماضي المثبت: ます ← ました: 行きます ← 行きました (رحت).
الماضي المنفي: ます ← ませんでした: 行きません ← 行きませんでした (مرحتش).
السؤال: 何をしましたか？ = عملت إيه؟
```

#### ja-L18-T1-S2-content — section "الرأي / どうでしたか？"

**Expanded text (generate THIS):**

```text
السؤال どうでしたか؟ ومعناه كان عامل إزاي. صفات い بنشيل い ونحط かったです، فـ 楽しい بتبقى 楽しかったです كان ممتع، وいい بتبقى よかったです. وصفات な والأسماء بنغير です إلى でした، زي いまいちでした كان نص نص. لاحظ إن الماضي هنا بيوصف انطباعك عن حاجة خلصت، زي رحلة أو فيلم شفته.
```

Clean spoken text (ttsClean) — generate from this:

```text
السؤال どうでしたか؟ ومعناه كان عامل إزاي. صفات い بنشيل い ونحط かったです، فـ 楽しい بتبقى 楽しかったです كان ممتع، وいい بتبقى よかったです. وصفات な والأسماء بنغير です إلى でした، زي いまいちでした كان نص نص. لاحظ إن الماضي هنا بيوصف انطباعك عن حاجة خلصت، زي رحلة أو فيلم شفته.
```

- tzClipKey: `7505jvc20l` → `audio/egy1/7505jvc20l.mp3`
- Length: 238 chars expanded / 238 clean (was 108 raw)
- Previous key (superseded, clip exists): `yj24mze9gc`
- Flags: Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
كان عامل إزاي؟ = どうでしたか？
صفات い: い ← かったです: 楽しい ← 楽しかったです. (いい ← よかったです)
صفات な والأسماء: です ← でした: いまいちでした.
```

### Lesson 19 · topic 1: نفسي أعمل: 〜たいです

- Sections: 2 · tables: 0 · example rows: 2 · explanation chars (content+note): 280

#### ja-L19-T1-S1-content — section "القاعدة / إزاي تعملها"

**Expanded text (generate THIS):**

```text
عشان تقول نفسك تعمل حاجة، شيل ます من آخر الفعل وحط مكانها たいです. مثال، فعل 見ます بيبقى 見たいです ومعناه نفسي أشوف، وفعل 行きます بيبقى 行きたいです ومعناه نفسي أروح، وفعل 入ります بيبقى 入りたいです ومعناه نفسي أدخل أو أنزل في مكان. وخلي بالك، المفعول مع الشكل ده ممكن ييجي بـ を أو بـ が، فتقدر تقول 雪が見たいです أو 雪を見たいです والاتنين صح ومعناهم نفسي أشوف التلج. والسؤال بيبقى 何がしたいですか؟ ومعناه نفسك تعمل إيه.
```

Clean spoken text (ttsClean) — generate from this:

```text
عشان تقول نفسك تعمل حاجة، شيل ます من آخر الفعل وحط مكانها たいです. مثال، فعل 見ます بيبقى 見たいです ومعناه نفسي أشوف، وفعل 行きます بيبقى 行きたいです ومعناه نفسي أروح، وفعل 入ります بيبقى 入りたいです ومعناه نفسي أدخل أو أنزل في مكان. وخلي بالك، المفعول مع الشكل ده ممكن ييجي بـ を أو بـ が، فتقدر تقول 雪が見たいです أو 雪を見たいです والاتنين صح ومعناهم نفسي أشوف التلج. والسؤال بيبقى 何がしたいですか؟ ومعناه نفسك تعمل إيه.
```

- tzClipKey: `1z0lemnjsgj` → `audio/egy1/1z0lemnjsgj.mp3`
- Length: 372 chars expanded / 372 clean (was 192 raw)
- Previous key (superseded, clip exists): `1atocl7zfaj`
- Flags: Japanese script mixed in; multi-line/list; section also has 2 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
شيل ます من الفعل وحط たいです:
見ます ← 見たいです (نفسي أشوف)
行きます ← 行きたいです (نفسي أروح)
入ります ← 入りたいです (نفسي أدخل / أنزل)

المفعول ممكن ييجي بـ を أو が: 雪が見たいです / 雪を見たいです.
السؤال: 何がしたいですか？ = نفسك تعمل إيه؟
```

#### ja-L19-T1-S2-content — section "الاتجاه / へ و に"

**Expanded text (generate THIS):**

```text
المكان وبعده へ أو に وبعده فعل الروحة، زي 京都へ行きたいです نفسي أروح كيوتو. وخلي بالك، へ هنا بتتنطق e، وهي وに الاتنين صح للاتجاه. يعني متتعبش نفسك في الاختيار بينهم في المستوى ده، المهم تحط الأداة بعد المكان على طول.
```

Clean spoken text (ttsClean) — generate from this:

```text
المكان وبعده へ أو に وبعده فعل الروحة، زي 京都へ行きたいです نفسي أروح كيوتو. وخلي بالك، へ هنا بتتنطق e، وهي وに الاتنين صح للاتجاه. يعني متتعبش نفسك في الاختيار بينهم في المستوى ده، المهم تحط الأداة بعد المكان على طول.
```

- tzClipKey: `1qm299aa995` → `audio/egy1/1qm299aa995.mp3`
- Length: 208 chars expanded / 208 clean (was 88 raw)
- Previous key (superseded, clip exists): `to7btw6zbq`
- Flags: Latin/target-language words mixed in; Japanese script mixed in; multi-line/list; symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
المكان + へ / に + 行きます: 京都へ行きたいです = نفسي أروح كيوتو.
へ (بتتنطق e) و に الاتنين صح للاتجاه.
```

### Lesson 19 · topic 2: كلمات الربط في الحكاية

- Sections: 1 · tables: 0 · example rows: 3 · explanation chars (content+note): 130

#### ja-L19-T2-S1-content — section "القاعدة / تحكي رحلة"

**Expanded text (generate THIS):**

```text
كلمة あと معناها وكمان، لحاجة تانية عايز تقولها. وそれに معناها وكمان، بس لميزة زيادة لنفس الحاجة. وそれから معناها وبعدين، لترتيب الأحداث. وでも معناها بس، لما اللي جاي عكس اللي قبله. الكلمات دي بتخلي حكايتك مترابطة ومفهومة، بدل ما تقول جمل منفصلة ورا بعض من غير رابط. جرب تستخدم واحدة منهم في كل مرة تحكي فيها عن يومك أو رحلتك.
```

Clean spoken text (ttsClean) — generate from this:

```text
كلمة あと معناها وكمان، لحاجة تانية عايز تقولها. وそれに معناها وكمان، بس لميزة زيادة لنفس الحاجة. وそれから معناها وبعدين، لترتيب الأحداث. وでも معناها بس، لما اللي جاي عكس اللي قبله. الكلمات دي بتخلي حكايتك مترابطة ومفهومة، بدل ما تقول جمل منفصلة ورا بعض من غير رابط. جرب تستخدم واحدة منهم في كل مرة تحكي فيها عن يومك أو رحلتك.
```

- tzClipKey: `d4x7aq82hn` → `audio/egy1/d4x7aq82hn.mp3`
- Length: 318 chars expanded / 318 clean (was 130 raw)
- Previous key (superseded, clip exists): `kpliqr9n5n`
- Flags: Japanese script mixed in; multi-line/list; section also has 3 example rows (not in clip); symbols (✔/✗/→/=) — check Kore reading

Original page text (reference only — do NOT generate):

```text
あと = وكمان (حاجة تانية عايز تقولها).
それに = وكمان (ميزة زيادة لنفس الحاجة).
それから = وبعدين (ترتيب الأحداث).
でも = بس (عكس اللي قبله).
```
