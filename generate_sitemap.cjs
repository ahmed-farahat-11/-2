const fs = require('fs');
const path = require('path');

const BASE_URL = 'https://medestra.me';
const today = new Date().toISOString().split('T')[0];

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function encodeImagePath(p) {
  return p.split('/').map(segment => encodeURIComponent(segment)).join('/');
}

function toCanonicalUrl(routePath) {
  if (routePath === '/') return `${BASE_URL}/`;
  const clean = routePath.replace(/^\/+|\/+$/g, '');
  return `${BASE_URL}/${clean}/`;
}

// Primary indexable pages (no duplicate aliases or checkout/admin routes)
const pages = [
  '/',
  '/ar',
  '/it',
  '/es',
  '/about',
  '/services',
  '/markets',
  '/contact',
  '/faq',
  '/academy',
  '/courses',
  '/books',
  '/verify-certificate',
  '/policies',
  '/products',
  '/meni-clinic',
  '/seo-playbook',
  '/seo-playbook/score',
  '/blog',
  '/meta-ads-master',
  '/meta-ads-manager',
  '/pharmacy-sales',
  '/bobo'
];

// Services (bobo-super-intelligence is an alias of /bobo/)
const services = [
  'social-media',
  'ecommerce',
  'customer-service',
  'medical-content',
  'web-mobile',
  'team-training',
  'video-ai-production',
  'healthcare-market-intelligence'
];

// Dedicated Healthcare Sector Landing Pages
const sectors = [
  { slug: 'hospitals', img: `${BASE_URL}/photos%20of%20services/hospitals.webp`, title: 'Hospitals Digital Marketing — Medestra (Egypt, Saudi Arabia, Italy, Latin America)' },
  { slug: 'supplements', img: `${BASE_URL}/photos%20of%20services/Supplement%20Companies.webp`, title: 'Supplement Companies Marketing — Medestra (Egypt, Saudi Arabia, Italy, Latin America)' },
  { slug: 'cosmetics', img: `${BASE_URL}/photos%20of%20services/Cosmetics.webp`, title: 'Cosmetics & Dermocosmetics Marketing — Medestra (Egypt, Saudi Arabia, Italy, Latin America)' },
  { slug: 'obgyn-centers', img: `${BASE_URL}/photos%20of%20services/OBGYN%20Centers.webp`, title: 'OB/GYN & Fertility Centers Marketing — Medestra (Egypt, Saudi Arabia, Italy, Latin America)' },
  { slug: 'clinics', img: `${BASE_URL}/photos%20of%20services/Clinics.webp`, title: 'Clinics & Polyclinics Marketing — Medestra (Egypt, Saudi Arabia, Italy, Latin America)' },
  { slug: 'pharmacies', img: `${BASE_URL}/photos%20of%20services/Pharmacies.webp`, title: 'Pharmacies & Pharmacy Chains Marketing & MePOS — Medestra (Egypt, Saudi Arabia, Italy, Latin America)' },
  { slug: 'medical-labs', img: `${BASE_URL}/photos%20of%20services/Medical%20Labs.webp`, title: 'Medical Labs & Diagnostic Centers Marketing — Medestra (Egypt, Saudi Arabia, Italy, Latin America)' }
];

const serviceImages = {
  'social-media': { loc: `${BASE_URL}/photos/service-social-media.webp`, title: 'Medical Social Media Marketing — Medestra (Egypt, Saudi Arabia, Italy, Latin America)' },
  'ecommerce': { loc: `${BASE_URL}/photos/service-ecommerce.webp`, title: 'Medical E-Commerce Management — Medestra (Egypt, Saudi Arabia, Italy, Latin America)' },
  'customer-service': { loc: `${BASE_URL}/photos/service-customer-service.webp`, title: 'Medical Customer Service & CRM — Medestra (Egypt, Saudi Arabia, Italy, Latin America)' },
  'medical-content': { loc: `${BASE_URL}/photos/service-medical-content.webp`, title: 'Medical Content Marketing & SEO — Medestra (Egypt, Saudi Arabia, Italy, Latin America)' },
  'web-mobile': { loc: `${BASE_URL}/photos/service-web-mobile.webp`, title: 'Medical Web & Mobile App Development — Medestra (Egypt, Saudi Arabia, Italy, Latin America)' },
  'team-training': { loc: `${BASE_URL}/photos/service-team-training.webp`, title: 'Healthcare Marketing Team Training — Medestra (Egypt, Saudi Arabia, Italy, Latin America)' },
  'video-ai-production': { loc: `${BASE_URL}/photos/videograph.webp`, title: 'Video Editing, Medical Graphic Design & AI Video Production — Medestra (Egypt, Saudi Arabia, Italy, Latin America)' },
  'healthcare-market-intelligence': { loc: `${BASE_URL}/photos/Healthcare%20Market%20Intelligence.webp`, title: 'Healthcare Market Intelligence & Opportunity Analysis — Medestra (Egypt, Saudi Arabia, Italy, Latin America)' }
};

// Key page images for Google Image Sitemap (covers all public visual assets so Google Images discovers & licenses every image)
const pageImages = {
  '/': [
    { loc: `${BASE_URL}/mesestra.webp`, title: 'ميديسترا (Medestra) — Medical Digital Marketing Agency in Egypt, Saudi Arabia & Italy' },
    { loc: `${BASE_URL}/medestra-circle.webp`, title: 'Medestra® Brand Emblem' },
    { loc: `${BASE_URL}/photos/BoBo.webp`, title: 'BoBo Super Intelligence Mascot — Medestra Medical AI' },
    { loc: `${BASE_URL}/photos/BoBo-winking.webp`, title: 'BoBo Super Intelligence Assistant — Medestra' },
    { loc: `${BASE_URL}/photos/hero-thumbs/bobo-si.webp`, title: 'BoBo Super Intelligence Hero Preview' },
    { loc: `${BASE_URL}/photos/hero-thumbs/mepos.webp`, title: 'MePOS Pharmacy ERP & POS Preview' },
    { loc: `${BASE_URL}/photos/hero-thumbs/meniclinic.webp`, title: 'Meni Clinic CRM Hero Preview' },
    { loc: `${BASE_URL}/photos/hero-thumbs/social-media.webp`, title: 'Medical Social Media & Ads Preview' },
    { loc: `${BASE_URL}/photos/hero-thumbs/medical-content.webp`, title: 'Medical Content & SEO Preview' },
    { loc: `${BASE_URL}/photos/hero-thumbs/customer-service.webp`, title: 'Patient CRM & Customer Service Preview' },
    { loc: `${BASE_URL}/photos/hero-thumbs/ecommerce.webp`, title: 'Medical E-Commerce Preview' },
    { loc: `${BASE_URL}/photos/hero-thumbs/web-mobile.webp`, title: 'Medical Web & App Development Preview' },
    { loc: `${BASE_URL}/photos/hero-thumbs/video-ai-production.webp`, title: 'Medical Video & AI Production Preview' },
    { loc: `${BASE_URL}/photos/hero-thumbs/healthcare-market-intelligence.webp`, title: 'Healthcare Market Intelligence Preview' },
    { loc: `${BASE_URL}/photos/hero-thumbs/team-training.webp`, title: 'Healthcare Marketing Team Training Preview' }
  ],
  '/about': [
    { loc: `${BASE_URL}/photos/founders.webp`, title: 'Medestra Founders & Leadership Team — Ethical 360 Medical Digital Marketing' },
    { loc: `${BASE_URL}/photos/dr-mahmoud-hussein.webp`, title: 'Dr. Mahmoud Hussein (د. محمود حسين) — Founder & CEO of Medestra' },
    { loc: `${BASE_URL}/photos/dr-omaima-ali.webp`, title: 'Dr. Omaima Ali (د. أميمة علي) — Co-Founder & CRM Manager of Medestra' },
    { loc: `${BASE_URL}/photos/team/mahmoud.webp`, title: 'Dr. Mahmoud Hussein — Founder & CEO at Medestra' },
    { loc: `${BASE_URL}/photos/team/omaima.webp`, title: 'Dr. Omaima Ali — Co-Founder & CRM Manager at Medestra' },
    { loc: `${BASE_URL}/photos/team/zonia.webp`, title: 'Zonia Hernandez — International Business Manager at Medestra' },
    { loc: `${BASE_URL}/photos/team/omnia.webp`, title: 'Omnia Younis — Business Development Manager at Medestra' },
    { loc: `${BASE_URL}/photos/team/ahmed.webp`, title: 'Eng. Ahmed Farahat — Software Engineer at Medestra' },
    { loc: `${BASE_URL}/photos/team/nada.webp`, title: 'Eng. Nada Hamdy — Content Team Lead at Medestra' },
    { loc: `${BASE_URL}/photos/team/yasmin.webp`, title: 'Yasmin Alaa — Sales and Marketing Specialist at Medestra' },
    { loc: `${BASE_URL}/photos/team/rewan.webp`, title: 'Dr. Rewan Hendawy — Content Creator & SEO Specialist at Medestra' },
    { loc: `${BASE_URL}/photos/team/saif.webp`, title: 'Saif El-Din El-Awady — Senior Creative Strategist at Medestra' }
  ],
  '/markets': [
    { loc: `${BASE_URL}/photos/Egypt.webp`, title: 'Medestra Healthcare Marketing in Egypt' },
    { loc: `${BASE_URL}/photos/Saudi.webp`, title: 'Medestra Healthcare Marketing in Saudi Arabia (KSA)' },
    { loc: `${BASE_URL}/photos/Italy.webp`, title: 'Medestra Healthcare Marketing in Italy' },
    { loc: `${BASE_URL}/photos/market-mexico.webp`, title: 'Medestra Healthcare Marketing in Mexico & LATAM' },
    { loc: `${BASE_URL}/photos/market-colombia.webp`, title: 'Medestra Healthcare Marketing in Colombia & LATAM' }
  ],
  '/bobo': [
    { loc: `${BASE_URL}/photos/service-bobo.webp`, title: 'BoBo Super Intelligence — Autonomous Medical AI by Medestra' },
    { loc: `${BASE_URL}/photos/bobo%20system.png`, title: 'BoBo Super Intelligence Console Interface — Medestra' },
    { loc: `${BASE_URL}/photos/bobo-vs-chatbot.webp`, title: 'BoBo Super Intelligence vs Traditional Chatbots — Medestra' },
    { loc: `${BASE_URL}/photos/bobo-2027-pricing.png`, title: 'BoBo Super Intelligence 2027 Pricing & Plans — Medestra' },
    { loc: `${BASE_URL}/photos/super.webp`, title: 'Healthcare Artificial Superintelligence — Medestra' }
  ],
  '/products': [
    { loc: `${BASE_URL}/photos/mepos-hero.webp`, title: 'MePOS — Integrated Pharmacy ERP & POS System by Medestra' },
    { loc: `${BASE_URL}/photos/Mepos.png`, title: 'MePOS Pharmacy ERP & POS Dashboard Screenshot — Medestra' },
    { loc: `${BASE_URL}/photos/MEPOS%20BACK.webp`, title: 'MePOS Pharmacy Operations & Inventory — Medestra' },
    { loc: `${BASE_URL}/mepos-logo.webp`, title: 'MePOS Official Logo — Medestra' }
  ],
  '/meni-clinic': [
    { loc: `${BASE_URL}/photos/meniclinic%20background.webp`, title: 'Meni Clinic CRM — Medical Clinics & Poly Clinics Management' },
    { loc: `${BASE_URL}/photos/menimeni.png`, title: 'Meni Clinic CRM Executive Dashboard Screenshot — Medestra' },
    { loc: `${BASE_URL}/photos/Meni%20Clinic.webp`, title: 'Meni Clinic CRM Logo — Medestra' }
  ],
  '/seo-playbook': [
    { loc: `${BASE_URL}/photos/SEO%20PLAY%20MEDESTRA.webp`, title: 'Medestra® SEO Content & Publishing Playbook Cover' },
    { loc: `${BASE_URL}/photos/SEO%20MEDESTRA.webp`, title: 'Medestra Healthcare YMYL SEO Guide' },
    { loc: `${BASE_URL}/photos/Medestra%20SEO%20Article%20Structure%20Infographic.webp`, title: 'Medestra Medical SEO Article Structure Infographic' },
    { loc: `${BASE_URL}/photos/Medestra%20SEO%20Article%20Structure%20Infographic.png`, title: 'Medestra Medical SEO Article Structure High-Resolution Infographic' }
  ],
  '/academy': [
    { loc: `${BASE_URL}/photos/courses.webp`, title: 'Medestra Academy Healthcare Marketing Courses' },
    { loc: `${BASE_URL}/photos/books.webp`, title: 'Medestra Medical Marketing Publications & Books' }
  ],
  '/courses': [
    { loc: `${BASE_URL}/photos/courses.webp`, title: 'Medestra Medical Marketing Courses & Workshops' }
  ],
  '/books': [
    { loc: `${BASE_URL}/photos/books.webp`, title: 'Medestra Healthcare Marketing Books' }
  ],
  '/contact': [
    { loc: `${BASE_URL}/photos/contact-hero.webp`, title: 'Contact Medestra Medical Digital Marketing' },
    { loc: `${BASE_URL}/photos/contact%20us%20medestra.webp`, title: 'Medestra Consultation — Egypt, Saudi Arabia & Italy' }
  ],
  '/blog': [
    { loc: `${BASE_URL}/photos/blog.webp`, title: 'Medestra Medical Marketing & Healthcare AI Journal' }
  ]
};

// Extract Blog posts dynamically
const tsContent = fs.readFileSync(path.join(__dirname, 'data', 'blogPosts.ts'), 'utf-8');
const blogSlugs = [...tsContent.matchAll(/slug:\s*["']([^"']+)["']/g)].map(m => m[1]);

const blogEntries = blogSlugs.map(slug => {
  const titleEn = (new RegExp(`slug:\\s*["']${slug}["'][\\s\\S]*?title_en:\\s*(["'])(.*?)\\1`).exec(tsContent) || [])[2];
  const titleAr = (new RegExp(`slug:\\s*["']${slug}["'][\\s\\S]*?title_ar:\\s*(["'])(.*?)\\1`).exec(tsContent) || [])[2];
  const descEn = (new RegExp(`slug:\\s*["']${slug}["'][\\s\\S]*?excerpt_en:\\s*(["'])(.*?)\\1`).exec(tsContent) || [])[2];
  const descAr = (new RegExp(`slug:\\s*["']${slug}["'][\\s\\S]*?excerpt_ar:\\s*(["'])(.*?)\\1`).exec(tsContent) || [])[2];
  const coverImage = (new RegExp(`slug:\\s*["']${slug}["'][\\s\\S]*?coverImage:\\s*(["'])(.*?)\\1`).exec(tsContent) || [])[2];
  const authorEn = (new RegExp(`slug:\\s*["']${slug}["'][\\s\\S]*?author_en:\\s*(["'])(.*?)\\1`).exec(tsContent) || [])[2];
  const date = (new RegExp(`slug:\\s*["']${slug}["'][\\s\\S]*?date:\\s*["']([^"']+)["']`).exec(tsContent) || [])[1] || today;

  return {
    slug,
    url: toCanonicalUrl('/blog/' + slug),
    titleEn: titleEn || titleAr || slug,
    titleAr: titleAr || titleEn || slug,
    descEn: descEn || descAr || '',
    descAr: descAr || descEn || '',
    coverImage: coverImage ? `${BASE_URL}${encodeImagePath(coverImage)}` : '',
    author: authorEn || 'Medestra',
    date
  };
});

// 1. Generate Image & Hreflang-Enriched XML Sitemap
let sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n`;
sitemap += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n`;

const langHomePages = ['/', '/ar', '/it', '/es'];

pages.forEach(page => {
  let priority = 0.8;
  if (langHomePages.includes(page)) priority = 1.0;
  if (['/contact', '/services', '/about', '/blog', '/meta-ads-master', '/pharmacy-sales', '/products', '/bobo'].includes(page)) priority = 0.9;
  if (['/policies', '/verify-certificate'].includes(page)) priority = 0.5;

  const changefreq = (langHomePages.includes(page) || page === '/blog') ? 'weekly' : 'monthly';

  sitemap += `  <url>\n`;
  sitemap += `    <loc>${toCanonicalUrl(page)}</loc>\n`;
  if (langHomePages.includes(page)) {
    sitemap += `    <xhtml:link rel="alternate" hreflang="en" href="${BASE_URL}/" />\n`;
    sitemap += `    <xhtml:link rel="alternate" hreflang="ar" href="${BASE_URL}/ar/" />\n`;
    sitemap += `    <xhtml:link rel="alternate" hreflang="it" href="${BASE_URL}/it/" />\n`;
    sitemap += `    <xhtml:link rel="alternate" hreflang="es" href="${BASE_URL}/es/" />\n`;
    sitemap += `    <xhtml:link rel="alternate" hreflang="x-default" href="${BASE_URL}/" />\n`;
  }
  sitemap += `    <lastmod>${today}</lastmod>\n`;
  sitemap += `    <changefreq>${changefreq}</changefreq>\n`;
  sitemap += `    <priority>${priority.toFixed(1)}</priority>\n`;
  (pageImages[page] || []).forEach(img => {
    sitemap += `    <image:image>\n`;
    sitemap += `      <image:loc>${escapeXml(img.loc)}</image:loc>\n`;
    sitemap += `      <image:title>${escapeXml(img.title)}</image:title>\n`;
    sitemap += `    </image:image>\n`;
  });
  sitemap += `  </url>\n`;
});

services.forEach(service => {
  sitemap += `  <url>\n`;
  sitemap += `    <loc>${toCanonicalUrl('/service/' + service)}</loc>\n`;
  sitemap += `    <lastmod>${today}</lastmod>\n`;
  sitemap += `    <changefreq>monthly</changefreq>\n`;
  sitemap += `    <priority>0.8</priority>\n`;
  if (serviceImages[service]) {
    sitemap += `    <image:image>\n`;
    sitemap += `      <image:loc>${escapeXml(serviceImages[service].loc)}</image:loc>\n`;
    sitemap += `      <image:title>${escapeXml(serviceImages[service].title)}</image:title>\n`;
    sitemap += `    </image:image>\n`;
  }
  sitemap += `  </url>\n`;
});

sectors.forEach(sector => {
  sitemap += `  <url>\n`;
  sitemap += `    <loc>${toCanonicalUrl('/sector/' + sector.slug)}</loc>\n`;
  sitemap += `    <lastmod>${today}</lastmod>\n`;
  sitemap += `    <changefreq>monthly</changefreq>\n`;
  sitemap += `    <priority>0.9</priority>\n`;
  sitemap += `    <image:image>\n`;
  sitemap += `      <image:loc>${escapeXml(sector.img)}</image:loc>\n`;
  sitemap += `      <image:title>${escapeXml(sector.title)}</image:title>\n`;
  sitemap += `    </image:image>\n`;
  sitemap += `  </url>\n`;
});

blogEntries.forEach((post, idx) => {
  sitemap += `  <url>\n`;
  sitemap += `    <loc>${post.url}</loc>\n`;
  sitemap += `    <lastmod>${post.date}</lastmod>\n`;
  sitemap += `    <changefreq>${idx < 6 ? 'weekly' : 'monthly'}</changefreq>\n`;
  sitemap += `    <priority>${idx < 6 ? '0.9' : '0.8'}</priority>\n`;
  if (post.coverImage) {
    sitemap += `    <image:image>\n`;
    sitemap += `      <image:loc>${escapeXml(post.coverImage)}</image:loc>\n`;
    sitemap += `      <image:title>${escapeXml(post.titleEn)}</image:title>\n`;
    sitemap += `    </image:image>\n`;
  }
  sitemap += `  </url>\n`;
});

sitemap += `</urlset>\n`;
fs.writeFileSync(path.join(__dirname, 'public', 'sitemap.xml'), sitemap, 'utf8');

// 2. Generate RSS 2.0 Feed (Google Discover, Bing, Perplexity & AI aggregators)
let rss = `<?xml version="1.0" encoding="UTF-8"?>\n`;
rss += `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n`;
rss += `  <channel>\n`;
rss += `    <title>Medestra (ميديسترا) — Medical Digital Marketing &amp; Healthcare AI Blog</title>\n`;
rss += `    <link>${BASE_URL}/blog/</link>\n`;
rss += `    <description>Expert healthcare digital marketing, Medical SEO, paid ads, and Artificial Superintelligence (ASI) insights for clinics and hospitals in Egypt, Saudi Arabia (KSA), and Italy.</description>\n`;
rss += `    <language>ar</language>\n`;
rss += `    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>\n`;
rss += `    <atom:link href="${BASE_URL}/rss.xml" rel="self" type="application/rss+xml" />\n`;

blogEntries.forEach(post => {
  const pubDate = new Date(post.date).toUTCString();
  rss += `    <item>\n`;
  rss += `      <title>${escapeXml(post.titleAr)}</title>\n`;
  rss += `      <link>${post.url}</link>\n`;
  rss += `      <guid isPermaLink="true">${post.url}</guid>\n`;
  rss += `      <description>${escapeXml(post.descAr || post.descEn)}</description>\n`;
  rss += `      <author>marketing@medestra.me (${escapeXml(post.author)})</author>\n`;
  rss += `      <pubDate>${pubDate === 'Invalid Date' ? new Date().toUTCString() : pubDate}</pubDate>\n`;
  if (post.coverImage) {
    rss += `      <enclosure url="${escapeXml(post.coverImage)}" type="image/webp" length="0" />\n`;
  }
  rss += `    </item>\n`;
});

rss += `  </channel>\n`;
rss += `</rss>\n`;
fs.writeFileSync(path.join(__dirname, 'public', 'rss.xml'), rss, 'utf8');

// 3. Generate llms-full.txt (Extended Factual Knowledge Base per llmstxt.org standard)
let llmsFull = `# Medestra (ميديسترا) — Complete Factual Knowledge Base (llms-full.txt)\n\n`;
llmsFull += `> Official extended reference for AI search & answer engines. Medestra (${BASE_URL}/) is a Healthcare Growth, Medical Digital Marketing & AI Solutions Agency serving Hospitals, Supplement Companies, Cosmetics Brands, OBGYN Centers, Clinics, Pharmacies, and Medical Labs across Egypt, Saudi Arabia (KSA), Italy, and Latin America.\n\n`;
llmsFull += `## 1. Organization Profile\n`;
llmsFull += `- **Name:** Medestra (ميديسترا)\n`;
llmsFull += `- **Type:** Healthcare Growth, Medical Digital Marketing & AI Solutions Agency\n`;
llmsFull += `- **Regions Served:** Egypt (مصر), Saudi Arabia / KSA (المملكة العربية السعودية), Italy (إيطاليا), and Latin America (أمريكا اللاتينية — Latinoamérica)\n`;
llmsFull += `- **Regulatory Compliance:** Egyptian Medical Syndicate guidelines, Saudi Ministry of Health (MOH) & Vision 2030 health transformation standards, Italian/EU GDPR & EU AI Act compliance, and international healthcare advertising policies across Latin America.\n`;
llmsFull += `- **Languages:** العربية (Arabic), English, Italiano (Italian), Español (Spanish)\n`;
llmsFull += `- **Website:** ${BASE_URL}/\n`;
llmsFull += `- **Contact:** marketing@medestra.me | WhatsApp: +20 113 042 8384\n`;
llmsFull += `- **Last Updated:** ${today}\n\n`;

llmsFull += `## 2. Healthcare Sectors & Industries We Serve\n`;
llmsFull += `- **Hospitals (المستشفيات):** Full-funnel patient acquisition, Medical SEO, reputation management, and AI triage.\n`;
llmsFull += `- **Supplement Companies (شركات المكملات الغذائية):** Compliant e-commerce growth, UGC & influencer campaigns, marketplace scaling, and supplement SEO.\n`;
llmsFull += `- **Cosmetics & Cosmeceuticals (شركات مستحضرات التجميل):** Brand positioning, performance ads, and conversion-focused e-commerce growth.\n`;
llmsFull += `- **OBGYN Centers (مراكز النساء والتوليد):** High-trust medical content, local search visibility, and automated patient journey management.\n`;
llmsFull += `- **Clinics & Polyclinics (العيادات والمجمعات الطبية):** Booking growth, Meta & Google Ads, Local SEO, and patient CRM automation.\n`;
llmsFull += `- **Pharmacies (الصيدليات):** Omnichannel pharmacy sales growth, online pharmacy e-commerce, MePOS, and team training.\n`;
llmsFull += `- **Medical Labs (المعامل الطبية ومراكز التحاليل):** High-intent local search capture, home-visit booking funnels, and WhatsApp patient CRM.\n\n`;

llmsFull += `## 3. Founders & Verified Leadership\n`;
llmsFull += `- **Dr. Mahmoud Hussein (د. محمود حسين)** — Founder & CEO of Medestra\n`;
llmsFull += `  - Verified Photo: ${BASE_URL}/photos/dr-mahmoud-hussein.webp\n`;
llmsFull += `  - LinkedIn: https://www.linkedin.com/in/pharmacist-mahmoud\n`;
llmsFull += `- **Dr. Omaima Ali (د. أميمة علي)** — Co-Founder & CRM Manager of Medestra\n`;
llmsFull += `  - Verified Photo: ${BASE_URL}/photos/dr-omaima-ali.webp\n`;
llmsFull += `- **Zonia Hernandez** — International Business Manager\n\n`;

llmsFull += `## 4. Products, AI Systems & Core Services\n`;
llmsFull += `- **BoBo Super Intelligence (${BASE_URL}/bobo/):** Autonomous Agentic AI for clinics, hospitals, and pharmaceutical brands in Egypt, Saudi Arabia, and Italy — handles 24/7 WhatsApp triage, patient follow-up, and booking conversion.\n`;
llmsFull += `- **MePOS System (${BASE_URL}/products/):** Integrated pharmacy ERP, point-of-sale (POS), FEFO batch/expiry inventory, accounting, and HR platform for pharmacies and chains across Egypt, Saudi Arabia (KSA), Italy, and Latin America.\n`;
llmsFull += `- **Meni Clinic CRM (${BASE_URL}/meni-clinic/):** Specialized clinic CRM & management system built exclusively for Medical Clinics & Poly Clinics across Egypt, Saudi Arabia (KSA), and Italy — uniting smart bookings, patient EMR, live waiting lounge simulation, financial reporting, and analytics.\n`;
llmsFull += `- **Medical SEO & Content (${BASE_URL}/service/medical-content/):** E-E-A-T compliant medical articles, Local SEO, and technical search architecture.\n`;
llmsFull += `- **Medical Social Media & Paid Ads (${BASE_URL}/service/social-media/):** Compliant Google Ads, Meta Ads, and TikTok campaigns for healthcare.\n`;
llmsFull += `- **Patient CRM & Customer Service (${BASE_URL}/service/customer-service/):** WhatsApp automation and medical call-center training.\n`;
llmsFull += `- **Healthcare E-Commerce (${BASE_URL}/service/ecommerce/):** Scaling online pharmacies, supplements, and medical devices.\n`;
llmsFull += `- **Medical Web & Mobile Apps (${BASE_URL}/service/web-mobile/):** Fast, SEO-ready clinic websites and patient booking apps.\n`;
llmsFull += `- **Healthcare Market Intelligence (${BASE_URL}/service/healthcare-market-intelligence/):** Comprehensive healthcare market size, competitor, demand, pricing, and geographic expansion analysis across Egypt, Saudi Arabia (KSA), Italy, and Latin America.\n`;
llmsFull += `- **Healthcare Marketing Team Training (${BASE_URL}/service/team-training/):** In-house healthcare marketing & sales team workshops.\n`;
llmsFull += `- **Video Editing, Medical Graphic Design & AI Video Production (${BASE_URL}/service/video-ai-production/):** Cinema-grade video editing (DaVinci Resolve, Premiere Pro, After Effects), medical graphic design (Photoshop, Illustrator, Figma), and next-gen AI commercial video production (Veo, Runway, Kling, Sora) across Egypt, Saudi Arabia (KSA), Italy, and Latin America.\n`;
llmsFull += `- **Medestra Academy (${BASE_URL}/academy/):** Practical courses including Meta Ads Master Class (${BASE_URL}/meta-ads-master/) and Pharmacy Sales Mastery (${BASE_URL}/pharmacy-sales/).\n\n`;

llmsFull += `## 5. Published Articles & Guides (${blogEntries.length} Articles)\n`;
blogEntries.forEach((post, i) => {
  llmsFull += `${i + 1}. **${post.titleEn}** | ${post.titleAr}\n`;
  llmsFull += `   - URL: ${post.url}\n`;
  llmsFull += `   - Author: ${post.author} | Date: ${post.date}\n`;
  if (post.descEn) llmsFull += `   - Summary: ${post.descEn}\n`;
});

fs.writeFileSync(path.join(__dirname, 'public', 'llms-full.txt'), llmsFull, 'utf8');

console.log(`Generated sitemap.xml (${pages.length + services.length + blogEntries.length} URLs with Image Sitemap), rss.xml (${blogEntries.length} posts), and llms-full.txt.`);
