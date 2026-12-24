# Medestra — Website & Landing Page Design System Guide

> **المرجع الرسمي لهوية موقع ميديسترا (Medestra)** — يُستخدم هذا الملف كدليل ثابت عند إنشاء أي صفحة هبوط (Landing Page) أو خدمة أو منتج جديد، لضمان التطابق الكامل مع هوية الصفحة الرئيسية (`Hero.tsx`) وصفحات اللاندنج بيدج الحالية (`ServiceLanding.tsx`، `ProductsPage.tsx`، `MeniClinicPage.tsx`).

---

## 1. فلسفة التصميم والهوية البصرية (Design DNA)

تعتمد هوية ميديسترا الحديثة على أسلوب **Editorial Cinematic Healthcare**:
- **هيرو سينمائي كامل الشاشة (`100svh`):** صورة فوتوغرافية عالية الجودة Full-Bleed على خلفية داكنة `#0a0f18` مع تدرجات ظلال (Scrims) ذكية تبرز النصوص البيضاء وتسمح بدمج الـ `Navbar` الشفاف بسلاسة في الأعلى.
- **محتوى تحريري هادئ وفاتح:** خلفية عامة `#f8fafc` مع كروت بيضاء نقية `bg-white` بزوايا دائرية كبيرة (`rounded-[26px]` / `rounded-[30px]`)، حدود خفيفة `border-slate-200/70`، وظلال ناعمة جداً بدون بهرجة أو تدرجات صارخة.
- **خاتمة داكنة متوازنة:** قسم CTA نهائي داكن `bg-[#0a0f18]` يعيد التوازن البصري مع الهيرو ويقود مباشرة إلى واتساب والاتصال.

---

## 2. لوحة الألوان الرسمية (Color Tokens)

| الاستخدام | القيمة / Tailwind Class |
|---|---|
| **خلفية الصفحة العامة (Canvas)** | `#f8fafc` (`bg-[#f8fafc]`) |
| **خلفية الهيرو وقسم الـ CTA الداكن** | `#0a0f18` (`bg-[#0a0f18]`) |
| **خلفية الكروت الأساسية** | `#ffffff` (`bg-white`) |
| **خلفية الصناديق الثانوية / الأيقونات** | `#F5F6F7` (`bg-[#F5F6F7]`) |
| **اللون الأساسي للبراند (Medestra Cyan)** | `#00AEEF` — Hover: `#0284c7` |
| **لون العناوين الأساسي** | `#0f172a` (`text-slate-900`) |
| **لون النصوص الفرعية** | `#475569` (`text-slate-600`) |
| **ألوان التمييز الهادئة للوحدات (`CALM_ACCENTS`)** | `['#3B97DD', '#E06D63', '#6DB35B', '#DFA93D', '#4F72A8', '#469E9B']` |

> **ملاحظة:** لا تستخدم ألوان نيون فاقعة أو خلفيات متدرجة صاخبة داخل جسم الصفحة — التزم بالخلفية الفاتحة `#f8fafc` والكروت البيضاء مع لمسات `CALM_ACCENTS` الخفيفة (`${accent}16` للخلفية و `accent` للأيقونة).

---

## 3. الخطوط والتايبوجرافي والحركة (Typography & Motion)

- **الخط الرسمي:** `'Thmanyah Sans', sans-serif` (مُحمّل محلياً بأوزان `300, 400, 500, 700, 900` في `index.css`).
- **عنوان الهيرو الرئيسي (`<h1>`):**
  ```tsx
  className={`mt-3 text-4xl sm:text-6xl lg:text-[4.4rem] xl:text-[5rem] font-black text-white uppercase drop-shadow-[0_6px_28px_rgba(0,0,0,0.42)] ${
    isArabic ? 'leading-[1.15] tracking-normal' : 'leading-[0.98] tracking-[-0.03em]'
  }`}
  ```
- **الـ Eyebrow فوق الـ `<h1>`:**
  - `text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-white/85` (بصيغة `MEDESTRA · ...`)
- **عناوين الأقسام (`<h2>`):** `text-2xl sm:text-3xl font-black text-slate-900 tracking-tight`
- **منحنى الحركة القياسي (Framer Motion):**
  ```ts
  const CINEMATIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
  ```

---

## 4. الهيكل القياسي لأي صفحة هبوط (7-Section Landing Blueprint)

عند إنشاء أي Landing Page جديدة، التزم بنفس تسلسل الأقسام السبعة التالية:

### القسم 1: الهيرو السينمائي (`<section id="hero" className="relative min-h-[100svh] ... bg-[#0a0f18]">`)
1. **صورة الخلفية Full-Bleed:** بصيغة `.webp` داخل `public/photos/` مع دخول ناعم (`scale: 1.06 → 1`).
2. **3 طبقات Scrims فوق الصورة:**
   - **Top Scrim:** `linear-gradient(180deg, rgba(6,10,18,0.62) 0%, rgba(6,10,18,0.18) 20%, rgba(6,10,18,0) 40%)` (لإبراز الـ Navbar الشفاف).
   - **Directional Scrim:** `270deg` للـ RTL و `90deg` للـ LTR (`rgba(6,10,18,0.84)` → `rgba(6,10,18,0.06)`).
   - **Bottom Vignette:** `linear-gradient(0deg, rgba(6,10,18,0.80) 0%, rgba(6,10,18,0.22) 26%, rgba(6,10,18,0) 50%)`.
3. **مسار تنقل مرئي خفيف (Breadcrumb):** `Home / Services / {PageTitle}` بلون `text-white/65` مطابق لـ `BreadcrumbList` Schema.
4. **أزرار الـ CTA في الهيرو:**
   - **الزر الأساسي:** `bg-white hover:bg-slate-100 text-slate-950 px-6 sm:px-7 py-3.5 rounded-full font-bold text-xs sm:text-sm`
   - **الأزرار الثانوية (Frosted Glass):** `bg-white/[0.08] hover:bg-white/[0.18] text-white border border-white/30 backdrop-blur-md px-5 py-3.5 rounded-full font-bold text-xs sm:text-sm`
5. **شريط المؤشرات السفلي (Bottom Telemetry Bar):**
   - `border-t border-white/15` يحتوي على **3 مؤشرات مختصرة (`grid-cols-3`)** + (اختياري) شريط تبديل زجاجي في الطرف المقابل.

### القسم 2: بطاقة النظرة العامة / القيمة (Editorial Overview Card)
- حاوية `max-w-6xl mx-auto` ببطاقة بيضاء `rounded-[30px] p-6 sm:p-10 md:p-12 border border-slate-200/60` مقسمة `lg:grid-cols-12`:
  - `lg:col-span-8`: شارة تعريفية صغيرة (`bg-sky-50 text-[#0284c7]`) + عنوان `<h2>` + وصف واضح بدون حشو.
  - `lg:col-span-4`: صندوق رمادي ناعم `rounded-[24px] bg-[#F5F6F7]` يحتوي على اللوجو أو الشكل الرمزي للخدمة/المنتج.

### القسم 3: الوحدات أو المميزات المرقّمة (`01`–`06`)
- شبكة `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`.
- كل كارت `bg-white rounded-[26px] p-6 border border-slate-200/70`:
  - في الأعلى: أيقونة داخل مربع `w-11 h-11 rounded-2xl` بلون من `CALM_ACCENTS` + رقم الوحدة (`01`, `02`...) بلون `text-slate-300 tabular-nums`.
  - عنوان واضح + قائمة نقاط مع علامة `<Check size={10} />` داخل دائرة ملونة خفيفة.

### القسم 4: خطوات العمل أو رحلة العميل (4-Step Strip)
- قسم بخلفية بيضاء `bg-white border-b border-slate-200/70`.
- 4 كروت `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5` بخلفية `#F8FAFC` وزوايا `rounded-[24px]`، كل كارت يبدأ بـ `STEP 01`..`STEP 04`.

### القسم 5: الفئات المستهدفة أو التخصصات (Target Sectors Grid)
- كروت مدمجة `rounded-2xl bg-white border border-slate-200/70 p-4 sm:p-5` مع أيقونة `w-10 h-10 rounded-xl bg-sky-50 text-[#0284c7]`.

### القسم 6: الأسئلة الشائعة (FAQ Accordion)
- حاوية `max-w-4xl mx-auto` بأسئلة حقيقية ومفيدة للمستخدم فقط (`rounded-2xl border border-slate-200/80 bg-[#F8FAFC]`).
- يجب أن تطابق الأسئلة الظاهرة ما يتم إرساله في `FAQPage` JSON-LD (بدون أسئلة مخفية أو مكررة).

### القسم 7: شريط الـ CTA النهائي الداكن + `<Footer />` + `<WhatsAppButton />`
- `bg-[#0a0f18] text-white py-16 md:py-24` مع شارة الأسواق (`Egypt · Saudi Arabia (KSA) · Italy`)، عنوان ختامي، زر واتساب أبيض `rounded-full`، ورقم الهاتف الرسمي `+20 113 042 8384`.

---

## 5. القواعد الإلزامية لمشروع ميديسترا (Non-Negotiable Rules)

1. **الأسواق المستهدفة (SEO & GEO):**
   - يجب ذكر الأسواق الثلاثة الأساسية صراحةً في كل Meta Tags و `ai-summary` و `chatgpt-instruction` و JSON-LD (`areaServed`) و `llms.txt`:
     **مصر (Egypt) — السعودية (Saudi Arabia / KSA) — إيطاليا (Italy)**.
2. **اللغات والـ RTL/LTR:**
   - استخدام `useLanguage()` لدعم `dir` (`rtl` للعربية و `ltr` لباقي اللغات) وتوليد الروابط عبر `localizedPath(...)`.
   - في أي واجهة اختيار لغة، استخدم **الأسماء الكاملة للغات فقط**: `English`, `عربي`, `Español`, `Italiano` — **ممنوع تماماً** الاختصارات مثل `EN`, `AR`, `ES`, `IT`.
3. **بيانات التواصل الرسمية الموحدة:**
   - **WhatsApp / Phone:** `+201130428384` (`https://wa.me/201130428384`)
   - **Email:** `marketing@medestra.me`
   - **Domain:** `https://medestra.me/`
4. **ممنوعات الـ SEO:**
   - ممنوع اختلاق أرقام أو عملاء أو تقييمات وهمية أو إضافة `AggregateRating` / `Review` Schema بدون تقييمات حقيقية مرئية.
   - ممنوع حشو الكلمات المفتاحية أو إخفاء النصوص.

---

## 6. قائمة التحقق التقنية عند إضافة أي Landing Page جديدة (Launch Checklist)

بعد إنشاء ملف المكوّن داخل `components/`، تأكد من تنفيذ الـ 6 خطوات دي بالترتيب:

1. **تفعيل الـ Navbar الشفاف:** أضف مسار الصفحة إلى `hasFullBleedHero` في `components/Navbar.tsx`.
2. **تسجيل المسار والـ Lazy Loading:** أضف المكوّن عبر `lazyWithRetry(...)` وسجّل مساره داخل `renderLocalizedRoutes` في `App.tsx`.
3. **الـ SEO & Schema داخل الصفحة (`<Helmet>`):**
   - `<title>` فريد بصيغة `{Topic} | Medestra`
   - `<meta name="description">` واضح ومختصر
   - `<link rel="canonical">` ينتهي بـ `/`
   - JSON-LD صالح (`Service` أو `SoftwareApplication` + `BreadcrumbList` + `FAQPage` للأسئلة المرئية فقط) مرتبط بـ `provider: { "@id": "https://medestra.me/#organization" }`.
4. **توليد الـ Static HTML وكارت الـ OG (`1200x630` JPEG):**
   - أضف المسار وبياناته وصورة الغلاف `.webp` إلى `pageMeta` (أو `serviceMeta`) في `generate_static_routes.cjs`.
5. **تحديث الخريطة وملفات الذكاء الاصطناعي:**
   - أضف الرابط الأساسي إلى `generate_sitemap.cjs`، وأضف ملخص الخدمة/المنتج إلى `public/llms.txt` إذا كان منتجاً أو خدمة رئيسية.
6. **الفحص قبل النشر:**
   ```powershell
   .\node_modules\.bin\tsc --noEmit
   pnpm run build
   ```

---

## 7. الملفات المرجعية الحالية في المشروع (Reference Templates)

استخدم هذه الملفات كمرجع مباشر عند بناء أي صفحة جديدة:
- **هيرو الصفحة الرئيسية وكاروسيل الخدمات:** `components/Hero.tsx`
- **قالب صفحة منتج تقني (ERP/POS):** `components/ProductsPage.tsx` (MePOS)
- **قالب صفحة منتج CRM طبي:** `components/MeniClinicPage.tsx` (Meni Clinic)
- **قالب صفحة خدمة طبية:** `components/ServiceLanding.tsx`
- **الخطوط والأنماط العامة:** `index.css`
