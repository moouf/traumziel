# Traumziel

تطبيق ويب لتعلم الألماني (المستوى A1) — بيشتغل على الموبايل واللاب توب، وينفع يتنزل كأبلكيشن (Add to Home Screen)، وبيشتغل من غير نت بعد أول فتحة.

**الرابط:** https://traumziel.web.app

## الملفات

| الملف | وظيفته |
|---|---|
| `index.html` | شكل كل الشاشات (HTML بس) |
| `src/app.js` | كود التطبيق |
| `src/data/` | بيانات الدروس: ملف لكل درس (كلمات، أسئلة، قراءة، قواعد) |
| `src/styles/` | الستايل والخطوط |
| `cloud.js` | تسجيل الدخول ومزامنة التقدم مع Firebase |
| `firebase-config.js` | إعدادات مشروع Firebase |
| `firestore.rules` | قواعد الحماية: كل مستخدم يشوف بياناته هو بس، ما عدا الاسم والأفتار والنقط في جزء المنافسة (بتتنشر مع الموقع) |
| `sw.js` | الشغل من غير نت + التحديث التلقائي |
| `audio/` + `tools/make_audio_piper.py` | الصوت الألماني المتسجل (Thorsten) والسكريبت اللي بيسجّله |
| `manifest.webmanifest` + `icons/` | اسم وأيقونات التطبيق لما يتنزل على الموبايل |
| `privacy.html` | سياسة الخصوصية |
| `firebase.json` + `.firebaserc` | إعدادات الاستضافة على Firebase Hosting |
| `tools/build.mjs` | بيجمع ملفات `src` ويضغطها في فولدر `dist` للنشر — كل نشر بياخد رقم إصدار جديد لوحده. محتاج `npm install` مرة واحدة |
| `_headers` / `vercel.json` | نفس الإعدادات لو حبينا ننقل على Cloudflare Pages أو Vercel في يوم |
| `tools/` | أدوات الاختبار (smoke.js بيلف على التطبيق كله ويطلع الأخطاء) |

## تشغيله على جهازك

```bash
python -m http.server 8766
```

وافتح http://localhost:8766

## إزاي ننزل تحديث

1. نعدّل الملفات (مع Claude أو بإيدك).
2. نحفظ التعديل في git ونرفعه على GitHub (نسخة احتياطية):
   ```bash
   git add -A
   git commit -m "وصف التعديل"
   git push
   ```
3. ننشر على نفس الرابط (Claude يقدر يعملها):
   ```bash
   firebase deploy --only hosting,firestore:rules
   ```
4. التحديث بيوصل للناس لوحده من غير ما نسألهم: أي حد يفتح التطبيق بياخد آخر نسخة على طول. ولو كان فاتحه أصلاً، النسخة الجديدة بتنزل وهو في الرئيسية أو لما يقفل التطبيق — وأبداً مش في نص اختبار.

> أداة `firebase` متسطبة ومسجّل دخولك فيها على الجهاز ده. على جهاز تاني: `npm install -g firebase-tools` وبعدين `firebase login`.

## إعدادات Firebase (اتعملت مرة واحدة)

- **Authentication ← Sign-in method:** Google + Email/Password مفعّلين.
- **Authentication ← Settings ← Authorized domains:** `traumziel.web.app` (موجود لوحده) + أي دومين جديد نضيفه.
- **Firestore Database:** متعمل، والقواعد بتتنشر من `firestore.rules` مع كل `firebase deploy`.

## الحدود المجانية

- **Hosting:** حوالي 10GB في الشهر ≈ 12 ألف مستخدم جديد (اللي بيرجع بيفتح من الجهاز تقريباً من غير ما يحمّل حاجة).
- **Firestore:** 50 ألف قراءة و20 ألف كتابة في اليوم. كل فتحة لجزء المنافسة حوالي 12 قراءة (ومتخزنة دقيقتين).
- لو كبرنا: نفعّل خطة Blaze (بتدفع على اللي زاد بس) أو ننقل الاستضافة على Cloudflare Pages (المشروع جاهز).

## عدد المستخدمين

Firebase Console ← **Authentication ← Users**: كل الناس اللي عملت حساب.
Firestore ← `users`: تقدم كل مستخدم (الاسم، الـ XP، عدد الكلمات).
