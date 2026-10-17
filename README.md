# Traumziel

تطبيق ويب لتعلم الألماني (المستوى A1) — بيشتغل على الموبايل واللاب توب، وينفع يتنزل كأبلكيشن (Add to Home Screen)، وبيشتغل من غير نت بعد أول فتحة.

## الملفات

| الملف | وظيفته |
|---|---|
| `index.html` | التطبيق كله (الدروس، الاختبارات، الشاشات) |
| `cloud.js` | تسجيل الدخول ومزامنة التقدم مع Firebase |
| `firebase-config.js` | إعدادات مشروع Firebase (بتتحط مرة واحدة) |
| `firestore.rules` | قواعد الحماية: كل مستخدم يشوف بياناته هو بس |
| `sw.js` | الشغل من غير نت + رسالة "فيه نسخة جديدة" |
| `manifest.webmanifest` + `icons/` | اسم وأيقونات التطبيق لما يتنزل على الموبايل |
| `privacy.html` | سياسة الخصوصية |
| `vercel.json` + `tools/build.mjs` | إعدادات النشر — كل نشر بياخد رقم إصدار جديد لوحده |
| `tools/` | أدوات الاختبار (smoke.js بيلف على التطبيق كله ويطلع الأخطاء) |

## تشغيله على جهازك

```bash
python -m http.server 8766
```

وافتح http://localhost:8766

## إزاي ننزل تحديث

1. نعدّل الملفات (مع Claude أو بإيدك).
2. نرفع التعديل:
   ```bash
   git add -A
   git commit -m "وصف التعديل"
   git push
   ```
3. Vercel بينشر لوحده خلال دقيقة على نفس الرابط.
4. أي حد فاتح التطبيق هيظهرله: **"فيه نسخة جديدة من Traumziel — حدّث دلوقتي"**.

## الإعداد لأول مرة

### 1) Firebase (الحسابات والمزامنة)

1. ادخل https://console.firebase.google.com بحساب Google بتاعك ← **Add project** ← اسمه `traumziel` (Google Analytics مش لازم).
2. **Build ← Authentication ← Get started** ← فعّل **Google** و **Email/Password**.
3. **Build ← Firestore Database ← Create database** ← Production mode ← اختار مكان قريب (مثلاً `eur3` أو `europe-west`).
4. في Firestore ← تبويب **Rules** ← امسح اللي فيه والصق محتوى ملف `firestore.rules` ← **Publish**.
5. **Project settings (⚙️) ← Your apps ← Web (`</>`)** ← سمّيه Traumziel ← هيطلعلك `firebaseConfig` ← انسخه وحطه في `firebase-config.js` (أو ابعته لـ Claude).
6. **Authentication ← Settings ← Authorized domains ← Add domain** ← ضيف رابط Vercel (مثلاً `traumziel.vercel.app`).

### 2) Vercel (الاستضافة)

1. ادخل https://vercel.com ← **Continue with GitHub**.
2. **Add New… ← Project** ← اختار الـ repo اسمه `traumziel` ← **Import**.
3. سيب الإعدادات زي ما هي (هي متظبطة في `vercel.json`) ← **Deploy**.
4. الرابط هيبقى `traumziel.vercel.app` (لو الاسم متاح) — ممكن تغيّره من **Settings ← Domains**.

## عدد المستخدمين

Firebase Console ← **Authentication ← Users**: كل الناس اللي عملت حساب.
Firestore ← `users`: تقدم كل مستخدم (الاسم، الـ XP، عدد الكلمات).
