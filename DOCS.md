# توثيق مشروع Prime Fiber Ultra

موقع تسويقي لخدمة إنترنت فايبر (Prime Fiber) — واجهة حديثة متعددة اللغات (عربي، عبري، إنجليزي) مع نموذج اشتراك وإرسال الطلبات إلى تيليجرام.

---

## نظرة عامة

| البند | الوصف |
|-------|--------|
| **الاسم** | prime-fiber-ultra |
| **النوع** | SPA (Single Page Application) |
| **اللغات** | العربية (افتراضي)، العبرية، الإنجليزية |
| **الاتجاه** | RTL للعربي والعبري، LTR للإنجليزي |

---

## التقنيات والمكتبات

| التقنية | الاستخدام |
|---------|-----------|
| **React** 19 | واجهة المستخدم |
| **TypeScript** | لغة التطوير |
| **Vite** 6 | أداة البناء والتطوير |
| **Tailwind CSS** (CDN) | التنسيق |
| **Framer Motion** | الحركات والأنيميشن |
| **Lucide React** | الأيقونات |
| **i18next + react-i18next** | الترجمة متعددة اللغات |

---

## هيكل المشروع

```
prime-fiber-ultra/
├── api/
│   └── send-subscribe.js      # دالة سيرفرلس لإرسال طلبات الاشتراك إلى تيليجرام
├── components/
│   ├── Header.tsx             # شريط التنقل + مبدّل اللغة
│   ├── Hero.tsx               # القسم الرئيسي (سرعة، أزرار CTA)
│   ├── Features.tsx           # قسم المميزات (ليش Prime Fiber الأقوى)
│   ├── Plans.tsx              # باقات الفايبر (لايت، بلس، ماكس)
│   ├── RouterShowcase.tsx     # عرض راوتر Prime Fiber WiFi 6
│   ├── Footer.tsx             # التذييل + جهات الاتصال
│   ├── SubscribeModal.tsx     # نموذج الاشتراك (اسم، هاتف، مدينة)
│   ├── FiberAssistant.tsx     # مساعد ذكي (معطّل حالياً)
│   ├── Testimonials.tsx       # آراء العملاء (معطّل حالياً)
│   ├── SpeedTest.tsx          # قياس السرعة
│   └── UsageCalculator.tsx   # حاسبة الاستخدام
├── locales/
│   ├── ar.json                # ترجمة عربية
│   ├── he.json                # ترجمة عبرية
│   └── en.json                # ترجمة إنجليزية
├── App.tsx                    # المكوّن الرئيسي + توجيه RTL/LTR
├── index.tsx                  # نقطة الدخول + تحميل i18n
├── index.html                 # قالب HTML + الخطوط (Tajawal, Heebo, Outfit)
├── i18n.ts                    # إعداد i18next واللغات
├── vite.config.ts             # إعداد Vite (منفذ 3000، alias @)
├── tsconfig.json              # إعداد TypeScript
├── vercel.json                # إعداد النشر على Vercel + مسارات API
├── ecosystem.config.cjs      # إعداد PM2 للتشغيل على البورت 3043
├── .env.example               # مثال لمتغيرات البيئة (تيليجرام)
└── package.json
```

---

## تحسين محركات البحث (SEO)

تم تطبيق تحسينات قوية لـ SEO تشمل:

| العنصر | الوصف |
|--------|--------|
| **Meta أساسية** | `title`، `description`، `keywords`، `robots`، `author`، `theme-color` |
| **Canonical + hreflang** | رابط canonical وروابط بديلة للغات (ar, he, en, x-default) |
| **Open Graph** | og:title, og:description, og:image, og:url, og:locale وبدائل اللغات |
| **Twitter Card** | summary_large_image مع عنوان ووصف وصورة |
| **ترجمة الـ head** | عند تغيير اللغة يتم تحديث `document.title` و meta description و og/twitter ديناميكياً |
| **JSON-LD** | بيانات منظمة: Organization (جهة اتصال، لوجو) و WebSite (لغة الموقع) |
| **sitemap.xml** | في `public/sitemap.xml` مع روابط بديلة للغات (يُنسخ إلى جذر الموقع عند البناء) |
| **robots.txt** | يسمح بكل الوكلاء ويشير إلى Sitemap |
| **ربط اللغة بالرابط** | الدخول عبر `?lang=he` أو `?lang=en` يضبط اللغة تلقائياً (مناسب للمشاركة والـ hreflang) |
| **سمانتيك ووصولية** | `main` مع `id="main"` و `role="main"`، رابط «تخطي للمحتوى الرئيسي»، `aria-label` للتنقل |

**تخصيص النطاق:** جميع الروابط المذكورة (canonical، og:url، sitemap، robots، JSON-LD) تستخدم حالياً `https://primefiber.co.il`. لاستخدام نطاق آخر ابحث عن `primefiber.co.il` في `index.html` و`public/sitemap.xml` و`public/robots.txt` واستبدلها بنطاقك.

**صورة المشاركة (OG):** الافتراضي هو `/prime-fiber-logo.png`. لنتيجة أفضل في فيسبوك/تويتر يُفضّل صورة بأبعاد 1200×630 في الجذر أو تحديث `og:image` و `twitter:image` لمسارها.

---

## التشغيل والتطوير

### المتطلبات

- **Node.js** 18+ (يُفضّل 20+)
- **npm** أو **yarn**

### تثبيت الاعتماديات

```bash
npm install
```

### وضع التطوير (Development)

```bash
npm run dev
```

- يفتح السيرفر على **http://localhost:3000**
- التحديث الفوري (HMR) مفعّل.

### البناء (Production Build)

```bash
npm run build
```

- المخرجات في مجلد **`dist/`**
- يُستخدم هذا المجلد للنشر على Vercel أو لخدمته عبر PM2.

### معاينة البناء محلياً

```bash
npm run preview
```

- يخدم محتوى `dist/` على المنفذ الافتراضي لـ Vite (غالباً 4173).

### التشغيل على البورت 3043 (Production محلي)

```bash
npm run build
npm run start:prod
```

- يخدم `dist/` على **http://localhost:3043**

---

## النشر (Deployment)

### 1) Vercel

- المشروع جاهز للنشر على **Vercel**.
- **Build:** `npm run build`
- **Output:** `dist`
- **Rewrites:** كل المسارات ما عدا `/api/*` تُعاد إلى `index.html` (SPA).

إعداد متغيرات البيئة في Vercel:

- `TELEGRAM_BOT_TOKEN` — توكن البوت
- `TELEGRAM_CHAT_IDS` — قائمة `chat_id` مفصولة بفاصلة

الـ API يعمل عبر **Vercel Serverless Functions**: الملف `api/send-subscribe.js` يُستدعى عند `POST /api/send-subscribe`.

### 2) PM2 (سيرفر خاص)

لتشغيل الموقع كعملية دائمة على بورت 3043:

```bash
npm run build
pm2 start ecosystem.config.cjs
```

أوامر مفيدة:

| الأمر | الوصف |
|-------|--------|
| `pm2 status` | حالة التطبيق |
| `pm2 logs prime-fiber` | عرض السجلات |
| `pm2 restart prime-fiber` | إعادة التشغيل |
| `pm2 stop prime-fiber` | إيقاف |

بعد أي تعديل على الكود:

```bash
npm run build
pm2 restart prime-fiber
```

---

## الترجمة (i18n)

### الإعداد

- **المكتبة:** i18next + react-i18next
- **الملفات:** `locales/ar.json`, `locales/he.json`, `locales/en.json`
- **الإعداد:** `i18n.ts` (اللغة الافتراضية: العربية)

### اللغات المدعومة

| الكود | الاسم | الاتجاه |
|-------|-------|---------|
| `ar` | العربية | RTL |
| `he` | עברית | RTL |
| `en` | English | LTR |

يتم تحديث `document.documentElement.dir` و `lang` تلقائياً عند تغيير اللغة. الخطوط: **Tajawal** (عربي)، **Heebo** (عبري)، **Outfit** (إنجليزي).

### مبدّل اللغة

- في **Header**: أزرار "العربية" | "עברית" | "English" (ديسكتوب + موبايل).

### إضافة أو تعديل نصوص

1. فتح الملف المناسب في `locales/` (مثلاً `ar.json`).
2. تعديل المفتاح المطلوب أو إضافة مفتاح جديد بنفس الهيكل في اللغات الأخرى.
3. في المكوّن: `const { t } = useTranslation();` ثم `t('key.path')` أو `t('key', { var: value })` للقيم الديناميكية.

مثال من الباقات:

```json
"plans": {
  "title": "باقات فايبر حقيقية",
  "uploadReal": "سرعة رفع حقيقية {{upload}} ميجا"
}
```

```ts
t('plans.title')
t('plans.uploadReal', { upload: plan.upload })
```

---

## واجهة API الاشتراك

### Endpoint

- **الرابط:** `POST /api/send-subscribe`
- **الاستخدام:** إرسال بيانات نموذج الاشتراك من الواجهة إلى السيرفر، والسيرفر يرسلها إلى تيليجرام (التوكن لا يظهر في الفرونت).

### الجسم (Request Body)

```json
{
  "planName": "فايبر بلس",
  "name": "الاسم الكامل",
  "phone": "05XXXXXXXX",
  "address": "المدينة أو المنطقة"
}
```

- **planName:** اختياري (إن لم يُحدد يُرسل النص المعادل لـ "لم تحدد" حسب اللغة).
- **name**, **phone** مطلوبان من السيرفر.
- **address** اختياري في المنطق لكن النموذج قد يجعله مطلوباً في الواجهة.

### الأمان

- تعقيم المدخلات: `escapeHtml` وحد أقصى لطول الحقول (مثلاً 200 للاسم، 50 للهاتف، 300 للعنوان).
- التوكن وـ `chat_id` من متغيرات البيئة فقط.

### الاستجابة

- **200:** `{ "success": true }` عند نجاح الإرسال لتيليجرام.
- **400:** بيانات ناقصة (مثلاً اسم أو هاتف).
- **500:** خطأ في إعداد السيرفر (توكن أو chat_id).
- **502:** فشل إرسال الرسالة لتيليجرام.

في الواجهة: نموذج الاشتراك يستدعي هذا الـ API مع **rate limit** (دقيقة بين الطلبات) وعرض رسالة خطأ عند الفشل.

---

## المتغيرات البيئية

### السيرفر (Vercel أو بيئة تشغيل الـ API)

| المتغير | الوصف | مطلوب |
|---------|--------|--------|
| `TELEGRAM_BOT_TOKEN` | توكن بوت تيليجرام | نعم |
| `TELEGRAM_CHAT_IDS` | قائمة chat_id مفصولة بفاصلة | نعم |

### التطوير (اختياري)

- `GEMINI_API_KEY` — إن وُجد يستخدم في إعداد Vite (مثلاً للمساعد الذكي لاحقاً).
- لا توكن تيليجرام في الفرونت؛ الاشتراك يتم عبر `/api/send-subscribe` فقط.

نسخ من `.env.example` إلى `.env.local` للتطوير المحلي (ولا ترفع ملفات `.env` أو `.env.*` إلى Git؛ راجع `.gitignore`).

---

## المكونات الرئيسية

| المكوّن | الوظيفة |
|---------|---------|
| **App** | تجميع الصفحة، شريط التقدم، تعيين `dir`/`lang`، فتح/إغلاق مودال الاشتراك وتمرير اسم الباقة |
| **Header** | تنقل (الرئيسية، المميزات، باقاتنا)، مبدّل اللغة، زر اشترك الآن |
| **Hero** | عنوان رئيسي، عداد سرعة تفاعلي، أزرار "اشترك الآن" و "المزيد" (تمرير إلى الباقات والمميزات) |
| **Features** | قسم "ليش Prime Fiber هي الأقوى؟" مع شبكة مميزات (أيقونة + عنوان + وصف) |
| **Plans** | ثلاث باقات (لايت 300، بلس 500، ماكس 1000) مع السعر والمميزات وزر الاشتراك |
| **RouterShowcase** | عرض راوتر Prime Fiber WiFi 6 ومواصفاته (2.5G، WiFi 6، أمان وتحكم، إلخ) |
| **Footer** | شعار، هاتف (*8271)، بريد (info@primefiber.co.il)، حقوق النشر |
| **SubscribeModal** | نموذج (اسم، هاتف، مدينة/منطقة) مع إرسال إلى `/api/send-subscribe` ورسالة نجاح/خطأ |

مكوّنات معطّلة حاليماً في الـ App: **Testimonials**، **FiberAssistant**، وقسم CTA الأخير.

---

## أوامر npm

| الأمر | الوصف |
|-------|--------|
| `npm run dev` | سيرفر تطوير على المنفذ 3000 |
| `npm run build` | بناء إنتاج في `dist/` |
| `npm run preview` | معاينة محتوى `dist/` |
| `npm run start:prod` | خدمة `dist/` على البورت 3043 |

---

## ملاحظات إضافية

- **الشعار والصور:** تأكد من وجود الملفات المطلوبة في `public/` (مثل `prime-fiber-logo.png`, `routerprem.png`) عند البناء والنشر.
- **الـ API على Vercel:** مسار `api/send-subscribe.js` يتحول تلقائياً إلى Serverless Function تحت `/api/send-subscribe`.
- **RTL/LTR:** يتم التعامل معه في `App.tsx` و`i18n`؛ لا حاجة لتعديل يدوي في كل مكوّن عند إضافة لغة جديدة بنفس المنطق.

إذا أردت توسيع التوثيق (مثلاً قسم اختبارات، أو دليل مساهم)، يمكن إضافته كأقسام إضافية في نفس الملف أو في ملفات منفصلة.
