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

**Status: `pending`**

<!-- idle = مفيش مهمة / no task yet
     pending = مهمة مكتوبة ومستنية التنفيذ / task written, waiting
     in-progress = Muse شغّال عليها / Muse is working on it
     done = خلصت والتقرير مكتوب / finished, report written
     blocked = واقفة ومحتاجة محمد / blocked, needs Mohamed -->

المهمة اللي فاتت (41 كليب درس 1 ألماني) خلصت على الـ preview
والتقرير كان هنا؛ الإنتاج دلوقتي على `2026.12.11-be52088` (الـ 14 بند)
والأصوات لسه مستنية أمر دمج/نشر من محمد بالتسلسل.
المهمة الجديدة تحت مستنية زيب الكليبات من Instinct.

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

استخرجت القائمة من الكود الحالي (main + `feature/avatar-speak-v2`)
وكتبتها في `docs/tasks/avatar-lines.md`. مستني زيب Instinct.

### الدليل / Evidence

- `docs/tasks/avatar-lines.md` على main (الكوميت اللي فيه الملف ده).
- العدد: 46 عربي ثابت، 5 ألماني، 2 تركي/ياباني، والمتغير منفصل.

### اللي فاضل / What remains

- Instinct يولّد الكليبات ويبعت الزيب + index.
- Muse يوصّل، يتيست على preview (صفر 404، مفيش صوت جهاز عربي)،
  وبعدين أمر محمد بالدمج/النشر بالتسلسل.

### أسئلة / Questions

- أجزاء الإطارات (A29–A30, A39–A46) لو صوتها لوحدها مش طبيعي،
  Instinct يعلّم عليها في README الزيب بدل ما يغيّر النص.

### ملفات مساعدة / Auxiliary files

- `docs/tasks/avatar-lines.md` — ملف واحد اتضاف في الكوميت ده.
- مفيش كليبات اتضافت لسه.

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
