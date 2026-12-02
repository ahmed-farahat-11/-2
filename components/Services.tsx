import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  GalleryHorizontal,
} from 'lucide-react';
import { getAllServices, Service } from '../constants/services';
import { useLanguage, localizePath, type Language } from '../LanguageContext';
import VinylAlbumPlayer from './VinylAlbumPlayer';

interface ServiceMetric {
  value: string;
  label: string;
}

interface ServiceCardMeta {
  coverImage: string;
  focus_en: string;
  focus_ar: string;
  focus_es?: string;
  focus_it?: string;
  metrics_en: [ServiceMetric, ServiceMetric, ServiceMetric];
  metrics_ar: [ServiceMetric, ServiceMetric, ServiceMetric];
}

// Easy-to-swap cover images & card metadata for each service
const SERVICE_CARD_META: Record<string, ServiceCardMeta> = {
  'bobo-si': {
    coverImage: '/photos/service-bobo.webp',
    focus_en: 'SI · AI Executive',
    focus_ar: 'عضو فريق ذكي SI',
    focus_es: 'Ejecutivo IA · SI',
    focus_it: 'Esecutivo IA · SI',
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
    coverImage: '/photos/service-medical-content.webp',
    focus_en: 'SEO & Authority',
    focus_ar: 'سيو ومحتوى طبي',
    focus_es: 'SEO y Autoridad',
    focus_it: 'SEO e Autorità',
    metrics_en: [
      { value: '+250%', label: 'Traffic' },
      { value: 'SEO/GEO', label: 'Ranking' },
      { value: 'MD', label: 'Reviewed' },
    ],
    metrics_ar: [
      { value: '+250%', label: 'الزيارات' },
      { value: 'SEO/GEO', label: 'التصدر' },
      { value: 'إشراف طبي', label: 'الدقة' },
    ],
  },
  'customer-service': {
    coverImage: '/photos/service-customer-service.webp',
    focus_en: 'Patient Care Desk',
    focus_ar: 'رعاية وتواصل المرضى',
    focus_es: 'Atención al Paciente',
    focus_it: 'Cura del Paziente',
    metrics_en: [
      { value: '-40%', label: 'No-Shows' },
      { value: '24/7', label: 'Response' },
      { value: 'Omni', label: 'Channels' },
    ],
    metrics_ar: [
      { value: '-40%', label: 'غياب المواعيد' },
      { value: '24/7', label: 'الاستجابة' },
      { value: 'شامل', label: 'القنوات' },
    ],
  },
  ecommerce: {
    coverImage: '/photos/service-ecommerce.webp',
    focus_en: 'Storefront Growth',
    focus_ar: 'نمو المتاجر الطبية',
    focus_es: 'Crecimiento E-com',
    focus_it: 'Crescita E-com',
    metrics_en: [
      { value: '24/7', label: 'Sales' },
      { value: 'CRO', label: 'Optimized' },
      { value: 'POS/ERP', label: 'Synced' },
    ],
    metrics_ar: [
      { value: '24/7', label: 'مبيعات' },
      { value: 'CRO', label: 'التحويل' },
      { value: 'POS/ERP', label: 'الربط' },
    ],
  },
  'social-media': {
    coverImage: '/photos/service-social-media.webp',
    focus_en: 'Brand & Media Buying',
    focus_ar: 'نمو وإعلانات ممولة',
    focus_es: 'Marca y Anuncios',
    focus_it: 'Brand e Media',
    metrics_en: [
      { value: '+300%', label: 'Engagement' },
      { value: 'Reels', label: 'Production' },
      { value: 'ROI+', label: 'Media Buy' },
    ],
    metrics_ar: [
      { value: '+300%', label: 'التفاعل' },
      { value: 'Reels', label: 'الإنتاج' },
      { value: 'ROI+', label: 'الإعلانات' },
    ],
  },
  'team-training': {
    coverImage: '/photos/service-team-training.webp',
    focus_en: 'In-House Mastery',
    focus_ar: 'تأهيل الفرق الداخلية',
    focus_es: 'Formación Interna',
    focus_it: 'Formazione Interna',
    metrics_en: [
      { value: '2-4w', label: 'Duration' },
      { value: 'Live', label: 'Workshops' },
      { value: 'Certified', label: 'Outcome' },
    ],
    metrics_ar: [
      { value: '2-4 أسابيع', label: 'المدة' },
      { value: 'عملي', label: 'ورش عمل' },
      { value: 'شهادة', label: 'معتمدة' },
    ],
  },
  'web-mobile': {
    coverImage: '/photos/service-web-mobile.webp',
    focus_en: 'Custom Web & Apps',
    focus_ar: 'مواقع وتطبيقات طبية',
    focus_es: 'Web y Apps Médicas',
    focus_it: 'Web e App Mediche',
    metrics_en: [
      { value: '+200%', label: 'Bookings' },
      { value: 'iOS/Web', label: 'Platforms' },
      { value: 'HIPAA', label: 'Security' },
    ],
    metrics_ar: [
      { value: '+200%', label: 'الحجوزات' },
      { value: 'iOS/Web', label: 'المنصات' },
      { value: 'HIPAA', label: 'الأمان' },
    ],
  },
  'video-ai-production': {
    coverImage: '/photos/videograph.webp',
    focus_en: 'Video, Design & AI Studio',
    focus_ar: 'مونتاج وتصميم وفيديوهات AI',
    focus_es: 'Video, Diseño e IA',
    focus_it: 'Video, Design e IA',
    metrics_en: [
      { value: '4K Pro', label: 'Editing' },
      { value: 'AI Gen', label: 'Commercials' },
      { value: '3x CTR', label: 'Ad Impact' },
    ],
    metrics_ar: [
      { value: '4K Pro', label: 'مونتاج' },
      { value: 'AI Gen', label: 'إعلانات AI' },
      { value: '3x CTR', label: 'التأثير' },
    ],
  },
  'healthcare-market-intelligence': {
    coverImage: '/photos/Healthcare Market Intelligence.webp',
    focus_en: 'Market & Opportunity Research',
    focus_ar: 'تحليل الأسواق والفرص الطبية',
    focus_es: 'Inteligencia de Mercado',
    focus_it: 'Market Intelligence',
    metrics_en: [
      { value: '10 Pillars', label: 'Deep Analysis' },
      { value: '4 Regions', label: 'Coverage' },
      { value: 'Data-Led', label: 'Expansion' },
    ],
    metrics_ar: [
      { value: '10 محاور', label: 'تحليل شامل' },
      { value: '4 أسواق', label: 'التغطية' },
      { value: 'بيانات دقيقة', label: 'قرارات التوسع' },
    ],
  },
};

/**
 * Minimal monochrome continuous-line path illustration for the bottom-right gray square,
 * matching the refined minimalist trail-outline aesthetic.
 */
const ServiceLineGlyph: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'bobo-si':
      return (
        <svg viewBox="0 0 64 48" fill="none" className="w-12 h-10 text-[#18181B]" aria-hidden="true">
          <path
            d="M12 28C8 24 9 14 17 12C24 10 27 18 33 20C39 22 45 14 52 18C57 21 56 32 48 34C38 36 28 36 18 33C15 32 13.5 29.5 12 28Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="33" cy="20" r="2.6" fill="currentColor" />
        </svg>
      );
    case 'medical-content':
      return (
        <svg viewBox="0 0 64 48" fill="none" className="w-12 h-10 text-[#18181B]" aria-hidden="true">
          <path
            d="M10 30C15 30 18 14 24 14C30 14 31 32 37 32C43 32 46 18 54 18"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 36H52"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeOpacity="0.35"
          />
          <circle cx="37" cy="32" r="2.6" fill="currentColor" />
        </svg>
      );
    case 'customer-service':
      return (
        <svg viewBox="0 0 64 48" fill="none" className="w-12 h-10 text-[#18181B]" aria-hidden="true">
          <path
            d="M14 26C14 17 21 11 32 11C43 11 50 17 50 25C50 32 43 37 33 37C29 37 25 36.2 21 38L22.5 33.5C17 31.8 14 29.5 14 26Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="24" r="2.6" fill="currentColor" />
        </svg>
      );
    case 'ecommerce':
      return (
        <svg viewBox="0 0 64 48" fill="none" className="w-12 h-10 text-[#18181B]" aria-hidden="true">
          <path
            d="M11 16H18L22 33H45L50 19H23"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="25" cy="38" r="2.2" fill="currentColor" />
          <circle cx="43" cy="38" r="2.2" fill="currentColor" />
        </svg>
      );
    case 'social-media':
      return (
        <svg viewBox="0 0 64 48" fill="none" className="w-12 h-10 text-[#18181B]" aria-hidden="true">
          <path
            d="M10 34C18 33 20 22 28 22C34 22 36 28 42 26C47 24 49 15 54 13"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="42" cy="26" r="2.6" fill="currentColor" />
        </svg>
      );
    case 'team-training':
      return (
        <svg viewBox="0 0 64 48" fill="none" className="w-12 h-10 text-[#18181B]" aria-hidden="true">
          <path
            d="M12 22L32 13L52 22L32 31L12 22Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20 26V34C20 36 25 38 32 38C39 38 44 36 44 34V26"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="22" r="2.4" fill="currentColor" />
        </svg>
      );
    case 'video-ai-production':
      return (
        <svg viewBox="0 0 64 48" fill="none" className="w-12 h-10 text-[#18181B]" aria-hidden="true">
          <rect
            x="10"
            y="12"
            width="44"
            height="24"
            rx="6"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M28 19.5L38 24L28 28.5V19.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="47" cy="18" r="2.2" fill="currentColor" />
        </svg>
      );
    case 'healthcare-market-intelligence':
      return (
        <svg viewBox="0 0 64 48" fill="none" className="w-12 h-10 text-[#18181B]" aria-hidden="true">
          <path
            d="M12 36H52"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeOpacity="0.4"
          />
          <path
            d="M16 32V26M26 32V20M36 32V23M46 32V14"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M14 23L26 16L36 19L49 11"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="49" cy="11" r="2.4" fill="currentColor" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 64 48" fill="none" className="w-12 h-10 text-[#18181B]" aria-hidden="true">
          <rect
            x="11"
            y="12"
            width="42"
            height="24"
            rx="6"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M25 20L21 24L25 28M39 20L43 24L39 28"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="24" r="2.4" fill="currentColor" />
        </svg>
      );
  }
};

interface ServiceCardProps {
  service: Service;
  language: string;
  getLocalized: (obj: any, key: string) => string;
  isSwipeMode: boolean;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  language,
  getLocalized,
  isSwipeMode,
}) => {
  const isGold = Boolean(service.isGold || service.id === 'bobo-si');
  const meta = SERVICE_CARD_META[service.id] || SERVICE_CARD_META['web-mobile'];

  const title = getLocalized(service, 'title');
  const tagline = getLocalized(service, 'tagline');
  const shortDesc = getLocalized(service, 'shortDesc');

  const focusLabel =
    (language === 'ar'
      ? meta.focus_ar
      : language === 'es'
        ? meta.focus_es
        : language === 'it'
          ? meta.focus_it
          : meta.focus_en) || meta.focus_en;

  const metrics = language === 'ar' ? meta.metrics_ar : meta.metrics_en;

  const ctaLabel = isGold
    ? language === 'ar'
      ? 'تعرّف على بوبو'
      : language === 'es'
        ? 'Ver BoBo'
        : language === 'it'
          ? 'Scopri BoBo'
          : 'Meet BoBo'
    : language === 'ar'
      ? 'التفاصيل'
      : language === 'es'
        ? 'Explorar'
        : language === 'it'
          ? 'Scopri'
          : 'Discover';

  return (
    <div
      className={`${
        isSwipeMode ? 'w-[325px] sm:w-[355px] shrink-0 snap-start' : 'w-full'
      } h-full`}
    >
      <Link
        to={localizePath(`/service/${service.slug}`, (language as Language) || 'en')}
        className="gpu-card group flex flex-col justify-between h-full bg-white rounded-[30px] p-2.5 border border-slate-200/60 shadow-[0_20px_50px_-14px_rgba(15,23,42,0.08),0_4px_14px_-2px_rgba(15,23,42,0.04)] hover:-translate-y-1 hover:shadow-[0_28px_60px_-14px_rgba(15,23,42,0.13)] transition-[transform,box-shadow,border-color] duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00AEEF]"
      >
        {/* Top Inset Media Panel */}
        <div className="relative w-full aspect-[4/3] rounded-[22px] overflow-hidden bg-[#121412] shadow-[0_14px_26px_-10px_rgba(0,0,0,0.28)]">
          <img
            src={meta.coverImage}
            alt={title}
            loading="lazy"
            decoding="async"
            className="gpu-media absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />

          {/* Smooth Charcoal Bottom Vignette */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(12,14,12,0) 32%, rgba(12,14,12,0.74) 68%, rgba(12,14,12,0.97) 100%)',
            }}
          />

          {/* Subtle Inner Edge Ring */}
          <div className="absolute inset-0 rounded-[22px] ring-1 ring-inset ring-black/10 pointer-events-none" />

          {/* Bottom Overlay Content: Title + Subtitle + Frosted Glass Pill CTA */}
          <div className="absolute inset-x-0 bottom-0 px-4 pb-4 pt-6 flex items-end justify-between gap-2.5">
            <div className="min-w-0 flex-1">
              <h3 className="text-white font-semibold text-[14.5px] sm:text-[15.5px] leading-[1.25] tracking-[-0.015em] line-clamp-2">
                {title}
              </h3>
              <p className="text-white/55 text-[11px] sm:text-[11.5px] font-normal leading-snug mt-0.5 line-clamp-1">
                {tagline}
              </p>
            </div>

            <span className="shrink-0 inline-flex items-center justify-center px-4 sm:px-5 py-2.5 rounded-[13px] bg-white/[0.20] group-hover:bg-white/[0.30] backdrop-blur-md border border-white/[0.12] text-white font-medium text-[12px] sm:text-[12.5px] leading-none tracking-[-0.01em] transition-all duration-200 whitespace-nowrap">
              {ctaLabel}
            </span>
          </div>
        </div>

        {/* Bottom White Information Panel */}
        <div className="px-2.5 pt-4 pb-2 flex items-center justify-between gap-3">
          {/* Left Metadata & 3-Column Metrics */}
          <div className="flex-1 min-w-0">
            <p className="text-[13px] font-semibold text-[#171717] leading-tight truncate">
              {focusLabel}
            </p>
            <p
              className="text-[11px] text-[#9A9FA6] leading-[1.35] mt-1 line-clamp-1"
              title={shortDesc}
            >
              {shortDesc}
            </p>

            {/* Hairline Divider */}
            <div className="h-px w-full bg-[#EFEFF1] my-2.5" />

            {/* 3-Column Mini Stats */}
            <div className="grid grid-cols-3 gap-1.5">
              {metrics.map((metric, idx) => (
                <div key={idx} className="min-w-0">
                  <div className="text-[11.5px] sm:text-[12px] font-semibold text-[#171717] leading-tight tracking-[-0.01em] truncate">
                    {metric.value}
                  </div>
                  <div className="text-[9.5px] sm:text-[10px] text-[#9A9FA6] mt-0.5 leading-tight truncate">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Soft Gray Rounded Square Graphic Tile */}
          <div className="w-[76px] h-[76px] sm:w-[82px] sm:h-[82px] shrink-0 rounded-[20px] bg-[#F5F6F7] flex items-center justify-center p-2 transition-transform duration-300 group-hover:scale-[1.03]">
            <ServiceLineGlyph id={service.id} />
          </div>
        </div>
      </Link>
    </div>
  );
};

const Services: React.FC = () => {
  const langCtx = useLanguage() as any;
  const language = langCtx?.language || 'ar';
  const dir = langCtx?.dir || 'rtl';
  const t = langCtx?.t || { services: { heading: 'الخدمات', subheading: 'اكتشف خدماتنا المتخصصة' } };
  const services = getAllServices();

  const [viewMode, setViewMode] = useState<'grid' | 'swipe'>('grid');
  const swipeTrackRef = useRef<HTMLDivElement>(null);

  const getLocalized = (obj: any, key: string) => {
    return obj[`${key}_${language}`] || obj[`${key}_en`];
  };

  const scrollTrack = (direction: 'prev' | 'next') => {
    if (!swipeTrackRef.current) return;
    const step = 365;
    const delta = direction === 'next' ? step : -step;
    const rtlDelta = dir === 'rtl' ? -delta : delta;
    swipeTrackRef.current.scrollBy({ left: rtlDelta, behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-14 md:py-20 border-b border-slate-200/70 relative">
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Physical Left-to-Right Desktop Layout: Sticky Vinyl Player on Left + Services Cards Grid */}
        <div
          dir="ltr"
          className="xl:grid xl:grid-cols-[260px_minmax(0,1fr)] 2xl:grid-cols-[280px_minmax(0,1fr)] xl:gap-7 2xl:gap-8 xl:items-start"
        >
          {/* Desktop Left Margin Sticky Vinyl Album Player */}
          <aside className="hidden xl:block xl:sticky xl:top-24 xl:mt-[104px]">
            <VinylAlbumPlayer />
          </aside>

          {/* Main Services Column (Restores natural RTL/LTR reading direction) */}
          <div dir={dir} className="min-w-0 max-w-6xl mx-auto xl:mx-0 w-full">
            {/* Calm Informational Section Header + Interactive View Controls */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
              <div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2 tracking-tight">
                  {t.services?.heading || (language === 'ar' ? 'خدماتنا' : 'Our Services')}
                </h2>

                <p
                  className="text-xs sm:text-sm md:text-base text-slate-600 max-w-2xl leading-relaxed"
                  dangerouslySetInnerHTML={{
                    __html: t.services?.subheading || (language === 'ar'
                      ? 'حلول تسويق طبي شاملة مصممة خصيصاً لتنمية ممارستك الطبية'
                      : 'Comprehensive healthcare marketing solutions designed to grow your medical practice')
                  }}
                />
              </div>

              {/* Interactive View Switcher (Grid vs Swipe) */}
              <div className="flex items-center gap-2 self-start md:self-auto">
                <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 border border-slate-200/80">
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      viewMode === 'grid'
                        ? 'bg-white text-[#0284c7] shadow-2xs border border-slate-200/70'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <LayoutGrid size={13} />
                    <span>{language === 'ar' ? 'شبكة' : 'Grid'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('swipe')}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      viewMode === 'swipe'
                        ? 'bg-white text-[#0284c7] shadow-2xs border border-slate-200/70'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <GalleryHorizontal size={13} />
                    <span>{language === 'ar' ? 'سحب تفاعلي' : 'Swipe'}</span>
                  </button>
                </div>

                {viewMode === 'swipe' && (
                  <div className="flex items-center gap-1.5" dir="ltr">
                    <button
                      type="button"
                      onClick={() => scrollTrack('prev')}
                      aria-label="Previous service"
                      className="w-8 h-8 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-[#00AEEF] flex items-center justify-center shadow-2xs cursor-pointer"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollTrack('next')}
                      aria-label="Next service"
                      className="w-8 h-8 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-[#00AEEF] flex items-center justify-center shadow-2xs cursor-pointer"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Mobile & Tablet Inline Vinyl Player */}
            <div className="xl:hidden max-w-[356px] mx-auto mb-8">
              <VinylAlbumPlayer />
            </div>

            {/* Services Container: Responsive Mobile Swipe + Desktop Grid/Swipe Toggle */}
            {viewMode === 'swipe' ? (
              <div
                ref={swipeTrackRef}
                className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-6 pt-1 -mx-1 px-1"
              >
                {services.map((service) => (
                  <ServiceCard
                    key={service.id}
                    service={service}
                    language={language}
                    getLocalized={getLocalized}
                    isSwipeMode={true}
                  />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service) => (
                  <ServiceCard
                    key={service.id}
                    service={service}
                    language={language}
                    getLocalized={getLocalized}
                    isSwipeMode={false}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
