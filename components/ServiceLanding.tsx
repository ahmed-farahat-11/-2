import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import {
  ChevronDown,
  MessageCircle,
  ArrowRight,
  ArrowLeft,
  Check,
  ArrowDown,
  ArrowUpRight,
} from 'lucide-react';
import { findServiceBySlug, getAllServices } from '../constants/services';
import { useLanguage, localizePath, type Language } from '../LanguageContext';
import { FeatureIcon } from './icons/ServiceIcons';
import Footer from './Footer';
import Navbar from './Navbar';
import BoboLanding from './BoboLanding';
import WhatsAppButton from './WhatsAppButton';

interface ServiceVisualConfig {
  image: string;
  indexLabel: string;
  metrics_en: Array<{ value: string; label: string }>;
  metrics_ar: Array<{ value: string; label: string }>;
}

const SERVICE_VISUALS: Record<string, ServiceVisualConfig> = {
  'bobo-si': {
    image: '/photos/service-bobo.webp',
    indexLabel: '01',
    metrics_en: [
      { value: '24/7', label: 'Active SI' },
      { value: 'Auto', label: 'Lead Sync' },
      { value: '4 Regions', label: 'Coverage' },
    ],
    metrics_ar: [
      { value: '24/7', label: 'عمل مستمر' },
      { value: 'تلقائي', label: 'قواعد بيانات' },
      { value: '4 أسواق', label: 'التغطية' },
    ],
  },
  'medical-content': {
    image: '/photos/service-medical-content.webp',
    indexLabel: '02',
    metrics_en: [
      { value: '+250%', label: 'Organic Traffic' },
      { value: 'SEO / GEO', label: 'Search Authority' },
      { value: 'MD', label: 'Medically Reviewed' },
    ],
    metrics_ar: [
      { value: '+250%', label: 'الزيارات العضوية' },
      { value: 'SEO / GEO', label: 'تصدر البحث' },
      { value: 'إشراف طبي', label: 'دقة علمية' },
    ],
  },
  'customer-service': {
    image: '/photos/service-customer-service.webp',
    indexLabel: '03',
    metrics_en: [
      { value: '-40%', label: 'Appointment No-Shows' },
      { value: '24/7', label: 'Patient Response' },
      { value: 'Omnichannel', label: 'WhatsApp & CRM' },
    ],
    metrics_ar: [
      { value: '-40%', label: 'تقليل غياب المواعيد' },
      { value: '24/7', label: 'سرعة الاستجابة' },
      { value: 'متكامل', label: 'واتساب و CRM' },
    ],
  },
  ecommerce: {
    image: '/photos/service-ecommerce.webp',
    indexLabel: '04',
    metrics_en: [
      { value: '24/7', label: 'Automated Sales' },
      { value: 'CRO', label: 'Conversion Driven' },
      { value: 'POS / ERP', label: 'Live Inventory Sync' },
    ],
    metrics_ar: [
      { value: '24/7', label: 'مبيعات مستمرة' },
      { value: 'CRO', label: 'تحسين التحويل' },
      { value: 'POS / ERP', label: 'مزامنة المخزون' },
    ],
  },
  'social-media': {
    image: '/photos/service-social-media.webp',
    indexLabel: '05',
    metrics_en: [
      { value: '+300%', label: 'Patient Engagement' },
      { value: 'Reels', label: 'Cinema Production' },
      { value: 'ROI+', label: 'Precision Media Buy' },
    ],
    metrics_ar: [
      { value: '+300%', label: 'تفاعل الجمهور' },
      { value: 'Reels', label: 'إنتاج مرئي احترافي' },
      { value: 'ROI+', label: 'إعلانات عالية العائد' },
    ],
  },
  'team-training': {
    image: '/photos/service-team-training.webp',
    indexLabel: '06',
    metrics_en: [
      { value: '2–4 Wks', label: 'Intensive Program' },
      { value: 'Live', label: 'Hands-On Workshops' },
      { value: 'Certified', label: 'Medestra Diploma' },
    ],
    metrics_ar: [
      { value: '2–4 أسابيع', label: 'برنامج مكثف' },
      { value: 'تطبيقي', label: 'ورش عمل حية' },
      { value: 'معتمدة', label: 'شهادات إتمام' },
    ],
  },
  'web-mobile': {
    image: '/photos/service-web-mobile.webp',
    indexLabel: '07',
    metrics_en: [
      { value: '+200%', label: 'Online Bookings' },
      { value: 'iOS / Web', label: 'Native Platforms' },
      { value: 'HIPAA', label: 'Encrypted Security' },
    ],
    metrics_ar: [
      { value: '+200%', label: 'حجوزات إلكترونية' },
      { value: 'iOS / Web', label: 'منصات متكاملة' },
      { value: 'HIPAA', label: 'حماية وتشفير' },
    ],
  },
  'video-ai-production': {
    image: '/photos/videograph.webp',
    indexLabel: '08',
    metrics_en: [
      { value: '4K Pro', label: 'DaVinci & Premiere' },
      { value: 'AI Cinema', label: 'Veo · Runway · Kling' },
      { value: '3x CTR', label: 'Creative Performance' },
    ],
    metrics_ar: [
      { value: '4K Pro', label: 'مونتاج وتلوين سينمائي' },
      { value: 'AI Cinema', label: 'إنتاج فيديوهات AI' },
      { value: '3x CTR', label: 'أداء إعلاني مضاعف' },
    ],
  },
  'healthcare-market-intelligence': {
    image: '/photos/Healthcare Market Intelligence.webp',
    indexLabel: '09',
    metrics_en: [
      { value: '10 Pillars', label: 'Market Intelligence' },
      { value: '4 Regions', label: 'EG · KSA · IT · LATAM' },
      { value: 'Data-Led', label: 'Expansion & Pricing' },
    ],
    metrics_ar: [
      { value: '10 محاور', label: 'تحليل شامل للسوق' },
      { value: '4 أسواق', label: 'مصر · السعودية · إيطاليا' },
      { value: 'بيانات دقيقة', label: 'التوسع والتسعير' },
    ],
  },
};

// Calm Medestra-logo-derived accents matching the Home Founders & Services design system
const CALM_STEP_COLORS = ['#3B97DD', '#6DB35B', '#DFA93D', '#E06D63', '#4F72A8'];
const CINEMATIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function ServiceLanding() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const langCtx = useLanguage() as any;
  const language = langCtx?.language || 'ar';
  const dir = langCtx?.dir || (language === 'ar' ? 'rtl' : 'ltr');

  if (slug === 'bobo-super-intelligence' || slug === 'bobo-si') {
    return <BoboLanding />;
  }

  const service = slug ? findServiceBySlug(slug) : undefined;
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    setExpandedFaq(0);
  }, [slug]);

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8fafc] px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center p-8 sm:p-12 bg-white border border-slate-200/80 shadow-[0_20px_50px_-14px_rgba(15,23,42,0.08)] rounded-[30px] max-w-md w-full"
        >
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mb-4">
            {language === 'ar' ? 'الخدمة غير موجودة' : 'Service Not Found'}
          </h1>
          <button
            onClick={() => navigate('/')}
            className="px-7 py-3 bg-slate-900 hover:bg-[#00AEEF] text-white rounded-full font-bold text-sm transition-colors cursor-pointer"
          >
            {language === 'ar' ? 'الرجوع للرئيسية' : 'Back to Home'}
          </button>
        </motion.div>
      </div>
    );
  }

  const isArabic = language === 'ar';
  const isSpanish = language === 'es';
  const isItalian = language === 'it';
  const isRtl = dir === 'rtl';

  const getLocalized = (obj: any, key: string) => {
    return obj[`${key}_${language}`] || obj[`${key}_en`];
  };

  const visual = SERVICE_VISUALS[service.id] || SERVICE_VISUALS['web-mobile'];
  const metrics = isArabic ? visual.metrics_ar : visual.metrics_en;
  const serviceTitle = getLocalized(service, 'title');
  const serviceTagline = getLocalized(service, 'tagline');
  const serviceShortDesc = getLocalized(service, 'shortDesc');
  const serviceDesc = getLocalized(service, 'description');

  const whatsappMsg = encodeURIComponent(
    isArabic
      ? `مرحبا ميديسترا، أود طلب عرض سعر لخدمة ${serviceTitle}`
      : isSpanish
        ? `Hola Medestra, me gustaría solicitar un presupuesto para ${serviceTitle}`
        : isItalian
          ? `Ciao Medestra, vorrei richiedere un preventivo per ${serviceTitle}`
          : `Hello Medestra, I would like to request a quotation for ${serviceTitle}`
  );
  const waLink = `https://wa.me/201130428384?text=${whatsappMsg}`;

  const faqs = service[`faqs_${language}` as keyof typeof service] as any[] || service.faqs_en;
  const features = service[`features_${language}` as keyof typeof service] as any[] || service.features_en;
  const benefits = service[`benefits_${language}` as keyof typeof service] as string[] || service.benefits_en;
  const steps = service[`steps_${language}` as keyof typeof service] as any[] || service.steps_en;
  const testimonials =
    (service[`testimonials_${language}` as keyof typeof service] as Array<{ name: string; role: string; content: string; avatar?: string }> | undefined) ||
    service.testimonials_en ||
    service.testimonials ||
    [];

  const otherServices = getAllServices()
    .filter((s) => s.id !== service.id)
    .slice(0, 3);

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const canonicalUrl = `https://medestra.me${localizePath(`/service/${service.slug}`, language as Language)}/`;
  const cleanDescription = (serviceDesc || '').replace(/<[^>]*>?/gm, '').substring(0, 160);
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: serviceTitle,
        description: cleanDescription,
        url: canonicalUrl,
        image: `https://medestra.me${visual.image}`,
        provider: { '@id': 'https://medestra.me/#organization' },
        areaServed: [
          { '@type': 'Country', name: 'Egypt' },
          { '@type': 'Country', name: 'Saudi Arabia' },
          { '@type': 'Country', name: 'Italy' },
        ],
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
            name: isArabic ? 'خدماتنا' : 'Services',
            item: `https://medestra.me${localizePath('/services', language as Language)}/`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: serviceTitle,
            item: canonicalUrl,
          },
        ],
      },
      ...(Array.isArray(faqs) && faqs.length > 0
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: faqs.map((item: { question: string; answer: string }) => ({
                '@type': 'Question',
                name: item.question,
                acceptedAnswer: { '@type': 'Answer', text: item.answer },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <div className={`min-h-screen bg-[#f8fafc] flex flex-col font-sans ${isArabic ? 'rtl' : 'ltr'}`}>
      <Helmet>
        <title>{serviceTitle} | Medestra</title>
        <meta name="description" content={cleanDescription} />
        {service[`keywords_${language}` as keyof typeof service] && (
          <meta
            name="keywords"
            content={(service[`keywords_${language}` as keyof typeof service] as string[]).join(', ')}
          />
        )}
        <link rel="canonical" href={canonicalUrl} />
        <script type="application/ld+json">{JSON.stringify(serviceJsonLd)}</script>
      </Helmet>

      <Navbar />

      {/* =====================================================================
          1. FULL-SCREEN 100svh CINEMATIC SERVICE HERO (MATCHES HOME HERO DNA)
      ===================================================================== */}
      <section
        id="hero"
        className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[#0a0f18]"
      >
        {/* Full-Bleed New High-Res Service Photograph */}
        <div className="absolute inset-0 z-0 pointer-events-none select-none">
          <motion.img
            src={visual.image}
            alt={`${serviceTitle} — Medestra Medical Digital Marketing`}
            loading="eager"
            fetchPriority="high"
            initial={{ scale: 1.06, opacity: 0.85 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.1, ease: CINEMATIC_EASE }}
            className="w-full h-full object-cover object-center"
          />

          {/* Top Scrim for Seamless Transparent Header */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(6,10,18,0.62) 0%, rgba(6,10,18,0.18) 20%, rgba(6,10,18,0) 40%)',
            }}
          />

          {/* Directional Scrim Behind Editorial Typography */}
          <div
            className="absolute inset-0"
            style={{
              background: isRtl
                ? 'linear-gradient(270deg, rgba(6,10,18,0.80) 0%, rgba(6,10,18,0.50) 40%, rgba(6,10,18,0.15) 72%, rgba(6,10,18,0.06) 100%)'
                : 'linear-gradient(90deg, rgba(6,10,18,0.80) 0%, rgba(6,10,18,0.50) 40%, rgba(6,10,18,0.15) 72%, rgba(6,10,18,0.06) 100%)',
            }}
          />

          {/* Bottom Vignette for Clean Telemetry Bar */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(0deg, rgba(6,10,18,0.78) 0%, rgba(6,10,18,0.22) 26%, rgba(6,10,18,0) 50%)',
            }}
          />
        </div>

        {/* Top Header Clearance */}
        <div className="h-24 sm:h-28 shrink-0" />

        {/* Main Editorial Hero Content */}
        <div className="relative z-10 max-w-6xl mx-auto w-full px-5 sm:px-8 lg:px-10 my-auto py-8">
          <div className="max-w-2xl text-start">
            {/* Subtle Visible Breadcrumb Matching BreadcrumbList Schema */}
            <nav
              aria-label="Breadcrumb"
              className="mb-4 flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-white/65"
            >
              <Link
                to={localizePath('/', language as Language)}
                className="hover:text-white transition-colors"
              >
                {isArabic ? 'الرئيسية' : 'Home'}
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                to={localizePath('/services', language as Language)}
                className="hover:text-white transition-colors"
              >
                {isArabic ? 'خدماتنا' : 'Services'}
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-white/95 truncate max-w-[220px] sm:max-w-none" aria-current="page">
                {serviceTitle}
              </span>
            </nav>

            {/* White Editorial Accent Line */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: CINEMATIC_EASE }}
              className={`w-9 h-[2.5px] bg-white rounded-full mb-4 ${isRtl ? 'origin-right' : 'origin-left'}`}
            />

            {/* Eyebrow */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: CINEMATIC_EASE }}
              className="text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-white/85"
            >
              MEDESTRA · {serviceTagline}
            </motion.p>

            {/* Giant Bold White Service Title */}
            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: CINEMATIC_EASE }}
              className={`mt-3 text-4xl sm:text-6xl lg:text-[4.25rem] xl:text-[4.75rem] font-black text-white uppercase drop-shadow-[0_6px_28px_rgba(0,0,0,0.42)] ${
                isArabic
                  ? 'leading-[1.18] tracking-normal'
                  : 'leading-[0.98] tracking-[-0.03em]'
              }`}
            >
              {serviceTitle}
            </motion.h1>

            {/* Short Description */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: CINEMATIC_EASE }}
              className="mt-5 text-sm sm:text-base md:text-lg text-white/85 leading-relaxed max-w-xl font-normal drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]"
            >
              {serviceShortDesc}
            </motion.p>

            {/* Minimal Editorial CTA Row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: CINEMATIC_EASE }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-white hover:bg-slate-100 text-slate-950 px-6 sm:px-7 py-3.5 rounded-full font-bold text-xs sm:text-sm tracking-wide shadow-[0_14px_34px_-8px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200"
              >
                <MessageCircle className="w-4 h-4 text-[#00AEEF]" />
                <span>
                  {isArabic
                    ? 'اطلب عرض سعر الآن'
                    : isSpanish
                      ? 'Solicitar Presupuesto'
                      : isItalian
                        ? 'Richiedi Preventivo'
                        : 'Get A Quote Now'}
                </span>
              </a>

              <a
                href="#service-details"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('service-details')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.08] hover:bg-white/[0.18] text-white border border-white/35 backdrop-blur-md text-xs sm:text-sm font-bold tracking-wide transition-all duration-200 cursor-pointer"
              >
                <span>
                  {isArabic
                    ? 'استعراض التفاصيل'
                    : isSpanish
                      ? 'Ver Detalles'
                      : isItalian
                        ? 'Scopri Dettagli'
                        : 'Explore Details'}
                </span>
                <ArrowDown size={14} />
              </a>
            </motion.div>
          </div>
        </div>

        {/* Bottom Telemetry Bar (3 Service KPIs + Mono Counter 0X / 07) */}
        <div className="relative z-10 max-w-6xl mx-auto w-full px-5 sm:px-8 lg:px-10 pb-24 md:pb-10 pt-4">
          <div className="pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <div className="grid grid-cols-3 gap-6 sm:gap-10 max-w-lg">
              {metrics.map((m, idx) => (
                <div key={idx}>
                  <div className="text-lg sm:text-2xl font-black text-white leading-tight tracking-tight">
                    {m.value}
                  </div>
                  <div className="text-[10.5px] sm:text-xs text-white/65 font-medium mt-0.5">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-baseline gap-1 font-mono self-end" dir="ltr">
              <span className="text-2xl sm:text-3xl font-black text-white tabular-nums">
                {visual.indexLabel}
              </span>
              <span className="text-xs sm:text-sm font-semibold text-white/50 tabular-nums">
                / {String(getAllServices().length).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. EDITORIAL OVERVIEW SECTION (UNIFIED HOME IDENTITY)
      ===================================================================== */}
      <section id="service-details" className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-[30px] p-6 sm:p-10 md:p-12 border border-slate-200/60 shadow-[0_20px_50px_-14px_rgba(15,23,42,0.07),0_4px_14px_-2px_rgba(15,23,42,0.03)]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 mb-6 border-b border-[#EFEFF1]">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  {serviceTitle}
                </h2>
              </div>
              <span className="font-mono text-xs font-bold text-slate-400">
                MEDESTRA · {visual.indexLabel}
              </span>
            </div>

            <div
              className="text-sm sm:text-base md:text-[17px] text-slate-600 leading-[1.9] max-w-none font-normal [&>strong]:text-slate-900 [&>strong]:font-bold"
              dangerouslySetInnerHTML={{ __html: serviceDesc }}
            />
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. CORE DELIVERABLES GRID (HOME APPLE-CARD ELEVATED LANGUAGE)
      ===================================================================== */}
      <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {isArabic
                ? 'ماذا نقدم في هذه الخدمة؟'
                : isSpanish
                  ? 'Soluciones Expertas Para Ti'
                  : isItalian
                    ? 'Soluzioni Su Misura Per Te'
                    : 'What’s Included in This Service'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {features.map((feature: any, idx: number) => {
              const accent = CALM_STEP_COLORS[idx % CALM_STEP_COLORS.length];
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.04, ease: CINEMATIC_EASE }}
                  className="bg-white rounded-[26px] p-6 border border-slate-200/60 shadow-[0_18px_42px_-14px_rgba(15,23,42,0.06),0_4px_12px_-2px_rgba(15,23,42,0.03)] hover:-translate-y-1 hover:shadow-[0_24px_52px_-14px_rgba(15,23,42,0.11)] transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div
                        className="w-12 h-12 rounded-[16px] bg-[#F5F6F7] flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
                        style={{ color: accent }}
                      >
                        <FeatureIcon emoji={feature.icon} className="w-6 h-6" color="currentColor" />
                      </div>
                      <span className="font-mono text-xs font-bold text-slate-300">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-[#171717] mb-2 leading-snug group-hover:text-[#0284c7] transition-colors">
                      {feature.title}
                    </h3>
                  </div>

                  <div>
                    <div className="h-px w-full bg-[#EFEFF1] my-3.5" />
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-normal">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. WHY CHOOSE MEDESTRA (CALM IMPACT GRID)
      ===================================================================== */}
      <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70 bg-white/60">
        <div className="max-w-6xl mx-auto">
          <div className="mb-9">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {isArabic
                ? 'لماذا تختار ميديسترا؟'
                : isSpanish
                  ? '¿Por Qué Elegirnos?'
                  : isItalian
                    ? 'Perché Scegliere Medestra?'
                    : 'Why Healthcare Brands Choose Medestra'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {benefits.map((benefit: string, idx: number) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="flex items-start gap-3.5 bg-white p-5 rounded-[22px] border border-slate-200/70 shadow-[0_8px_24px_-10px_rgba(15,23,42,0.05)] hover:border-[#00AEEF]/40 transition-all duration-200"
              >
                <div className="w-8 h-8 rounded-[11px] bg-[#EFF7FD] text-[#1C71BF] flex items-center justify-center shrink-0 mt-0.5">
                  <Check size={15} strokeWidth={2.75} />
                </div>
                <p className="text-sm font-semibold leading-relaxed text-slate-800">
                  {benefit}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. EXECUTION ROADMAP + VISUAL PREVIEW CARD (NO OLD MASCOTS)
      ===================================================================== */}
      <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Steps Column */}
          <div className="lg:col-span-7">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-7 tracking-tight">
              {isArabic ? 'كيف نعمل خطوة بخطوة؟' : isSpanish ? 'Hoja de Ruta' : 'How We Execute'}
            </h2>

            <div className="space-y-3.5">
              {steps.map((step: any, idx: number) => {
                const badgeColor = CALM_STEP_COLORS[idx % CALM_STEP_COLORS.length];
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="bg-white rounded-[22px] p-5 sm:p-6 border border-slate-200/65 shadow-[0_10px_30px_-14px_rgba(15,23,42,0.06)] flex items-start gap-4"
                  >
                    <span
                      className="w-10 h-10 rounded-[14px] text-white font-mono font-bold text-sm flex items-center justify-center shrink-0 shadow-xs"
                      style={{ backgroundColor: badgeColor }}
                    >
                      {step.number}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-bold text-base sm:text-lg text-[#171717] leading-snug mb-1">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Sticky Editorial Apple-Style Visual Card (Exact Home Services Card DNA) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-white rounded-[30px] p-2.5 border border-slate-200/60 shadow-[0_20px_50px_-14px_rgba(15,23,42,0.08),0_4px_14px_-2px_rgba(15,23,42,0.04)]">
              <div className="relative w-full aspect-[4/3] rounded-[22px] overflow-hidden bg-[#121412] shadow-[0_14px_26px_-10px_rgba(0,0,0,0.28)]">
                <img
                  src={visual.image}
                  alt={serviceTitle}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(12,14,12,0) 35%, rgba(12,14,12,0.78) 72%, rgba(12,14,12,0.96) 100%)',
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-white font-semibold text-sm leading-snug truncate">
                      {serviceTitle}
                    </p>
                    <p className="text-white/60 text-[11px] truncate mt-0.5">
                      {serviceTagline}
                    </p>
                  </div>
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 px-4 py-2 rounded-[12px] bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/15 text-white font-medium text-xs transition-colors"
                  >
                    {isArabic ? 'ابدأ الآن' : 'Start Now'}
                  </a>
                </div>
              </div>

              <div className="px-3 pt-4 pb-2.5">
                <div className="grid grid-cols-3 gap-2">
                  {metrics.map((m, idx) => (
                    <div key={idx}>
                      <div className="text-xs sm:text-[13px] font-bold text-[#171717] truncate">
                        {m.value}
                      </div>
                      <div className="text-[10px] text-[#9A9FA6] truncate mt-0.5">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="h-px w-full bg-[#EFEFF1] my-3" />
                <p className="text-[11.5px] text-slate-500 leading-relaxed">
                  {isArabic
                    ? 'نخدم المستشفيات، العيادات، الصيدليات، المعامل، وشركات المكملات في مصر والسعودية وإيطاليا وأمريكا اللاتينية.'
                    : 'Tailored for hospitals, clinics, pharmacies, labs & supplement brands across Egypt, Saudi Arabia, Italy & Latin America.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. CLIENT SUCCESS STORIES
      ===================================================================== */}
      <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70 bg-white/60">
        <div className="max-w-6xl mx-auto">
          <div className="mb-9">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {isArabic
                ? 'ماذا يقول عملاؤنا'
                : isSpanish
                  ? 'Testimonios de Clientes'
                  : isItalian
                    ? 'Storie di Successo dei Clienti'
                    : 'Client Success Stories'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((testimonial, idx: number) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-[26px] p-7 sm:p-8 border border-slate-200/60 shadow-[0_18px_42px_-14px_rgba(15,23,42,0.06)] flex flex-col justify-between"
              >
                <p className="text-sm sm:text-base md:text-[17px] text-slate-700 leading-relaxed font-normal mb-6">
                  {isArabic ? `«${testimonial.content}»` : `“${testimonial.content}”`}
                </p>
                <div className="pt-4 border-t border-[#EFEFF1] flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-[14px] bg-[#F5F6F7] text-[#1C71BF] font-black text-base flex items-center justify-center shrink-0">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <p className="font-bold text-sm text-[#171717]">{testimonial.name}</p>
                    <p className="text-xs text-slate-500 font-medium">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. FAQ ACCORDION
      ===================================================================== */}
      <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70">
        <div className="max-w-4xl mx-auto">
          <div className="mb-9 text-center">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {isArabic ? 'الأسئلة الشائعة' : isSpanish ? 'Preguntas Frecuentes' : 'Common Questions'}
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq: any, idx: number) => {
              const isOpen = expandedFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-[22px] border border-slate-200/70 shadow-[0_8px_24px_-12px_rgba(15,23,42,0.05)] overflow-hidden transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 text-start flex items-center justify-between gap-4 cursor-pointer group"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#171717] group-hover:text-[#0284c7] transition-colors">
                      {faq.question}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                        isOpen
                          ? 'bg-slate-900 text-white rotate-180'
                          : 'bg-[#F5F6F7] text-slate-500'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 pt-1 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-[#EFEFF1]">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. EXPLORE MORE SERVICES + CINEMATIC PHOTO-BACKED CTA BANNER
      ===================================================================== */}
      <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Cinematic Bottom CTA Banner */}
          <div className="relative rounded-[32px] overflow-hidden bg-[#0a0f18] p-8 sm:p-12 md:p-14 shadow-[0_24px_60px_-16px_rgba(15,23,42,0.22)]">
            <img
              src={visual.image}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover opacity-40"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(135deg, rgba(6,10,18,0.92) 0%, rgba(6,10,18,0.72) 55%, rgba(6,10,18,0.85) 100%)',
              }}
            />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-7">
              <div className="max-w-xl text-start">
                <span className="inline-block w-8 h-[2px] bg-[#00AEEF] mb-3.5" />
                <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight tracking-tight">
                  {isArabic
                    ? 'ابدأ رحلة نمو ممارستك الطبية اليوم'
                    : isSpanish
                      ? 'Potencia tu Clínica con Marketing Experto'
                      : 'Ready to Scale Your Healthcare Brand?'}
                </h2>
                <p className="text-sm sm:text-base text-white/75 mt-3 leading-relaxed">
                  {isArabic
                    ? 'نحن لا نقدم مجرد خدمة، بل شراكة استراتيجية حقيقية لزيادة حجوزاتك ومبيعاتك وتنمية قاعدة مرضاك بأحدث أدوات التسويق والذكاء الاصطناعي.'
                    : 'Partner with Medestra’s physician-led growth & AI team to turn digital visibility into measurable patient acquisition and revenue.'}
                </p>
              </div>

              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center justify-center gap-2.5 bg-white hover:bg-slate-100 text-slate-950 font-bold text-sm px-7 py-4 rounded-full shadow-xl hover:-translate-y-0.5 active:scale-[0.98] transition-all"
              >
                <span>
                  {isArabic
                    ? 'تواصل معنا الآن للبدء'
                    : isSpanish
                      ? 'Contacta Ahora'
                      : 'Contact Us Now to Start'}
                </span>
                <ArrowIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links to Other Services (Same Home Card DNA) */}
          <div>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg sm:text-xl font-black text-slate-900">
                {isArabic ? 'استكشف خدماتنا الأخرى' : 'Explore Other Services'}
              </h3>
              <Link
                to={localizePath('/services', language as Language)}
                className="text-xs font-bold text-[#0284c7] hover:underline inline-flex items-center gap-1"
              >
                <span>{isArabic ? 'كل الخدمات' : 'All Services'}</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {otherServices.map((s) => {
                const sVisual = SERVICE_VISUALS[s.id] || SERVICE_VISUALS['web-mobile'];
                const sTitle = getLocalized(s, 'title');
                return (
                  <Link
                    key={s.id}
                    to={localizePath(`/service/${s.slug}`, language as Language)}
                    className="group bg-white rounded-[24px] p-2 border border-slate-200/60 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.06)] hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="relative aspect-[16/10] rounded-[18px] overflow-hidden bg-[#121412]">
                      <img
                        src={sVisual.image}
                        alt={sTitle}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(10,12,14,0) 35%, rgba(10,12,14,0.88) 100%)',
                        }}
                      />
                      <div className="absolute inset-x-0 bottom-0 p-3.5 flex items-end justify-between gap-2">
                        <span className="text-white font-bold text-sm leading-snug line-clamp-1">
                          {sTitle}
                        </span>
                        <span className="w-7 h-7 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center shrink-0">
                          <ArrowUpRight size={14} />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
