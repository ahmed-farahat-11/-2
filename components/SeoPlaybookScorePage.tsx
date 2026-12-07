import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, ArrowRight, BookOpenCheck, ClipboardCheck } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import ArticlePolicyEvaluator from './ArticlePolicyEvaluator';
import {
  GoogleHeroAuthCard,
  LockedGateSection,
  useGooglePlaybookAuth,
} from './SeoPlaybookAuth';
import { useLanguage, localizePath, type Language } from '../LanguageContext';

const CINEMATIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function SeoPlaybookScorePage() {
  const { language, dir } = useLanguage();
  const isArabic = language === 'ar';
  const isRtl = dir === 'rtl';

  const { user, gsiReady, gsiError, googleBtnRef, gateBtnRef, handleSignOut } =
    useGooglePlaybookAuth(isArabic);
  const [authPromptNotice, setAuthPromptNotice] = useState(false);
  const authCardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const canonicalUrl = 'https://medestra.me/seo-playbook/score/';
  const pageTitle = isArabic
    ? 'تقييم جودة المقال الطبي وفق سياسات Google | Medestra® SEO Evaluator'
    : 'Article Quality & Google Policy Evaluator | Medestra® SEO Playbook';
  const pageDescription = isArabic
    ? 'أداة تقييم واقعية لمحتوى المقالات الطبية باللغتين العربية والإنجليزية وفق سياسات Google Search Central و YMYL لمعرفة أسباب القوة والضعف قبل النشر.'
    : 'Evaluate Arabic and English healthcare articles against Google Search Central & YMYL publishing policies with realistic scoring and clear reasons for strengths and weaknesses.';

  const scoreJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: pageTitle,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        url: canonicalUrl,
        image: 'https://medestra.me/photos/SEO%20PLAY%20MEDESTRA.webp',
        description: pageDescription,
        provider: { '@id': 'https://medestra.me/#organization' },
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
            name: isArabic ? 'دليل السيو الطبي' : 'SEO Playbook',
            item: `https://medestra.me${localizePath('/seo-playbook', language as Language)}/`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: isArabic ? 'تقييم المقال' : 'Article Evaluator',
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  const handleStartEvaluation = () => {
    if (user) {
      setAuthPromptNotice(false);
      document
        .getElementById('article-evaluator')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      setAuthPromptNotice(true);
      authCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const playbookPath = localizePath('/seo-playbook', language as Language);
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  return (
    <div
      className="min-h-screen bg-[#f8fafc] flex flex-col font-sans text-slate-900"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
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
        <script type="application/ld+json">{JSON.stringify(scoreJsonLd)}</script>
      </Helmet>

      <Navbar />

      {/* =====================================================================
          1. FULL-SCREEN 100svh CINEMATIC HERO (MATCHES MEDESTRA IDENTITY)
      ===================================================================== */}
      <section
        id="hero"
        className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[#0a0f18]"
      >
        <div className="absolute inset-0 z-0 pointer-events-none select-none">
          <motion.img
            src="/photos/SEO%20PLAY%20MEDESTRA.webp"
            alt="Medestra Article Google Policy Evaluator"
            width={1600}
            height={900}
            loading="eager"
            fetchPriority="high"
            initial={{ scale: 1.06, opacity: 0.85 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.1, ease: CINEMATIC_EASE }}
            className="w-full h-full object-cover object-center"
          />

          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(6,10,18,0.68) 0%, rgba(6,10,18,0.22) 22%, rgba(6,10,18,0) 42%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: isRtl
                ? 'linear-gradient(270deg, rgba(6,10,18,0.88) 0%, rgba(6,10,18,0.62) 48%, rgba(6,10,18,0.24) 76%, rgba(6,10,18,0.10) 100%)'
                : 'linear-gradient(90deg, rgba(6,10,18,0.88) 0%, rgba(6,10,18,0.62) 48%, rgba(6,10,18,0.24) 76%, rgba(6,10,18,0.10) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(0deg, rgba(6,10,18,0.84) 0%, rgba(6,10,18,0.26) 28%, rgba(6,10,18,0) 52%)',
            }}
          />
        </div>

        <div className="h-24 sm:h-28 shrink-0" />

        <div className="relative z-10 max-w-6xl mx-auto w-full px-5 sm:px-8 lg:px-10 my-auto py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 text-start">
              {/* Breadcrumb */}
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
                <Link to={playbookPath} className="hover:text-white transition-colors">
                  {isArabic ? 'دليل السيو الطبي' : 'SEO Playbook'}
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-white/95" aria-current="page">
                  {isArabic ? 'تقييم المقال' : 'Article Evaluator'}
                </span>
              </nav>

              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.5, ease: CINEMATIC_EASE }}
                className={`w-9 h-[2.5px] bg-white rounded-full mb-4 ${
                  isRtl ? 'origin-right' : 'origin-left'
                }`}
              />

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.06, ease: CINEMATIC_EASE }}
                className="text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-white/85"
              >
                {isArabic
                  ? 'MEDESTRA® · محاكي تقييم المقالات (GOOGLE YMYL)'
                  : 'MEDESTRA® · HEALTHCARE ARTICLE POLICY EVALUATOR'}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.14, ease: CINEMATIC_EASE }}
                className={`mt-3 text-3xl sm:text-5xl lg:text-[3.55rem] xl:text-[4.1rem] font-black text-white uppercase drop-shadow-[0_6px_28px_rgba(0,0,0,0.42)] ${
                  isArabic ? 'leading-[1.18] tracking-normal' : 'leading-[1.02] tracking-[-0.03em]'
                }`}
              >
                {isArabic
                  ? 'اختبر جودة مقالك وفق سياسات Google'
                  : 'EVALUATE ARTICLE QUALITY & GOOGLE POLICY'}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24, ease: CINEMATIC_EASE }}
                className="mt-5 text-sm sm:text-base md:text-lg text-white/85 leading-relaxed max-w-xl font-normal drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]"
              >
                {isArabic
                  ? 'اختبر جودة الصياغة، العمق الطبي، الحيادية التحريرية، وسياسات النشر باللغتين العربية والإنجليزية — عنصراً بعنصر أو للمقال بالكامل.'
                  : 'Audit prose substance, YMYL clinical safety nuance, E-E-A-T trust signals, and spam-policy safety in Arabic or English—element by element or end to end.'}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.34, ease: CINEMATIC_EASE }}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <button
                  type="button"
                  onClick={handleStartEvaluation}
                  className="inline-flex items-center gap-2.5 bg-white hover:bg-slate-100 text-slate-950 px-6 sm:px-7 py-3.5 rounded-full font-bold text-xs sm:text-sm tracking-wide shadow-[0_14px_34px_-8px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 cursor-pointer"
                >
                  <ClipboardCheck size={16} className="text-[#00AEEF]" />
                  <span>{isArabic ? 'ابدأ فحص المقال الآن' : 'Start Article Audit'}</span>
                </button>

                <Link
                  to={playbookPath}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/[0.10] hover:bg-white/[0.20] text-white border border-white/30 backdrop-blur-md text-xs sm:text-sm font-bold transition-all duration-200"
                >
                  <BackArrow size={15} />
                  <span>{isArabic ? 'العودة إلى الدليل' : 'Back to Playbook'}</span>
                </Link>
              </motion.div>
            </div>

            <motion.div
              ref={authCardRef}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: CINEMATIC_EASE }}
              className="lg:col-span-5"
            >
              <GoogleHeroAuthCard
                user={user}
                gsiReady={gsiReady}
                gsiError={gsiError}
                googleBtnRef={googleBtnRef}
                onSignOut={handleSignOut}
                isArabic={isArabic}
                authPromptNotice={authPromptNotice}
                summaryLeft={isArabic ? 'نطاق التقييم' : 'Evaluation Scope'}
                summaryRight={isArabic ? 'عربي + إنجليزي · 5 محاور' : 'AR / EN · 5 Pillars'}
                actionSlot={
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="button"
                      onClick={handleStartEvaluation}
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-slate-950 px-4 py-3 rounded-full font-bold text-xs sm:text-sm transition-all cursor-pointer"
                    >
                      <ClipboardCheck size={15} className="text-[#00AEEF]" />
                      <span>{isArabic ? 'ادخل عناصر المقال' : 'Open Evaluator'}</span>
                    </button>
                    <Link
                      to={playbookPath}
                      className="inline-flex items-center justify-center gap-2 bg-white/15 hover:bg-white/25 text-white border border-white/25 px-4 py-3 rounded-full font-bold text-xs sm:text-sm transition-all"
                    >
                      <BookOpenCheck size={15} className="text-[#c9ddfd]" />
                      <span>{isArabic ? 'الدليل' : 'Playbook'}</span>
                    </Link>
                  </div>
                }
              />
            </motion.div>
          </div>
        </div>

        {/* Bottom Telemetry Bar */}
        <div className="relative z-10 max-w-6xl mx-auto w-full px-5 sm:px-8 lg:px-10 pb-24 md:pb-10 pt-4">
          <div className="pt-5 border-t border-white/15 grid grid-cols-3 gap-6 sm:gap-10 max-w-lg">
            <div>
              <div className="text-lg sm:text-2xl font-black text-white leading-tight">13 Checks</div>
              <div className="text-[10.5px] sm:text-xs text-white/65 font-medium mt-0.5">
                {isArabic ? 'فحص كل خانة بمفردها' : 'Per-Element Testing'}
              </div>
            </div>
            <div>
              <div className="text-lg sm:text-2xl font-black text-white leading-tight">AR / EN</div>
              <div className="text-[10.5px] sm:text-xs text-white/65 font-medium mt-0.5">
                {isArabic ? 'تحليل جودة الكلام' : 'Prose Substance Engine'}
              </div>
            </div>
            <div>
              <div className="text-lg sm:text-2xl font-black text-white leading-tight">YMYL</div>
              <div className="text-[10.5px] sm:text-xs text-white/65 font-medium mt-0.5">
                {isArabic ? 'سياسات النشر في جوجل' : 'Google Policy Audit'}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. DEDICATED INLINE EVALUATOR WORKSPACE (LOCKED UNTIL GOOGLE SIGN-IN)
      ===================================================================== */}
      {!user ? (
        <LockedGateSection gateBtnRef={gateBtnRef} isArabic={isArabic} backLink={playbookPath} />
      ) : (
        <main className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
          <ArticlePolicyEvaluator isArabic={isArabic} />
        </main>
      )}

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
