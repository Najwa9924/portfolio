# Najwa Alnerabiah — Bilingual Portfolio (EN / AR)

Static site: HTML, CSS and JavaScript. No build step, no dependencies.

## قبل النشر (مهم)
1. انسخي `Najwa.png` ومجلد `assets/images/projects/dream-party/` من مشروعك الحالي إلى هذا المجلد.
2. ضعي سيرتيك بهذين الاسمين بالضبط (دون الملفين لن يعمل زرا التحميل):
   - `assets/cv/Najwa-Alnerabiah-CV-EN.pdf`
   - `assets/cv/Najwa-Alnerabiah-CV-AR.pdf`
3. LinkedIn: ابحثي عن `YOUR-PROFILE` في `index.html` (موضعان)، ضعي رابطك وأزيلي علامتي التعليق.

## التشغيل محلياً
افتحي `index.html` مباشرة، أو من داخل المجلد:

    python -m http.server 8000

ثم افتحي http://localhost:8000

## النشر
- **GitHub Pages:** ارفعي محتويات المجلد إلى مستودع، ثم Settings → Pages → Deploy from a branch → `main` / `(root)`.
  إذا كان اسم المستودع `Najwa9924.github.io` يصبح الرابط https://najwa9924.github.io
- **Netlify:** اسحبي المجلد إلى https://app.netlify.com/drop
- **Vercel:** نفّذي `npx vercel --prod` داخل المجلد.

أسماء الملفات حساسة لحالة الأحرف على الخادم (`Najwa.png` وليس `najwa.png`).

## رابط بلغة محددة
- للشركات الأجنبية: `https://your-site/?lang=en`
- للعربية: `https://your-site/?lang=ar`

اللغة الافتراضية للزائر الجديد هي الإنكليزية، ويُحفظ اختياره في `localStorage`.

## التعديل
| ماذا | أين |
|---|---|
| نصوص الواجهة باللغتين | `translations.js` (وعدّلي النص الإنكليزي المقابل في `index.html`) |
| دراسات الحالة | `projects-data.js` بصيغة `{ ar: "...", en: "..." }` |
| الألوان | المتغيرات أعلى `style.css` |

لإضافة نص جديد: أضيفي المفتاح في `en` و`ar`، ثم `data-i18n="المفتاح"` على العنصر.

## بعد معرفة رابط الموقع (اختياري، لتحسين SEO والمشاركة)
أضيفي داخل `<head>` في `index.html`:

    <link rel="canonical" href="https://your-site/" />
    <meta property="og:url" content="https://your-site/" />
    <meta property="og:image" content="https://your-site/Najwa.png" />
