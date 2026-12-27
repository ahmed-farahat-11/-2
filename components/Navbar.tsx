import React, { useState, useEffect } from 'react';
import {
  Menu, X, Languages, ChevronDown, Volume2, VolumeX,
  ArrowLeft, ArrowRight, BookOpen, GraduationCap,
  Layers, FileText, Home, LayoutGrid, PhoneCall
} from 'lucide-react';
import { useLanguage, stripLanguagePrefix } from '../LanguageContext';
import { useAudio } from '../AudioContext';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isBottomOverHero, setIsBottomOverHero] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');
  const { t, language, toggleLanguage, setLanguage, localizedPath, dir } = useLanguage();
  const { isMuted, toggleMute } = useAudio();
  const location = useLocation();
  const navigate = useNavigate();
  const scrollProgressRef = React.useRef<HTMLDivElement>(null);

  const normalizedPath = stripLanguagePrefix(location.pathname);
  const isHomeRoute = normalizedPath === '/';
  const isLanding = isHomeRoute || ['/services', '/markets'].includes(normalizedPath);
  const hasFullBleedHero =
    isLanding ||
    normalizedPath === '/about' ||
    normalizedPath === '/contact' ||
    normalizedPath === '/academy' ||
    normalizedPath === '/courses' ||
    normalizedPath === '/books' ||
    normalizedPath === '/meta-ads-master' ||
    normalizedPath === '/pharmacy-sales' ||
    normalizedPath.startsWith('/service/') ||
    normalizedPath.startsWith('/sector/') ||
    normalizedPath === '/bobo' ||
    normalizedPath === '/products' ||
    normalizedPath === '/products/mepos' ||
    normalizedPath === '/meni-clinic' ||
    normalizedPath === '/products/meni-clinic' ||
    normalizedPath.startsWith('/seo-playbook') ||
    normalizedPath === '/blog' ||
    normalizedPath.startsWith('/blog/');
  const isHeroTransparent = hasFullBleedHero && !scrolled && !isOpen;

  const handleNavigation = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, id: string, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    setActiveSection(id);

    const targetHref = localizedPath(href);

    if (href === '/about' || href === '/contact') {
      navigate(targetHref);
      return;
    }

    if (!isLanding) {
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

  useEffect(() => {
    let rafId = 0;

    const measureAndUpdate = () => {
      rafId = 0;
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      setScrolled(y > 40);

      if (scrollProgressRef.current) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(1, Math.max(0, y / docH)) : 0;
        scrollProgressRef.current.style.transform = `scaleX(${pct})`;
      }

      const heroEl = document.getElementById('hero');
      if (heroEl) {
        const heroRect = heroEl.getBoundingClientRect();
        // Keep mobile bottom bar blended while sitting over the dark hero; switch to white as soon as content below reaches it
        setIsBottomOverHero(heroRect.bottom > window.innerHeight - 40);
      } else {
        setIsBottomOverHero(false);
      }

      const sections = ['hero', 'aboutUs', 'services', 'markets', 'contact'];
      for (const sec of sections) {
        const el = document.getElementById(sec);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180 && rect.bottom >= 180) {
            setActiveSection(sec);
            break;
          }
        }
      }
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(measureAndUpdate);
    };

    // At y = 0 on hero routes, initial state (scrolled=false, isBottomOverHero=true, activeSection='hero') is already accurate without forcing layout
    if ((window.scrollY || 0) > 0 || !document.getElementById('hero')) {
      handleScroll();
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [location.pathname]);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navItems = [
    { label: t.nav.home, id: 'hero', href: '/' },
    { label: t.nav.aboutUs, id: 'aboutUs', href: '/about' },
    { label: t.nav.services, id: 'services', href: '/services' },
    { label: t.nav.markets, id: 'markets', href: '/markets' },
    { label: t.nav.contact, id: 'contact', href: '/contact' },
  ];

  const languageOptions: Array<{ code: 'ar' | 'en' | 'es' | 'it'; label: string }> = [
    { code: 'ar', label: 'عربي' },
    { code: 'en', label: 'English' },
    { code: 'es', label: 'Español' },
    { code: 'it', label: 'Italiano' },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 w-full z-50">
        {/* Subtle Solidarity Ribbon on Home (Completely Seamless, Zero Border Line) */}
        {isHomeRoute && !scrolled && !isOpen && (
          <div className="w-full bg-transparent text-white/90 flex justify-center items-center py-1 px-4 gap-2.5 drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]">
            <img src="/photos/palestaine.webp" alt="Palestine Flag" width={18} height={12} className="h-3 w-auto object-contain" />
            <span
              className="font-bold text-[9.5px] tracking-[0.22em] uppercase"
              style={{ fontFamily: 'Thmanyah Sans, sans-serif' }}
            >
              WE STAND WITH PALESTINE
            </span>
            <img src="/photos/palestaine.webp" alt="Palestine Flag" width={18} height={12} className="h-3 w-auto object-contain" />
          </div>
        )}

        {/* Integrated Transparent Cinematic Header over Hero (Zero Border/Line), Smooth Light Bar on Scroll/Inner Pages */}
        <div
          className={`w-full transition-all duration-300 ${
            isHeroTransparent
              ? 'bg-transparent border-0 shadow-none'
              : scrolled
                ? 'bg-white/95 backdrop-blur-xl border-b border-slate-200/85 shadow-[0_4px_20px_-6px_rgba(15,23,42,0.06)]'
                : 'bg-white/90 backdrop-blur-md border-b border-slate-200/60'
          }`}
        >
          {/* Live Scroll Progress Indicator (Hidden at Hero Top for Seamless Integrated Look) */}
          {!isHeroTransparent && (
            <div
              ref={scrollProgressRef}
              style={{ transform: 'scaleX(0)' }}
              className="h-[2px] bg-[#00AEEF] origin-left w-full transition-transform duration-150 ease-out"
            />
          )}

          <nav className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className={`flex justify-between items-center transition-all duration-300 ${isHeroTransparent ? 'h-[68px] md:h-[84px]' : 'h-14 md:h-16'}`}>
              {/* Logo & Back Button */}
              <div className="flex-shrink-0 flex items-center gap-2.5">
                {!isHomeRoute && (
                  <button
                    onClick={() => navigate(-1)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border transition-all text-xs font-bold active:scale-95 ${
                      isHeroTransparent
                        ? 'border-white/25 text-white bg-white/10 hover:bg-white/20 backdrop-blur-md'
                        : 'border-slate-200 text-slate-700 bg-white hover:bg-slate-50 hover:text-[#00AEEF] hover:border-[#00AEEF]/40'
                    }`}
                  >
                    {dir === 'rtl' ? <ArrowRight size={15} /> : <ArrowLeft size={15} />}
                    <span>{t.nav.back}</span>
                  </button>
                )}
                <Link
                  to={localizedPath('/')}
                  aria-label="Medestra Home"
                  className="flex items-center py-1"
                >
                  <img
                    src="/mesestra.webp"
                    alt="Medestra Logo"
                    width={72}
                    height={72}
                    className={`w-auto object-contain transition-all duration-300 hover:opacity-90 ${
                      isHeroTransparent
                        ? 'h-14 sm:h-16 md:h-[72px] brightness-0 invert drop-shadow-[0_3px_14px_rgba(0,0,0,0.48)]'
                        : 'h-9 md:h-10'
                    }`}
                  />
                </Link>
              </div>

              {/* Desktop Navigation Menu */}
              <div
                className={`hidden xl:flex items-center transition-all duration-300 ${
                  isHeroTransparent
                    ? 'gap-1.5 bg-transparent border-transparent p-0'
                    : 'gap-0.5 p-1 rounded-xl bg-slate-100/80 border border-slate-200/70'
                }`}
              >
                {navItems.map((item) => {
                  const isActive = isLanding ? activeSection === item.id : normalizedPath === item.href;
                  return (
                    <a
                      key={item.id}
                      href={localizedPath(item.href)}
                      onClick={(e) => handleNavigation(e, item.id, item.href)}
                      className={`relative px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors duration-200 ${
                        isHeroTransparent
                          ? isActive
                            ? 'text-white uppercase tracking-[0.08em] after:content-[""] after:absolute after:bottom-0 after:inset-x-3 after:h-[2px] after:bg-[#00AEEF] after:rounded-full drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]'
                            : 'text-white/80 hover:text-white uppercase tracking-[0.08em] drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]'
                          : isActive
                            ? 'text-[#0284c7]'
                            : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {!isHeroTransparent && isActive && (
                        <span className="absolute inset-0 bg-white rounded-lg shadow-2xs border border-slate-200/80 -z-10 transition-all duration-200" />
                      )}
                      {item.label}
                    </a>
                  );
                })}

                <div
                  className={`h-3.5 w-[1px] mx-1 ${
                    isHeroTransparent ? 'bg-white/25' : 'bg-slate-300/70'
                  }`}
                />

                <Link
                  to={localizedPath('/courses')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                    isHeroTransparent
                      ? 'text-white/80 hover:text-white uppercase tracking-[0.08em] drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]'
                      : normalizedPath === '/courses' || normalizedPath === '/academy'
                        ? 'bg-white text-[#0284c7] shadow-2xs border border-slate-200/80'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  {t.nav.courses}
                </Link>

                <Link
                  to={localizedPath('/books')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                    isHeroTransparent
                      ? 'text-white/80 hover:text-white uppercase tracking-[0.08em] drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]'
                      : normalizedPath === '/books'
                        ? 'bg-white text-[#0284c7] shadow-2xs border border-slate-200/80'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  {t.nav.specialtyBooks}
                </Link>

                <div className="relative group">
                  <Link
                    to={localizedPath('/products')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1 ${
                      isHeroTransparent
                        ? 'text-white/80 hover:text-white uppercase tracking-[0.08em] drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]'
                        : normalizedPath.startsWith('/products') || normalizedPath === '/meni-clinic'
                          ? 'bg-white text-[#0284c7] shadow-2xs border border-slate-200/80'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                    }`}
                  >
                    <span>{t.nav.products}</span>
                    <ChevronDown size={12} className="transition-transform duration-200 group-hover:rotate-180" />
                  </Link>

                  <div className="absolute right-0 top-full pt-1.5 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <div className="bg-white rounded-xl shadow-lg border border-slate-200/90 p-1.5 flex flex-col gap-1">
                      <Link
                        to={localizedPath('/products')}
                        className={`px-3 py-2 rounded-lg text-xs font-bold transition-colors flex items-center justify-between ${
                          normalizedPath === '/products' || normalizedPath === '/products/mepos'
                            ? 'bg-sky-50 text-[#0284c7]'
                            : 'text-slate-700 hover:bg-slate-50 hover:text-[#00AEEF]'
                        }`}
                      >
                        <span>MePOS</span>
                        <span className="text-[10px] font-semibold text-slate-600">
                          {language === 'ar' ? 'للصيدليات' : 'Pharmacy POS'}
                        </span>
                      </Link>
                      <Link
                        to={localizedPath('/meni-clinic')}
                        className={`px-3 py-2 rounded-lg text-xs font-bold transition-colors flex items-center justify-between ${
                          normalizedPath === '/meni-clinic' || normalizedPath === '/products/meni-clinic'
                            ? 'bg-sky-50 text-[#0284c7]'
                            : 'text-slate-700 hover:bg-slate-50 hover:text-[#00AEEF]'
                        }`}
                      >
                        <span>Meni Clinic</span>
                        <span className="text-[10px] font-semibold text-slate-600">
                          {language === 'ar' ? 'للعيادات CRM' : 'Clinic CRM'}
                        </span>
                      </Link>
                      <a
                        href="https://lab.medestra.me"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-2 rounded-lg text-xs font-bold transition-colors flex items-center justify-between text-slate-700 hover:bg-slate-50 hover:text-[#00AEEF]"
                      >
                        <span>MedestraLab</span>
                        <span className="text-[10px] font-semibold text-slate-600">
                          {language === 'ar' ? 'تحليل المواقع' : 'Web Audit'}
                        </span>
                      </a>
                    </div>
                  </div>
                </div>

                <Link
                  to={localizedPath('/blog')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                    isHeroTransparent
                      ? 'text-white/80 hover:text-white uppercase tracking-[0.08em] drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]'
                      : normalizedPath.startsWith('/blog')
                        ? 'bg-white text-[#0284c7] shadow-2xs border border-slate-200/80'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  {language === 'ar' ? 'المدونة' : 'Blog'}
                </Link>
              </div>

              {/* Desktop Action Controls */}
              <div className="hidden xl:flex items-center gap-2">
                {/* Language Switcher - Full Native Names */}
                <div
                  className={`flex items-center p-0.5 rounded-xl border transition-all ${
                    isHeroTransparent
                      ? 'bg-white/[0.08] backdrop-blur-md border-white/20'
                      : 'bg-slate-100/80 border-slate-200/70'
                  }`}
                >
                  <button
                    onClick={toggleLanguage}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-lg transition-all text-xs font-bold cursor-pointer ${
                      isHeroTransparent
                        ? 'bg-white/15 hover:bg-white/25 text-white'
                        : 'bg-white text-slate-800 hover:text-[#00AEEF] shadow-2xs border border-slate-200/60'
                    }`}
                  >
                    <Languages size={13} className={isHeroTransparent ? 'text-white' : 'text-[#00AEEF]'} />
                    <span>{language === 'ar' ? 'English' : 'عربي'}</span>
                  </button>
                  <button
                    onClick={() => setLanguage('es')}
                    className={`px-2 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                      isHeroTransparent
                        ? language === 'es'
                          ? 'bg-white text-slate-900'
                          : 'text-white/80 hover:text-white'
                        : language === 'es'
                          ? 'bg-[#0369a1] text-white'
                          : 'text-slate-700 hover:text-slate-950'
                    }`}
                  >
                    Español
                  </button>
                  <button
                    onClick={() => setLanguage('it')}
                    className={`px-2 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                      isHeroTransparent
                        ? language === 'it'
                          ? 'bg-white text-slate-900'
                          : 'text-white/80 hover:text-white'
                        : language === 'it'
                          ? 'bg-[#0369a1] text-white'
                          : 'text-slate-700 hover:text-slate-950'
                    }`}
                  >
                    Italiano
                  </button>
                </div>

                {/* Audio Mute Button */}
                <button
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                  className={`flex items-center justify-center w-8 h-8 rounded-xl border transition-all cursor-pointer ${
                    isHeroTransparent
                      ? 'bg-white/[0.08] border-white/20 text-white hover:bg-white/20 backdrop-blur-md'
                      : !isMuted
                        ? 'bg-sky-50 border-[#00AEEF]/40 text-[#00AEEF]'
                        : 'bg-white border-slate-200 text-slate-500 hover:text-slate-800'
                  }`}
                  title={isMuted ? 'Unmute audio' : 'Mute audio'}
                >
                  {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                </button>

                {/* Show Header CTA only on Inner Pages or Once Scrolled Past Hero */}
                {!isHeroTransparent && (
                  normalizedPath === '/products' || normalizedPath === '/products/mepos' ? (
                    <div className="relative group">
                      <button className="flex items-center gap-1.5 bg-[#00AEEF] hover:bg-[#0284c7] text-white px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap">
                        {language === 'ar' ? 'تحميل البورتفوليو' : 'Download Portfolio'}
                        <ChevronDown size={13} />
                      </button>
                      <div className="absolute right-0 top-full mt-1.5 w-44 bg-white rounded-xl shadow-lg border border-slate-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all flex flex-col overflow-hidden z-50 p-1">
                        <a
                          href="/MePOS - Egypt.pdf"
                          download="MePOS - Egypt.pdf"
                          className="px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-[#00AEEF] font-bold text-xs text-center transition-colors"
                        >
                          {language === 'ar' ? 'نسخة مصر' : 'Egypt Version'}
                        </a>
                        <a
                          href="/MePOS - KSA.pdf"
                          download="MePOS - KSA.pdf"
                          className="px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-700 hover:text-[#00AEEF] font-bold text-xs text-center transition-colors"
                        >
                          {language === 'ar' ? 'نسخة السعودية' : 'KSA Version'}
                        </a>
                      </div>
                    </div>
                  ) : (
                    <a
                      href={localizedPath('/contact')}
                      onClick={(e) => handleNavigation(e, 'contact', '/contact')}
                      className="flex items-center gap-1.5 bg-[#00AEEF] hover:bg-[#0284c7] text-white px-4 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap shadow-xs"
                    >
                      <span>{t.nav.book}</span>
                    </a>
                  )
                )}
              </div>

              {/* Mobile & Tablet Controls */}
              <div className="xl:hidden flex items-center gap-1.5">
                <button
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                  className={`flex items-center justify-center w-8 h-8 rounded-xl border transition-all ${
                    isHeroTransparent
                      ? 'bg-white/[0.1] border-white/25 text-white backdrop-blur-md'
                      : !isMuted
                        ? 'bg-sky-50 border-[#00AEEF]/40 text-[#00AEEF]'
                        : 'bg-white border-slate-200 text-slate-600'
                  }`}
                  title={isMuted ? 'Unmute audio' : 'Mute audio'}
                >
                  {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                </button>

                {/* Quick Language Toggle - Full Native Name */}
                <button
                  onClick={toggleLanguage}
                  className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl border font-bold text-xs active:scale-95 transition-all ${
                    isHeroTransparent
                      ? 'bg-white/[0.12] border-white/25 text-white backdrop-blur-md'
                      : 'bg-slate-100/90 border-slate-200/80 text-slate-800'
                  }`}
                >
                  <Languages size={13} className={isHeroTransparent ? 'text-white' : 'text-[#00AEEF]'} />
                  <span>{language === 'ar' ? 'English' : 'عربي'}</span>
                </button>

                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className={`flex items-center justify-center w-9 h-9 rounded-xl border transition-all ${
                    isOpen
                      ? 'bg-slate-900 border-slate-900 text-white'
                      : isHeroTransparent
                        ? 'bg-white/[0.12] border-white/25 text-white backdrop-blur-md'
                        : 'bg-white border-slate-200 text-slate-800'
                  }`}
                  aria-label={isOpen ? "Close menu" : "Open menu"}
                >
                  {isOpen ? <X size={18} /> : <Menu size={18} />}
                </button>
              </div>
            </div>
          </nav>

          {/* Calm Light Informational Mobile Menu Drawer */}
          {isOpen && (
            <div className="xl:hidden bg-white border-b border-slate-200 overflow-hidden">
                <div className="max-w-6xl mx-auto px-4 py-4 space-y-3 max-h-[78vh] overflow-y-auto">
                  {/* Language Switcher Grid (Full Native Names) */}
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500 mb-2">
                      <Languages size={13} className="text-[#00AEEF]" />
                      <span>{language === 'ar' ? 'اللغة' : 'Language'}</span>
                    </div>
                    <div className="grid grid-cols-4 gap-1.5">
                      {languageOptions.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => setLanguage(lang.code)}
                          className={`py-2 px-2 rounded-lg text-xs font-bold transition-all ${
                            language === lang.code
                              ? 'bg-[#00AEEF] text-white shadow-2xs'
                              : 'bg-white text-slate-700 border border-slate-200/80 hover:border-[#00AEEF]'
                          }`}
                        >
                          {lang.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Primary Section Links */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                    {navItems.map((item) => {
                      const isActive = isLanding ? activeSection === item.id : normalizedPath === item.href;
                      return (
                        <a
                          key={item.id}
                          href={item.href}
                          onClick={(e) => handleNavigation(e, item.id, item.href)}
                          className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                            isActive
                              ? 'bg-sky-50 text-[#0284c7] border border-sky-200'
                              : 'bg-slate-50/70 text-slate-700 hover:bg-slate-100 border border-slate-200/50'
                          }`}
                        >
                          <span>{item.label}</span>
                          <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-[#00AEEF]' : 'bg-slate-300'}`} />
                        </a>
                      );
                    })}
                  </div>

                  {/* Academy, Books, Products, Blog Compact Informational Links */}
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <Link
                      to={localizedPath('/courses')}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 hover:bg-sky-50/60 border border-slate-200/80 transition-all"
                    >
                      <div className="w-8 h-8 rounded-lg bg-sky-100/80 text-[#0284c7] flex items-center justify-center shrink-0">
                        <GraduationCap size={16} />
                      </div>
                      <span className="text-xs font-bold text-slate-800">{t.nav.courses}</span>
                    </Link>

                    <Link
                      to={localizedPath('/books')}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 hover:bg-sky-50/60 border border-slate-200/80 transition-all"
                    >
                      <div className="w-8 h-8 rounded-lg bg-amber-100/80 text-amber-700 flex items-center justify-center shrink-0">
                        <BookOpen size={16} />
                      </div>
                      <span className="text-xs font-bold text-slate-800">{t.nav.specialtyBooks}</span>
                    </Link>

                    <Link
                      to={localizedPath('/products')}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 hover:bg-sky-50/60 border border-slate-200/80 transition-all"
                    >
                      <div className="w-8 h-8 rounded-lg bg-emerald-100/80 text-emerald-700 flex items-center justify-center shrink-0">
                        <Layers size={16} />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-slate-800">MePOS</span>
                        <span className="text-[10px] text-slate-500">{language === 'ar' ? 'نظام الصيدليات' : 'Pharmacy POS'}</span>
                      </div>
                    </Link>

                    <Link
                      to={localizedPath('/meni-clinic')}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 hover:bg-sky-50/60 border border-slate-200/80 transition-all"
                    >
                      <div className="w-8 h-8 rounded-lg bg-sky-100/80 text-[#0284c7] flex items-center justify-center shrink-0">
                        <Layers size={16} />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-slate-800">Meni Clinic</span>
                        <span className="text-[10px] text-slate-500">{language === 'ar' ? 'نظام العيادات CRM' : 'Clinic CRM'}</span>
                      </div>
                    </Link>

                    <a
                      href="https://lab.medestra.me"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 hover:bg-sky-50/60 border border-slate-200/80 transition-all"
                    >
                      <div className="w-8 h-8 rounded-lg bg-cyan-100/80 text-[#0369a1] flex items-center justify-center shrink-0">
                        <Layers size={16} />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-slate-800">MedestraLab</span>
                        <span className="text-[10px] text-slate-500">{language === 'ar' ? 'تحليل المواقع' : 'Web Audit'}</span>
                      </div>
                    </a>

                    <Link
                      to={localizedPath('/blog')}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 hover:bg-sky-50/60 border border-slate-200/80 transition-all"
                    >
                      <div className="w-8 h-8 rounded-lg bg-slate-200/80 text-slate-700 flex items-center justify-center shrink-0">
                        <FileText size={16} />
                      </div>
                      <span className="text-xs font-bold text-slate-800">
                        {language === 'ar' ? 'المدونة' : 'Blog'}
                      </span>
                    </Link>
                  </div>

                  {/* CTA Button */}
                  <a
                    href={localizedPath('/contact')}
                    onClick={(e) => handleNavigation(e, 'contact', '/contact')}
                    className="w-full flex items-center justify-center gap-2 bg-[#00AEEF] hover:bg-[#0284c7] text-white px-5 py-3 rounded-xl font-bold text-xs shadow-xs transition-all"
                  >
                    <span>{t.nav.book}</span>
                  </a>
                </div>
              </div>
          )}
        </div>
      </header>

      {/* Floating Bottom Bar for Phone View: Blended Translucent Glass over Hero, Crisp White on Scroll */}
      {(() => {
        const isGlassBar = hasFullBleedHero && isBottomOverHero && !isOpen;
        return (
          <div className="md:hidden fixed bottom-3 left-3 right-3 z-50 pointer-events-none">
            <div
              className={`pointer-events-auto max-w-sm mx-auto rounded-2xl px-1.5 py-1.5 flex items-center justify-around transition-all duration-300 backdrop-blur-xl ${
                isGlassBar
                  ? 'bg-black/30 border border-white/20 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.45)]'
                  : 'bg-white/95 border border-slate-200/90 shadow-[0_10px_30px_-5px_rgba(15,23,42,0.1)]'
              }`}
            >
              <a
                href={localizedPath('/')}
                onClick={(e) => handleNavigation(e, 'hero', '/')}
                className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-all ${
                  isGlassBar
                    ? isLanding && activeSection === 'hero'
                      ? 'text-white bg-white/20'
                      : 'text-white/75 hover:text-white'
                    : isLanding && activeSection === 'hero'
                      ? 'text-[#00AEEF] bg-sky-50'
                      : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <Home size={16} />
                <span className="text-[10px] font-bold">{t.nav.home}</span>
              </a>

              <a
                href={localizedPath('/services')}
                onClick={(e) => handleNavigation(e, 'services', '/services')}
                className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-all ${
                  isGlassBar
                    ? (isLanding && activeSection === 'services') || normalizedPath.startsWith('/service/')
                      ? 'text-white bg-white/20'
                      : 'text-white/75 hover:text-white'
                    : (isLanding && activeSection === 'services') || normalizedPath.startsWith('/service/')
                      ? 'text-[#00AEEF] bg-sky-50'
                      : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <LayoutGrid size={16} />
                <span className="text-[10px] font-bold">{t.nav.services}</span>
              </a>

              <Link
                to={localizedPath('/courses')}
                className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-all ${
                  isGlassBar
                    ? normalizedPath === '/courses' || normalizedPath === '/academy'
                      ? 'text-white bg-white/20'
                      : 'text-white/75 hover:text-white'
                    : normalizedPath === '/courses' || normalizedPath === '/academy'
                      ? 'text-[#00AEEF] bg-sky-50'
                      : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <GraduationCap size={16} />
                <span className="text-[10px] font-bold">{t.nav.courses}</span>
              </Link>

              <Link
                to={localizedPath('/blog')}
                className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-all ${
                  isGlassBar
                    ? normalizedPath.startsWith('/blog')
                      ? 'text-white bg-white/20'
                      : 'text-white/75 hover:text-white'
                    : normalizedPath.startsWith('/blog')
                      ? 'text-[#00AEEF] bg-sky-50'
                      : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <FileText size={16} />
                <span className="text-[10px] font-bold">{language === 'ar' ? 'المدونة' : 'Blog'}</span>
              </Link>

              <a
                href={localizedPath('/contact')}
                onClick={(e) => handleNavigation(e, 'contact', '/contact')}
                className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-all ${
                  isGlassBar
                    ? 'bg-white/20 hover:bg-white/30 text-white border border-white/25'
                    : 'bg-[#00AEEF] text-white shadow-2xs'
                }`}
              >
                <PhoneCall size={15} />
                <span className="text-[10px] font-bold">{t.nav.contact}</span>
              </a>
            </div>
          </div>
        );
      })()}
    </>
  );
};

export default Navbar;
