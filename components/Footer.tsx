import React, { useState, useEffect } from 'react';
import { Facebook, Instagram, Linkedin, Youtube, Mail, Phone, MapPin, ArrowRight, ArrowLeft } from 'lucide-react';
import { useLanguage, stripLanguagePrefix } from '../LanguageContext';
import { useNavigate, useLocation, Link } from 'react-router-dom';

const CARBON_CACHE_KEY = 'wcb_https%3A%2F%2Fmedestra.me%2F';
const CARBON_API_URL = 'https://api.websitecarbon.com/b?url=https%3A%2F%2Fmedestra.me%2F';
const DEFAULT_CARBON_STATS = { c: 0.09, p: 92 };

const Footer: React.FC = () => {
  const { t, dir, language, localizedPath } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const [quickContact, setQuickContact] = useState('');
  const [carbonStats, setCarbonStats] = useState<{ c: number; p: number }>(() => {
    if (typeof window === 'undefined') return DEFAULT_CARBON_STATS;
    try {
      const cached = localStorage.getItem(CARBON_CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (typeof parsed?.c === 'number' && typeof parsed?.p === 'number') {
          return { c: parsed.c, p: parsed.p };
        }
      }
    } catch {
      // Ignore storage access errors in restricted browsing modes
    }
    return DEFAULT_CARBON_STATS;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !('fetch' in window)) return;
    let cachedTimestamp = 0;
    try {
      const cached = localStorage.getItem(CARBON_CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (typeof parsed?.t === 'number') cachedTimestamp = parsed.t;
      }
    } catch {
      // Ignore storage errors
    }
    if (cachedTimestamp && Date.now() - cachedTimestamp <= 86400000) return;

    const controller = new AbortController();
    fetch(CARBON_API_URL, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.c === 'number' && typeof data.p === 'number') {
          setCarbonStats({ c: data.c, p: data.p });
          try {
            localStorage.setItem(CARBON_CACHE_KEY, JSON.stringify({ ...data, t: Date.now() }));
          } catch {
            // Ignore storage quota errors
          }
        }
      })
      .catch(() => {
        // Keep baseline stats silently if offline/aborted
      });

    return () => controller.abort();
  }, []);

  const handleQuickInquiry = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const target = quickContact.trim()
      ? `${localizedPath('/contact')}?inquiry=${encodeURIComponent(quickContact.trim())}`
      : localizedPath('/contact');
    navigate(target);
  };

  const handleNavigation = (e: React.MouseEvent<HTMLAnchorElement>, id: string, href: string) => {
    e.preventDefault();
    const targetHref = localizedPath(href);

    if (href === '/about' || href === '/contact') {
      navigate(targetHref);
      return;
    }

    const basePath = stripLanguagePrefix(location.pathname);
    const isLandingPage = ['/', '/services', '/markets'].includes(basePath);

    if (!isLandingPage) {
      navigate(targetHref);
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 300);
    } else {
      window.history.pushState({}, '', targetHref);
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="relative pt-12 pb-24 md:pt-16 md:pb-12 bg-white border-t border-slate-200/80 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-10 text-center md:text-start">

          {/* Brand & Contact Column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2 text-center md:text-start flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-0 mb-3 justify-center md:justify-start" dir="ltr">
                <img
                  src="/mesestra.webp"
                  alt="ميديسترا للتسويق الطبي | Medestra Medical Digital Marketing"
                  width={140}
                  height={40}
                  className="h-9 md:h-10 w-auto object-contain cursor-pointer transition-opacity hover:opacity-85"
                  onClick={() => navigate(localizedPath('/'))}
                />
              </div>
              <p className="text-slate-600 leading-relaxed text-xs sm:text-sm mb-5">
                {t.footer.description}
              </p>
            </div>

            <div className="space-y-2 text-xs sm:text-sm text-slate-600 font-medium mb-5">
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <Mail className="w-3.5 h-3.5 text-[#00AEEF]" />
                <a href="mailto:marketing@medestra.me" className="hover:text-[#00AEEF] transition-colors">
                  marketing@medestra.me
                </a>
              </div>
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <Phone className="w-3.5 h-3.5 text-[#00AEEF]" />
                <a href="https://wa.me/+201130428384" className="hover:text-[#00AEEF] transition-colors" dir="ltr">
                  +20 113 042 8384
                </a>
              </div>
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <MapPin className="w-3.5 h-3.5 text-[#00AEEF]" />
                <span>{t.footer.location}</span>
              </div>
            </div>

            <div className="flex gap-2 justify-center md:justify-start mb-2">
              <a
                href="https://wa.me/+201130428384"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200/80 flex items-center justify-center text-slate-600 hover:bg-[#25D366] hover:border-[#25D366] hover:text-white transition-all"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/marketingmedestra"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200/80 flex items-center justify-center text-slate-600 hover:bg-blue-600 hover:border-blue-600 hover:text-white transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com/medestra.me"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200/80 flex items-center justify-center text-slate-600 hover:bg-pink-600 hover:border-pink-600 hover:text-white transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/medestra.me"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200/80 flex items-center justify-center text-slate-600 hover:bg-[#00AEEF] hover:border-[#00AEEF] hover:text-white transition-all"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.youtube.com/@Medestra"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200/80 flex items-center justify-center text-slate-600 hover:bg-red-600 hover:border-red-600 hover:text-white transition-all"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
            <div className="text-center md:text-start text-xs font-semibold text-slate-500" dir="ltr">
              @medestra.me
            </div>

            {/* Google Preferred Sources Button (0ms TBT, Direct Official Search Preferences Deeplink) */}
            <div className="mt-3 flex justify-center md:justify-start">
              <a
                href="https://www.google.com/preferences/source?q=medestra.me"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Add Medestra to Google Preferred Sources"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-sky-50 border border-slate-200/90 hover:border-[#0284c7]/40 text-slate-800 hover:text-[#0369a1] text-xs font-bold shadow-2xs transition-all"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
                  <path fill="#4285F4" d="M23.745 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-8.97Z" />
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
                  <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
                </svg>
                <span>
                  {language === 'ar'
                    ? 'أضف للمصادر المفضلة في جوجل'
                    : language === 'it'
                      ? 'Aggiungi alle fonti preferite'
                      : language === 'es'
                        ? 'Añadir a fuentes preferidas'
                        : 'Add to Preferred Sources'}
                </span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h2 className="font-bold text-slate-900 mb-3 text-xs sm:text-sm">{t.footer.quickLinks}</h2>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li><a href={localizedPath('/')} onClick={(e) => handleNavigation(e, 'hero', '/')} className="text-slate-600 hover:text-[#00AEEF] transition-colors">{t.nav.home}</a></li>
              <li><a href={localizedPath('/about')} onClick={(e) => handleNavigation(e, 'aboutUs', '/about')} className="text-slate-600 hover:text-[#00AEEF] transition-colors">{t.nav.aboutUs}</a></li>
              <li><a href={localizedPath('/services')} onClick={(e) => handleNavigation(e, 'services', '/services')} className="text-slate-600 hover:text-[#00AEEF] transition-colors">{t.nav.services}</a></li>
              <li><a href={localizedPath('/markets')} onClick={(e) => handleNavigation(e, 'markets', '/markets')} className="text-slate-600 hover:text-[#00AEEF] transition-colors">{t.nav.markets}</a></li>
              <li><a href={localizedPath('/contact')} onClick={(e) => handleNavigation(e, 'contact', '/contact')} className="text-slate-600 hover:text-[#00AEEF] transition-colors">{t.nav.contact}</a></li>
              <li><Link to={localizedPath('/faq')} className="block text-slate-600 hover:text-[#00AEEF] transition-colors w-full text-center md:text-start">{t.nav.faq}</Link></li>
              <li><Link to={localizedPath('/blog')} className="block text-[#0369a1] hover:text-[#0284c7] transition-colors w-full text-center md:text-start font-bold">{language === 'ar' ? 'المدونة' : 'Blog'}</Link></li>
            </ul>
          </div>

          {/* Courses */}
          <div className="col-span-1">
            <h2 className="font-bold text-slate-900 mb-3 text-xs sm:text-sm">{t.footer.courses}</h2>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link
                  to={localizedPath('/courses')}
                  className="block text-[#0369a1] hover:text-[#0284c7] transition-colors w-full text-center md:text-start font-bold"
                >
                  {language === 'ar' ? 'أكاديمية ميديسترا' : 'Medestra Academy'}
                </Link>
              </li>
              <li>
                <Link
                  to={localizedPath('/pharmacy-sales')}
                  className="block text-slate-600 hover:text-[#00AEEF] transition-colors w-full text-center md:text-start"
                >
                  {t.nav.pharmacySales}
                </Link>
              </li>
              <li>
                <Link
                  to={localizedPath('/meta-ads-master')}
                  className="block text-slate-600 hover:text-[#00AEEF] transition-colors w-full text-center md:text-start"
                >
                  {t.nav.metaAdsMaster}
                </Link>
              </li>
              <li>
                <Link
                  to={localizedPath('/meta-ads-manager')}
                  className="block text-slate-600 hover:text-[#00AEEF] transition-colors w-full text-center md:text-start"
                >
                  {t.footer.simulators}
                </Link>
              </li>
              <li>
                <Link
                  to={localizedPath('/verify-certificate')}
                  className="block text-slate-600 hover:text-[#00AEEF] transition-colors w-full text-center md:text-start"
                >
                  {t.footer.verifyCert}
                </Link>
              </li>
            </ul>
          </div>

          {/* Books */}
          <div className="col-span-1">
            <h2 className="font-bold text-slate-900 mb-3 text-xs sm:text-sm">{t.footer.books}</h2>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link
                  to={localizedPath('/books')}
                  className="block text-[#0369a1] hover:text-[#0284c7] transition-colors w-full text-center md:text-start font-bold"
                >
                  {language === 'ar' ? 'متجر الكتب' : 'Books Store'}
                </Link>
              </li>
              <li>
                <Link
                  to={localizedPath('/books')}
                  className="block text-slate-600 hover:text-[#00AEEF] transition-colors w-full text-center md:text-start"
                >
                  {t.footer.firstAidBook}
                </Link>
              </li>
              <li>
                <Link
                  to={localizedPath('/books')}
                  className="block text-slate-600 hover:text-[#00AEEF] transition-colors w-full text-center md:text-start"
                >
                  {t.footer.commSkillsBook}
                </Link>
              </li>
              <li>
                <Link
                  to={localizedPath('/books')}
                  className="block text-slate-600 hover:text-[#00AEEF] transition-colors w-full text-center md:text-start"
                >
                  {t.footer.antibioticsBook}
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div className="col-span-1">
            <h2 className="font-bold text-slate-900 mb-3 text-xs sm:text-sm">{t.footer.policies}</h2>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link
                  to={localizedPath('/policies')}
                  className="block text-slate-600 hover:text-[#00AEEF] transition-colors w-full text-center md:text-start"
                >
                  {t.policies.terms.title}
                </Link>
              </li>
              <li>
                <Link
                  to={localizedPath('/policies')}
                  onClick={() => setTimeout(() => document.getElementById('policy-privacy')?.scrollIntoView({ behavior: 'smooth' }), 300)}
                  className="block text-slate-600 hover:text-[#00AEEF] transition-colors w-full text-center md:text-start"
                >
                  {t.policies.privacy.title}
                </Link>
              </li>
              <li>
                <Link
                  to={localizedPath('/policies')}
                  onClick={() => setTimeout(() => document.getElementById('policy-returns')?.scrollIntoView({ behavior: 'smooth' }), 300)}
                  className="block text-slate-600 hover:text-[#00AEEF] transition-colors w-full text-center md:text-start"
                >
                  {t.policies.returns.title}
                </Link>
              </li>
              <li>
                <Link
                  to={localizedPath('/policies')}
                  onClick={() => setTimeout(() => document.getElementById('policy-delivery')?.scrollIntoView({ behavior: 'smooth' }), 300)}
                  className="block text-slate-600 hover:text-[#00AEEF] transition-colors w-full text-center md:text-start"
                >
                  {t.policies.delivery.title}
                </Link>
              </li>
            </ul>

            <form
              onSubmit={handleQuickInquiry}
              toolname="medestra_quick_consultation"
              tooldescription="Start a medical digital marketing consultation or demo request for clinics, hospitals, or pharmacies in Egypt, Saudi Arabia (KSA), and Italy."
              className="mt-4 flex items-center gap-1.5"
            >
              <label htmlFor="footer-quick-contact" className="sr-only">
                {language === 'ar' ? 'رقم الهاتف أو البريد الإلكتروني' : 'Phone or email'}
              </label>
              <input
                id="footer-quick-contact"
                name="contact"
                type="text"
                value={quickContact}
                onChange={(e) => setQuickContact(e.target.value)}
                toolparamdescription="Clinic, hospital, or pharmacy contact email or WhatsApp phone number"
                placeholder={language === 'ar' ? 'اطلب استشارة سريعة...' : 'Quick consult (email/phone)'}
                className="min-w-0 flex-1 px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-800 placeholder:text-slate-500 focus:outline-none focus:border-[#0369a1]"
              />
              <button
                type="submit"
                aria-label={language === 'ar' ? 'طلب استشارة' : 'Request consultation'}
                className="shrink-0 p-1.5 rounded-lg bg-[#0369a1] hover:bg-[#075985] text-white transition-colors cursor-pointer"
              >
                {dir === 'rtl' ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Legal & Tax Registration Row */}
        <div className="border-t border-slate-200/80 pt-6 flex flex-col lg:flex-row justify-between items-center text-xs text-slate-500 gap-4" dir={dir}>
          <div className="flex flex-col md:flex-row flex-wrap items-center justify-center lg:justify-start gap-3">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-2 gap-y-1.5 font-medium text-slate-600">
              <p className="inline-flex flex-wrap items-center justify-center md:justify-start gap-1">
                <Link to={localizedPath('/')} className="hover:text-[#00AEEF] transition-colors font-semibold text-slate-700">
                  {language === 'ar' ? 'ميديسترا (Medestra)' : 'Medestra'}
                </Link>
                <span className="font-sans tabular-nums">© 2027</span>
                <span>
                  {language === 'ar'
                    ? 'بواسطة'
                    : language === 'es'
                      ? 'por'
                      : language === 'it'
                        ? 'di'
                        : 'by'}
                </span>
                <Link to={localizedPath('/about')} className="hover:text-[#00AEEF] transition-colors font-semibold text-slate-700">
                  {language === 'ar' ? 'ميديسترا' : 'Medestra'}
                </Link>
                <span>
                  {language === 'ar'
                    ? 'مرخص بموجب'
                    : language === 'es'
                      ? 'está bajo licencia'
                      : language === 'it'
                        ? 'è distribuito con licenza'
                        : 'is licensed under'}
                </span>
                <a
                  href="https://creativecommons.org/licenses/by-nc-nd/4.0/"
                  target="_blank"
                  rel="license noopener noreferrer"
                  dir="ltr"
                  className="inline-flex items-center gap-1 hover:text-[#00AEEF] underline-offset-2 hover:underline font-semibold text-slate-700 transition-colors"
                >
                  <span>CC BY-NC-ND 4.0</span>
                  <span className="inline-flex items-center gap-0.5 align-middle" aria-hidden="true">
                    <img src="https://mirrors.creativecommons.org/presskit/icons/cc.svg" alt="" width={14} height={14} loading="lazy" decoding="async" className="w-3.5 h-3.5 inline-block" />
                    <img src="https://mirrors.creativecommons.org/presskit/icons/by.svg" alt="" width={14} height={14} loading="lazy" decoding="async" className="w-3.5 h-3.5 inline-block" />
                    <img src="https://mirrors.creativecommons.org/presskit/icons/nc.svg" alt="" width={14} height={14} loading="lazy" decoding="async" className="w-3.5 h-3.5 inline-block" />
                    <img src="https://mirrors.creativecommons.org/presskit/icons/nd.svg" alt="" width={14} height={14} loading="lazy" decoding="async" className="w-3.5 h-3.5 inline-block" />
                  </span>
                </a>
              </p>
              <span className="text-slate-300">•</span>
              <a
                href="/COPYRIGHT.txt"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-[#00AEEF] underline-offset-2 hover:underline font-medium transition-colors"
              >
                {language === 'ar'
                  ? 'حقوق الملكية الفكرية وحماية الكود'
                  : language === 'es'
                    ? 'Propiedad Intelectual y DMCA'
                    : language === 'it'
                      ? 'Copyright & Proprietà Intellettuale'
                      : 'IP & Copyright Notice'}
              </a>
            </div>
            <div className="h-3.5 w-px bg-slate-200 hidden md:block" />
            <div className="flex items-center gap-2.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200/80">
              <img src="/photos/الضرائب.webp" alt="Tax Logo" width={40} height={28} loading="lazy" className="h-7 w-auto object-contain" />
              <div className="flex flex-col text-start">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                  {language === 'ar' ? 'رقم التسجيل الضريبي' : 'Tax Registration Number'}
                </span>
                <span className="font-sans tabular-nums font-bold text-slate-800 tracking-wider text-xs">773-830-537</span>
              </div>
            </div>
            <a
              href={`https://www.dmca.com/Protection/Status.aspx?ID=41a58277-0c18-4fd7-bd27-5d18a7dd2547&refurl=${encodeURIComponent(`https://medestra.me${location.pathname}${location.search}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              title="DMCA.com Protection Status"
              className="dmca-badge inline-flex items-center shrink-0 px-2.5 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-slate-300 hover:bg-white transition-colors"
            >
              <img
                src="https://images.dmca.com/Badges/dmca_protected_sml_120am.png?ID=41a58277-0c18-4fd7-bd27-5d18a7dd2547"
                alt="DMCA.com Protection Status"
                width={123}
                height={21}
                loading="lazy"
                decoding="async"
                className="h-[21px] w-[123px] object-contain"
              />
            </a>
            <a
              href="https://www.thegreenwebfoundation.org/green-web-check/?url=medestra.me"
              target="_blank"
              rel="noopener noreferrer"
              title="Verified Green Hosting — The Green Web Foundation"
              className="inline-flex items-center shrink-0 hover:opacity-95 transition-opacity"
            >
              <img
                src="https://app.greenweb.org/api/v3/greencheckimage/medestra.me?nocache=true"
                alt="This website runs on green hosting - verified by thegreenwebfoundation.org"
                width={200}
                height={95}
                loading="lazy"
                decoding="async"
                className="h-11 w-auto object-contain"
              />
            </a>
            <div
              id="wcb"
              className="carbonbadge inline-flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200/80 shrink-0"
              dir="ltr"
            >
              <div className="flex flex-col text-start leading-tight">
                <span id="wcb_g" className="font-sans tabular-nums text-[11px] font-bold text-slate-800">
                  {carbonStats.c}g of CO<sub>2</sub>/view
                </span>
                <span id="wcb_2" className="font-sans tabular-nums text-[10px] font-semibold text-emerald-700">
                  Cleaner than {carbonStats.p}% of pages tested
                </span>
              </div>
              <a
                id="wcb_a"
                href="https://www.websitecarbon.com/"
                target="_blank"
                rel="noopener noreferrer"
                title="Website Carbon™ — Verified Low-Carbon Page"
                className="px-2 py-1 rounded-lg bg-[#0369a1] hover:bg-[#075985] text-white text-[10px] font-bold tracking-tight transition-colors whitespace-nowrap"
              >
                Website Carbon
              </a>
            </div>
            <a
              id="wot-badge0"
              href="https://www.mywot.com/scorecard/medestra.me?wot_badge=0_white"
              target="_blank"
              rel="noopener noreferrer"
              title="WOT Verified Website — See Scorecard Report"
              dir="ltr"
              className="wot-badge inline-flex items-center gap-2 bg-white px-3 py-2 rounded-xl border border-slate-200/80 shadow-2xs hover:border-slate-300 transition-colors no-underline shrink-0"
            >
              <img
                src="https://static.mywot.com/website_owners_badges/images/wot_logo.svg"
                alt=""
                width={20}
                height={20}
                loading="lazy"
                decoding="async"
                aria-hidden="true"
                className="wot-logo w-5 h-5 shrink-0"
              />
              <img
                src="https://static.mywot.com/website_owners_badges/images/check_arrow.svg"
                alt=""
                width={16}
                height={16}
                loading="lazy"
                decoding="async"
                aria-hidden="true"
                className="wot-shield w-4 h-4 shrink-0"
              />
              <span className="wot-secured text-xs font-medium text-slate-700 whitespace-nowrap">
                Verified Website
              </span>
              <span className="wot-vertical w-px h-4 bg-slate-200 shrink-0" aria-hidden="true" />
              <span className="wot-report text-xs font-medium text-slate-600 underline whitespace-nowrap">
                See Report
              </span>
            </a>
          </div>
          <div className="flex items-center gap-3 text-slate-500">
            <Link to="/ar/" lang="ar" className="text-[#0369a1] hover:underline font-bold">
              ميديسترا (العربية)
            </Link>
            <span className="text-slate-300">|</span>
            <p>{t.footer.madeIn}</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
