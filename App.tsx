import React, { Suspense, lazy, type ComponentType } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Link, Navigate } from 'react-router-dom';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import { LanguageProvider, stripLanguagePrefix, useLanguage } from './LanguageContext';
import { AudioProvider } from './AudioContext';
import CustomCursor from './components/CustomCursor';
import GlobalBackground from './components/GlobalBackground';
import SplashScreen from './components/SplashScreen';
import LandingPage from './components/LandingPage';

const ContentProtection = lazyWithRetry(() => import('./components/ContentProtection'));

const CHUNK_RELOAD_KEY = 'medestra_chunk_reload_ts';

const isChunkLoadError = (err: unknown): boolean => {
  const msg = err instanceof Error ? err.message : String(err || '');
  return /Failed to fetch dynamically imported module|Importing a module script failed|Loading chunk|ChunkLoadError|error loading dynamically imported module/i.test(
    msg
  );
};

const tryOneTimeReload = (): boolean => {
  if (typeof window === 'undefined') return false;
  try {
    const lastReload = Number(sessionStorage.getItem(CHUNK_RELOAD_KEY) || '0');
    if (Date.now() - lastReload > 15000) {
      sessionStorage.setItem(CHUNK_RELOAD_KEY, String(Date.now()));
      window.location.reload();
      return true;
    }
  } catch {
    window.location.reload();
    return true;
  }
  return false;
};

/**
 * Resilient React.lazy wrapper that retries once on transient network errors and
 * performs a single seamless reload if a new deployment invalidated old chunk hashes,
 * preventing blank white screens during client-side navigation.
 */
function lazyWithRetry<T extends ComponentType<any>>(
  factory: () => Promise<{ default: T }>
) {
  return lazy(async () => {
    try {
      return await factory();
    } catch (firstErr) {
      try {
        await new Promise((r) => setTimeout(r, 350));
        return await factory();
      } catch (secondErr) {
        if (isChunkLoadError(secondErr) && tryOneTimeReload()) {
          return new Promise<{ default: T }>(() => {});
        }
        throw secondErr;
      }
    }
  });
}

class RouteErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  declare props: { children: React.ReactNode };
  state: { hasError: boolean } = { hasError: false };

  constructor(props: { children: React.ReactNode }) {
    super(props);
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    if (isChunkLoadError(error)) {
      tryOneTimeReload();
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen flex items-center justify-center px-4 text-center bg-[#f8fafc]">
          <div className="max-w-md bg-white p-8 rounded-3xl shadow-xl border border-slate-200">
            <h1 className="text-2xl font-black text-slate-900 mb-2">
              تحديث جديد متاح | Page Update Available
            </h1>
            <p className="text-sm text-slate-500 mb-6">
              تم تحديث الموقع بنسخة أحدث. اضغط لإعادة تحميل الصفحة.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-3 rounded-full bg-[#00AEEF] text-white font-bold hover:bg-sky-600 transition cursor-pointer"
            >
              تحديث الصفحة | Reload Page
            </button>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}

// Lazy load non-critical effects & secondary pages for instant First Paint / LCP
const GsapGlobalEffects = lazyWithRetry(() => import('./components/GsapGlobalEffects'));
const DrSalahPresentation = lazyWithRetry(() => import('./components/DrSalahPresentation'));
const MetaAdsManagerPage = lazyWithRetry(() => import('./MetaAdsManagerPage'));
const MetaAdsPage = lazyWithRetry(() => import('./MetaAdsPage'));
const ServiceLanding = lazyWithRetry(() => import('./components/ServiceLanding'));
const FAQPage = lazyWithRetry(() => import('./components/FAQPage'));
const AcademyLanding = lazyWithRetry(() => import('./components/AcademyLanding'));
const CertificateVerification = lazyWithRetry(() => import('./components/CertificateVerification'));
const PharmacySalesCourse = lazyWithRetry(() => import('./components/PharmacySalesCourse'));
const PoliciesPage = lazyWithRetry(() => import('./components/PoliciesPage'));
const CheckoutPage = lazyWithRetry(() => import('./components/Checkout'));
const ProductsPage = lazyWithRetry(() => import('./components/ProductsPage'));
const MeniClinicPage = lazyWithRetry(() => import('./components/MeniClinicPage'));
const SeoPlaybookPage = lazyWithRetry(() => import('./components/SeoPlaybookPage'));
const SeoPlaybookScorePage = lazyWithRetry(() => import('./components/SeoPlaybookScorePage'));
const BlogLandingPage = lazyWithRetry(() => import('./components/blog/BlogLandingPage'));
const BlogPostPage = lazyWithRetry(() => import('./components/blog/BlogPostPage'));
const AdminCertificateGenerator = lazyWithRetry(() => import('./components/AdminCertificateGenerator'));
const BoboLanding = lazyWithRetry(() => import('./components/BoboLanding'));
const AboutUsPage = lazyWithRetry(() => import('./components/AboutUsPage'));
const ContactPage = lazyWithRetry(() => import('./components/ContactPage'));
const SectorLanding = lazyWithRetry(() => import('./components/SectorLanding'));

const NotFoundPage: React.FC = () => {
  const { localizedPath } = useLanguage();
  return (
    <main className="min-h-screen flex items-center justify-center px-4 text-center">
      <Helmet>
        <title>404 - Page Not Found | Medestra</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div className="max-w-md bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-slate-200">
        <h1 className="text-5xl font-black text-[#00AEEF] mb-3">404</h1>
        <p className="text-lg font-bold text-slate-800 mb-2">الصفحة غير موجودة | Page Not Found</p>
        <p className="text-sm text-slate-500 mb-6">الرابط الذي تحاول الوصول إليه غير متاح أو تم نقله.</p>
        <Link
          to={localizedPath('/')}
          className="inline-block px-6 py-3 rounded-full bg-[#00AEEF] text-white font-bold hover:bg-sky-600 transition"
        >
          العودة للرئيسية | Back to Home
        </Link>
      </div>
    </main>
  );
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  const basePath = stripLanguagePrefix(pathname);
  const prevBasePath = React.useRef(basePath);
  const isFirstRender = React.useRef(true);

  React.useLayoutEffect(() => {
    // Only scroll back to top when switching to a different page, not when toggling language in-place
    if (prevBasePath.current !== basePath) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      prevBasePath.current = basePath;
    }
  }, [basePath]);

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

const renderLocalizedRoutes = (prefix: string) => (
  <>
    <Route path={prefix || '/'} element={<LandingPage />} />
    <Route path={`${prefix}/bobo`} element={<BoboLanding />} />
    <Route path={`${prefix}/service/bobo-super-intelligence`} element={<BoboLanding />} />
    <Route
      path={`${prefix}/service/content-marketing`}
      element={<Navigate to={`${prefix}/service/medical-content`} replace />}
    />
    <Route
      path={`${prefix}/service/training`}
      element={<Navigate to={`${prefix}/service/team-training`} replace />}
    />
    <Route path={`${prefix}/service/:slug`} element={<ServiceLanding />} />
    <Route path={`${prefix}/sector/:slug`} element={<SectorLanding />} />
    <Route path={`${prefix}/about`} element={<AboutUsPage />} />
    <Route path={`${prefix}/services`} element={<LandingPage />} />
    <Route path={`${prefix}/markets`} element={<LandingPage />} />
    <Route path={`${prefix}/contact`} element={<ContactPage />} />
    <Route path={`${prefix}/meta-ads-master`} element={<MetaAdsPage />} />
    <Route path={`${prefix}/meta-ads-manager`} element={<MetaAdsManagerPage />} />
    <Route path={`${prefix}/faq`} element={<FAQPage />} />
    <Route path={`${prefix}/academy`} element={<AcademyLanding />} />
    <Route path={`${prefix}/courses`} element={<AcademyLanding />} />
    <Route path={`${prefix}/books`} element={<AcademyLanding />} />
    <Route path={`${prefix}/verify-certificate`} element={<CertificateVerification />} />
    <Route path={`${prefix}/pharmacy-sales`} element={<PharmacySalesCourse />} />
    <Route path={`${prefix}/policies`} element={<PoliciesPage />} />
    <Route path={`${prefix}/checkout`} element={<CheckoutPage />} />
    <Route path={`${prefix}/products`} element={<ProductsPage />} />
    <Route path={`${prefix}/products/mepos`} element={<ProductsPage />} />
    <Route path={`${prefix}/meni-clinic`} element={<MeniClinicPage />} />
    <Route path={`${prefix}/products/meni-clinic`} element={<MeniClinicPage />} />
    <Route path={`${prefix}/seo-playbook`} element={<SeoPlaybookPage />} />
    <Route path={`${prefix}/seo-playbook/score`} element={<SeoPlaybookScorePage />} />
    <Route path={`${prefix}/blog`} element={<BlogLandingPage />} />
    <Route path={`${prefix}/blog/:slug`} element={<BlogPostPage />} />
  </>
);

const App: React.FC = () => {
  const isPrivatePresentation =
    typeof window !== 'undefined' &&
    (window.location.pathname.includes('dr-salah-qari') ||
      window.location.search.includes('dr-salah-qari'));

  const isDesktopPointer =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(pointer: fine)').matches;

  const [gsapReady, setGsapReady] = React.useState(false);
  const [cursorActive, setCursorActive] = React.useState(false);
  const [protectionReady, setProtectionReady] = React.useState(false);

  React.useEffect(() => {
    if (!isDesktopPointer) return;
    let mounted = true;
    const onPointerMove = () => {
      if (mounted) setCursorActive(true);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true, once: true });
    return () => {
      mounted = false;
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [isDesktopPointer]);

  React.useEffect(() => {
    let mounted = true;
    const enable = () => {
      if (!mounted) return;
      setProtectionReady(true);
      ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach((ev) =>
        window.removeEventListener(ev, enable, true)
      );
    };
    ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach((ev) =>
      window.addEventListener(ev, enable, { passive: true, once: true, capture: true })
    );
    const t = setTimeout(enable, 8500);
    return () => {
      mounted = false;
      clearTimeout(t);
      ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach((ev) =>
        window.removeEventListener(ev, enable, true)
      );
    };
  }, []);

  React.useEffect(() => {
    if (!isDesktopPointer) return;
    let mounted = true;
    const enable = () => {
      if (!mounted) return;
      setGsapReady(true);
      ['scroll', 'pointerdown', 'touchstart'].forEach((ev) =>
        window.removeEventListener(ev, enable, true)
      );
    };
    ['scroll', 'pointerdown', 'touchstart'].forEach((ev) =>
      window.addEventListener(ev, enable, { passive: true, once: true, capture: true })
    );
    const t = setTimeout(enable, 8500);
    return () => {
      mounted = false;
      clearTimeout(t);
      ['scroll', 'pointerdown', 'touchstart'].forEach((ev) =>
        window.removeEventListener(ev, enable, true)
      );
    };
  }, [isDesktopPointer]);

  if (isPrivatePresentation) {
    return (
      <HelmetProvider>
        <RouteErrorBoundary>
          <Suspense fallback={<SplashScreen />}>
            <DrSalahPresentation />
          </Suspense>
        </RouteErrorBoundary>
      </HelmetProvider>
    );
  }

  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTop />
        {cursorActive && <CustomCursor />}
        <GlobalBackground />
        {isDesktopPointer && gsapReady && (
          <RouteErrorBoundary>
            <Suspense fallback={null}>
              <GsapGlobalEffects />
            </Suspense>
          </RouteErrorBoundary>
        )}

        <LanguageProvider>
          {protectionReady && (
            <Suspense fallback={null}>
              <ContentProtection />
            </Suspense>
          )}
          <AudioProvider>
            <RouteErrorBoundary>
              <Suspense fallback={<SplashScreen />}>
                <Routes>
                  <Route path="/preview/dr-salah-qari-9x4k" element={<DrSalahPresentation />} />
                  <Route path="/preview/dr-salah-qari-9x4k/*" element={<DrSalahPresentation />} />
                  <Route path="/dr-salah-qari" element={<DrSalahPresentation />} />
                  <Route path="/dr-salah-qari/*" element={<DrSalahPresentation />} />
                  <Route path="/medestra-admin-tools-cert-gen-8x9q" element={<AdminCertificateGenerator />} />

                  {/* Default (English) & Prefixed Localized Routes (/en, /ar, /es, /it) */}
                  {renderLocalizedRoutes('')}
                  {renderLocalizedRoutes('/en')}
                  {renderLocalizedRoutes('/ar')}
                  {renderLocalizedRoutes('/es')}
                  {renderLocalizedRoutes('/it')}

                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Suspense>
            </RouteErrorBoundary>
          </AudioProvider>
        </LanguageProvider>
      </BrowserRouter>
    </HelmetProvider>
  );
};

export default App;
