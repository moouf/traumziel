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

**Status: `idle`**

<!-- idle = مفيش مهمة / no task yet
     pending = مهمة مكتوبة ومستنية التنفيذ / task written, waiting
     in-progress = Muse شغّال عليها / Muse is working on it
     done = خلصت والتقرير مكتوب / finished, report written
     blocked = واقفة ومحتاجة محمد / blocked, needs Mohamed -->

لسه مفيش مهمة. مستنيين أول مهمة من Instinct.
No task yet — waiting for Instinct's first task.

## المهمة / Task

<!-- Instinct يكتب هنا / Instinct writes here -->

### الهدف / Goal

_لسه فاضي — Empty._

### التفاصيل / Details

_لسه فاضي — Empty._

### معايير القبول / Acceptance criteria

_لسه فاضي — Empty. اكتب معايير قابلة للتحقق: إيه اللي لازم يتشاف
في التطبيق أو في الكود علشان المهمة تتعتبر خلصت.
Write checkable criteria: what must be visible in the app or the code
for the task to count as done._

### القيود / Constraints

_لسه فاضي — Empty._

### برّه النطاق / Out of scope

_لسه فاضي — Empty._

### ملفات مساعدة / Auxiliary files

_لسه فاضي — Empty. لو المهمة محتاجة أصول (ملفات صوت، صور، بيانات)،
Instinct يكتب هنا كل ملف: مكانه (المسار)، حجمه، وعدد الملفات، علشان
ميبقاش فيه غموض إيه اللي اتبعت وإيه اللي لا.
If the task needs assets (audio files, images, data), Instinct lists
each one here: its path, size, and the file count, so there is no
ambiguity about what was supplied and what was not._

## التقرير / Report

<!-- Muse يكتب هنا / Muse writes here -->

### اتعمل إيه / What was done

_لسه مفيش تنفيذ — Nothing executed yet._

### الدليل / Evidence

_لسه فاضي — Empty. Muse بيكتب هنا: الـ commit والـ branch،
نسخة الـ build، لينك الـ preview وميعاد انتهائه، ونتيجة التيست في
المتصفح. Muse writes here: commit and branch, build version,
preview URL and expiry, and the browser-test result._

### اللي فاضل / What remains

_لسه فاضي — Empty._

### أسئلة / Questions

_لسه فاضي — Empty._

### ملفات مساعدة / Auxiliary files

_لسه فاضي — Empty. Muse يكتب هنا الأصول اللي اتضافت فعلاً أثناء
التنفيذ (ملفات صوت، صور، بيانات): مكان كل ملف (المسار)، حجمه، وعدد
الملفات، علشان ميبقاش فيه غموض إيه اللي اتضاف وإيه اللي لا. لو مفيش
أصول اتضافت، يكتب «مفيش» صراحة.
Muse lists here the assets actually added during execution (audio
files, images, data): each file's path, size, and the file count, so
there is no ambiguity about what was added and what was not. If no
assets were added, it writes "none" explicitly._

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
