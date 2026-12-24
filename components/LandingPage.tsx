import React, { Suspense, useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from './Navbar';
import Hero from './Hero';
import Footer from './Footer';
import { FadeInSection } from './FadeInSection';
import { useLocation } from 'react-router-dom';
import { useLanguage, stripLanguagePrefix, type Language } from '../LanguageContext';
import { lazyWithRetry } from '../utils/lazyWithRetry';

const AboutUs = lazyWithRetry(() => import('./AboutUs'));
const Services = lazyWithRetry(() => import('./Services'));
const Beneficiaries = lazyWithRetry(() => import('./Beneficiaries'));
const Partners = lazyWithRetry(() => import('./Partners'));
const Markets = lazyWithRetry(() => import('./Markets'));
const WhatsAppButton = lazyWithRetry(() => import('./WhatsAppButton'));

interface DeferredSectionProps {
  children: React.ReactNode;
  minHeight: number;
  forceMount?: boolean;
}

const isSearchCrawler = (): boolean => {
  if (typeof navigator === 'undefined') return false;
  return /googlebot|google-inspectiontool|googleother|storebot-google|adsbot-google|mediapartners-google|apis-google|feedfetcher-google|google-read-aloud|bingbot|duckduckbot|yandex|baiduspider|slurp|applebot|oai-searchbot|perplexitybot|chatgpt-user/i.test(
    navigator.userAgent
  );
};

const DeferredSection: React.FC<DeferredSectionProps> = ({ children, minHeight, forceMount = false }) => {
  const [shouldMount, setShouldMount] = useState(() => forceMount || isSearchCrawler());
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (forceMount || isSearchCrawler()) {
      setShouldMount(true);
      return;
    }
    if (shouldMount) return;
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldMount(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMount(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [forceMount, shouldMount]);

  return (
    <div ref={hostRef} className="cv-section" style={shouldMount ? undefined : { minHeight }}>
      {shouldMount ? (
        <Suspense fallback={<div style={{ minHeight }} aria-hidden="true" />}>
          {children}
        </Suspense>
      ) : null}
    </div>
  );
};

const HOME_SEO: Record<Language, { title: string; description: string }> = {
  en: {
    title: 'Medestra | Medical Marketing & AI — Egypt, Saudi Arabia & Italy',
    description:
      'Medestra: Physician-led medical digital marketing & healthcare AI agency serving clinics, hospitals & pharmacies in Egypt, Saudi Arabia & Italy.',
  },
  ar: {
    title: 'ميديسترا | تسويق طبي رقمي وذكاء اصطناعي — مصر والسعودية وإيطاليا',
    description:
      'ميديسترا: وكالة تسويق طبي رقمي وحلول ذكاء اصطناعي بإدارة أطباء لخدمة العيادات والمستشفيات والصيدليات في مصر والسعودية وإيطاليا.',
  },
  it: {
    title: 'Medestra | Marketing Medico & AI — Italia, Egitto e Arabia Saudita',
    description:
      'Medestra: agenzia di marketing medico digitale e AI sanitaria guidata da medici per cliniche, ospedali e farmacie in Italia, Egitto e Arabia Saudita.',
  },
  es: {
    title: 'Medestra | Marketing Médico & IA — Egipto, Arabia Saudita e Italia',
    description:
      'Medestra: agencia médica de marketing digital e IA en salud para clínicas, hospitales y farmacias en Egipto, Arabia Saudita, Italia y Latinoamérica.',
  },
};

const LandingPage: React.FC = () => {
  const location = useLocation();
  const { language } = useLanguage();

  React.useEffect(() => {
    const basePath = stripLanguagePrefix(location.pathname);
    const sectionMap: { [key: string]: string } = {
      '/services': 'services',
      '/markets': 'markets',
    };

    const sectionId = sectionMap[basePath];
    if (sectionId) {
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 500);
    }
  }, [location.pathname]);

  const [mountWhatsApp, setMountWhatsApp] = useState(false);

  const normalized = location.pathname.replace(/\/+$/, '') || '/';
  const basePath = stripLanguagePrefix(location.pathname);
  const forceAllSections = basePath === '/services' || basePath === '/markets';

  useEffect(() => {
    let active = true;
    const enable = () => {
      if (active) setMountWhatsApp(true);
    };
    ['scroll', 'pointerdown', 'touchstart'].forEach((ev) =>
      window.addEventListener(ev, enable, { passive: true, once: true, capture: true })
    );
    const timer = setTimeout(enable, 8500);
    return () => {
      active = false;
      clearTimeout(timer);
      ['scroll', 'pointerdown', 'touchstart'].forEach((ev) =>
        window.removeEventListener(ev, enable, true)
      );
    };
  }, []);

  const isLangHome = basePath === '/';
  const canonicalUrl =
    normalized === '/' || normalized === '/en'
      ? 'https://medestra.me/'
      : `https://medestra.me${normalized}/`;

  const seo = HOME_SEO[language] || HOME_SEO.en;

  return (
    <div className="min-h-screen bg-transparent">
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <link rel="canonical" href={canonicalUrl} />
        {isLangHome && <link rel="alternate" hrefLang="en" href="https://medestra.me/" />}
        {isLangHome && <link rel="alternate" hrefLang="ar" href="https://medestra.me/ar/" />}
        {isLangHome && <link rel="alternate" hrefLang="it" href="https://medestra.me/it/" />}
        {isLangHome && <link rel="alternate" hrefLang="es" href="https://medestra.me/es/" />}
        {isLangHome && <link rel="alternate" hrefLang="x-default" href="https://medestra.me/" />}
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:image" content="https://medestra.me/mesestra.webp" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>
      <Navbar />
      <main className="relative z-10">
        <Hero />

        <DeferredSection minHeight={340} forceMount={forceAllSections}>
          <FadeInSection>
            <AboutUs />
          </FadeInSection>
        </DeferredSection>

        <DeferredSection minHeight={620} forceMount={forceAllSections}>
          <FadeInSection>
            <Services />
          </FadeInSection>
        </DeferredSection>

        <DeferredSection minHeight={520} forceMount={forceAllSections}>
          <FadeInSection>
            <Beneficiaries />
          </FadeInSection>
        </DeferredSection>

        <DeferredSection minHeight={180} forceMount={forceAllSections}>
          <FadeInSection>
            <Partners />
          </FadeInSection>
        </DeferredSection>

        <DeferredSection minHeight={480} forceMount={forceAllSections}>
          <FadeInSection>
            <Markets />
          </FadeInSection>
        </DeferredSection>
      </main>
      <Footer />
      {mountWhatsApp && (
        <Suspense fallback={null}>
          <WhatsAppButton />
        </Suspense>
      )}
    </div>
  );
};

export default LandingPage;
