import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import { LanguageProvider } from './LanguageContext';
import { AudioProvider } from './AudioContext';
import CustomCursor from './components/CustomCursor';
import GlobalBackground from './components/GlobalBackground';
import SplashScreen from './components/SplashScreen';
import LandingPage from './components/LandingPage';
import ContentProtection from './components/ContentProtection';

// Lazy load non-critical effects & secondary pages for instant First Paint / LCP
const GsapGlobalEffects = lazy(() => import('./components/GsapGlobalEffects'));
const DrSalahPresentation = lazy(() => import('./components/DrSalahPresentation'));
const MetaAdsManagerPage = lazy(() => import('./MetaAdsManagerPage'));
const MetaAdsPage = lazy(() => import('./MetaAdsPage'));
const ServiceLanding = lazy(() => import('./components/ServiceLanding'));
const FAQPage = lazy(() => import('./components/FAQPage'));
const AcademyLanding = lazy(() => import('./components/AcademyLanding'));
const CertificateVerification = lazy(() => import('./components/CertificateVerification'));
const PharmacySalesCourse = lazy(() => import('./components/PharmacySalesCourse'));
const PoliciesPage = lazy(() => import('./components/PoliciesPage'));
const CheckoutPage = lazy(() => import('./components/Checkout'));
const ProductsPage = lazy(() => import('./components/ProductsPage'));
const BlogLandingPage = lazy(() => import('./components/blog/BlogLandingPage'));
const BlogPostPage = lazy(() => import('./components/blog/BlogPostPage'));
const AdminCertificateGenerator = lazy(() => import('./components/AdminCertificateGenerator'));
const BoboLanding = lazy(() => import('./components/BoboLanding'));
const AboutUsPage = lazy(() => import('./components/AboutUsPage'));
const ContactPage = lazy(() => import('./components/ContactPage'));
const SectorLanding = lazy(() => import('./components/SectorLanding'));

const NotFoundPage: React.FC = () => (
  <main className="min-h-screen flex items-center justify-center px-4 text-center">
    <Helmet>
      <title>404 - Page Not Found | Medestra</title>
      <meta name="robots" content="noindex, nofollow" />
    </Helmet>
    <div className="max-w-md bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-slate-200">
      <h1 className="text-5xl font-black text-[#00AEEF] mb-3">404</h1>
      <p className="text-lg font-bold text-slate-800 mb-2">الصفحة غير موجودة | Page Not Found</p>
      <p className="text-sm text-slate-500 mb-6">الرابط الذي تحاول الوصول إليه غير متاح أو تم نقله.</p>
      <Link to="/" className="inline-block px-6 py-3 rounded-full bg-[#00AEEF] text-white font-bold hover:bg-sky-600 transition">
        العودة للرئيسية | Back to Home
      </Link>
    </div>
  </main>
);

const ScrollToTop = () => {
  const { pathname } = useLocation();
  const isFirstRender = React.useRef(true);

  React.useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  React.useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const fbq = (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq;
    if (typeof fbq === 'function') {
      fbq('track', 'PageView');
    }
  }, [pathname]);

  return null;
};

const App: React.FC = () => {
  const isPrivatePresentation =
    typeof window !== 'undefined' &&
    (window.location.pathname.includes('dr-salah-qari') ||
      window.location.search.includes('dr-salah-qari'));

  const isDesktopPointer =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(pointer: fine)').matches;

  if (isPrivatePresentation) {
    return (
      <HelmetProvider>
        <Suspense fallback={<SplashScreen />}>
          <DrSalahPresentation />
        </Suspense>
      </HelmetProvider>
    );
  }

  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTop />
        <CustomCursor />
        <GlobalBackground />
        {isDesktopPointer && (
          <Suspense fallback={null}>
            <GsapGlobalEffects />
          </Suspense>
        )}

        <LanguageProvider>
          <ContentProtection />
          <AudioProvider>
            <Suspense fallback={<SplashScreen />}>
              <Routes>
                <Route path="/preview/dr-salah-qari-9x4k" element={<DrSalahPresentation />} />
                <Route path="/preview/dr-salah-qari-9x4k/*" element={<DrSalahPresentation />} />
                <Route path="/dr-salah-qari" element={<DrSalahPresentation />} />
                <Route path="/dr-salah-qari/*" element={<DrSalahPresentation />} />
                <Route path="/bobo" element={<BoboLanding />} />
                <Route path="/service/bobo-super-intelligence" element={<BoboLanding />} />
                <Route path="/service/:slug" element={<ServiceLanding />} />
                <Route path="/sector/:slug" element={<SectorLanding />} />
                <Route path="/" element={<LandingPage />} />
                <Route path="/en" element={<LandingPage />} />
                <Route path="/en/*" element={<LandingPage />} />
                <Route path="/ar" element={<LandingPage />} />
                <Route path="/ar/*" element={<LandingPage />} />
                <Route path="/it" element={<LandingPage />} />
                <Route path="/it/*" element={<LandingPage />} />
                <Route path="/es" element={<LandingPage />} />
                <Route path="/es/*" element={<LandingPage />} />
                <Route path="/about" element={<AboutUsPage />} />
                <Route path="/services" element={<LandingPage />} />
                <Route path="/markets" element={<LandingPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/meta-ads-master" element={<MetaAdsPage />} />
                <Route path="/meta-ads-manager" element={<MetaAdsManagerPage />} />
                <Route path="/faq" element={<FAQPage />} />
                <Route path="/academy" element={<AcademyLanding />} />
                <Route path="/courses" element={<AcademyLanding />} />
                <Route path="/books" element={<AcademyLanding />} />
                <Route path="/verify-certificate" element={<CertificateVerification />} />
                <Route path="/pharmacy-sales" element={<PharmacySalesCourse />} />
                <Route path="/policies" element={<PoliciesPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/products" element={<ProductsPage />} />
                <Route path="/products/mepos" element={<ProductsPage />} />
                <Route path="/blog" element={<BlogLandingPage />} />
                <Route path="/blog/:slug" element={<BlogPostPage />} />
                <Route path="/medestra-admin-tools-cert-gen-8x9q" element={<AdminCertificateGenerator />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </AudioProvider>
        </LanguageProvider>
      </BrowserRouter>
    </HelmetProvider>
  );
};

export default App;