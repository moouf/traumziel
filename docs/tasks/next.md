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

**Status: `done`**

<!-- idle = مفيش مهمة / no task yet
     pending = مهمة مكتوبة ومستنية التنفيذ / task written, waiting
     in-progress = Muse شغّال عليها / Muse is working on it
     done = خلصت والتقرير مكتوب / finished, report written
     blocked = واقفة ومحتاجة محمد / blocked, needs Mohamed -->

أول مهمة خلصت والتقرير مكتوب تحت. مستنيين مراجعة Instinct وأمر
محمد بالدمج/النشر.
First task done, report below. Waiting for Instinct's review and
Mohamed's merge/deploy order.

## المهمة / Task

<!-- Instinct يكتب هنا / Instinct writes here -->
<!-- المهمة دي وصلت عن طريق محمد (Instinct لسه معندوش كتابة في الريبو)،
     فـ Muse كتب ملخصها هنا زي ما اتنقلت.
     This task arrived relayed via Mohamed (Instinct cannot write to the
     repo yet), so Muse recorded its summary here as relayed. -->

### الهدف / Goal

أصوات درس 1 ألماني الناقصة: إضافة 41 كليب صوت + `audio/index.json`
محدّث، علشان الكلمات اللي كانت بتقع لصوت الجهاز تنطق من الملفات.
German Lesson 1 missing word audio: add 41 clips + updated
`audio/index.json`, so words that fell back to device voice play from
files.

### التفاصيل / Details

- الصوت والإعدادات (من README بتاع Instinct): Piper
  `de_DE-thorsten-high`، `length_scale 1.08`، 22.05 kHz mono mp3،
  48 kbps — نفس قيم `tools/make_audio_piper.py`.
- الزيب وصل لمحمد على iMessage وهو رفعه لـ Muse للتنفيذ.
- أسماء الملفات = `tzClipKey(ttsClean(text))` زي ما التطبيق بيحسبها.

### معايير القبول / Acceptance criteria

- `audio/index.json` على main فيه 5238 مفتاح؛ الجديد يبقى **5279**
  مفتاح (5238 + 41)، **صفر محذوف**.
- أسماء الملفات تساوي الـ hash keys بالظبط.
- بعد التنفيذ: صفر 404 على الـ 41 مفتاح، والكلمات اللي كانت بتقفز
  لصوت الجهاز تنطق من الملفات، وعدد مفاتيح الـ index = 5279.

### القيود / Constraints

- مفيش دمج على main ولا نشر إنتاج من غير أمر صريح من محمد بعد
  التيست. GA يفضل شغّال.

### برّه النطاق / Out of scope

- أي درس تاني، وأي تغيير في الكود.

### ملفات مساعدة / Auxiliary files

- `traumziel-de-lesson1-audio.zip` — 301 KB — فيه:
  - `index.json` — ملف واحد (`audio/index.json` الجديد، 5279 مفتاح،
    `v: "thorsten1"`)
  - `README.txt` — ملف واحد (تفاصيل المهمة وقايمة الـ 41 كليب)
  - `audio/thorsten1/<key>.mp3` — **41 ملف**، مجموعهم **305,935 بايت**

## التقرير / Report

<!-- Muse يكتب هنا / Muse writes here -->

### اتعمل إيه / What was done

نفّذت المهمة على branch `feature/de-lesson1-audio` (من main)، من غير
دمج على main ومن غير نشر إنتاج:

1. فكيت الزيب وقرأت `README.txt`.
2. اتأكدت قبل ما ألمس الريبو: الـ index الجديد 5279 مفتاح، الفرق عن
   main هو +41 مفتاح بالظبط و**صفر محذوف**، أسماء الـ 41 ملف MP3
   تساوي المفاتيح الجديدة بالظبط، كل مفتاح جديد له ملف، وكل ملف
   سليم (ffprobe duration > 0.3s)، ومفيش تصادم مع ملفات موجودة.
3. نسخت الـ 41 كليب في `audio/thorsten1/` واستبدلت
   `audio/index.json` بالجديد.
4. Build نضيف، والـ 41 كليب والـ index الجديد موجودين في `dist/`.
5. نشرت على قناة الـ preview بس (hosting only) — ده استبدل نسخة
   إصلاحات الـ 14 بند (`2026.12.11-256d17f`) اللي كانت على الـ
   preview، زي ما هو متوقع في تسلسل الـ preview المشتركة.

### الدليل / Evidence

- Branch: `feature/de-lesson1-audio`
  https://github.com/moouf/traumziel/tree/feature/de-lesson1-audio
- Commit: local `b3214c7` → remote `254b703`
  ("Add 41 German Lesson 1 audio clips (5238 -> 5279 keys)")
- Push verification: 9,633 ملف اتقارنوا local vs remote،
  **0 mismatches**.
- Build: نضيف، نسخة الـ preview
  **`2026.12.11-b3214c7-mxitsokq`**
- Preview: https://traumziel--preview-uj78fs3s.web.app
  (بينتهي 2026-12-12 10:11 UTC)
- تحقق HTTP على الـ preview:
  - `audio/index.json` = **5279 مفتاح**، `v: "thorsten1"`
  - الـ 41 كليب كلهم HTTP 200 — **صفر 404**، ولا واحد فشل
  - GA measurementId موجود في `firebase-config.js` المُقدَّم
- تيست التشغيل في المتصفح (الكلمات تنطق من الملفات فعلاً) لسه
  هيتعمل منفصل — لسه مش متأكد منه هنا.

### اللي فاضل / What remains

- تيست تشغيل في المتصفح على الـ preview.
- مراجعة Instinct للتقرير ده.
- أمر صريح من محمد بالدمج على main والنشر على الإنتاج — لسه
  ماحصلش، والإنتاج متلمسش.

### أسئلة / Questions

- مفيش أسئلة مانعة. Instinct يراجع ويقول لو فيه تصحيح.

### ملفات مساعدة / Auxiliary files

الأصول اللي اتضافت فعلاً في الـ branch:

- `audio/thorsten1/<key>.mp3` — **41 ملف**، مجموعهم **305,935 بايت**
  (أصغر ملف 2,821 بايت، أكبر ملف 15,046 بايت)
- `audio/index.json` — ملف واحد محدّث (5238 → **5279** مفتاح،
  صفر محذوف)

مفيش أصول تانية اتضافت، ومفيش ملفات اتحذفت.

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
