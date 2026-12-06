# Traumziel — دليل Claude للمشروع

تطبيق ويب (PWA) لتعلم الألماني مستوى A1 للناطقين بالعربي، ماشي على كتاب من 12 درس (Lektion 1–12).
الرابط: https://traumziel.web.app — صاحب المشروع بيتكلم مصري، فالرد والنصوص اللي في التطبيق بالمصري.

## الملفات

- **الكود متقسم (10–11 نوفمبر 2026)** — المستخدم طلب كود منظم، كل صفحة في ملفها، كومنتات إنجليزي، وكود مضغوط على الموقع:
  - `index.html` (حوالي 1800 سطر) — HTML كل الشاشات بس، وبيحمّل ملفات `src/` بـ `<link>` و`<script src>` عادية (مش modules، عشان الـ `onclick` اللي في الـ HTML بتنادي دوال global). **ترتيب التاجات هو ترتيب التحميل**.
  - `src/data/` — بيانات بس من غير كود: `lesson-01.js` … `lesson-12.js` (`W`، `CATS`، `BOOK_QUIZ`، القراءة `_RD…`، القواعد `GR_DATA`) و`verbs.js` و`final-exam.js` و`summary.js`.
  - `src/core/` — المشترك: `state.js` (المتغيرات العامة)، `storage.js` (`loadState`/`saveState`)، `words.js`، `audio.js` (`spk`، المقاطع، `playSfx`)، `ui.js`، `navigation.js` (`goTo`)، `avatar.js` (الرسم)، `speech-input.js`، `updates.js`، `analytics.js`، `polyfills.js`.
  - `src/pages/` — ملف لكل صفحة: `home` `lessons` `category` `study` `quiz` `book-quiz` `artikel` `browse` `review` `profile` `avatar-maker` `account` `welcome` `install-prompt` `avatar-review` `buddy` `compete` `reading` `grammar` `summary` `final-exam`.
  - `src/main.js` — تشغيل التطبيق، بيتحمّل آخر حاجة.
  - `src/styles/` — ستايل لكل صفحة بنفس الأسماء، و`base.css` الأول و`responsive.css` الآخر. **الترتيب مهم**: `question-types.css` لازم بعد `book-quiz.css`. `fonts.css` بيشاور على ملفات الخطوط في `fonts/` (الـ build بيحوّل `../../fonts/` لـ `fonts/`، والـ SW بيحفظها؛ لو زودت خط ضيفه في `FILES` والـ build بيفشل لو نسيت).
  - كل الكومنتات إنجليزي (اتترجمت كلها يوم 11 نوفمبر). أي كومنت جديد يتكتب إنجليزي.
  - الملفات classic scripts بتشارك global scope واحد: كود بيشتغل وقت التحميل مايقدرش ينادي دالة في ملف بيتحمّل بعده. الكود اللي بيربط الحاجات ببعض مكانه `main.js`.
  - لسه ماتعملش: تحويلها لـ ES modules وشيل الـ `onclick` من الـ HTML (ده اللي يخلي أسماء الدوال كمان تتضغط).
  - "في index.html" في باقي الملف ده معناها دلوقتي ملفات `src/`.
- `cloud.js` — Firebase Auth (Google + إيميل) ومزامنة Firestore وAnalytics. لو مفيش نت أو مفيش إعدادات التطبيق بيكمل على الجهاز بس.
- `sw.js` — offline + **تحديث تلقائي من غير رسالة** (المستخدم طلب كده). بيجيب كل حاجة من النت الأول، ولو مفيش نت أو النت أبطأ من 3.5 ثانية بيفتح النسخة المحفوظة. الأيقونات بس من الكاش. قوايم الأصوات (`audio/**/index.json`) والخطوط و`world.js` محفوظين في `FILES`. الإصدار الجديد بيتفعّل لوحده (`skipWaiting`).
  - في index.html (بلوك "التحديثات"): لو الصفحة المفتوحة أقدم من آخر نسخة، بتعمل reload بس في وقت آمن: إما في أول 20 ثانية والمستخدم في الرئيسية، أو والتطبيق في الخلفية. وأبداً مش في اختبار أو مذاكرة أو والنافذة مفتوحة. بعد الـ reload ده شاشة البداية مش بتظهر (`sessionStorage.tz_upd_at`).
  - الصفحات القديمة اللي لسه فيها زرار "حدّث دلوقتي" بتبعت `SKIP_WAITING`، والـ SW بيرد عليها بإنه يفتحلها النسخة الجديدة.
- `tools/build.mjs` — بيعمل `dist/`: بيجمع ملفات `src/` اللي `index.html` بيحمّلها، يضغطها بـ esbuild، ويحطها inline في `dist/index.html` (ملف واحد زي الأول، فالـ offline والتحديث التلقائي ماتغيروش). وبيضغط `sw.js` و`cloud.js` و`firebase-config.js`، ويبدّل `__APP_VERSION__` (التاريخ + الـ commit). `firebase deploy` بيشغله لوحده (predeploy).
  - محتاج `npm install` مرة واحدة (esbuild في `package.json`). `src/` مش بيترفع خالص.
  - أسماء الدوال الـ global مش بتتغير في الضغط عشان الـ `onclick`. لو اتضاف ملف جديد في `src/` لازم يتضاف له تاج في `index.html`، والـ build بياخده لوحده.
  - للتجربة قبل الرفع: `node tools/build.mjs` وافتح http://localhost:8766/dist/index.html.
- `firestore.rules` — كل مستخدم يقرا ويكتب `users/{uid}` بتاعه بس، و`state` نص أقل من 900KB.
- `tools/smoke.js` و`tools/tapcheck.js` — اختبارات بتتشغل جوه الصفحة (indirect eval). `tools/htmlcheck.py index.html` بيفحص الـ HTML. `tools/shot.html?screen=welcome|home|profile|lessons&theme=light|dark` بيطلّع صور تسويقية.
- `screens/` (في .gitignore) — صور ومعاينات قديمة.
- `_headers` و`vercel.json` — احتياطي لو نقلنا على Cloudflare Pages أو Vercel.
- `privacy.html` و`manifest.webmanifest` و`icons/`.

## التشغيل والنشر

- تشغيل محلي: `.claude/launch.json` → preview باسم `traumziel` (`python -m http.server 8766`) وبعدين http://localhost:8766.
- للتجربة: "جرّب من غير حساب" ← اكتب اسم ← اختار أفتار. ولما تخلص امسح `localStorage`.
- الـ Service Worker بيشتغل على localhost. لو حصل لخبطة في الكاش اعمل unregister لكل `navigator.serviceWorker.getRegistrations()` وامسح `caches.keys()`.
- لتجربة التحديث التلقائي: ابني بـ `node tools/build.mjs` (كل build بيطلع رقم إصدار جديد لو فيه تعديلات مش محفوظة) وشغّل `dist/` بـ http.server، وبعدين ابني تاني ونادي `reg.update()`. البراوزر اللي جوه التطبيق مش بيبعت `visibilitychange` لما تبدّل التابات، فعشان تجرّب حالة الخلفية غيّر `document.visibilityState` بإيدك وابعت الحدث.
- `resize_window` بالمقاس `mobile` بيدّي UA بتاع Android، فبتقدر تجرّب بيه الحاجات اللي للموبايل بس.
- طريقة التحديث المعتادة: تعديل ← `git commit` (رسالة إنجليزي قصيرة بتوصف التغيير، زي `Hijab avatar: lighter honey-brown eyes`) ← `git push` (origin = github.com/moouf/traumziel، فرع `main`) ← `firebase deploy --only hosting,firestore:rules`. أداة firebase متسطبة وفيها تسجيل دخول على الجهاز ده.
- ماتعملش push ولا deploy غير لما المستخدم يطلب.

## الشاشات

كل شاشة `<div id="s-..." class="sc">`، وفيه شاشة واحدة بس عليها `.on`. التنقل بـ `goTo(id)` (بتعمل render لبعض الشاشات وتخبي أو تظهر الشريط اللي تحت). وفي اختبار شغال (`window.inQuiz`) `goTo` مش بتقبل غير `s-quiz` و`s-artikel-challenge`.

- `#splash` — بتظهر بس لو فيه اسم محفوظ، 2.5 ثانية بالظبط (`2500 - performance.now()` آخر الملف). المستخدم قال متطولهاش أكتر من كده.
- `s-welcome` — خطوات: `wait` ← `auth` (Google / إيميل `#auth-sheet` / "جرّب من غير حساب") ← `profile` (الاسم + الأفتار، أو "اعمل الأفتار بتاعك بنفسك" ← `submitWelcome()`). المنطق في `tzDecideWelcomeStart` و`showWelcomeStep`.
- `#a2hs-sheet` — "ضيف Traumziel على الشاشة الرئيسية". بتظهر **مرة واحدة بس، على الموبايل والتابلت بس** (`a2hsPlatform()`: `ios` أو `android`، ومفيش للكمبيوتر ولا للمتصفحات اللي جوه Instagram/Facebook). على أندرويد بتطلع زرار بيستخدم `beforeinstallprompt`، ولو مفيش بتطلع خطوات. على الآيفون بتطلع خطوات زرار المشاركة. بعد ما تظهر بيتسجل `de_a2hs`، وتسجيل الخروج ومسح البيانات مش بيمسحوه.
- `#rv-sheet` — **مراجعة سريعة مع الأفتار**. بتظهر كل ما التطبيق يتفتح، أو لما يرجعله بعد 30 دقيقة وأكتر في الخلفية، ولو المستخدم ذاكر 3 كلمات على الأقل.
  - الأفتار (`#rv-fig`، من `avaFigure`) بيسلّم بالاسم ("Hallo الاسم! عامل إيه؟" من غير "يا"، و`Hallo ...!` جوه `<bdi dir="ltr">` عشان علامة التعجب ماتتقلبش)، وبيسأل 3–6 أسئلة عشوائية من الكلمات اللي في `lrnW` أو `revW`. بيفرح لو الإجابة صح وبيقول "ولا يهمك" لو غلط.
  - أنواع الأسئلة: `de2ar` (المعنى بالعربي) و`ar2de` (الكلمة بالألماني) و`art` (der/die/das).
  - الصح والغلط بيتحسبوا زي `ansQ`: +10 XP، و`updateStats`، والكلمة بتتنقل بين `lrnW` و`revW`. وفي الآخر بيتسجل في `hist` بنوع `avatar_review`.
  - مش بتظهر فوق مذاكرة (`RV_BUSY`) ولا فوق نافذة تانية. الكود في `rvMaybeStart` / `rvNext` / `rvAnswer` / `rvEnd`، والاختيارات الغلط من `rvOthers` (مش بتجيب كلمة معناها قريب).
- `.tz-motto` — جملة "عِلْمٍ يُنْتَفَعُ بِهِ" بخط رقعة، تحت خالص في النص في `#splash` و`#s-welcome`. الخط `tz-ruqaa` (Aref Ruqaa Bold) متحط base64 بعد خطوط ثمانية، وفيه **حروف الجملة دي بس**. يعني لو اتغير النص لازم الخط يتعمل تاني من Google Fonts بـ `&text=`.
- `#buddy` — **الأفتار واقف بيكلّم المستخدم** تحت على الشمال، وفوق الشريط اللي تحت لو ظاهر.
  - مع كل إجابة صح أو غلط في أي اختبار بيقول جملة من `B_OK` / `B_BAD`، وعند 3 و5 و10 صح ورا بعض جملة من `B_STREAK`. ده بيحصل عن طريق hook على `playSfx('cor'|'wrg')`.
  - في آخر أي اختبار (`buddyQuizEnd(pct)`) بيطلع كبير ويقول النتيجة ويشجّع: بعد اختبار القسم (`fillResultBtns`) واختبار الكتاب والـ Artikel والقواعد والامتحان النهائي.
  - لما يجاوب صح على 25 و50 و100 كلمة مختلفة في نفس اليوم بيقول "أنا مبسوط منك أوي" (`buddyCountWord`، والعدد في `de_today`).
  - مش بيظهر فوق المراجعة ولا أداة الأفتار ولا شاشة الترحيب (`buddyBlocked`).
- قايمة الدروس: الأفتار واقف بيسلّم على كارت الدرس الحالي (`.ls-here` + "انت هنا"). الدرس الحالي من `hmCurrentLesson()`، ونفس منطق "كمّل من حيث وقفت".
- الشريط اللي تحت `#main-nav` (5 تابات، و`goTo` بيعلّم التاب برقمه): الرئيسية `s-home` · الكلمات `s-browse` · المراجعة `s-review` · المنافسة `s-compete` · حسابي `s-profile`.
- `s-compete` (`cpRender`) — **المنافسة**: كارت "ترتيبك"، وأول 3 على منصة (`cpPodium`: التاني يمين، الأول في النص، التالت شمال)، والباقي لحد المركز العاشر تحتهم. اللي عمل أفتاره بالأداة واقف بجسمه، والمرسوم وشه في دايرة. الترتيب بالـ XP، واللي ليهم نفس النقط ليهم نفس الترتيب. من غير حساب بتظهر منصة فاضية وزرار "سجّل دلوقتي" (`cpJoin`).
- `#cp-sheet` — رسالة "فتحنا جزء المنافسة". بتظهر **مرة واحدة لكل الناس** (`de_cp_intro`، وتسجيل الخروج ومسح البيانات مش بيمسحوه): اللي عنده حساب "شوف انت الكام"، واللي معندوش "سجّل وشوف ترتيبك". الفتحة اللي بتظهر فيها مفيش فيها مراجعة الأفتار (`cpIntroDue` في `rvMaybeStart`).
- `s-home` (`refreshHome`) — التحية والأفتار ← كارت "كمّل من حيث وقفت" (`hmContinue`) ← "ابدأ من هنا" (كل الدروس، راجع أخطاءك، راجع كلماتك، ملخص المستوى) ← كلمة النهارده.
- `s-lesson` (`renderLessonsList`) — 12 درس + امتحان تحديد المستوى + ملخص المستوى. `openLesson(n)` بيفتح الدرس.
- شاشة الدرس: **كل الكورسات (الألماني كمان) بتستخدم `s-course-lesson`** (`courseRenderLesson` في course.js). الشاشات الألمانية القديمة (`s-lessonN-cats`، `s-grammarN-list`، `s-rdN-menu`) لسه في الصفحة عشان محركات الاختبارات، بس `lessonRoute()` في أول `goTo` بيحوّل أي حد رايح لها للشاشة المشتركة. الألماني بيزود كارت Artikel Challenge، واختبار الكتاب للدرس 1 و2 بيفتح شاشاتهم القديمة (`s-bookquiz` / `startBookQuiz2`).
- نتايج اختبار الكتاب وامتحان تحديد المستوى بتتسجل في `hist` مرة واحدة (`quizLogOnce`) وغلطاتها بتروح المراجعة (`quizMistakesToReview`) — في book-quiz.js.
- `s-catdetail` (`openCategory` / `openCategoryN`) — كلمات القسم وتحتها "ذاكر" (`startCatStudy` ← `s-study` كروت بتتقلب) و"اختبر نفسك" (`startCatQuiz` ← `s-quiz`، 12 سؤال max، وفيه أسئلة spell وأسئلة نطق بالمايك كل 5 أسئلة).
- `s-artikel-challenge` — der/die/das (`startArtikelChallengeN`).
- اختبار الكتاب: `s-bookquiz` للدرس 1 و`s-bookquizN` للباقي (`BOOK_QUIZ` / `BOOK_QUIZN`، والإجابات في `bqAnswered` / `bqNAnswered`).
- القواعد: `s-grammar-list` للدرس 1 و`s-grammarN-list` للباقي ← `s-grammar` (التفاصيل، مشتركة) ← `s-grammar-quiz`. الفتح بـ `grOpen(i)` للدرس 1 و`grOpenN(i)` للباقي.
- القراءة: `s-rd-menu` للدرس 1 و`s-rdN-menu` للباقي ← `s-rd` (حوار بيتقري بصوت عالي، ولو دوست على كلمة يظهر معناها في `#rd-pop`).
- `s-final-exam-intro` ← `s-final-exam` — 30 سؤال على 6 مهارات (`FINAL_EXAM`).
- `s-summary-cats` ← `s-summary-detail` — الملخص الشامل (`SUMMARY_CATS` / `SUMMARY_DATA`). لازم `renderSummaryCats()` قبل `goTo`.
- `s-profile` (`renderProf`) — الكارت الكبير ← الحلقة والعدادات ← نشاط آخر 7 أيام ← آخر جلسات ← تقدم الـ 12 درس (`PD_LESSONS`) ← الإعدادات (الحساب، الأفتار، الصوت، المظهر، مسح البيانات) ← الدعم ← رقم الإصدار `#app-ver`.

**القاعدة:** الدرس 1 أسماؤه من غير رقم (`W` و`CATS` و`BOOK_QUIZ` و`GR_DATA` و`_RD` و`openCategory` و`grOpen`). الدروس 2–12 كل حاجة فيها بالرقم (`W7` و`CATS7` و`BOOK_QUIZ7` و`GR_DATA7` و`_RD_L7` و`openCategory7` و`grOpen7` و`rdOpenL7` و`renderLesson7Cats`...). أي تعديل يخص "كل الدروس" لازم يتعمل في الـ 12 نسخة.

## البيانات (كلها جوه index.html — دوّر عليها بالاسم)

- الكلمات: `W` و`W2`…`W12` = `{de, ar, cat, ex, exar, art?, pl?, conj?, note?}`، والأقسام `CATS` و`CATS2`…`CATS12` = `{key, name, icon(svg), color, bg}`. فيه كمان `ALL_VERBS_EXTRA` (أفعال زيادة). المجموع `fullWordPool()` = 1205 كلمة بعد شيل المكرر.
- أسئلة الكتاب: `{type, section, q, opts, a...}` والأنواع: `mc` و`fill` و`trans` و`order` و`spell` و`speak`.
- القواعد: `GR_DATA*` = `[{id, title, sections:[{tag, title, content, rules:[{de, ar}]}], quiz?}]`.
- الحوارات: `_RD` و`_RD2` و`_RD_L2`…`_RD_L12` = `[{scene, lines:[{spk, de, ar, tokens:[{t, ar, phrase?}]}]}]`.
- `FINAL_EXAM` = `{skill, lesson, q, opts, a}`.

## الحالة والحفظ

- `localStorage` كله بيبدأ بـ `de_`: `de_userName` و`de_avatar` و`de_lrnW` (اتعلمها) و`de_revW` (محتاجة مراجعة) و`de_hist` و`de_stats` و`de_xp` و`de_theme` و`de_sound` و`de_bqa`…`de_bqa12` و`de_fea` و`de_updatedAt` و`de_last_lesson` و`de_a2hs` (اتعرضت رسالة الشاشة الرئيسية) و`de_ava_cfg` (الأفتار المتعمل بالأداة) و`de_today` (كلمات النهارده للأفتار).
- `loadState()` و`saveState()`. وأي `saveState()` لو المستخدم مسجل دخول بيعمل `TZCloud.schedulePush()`.
- المزامنة: `tzGetState()` و`tzApplyState()` في index.html، و`cloud.js` بيستخدمهم. في `cloud.js` الدالة `merge()` بتدمج تقدم الضيف مع الحساب.
- Analytics: `tzTrack(name, params)` — بيشتغل على الموقع المنشور بس.
- **المنافسة في Firestore** `leaderboard/{uid}` = `{name, avatar, avaCfg?, xp, updatedAt}` — من غير إيميل ولا تقدم. أي حد داخل بحسابه يقرا، وكل واحد يكتب سطره بس (`firestore.rules`).
  - `syncBoard()` في `cloud.js` بتكتب السطر بعد كل رفع وبعد الدخول، لو حاجة اتغيرت (`de_lb_sent`). يعني المستخدم بيدخل الترتيب أول ما يفتح نسخة فيها الكود ده وهو داخل بحسابه. و`deleteData()` بتمسح السطر.
  - `TZCloud.leaderboard()` بتجيب أول 10 + ترتيب المستخدم وعدد المشتركين بـ `getCountFromServer`. كل فتحة حوالي 12 قراءة، وعشان كده فيه cache دقيقتين (`CP_MAX_AGE`).
  - **الأسطر دي بيكتبها مستخدمين تانيين**: أي حاجة منها بتتعرض لازم الاسم يعدي على `rvEsc` والأفتار على `avaFix` (`cpCfg`). والنقط بتتكتب من الموبايل، فمينفعش نمنع الغش 100% من غير Cloud Function (خطة Blaze).

## الأفتار

**نوعين:**
- **الأفتارات التمانية الجاهزة** (`const AVATARS` في `src/core/avatar.js` — `{cfg, bg}`): هي نفسها `AVA_PRESETS` وبتترسم بـ `avaDraw` زي أي أفتار، وليها جسم كامل. ترتيبها محفوظ في بيانات اليوزرز (`userAvatar` 0–7) فماتتغيرش. الرسم (ستايل v2، نوفمبر 2026): كانڤاس عرضه 120، الراس مركزها (60,58)، حد غامق رفيع حوالين كل شكل؛ الـ pose بيحدد التعبير (`cheer` بيضحك، `sad` زعلان للإجابة الغلط).
- **الأفتار اللي المستخدم بيعمله بنفسه** بأداة `#ava-maker` (زي سناب شات). ده اللي ليه جسم كامل.
  - إعداداته `{skin, face, hair, hairC, brows, eyes, eyeC, nose, mouth, beard, glasses, head, headC, extra, top, topC, bottom, bottomC, shoes, bg}`، والاختيارات في `AVA_OPTS`، والألوان في `AVA_SKINS` / `AVA_HAIR_COLORS` / ... / `AVA_BGS`.
  - `avaDraw(cfg, {mode, pose})` بيرسمه. `mode`: `head` أو `body` أو `face` / `outfit` (صور الاختيارات في الأداة). `pose`: `idle` / `cheer` / `wave` / `thumb`.
  - `avaBg(cfg)` بيدّي الخلفية، و`avaFix(cfg)` بيكمّل أي إعدادات ناقصة.
  - `AVA_PRESETS` = الأفتارات الجاهزة ونقط البداية في الأداة. لو مختار الجاهز رقم 2 وفتح الأداة، بيبدأ منه.

**`userAvatar`:** ‎`-1` مااختارش، و`0–7` جاهز، و`99` (`AVA_CUSTOM`) عمله بنفسه والإعدادات في `userAvaCfg` (بتتحفظ في `de_ava_cfg` وبتتزامن كـ `avaCfg`). `myAvaCfg()` بيرجّع الإعدادات لو عمله بنفسه بس. `avaRound()` معناها إنه مختار مرسوم.

**`avaFigure(pose)`:** الأفتار وهو بيتكلم (في المراجعة و`#buddy` وقايمة الدروس)، واقف بجسمه دايماً. الحركات: `idle` · `wave` · `cheer` · `thumb` · `sad`. `AVA_LONG_TOPS` (فستان/جلابية/عباية) بتخفي اختيار "تحت".

**الشبكة (`renderAvaGrid`):** الأفتار اللي عمله بنفسه الأول (لو موجود)، وبعده التمانية الجاهزين، وتحتهم زرار "✨ اعمل الأفتار بتاعك بنفسك".

## الصوت الألماني

- كل الكلام الألماني متسجل مرة واحدة في `audio/<الفولدر>/<key>.mp3`، والقايمة في `audio/index.json` (`{v, keys}`). `tools/build.mjs` بينسخهم لـ `dist/`.
- **الصوت الحالي:** Thorsten من Piper (رخصته CC0)، بيتسجل على الجهاز من غير حساب: `tools/make_audio_piper.py`. البرنامج والصوت في `.claude/tts/` (مش في git).
- **`tools/make_audio.mjs`:** بيعمل قايمة الكلام، وبيسجّل بصوت Seraphina من Azure لو اتوفر مفتاح. المستخدم اختار Seraphina الأول، بس Azure رفض كارته (نوفمبر 2026). لو الكارت اتحل نقدر نسجّل بيها في فولدر `seraphina1`.
- زرار 🐢 (`spkSlowly(fn)`): نفس النطق أبطأ. المتسجل بيتشغل بسرعة `CLIP_SLOW` (0.65) وصوت الجهاز بـ `DEVICE_SLOW`، من غير تسجيل جديد.
- النطق الألماني شغال دايماً. `soundEnabled` (زرار "أصوات الصح والغلط" في حسابي) بيتحكم في `playSfx` بس.
- الآيفون: `navigator.audioSession.type = 'playback'` عشان الصوت يطلع والموبايل صامت، و`clipUnlock` بيفتح عنصر الصوت من أول لمسة حقيقية وبيعيد المحاولة لحد ما ينجح.
- `tzClipPlay(text, onend, fallback)` بيشغّل المقطع. `spk` و`rdSpeak` و`rdPlayFrom` بيجربوه الأول، ولو مش متسجل أو فشل تحميله بيرجعوا لصوت الجهاز (`speechSynthesis`). وأي `speechSynthesis.cancel()` بيوقف المقطع كمان.
- `goTo` بيسكّت الصوت لما الشاشة تتغير، إلا لو `spk` لسه متنادية في نفس اللحظة (`_spkJustStarted`). ده عشان `renderCard(); goTo('s-study');` وأمثالها بينطقوا أول كلمة قبل ما الشاشة تفتح.
- المفتاح `tzClipKey(ttsClean(text))`. `make_audio.mjs` بياخد الدالتين دول من `src/app.js` نفسه (وبيقرا `src/data/`) وبيقرا مصفوفات البيانات، فلو اتضاف مكان جديد بينطق نص من مصدر تاني لازم يتضاف في السكريبت.
- **لما كلمات تتغير:** شغّل `.claude/tts/venv/Scripts/python.exe tools/make_audio_piper.py .claude/tts/voice/de_DE-thorsten-high.onnx`، وهو بيسجّل الجديد بس. `--sample=out.mp3` عينة للسمع، و`--limit=20` كام مقطع للتجربة.
- **الدروس ككرة أرضية (`src/pages/lesson-map.js`):** قايمة الدروس كرة أرضية (canvas، إسقاط orthographic من غير مكتبات) وكل درس في مدينة (`LMAP_CITIES` لكل كورس، مترتبة رحلة خطوطها مابتقطعش بعض، والبداية من القاهرة). الخريطة نفسها في `src/data/world.js` (Natural Earth 1:110m) — **مش في الصفحة**: `lgLoadWorld()` بيحمّلها أول ما الكرة تظهر (`dist/world.js` في النسخة المبنية). جوه الدرس: خريطة شوارع المدينة والأقسام محطات على خط واحد، والأفتار بيمشي للمحطة الجاية لما ترجع بعد ما تخلص قسم (`map_<key>` في localStorage). الشاشات لسه بتبني الكروت العادية و`lessonMap()` بيقراها، فأي كارت جديد بيظهر محطة لوحده. الألوان `--lg-*` و`--lc-*` في `lessons.css` (لايت ودارك).
- **التنقل في الكورسات التانية (التركي والياباني):** كل الدروس على شاشة واحدة `s-course-lesson` (`src/pages/course.js`)، مش شاشات `s-lessonN-cats` بتاعة الألماني. أي زرار رجوع أو "الدرس الجاي" لازم يعدّي على `lessonScreenOf(n)` / `courseOpenLesson(n)`؛ الشاشات الألماني فاضية في الكورسات التانية والمستخدم بيشوف شاشة بيضا. امتحان تحديد المستوى وملخص المستوى بيختفوا لو `FINAL_EXAM` / `SUMMARY_CATS` فاضيين. `sw.js` لازم يحفظ `courses/<id>.js` لكل كورس (الـ build بيرفض لو ناقص).
- **الكورسات التانية:** كل كورس ليه قايمة صوت (`COURSE.audioIndex`، مثلاً `audio/tr/index.json`) و`v` فيها هو الفولدر (`tr/dfki1`). التركي متسجل بصوت `tr_TR-dfki-medium` من Piper: `.claude/tts/venv/Scripts/python.exe tools/make_audio_piper.py .claude/tts/voice/tr_TR-dfki-medium.onnx --course=tr`، والكلام بييجي من `tools/course_phrases.mjs` (الكلمات والأمثلة وجمل القراءة وكلماتها). الياباني بصوت `ja_JP-hi_fi_captain-medium` (المتكلمة 0) بنفس الأمر مع `--course=ja`، ومحتاج `pyopenjtalk-plus` في الـ venv، والكلمة بتتسجل من قرايتها بالكانا (`rd`). صوتين التركي والياباني رخصتهم CC BY-NC-SA 4.0: ينفعوا طول ما الأبلكيشن مجاني، ولازم الكريديت اللي في صفحة حسابي (`voice-credit`).
- **صوتيات الكتاب:** تسجيلات الكتاب نفسها (حوارات وتمارين استماع كاملة، مش كلمات لوحدها) في `audio/<course>/book/<id>.mp3`، وبتشتغل من زرار الكتاب في القراءة (`bookTrackButton`).
- لو اتغير الصوت أو السرعة: غيّر `FOLDER` في السكريبت، عشان الموبايلات ماتفضلش على المقاطع القديمة (`/audio/**` متخزن سنة، والـ SW بيحفظها في كاش `tz-audio`).
- **معاني الكلمات في نصوص القراءة:** الألماني جوه السطر (`tokens`). التركي في `src/data/tr/glosses.js` والياباني في `src/data/ja/glosses-a…g.js`، متخزنة بنص السطر، و`readingGloss()` (في `src/courses.js`) بيحوّلها لـ `tokens: [{t, ar}]` (والياباني `rd` كمان). **لو غيّرت سطر قراءة غيّر مفتاحه في ملف المعاني** — الـ build بيفشل لو سطر من غير معاني أو كلمة من غير معنى (`checkReadingTokens`). نصوص القراءة مفيهاش زرار «اسمع التسجيل من الكتاب» (النص لوحده كفاية)؛ أسئلة الاستماع في اختبار الكتاب لسه فيها التسجيل.
- أسئلة الكتاب: `qar` = ترجمة عربي للجملة تحت السؤال (أسئلة القواعد التركي). الألماني: كل درس فيه مجموعة «كلمات الأسئلة» (`fragenN`) بالكلمات اللي الأسئلة بتستخدمها قبل ما تتدرّس.
- **الأصوات من غير نت (`src/core/offline-audio.js`):** أصوات الدرس بتتحمّل أول ما يتفتح (`oaPrefetchLesson`)، وكل أصوات الكورس + تسجيلات الكتاب بتنزل لوحدها في الخلفية لو النت مش موبايل/توفير بيانات (`oaAutoStart`)، أو من صف «الأصوات من غير نت» في حسابي (`oaTap`، فيه نسبة التحميل). بيطلب `navigator.storage.persist()`. تسجيلات الكتاب (`playBookTrack`) بتتشغّل من blob عشان تشتغل offline وعلى الآيفون.

## الثيم والستايل

- المتغيرات في `:root` (سطر 28 تقريباً)، والوضع الليلي في `html[data-theme="dark"]` (سطر 39 وبعده كذا تصليح). اللي بيبدّل `toggleTheme()` و`applyTheme()`.
- اللون الأساسي بنفسجي (`#6C3BC5` في اللوجو، و`#6366f1` / `#8b5cf6` في الواجهة). كل حاجة RTL، والألماني `direction:ltr`.
- أقسام الـ CSS عليها تعليقات زي `/* HOME */` و`/* ══ حسابي — الداش بورد ══ */` و`/* ══ الأفتار ══ */`.
- اختصارات الكيبورد للاب توب آخر الملف: Space يقلب الكارت، 1–4 يختار إجابة، Enter التالي، Esc رجوع.
- ستايل الكود: تعليقات قصيرة بالمصري، و`vibe()` قبل أي ضغطة، والنصوص اللي في الواجهة بالمصري.
