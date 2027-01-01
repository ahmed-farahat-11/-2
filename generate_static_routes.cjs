const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const sharp = require('sharp');
const {
  XMP_PACKET,
  COPYRIGHT_TEXT,
  CREATOR_NAME,
  LICENSE_URL,
  ACQUIRE_LICENSE_URL
} = require('./stamp_image_copyright.cjs');

const distDir = path.join(__dirname, 'dist');
const indexHtmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexHtmlPath)) {
  console.error('dist/index.html not found. Run build first.');
  process.exit(1);
}

let indexHtmlContent = fs.readFileSync(indexHtmlPath, 'utf-8');

// Fix for Microsoft Clarity Live View & Session Replay + Zero Duplicate CSS Download:
// 1. Copy hashed main CSS to a permanent `/assets/index.css` so Clarity replays work across deploys
// 2. Replace the hashed stylesheet tag with a SINGLE cache-busted `/assets/index.css?v=<hash>` (without crossorigin)
//    so browsers only download ONE stylesheet instead of downloading 175KB twice!
const assetsDir = path.join(distDir, 'assets');
let cssHashVersion = Date.now().toString(36);
if (fs.existsSync(assetsDir)) {
  const cssFiles = fs.readdirSync(assetsDir).filter(f => /^index-[^.]+\.css$/.test(f));
  if (cssFiles.length > 0) {
    const hashMatch = /^index-([^.]+)\.css$/.exec(cssFiles[0]);
    if (hashMatch) cssHashVersion = hashMatch[1];
    const mainCssPath = path.join(assetsDir, cssFiles[0]);
    fs.copyFileSync(mainCssPath, path.join(assetsDir, 'index.css'));
  }
}
indexHtmlContent = indexHtmlContent.replace(
  /<link\s+rel="stylesheet"\s+crossorigin\s+href="\/assets\/index-[^"]+\.css"\s*\/?>/gi,
  `<link rel="stylesheet" href="/assets/index.css?v=${cssHashVersion}" />`
);
fs.writeFileSync(indexHtmlPath, indexHtmlContent);

const BASE_URL = 'https://medestra.me';

// Page-specific SEO metadata (prevents duplicate titles/descriptions & wrong canonicals in GSC)
const pageMeta = {
  'en': {
    title: 'Medestra | Medical Marketing & AI — Egypt, Saudi Arabia & Italy',
    description: 'Medestra: Physician-led medical digital marketing & healthcare AI agency serving clinics, hospitals & pharmacies in Egypt, Saudi Arabia & Italy.',
    image: '/mesestra.webp',
    canonicalOverride: 'https://medestra.me/',
    lang: 'en',
    dir: 'ltr',
    isLanguageHome: true
  },
  'ar': {
    title: 'ميديسترا | تسويق طبي رقمي وذكاء اصطناعي — مصر والسعودية وإيطاليا',
    description: 'ميديسترا: وكالة تسويق طبي رقمي وحلول ذكاء اصطناعي بإدارة أطباء لخدمة العيادات والمستشفيات والصيدليات في مصر والسعودية وإيطاليا.',
    image: '/mesestra.webp',
    lang: 'ar',
    dir: 'rtl',
    isLanguageHome: true
  },
  'it': {
    title: 'Medestra | Marketing Medico & AI — Italia, Egitto e Arabia Saudita',
    description: 'Medestra: agenzia di marketing medico digitale e AI sanitaria guidata da medici per cliniche, ospedali e farmacie in Italia, Egitto e Arabia Saudita.',
    image: '/mesestra.webp',
    lang: 'it',
    dir: 'ltr',
    isLanguageHome: true
  },
  'es': {
    title: 'Medestra | Marketing Médico & IA — Egipto, Arabia Saudita e Italia',
    description: 'Medestra: agencia médica de marketing digital e IA en salud para clínicas, hospitales y farmacias en Egipto, Arabia Saudita, Italia y Latinoamérica.',
    image: '/mesestra.webp',
    lang: 'es',
    dir: 'ltr',
    isLanguageHome: true
  },
  'about': {
    title: 'About Medestra | عن ميديسترا 2025 - د. محمود حسين وفريق التسويق الطبي الأخلاقي 360°',
    description: 'تعرّف على قصة تأسيس ميديسترا عام 2025 على يد د. محمود حسين (دكتور صيدلي وخبير تسويق طبي) لبناء مفهوم التسويق الطبي الإلكتروني الأخلاقي 360° وأكاديمية ميديسترا في مصر، السعودية، إيطاليا، وأمريكا اللاتينية.',
    image: '/photos/founders.webp'
  },
  'services': {
    title: 'Medical Marketing Services | خدمات ميديسترا للتسويق الطبي والذكاء الاصطناعي',
    description: 'خدمات التسويق الطبي المتكاملة من ميديسترا في مصر والسعودية وإيطاليا: SEO طبي، إعلانات جوجل وميتا، صناعة المحتوى، أتمتة خدمة المرضى، ومنظومات الذكاء الفائق.',
    image: '/photos/service-bobo.webp'
  },
  'markets': {
    title: 'Target Markets: Egypt, Saudi Arabia & Italy | الأسواق المستهدفة - ميديسترا',
    description: 'تقدم ميديسترا حلول التسويق الطبي والتحول الرقمي للعيادات والمستشفيات في مصر، المملكة العربية السعودية، وإيطاليا وفق المعايير المحلية لكل سوق.'
  },
  'contact': {
    title: 'Contact Medestra | تواصل مع ميديسترا للتسويق الطبي',
    description: 'تواصل مع فريق خبراء ميديسترا لحجز استشارة تسويقية مجانية لعيادتك أو مستشفاك في مصر، السعودية، إيطاليا، وأمريكا اللاتينية.',
    image: '/photos/contact-hero.webp'
  },
  'faq': {
    title: 'FAQ | الأسئلة الشائعة حول التسويق الطبي - ميديسترا',
    description: 'إجابات وافية حول خدمات التسويق الطبي للعيادات والمستشفيات، إعلانات جوجل وميتا، وتحسين محركات البحث في مصر والسعودية وإيطاليا.'
  },
  'academy': {
    title: 'Medestra Academy | أكاديمية ميديسترا للتسويق الطبي وإدارة العيادات',
    description: 'دورات تدريبية متخصصة وكتب عملية في التسويق الطبي الرقمي، إعلانات ميتا، ومبيعات الصيدليات للأطباء والصيادلة في مصر، السعودية، إيطاليا، وأمريكا اللاتينية.',
    image: '/photos/courses.webp'
  },
  'courses': {
    title: 'Medical Marketing Courses | دورات التسويق الطبي - أكاديمية ميديسترا',
    description: 'اكتشف دورات أكاديمية ميديسترا الاحترافية في التسويق الطبي وإعلانات العيادات ومبيعات الصيدليات في مصر والسعودية وإيطاليا.',
    image: '/photos/courses.webp'
  },
  'books': {
    title: 'Medical Marketing Books | كتب ميديسترا في التسويق الطبي',
    description: 'مؤلفات وإصدارات ميديسترا المتخصصة في بناء العلامات التجارية الطبية وتسويق العيادات والصيدليات.',
    image: '/photos/books.webp'
  },
  'verify-certificate': {
    title: 'Verify Certificate | التحقق من شهادات أكاديمية ميديسترا',
    description: 'تحقق من صحة وموثوقية الشهادات الصادرة عن أكاديمية ميديسترا للتسويق الطبي عبر الرقم التسلسلي للشهادة.'
  },
  'policies': {
    title: 'Privacy Policy & Terms | السياسات والشروط - ميديسترا',
    description: 'سياسة الخصوصية وشروط الاستخدام الخاصة بموقع وخدمات ميديسترا للتسويق الطبي.'
  },
  'checkout': {
    title: 'Checkout | إتمام الطلب - ميديسترا',
    description: 'إتمام شراء الدورات التدريبية والمنتجات الرقمية من ميديسترا بأمان.',
    noindex: true
  },
  'products': {
    title: 'MePOS System | Integrated Pharmacy ERP & POS Software — Medestra',
    description: 'MePOS by Medestra — Integrated Pharmacy ERP & POS system for individual pharmacies and pharmacy chains across Egypt, Saudi Arabia (KSA), Italy, and Latin America. Fast POS, FEFO expiry control, inventory, accounting, and HR.',
    image: '/photos/mepos-hero.webp'
  },
  'products/mepos': {
    title: 'MePOS System | Integrated Pharmacy ERP & POS Software — Medestra',
    description: 'MePOS by Medestra — Integrated Pharmacy ERP & POS system for individual pharmacies and pharmacy chains across Egypt, Saudi Arabia (KSA), Italy, and Latin America. Fast POS, FEFO expiry control, inventory, accounting, and HR.',
    image: '/photos/mepos-hero.webp',
    canonicalOverride: 'https://medestra.me/products/'
  },
  'meni-clinic': {
    title: 'Meni Clinic CRM | Smart Management System for Medical Clinics & Poly Clinics — Medestra',
    description: 'Meni Clinic by Medestra — Specialized CRM & clinic management system exclusively for Medical Clinics and Poly Clinics across Egypt, Saudi Arabia (KSA), and Italy. Manage bookings, patient EMR, live waiting lounge simulation, finances, and analytics.',
    image: '/photos/meniclinic background.webp'
  },
  'products/meni-clinic': {
    title: 'Meni Clinic CRM | Smart Management System for Medical Clinics & Poly Clinics — Medestra',
    description: 'Meni Clinic by Medestra — Specialized CRM & clinic management system exclusively for Medical Clinics and Poly Clinics across Egypt, Saudi Arabia (KSA), and Italy. Manage bookings, patient EMR, live waiting lounge simulation, finances, and analytics.',
    image: '/photos/meniclinic background.webp',
    canonicalOverride: 'https://medestra.me/meni-clinic/'
  },
  'blog': {
    title: 'Medestra Medical Marketing Blog | مدونة ميديسترا للتسويق الطبي والذكاء الاصطناعي',
    description: 'مقالات وأدلة متخصصة في التسويق الطبي، السيو للعيادات، الذكاء الفائق في الرعاية الصحية، واستراتيجيات نمو المنشآت الطبية في مصر والسعودية وإيطاليا.',
    image: '/photos/service-medical-content.webp'
  },
  'seo-playbook': {
    title: 'Medestra® SEO Content & Publishing Playbook | Medestra',
    description: 'Official YMYL Healthcare SEO Content & Publishing Playbook by Medestra for writing and publishing high-ranking medical articles across Egypt, Saudi Arabia (KSA), and Italy.',
    image: '/photos/SEO PLAY MEDESTRA.webp'
  },
  'seo-playbook/score': {
    title: 'Article Quality & Google Policy Evaluator | Medestra® SEO Playbook',
    description: 'Evaluate Arabic and English healthcare articles against Google Search Central & YMYL publishing policies with realistic scoring and clear reasons for strengths and weaknesses.',
    image: '/photos/SEO PLAY MEDESTRA.webp'
  },
  'meta-ads-master': {
    title: 'Meta Ads Master Class for Healthcare | كورس إعلانات ميتا للقطاع الطبي - ميديسترا',
    description: 'تعلم احتراف إعلانات فيسبوك وإنستجرام للعيادات والمستشفيات والمنتجات الطبية دون حظر وبأعلى عائد على الاستثمار.',
    image: '/photos/courses.webp'
  },
  'meta-ads-manager': {
    title: 'Meta Ads Manager Simulator | محاكي مدير إعلانات ميتا الطبي - ميديسترا',
    description: 'أداة تفاعلية لتعلم وإدارة حملات إعلانات ميتا المخصصة للقطاع الطبي.',
    image: '/photos/courses.webp'
  },
  'pharmacy-sales': {
    title: 'Pharmacy Sales Mastery Course | كورس مبيعات الصيدليات - ميديسترا',
    description: 'دورة تدريبية شاملة لمضاعفة مبيعات الصيدليات وبناء ولاء العملاء في مصر والسعودية وإيطاليا.',
    image: '/photos/pharmacy.webp'
  },
  'bobo': {
    title: 'BoBo Super Intelligence | بوبو للذكاء الفائق - وكيل الذكاء الاصطناعي الطبي من ميديسترا',
    description: 'تعرف على BoBo أول منظومة ذكاء فائق (Super Intelligence) مستقلة لخدمة العيادات والمستشفيات والشركات الطبية في مصر والسعودية وإيطاليا.',
    image: '/photos/service-bobo.webp'
  },
  'medestra-admin-tools-cert-gen-8x9q': {
    title: 'Medestra Admin Tools',
    description: 'Internal certificate management tool.',
    noindex: true
  },
  'dr-salah-qari': {
    title: 'Dr. Salah Qari Presentation | Medestra',
    description: 'Private presentation by Medestra.',
    noindex: true
  }
};

const serviceMeta = {
  'bobo-super-intelligence': {
    title: 'BoBo Super Intelligence Service | خدمة منظومات الذكاء الفائق الطبي - ميديسترا',
    description: 'منظومة BoBo للذكاء الفائق المستقل لخدمة العيادات والمستشفيات والشركات الطبية في مصر والسعودية وإيطاليا وأمريكا اللاتينية.',
    image: '/photos/service-bobo.webp',
    canonicalOverride: 'https://medestra.me/bobo/'
  },
  'social-media': {
    title: 'Medical Social Media Management | إدارة السوشيال ميديا الطبية - ميديسترا',
    description: 'إدارة احترافية لحسابات التواصل الاجتماعي للعيادات والأطباء والمستشفيات في مصر والسعودية وإيطاليا وأمريكا اللاتينية.',
    image: '/photos/service-social-media.webp'
  },
  'ecommerce': {
    title: 'Healthcare E-Commerce Marketing | تسويق المتاجر الطبية والمكملات - ميديسترا',
    description: 'حلول تسويق متكاملة للمتاجر الإلكترونية الطبية والصيدليات الأونلاين ومكملات التغذية في مصر والسعودية وإيطاليا وأمريكا اللاتينية.',
    image: '/photos/service-ecommerce.webp'
  },
  'customer-service': {
    title: 'Medical Customer Service & CRM | خدمة عملاء العيادات والاحتفاظ بالمرضى - ميديسترا',
    description: 'أتمتة خدمة المرضى عبر واتساب وتدريب فرق الكول سنتر لرفع معدل حجوزات العيادات والمراكز الطبية في مصر والسعودية وإيطاليا وأمريكا اللاتينية.',
    image: '/photos/service-customer-service.webp'
  },
  'medical-content': {
    title: 'Medical Content Marketing & SEO | صناعة المحتوى الطبي والسيو - ميديسترا',
    description: 'كتابة وإنتاج محتوى طبي موثوق متوافق مع معايير E-E-A-T لتحسين ظهور العيادات والمستشفيات في مصر والسعودية وإيطاليا وأمريكا اللاتينية.',
    image: '/photos/service-medical-content.webp'
  },
  'web-mobile': {
    title: 'Medical Web & Mobile App Development | تصميم مواقع وتطبيقات طبية - ميديسترا',
    description: 'تصميم وتطوير مواقع إلكترونية وتطبيقات حجز طبية سريعة ومتوافقة مع معايير السيو في مصر والسعودية وإيطاليا وأمريكا اللاتينية.',
    image: '/photos/service-web-mobile.webp'
  },
  'team-training': {
    title: 'Healthcare Marketing Team Training | تدريب فرق التسويق والمبيعات الطبية - ميديسترا',
    description: 'برامج تدريبية متخصصة لتأهيل فرق التسويق والمبيعات وخدمة العملاء في المؤسسات الصحية في مصر والسعودية وإيطاليا وأمريكا اللاتينية.',
    image: '/photos/service-team-training.webp'
  },
  'video-ai-production': {
    title: 'Video Editing, Medical Design & AI Video Production | مونتاج الفيديو والتصميم وإنتاج فيديوهات الـ AI - ميديسترا',
    description: 'استوديو ميديسترا لتحرير ومونتاج الفيديوهات الاحترافي (DaVinci Resolve و Premiere Pro) وتصميم الصور الطبية وإنتاج فيديوهات الذكاء الاصطناعي (AI Video Production) للعيادات والمستشفيات وشركات المكملات في مصر والسعودية وإيطاليا وأمريكا اللاتينية.',
    image: '/photos/videograph.webp'
  },
  'healthcare-market-intelligence': {
    title: 'Healthcare Market Intelligence | تحليل الأسواق والفرص في القطاع الطبي - ميديسترا',
    description: 'خدمة Healthcare Market Intelligence من ميديسترا لتحليل الأسواق والفرص في القطاع الطبي: حجم السوق، اتجاهات السوق، تحليل المنافسين والأسعار، تحليل طلب المرضى وأكثر الخدمات طلباً، دراسة دخول الأسواق الجديدة والتوسع الجغرافي في مصر، السعودية، إيطاليا، وأمريكا اللاتينية.',
    image: '/photos/Healthcare Market Intelligence.webp'
  }
};

const pages = Object.keys(pageMeta);
const services = Object.keys(serviceMeta);

/**
 * Encodes a file path for use in a URL (encodes spaces and special chars, keeps slashes).
 */
function encodeImagePath(p) {
  return p.split('/').map(segment => encodeURIComponent(segment)).join('/');
}

// Pre-generated 1200x630 JPEG Open Graph social card map (100% compatible with LinkedIn, WhatsApp, Facebook, X)
const ogImageMap = new Map();

async function ensureOgJpeg(relImagePath) {
  if (!relImagePath) return null;
  let decoded = relImagePath;
  try { decoded = decodeURIComponent(relImagePath); } catch {}
  if (decoded === '/mesestra.webp') return null;
  if (ogImageMap.has(decoded)) return ogImageMap.get(decoded);

  const srcPath = path.join(distDir, decoded.replace(/^\/+/, ''));
  if (!fs.existsSync(srcPath)) return null;

  const ogDir = path.join(distDir, 'og');
  if (!fs.existsSync(ogDir)) fs.mkdirSync(ogDir, { recursive: true });

  const baseName = path.basename(decoded, path.extname(decoded))
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48) || 'card';
  const shortHash = crypto.createHash('md5').update(decoded).digest('hex').slice(0, 6);
  const outName = `${baseName}-${shortHash}.jpg`;
  const outPath = path.join(ogDir, outName);

  try {
    await sharp(srcPath)
      .resize(1200, 630, { fit: 'cover', position: 'attention' })
      .withXmp(XMP_PACKET)
      .withExif({ IFD0: { Copyright: COPYRIGHT_TEXT, Artist: CREATOR_NAME } })
      .jpeg({ quality: 84, mozjpeg: true })
      .toFile(outPath);
    const outUrl = `${BASE_URL}/og/${outName}`;
    ogImageMap.set(decoded, outUrl);
    return outUrl;
  } catch (err) {
    console.warn(`[og-gen] Failed for ${decoded}:`, err.message);
    return null;
  }
}

function normalizeImageUrl(imgPathOrUrl) {
  if (!imgPathOrUrl) return `${BASE_URL}/mesestra.webp`;
  if (/^https?:\/\//i.test(imgPathOrUrl)) return imgPathOrUrl;
  let decoded = imgPathOrUrl;
  try { decoded = decodeURIComponent(imgPathOrUrl); } catch {}
  return `${BASE_URL}${encodeImagePath(decoded.startsWith('/') ? decoded : '/' + decoded)}`;
}

function buildLicensableImageNode(imgPathOrUrl, caption) {
  const absUrl = normalizeImageUrl(imgPathOrUrl);
  return {
    '@type': 'ImageObject',
    contentUrl: absUrl,
    url: absUrl,
    ...(caption ? { name: caption, caption } : {}),
    license: LICENSE_URL,
    acquireLicensePage: ACQUIRE_LICENSE_URL,
    creditText: CREATOR_NAME,
    copyrightNotice: COPYRIGHT_TEXT,
    creator: {
      '@type': 'Organization',
      '@id': `${BASE_URL}/#organization`,
      name: CREATOR_NAME,
      url: `${BASE_URL}/`
    }
  };
}

function buildLicensableImagesSchema(imagesList) {
  const seen = new Set();
  const graph = [];
  for (const item of imagesList) {
    const imgPath = typeof item === 'string' ? item : item?.url || item?.image;
    if (!imgPath) continue;
    const absUrl = normalizeImageUrl(imgPath);
    if (seen.has(absUrl)) continue;
    seen.add(absUrl);
    const caption = typeof item === 'string' ? undefined : item?.caption || item?.title;
    graph.push(buildLicensableImageNode(absUrl, caption));
  }
  if (graph.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@graph': graph
  };
}

function resolveOgImage(image) {
  if (!image) {
    return { url: `${BASE_URL}/mesestra.webp`, type: 'image/webp', isJpeg: false };
  }
  let decoded = image;
  try { decoded = decodeURIComponent(image); } catch {}
  const generated = ogImageMap.get(decoded);
  if (generated) {
    return { url: generated, type: 'image/jpeg', isJpeg: true };
  }
  return { url: `${BASE_URL}${encodeImagePath(decoded)}`, type: 'image/webp', isJpeg: false };
}

/**
 * Updates canonical, hreflang, og:url, twitter:url, title, description (and optional OG/robots tags).
 */
function buildPageHtml(html, { title, description, image, url, author, date, type = 'website', noindex = false, breadcrumbs = [], bodyHtml = '', extraSchemas = [], keywords = [], category = '', lang = 'en', dir = 'ltr', isLanguageHome = false, pageImages = [] }) {
  const safeTitle = title.replace(/"/g, '&quot;');
  const safeDesc = description.replace(/"/g, '&quot;');

  let cleanHtml = html.replace(/<html\s+lang="[^"]*"\s+dir="[^"]*">/i, `<html lang="${lang}" dir="${dir}">`);

  // If noindex, replace existing robots meta instead of adding a duplicate
  if (noindex) {
    cleanHtml = cleanHtml.replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
      '<meta name="robots" content="noindex, nofollow" />'
    );
  }

  // Replace canonical URL so subpages always point canonical to their own URL
  cleanHtml = cleanHtml.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, `<link rel="canonical" href="${url}" />`);

  // Keep reciprocal hreflang tags ONLY on multilingual homepages (/, /en/, /ar/, /it/, /es/);
  // strip homepage hreflang links from single-URL inner pages to prevent GSC hreflang conflicts
  if (!isLanguageHome) {
    cleanHtml = cleanHtml
      .replace(/\s*<!--\s*hreflang[^>]*-->/gi, '')
      .replace(/\s*<link\s+rel="alternate"\s+hreflang="[^"]*"\s+href="[^"]*"\s*\/?>/gi, '');
  }

  // Strip ALL existing og: and twitter: meta tags (both name= and property=) to avoid duplicates
  cleanHtml = cleanHtml
    .replace(/<meta\s+(?:property|name)="og:[^"]*"[^>]*>/gi, '')
    .replace(/<meta\s+(?:property|name)="twitter:[^"]*"[^>]*>/gi, '');

  // Replace <title>
  cleanHtml = cleanHtml.replace(
    /<title>[^<]*<\/title>/i,
    `<title>${safeTitle}</title>`
  );

  // Replace meta description
  cleanHtml = cleanHtml.replace(
    /<meta\s+name="description"[\s\S]*?content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${safeDesc}" />`
  );

  // Replace meta keywords per route/article when provided
  if (Array.isArray(keywords) && keywords.length > 0) {
    const safeKeywords = keywords.join(', ').replace(/"/g, '&quot;');
    cleanHtml = cleanHtml.replace(
      /<meta\s+name="keywords"[\s\S]*?content="[^"]*"\s*\/?>/i,
      `<meta name="keywords" content="${safeKeywords}" />`
    );
  }

  const ogImg = resolveOgImage(image);
  const imageUrl = ogImg.url;

  let headTags = `
    <!-- Route SEO & OG Tags -->
    <meta property="og:title" content="${safeTitle}" />
    <meta property="og:description" content="${safeDesc}" />
    <meta property="og:image" content="${imageUrl}" />
    <meta property="og:image:secure_url" content="${imageUrl}" />
    <meta property="og:image:type" content="${ogImg.type}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${safeTitle}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:type" content="${type}" />
    <meta property="og:site_name" content="Medestra" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:url" content="${url}" />
    <meta name="twitter:title" content="${safeTitle}" />
    <meta name="twitter:description" content="${safeDesc}" />
    <meta name="twitter:image" content="${imageUrl}" />
    <meta name="twitter:image:alt" content="${safeTitle}" />`;

  if (type === 'article') {
    const isMahmoud = /mahmoud|محمود/i.test(author || '');
    const isSonia = /sonia|hern[aá]ndez/i.test(author || '');
    const plainBodyWords = (bodyHtml || '').replace(/<[^>]+>/g, ' ').trim();
    const wordCount = plainBodyWords ? plainBodyWords.split(/\s+/).length : 0;
    const kwList = Array.isArray(keywords) ? keywords : [];
    const blogPostingSchema = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      headline: title.replace(/\s*\|\s*Medestra Blog$/, ''),
      description,
      image: imageUrl,
      url,
      ...(category ? { articleSection: category } : {}),
      ...(kwList.length > 0 ? { keywords: kwList.join(', ') } : {}),
      ...(wordCount > 0 ? { wordCount } : {}),
      isAccessibleForFree: true,
      about: [
        { '@type': 'Thing', name: 'Medical Digital Marketing' },
        { '@type': 'Country', name: 'Egypt' },
        { '@type': 'Country', name: 'Saudi Arabia' },
        { '@type': 'Country', name: 'Italy' },
        { '@type': 'Place', name: 'Latin America' }
      ],
      author: {
        '@type': 'Person',
        name: author || 'Medestra',
        ...(isMahmoud ? {
          url: 'https://www.linkedin.com/in/pharmacist-mahmoud',
          image: `${BASE_URL}/photos/dr-mahmoud-hussein.webp`
        } : isSonia ? {
          url: 'https://www.linkedin.com/in/sonia-marcela-hernandez-26972369/',
          sameAs: 'https://www.linkedin.com/in/sonia-marcela-hernandez-26972369/',
          jobTitle: 'International Business Manager at Medestra',
          image: `${BASE_URL}/photos/zoni%20utu.webp`
        } : {})
      },
      publisher: {
        '@type': 'Organization',
        name: 'Medestra',
        url: `${BASE_URL}/`,
        logo: { '@type': 'ImageObject', url: `${BASE_URL}/mesestra.webp` }
      },
      datePublished: date,
      dateModified: date
    };
    if (category) {
      headTags += `\n    <meta property="article:section" content="${category.replace(/"/g, '&quot;')}" />`;
    }
    kwList.slice(0, 10).forEach(kw => {
      headTags += `\n    <meta property="article:tag" content="${String(kw).replace(/"/g, '&quot;')}" />`;
    });
    headTags += `\n    <script type="application/ld+json">${JSON.stringify(blogPostingSchema)}</script>`;
  }

  if (Array.isArray(extraSchemas) && extraSchemas.length > 0 && !noindex) {
    extraSchemas.forEach(schema => {
      headTags += `\n    <script type="application/ld+json">${JSON.stringify(schema)}</script>`;
    });
  }

  if (!noindex) {
    const routeImgs = [];
    if (image) routeImgs.push({ url: image, caption: title });
    if (imageUrl && (!image || imageUrl !== normalizeImageUrl(image))) {
      routeImgs.push({ url: imageUrl, caption: title });
    }
    (pageImages || []).forEach(pi => routeImgs.push(pi));
    if (routeImgs.length === 0) {
      routeImgs.push({ url: '/mesestra.webp', caption: title });
    }
    const licensableGraph = buildLicensableImagesSchema(routeImgs);
    if (licensableGraph) {
      headTags += `\n    <script type="application/ld+json">${JSON.stringify(licensableGraph)}</script>`;
    }
  }

  if (breadcrumbs.length > 0 && !noindex) {
    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((b, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: b.name,
        item: b.item
      }))
    };
    headTags += `\n    <script type="application/ld+json">${JSON.stringify(breadcrumbSchema)}</script>`;
  }

  if (author) {
    headTags += `\n    <meta name="author" content="${author}" />\n    <meta property="article:author" content="${author}" />`;
  }
  if (date) {
    headTags += `\n    <meta property="article:published_time" content="${date}" />`;
  }

  // Replace pre-mount #root shell with route-specific heading, body & nav (replaced cleanly on React mount; visible to Bing/AI static HTML parsers!)
  const navHtml = `<header style="max-width:72rem;margin:0 auto 2rem"><nav aria-label="Site Navigation" style="display:flex;flex-wrap:wrap;gap:1rem;font-size:0.875rem;color:#cbd5e1"><a href="/" style="color:#ffffff;font-weight:700">Medestra</a><a href="/about/" style="color:#cbd5e1">About Us</a><a href="/services/" style="color:#cbd5e1">Services</a><a href="/bobo/" style="color:#cbd5e1">BoBo Super Intelligence</a><a href="/products/" style="color:#cbd5e1">MePOS</a><a href="/meni-clinic/" style="color:#cbd5e1">Meni Clinic</a><a href="/blog/" style="color:#cbd5e1">Blog</a><a href="/academy/" style="color:#cbd5e1">Academy</a><a href="/faq/" style="color:#cbd5e1">FAQ</a><a href="/contact/" style="color:#cbd5e1">Contact</a></nav></header>`;
  cleanHtml = cleanHtml.replace(
    /<!-- PRE_MOUNT_SHELL_START -->[\s\S]*?<!-- PRE_MOUNT_SHELL_END -->/i,
    `<div style="min-height:100svh;background:#0a0f18;color:#ffffff;padding:6rem 1.5rem 3rem;font-family:sans-serif">\n      ${navHtml}\n      <main style="max-width:72rem;margin:0 auto">\n        <article>\n          <h1 style="font-size:2.5rem;font-weight:900;line-height:1.15;margin:0 0 1rem;color:#ffffff">${safeTitle.split('|')[0].trim()}</h1>\n          <p style="max-width:46rem;line-height:1.7;color:#cbd5e1">${safeDesc}</p>\n          ${bodyHtml}\n        </article>\n      </main>\n    </div>`
  );

  // Inject route SEO tags AFTER <meta name="viewport"> so <meta charset="utf-8" /> stays in the first 1024 bytes!
  if (/<meta\s+name="viewport"[^>]*>/i.test(cleanHtml)) {
    return cleanHtml.replace(/(<meta\s+name="viewport"[^>]*>)/i, `$1${headTags}`);
  }
  return cleanHtml.replace('<head>', `<head>${headTags}`);
}

const tsContent = fs.readFileSync(path.join(__dirname, 'data', 'blogPosts.ts'), 'utf-8');
const blogPosts = [];
const slugs = [...tsContent.matchAll(/slug:\s*["']([^"']+)["']/g)].map(m => m[1]);

slugs.forEach(slug => {
  const blockStart = tsContent.indexOf(`slug: "${slug}"`) !== -1
    ? tsContent.indexOf(`slug: "${slug}"`)
    : tsContent.indexOf(`slug: '${slug}'`);
  const nextSlugIdx = tsContent.indexOf('slug:', blockStart + 10);
  const block = nextSlugIdx !== -1 ? tsContent.slice(blockStart, nextSlugIdx) : tsContent.slice(blockStart);

  const primaryLangMatch = /primaryLang:\s*(["'])(.*?)\1/.exec(block);
  const primaryLang = primaryLangMatch ? primaryLangMatch[2] : undefined;
  const titleArMatch = /title_ar:\s*(["'])(.*?)\1/.exec(block);
  const titleEnMatch = /title_en:\s*(["'])(.*?)\1/.exec(block);
  const titleEsMatch = /title_es:\s*(["'])(.*?)\1/.exec(block);
  const descArMatch = /excerpt_ar:\s*(["'])(.*?)\1/.exec(block);
  const descEnMatch = /excerpt_en:\s*(["'])(.*?)\1/.exec(block);
  const descEsMatch = /excerpt_es:\s*(["'])(.*?)\1/.exec(block);
  const bodyArMatch = /content_ar:\s*`([\s\S]*?)`/.exec(block);
  const bodyEnMatch = /content_en:\s*`([\s\S]*?)`/.exec(block);
  const bodyEsMatch = /content_es:\s*`([\s\S]*?)`/.exec(block);
  const imageMatch = /coverImage:\s*(["'])(.*?)\1/.exec(block);
  const authorEnMatch = /author_en:\s*(["'])(.*?)\1/.exec(block);
  const authorArMatch = /author_ar:\s*(["'])(.*?)\1/.exec(block);
  const dateMatch = /date:\s*(["'])(.*?)\1/.exec(block);
  const catEnMatch = /category_en:\s*(["'])(.*?)\1/.exec(block);
  const catArMatch = /category_ar:\s*(["'])(.*?)\1/.exec(block);
  const catEsMatch = /category_es:\s*(["'])(.*?)\1/.exec(block);
  const kwBlockMatch = /keywords:\s*\[([\s\S]*?)\]/.exec(block);
  const keywords = kwBlockMatch
    ? [...kwBlockMatch[1].matchAll(/["']([^"']+)["']/g)].map(m => m[1])
    : [];

  const titleEn = (titleEnMatch && titleEnMatch[2]) || (titleArMatch && titleArMatch[2]) || slug;
  const titleAr = (titleArMatch && titleArMatch[2]) || titleEn;
  const titleEs = (titleEsMatch && titleEsMatch[2]) || titleEn;
  const descEn = (descEnMatch && descEnMatch[2]) || (descArMatch && descArMatch[2]) || '';
  const descAr = (descArMatch && descArMatch[2]) || descEn;
  const descEs = (descEsMatch && descEsMatch[2]) || descEn;
  const bodyEn = bodyEnMatch ? bodyEnMatch[1].trim() : (bodyArMatch ? bodyArMatch[1].trim() : '');
  const bodyAr = bodyArMatch ? bodyArMatch[1].trim() : bodyEn;
  const bodyEs = bodyEsMatch ? bodyEsMatch[1].trim() : bodyEn;

  blogPosts.push({
    slug,
    primaryLang,
    title: titleEn,
    titleEn,
    titleAr,
    titleEs,
    description: descEn,
    descEn,
    descAr,
    descEs,
    bodyHtml: bodyEn,
    bodyEn,
    bodyAr,
    bodyEs,
    image: imageMatch ? imageMatch[2] : '/photos/default-og.webp',
    author: (authorEnMatch && authorEnMatch[2]) || (authorArMatch && authorArMatch[2]) || 'Medestra',
    authorAr: (authorArMatch && authorArMatch[2]) || (authorEnMatch && authorEnMatch[2]) || 'Medestra',
    date: dateMatch ? dateMatch[2] : new Date().toISOString().split('T')[0],
    category: (catEnMatch && catEnMatch[2]) || 'Medical Digital Marketing',
    categoryAr: (catArMatch && catArMatch[2]) || (catEnMatch && catEnMatch[2]) || 'التسويق الطبي',
    categoryEs: (catEsMatch && catEsMatch[2]) || (catEnMatch && catEnMatch[2]) || 'Marketing Médico',
    keywords
  });
});

const blogListHtml = `<h2>أحدث مقالات ميديسترا الطبية — Latest Articles</h2><ul>` +
  blogPosts.map(p => `<li><a href="/blog/${p.slug}/">${p.title}</a> — ${p.description}</li>`).join('') +
  `</ul>`;

const foundersHtml = `
  <section>
    <h2>مؤسسو ميديسترا — Medestra Founders &amp; Leadership</h2>
    <figure>
      <img src="https://medestra.me/photos/dr-mahmoud-hussein.webp" alt="Dr. Mahmoud Hussein - د. محمود حسين مؤسس ومدير تنفيذي ميديسترا" width="300" height="300" />
      <figcaption><strong>Dr. Mahmoud Hussein (د. محمود حسين)</strong> — Founder &amp; CEO of Medestra (مؤسس والمدير التنفيذي لشركة ميديسترا)</figcaption>
    </figure>
    <figure>
      <img src="https://medestra.me/photos/dr-omaima-ali.webp" alt="Dr. Omaima Ali - د. أميمة علي شريك مؤسس ومدير علاقات العملاء ميديسترا" width="300" height="300" />
      <figcaption><strong>Dr. Omaima Ali (د. أميمة علي)</strong> — Co-Founder &amp; CRM Manager of Medestra (شريك مؤسس ومدير قسم علاقات العملاء في ميديسترا)</figcaption>
    </figure>
  </section>`;

const policiesLicenseHtml = `
  <section id="image-licensing">
    <h2>Image Copyright &amp; Commercial Media Licensing Terms — Medestra®</h2>
    <p>© 2025–2027 Medestra Medical Digital Marketing (https://medestra.me | Tax Reg. No.: 773-830-537). All Rights Reserved across Egypt, Saudi Arabia (KSA), Italy, and Latin America.</p>
    <p>Every image, medical infographic, team portrait, and product screenshot published on https://medestra.me carries embedded IPTC/XMP rights metadata and Google ImageObject licensing declarations. Commercial reuse, redistribution, or AI training requires prior written permission obtained via our <a href="https://medestra.me/contact/">Contact &amp; Media Licensing page</a> or <a href="mailto:marketing@medestra.me">marketing@medestra.me</a>. Full terms: <a href="https://medestra.me/COPYRIGHT.txt">https://medestra.me/COPYRIGHT.txt</a>.</p>
  </section>`;

const homePageImages = [
  { url: '/mesestra.webp', caption: 'Medestra Medical Digital Marketing Official Logo' },
  { url: '/medestra-circle.webp', caption: 'Medestra® Circular Brand Emblem' },
  { url: '/photos/BoBo.webp', caption: 'BoBo Super Intelligence — Medestra Medical AI Mascot' },
  { url: '/photos/BoBo-winking.webp', caption: 'BoBo Super Intelligence Healthcare Assistant — Medestra' },
  { url: '/photos/service-bobo.webp', caption: 'BoBo Super Intelligence Healthcare AI — Medestra' },
  { url: '/photos/mepos-hero.webp', caption: 'MePOS Pharmacy ERP & POS System — Medestra' },
  { url: '/photos/meniclinic background.webp', caption: 'Meni Clinic CRM — Medical Clinics & Poly Clinics' },
  { url: '/photos/service-social-media.webp', caption: 'Medical Social Media & Paid Ads — Medestra' },
  { url: '/photos/service-medical-content.webp', caption: 'Medical Content Marketing & SEO — Medestra' },
  { url: '/photos/service-customer-service.webp', caption: 'Medical Customer Service & Patient CRM — Medestra' },
  { url: '/photos/service-ecommerce.webp', caption: 'Healthcare E-Commerce Management — Medestra' },
  { url: '/photos/service-web-mobile.webp', caption: 'Medical Website & Mobile App Development — Medestra' },
  { url: '/photos/videograph.webp', caption: 'Medical Video Editing & AI Video Production — Medestra' },
  { url: '/photos/Healthcare Market Intelligence.webp', caption: 'Healthcare Market Intelligence — Medestra' },
  { url: '/photos/service-team-training.webp', caption: 'Healthcare Marketing Team Training — Medestra' },
  { url: '/photos/hero-thumbs/bobo-si.webp', caption: 'BoBo Super Intelligence Thumbnail' },
  { url: '/photos/hero-thumbs/mepos.webp', caption: 'MePOS Pharmacy System Thumbnail' },
  { url: '/photos/hero-thumbs/meniclinic.webp', caption: 'Meni Clinic CRM Thumbnail' },
  { url: '/photos/hero-thumbs/social-media.webp', caption: 'Medical Social Media Thumbnail' },
  { url: '/photos/hero-thumbs/medical-content.webp', caption: 'Medical SEO & Content Thumbnail' },
  { url: '/photos/hero-thumbs/customer-service.webp', caption: 'Patient CRM Thumbnail' },
  { url: '/photos/hero-thumbs/ecommerce.webp', caption: 'Healthcare E-Commerce Thumbnail' },
  { url: '/photos/hero-thumbs/web-mobile.webp', caption: 'Medical Web & Mobile Thumbnail' },
  { url: '/photos/hero-thumbs/video-ai-production.webp', caption: 'Video & AI Production Thumbnail' },
  { url: '/photos/hero-thumbs/healthcare-market-intelligence.webp', caption: 'Healthcare Market Intelligence Thumbnail' },
  { url: '/photos/hero-thumbs/team-training.webp', caption: 'Healthcare Team Training Thumbnail' },
  { url: '/photos of services/hospitals.webp', caption: 'Hospitals Digital Marketing — Medestra' },
  { url: '/photos of services/Supplement Companies.webp', caption: 'Supplement Companies Marketing — Medestra' },
  { url: '/photos of services/Cosmetics.webp', caption: 'Cosmetics & Skincare Marketing — Medestra' },
  { url: '/photos of services/OBGYN Centers.webp', caption: 'OB/GYN & Fertility Centers Marketing — Medestra' },
  { url: '/photos of services/Clinics.webp', caption: 'Clinics & Polyclinics Marketing — Medestra' },
  { url: '/photos of services/Pharmacies.webp', caption: 'Pharmacies & Pharmacy Chains Marketing — Medestra' },
  { url: '/photos of services/Medical Labs.webp', caption: 'Medical Labs & Diagnostic Centers Marketing — Medestra' }
];

const routePageImages = {
  en: homePageImages,
  ar: homePageImages,
  it: homePageImages,
  es: homePageImages,
  about: [
    { url: '/photos/founders.webp', caption: 'Medestra Founders & Leadership Team' },
    { url: '/photos/dr-mahmoud-hussein.webp', caption: 'Dr. Mahmoud Hussein — Founder & CEO of Medestra' },
    { url: '/photos/dr-omaima-ali.webp', caption: 'Dr. Omaima Ali — Co-Founder & CRM Manager of Medestra' },
    { url: '/photos/team/mahmoud.webp', caption: 'Dr. Mahmoud Hussein — Founder & CEO' },
    { url: '/photos/team/omaima.webp', caption: 'Dr. Omaima Ali — Co-Founder & CRM Manager' },
    { url: '/photos/team/zonia.webp', caption: 'Zonia Hernandez — International Business Manager' },
    { url: '/photos/team/omnia.webp', caption: 'Omnia Younis — Business Development Manager' },
    { url: '/photos/team/ahmed.webp', caption: 'Eng. Ahmed Farahat — Software Engineer' },
    { url: '/photos/team/nada.webp', caption: 'Eng. Nada Hamdy — Content Team Lead' },
    { url: '/photos/team/yasmin.webp', caption: 'Yasmin Alaa — Sales and Marketing Specialist' },
    { url: '/photos/team/rewan.webp', caption: 'Dr. Rewan Hendawy — Content Creator & SEO Specialist' },
    { url: '/photos/team/saif.webp', caption: 'Saif El-Din El-Awady — Senior Creative Strategist' }
  ],
  markets: [
    { url: '/photos/Egypt.webp', caption: 'Medestra Medical Marketing — Egypt' },
    { url: '/photos/Saudi.webp', caption: 'Medestra Medical Marketing — Saudi Arabia (KSA)' },
    { url: '/photos/Italy.webp', caption: 'Medestra Medical Marketing — Italy' },
    { url: '/photos/market-mexico.webp', caption: 'Medestra Medical Marketing — Mexico & LATAM' },
    { url: '/photos/market-colombia.webp', caption: 'Medestra Medical Marketing — Colombia & LATAM' }
  ],
  bobo: [
    { url: '/photos/service-bobo.webp', caption: 'BoBo Super Intelligence Hero' },
    { url: '/photos/bobo system.png', caption: 'BoBo Super Intelligence Autonomous Operations Console' },
    { url: '/photos/bobo-vs-chatbot.webp', caption: 'BoBo Super Intelligence vs Traditional Chatbots' },
    { url: '/photos/bobo-2027-pricing.png', caption: 'BoBo Super Intelligence 2027 Pricing & Plans' },
    { url: '/photos/super.webp', caption: 'Healthcare Artificial Superintelligence by Medestra' }
  ],
  products: [
    { url: '/photos/mepos-hero.webp', caption: 'MePOS Integrated Pharmacy ERP & POS System' },
    { url: '/photos/Mepos.png', caption: 'MePOS Pharmacy ERP & POS Interface Preview' },
    { url: '/photos/MEPOS BACK.webp', caption: 'MePOS Pharmacy Multi-Branch Platform' },
    { url: '/mepos-logo.webp', caption: 'MePOS System Logo — Medestra' }
  ],
  'products/mepos': [
    { url: '/photos/mepos-hero.webp', caption: 'MePOS Integrated Pharmacy ERP & POS System' },
    { url: '/photos/Mepos.png', caption: 'MePOS Pharmacy ERP & POS Interface Preview' },
    { url: '/photos/MEPOS BACK.webp', caption: 'MePOS Pharmacy Multi-Branch Platform' }
  ],
  'meni-clinic': [
    { url: '/photos/meniclinic background.webp', caption: 'Meni Clinic CRM Hero — Clinics & Poly Clinics' },
    { url: '/photos/menimeni.png', caption: 'Meni Clinic CRM Live Executive Clinic Dashboard' },
    { url: '/photos/Meni Clinic.webp', caption: 'Meni Clinic CRM Official Brand Logo' }
  ],
  'products/meni-clinic': [
    { url: '/photos/meniclinic background.webp', caption: 'Meni Clinic CRM Hero — Clinics & Poly Clinics' },
    { url: '/photos/menimeni.png', caption: 'Meni Clinic CRM Live Executive Clinic Dashboard' }
  ],
  'seo-playbook': [
    { url: '/photos/SEO PLAY MEDESTRA.webp', caption: 'Medestra® SEO Content & Publishing Playbook Cover' },
    { url: '/photos/SEO MEDESTRA.webp', caption: 'Medestra Healthcare YMYL SEO Guide' },
    { url: '/photos/Medestra SEO Article Structure Infographic.webp', caption: 'Medestra Medical SEO Article Structure Infographic' },
    { url: '/photos/Medestra SEO Article Structure Infographic.png', caption: 'Medestra Medical SEO Article Structure Infographic HD' }
  ],
  'seo-playbook/score': [
    { url: '/photos/SEO PLAY MEDESTRA.webp', caption: 'Medestra® Article Policy & Quality Evaluator' },
    { url: '/photos/SEO MEDESTRA.webp', caption: 'Medestra YMYL SEO Standards' }
  ],
  blog: blogPosts.map(p => ({ url: p.image, caption: p.titleEn })),
  contact: [
    { url: '/photos/contact-hero.webp', caption: 'Contact Medestra — Egypt, Saudi Arabia & Italy' },
    { url: '/photos/contact us medestra.webp', caption: 'Book a Medestra Healthcare Growth Consultation' }
  ]
};

// Create folders and index.html for dedicated healthcare sector landing pages (declared early for OG generation)
const sectorMeta = [
  {
    slug: 'hospitals',
    title: 'التسويق الطبي للمستشفيات والمراكز الطبية | Hospitals Marketing — Medestra',
    description: 'حلول التسويق الطبي الرقمي والذكاء الفائق للمستشفيات والمجمعات الطبية في مصر والسعودية وإيطاليا وأمريكا اللاتينية: سيو طبي للأقسام، إعلانات جوجل وميتا، وبوابات حجز المرضى.',
    image: '/photos%20of%20services/hospitals.webp'
  },
  {
    slug: 'supplements',
    title: 'تسويق شركات المكملات الغذائية والفيتامينات | Supplement Marketing — Medestra',
    description: 'وكالة متخصصة في تسويق شركات المكملات الغذائية والفيتامينات في مصر والسعودية وإيطاليا: إعلانات بدون حظر، متاجر إلكترونية، فيديوهات UGC، وأتمتة إعادة الشراء.',
    image: '/photos%20of%20services/Supplement%20Companies.webp'
  },
  {
    slug: 'cosmetics',
    title: 'تسويق شركات مستحضرات التجميل والعناية بالبشرة | Cosmetics Marketing — Medestra',
    description: 'حلول التسويق الرقمي والإنتاج السينمائي بالذكاء الاصطناعي ومتاجر التجارة الإلكترونية لشركات مستحضرات التجميل والـ Dermocosmetics في مصر والسعودية وإيطاليا.',
    image: '/photos%20of%20services/Cosmetics.webp'
  },
  {
    slug: 'obgyn-centers',
    title: 'تسويق مراكز النساء والتوليد والحقن المجهري | OBGYN Centers Marketing — Medestra',
    description: 'خدمات التسويق الطبي الأخلاقي وأتمتة خدمة المرضى لمراكز النساء والتوليد والخصوبة في مصر والسعودية وإيطاليا لزيادة حجوزات متابعة الحمل.',
    image: '/photos%20of%20services/OBGYN%20Centers.webp'
  },
  {
    slug: 'clinics',
    title: 'تسويق العيادات والمراكز الطبية | Clinics Digital Marketing — Medestra',
    description: 'حلول التسويق الطبي للعيادات والمراكز التخصصية في مصر والسعودية وإيطاليا: سيو خرائط جوجل، إعلانات جلب المرضى، وأتمتة متابعة الحجوزات.',
    image: '/photos%20of%20services/Clinics.webp'
  },
  {
    slug: 'pharmacies',
    title: 'تسويق الصيدليات ونظام MePOS لإدارة الصيدليات | Pharmacy Marketing — Medestra',
    description: 'حلول شاملة للصيدليات وسلاسل الصيدليات في مصر والسعودية وإيطاليا: نظام MePOS، المتجر الإلكتروني، تدريب مبيعات الصيادلة، والإعلانات المحلية.',
    image: '/photos%20of%20services/Pharmacies.webp'
  },
  {
    slug: 'medical-labs',
    title: 'تسويق المعامل الطبية ومراكز الأشعة | Medical Labs Marketing — Medestra',
    description: 'حلول التسويق الطبي الرقمي وبوابات حجز السحب المنزلي والسيو الطبي للمعامل ومراكز التحاليل والأشعة في مصر والسعودية وإيطاليا.',
    image: '/photos%20of%20services/Medical%20Labs.webp'
  }
];

(async () => {
// Pre-generate crisp 1200x630 JPEG Open Graph cards for LinkedIn, WhatsApp, Facebook & X
const allImages = new Set();
pages.forEach(p => { if (pageMeta[p]?.image) allImages.add(pageMeta[p].image); });
services.forEach(s => { if (serviceMeta[s]?.image) allImages.add(serviceMeta[s].image); });
sectorMeta.forEach(sec => { if (sec.image) allImages.add(sec.image); });
blogPosts.forEach(post => { if (post.image) allImages.add(post.image); });
await Promise.all([...allImages].map(img => ensureOgJpeg(img)));

// Create folders and index.html for basic pages
pages.forEach(page => {
  const dirPath = path.join(distDir, page);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
  const meta = pageMeta[page];
  const pageUrl = meta.canonicalOverride || `${BASE_URL}/${page}/`;
  const extraSchemas = [];
  if (page === 'bobo') {
    extraSchemas.push({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'BoBo Super Intelligence',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web, WhatsApp',
      url: `${BASE_URL}/bobo/`,
      image: `${BASE_URL}/photos/BoBo.webp`,
      description: meta.description,
      provider: { '@id': `${BASE_URL}/#organization` },
      areaServed: ['Egypt', 'Saudi Arabia', 'Italy', 'Latin America']
    });
  } else if (page === 'products' || page === 'products/mepos') {
    extraSchemas.push({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'MePOS System',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web, Windows, Cloud',
      url: `${BASE_URL}/products/`,
      image: `${BASE_URL}/photos/mepos-hero.webp`,
      description: meta.description,
      provider: { '@id': `${BASE_URL}/#organization` },
      areaServed: ['Egypt', 'Saudi Arabia', 'Italy', 'Latin America']
    });
  } else if (page === 'meni-clinic' || page === 'products/meni-clinic') {
    extraSchemas.push({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Meni Clinic CRM',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web, Cloud',
      url: `${BASE_URL}/meni-clinic/`,
      image: `${BASE_URL}/photos/meniclinic%20background.webp`,
      description: meta.description,
      provider: { '@id': `${BASE_URL}/#organization` },
      areaServed: ['Egypt', 'Saudi Arabia', 'Italy']
    });
  } else if (page === 'meta-ads-master' || page === 'pharmacy-sales') {
    extraSchemas.push({
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: meta.title.split('|')[0].trim(),
      description: meta.description,
      url: pageUrl,
      provider: { '@type': 'Organization', name: 'Medestra Academy', sameAs: `${BASE_URL}/academy/` }
    });
  }
  const pageHtml = buildPageHtml(indexHtmlContent, {
    title: meta.title,
    description: meta.description,
    image: meta.image,
    url: pageUrl,
    noindex: !!meta.noindex,
    lang: meta.lang || 'en',
    dir: meta.dir || 'ltr',
    isLanguageHome: !!meta.isLanguageHome,
    bodyHtml: page === 'blog' ? blogListHtml : page === 'about' ? foundersHtml : page === 'policies' ? policiesLicenseHtml : '',
    pageImages: routePageImages[page] || [],
    extraSchemas,
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: meta.title.split('|')[0].trim(), item: pageUrl }
    ]
  });
  fs.writeFileSync(path.join(dirPath, 'index.html'), pageHtml);
});

// Inject Licensable ImageObject JSON-LD into root dist/index.html as well
const rootLicensableGraph = buildLicensableImagesSchema(homePageImages);
if (rootLicensableGraph) {
  const rootWithImages = indexHtmlContent.replace(
    '</head>',
    `  <script type="application/ld+json">${JSON.stringify(rootLicensableGraph)}</script>\n</head>`
  );
  fs.writeFileSync(indexHtmlPath, rootWithImages);
}

// Create folders and index.html for services
services.forEach(service => {
  const dirPath = path.join(distDir, 'service', service);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
  const meta = serviceMeta[service];
  const serviceUrl = meta.canonicalOverride || `${BASE_URL}/service/${service}/`;
  const serviceHtml = buildPageHtml(indexHtmlContent, {
    title: meta.title,
    description: meta.description,
    image: meta.image,
    url: serviceUrl,
    extraSchemas: [{
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: meta.title.split('|')[0].trim(),
      description: meta.description,
      url: serviceUrl,
      provider: { '@type': 'Organization', name: 'Medestra', url: `${BASE_URL}/` },
      areaServed: [
        { '@type': 'Country', name: 'Egypt' },
        { '@type': 'Country', name: 'Saudi Arabia' },
        { '@type': 'Country', name: 'Italy' },
        { '@type': 'Place', name: 'Latin America' }
      ]
    }],
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'Services', item: `${BASE_URL}/services/` },
      { name: meta.title.split('|')[0].trim(), item: serviceUrl }
    ]
  });
  fs.writeFileSync(path.join(dirPath, 'index.html'), serviceHtml);
});

// Write index.html for dedicated healthcare sector landing pages
sectorMeta.forEach(sector => {
  const dirPath = path.join(distDir, 'sector', sector.slug);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
  const sectorUrl = `${BASE_URL}/sector/${sector.slug}/`;
  const sectorHtml = buildPageHtml(indexHtmlContent, {
    title: sector.title,
    description: sector.description,
    image: sector.image,
    url: sectorUrl,
    extraSchemas: [{
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: sector.title.split('|')[0].trim(),
      description: sector.description,
      url: sectorUrl,
      provider: { '@type': 'Organization', name: 'Medestra', url: `${BASE_URL}/` },
      areaServed: [
        { '@type': 'Country', name: 'Egypt' },
        { '@type': 'Country', name: 'Saudi Arabia' },
        { '@type': 'Country', name: 'Italy' },
        { '@type': 'Place', name: 'Latin America' }
      ]
    }],
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'Industries We Serve', item: `${BASE_URL}/#beneficiaries` },
      { name: sector.title.split('|')[0].trim(), item: sectorUrl }
    ]
  });
  fs.writeFileSync(path.join(dirPath, 'index.html'), sectorHtml);
});

// Create folders and index.html for blog posts with self-referencing canonicals, full SSG body & OG tags
blogPosts.forEach(post => {
  const dirPath = path.join(distDir, 'blog', post.slug);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }

  const postUrl = `${BASE_URL}/blog/${post.slug}/`;
  const customHtml = buildPageHtml(indexHtmlContent, {
    title: `${post.title} | Medestra Blog`,
    description: post.description,
    image: post.image,
    url: postUrl,
    author: post.author,
    date: post.date,
    type: 'article',
    category: post.category,
    keywords: post.keywords,
    bodyHtml: post.bodyHtml,
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'Blog', item: `${BASE_URL}/blog/` },
      { name: post.title, item: postUrl }
    ]
  });
  fs.writeFileSync(path.join(dirPath, 'index.html'), customHtml);
});

// Generate localized static routes (/ar/..., /es/..., /it/...) so direct visits & refreshes return HTTP 200 OK on GitHub Pages
const LOCALE_PREFIXES = ['ar', 'es', 'it'];
const SKIP_LOCALIZED_PAGES = new Set([
  'en',
  'ar',
  'es',
  'it',
  'medestra-admin-tools-cert-gen-8x9q',
  'dr-salah-qari',
]);

LOCALE_PREFIXES.forEach(lang => {
  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  pages.forEach(page => {
    if (SKIP_LOCALIZED_PAGES.has(page)) return;
    const meta = pageMeta[page];
    const dirPath = path.join(distDir, lang, page);
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
    const locUrl = `${BASE_URL}/${lang}/${page}/`;
    const html = buildPageHtml(indexHtmlContent, {
      title: meta.title,
      description: meta.description,
      image: meta.image,
      url: locUrl,
      noindex: !!meta.noindex,
      lang,
      dir,
      bodyHtml: page === 'blog' ? blogListHtml : page === 'about' ? foundersHtml : page === 'policies' ? policiesLicenseHtml : '',
      pageImages: routePageImages[page] || [],
      breadcrumbs: [
        { name: 'Home', item: `${BASE_URL}/${lang}/` },
        { name: meta.title.split('|')[0].trim(), item: locUrl }
      ]
    });
    fs.writeFileSync(path.join(dirPath, 'index.html'), html);
  });

  services.forEach(service => {
    const meta = serviceMeta[service];
    const dirPath = path.join(distDir, lang, 'service', service);
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
    const locUrl = `${BASE_URL}/${lang}/service/${service}/`;
    const html = buildPageHtml(indexHtmlContent, {
      title: meta.title,
      description: meta.description,
      image: meta.image,
      url: locUrl,
      lang,
      dir,
      breadcrumbs: [
        { name: 'Home', item: `${BASE_URL}/${lang}/` },
        { name: 'Services', item: `${BASE_URL}/${lang}/services/` },
        { name: meta.title.split('|')[0].trim(), item: locUrl }
      ]
    });
    fs.writeFileSync(path.join(dirPath, 'index.html'), html);
  });

  sectorMeta.forEach(sector => {
    const dirPath = path.join(distDir, lang, 'sector', sector.slug);
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
    const locUrl = `${BASE_URL}/${lang}/sector/${sector.slug}/`;
    const html = buildPageHtml(indexHtmlContent, {
      title: sector.title,
      description: sector.description,
      image: sector.image,
      url: locUrl,
      lang,
      dir,
      breadcrumbs: [
        { name: 'Home', item: `${BASE_URL}/${lang}/` },
        { name: sector.title.split('|')[0].trim(), item: locUrl }
      ]
    });
    fs.writeFileSync(path.join(dirPath, 'index.html'), html);
  });

  blogPosts.forEach(post => {
    const dirPath = path.join(distDir, lang, 'blog', post.slug);
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
    const useEs = lang === 'es';
    const useAr = lang === 'ar' && post.primaryLang !== 'en';
    const locTitle = useEs ? post.titleEs : useAr ? post.titleAr : post.titleEn;
    const locDesc = useEs ? post.descEs : useAr ? post.descAr : post.descEn;
    const locBody = useEs ? post.bodyEs : useAr ? post.bodyAr : post.bodyEn;
    const locAuthor = useAr ? post.authorAr : post.author;
    const locCategory = useEs ? post.categoryEs : useAr ? post.categoryAr : post.category;
    const locUrl = `${BASE_URL}/${lang}/blog/${post.slug}/`;
    const html = buildPageHtml(indexHtmlContent, {
      title: `${locTitle} | Medestra Blog`,
      description: locDesc,
      image: post.image,
      url: locUrl,
      author: locAuthor,
      date: post.date,
      type: 'article',
      category: locCategory,
      keywords: post.keywords,
      lang: useAr ? 'ar' : useEs ? 'es' : 'en',
      dir: useAr ? 'rtl' : 'ltr',
      bodyHtml: locBody,
      breadcrumbs: [
        { name: 'Home', item: `${BASE_URL}/${lang}/` },
        { name: 'Blog', item: `${BASE_URL}/${lang}/blog/` },
        { name: locTitle, item: locUrl }
      ]
    });
    fs.writeFileSync(path.join(dirPath, 'index.html'), html);
  });
});

console.log(`Comprehensive static routes generated successfully (${pages.length} pages, ${services.length} services, ${sectorMeta.length} sectors, ${blogPosts.length} blog posts + ${LOCALE_PREFIXES.join('/')} localized routes, ${ogImageMap.size} 1200x630 OG JPEGs).`);
})().catch((err) => {
  console.error('Static route generation failed:', err);
  process.exit(1);
});
