# Instinct ↔ Muse — ملف المهمة المشترك / Shared task file

ملف واحد بيقفل الحلقة بين Instinct و Muse (Ronaldo) من غير نسخ ولصق:
Instinct يكتب المهمة هنا، ومحمد يقول لـ Muse «نفّذ الملف ده»، و Muse
ينفّذ ويكتب تقريره في نفس الملف، و Instinct يقرأ التقرير ويراجع ويكتب
اللي بعده.

One file closes the loop between Instinct and Muse (Ronaldo) without
copy-paste: Instinct writes the task here, Mohamed tells Muse
"execute this file", Muse executes and writes its report in the same
file, and Instinct reads the report, reviews it, and writes the next task.

## البروتوكول / Protocol

- **مهمة واحدة في المرة** — One task at a time. Do not stack a second
  task on top of an unfinished one.
- **Instinct يكتب قسم «المهمة»** وبيغيّر الحالة لـ `pending`.
  Instinct writes the Task section and sets the status to `pending`.
- **Muse ينفّذ بس لما محمد يطلب** («نفّذ الملف ده»)، وبيغيّر الحالة
  لـ `in-progress`، وبعدين `done` أو `blocked`، وبيملأ قسم «التقرير».
  Muse executes only when Mohamed asks ("execute this file"), sets the
  status to `in-progress`, then `done` or `blocked`, and fills in the
  Report section.
- **Instinct يقرأ التقرير ويراجع**: إما يقفل المهمة ويكتب اللي بعدها،
  أو يكتب تصحيحات في قسم المهمة ويرجّع الحالة لـ `pending`.
  Instinct reads and reviews the report: either it closes the task and
  writes the next one, or it writes corrections in the Task section and
  sets the status back to `pending`.
- محدش يمسح تقرير الطرف التاني؛ التصحيح بيبقى إضافة أو إعادة كتابة
  لقسمك إنت بس. Neither side deletes the other's section; correct only
  your own section.

## الحالة / Status

**Status: `blocked`**

<!-- idle = مفيش مهمة / no task yet
     pending = مهمة مكتوبة ومستنية التنفيذ / task written, waiting
     in-progress = Muse شغّال عليها / Muse is working on it
     done = خلصت والتقرير مكتوب / finished, report written
     blocked = واقفة ومحتاجة محمد / blocked, needs Mohamed -->

زيب Instinct وصل واتوصّل على فرع `feature/avatar-egy1` (دمج فرع
الأصوات الألماني + فرع الأفتار + كليبات egy1). واقفة على: كود Firebase
جديد من محمد لنشر الـ preview (تسجيل الدخول انتهى)، وسماع محمد
للكليبين المعلّمين، وبعدين أمره الصريح بالنشر بالتسلسل.

## المهمة / Task

### الهدف / Goal

صوت عربي مسجل للأفتار في `audio/egy1/`: كل جملة عربية ثابتة
ليها كليب، ومفيش speechSynthesis للعربي خالص أبداً.
Recorded Arabic avatar voice in `audio/egy1/`: every fixed Arabic
sentence has a clip; no device-voice Arabic, ever.

### التفاصيل / Details

- القرار (محمد، 2026-12-11): صوت مسجل بس. لو جملة ملهاش ملف،
  البادي يكتبها نص من غير نطق. مفيش رجوع لصوت الجهاز في العربي.
- القائمة الكاملة في `docs/tasks/avatar-lines.md` (نفس الريبو):
  46 جملة/جزء عربي ثابت، 5 ألماني، 2 تركي/ياباني، والجمل
  المتغيرة منفصلة بمعالجة كل واحدة.
- Instinct يولّد الكليبات + index جاهز ويبعت زيب؛ Muse يوصّلهم
  بنفس الـ lookup الموجود (`tzClipKey(ttsClean(text))`).
- أسماء الملفات = hash keys بالظبط زي ما في القائمة.

### معايير القبول / Acceptance criteria

- كل جملة عربية ثابتة (46) ليها `audio/egy1/<key>.mp3`.
- الـ index بيعدّ المفاتيح بالظبط، وصفر 404 على كل مفتاح.
- مفيش speechSynthesis للعربي في مسار الأفتار؛ الناقص = نص ساكت.
- الدمج/النشر بالتسلسل بعد الأصوات الألماني وبأمر صريح من محمد.

### القيود / Constraints

- مفيش دمج على main ولا نشر إنتاج من غير أمر صريح من محمد.
  GA يفضل شغّال. شغل Nabra على الفرع معطّل مش متمسوح.

### برّه النطاق / Out of scope

- توليد الصوت نفسه (عند Instinct)، وأي تغيير في نصوص الجمل
  (تغيير النص = تغيير المفتاح).

### ملفات مساعدة / Auxiliary files

- `docs/tasks/avatar-lines.md` — ملف واحد، القائمة اللي هيتولّد منها.
- الزيب المنتظر من Instinct: كليبات `audio/egy1/` + index + README
  (المسار والحجم والعدد يتكتبوا هنا لما يوصل).

## التقرير / Report

<!-- Muse يكتب هنا / Muse writes here -->

### اتعمل إيه / What was done

- الزيب اتفحص قبل لمس الريبو: 46 كليب `audio/egy1/*.mp3`،
  `audio/egy1/index.json` فيه `v="egy1"` و46 مفتاح بالظبط مطابقين
  لأسماء الملفات ولقائمة `docs/tasks/avatar-lines.md` العربية (46)،
  وكل كليب مدته أكبر من 0.3 ثانية (ffprobe)، وكليب
  `audio/thorsten1/uszpupm44z.mp3` ("Traumziel") موجود ومكانش في
  الـ index.
- فرع مجمّع `feature/avatar-egy1` من main الحالي: دمج
  `feature/de-lesson1-audio` (41 كليب، index 5238→5279) و
  `feature/avatar-speak-v2` (أفتار v2 + إخفاء لاحقة البيلد) من غير
  تعارضات، وبعدين إضافة egy1 زي ما هو، وإضافة مفتاح
  `uszpupm44z` لوحده على `audio/index.json` الموجود:
  5279→5280 مفتاح، صفر محذوف، مترتب زي الموجود.
- التوصيل في `src/core/audio.js`: العربي من كليبات egy1 بس بنفس
  `tzClipKey(ttsClean(text))`، مع مطابقة أطول جزء مسجل داخل الجملة
  (إطار → متغير ساكت → إطار، زي "يلا نراجع شوية؟" + عدد ساكت +
  "بس من اللي ذاكرته"، و"برافو عليك!" + نسبة ساكتة). جملة عربية
  ملهاش كليب = نص ساكت، ومفيش speechSynthesis للعربي خالص في
  مسار الأفتار. اللاتيني/الياباني: كليب مسجل لو موجود
  (Hallo، der/die/das، Traumziel، Merhaba، こんにちは)، وغير كده
  صوت الجهاز بلغة الكورس زي قبل كده. تشغيل كلمات الدراسة
  (`spkWord`) متغيّرش. Nabra لسه معطّل بالفلاج ومش متمسوح.

### الدليل / Evidence

- الفرع: `feature/avatar-egy1` — local `b02764e` → remote
  `52a11d1`، التحقق 9,732 ملف، 0 mismatches.
  https://github.com/moouf/traumziel/tree/feature/avatar-egy1
- محاكاة على الدوال الحقيقية المستخرجة من الكود: 10/10 —
  الجمل الثابتة بتوصل لكليبات egy1، "Hallo Test!" بتتنطق Hallo
  من ملف والاسم ساكت، العدد/النسبة ساكتين والإطارات بتتنطق،
  `der ولا die ولا das؟` خمس كليبات بالترتيب، جملة عربية من غير
  كليب = صفر وحدات (ساكتة، مفيش speechSynthesis)، وTraumziel
  بتوصل لـ `uszpupm44z` حتى وهي في نص الجملة ("Traumziel.").
- البناء نضيف، و`dist/` فيه 46 كليب egy1، وindex ألماني 5280
  مفتاح، وindex egy1 ‏46 مفتاح `v="egy1"`.
- **نشر الـ preview واقف**: تسجيل Firebase انتهى
  (`Failed to authenticate`)، فالـ preview لسه على نسخة الأفتار
  اللي قبلها `2026.12.11-ebef156` و`audio/egy1/index.json` عليه
  404 لسه. محتاج كود Firebase جديد من محمد، وبعده النشر والتحقق
  HTTP (46/46 كليب 200، صفر 404، GA، نسخة معروضة من غير لاحقة).
- مفيش دمج على main ولا نشر إنتاج.

### اللي فاضل / What remains

- محمد يبعت كود Firebase جديد → نشر preview + تحقق HTTP.
- **محمد يسمع بنفسه قبل أي نشر**: "10 ورا بعض!! أسطورة"
  (Instinct مش متأكد إن الـ 10 اتقالت صح) و"ازيك؟ عامل إيه؟" —
  جودة الصوت حكمه هو، مش متأكدة من البناء.
- بعد السماع: أمر محمد الصريح بالدمج/النشر بالتسلسل
  (الأصوات الأول، وبعدها الأفتار — مش deploy واحد).

### أسئلة / Questions

- مفيش أسئلة كود؛ القرار اللي فاضل سماع محمد وأمر النشر.

### ملفات مساعدة / Auxiliary files

- اتضافت: `audio/egy1/` — 46 كليب MP3، 561,666 بايت، +
  `audio/egy1/index.json` ‏690 بايت (`v="egy1"`، 46 مفتاح).
- اتضافت: `audio/thorsten1/uszpupm44z.mp3` — ملف واحد،
  7,523 بايت، ومفتاحه اتزود على `audio/index.json`
  (5279→5280).
- الزيب الأصلي: `traumziel-avatar-egy1-48543d72.zip` ‏550 KB،
  فيه README بكل مفتاح وجملته (مش متخزن في الريبو).

## مهمة إضافية / Additional task — grammar explanation clips (اشرحلي)

**Status: `pending` — waiting for Instinct's Kore zip for grammar clips.**

- القائمة الكاملة في `docs/tasks/grammar-lines.md`: نصوص شرح صفحات
  القواعد زي ما هي على الصفحة بالظبط، مقسمة مقاطع (content/note
  لكل section) بمفتاح `tzClipKey(ttsClean(text))` لكل مقطع.
  الأعداد: ألماني 40 موضوع/74 مقطع، تركي 24/34، ياباني 42/77 —
  الإجمالي 106 موضوع و185 مقطع = 185 كليب. الجداول وأمثلة
  rules بصرية ومش في قائمة الكليبات، ومعلّمة لكل section.
- Instinct يولّد الكليبات بصوت Kore ويبعت زيب + index؛ المفاتيح
  الجديدة تتزود على `audio/egy1/index.json` الموجود (`v="egy1"`،
  صفر مفاتيح محذوفة، الـ46 كليب أفتار زي ما هما).
- تقسيم المقاطع مقترح ومحتاج موافقة Instinct/محمد: كليب لكل
  مقطع شرح يتشغل بترتيب الصفحة، بدل كليب واحد للصفحة كلها
  (لحد 644 حرف مخلوط عربي + لغة الهدف).

### معايير القبول / Acceptance criteria

- كل مقطع شرح في `docs/tasks/grammar-lines.md` (185) ليه كليب
  `audio/egy1/<key>.mp3`، واسم الملف = hash key بالظبط.
- الـ egy1 index يتحدّث بالمفاتيح الجديدة وصفر محذوف، وكل مفتاح
  يرجع 200 وصفر 404 بعد التوصيل.
- زر "اشرحلي" مخفي في أي صفحة/مقطع ملوش كليب، ومفيش
  speechSynthesis بديل أبداً.
- الدمج/النشر بأمر صريح من محمد بس، وسماعه للجودة قبل النشر
  (أغلب المقاطع مخلوطة بكلمات ألماني/تركي/ياباني — معلّمة في
  القائمة).



## تقرير مواصفة الأفتار v3 / Avatar spec v3 report (2026-12-11)

**Status: `blocked` — preview deploy needs a fresh Firebase code from Mohamed.**

- بنود 1–3 كانت معمولة أصلاً على `feature/avatar-egy1` (مش على
  `feature/avatar-speak-v2` اللي اتفحص): `audio/egy1/` +
  `audio/egy1/index.json` (`v="egy1"`، 46 مفتاح) في المسار،
  و`avatar1`/Nabra معطّل بالفلاج ومش متمسوح، وfallback الـ
  speechSynthesis للعربي متشال، ومفتاح `uszpupm44z` متزود على
  `audio/index.json` (5279→5280، صفر محذوف). اتأكدت في الكود
  وماتعادتش. الفلاج اتسمّى بوضوح: `AVA_EGY1_CLIPS_ENABLED=true`
  للكليبات Kore، و`AVA_NABRA_CLIPS_ENABLED=false` للقديم.
- بند 4: إشارة الضغطة `touchend`/`click`/`keydown` بدل
  `pointerdown`، فالسكرول مش بيتحسب ضغطة.
- بند 5: bidi — أي جزء لاتيني بيتغلف `dir="ltr"` حتى لو الفقاعة
  مفيهاش عربي، والحروف المشكّلة (é وغيرها) دخلت مجموعة اللاتيني.
- بند 6: `s-course-bq` دخلت قائمة `RV_BUSY`.
- بند 7: زر "اسمعني" بيختفي لو الفقاعة ملهاش كليب يتشغل.
- بند 8: حركة البق بتبدأ على حدث `playing` بس، مش على الضغطة.
- قاعدة v3 الأساسية: صوت الأفتار/الفقاعة من كليبات مسجلة بس،
  صفر speechSynthesis لأي جزء؛ اللي ملوش كليب نص ساكت.
- B (عينة الكلمات): حوالي 5 كلمات في الجلسة من كل الدروس
  والكلمات المفتوحة (متعلمة/في المراجعة)، موزونة بعكس عدد مرات
  الشوف، وبس اللي ليها كليب الإطار العربي وكليب الكلمة معاً؛
  الناقص بيتخطى بصمت. "قلتها" بتسجل التكرار وتقدّم العينة،
  "تاني" بتعيد، "مش دلوقتي" بتخفي للجلسة.
- C (القواعد): زر "اشرحلي" جنب العنوان، مش بيبدأ لوحده،
  بيشغّل مقاطع الشرح (content/note لكل section بترتيب الصفحة،
  زي `docs/tasks/grammar-lines.md`) من index الـ egy1، وزر وقف
  أثناء التشغيل والضغطة اللي بعدها تبدأ من الأول. الزر مخفي
  لو أي مقطع ملوش كليب — يعني مخفي في كل الصفحات دلوقتي لحد
  ما كليبات الشرح تتولّد.
- الدليل: محاكاة على الدوال الحقيقية 18/18 + مفتاح مقطع قواعد
  مطابق للقائمة (`2u2abn6n9b`)، `node --check` نضيف، بناء نضيف
  `2026.12.11-0756369`. الفرع `feature/avatar-egy1` local
  `0756369` → remote `9b3b3a0`، التحقق 9,732 ملف، 0 mismatches.
- **نشر الـ preview واقف**: تسجيل Firebase انتهى تاني
  (`Failed to authenticate`)، فالـ preview لسه على
  `2026.12.11-b02764e`. محتاج كود Firebase جديد من محمد، وبعده
  النشر والتحقق HTTP وتيست متصفح. مفيش دمج main ولا نشر إنتاج.



## تقرير Muse — تعديلات UX الأفتار (2026-12-11، أمر محمد المباشر)

الحالة: `done` على الفرع + preview. مفيش دمج main ولا نشر إنتاج.

1. **زر «اسمعني» اتشال خالص** من كل البالونات (المراجعة، البادي، ذاكر
   القسم) — صفر `ava-listen` وصفر «اسمعني» في الكود والـ HTML المبني.
   البالون بيحاول يتكلم أول ما يظهر؛ لو المتصفح رفض الـ autoplay،
   الجملة بتفضل pending وأول ضغطة في أي مكان في الشاشة بتشغّلها فوراً،
   ومن بعدها كل بالون يتكلم تلقائياً.
2. **أفتار «ذاكر القسم» بيقول كلمة الكارت اللي على الشاشة**، مربوط
   بالكارت: تغيير الكارت يعيد رسمه للكلمة الجديدة، و«قلتها» بتشيله
   من الكارت ده، والخروج من الشاشة بيخفيه.
3. **«تاني» بيعيد الكلمة الأجنبي بس** من غير «قولها ورايا» — في ذاكر
   القسم وفي المراجعة.
4. **الكلمات العشوائية (~5 في الجلسة) اتنقلت للمراجعة**: بتظهر بعد
   نتيجة المراجعة الافتتاحية بنفس منطق العيّنة الموزونة وبشرط
   الكليبين. مفيش كلمات عشوائية جوه «ذاكر القسم» تاني.
5. **مفيش كليب = مفيش كلام**: لو كلمة الكارت (أو إطار «قولها ورايا»)
   ملوش كليب، الأفتار بيختفي ومبيقولش نص الجملة — all-or-nothing.

التحقق: محاكاة على الدوال الحقيقية 25/25 (autoplay مرفوض → pending →
أول ضغطة تشغّل → بعدها تلقائي؛ أفتار ذاكر القسم مربوط بالكارت؛
«تاني» كليب الكلمة بس؛ العيّنة في المراجعة بس؛ مفيش كليب = صامت/مخفي
من غير إطار؛ صفر speechSynthesis في مسار الأفتار). `node --check`
نضيف، build نضيف.
الفرع `feature/avatar-egy1` local `9589b41` → remote `60fb73e`،
التحقق 9,732 ملف، 0 mismatches.
Preview: https://traumziel--preview-uj78fs3s.web.app نسخة
`2026.12.11-9589b41` (تنتهي 2026-12-12 15:02 EET)، HTTP 200،
كليبات egy1 ‏46/46، index ألماني 5280، GA موجود.
اللي لسه محتاج: تيست متصفح/سماع محمد، وبعده أمره الصريح بالنشر
بالتسلسل (الأصوات الأول، بعدها الأفتار).

## تقرير Muse — كليبات القواعد الكاملة egy1 ‏231 (2026-12-11)

الحالة: `done` على الفرع + preview. مفيش دمج main ولا نشر إنتاج.

- الزيب `traumziel-egy1-full_0_u7sk.zip` (18 MB، 237 ملف): 231 كليب
  egy1 ‏(46 أفتار + 185 شرح قواعد) + index ‏231 مفتاح `v="egy1"`.
  اتأكد قبل أي تغيير: الـ 46 الأصليين موجودين وبنفس البايتات،
  الـ 185 كلهم موجودين، كل كليب ffprobe ‏>0.3s (الأقصر 1.0s،
  الأطول 44.76s) ومفيش صامت/فاضي (volumedetect). كليب Traumziel
  الألماني في الزيب مطابق للموجود؛ الـ index الألماني متلمسش (5280).
- ⚠️ ملحوظة توصيل: كليبات القواعد في الزيب متسمية بمعرّفات المكان
  (`de-L1-T1-S1-content`) مش مفاتيح الهاش اللي الكود بيحسبها
  (`tzClipKey(ttsClean(text))`، زي ما grammar-lines.md طالبة وREADME
  الزيب نفسه بيقول). اتسمّت بالمفاتيح من جدول grammar-lines.md
  (185/185 تطابق)، والـ index اتحدّث بنفس الترتيب بمفاتيح الهاش،
  `v` فضل `"egy1"`. زر «اشرحلي» بقى يظهر على صفحات القواعد لأن
  كل مقطع بقى له كليب.
- نقطة مراجعة 1 (التحية الساكتة على فتحة جديدة): كانت اتصلحت في
  `9589b41` واتأكدت تاني — التحية بتتحجز pending عند رفض
  الـ autoplay وأول ضغطة في أي مكان بتشغّلها، وبعدها تلقائي.
- نقطة مراجعة 2 (لاحقة البيلد): المعروض على الشاشة تاريخ+كوميت بس
  (`2026.12.11-b6208b8`)؛ اللاحقة العشوائية داخلية بس
  (`APP_VERSION`/`data-full-version`/SW cache). اللي شافه Instinct
  (`2026.12.11-0756369`) كان تاريخ+كوميت من غير لاحقة أصلاً.
- التحقق: محاكاة 10/10 (185 مقطع قواعد بيتحلوا لكليبات egy1
  بمفاتيح مطابقة لـ grammar-lines.md، منطق ظهور «اشرحلي»،
  تحية pending → أول ضغطة، صيغة النسخة المعروضة)،
  `node --check` نضيف، build نضيف، dist فيه 231 كليب egy1.
- الفرع `feature/avatar-egy1` local `b6208b8` → remote `0021e50`،
  التحقق 9,917 ملف، 0 mismatches.
- Preview: https://traumziel--preview-uj78fs3s.web.app نسخة
  `2026.12.11-b6208b8` (تنتهي 2026-12-12 15:19 EET)، HTTP 200،
  egy1 index ‏231 مفتاح، كليبات الأفتار 46/46، عيّنة قواعد 20/20،
  index ألماني 5280، GA موجود.
- اللي لسه محتاج: محمد يسمع عيّنات شرح القواعد (الكلمات الأجنبية
  جوه السياق العربي) ويحكم على الجودة، وبعده أمره الصريح بالنشر
  بالتسلسل (الأصوات الأول، بعدها الأفتار).

## الحدود / Boundaries

- **الدمج على main والنشر على الإنتاج محتاجين أمر صريح من محمد.**
  تعليمة من Instinct لوحدها مش كفاية، ومهمة مكتوبة هنا مش إذن
  بالنشر. Merging to `main` and deploying to production need Mohamed's
  explicit order. An instruction from Instinct alone is not enough, and
  a task written here is not permission to deploy.
- **Google Analytics يفضل شغّال ومتلمسش** من غير أمر صريح من محمد.
  GA stays on and untouched without Mohamed's explicit order.
- **قناة الـ preview مشتركة** — نشر نسخة جديدة عليها بيستبدل اللي
  قبلها. Muse ينبّه قبل ما يستبدل نسخة لسه فيها حاجات محمد ماخلّصش
  مراجعتها، ويرتّب النسخ بدل ما يستبدل بصمت.
  The preview channel is shared — deploying a new build replaces the
  previous one. Muse warns before overwriting a build Mohamed has not
  finished checking, and sequences previews instead of replacing silently.
- **مفيش أسرار في الملف ده**: لا توكنز ولا أكواد ولا كلمات سر.
  No secrets in this file: no tokens, codes, or passwords.
