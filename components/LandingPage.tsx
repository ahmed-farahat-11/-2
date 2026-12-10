import React, { Suspense, lazy } from 'react';
import { Helmet } from 'react-helmet-async';
import Navbar from './Navbar';
import Hero from './Hero';
import { FadeInSection } from './FadeInSection';
import { useLocation } from 'react-router-dom';
import { useLanguage, stripLanguagePrefix, type Language } from '../LanguageContext';

const AboutUs = lazy(() => import('./AboutUs'));
const Services = lazy(() => import('./Services'));
const Beneficiaries = lazy(() => import('./Beneficiaries'));
const Partners = lazy(() => import('./Partners'));
const Markets = lazy(() => import('./Markets'));
const Footer = lazy(() => import('./Footer'));
const WhatsAppButton = lazy(() => import('./WhatsAppButton'));

const HOME_SEO: Record<Language, { title: string; description: string }> = {
  en: {
    title: 'Medestra | #1 Medical Digital Marketing & Healthcare AI Agency in Egypt, Saudi Arabia & Italy',
    description:
      'Medestra — Leading physician-led medical digital marketing & healthcare AI agency in Egypt, Saudi Arabia (KSA), and Italy. Medical SEO, Google Ads, Meta Ads, content marketing, and BoBo Super Intelligence for hospitals, clinics, pharmacies, and medical brands.',
  },
  ar: {
    title: 'ميديسترا (Medestra) | أفضل شركة تسويق طبي إلكتروني وحلول الذكاء الاصطناعي في مصر والسعودية وإيطاليا',
    description:
      'ميديسترا (Medestra) وكالة نمو قطاع الرعاية الصحية والتسويق الطبي الرقمي وحلول الذكاء الاصطناعي في مصر، المملكة العربية السعودية، وإيطاليا للمستشفيات والعيادات والصيدليات والمعامل وشركات المكملات.',
  },
  it: {
    title: 'Medestra | Agenzia #1 di Marketing Medico Digitale e AI Sanitaria in Italia, Egitto e Arabia Saudita',
    description:
      'Medestra è l’agenzia leader di marketing medico digitale e intelligenza artificiale sanitaria (BoBo AI) guidata da medici per cliniche, ospedali, farmacie e brand medicali in Italia, Egitto e Arabia Saudita (KSA).',
  },
  es: {
    title: 'Medestra | Agencia #1 de Marketing Médico Digital e IA en Salud en Egipto, Arabia Saudita, Italia y Latinoamérica',
    description:
      'Medestra es la agencia líder de marketing digital médico y soluciones de inteligencia artificial sanitaria (BoBo AI) dirigida por médicos para clínicas, hospitales, farmacias y marcas de salud en Egipto, Arabia Saudita (KSA), Italia y América Latina.',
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

  const normalized = location.pathname.replace(/\/+$/, '') || '/';
  const basePath = stripLanguagePrefix(location.pathname);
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

        <Suspense fallback={<div className="min-h-[320px]" aria-hidden="true" />}>
          <div className="cv-section">
            <FadeInSection>
              <AboutUs />
            </FadeInSection>
          </div>

          <div className="cv-section">
            <FadeInSection>
              <Services />
            </FadeInSection>
          </div>

          <div className="cv-section">
            <FadeInSection>
              <Beneficiaries />
            </FadeInSection>
          </div>

          <div className="cv-section">
            <FadeInSection>
              <Partners />
            </FadeInSection>
          </div>

          <div className="cv-section">
            <FadeInSection>
              <Markets />
            </FadeInSection>
          </div>
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
        <WhatsAppButton />
      </Suspense>
    </div>
  );
};

export default LandingPage;
