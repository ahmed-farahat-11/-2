import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import {
  ShieldCheck,
  Search,
  ListChecks,
  Check,
  ArrowUpRight,
  Lock,
  LogOut,
  RotateCcw,
  Copy,
  CheckCircle2,
  Lightbulb,
  BookOpenCheck,
  Target,
  LayoutList,
  Link2,
  Code2,
  AlertCircle,
  ClipboardCheck,
} from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import ArticlePolicyEvaluator from './ArticlePolicyEvaluator';
import { useLanguage, localizePath, type Language } from '../LanguageContext';

const CINEMATIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const CALM_ACCENTS = ['#3B97DD', '#E06D63', '#DFA93D', '#6DB35B', '#4F72A8'];
const CHECKLIST_STORAGE_KEY = 'medestra_seo_playbook_checks_v2';
const AUTH_STORAGE_KEY = 'medestra_seo_playbook_google_user_v1';

// Public OAuth 2.0 Web Client ID for Google Identity Services
const GOOGLE_CLIENT_ID =
  (import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined)?.trim() ||
  '23833924659-l653og3ubfr7rul5cdqudlfqmjmda559.apps.googleusercontent.com';

const ALLOWED_EMAILS = ['rewannagy311@gmail.com', 'doc.mahmoud.hussein@gmail.com'];

const isAuthorizedEmail = (email?: string): boolean => {
  if (!email) return false;
  return ALLOWED_EMAILS.includes(email.trim().toLowerCase());
};

interface GoogleUserProfile {
  name: string;
  email: string;
  picture?: string;
  sub: string;
}

interface PlaybookTip {
  id: string;
  keywords: string;
  title_en: string;
  title_ar: string;
  body_en: string;
  body_ar: string;
  sourceUrl: string;
  sourceLabel: string;
  doExample_en: string;
  dontExample_en: string;
  doExample_ar: string;
  dontExample_ar: string;
}

interface PlaybookStage {
  id: string;
  number: string;
  accent: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  badge_en: string;
  badge_ar: string;
  title_en: string;
  title_ar: string;
  subtitle_en: string;
  subtitle_ar: string;
  tips: PlaybookTip[];
}

const PLAYBOOK_STAGES: PlaybookStage[] = [
  {
    id: 'stage-1',
    number: '01',
    accent: CALM_ACCENTS[0],
    icon: ShieldCheck,
    badge_en: 'High Priority · YMYL',
    badge_ar: 'أولوية قصوى · YMYL',
    title_en: 'People-First Content & Medical E-E-A-T',
    title_ar: 'محتوى للإنسان أولاً ومعايير E-E-A-T الطبية',
    subtitle_en:
      'Healthcare & medical articles fall under Google’s strict YMYL (Your Money or Your Life) standards.',
    subtitle_ar:
      'المقالات الطبية والصحية تخضع لأعلى معايير الجودة والثقة في جوجل (YMYL) لأنها تؤثر على صحة المريض.',
    tips: [
      {
        id: '1.1',
        keywords: 'people first helpful content human readers clinical insight',
        title_en: 'Write for patients & clinicians first, algorithms second',
        title_ar: 'اكتب للمريض والطبيب أولاً وليس لخوارزميات البحث',
        body_en:
          'Ensure every Medestra article solves a genuine patient or practitioner question with original clinical insight rather than summarizing top-ranking pages.',
        body_ar:
          'تأكد أن كل مقال في ميديسترا يجيب عن سؤال حقيقي للمريض أو الطبيب برؤية طبية وتسويقية أصيلة، وليس مجرد إعادة صياغة لأول 3 نتائج في جوجل.',
        sourceUrl: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content',
        sourceLabel: 'Google Search Central: Creating Helpful, Reliable, People-First Content',
        doExample_en: 'Explain step-by-step post-implant dental care timelines with warning signs that require calling the clinic.',
        dontExample_en: 'Rewrite a generic 500-word definition of "dental implants" stuffed with "best dentist" phrases.',
        doExample_ar: 'اشرح جدول العناية بعد زراعة الأسنان مع علامات الخطر التي تستدعي مراجعة الطبيب فوراً.',
        dontExample_ar: 'إعادة كتابة تعريف عام لـ 500 كلمة عن زراعة الأسنان مع حشو كلمة "أفضل دكتور".',
      },
      {
        id: '1.2',
        keywords: 'eeat author bio credentials medical reviewer doctor pharmacist',
        title_en: 'Attach verified author & medical reviewer bylines',
        title_ar: 'أضف اسم الكاتب والمراجع الطبي ببيانات موثقة',
        body_en:
          'Display clear author credentials, clinical specialization, and a “Medically Reviewed By” badge linked to an authoritative bio page to satisfy E-E-A-T.',
        body_ar:
          'اعرض تخصص الكاتب ومؤهلاته العلمية وشارة "مراجعة طبية بواسطة" مرتبطة بصفحة تعريف موثوقة لتحقيق معايير الخبرة والثقة (E-E-A-T).',
        sourceUrl: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content#eat',
        sourceLabel: 'Google Search Central: E-E-A-T & Quality Rater Guidelines',
        doExample_en: 'Written by Dr. Mahmoud Hussein (Pharmacist & Healthcare Growth Strategist) · Reviewed Apr 2026.',
        dontExample_en: 'Published by "Admin" or "Medestra Team" with zero clinical credentials or review date.',
        doExample_ar: 'بقلم د. محمود حسين (صيدلي وخبير نمو الرعاية الصحية) · تمّت المراجعة العلمية.',
        dontExample_ar: 'نشر المقال باسم "Admin" أو "فريق التحرير" بدون أي صفة طبية أو تاريخ مراجعة.',
      },
      {
        id: '1.3',
        keywords: 'citations peer reviewed pubmed who clinical evidence sources trust',
        title_en: 'Cite peer-reviewed medical literature & official bodies',
        title_ar: 'استشهد بمصادر طبية محكّمة وهيئات صحية رسمية',
        body_en:
          'Back clinical claims, dosages, and statistics with outbound links to PubMed, WHO, CDC, or peer-reviewed journals, and include a visible “Last Updated” date.',
        body_ar:
          'ادعم أي معلومة سريرية أو نسبة أو جرعة بروابط مباشرة لـ PubMed أو WHO أو CDC أو دوريات طبية محكّمة، مع إظهار تاريخ آخر تحديث بوضوح.',
        sourceUrl: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content#who-how-why',
        sourceLabel: 'Google Search Central: Assessing Who, How, and Why Content Was Created',
        doExample_en: 'Link directly to a 2025 PubMed meta-analysis and display "Last Medically Updated: Dec 2026".',
        dontExample_en: 'Claim "Studies prove 95% success rate" with no citation or publication year.',
        doExample_ar: 'ربط النسبة المذكورة بدراسة موثقة على PubMed مع إظهار تاريخ آخر تحديث للمقال.',
        dontExample_ar: 'كتابة "أثبتت الدراسات نجاحاً بنسبة 95%" بدون أي مصدر أو سنة نشر.',
      },
    ],
  },
  {
    id: 'stage-2',
    number: '02',
    accent: CALM_ACCENTS[1],
    icon: Target,
    badge_en: 'Search Essentials',
    badge_ar: 'أساسيات البحث',
    title_en: 'Keyword Research & Search Intent Alignment',
    title_ar: 'اختيار الكلمات المفتاحية ومطابقة نية البحث',
    subtitle_en:
      'Match exact user expectations without triggering spam or keyword-stuffing filters.',
    subtitle_ar:
      'طابق ما يبحث عنه المريض أو العميل بدقة دون الوقوع في فخ حشو الكلمات أو الصفحات المكررة.',
    tips: [
      {
        id: '2.1',
        keywords: 'search intent informational transactional commercial medical diagnosis',
        title_en: 'Map every topic to primary Search Intent before drafting',
        title_ar: 'حدّد نية البحث (Search Intent) قبل كتابة أول سطر',
        body_en:
          'Separate educational queries (“symptoms of…”) from service/product queries (“book diagnostic scan…”) so each page satisfies one clear intent completely.',
        body_ar:
          'افصل بين البحث التثقيفي ("أعراض نقص...") والبحث الحجزي/التجاري ("حجز أشعة / سعر...") حتى يخدم كل رابط نية بحث واضحة ومحددة.',
        sourceUrl: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide#understand-your-users',
        sourceLabel: 'Google SEO Starter Guide: Anticipate User Search Terms & Intent',
        doExample_en: 'Educational guide answers symptoms & prevention, then links naturally to the clinic booking page.',
        dontExample_en: 'Mix a 2,000-word pathology textbook inside a "Book Appointment Now" landing page.',
        doExample_ar: 'مقال تثقيفي يشرح الأعراض والوقاية ثم يوجّه القارئ طبيعياً لصفحة حجز الخدمة.',
        dontExample_ar: 'حشر مقالة أكاديمية طويلة داخل صفحة مخصصة لحجز الكشف السريع.',
      },
      {
        id: '2.2',
        keywords: 'keyword stuffing spam policy natural language synonyms semantic',
        title_en: 'Eliminate keyword stuffing & unnatural repetition',
        title_ar: 'تجنّب حشو الكلمات المفتاحية والتكرار المصطنع',
        body_en:
          'Place the primary keyword naturally in the H1, first 100 words, and 1–2 subheadings, then rely on natural clinical synonyms and semantic entities.',
        body_ar:
          'ضع الكلمة الأساسية بسلاسة في عنوان H1 وأول 100 كلمة وعنوان فرعي أو اثنين، ثم استخدم المرادفات الطبية الطبيعية والكيانات المرتبطة.',
        sourceUrl: 'https://developers.google.com/search/docs/essentials/spam-policies#keyword-stuffing',
        sourceLabel: 'Google Search Spam Policies: Keyword Stuffing Rules',
        doExample_en: 'Use "medical SEO for clinics" naturally alongside related terms like local pack, patient trust, and EMR.',
        dontExample_en: 'Repeat "medical marketing agency Riyadh" 18 times in one paragraph and footer.',
        doExample_ar: 'استخدام المصطلح الرئيسي بسلاسة مع مفاهيم مرتبطة مثل ثقة المريض وظهور خرائط جوجل.',
        dontExample_ar: 'تكرار "شركة تسويق طبي في الرياض" 15 مرة في فقرة واحدة.',
      },
      {
        id: '2.3',
        keywords: 'scaled content abuse ai generated quality original value',
        title_en: 'Avoid scaled, templated, or unedited AI filler',
        title_ar: 'امنع المحتوى المكرر أو المولّد آلياً بلا قيمة حقيقية',
        body_en:
          'Never publish mass-produced location or condition pages with thin variable swaps—every Medestra URL must add unique clinical value.',
        body_ar:
          'لا تنشر أبداً عشرات الصفحات المتطابقة بتغيير اسم المدينة فقط (Egypt / KSA / Italy) — كل صفحة في ميديسترا يجب أن تقدم قيمة وسياقاً فريداً.',
        sourceUrl: 'https://developers.google.com/search/docs/essentials/spam-policies#scaled-content',
        sourceLabel: 'Google Search Spam Policies: Scaled Content Abuse',
        doExample_en: 'Tailor Saudi MOH compliance vs. Italian GDPR healthcare rules with distinct regional insights.',
        dontExample_en: 'Clone the exact same article 20 times and swap only the city name in H1.',
        doExample_ar: 'توضيح الفروق الحقيقية بين ضوابط الإعلان الطبي في السعودية وإيطاليا ومصر في محتوى متفرد.',
        dontExample_ar: 'نسخ نفس المقال 20 مرة وتغيير اسم المدينة فقط في العنوان.',
      },
    ],
  },
  {
    id: 'stage-3',
    number: '03',
    accent: CALM_ACCENTS[2],
    icon: LayoutList,
    badge_en: 'SERP Appearance',
    badge_ar: 'الظهور في نتائج البحث',
    title_en: 'On-Page Structure, Titles & Meta Descriptions',
    title_ar: 'هيكلة الصفحة والعناوين والوصف التعريفي',
    subtitle_en: 'Craft scannable headings, clean URLs, and click-worthy SERP snippets.',
    subtitle_ar: 'صمّم عناوين قابلة للمسح السريع وروابط نظيفة ومقتطفات بحث تجذب النقرات.',
    tips: [
      {
        id: '3.1',
        keywords: 'title tag link 55 60 characters serp click through rate',
        title_en: 'Write concise, accurate <title> tags (50–60 chars)',
        title_ar: 'اكتب وسم <title> دقيق ومختصر (50–60 حرفاً)',
        body_en:
          'Front-load the core topic, avoid boilerplate repetition across pages, and match the page’s H1 so Google doesn’t rewrite your title link.',
        body_ar:
          'ابدأ بالموضوع الأساسي، وتجنّب العبارات المكررة في كل الصفحات، واجعل العنوان متوافقاً مع الـ H1 حتى لا يعيد جوجل كتابته.',
        sourceUrl: 'https://developers.google.com/search/docs/appearance/title-link',
        sourceLabel: 'Google Search Central: Best Practices for Title Links',
        doExample_en: 'Medical SEO for Clinics in KSA & Egypt | Medestra',
        dontExample_en: 'Home - Best Medical Marketing Digital Agency Services SEO Ads | Medestra Official Website 2026',
        doExample_ar: 'السيو الطبي للعيادات في السعودية ومصر | Medestra',
        dontExample_ar: 'الرئيسية - أفضل شركة تسويق طبي إلكتروني سيو إعلانات سوشيال | ميديسترا 2026',
      },
      {
        id: '3.2',
        keywords: 'meta description snippet summary 150 160 characters',
        title_en: 'Craft unique, informative Meta Descriptions (140–155 chars)',
        title_ar: 'اكتب Meta Description فريدة ومقنعة (140–155 حرفاً)',
        body_en:
          'Summarize the exact clinical takeaway or patient benefit of the article—never duplicate meta descriptions across Medestra URLs.',
        body_ar:
          'لخّص الفائدة الفعلية للقارئ أو المريض في جملة واضحة، ولا تكرر نفس الـ Meta Description في أكثر من رابط.',
        sourceUrl: 'https://developers.google.com/search/docs/appearance/snippet',
        sourceLabel: 'Google Search Central: Meta Descriptions & Search Snippets',
        doExample_en: 'Learn how polyclinics cut patient no-shows by 40% with WhatsApp CRM, local SEO, and E-E-A-T content.',
        dontExample_en: 'Medestra is a digital marketing agency. Contact us today for services.',
        doExample_ar: 'تعرّف على خطوات مضاعفة حجوزات العيادة عبر السيو المحلي والمحتوى الطبي الموثوق وإدارة WhatsApp CRM.',
        dontExample_ar: 'ميديسترا شركة تسويق رقمي. تواصل معنا الآن للحصول على خدماتنا.',
      },
      {
        id: '3.3',
        keywords: 'headings h1 h2 h3 hierarchy scannable bullet points url slug',
        title_en: 'Enforce strict H1 → H2 → H3 hierarchy & clean hyphenated URLs',
        title_ar: 'التزم بتسلسل H1 → H2 → H3 وروابط نظيفة بالشرطة (-)',
        body_en:
          'Use one H1 per article, structure H2s around key sub-questions, and keep URL slugs short and readable (e.g., /blog/medical-seo-clinics/).',
        body_ar:
          'استخدم H1 واحد فقط في الصفحة، وقسّم الـ H2 على هيئة أسئلة وإجابات واضحة، وحافظ على رابط URL قصير ومقروء.',
        sourceUrl: 'https://developers.google.com/search/docs/crawling-indexing/url-structure',
        sourceLabel: 'Google Search Central: URL Structure Best Practices',
        doExample_en: '/blog/double-dental-clinic-revenue-meta-ads/ with H1 → H2 → H3 outline.',
        dontExample_en: '/page?id=482&cat=med_marketing_post_final_v2 with three H1 tags.',
        doExample_ar: '/blog/double-dental-clinic-revenue-meta-ads/ مع تسلسل هرمي منظم.',
        dontExample_ar: '/page?id=482&cat=final_v2 مع وجود أكثر من وسم H1 في نفس الصفحة.',
      },
    ],
  },
  {
    id: 'stage-4',
    number: '04',
    accent: CALM_ACCENTS[3],
    icon: Link2,
    badge_en: 'Architecture & UX',
    badge_ar: 'البنية وتجربة المستخدم',
    title_en: 'Internal Linking, Anchor Text & Media Optimization',
    title_ar: 'الربط الداخلي ونصوص الروابط وتحسين الوسائط',
    subtitle_en: 'Strengthen site architecture, accessibility, and Core Web Vitals speed.',
    subtitle_ar: 'قوّي الترابط الدلالي بين صفحات الموقع وحافظ على سرعة التحميل وتجربة الموبايل.',
    tips: [
      {
        id: '4.1',
        keywords: 'internal links anchor text descriptive crawlable topic cluster',
        title_en: 'Use descriptive anchor text for internal links (never “click here”)',
        title_ar: 'استخدم نص رابط وصفي للربط الداخلي (ولا تستخدم "اضغط هنا")',
        body_en:
          'Link contextually to 3–5 related Medestra articles or service pages using natural phrases that tell both readers and crawlers what the target page covers.',
        body_ar:
          'اربط كل مقال بـ 3 إلى 5 صفحات خدمات أو مقالات ذات صلة بنصوص طبيعية تشرح للقارئ ومحرك البحث محتوى الصفحة المستهدفة.',
        sourceUrl: 'https://developers.google.com/search/docs/crawling-indexing/links-crawlable',
        sourceLabel: 'Google Search Central: Links Best Practices & Anchor Text',
        doExample_en: 'Explore how <a href="/meni-clinic/">Meni Clinic CRM automates waiting lounge flow</a>.',
        dontExample_en: 'For clinic software, <a href="/meni-clinic/">click here</a>.',
        doExample_ar: 'تعرّف على دور نظام <a href="/meni-clinic/">Meni Clinic في تنظيم صالة انتظار العيادة</a>.',
        dontExample_ar: 'للاطلاع على نظام العيادات <a href="/meni-clinic/">اضغط هنا</a>.',
      },
      {
        id: '4.2',
        keywords: 'image alt text accessibility medical diagram filename webp',
        title_en: 'Write descriptive alt attributes & meaningful image filenames',
        title_ar: 'اكتب وصف alt دقيق وأسماء ملفات صور مفهومة',
        body_en:
          'Name files descriptively (e.g., clinic-patient-journey-diagram.webp) and write concise alt text explaining medical charts or visuals without stuffing keywords.',
        body_ar:
          'سمِّ ملفات الصور بأسماء واضحة بصيغة WebP واكتب نص alt يصف ما يظهر في الصورة فعلياً دون حشو كلمات مفتاحية.',
        sourceUrl: 'https://developers.google.com/search/docs/appearance/google-images',
        sourceLabel: 'Google Search Central: Image SEO Best Practices',
        doExample_en: 'alt="Pharmacist reviewing FEFO expiry alerts inside MePOS pharmacy POS dashboard"',
        dontExample_en: 'alt="best pharmacy pos system egypt saudi arabia italy buy now" (IMG_4920.png)',
        doExample_ar: 'alt="صيدلي يراجع تنبيهات صلاحية الأدوية على شاشة نظام MePOS"',
        dontExample_ar: 'alt="أفضل سيستم صيدليات مصر السعودية إيطاليا رخيص" (IMG_4920.png)',
      },
      {
        id: '4.3',
        keywords: 'core web vitals page experience speed cls lcp inp compression',
        title_en: 'Compress images & protect Core Web Vitals (LCP, INP, CLS)',
        title_ar: 'اضغط الصور وحافظ على مؤشرات Core Web Vitals',
        body_en:
          'Convert article graphics to WebP/AVIF under 150 KB and set explicit width/height attributes so medical diagrams never cause layout shifts while loading.',
        body_ar:
          'حوّل صور المقالات إلى WebP بحجم مناسب وحدّد أبعاد width/height دائماً لمنع اهتزاز الصفحة (CLS) وتسريع الظهور الأول (LCP).',
        sourceUrl: 'https://developers.google.com/search/docs/appearance/core-web-vitals',
        sourceLabel: 'Google Search Central: Core Web Vitals & Page Experience',
        doExample_en: 'WebP hero with width={1600} height={900} + fetchPriority="high", below-fold lazy loaded.',
        dontExample_en: 'Uncompressed 4.5 MB PNG embedded without width or height attributes.',
        doExample_ar: 'صورة WebP مضغوطة بأبعاد محددة وتحميل ذكي (lazy) للصور السفلية.',
        dontExample_ar: 'رفع صورة PNG بحجم 4 ميجابايت بدون تحديد أبعادها.',
      },
    ],
  },
  {
    id: 'stage-5',
    number: '05',
    accent: CALM_ACCENTS[4],
    icon: Code2,
    badge_en: 'Technical Finish',
    badge_ar: 'اللمسة التقنية النهائية',
    title_en: 'Structured Data (Schema) & Pre-Publish QA',
    title_ar: 'البيانات المهيكلة (Schema) وفحص ما قبل النشر',
    subtitle_en: 'Help Google & AI engines verify authorship, publish dates, and indexing eligibility.',
    subtitle_ar: 'تأكد من صحة الـ JSON-LD والكانونيكال وجاهزية الصفحة للأرشفة على الجوال.',
    tips: [
      {
        id: '5.1',
        keywords: 'schema structured data json ld article author datepublished',
        title_en: 'Validate Article / MedicalWebPage / Service JSON-LD Schema',
        title_ar: 'تحقق من صحة JSON-LD Schema وتطابقها مع النص الظاهر',
        body_en:
          'Ensure headline, author (with profile URL), datePublished, and dateModified match the visible text on the page—never add unverified ratings.',
        body_ar:
          'تأكد أن العنوان واسم الكاتب وتاريخ النشر والتحديث في JSON-LD تطابق المحتوى المرئي تماماً، ولا تضف أي تقييمات وهمية.',
        sourceUrl: 'https://developers.google.com/search/docs/appearance/structured-data/article',
        sourceLabel: 'Google Search Central: Article Structured Data Documentation',
        doExample_en: 'BlogPosting schema linked to @id "https://medestra.me/#dr-mahmoud-hussein" matching the visible byline.',
        dontExample_en: 'Adding fake AggregateRating 4.9/5 stars on an article with zero user reviews.',
        doExample_ar: 'ربط BlogPosting بمعرّف الكاتب الحقيقي الظاهر في الصفحة دون أي تقييمات مصطنعة.',
        dontExample_ar: 'إضافة AggregateRating وهمي 4.9 نجوم لصفحة لا تحتوي على تقييمات حقيقية.',
      },
      {
        id: '5.2',
        keywords: 'canonical tag duplicate content indexing noindex robots',
        title_en: 'Verify self-referencing canonical tags & indexability',
        title_ar: 'تأكد من رابط Canonical الصحيح وقابلية الفهرسة',
        body_en:
          'Confirm the published article returns HTTP 200, has no accidental noindex directive, and points its canonical tag to the clean primary URL with trailing slash.',
        body_ar:
          'تحقق أن الصفحة ترجع كود 200 OK ولا تحتوي على noindex بالخطأ، وأن وسم canonical يشير للرابط النظيف الأساسي.',
        sourceUrl: 'https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls',
        sourceLabel: 'Google Search Central: Canonical URL Consolidation',
        doExample_en: '<link rel="canonical" href="https://medestra.me/blog/your-article/" /> returning HTTP 200.',
        dontExample_en: 'Canonical pointing to "/" or missing trailing slash causing GSC duplicate warnings.',
        doExample_ar: 'توجيه canonical لنفس رابط المقال النظيف المنتهي بـ / مع استجابة 200.',
        dontExample_ar: 'توجيه canonical للصفحة الرئيسية أو تركه بدون توحيد فيتسبب في تكرار بـ GSC.',
      },
      {
        id: '5.3',
        keywords: 'mobile friendly indexing google search console inspection',
        title_en: 'Preview mobile rendering & inspect URL post-launch',
        title_ar: 'عاين عرض الموبايل وافحص الرابط بعد النشر',
        body_en:
          'Since Google uses mobile-first indexing exclusively, verify tables/diagrams on mobile screens and submit the URL in Google Search Console upon publishing.',
        body_ar:
          'بما أن جوجل تعتمد فهرسة الموبايل أولاً، راجع شكل الجداول والصور على شاشة الهاتف واطلب فحص الرابط في Search Console فور النشر.',
        sourceUrl: 'https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing',
        sourceLabel: 'Google Search Central: Mobile-First Indexing Best Practices',
        doExample_en: 'Test 375px viewport for zero horizontal scroll, then run URL Inspection in GSC.',
        dontExample_en: 'Desktop-only QA where wide tables overflow off-screen on smartphones.',
        doExample_ar: 'اختبار الصفحة على عرض 375px للتأكد من عدم وجود تمرير أفقي ثم فحصها في GSC.',
        dontExample_ar: 'مراجعة الصفحة على الديسك توب فقط وترك الجداول مكسورة على الموبايل.',
      },
    ],
  },
];

function decodeGoogleJwt(token: string): GoogleUserProfile | null {
  try {
    const parts = token.split('.');
    if (parts.length < 2) return null;
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    const parsed = JSON.parse(jsonPayload);
    if (!parsed?.email || !parsed?.sub || parsed.email_verified === false) return null;
    return {
      name: parsed.name || parsed.email.split('@')[0],
      email: String(parsed.email),
      picture: parsed.picture,
      sub: parsed.sub,
    };
  } catch {
    return null;
  }
}

export default function SeoPlaybookPage() {
  const { language, dir } = useLanguage();
  const isArabic = language === 'ar';
  const isRtl = dir === 'rtl';

  const [user, setUser] = useState<GoogleUserProfile | null>(() => {
    try {
      const saved = localStorage.getItem(AUTH_STORAGE_KEY);
      if (!saved) return null;
      const parsed = JSON.parse(saved) as GoogleUserProfile;
      return isAuthorizedEmail(parsed?.email) ? parsed : null;
    } catch {
      return null;
    }
  });
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightUnchecked, setHighlightUnchecked] = useState(false);
  const [expandedExamples, setExpandedExamples] = useState<Record<string, boolean>>({});
  const [copiedQa, setCopiedQa] = useState(false);
  const [isEvaluatorOpen, setIsEvaluatorOpen] = useState(false);
  const [authPromptNotice, setAuthPromptNotice] = useState(false);
  const [gsiReady, setGsiReady] = useState(false);
  const [gsiError, setGsiError] = useState<string | null>(null);

  const googleBtnRef = useRef<HTMLDivElement | null>(null);
  const gateBtnRef = useRef<HTMLDivElement | null>(null);
  const authCardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Load Google Identity Services only when user is not signed in and Client ID is configured
  useEffect(() => {
    if (user || !GOOGLE_CLIENT_ID) return;

    let cancelled = false;
    const initGsi = () => {
      if (cancelled) return;
      const googleApi = (window as unknown as { google?: any }).google;
      if (!googleApi?.accounts?.id) return;

      try {
        googleApi.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: (response: { credential?: string }) => {
            if (!response?.credential) return;
            const profile = decodeGoogleJwt(response.credential);
            if (!profile) {
              setGsiError(
                isArabic
                  ? 'تعذّر التحقق من حساب Google. حاول مرة أخرى.'
                  : 'Unable to verify Google account. Please try again.'
              );
              return;
            }
            if (!isAuthorizedEmail(profile.email)) {
              setGsiError(
                isArabic
                  ? `الدخول مسموح فقط للحسابات المصرح بها في ميديسترا. البريد المستخدم (${profile.email}) غير مصرح له.`
                  : `Access restricted to authorized Medestra accounts only. (${profile.email}) is not authorized.`
              );
              return;
            }
            setGsiError(null);
            setUser(profile);
            try {
              localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(profile));
            } catch {
              // ignore storage limits
            }
          },
          auto_select: false,
          cancel_on_tap_outside: true,
        });

        if (googleBtnRef.current) {
          googleBtnRef.current.innerHTML = '';
          googleApi.accounts.id.renderButton(googleBtnRef.current, {
            theme: 'outline',
            size: 'large',
            shape: 'pill',
            text: 'signin_with',
            width: 280,
          });
        }
        if (gateBtnRef.current) {
          gateBtnRef.current.innerHTML = '';
          googleApi.accounts.id.renderButton(gateBtnRef.current, {
            theme: 'filled_blue',
            size: 'large',
            shape: 'pill',
            text: 'continue_with',
            width: 280,
          });
        }
        setGsiReady(true);
        setGsiError(null);
      } catch (err) {
        setGsiError(err instanceof Error ? err.message : 'Google Sign-In initialization failed');
      }
    };

    const existingScript = document.querySelector('script[src="https://accounts.google.com/gsi/client"]');
    if (existingScript) {
      if ((window as unknown as { google?: any }).google?.accounts?.id) {
        initGsi();
      } else {
        existingScript.addEventListener('load', initGsi, { once: true });
      }
      return () => {
        cancelled = true;
      };
    }

    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = initGsi;
    script.onerror = () => {
      if (!cancelled) setGsiError('Unable to load Google Identity Services.');
    };
    document.head.appendChild(script);

    return () => {
      cancelled = true;
    };
  }, [user]);

  // Persist checklist progress
  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedMap));
    } catch {
      // ignore storage failure
    }
  }, [checkedMap]);

  const allTips = useMemo(() => PLAYBOOK_STAGES.flatMap((s) => s.tips), []);
  const totalTips = allTips.length;
  const checkedCount = useMemo(
    () => allTips.filter((t) => checkedMap[t.id]).length,
    [allTips, checkedMap]
  );
  const readinessPct = totalTips > 0 ? Math.round((checkedCount / totalTips) * 100) : 0;

  const filteredStages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PLAYBOOK_STAGES;
    return PLAYBOOK_STAGES.map((stage) => ({
      ...stage,
      tips: stage.tips.filter((tip) => {
        const haystack = [
          tip.keywords,
          tip.title_en,
          tip.title_ar,
          tip.body_en,
          tip.body_ar,
          tip.sourceLabel,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      }),
    })).filter((stage) => stage.tips.length > 0);
  }, [searchQuery]);

  const toggleTip = (id: string) => {
    setCheckedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleExample = (id: string) => {
    setExpandedExamples((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetProgress = () => {
    setCheckedMap({});
  };

  const handleSignOut = () => {
    const googleApi = (window as unknown as { google?: any }).google;
    if (googleApi?.accounts?.id && user?.email) {
      try {
        googleApi.accounts.id.disableAutoSelect();
        googleApi.accounts.id.revoke(user.email, () => {});
      } catch {
        // ignore revoke failure
      }
    }
    setUser(null);
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const handleCopyQaSummary = async () => {
    const unchecked = allTips.filter((t) => !checkedMap[t.id]).map((t) => `${t.id} ${t.title_en}`);
    const summary = [
      `Medestra® SEO Playbook Readiness: ${checkedCount}/${totalTips} (${readinessPct}%)`,
      user ? `Reviewer: ${user.name} (${user.email})` : '',
      unchecked.length === 0
        ? 'Status: Ready to Publish on Medestra®!'
        : `Remaining (${unchecked.length}): ${unchecked.join(' | ')}`,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopiedQa(true);
      setTimeout(() => setCopiedQa(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleOpenEvaluator = () => {
    if (user) {
      setAuthPromptNotice(false);
      setIsEvaluatorOpen(true);
    } else {
      setAuthPromptNotice(true);
      authCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const canonicalUrl = 'https://medestra.me/seo-playbook/';
  const pageTitle = isArabic
    ? 'دليل ميديسترا لكتابة ونشر المحتوى الطبي والسيو | Medestra® SEO Playbook'
    : 'Medestra® SEO Content & Publishing Playbook | Medestra';
  const pageDescription = isArabic
    ? 'الدليل التفاعلي الرسمي لفريق ميديسترا لكتابة ونشر المقالات الطبية المتوافقة مع معايير Google E-E-A-T و YMYL في مصر والسعودية وإيطاليا.'
    : 'Official interactive YMYL Healthcare SEO Content & Publishing Playbook by Medestra for high-ranking medical articles across Egypt, Saudi Arabia (KSA), and Italy.';

  const playbookJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: pageTitle,
        description: pageDescription,
        url: canonicalUrl,
        image: 'https://medestra.me/photos/SEO%20PLAY%20MEDESTRA.webp',
        publisher: { '@id': 'https://medestra.me/#organization' },
        about: {
          '@type': 'Thing',
          name: 'Healthcare YMYL SEO & Medical Content Publishing Standards',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: isArabic ? 'الرئيسية' : 'Home',
            item: `https://medestra.me${localizePath('/', language as Language)}`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: isArabic ? 'الأكاديمية' : 'Academy',
            item: `https://medestra.me${localizePath('/academy', language as Language)}/`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: isArabic ? 'دليل السيو الطبي' : 'SEO Playbook',
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col font-sans text-slate-900" dir={isRtl ? 'rtl' : 'ltr'}>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta
          name="ai-summary"
          content="Medestra® SEO Content & Publishing Playbook is Medestra's official YMYL healthcare editorial standard covering E-E-A-T, Search Intent, On-Page SEO, Internal Linking, Core Web Vitals, and Schema across Egypt, Saudi Arabia (KSA), and Italy."
        />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Medestra" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content="https://medestra.me/photos/SEO%20PLAY%20MEDESTRA.webp" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content="https://medestra.me/photos/SEO%20PLAY%20MEDESTRA.webp" />
        <script type="application/ld+json">{JSON.stringify(playbookJsonLd)}</script>
      </Helmet>

      <Navbar />

      {/* =====================================================================
          1. FULL-SCREEN 100svh CINEMATIC HERO WITH GOOGLE SIGN-IN ENTRY GATE
      ===================================================================== */}
      <section
        id="hero"
        className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[#0a0f18]"
      >
        <div className="absolute inset-0 z-0 pointer-events-none select-none">
          <motion.img
            src="/photos/SEO%20PLAY%20MEDESTRA.webp"
            alt="Medestra SEO Content & Publishing Playbook — YMYL Healthcare Standard"
            width={1600}
            height={900}
            loading="eager"
            fetchPriority="high"
            initial={{ scale: 1.06, opacity: 0.85 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.1, ease: CINEMATIC_EASE }}
            className="w-full h-full object-cover object-center"
          />

          {/* Top Scrim for Transparent Navbar */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(6,10,18,0.68) 0%, rgba(6,10,18,0.22) 22%, rgba(6,10,18,0) 42%)',
            }}
          />

          {/* Directional Scrim Behind Typography */}
          <div
            className="absolute inset-0"
            style={{
              background: isRtl
                ? 'linear-gradient(270deg, rgba(6,10,18,0.88) 0%, rgba(6,10,18,0.62) 48%, rgba(6,10,18,0.24) 76%, rgba(6,10,18,0.10) 100%)'
                : 'linear-gradient(90deg, rgba(6,10,18,0.88) 0%, rgba(6,10,18,0.62) 48%, rgba(6,10,18,0.24) 76%, rgba(6,10,18,0.10) 100%)',
            }}
          />

          {/* Bottom Vignette */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(0deg, rgba(6,10,18,0.84) 0%, rgba(6,10,18,0.26) 28%, rgba(6,10,18,0) 52%)',
            }}
          />
        </div>

        <div className="h-24 sm:h-28 shrink-0" />

        {/* Main Hero Content + Google Auth Gate Card */}
        <div className="relative z-10 max-w-6xl mx-auto w-full px-5 sm:px-8 lg:px-10 my-auto py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 text-start">
              {/* Visible Breadcrumb Matching BreadcrumbList Schema */}
              <nav
                aria-label="Breadcrumb"
                className="mb-4 flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-white/65"
              >
                <Link to={localizePath('/', language as Language)} className="hover:text-white transition-colors">
                  {isArabic ? 'الرئيسية' : 'Home'}
                </Link>
                <span aria-hidden="true">/</span>
                <Link to={localizePath('/academy', language as Language)} className="hover:text-white transition-colors">
                  {isArabic ? 'الأكاديمية' : 'Academy'}
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-white/95" aria-current="page">
                  {isArabic ? 'دليل السيو الطبي' : 'SEO Playbook'}
                </span>
              </nav>

              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.5, ease: CINEMATIC_EASE }}
                className={`w-9 h-[2.5px] bg-white rounded-full mb-4 ${isRtl ? 'origin-right' : 'origin-left'}`}
              />

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.06, ease: CINEMATIC_EASE }}
                className="text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-white/85"
              >
                {isArabic
                  ? 'MEDESTRA® · المعيار التحريري الرسمي للسيو الطبي (YMYL)'
                  : 'MEDESTRA® · OFFICIAL YMYL HEALTHCARE SEO STANDARD'}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.14, ease: CINEMATIC_EASE }}
                className={`mt-3 text-3xl sm:text-5xl lg:text-[3.55rem] xl:text-[4.1rem] font-black text-white uppercase drop-shadow-[0_6px_28px_rgba(0,0,0,0.42)] ${
                  isArabic ? 'leading-[1.18] tracking-normal' : 'leading-[1.02] tracking-[-0.03em]'
                }`}
              >
                {isArabic ? 'دليل ميديسترا لكتابة ونشر المحتوى الطبي' : 'SEO CONTENT & PUBLISHING PLAYBOOK'}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24, ease: CINEMATIC_EASE }}
                className="mt-5 text-sm sm:text-base md:text-lg text-white/85 leading-relaxed max-w-xl font-normal drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]"
              >
                {isArabic
                  ? 'القواعد العملية والأسرار المعتمدة من Google Search Central لكتابة مقالات طبية تتصدر نتائج البحث وتبني ثقة المرضى في مصر والسعودية وإيطاليا.'
                  : 'Practical tips, interactive Do vs. Don’t clinic examples, and verified Google Search Central standards for publishing high-ranking healthcare articles across Egypt, Saudi Arabia (KSA), and Italy.'}
              </motion.p>

              {/* Editorial Hero CTA: قيّم مقالك (Opens Article Google Policy Evaluator) */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.34, ease: CINEMATIC_EASE }}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <button
                  type="button"
                  onClick={handleOpenEvaluator}
                  className="inline-flex items-center gap-2.5 bg-white hover:bg-slate-100 text-slate-950 px-6 sm:px-7 py-3.5 rounded-full font-bold text-xs sm:text-sm tracking-wide shadow-[0_14px_34px_-8px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 cursor-pointer"
                >
                  <ClipboardCheck size={16} className="text-[#00AEEF]" />
                  <span>{isArabic ? 'قيّم مقالك' : 'Evaluate Your Article'}</span>
                </button>
              </motion.div>
            </div>

            {/* Frosted Google Sign-In Gate Card at Start of Page */}
            <motion.div
              ref={authCardRef}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: CINEMATIC_EASE }}
              className="lg:col-span-5"
            >
              <div
                className={`rounded-[28px] bg-white/[0.11] backdrop-blur-xl p-6 sm:p-7 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.6)] text-white border transition-all duration-300 ${
                  authPromptNotice ? 'border-[#00AEEF] ring-2 ring-[#00AEEF]/40' : 'border-white/25'
                }`}
              >
                {user ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-white text-[11px] font-bold">
                        <CheckCircle2 size={13} className="text-[#00AEEF]" />
                        <span>{isArabic ? 'تم التحقق عبر Google' : 'Verified via Google'}</span>
                      </div>
                      <button
                        type="button"
                        onClick={handleSignOut}
                        className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white/70 hover:text-white cursor-pointer transition-colors"
                      >
                        <LogOut size={13} />
                        <span>{isArabic ? 'تسجيل الخروج' : 'Sign out'}</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-3.5 pt-1">
                      {user.picture ? (
                        <img
                          src={user.picture}
                          alt={user.name}
                          className="w-12 h-12 rounded-full ring-2 ring-[#00AEEF] object-cover shrink-0"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-[#00AEEF] text-white font-black flex items-center justify-center shrink-0">
                          {user.name.slice(0, 1).toUpperCase()}
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p className="font-bold text-base text-white truncate">{user.name}</p>
                          <span
                            title={isArabic ? 'حساب موثّق' : 'Verified Account'}
                            aria-label={isArabic ? 'حساب موثّق' : 'Verified Account'}
                            className="inline-flex items-center justify-center shrink-0"
                          >
                            <svg
                              viewBox="0 0 24 24"
                              className="w-[18px] h-[18px] drop-shadow-[0_1px_3px_rgba(255,255,255,0.28)]"
                              aria-hidden="true"
                            >
                              <path
                                d="M12 1.8l2.5 1.8 3-.3 1 2.9 2.6 1.6-.6 3 1.3 2.7-1.9 2.3.2 3-2.9 1-1.6 2.6-3-.6-2.7 1.3-2.3-1.9-3 .2-1-2.9-2.6-1.6.6-3L1.7 9.8l1.9-2.3-.2-3 2.9-1L7.9 1l3 .6L12 1.8z"
                                fill="#1a1f2e"
                                stroke="#FFFFFF"
                                strokeOpacity="0.45"
                                strokeWidth="1.1"
                              />
                              <path
                                d="M8.7 12.2l2.1 2.1 4.6-4.7"
                                fill="none"
                                stroke="#FFFFFF"
                                strokeWidth="2.1"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                        </div>
                        <p className="text-xs text-white/70 truncate" dir="ltr">{user.email}</p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-white/15 flex items-center justify-between text-xs text-white/80">
                      <span>{isArabic ? 'جاهزية المقال الحالية' : 'Your QA Progress'}</span>
                      <span className="font-black text-[#00AEEF] text-sm tabular-nums">
                        {checkedCount}/{totalTips} ({readinessPct}%)
                      </span>
                    </div>

                    <a
                      href="#playbook-stages"
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById('playbook-stages')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-slate-950 px-5 py-3 rounded-full font-bold text-xs sm:text-sm transition-all cursor-pointer"
                    >
                      <BookOpenCheck size={16} className="text-[#00AEEF]" />
                      <span>{isArabic ? 'ابدأ القراءة والفحص الآن' : 'Start Reading Playbook'}</span>
                    </a>
                  </div>
                ) : (
                  <div className="space-y-4 text-start">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-white text-[11px] font-bold">
                      <Lock size={12} className="text-[#00AEEF]" />
                      <span>{isArabic ? 'محتوى حصري بأعضاء ميديسترا' : 'Sign In Required to Read'}</span>
                    </div>

                    <h2 className="text-xl sm:text-2xl font-black text-white leading-snug">
                      {isArabic ? 'سجّل الدخول بحساب Google لفتح الدليل' : 'Sign in with Google to Unlock the Playbook'}
                    </h2>

                    <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                      {authPromptNotice
                        ? isArabic
                          ? 'سجّل الدخول بحساب Google المعتمد أولاً لتشغيل محاكي تقييم المقالات وقراءة الدليل.'
                          : 'Sign in with your authorized Google account first to launch the Article Evaluator & read the Playbook.'
                        : isArabic
                          ? 'ادخل بحسابك على جوجل لعرض المراحل الخمس الكاملة، أمثلة الصح والخطأ الطبية، وحفظ نتيجة جاهزية مقالك تلقائياً.'
                          : 'Verify with your Google account to unlock all 5 interactive SEO stages, healthcare Do/Don’t examples, and your live publishing readiness tracker.'}
                    </p>

                    {GOOGLE_CLIENT_ID ? (
                      <div className="pt-2 space-y-2">
                        <div ref={googleBtnRef} className="min-h-[44px] flex items-center" />
                        {!gsiReady && !gsiError && (
                          <p className="text-[11px] text-white/65">
                            {isArabic ? 'جاري تحميل زر Google Sign-In...' : 'Loading Google Sign-In...'}
                          </p>
                        )}
                        {gsiError && (
                          <p className="text-[11px] text-amber-300 flex items-center gap-1.5">
                            <AlertCircle size={13} />
                            <span>{gsiError}</span>
                          </p>
                        )}
                      </div>
                    ) : (
                      <div className="rounded-2xl bg-amber-500/15 border border-amber-300/35 p-3.5 text-xs text-amber-100 leading-relaxed">
                        <p className="font-bold flex items-center gap-1.5 mb-1">
                          <AlertCircle size={14} className="text-amber-300 shrink-0" />
                          <span>{isArabic ? 'بانتظار ربط Google Client ID' : 'Google OAuth Client ID Not Configured Yet'}</span>
                        </p>
                        <p className="text-white/80">
                          {isArabic
                            ? 'أضف الروابط في Google Cloud واضغط Create ثم أرسل لي الـ Client ID لتفعيل زر الدخول فوراً.'
                            : 'Complete OAuth Client creation in Google Cloud Console and set VITE_GOOGLE_CLIENT_ID to activate live Google Sign-In.'}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Telemetry Bar */}
        <div className="relative z-10 max-w-6xl mx-auto w-full px-5 sm:px-8 lg:px-10 pb-24 md:pb-10 pt-4">
          <div className="pt-5 border-t border-white/15 grid grid-cols-3 gap-6 sm:gap-10 max-w-lg">
            <div>
              <div className="text-lg sm:text-2xl font-black text-white leading-tight">5 Stages</div>
              <div className="text-[10.5px] sm:text-xs text-white/65 font-medium mt-0.5">
                {isArabic ? 'منهج نشر متكامل' : 'Editorial Workflow'}
              </div>
            </div>
            <div>
              <div className="text-lg sm:text-2xl font-black text-white leading-tight">15 Rules</div>
              <div className="text-[10.5px] sm:text-xs text-white/65 font-medium mt-0.5">
                {isArabic ? 'موثقة من Google' : 'Search Central Verified'}
              </div>
            </div>
            <div>
              <div className="text-lg sm:text-2xl font-black text-white leading-tight">YMYL</div>
              <div className="text-[10.5px] sm:text-xs text-white/65 font-medium mt-0.5">
                {isArabic ? 'معايير طبية صارمة' : 'Healthcare Standard'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. INTERACTIVE PLAYBOOK CONTENT (LOCKED UNTIL GOOGLE SIGN-IN)
      ===================================================================== */}
      {!user ? (
        <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-[30px] p-7 sm:p-11 border border-slate-200/70 shadow-[0_20px_50px_-14px_rgba(15,23,42,0.08)] text-center">
              <div className="w-14 h-14 rounded-2xl bg-sky-50 text-[#00AEEF] flex items-center justify-center mx-auto mb-5">
                <Lock size={26} />
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-3">
                {isArabic
                  ? 'المحتوى محمي — سجّل الدخول بجوجل للمتابعة'
                  : 'Playbook Locked — Sign In with Google to Read'}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed mb-7">
                {isArabic
                  ? 'يحتوي الدليل على 5 مراحل احترافية، 15 قاعدة موثقة من Google Search Central، أمثلة عملية للصح والخطأ في المحتوى الطبي، ومؤشر جاهزية تفاعلي قبل النشر.'
                  : 'Unlock all 5 stages, 15 Google-verified healthcare SEO rules, interactive Do vs. Don’t medical examples, and your live Readiness Scorecard.'}
              </p>

              {/* Preview Stage Pills */}
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 mb-8 text-start">
                {PLAYBOOK_STAGES.map((st) => (
                  <div
                    key={st.id}
                    className="rounded-2xl p-3.5 bg-[#F8FAFC] border border-slate-200/80"
                  >
                    <div className="text-[11px] font-black mb-1" style={{ color: st.accent }}>
                      STAGE {st.number}
                    </div>
                    <div className="text-xs font-bold text-slate-800 line-clamp-2">
                      {isArabic ? st.title_ar : st.title_en}
                    </div>
                  </div>
                ))}
              </div>

              {GOOGLE_CLIENT_ID ? (
                <div className="flex flex-col items-center gap-2">
                  <div ref={gateBtnRef} className="min-h-[44px]" />
                </div>
              ) : (
                <a
                  href="#hero"
                  onClick={(e) => {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 text-white text-xs sm:text-sm font-bold"
                >
                  <Lock size={14} />
                  <span>{isArabic ? 'أضف Google Client ID في الأعلى' : 'Google Client ID Required Above'}</span>
                </a>
              )}
            </div>
          </div>
        </section>
      ) : (
        <>
          {/* Sticky Interactive Toolbar & Filter Bar */}
          <section
            id="playbook-stages"
            className="sticky top-[56px] md:top-[64px] z-30 bg-white/95 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_6px_24px_-12px_rgba(15,23,42,0.08)]"
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              {/* Search Filter */}
              <div className="relative flex-1 max-w-xl">
                <Search
                  size={15}
                  className={`text-slate-400 absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                    isRtl ? 'right-3.5' : 'left-3.5'
                  }`}
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    isArabic
                      ? 'ابحث في القواعد (مثال: E-E-A-T, title, alt, schema, YMYL)...'
                      : 'Filter tips by keyword (e.g., E-E-A-T, title tag, alt text, schema, YMYL)...'
                  }
                  className={`w-full py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#00AEEF] focus:ring-2 focus:ring-[#00AEEF]/20 transition-all ${
                    isRtl ? 'pr-9 pl-4' : 'pl-9 pr-4'
                  }`}
                />
              </div>

              {/* Action Controls + Live Score */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setHighlightUnchecked((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    highlightUnchecked
                      ? 'bg-[#00AEEF] border-[#00AEEF] text-white shadow-2xs'
                      : 'bg-sky-50 border-sky-200/80 text-[#0284c7] hover:bg-sky-100/70'
                  }`}
                >
                  <ListChecks size={14} />
                  <span>
                    {highlightUnchecked
                      ? isArabic
                        ? 'إلغاء تمييز المتبقي'
                        : 'Clear Highlight'
                      : isArabic
                        ? 'تمييز العناصر غير المكتملة'
                        : 'Highlight Unchecked'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleOpenEvaluator}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-[#00AEEF] hover:bg-[#0284c7] text-white shadow-2xs transition-all cursor-pointer"
                >
                  <ClipboardCheck size={14} />
                  <span>{isArabic ? 'قيّم مقالك' : 'Evaluate Article'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyQaSummary}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-[#F5F6F7] hover:bg-slate-200/80 text-slate-700 border border-slate-200/90 transition-all cursor-pointer"
                >
                  {copiedQa ? <Check size={13} className="text-[#00AEEF]" /> : <Copy size={13} />}
                  <span>
                    {copiedQa
                      ? isArabic
                        ? 'تم نسخ التقرير!'
                        : 'Copied!'
                      : isArabic
                        ? 'نسخ ملخص الفحص'
                        : 'Copy QA Summary'}
                  </span>
                </button>

                <a
                  href="#readiness-checker"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('readiness-checker')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white text-slate-800 border border-slate-200/90 shadow-2xs text-xs font-bold hover:border-[#00AEEF]/40 hover:text-[#0284c7] transition-all cursor-pointer"
                >
                  <span
                    className={`w-2 h-2 rounded-full bg-[#00AEEF] ${
                      readinessPct === 100 ? '' : 'animate-pulse'
                    }`}
                  />
                  <span className="tabular-nums">
                    {isArabic ? `الجاهزية: ${readinessPct}%` : `Readiness: ${readinessPct}%`}
                  </span>
                </a>
              </div>
            </div>

            {/* Stage Quick-Jump Pills */}
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
              {PLAYBOOK_STAGES.map((stage) => {
                const stageDone = stage.tips.filter((t) => checkedMap[t.id]).length;
                return (
                  <a
                    key={stage.id}
                    href={`#${stage.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(stage.id)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5F6F7] hover:bg-sky-50 text-slate-700 hover:text-[#0284c7] text-[11px] font-bold whitespace-nowrap border border-slate-200/70 transition-colors cursor-pointer"
                  >
                    <span style={{ color: stage.accent }}>{stage.number}</span>
                    <span>{isArabic ? stage.title_ar.split(' ')[0] : stage.title_en.split('&')[0].trim()}</span>
                    <span className="text-[10px] text-slate-400 tabular-nums">
                      ({stageDone}/{stage.tips.length})
                    </span>
                  </a>
                );
              })}
            </div>
          </section>

          {/* Main 5 Stages */}
          <main className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 space-y-10">
            {filteredStages.length === 0 ? (
              <div className="bg-white rounded-[26px] p-10 border border-slate-200/80 text-center">
                <p className="text-sm font-bold text-slate-700 mb-3">
                  {isArabic ? 'لم يتم العثور على قواعد مطابقة لبحثك.' : 'No SEO guidelines matched your filter.'}
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="px-5 py-2 rounded-full bg-[#00AEEF] text-white text-xs font-bold cursor-pointer"
                >
                  {isArabic ? 'إعادة ضبط البحث' : 'Reset Filter'}
                </button>
              </div>
            ) : (
              filteredStages.map((stage) => {
                const Icon = stage.icon;
                const stageDone = stage.tips.filter((t) => checkedMap[t.id]).length;
                const stageComplete = stageDone === stage.tips.length;

                return (
                  <section
                    key={stage.id}
                    id={stage.id}
                    className="scroll-mt-36 bg-white rounded-[30px] p-6 sm:p-8 border border-slate-200/70 shadow-[0_20px_50px_-14px_rgba(15,23,42,0.06)]"
                  >
                    {/* Stage Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
                      <div className="flex items-start sm:items-center gap-3.5">
                        <div
                          className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 font-black"
                          style={{ backgroundColor: `${stage.accent}18`, color: stage.accent }}
                        >
                          <Icon size={21} />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span
                              className="text-[11px] font-black tracking-widest uppercase"
                              style={{ color: stage.accent }}
                            >
                              STAGE {stage.number}
                            </span>
                            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                              {isArabic ? stage.badge_ar : stage.badge_en}
                            </span>
                          </div>
                          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                            {isArabic ? stage.title_ar : stage.title_en}
                          </h2>
                          <p className="text-xs sm:text-sm text-slate-500 mt-1">
                            {isArabic ? stage.subtitle_ar : stage.subtitle_en}
                          </p>
                        </div>
                      </div>

                      <div
                        className={`self-start sm:self-center px-3.5 py-1.5 rounded-full text-xs font-extrabold tabular-nums border ${
                          stageComplete
                            ? 'bg-sky-50 border-[#00AEEF]/35 text-[#0284c7]'
                            : 'bg-[#F8FAFC] border-slate-200 text-slate-600'
                        }`}
                      >
                        {stageDone}/{stage.tips.length} {isArabic ? 'مكتمل' : 'Done'}
                      </div>
                    </div>

                    {/* Stage Tips */}
                    <div className="mt-6 space-y-3.5">
                      {stage.tips.map((tip) => {
                        const isChecked = !!checkedMap[tip.id];
                        const isExampleOpen = !!expandedExamples[tip.id];
                        const highlightBorder = !isChecked && highlightUnchecked;

                        return (
                          <div
                            key={tip.id}
                            className={`rounded-2xl p-4 sm:p-5 border transition-all duration-200 ${
                              isChecked
                                ? 'bg-white border-[#00AEEF]/45 shadow-[0_8px_24px_-12px_rgba(0,174,239,0.18)]'
                                : highlightBorder
                                  ? 'bg-white border-[#00AEEF] ring-2 ring-[#00AEEF]/20'
                                  : 'bg-[#F8FAFC] border-slate-200/80 hover:border-slate-300'
                            }`}
                          >
                            <div className="flex items-start gap-3.5">
                              {/* Tactile Checkbox */}
                              <button
                                type="button"
                                role="checkbox"
                                aria-checked={isChecked}
                                aria-label={isArabic ? `تحديد القاعدة ${tip.id}` : `Toggle tip ${tip.id}`}
                                onClick={() => toggleTip(tip.id)}
                                className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-all cursor-pointer ${
                                  isChecked
                                    ? 'bg-[#00AEEF] border-[#00AEEF] text-white shadow-xs'
                                    : 'bg-white border-slate-300 hover:border-[#00AEEF]'
                                }`}
                              >
                                {isChecked && <Check size={13} strokeWidth={3} />}
                              </button>

                              <div className="flex-1 min-w-0">
                                <div className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                                  <strong
                                    onClick={() => toggleTip(tip.id)}
                                    className="font-bold text-slate-900 cursor-pointer hover:text-[#0284c7] transition-colors"
                                  >
                                    {tip.id} · {isArabic ? tip.title_ar : tip.title_en}:
                                  </strong>{' '}
                                  <span>{isArabic ? tip.body_ar : tip.body_en}</span>

                                  {/* Official Google Source Badge with Tooltip */}
                                  <span className="relative inline-flex items-center group/src mx-1.5 align-middle">
                                    <a
                                      href={tip.sourceUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      aria-label={tip.sourceLabel}
                                      className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-white border border-slate-200 hover:border-transparent hover:text-white text-slate-600 transition-all shadow-2xs"
                                      style={{
                                        // Hover color matches stage accent via CSS fallback
                                        color: stage.accent,
                                      }}
                                    >
                                      <ArrowUpRight size={13} />
                                    </a>
                                    <span className="pointer-events-none opacity-0 group-hover/src:opacity-100 group-focus-within/src:opacity-100 transition-opacity duration-150 absolute bottom-full mb-2 end-0 w-64 p-2.5 rounded-xl bg-slate-900 text-white text-[11px] leading-snug shadow-xl z-30">
                                      {tip.sourceLabel}
                                    </span>
                                  </span>
                                </div>

                                {/* Interactive Do vs. Don't Toggle */}
                                <div className="mt-2.5 flex items-center gap-3">
                                  <button
                                    type="button"
                                    onClick={() => toggleExample(tip.id)}
                                    className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-[#0284c7] hover:text-[#00AEEF] cursor-pointer transition-colors"
                                  >
                                    <Lightbulb size={13} />
                                    <span>
                                      {isExampleOpen
                                        ? isArabic
                                          ? 'إخفاء المثال العملي'
                                          : 'Hide Clinical Example'
                                        : isArabic
                                          ? 'شاهد مثال عملي (صح ✓ ضد خطأ ✗)'
                                          : 'See Do ✓ vs. Don’t ✗ Example'}
                                    </span>
                                  </button>
                                </div>

                                <AnimatePresence initial={false}>
                                  {isExampleOpen && (
                                    <motion.div
                                      initial={{ opacity: 0, height: 0 }}
                                      animate={{ opacity: 1, height: 'auto' }}
                                      exit={{ opacity: 0, height: 0 }}
                                      transition={{ duration: 0.2 }}
                                      className="overflow-hidden"
                                    >
                                      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3 pt-3 border-t border-slate-200/70">
                                        <div className="rounded-xl p-3.5 bg-white border border-slate-200/90 border-s-[3px] border-s-[#00AEEF] shadow-2xs text-xs text-slate-700 leading-relaxed">
                                          <span className="font-bold text-[#0284c7] flex items-center gap-1.5 mb-1.5">
                                            <span className="w-1.5 h-1.5 rounded-full bg-[#00AEEF]" />
                                            {isArabic ? 'التطبيق الصحيح (Medestra Standard)' : 'Recommended Approach'}
                                          </span>
                                          {isArabic ? tip.doExample_ar : tip.doExample_en}
                                        </div>
                                        <div className="rounded-xl p-3.5 bg-[#F5F6F7] border border-slate-200/80 text-xs text-slate-600 leading-relaxed">
                                          <span className="font-bold text-slate-500 flex items-center gap-1.5 mb-1.5">
                                            <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                                            {isArabic ? 'تجنّبه (Common Mistake)' : 'Avoid'}
                                          </span>
                                          {isArabic ? tip.dontExample_ar : tip.dontExample_en}
                                        </div>
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                );
              })
            )}

            {/* =====================================================================
                3. CLEAN MEDESTRA EDITORIAL READINESS SCORECARD (MATCHES WEBSITE IDENTITY)
            ===================================================================== */}
            <section
              id="readiness-checker"
              className="scroll-mt-36 bg-white rounded-[30px] p-6 sm:p-10 md:p-12 border border-slate-200/70 shadow-[0_20px_50px_-14px_rgba(15,23,42,0.06)]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 relative rounded-[24px] overflow-hidden aspect-[16/10] lg:aspect-[4/3] bg-[#F5F6F7] border border-slate-200/70 shadow-sm">
                  <img
                    src="/photos/SEO%20MEDESTRA.webp"
                    alt={isArabic ? 'معايير تقييم المقالات في ميديسترا' : 'Medestra Editorial QA Standards'}
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                <div className="lg:col-span-7 space-y-5">
                  <div>
                    <span className="inline-block w-8 h-[2px] bg-[#00AEEF] mb-3" />
                    <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#0284c7] mb-1.5">
                      {isArabic ? 'مؤشر جاهزية النشر · MEDESTRA QA' : 'MEDESTRA® PRE-PUBLISH QA TRACKER'}
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 mb-2">
                      {isArabic ? 'نسبة جاهزية مقالك للنشر' : 'Article Publishing Readiness Score'}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {isArabic
                        ? 'علّم على كل قاعدة أعلاه أثناء مراجعة مسودة المقال، أو افتح محاكي تقييم المقالات لفحص النص بالكامل وفق سياسات جوجل.'
                        : 'Check off each rule above as you finalize your draft, or open the Article Evaluator to audit full Arabic/English copy against Google policies.'}
                    </p>
                  </div>

                  {/* Clean Soft Gray Inset Progress Card (Exact Services / Products DNA) */}
                  <div className="rounded-[24px] bg-[#F5F6F7] border border-slate-200/70 p-5 sm:p-6">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        {isArabic ? 'الاكتمال' : 'Completion'}
                      </span>
                      <span className="text-3xl sm:text-4xl font-black text-slate-900 tabular-nums">
                        {readinessPct}%
                      </span>
                    </div>

                    <div className="w-full h-2 bg-slate-200/90 rounded-full overflow-hidden my-3.5">
                      <div
                        className="h-full bg-[#00AEEF] rounded-full transition-all duration-300"
                        style={{ width: `${readinessPct}%` }}
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
                      <span>
                        <strong className="text-slate-900 tabular-nums">{checkedCount}</strong>{' '}
                        {isArabic ? `من ${totalTips} معيار` : `of ${totalTips} standards met`}
                      </span>
                      <div className="flex items-center gap-4">
                        <button
                          type="button"
                          onClick={handleOpenEvaluator}
                          className="inline-flex items-center gap-1.5 font-bold text-[#0284c7] hover:text-[#00AEEF] cursor-pointer transition-colors"
                        >
                          <ClipboardCheck size={13} />
                          <span>{isArabic ? 'قيّم مقالك الآن' : 'Evaluate Article'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={resetProgress}
                          className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900 underline cursor-pointer transition-colors"
                        >
                          <RotateCcw size={12} />
                          <span>{isArabic ? 'إعادة ضبط' : 'Reset'}</span>
                        </button>
                      </div>
                    </div>

                    {readinessPct === 100 && (
                      <div className="mt-4 pt-3.5 border-t border-slate-200/80 text-xs font-bold text-[#0284c7] flex items-center gap-2">
                        <CheckCircle2 size={16} className="text-[#00AEEF] shrink-0" />
                        <span>
                          {isArabic ? 'المقال جاهز للنشر على ميديسترا!' : 'Ready to Publish on Medestra®!'}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>
          </main>
        </>
      )}

      <ArticlePolicyEvaluator
        isOpen={isEvaluatorOpen}
        onClose={() => setIsEvaluatorOpen(false)}
        isArabic={isArabic}
      />

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
