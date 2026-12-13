import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { HERO_SERVICES } from '../constants/heroSlides';
import { useLanguage } from '../LanguageContext';

interface ServiceHeroMeta {
  image: string;
  cardObjectPosition?: string;
  eyebrow_en: string;
  eyebrow_ar: string;
  eyebrow_es: string;
  eyebrow_it: string;
  shortTitle_en: string;
  shortTitle_ar: string;
}

interface HeroSlideItem {
  id: string;
  to: string;
  isProduct?: boolean;
  title_en: string;
  title_ar: string;
  title_es?: string;
  title_it?: string;
  shortDesc_en: string;
  shortDesc_ar: string;
  shortDesc_es?: string;
  shortDesc_it?: string;
}

const SERVICE_HERO_MEDIA: Record<string, ServiceHeroMeta> = {
  'bobo-si': {
    image: '/photos/service-bobo.webp',
    eyebrow_en: 'AI & SUPER INTELLIGENCE',
    eyebrow_ar: 'الذكاء الفائق · عضو فريقك الذكي',
    eyebrow_es: 'IA Y SUPERINTELIGENCIA',
    eyebrow_it: 'IA E SUPERINTELLIGENZA',
    shortTitle_en: 'BoBo Super Intelligence',
    shortTitle_ar: 'BoBo الذكاء الفائق',
  },
  'medical-content': {
    image: '/photos/service-medical-content.webp',
    eyebrow_en: 'MEDICAL DIGITAL MARKETING',
    eyebrow_ar: 'التسويق والمحتوى الطبي',
    eyebrow_es: 'MARKETING DE CONTENIDO MÉDICO',
    eyebrow_it: 'CONTENT MARKETING MEDICO',
    shortTitle_en: 'Medical Content Marketing',
    shortTitle_ar: 'تسويق المحتوى الطبي',
  },
  'customer-service': {
    image: '/photos/service-customer-service.webp',
    eyebrow_en: 'CRM & PATIENT JOURNEY',
    eyebrow_ar: 'إدارة رحلة وخدمة المرضى',
    eyebrow_es: 'CRM Y EXPERIENCIA DEL PACIENTE',
    eyebrow_it: 'CRM E PERCORSO PAZIENTE',
    shortTitle_en: 'Customer Service Management',
    shortTitle_ar: 'إدارة خدمة العملاء',
  },
  ecommerce: {
    image: '/photos/service-ecommerce.webp',
    eyebrow_en: 'HEALTHCARE E-COMMERCE',
    eyebrow_ar: 'التجارة الإلكترونية الطبية',
    eyebrow_es: 'E-COMMERCE DE SALUD',
    eyebrow_it: 'E-COMMERCE SANITARIO',
    shortTitle_en: 'Medical E-Commerce',
    shortTitle_ar: 'المتاجر الطبية الإلكترونية',
  },
  'social-media': {
    image: '/photos/service-social-media.webp',
    eyebrow_en: 'BRAND & PERFORMANCE MEDIA',
    eyebrow_ar: 'السوشيال ميديا والإعلانات',
    eyebrow_es: 'REDES SOCIALES Y MEDIOS',
    eyebrow_it: 'SOCIAL MEDIA E PERFORMANCE',
    shortTitle_en: 'Social Media Marketing',
    shortTitle_ar: 'إدارة التواصل الاجتماعي',
  },
  'team-training': {
    image: '/photos/service-team-training.webp',
    eyebrow_en: 'IN-HOUSE MASTERY PROGRAMS',
    eyebrow_ar: 'برامج تدريب وتأهيل الفرق',
    eyebrow_es: 'FORMACIÓN DE EQUIPOS',
    eyebrow_it: 'FORMAZIONE TEAM MEDICI',
    shortTitle_en: 'Marketing Team Training',
    shortTitle_ar: 'تدريب فرق التسويق',
  },
  'web-mobile': {
    image: '/photos/service-web-mobile.webp',
    eyebrow_en: 'MEDICAL TECH & PLATFORMS',
    eyebrow_ar: 'تطوير المواقع والتطبيقات الطبية',
    eyebrow_es: 'DESARROLLO WEB Y APPS',
    eyebrow_it: 'SVILUPPO WEB E APP',
    shortTitle_en: 'Web & Mobile Development',
    shortTitle_ar: 'المواقع والتطبيقات الطبية',
  },
  'video-ai-production': {
    image: '/photos/videograph.webp',
    eyebrow_en: 'VIDEO, DESIGN & AI STUDIO',
    eyebrow_ar: 'المونتاج والتصميم وإنتاج فيديوهات الـ AI',
    eyebrow_es: 'VIDEO, DISEÑO Y PRODUCCIÓN IA',
    eyebrow_it: 'VIDEO, DESIGN E PRODUZIONE IA',
    shortTitle_en: 'Video, Design & AI Production',
    shortTitle_ar: 'مونتاج وتصميم وفيديوهات AI',
  },
  'healthcare-market-intelligence': {
    image: '/photos/Healthcare Market Intelligence.webp',
    eyebrow_en: 'MARKET & OPPORTUNITY INTELLIGENCE',
    eyebrow_ar: 'تحليل الأسواق والفرص في القطاع الطبي',
    eyebrow_es: 'INTELIGENCIA DE MERCADO EN SALUD',
    eyebrow_it: 'ANALISI DI MERCATO SANITARIO',
    shortTitle_en: 'Healthcare Market Intelligence',
    shortTitle_ar: 'تحليل الأسواق الطبية',
  },
  mepos: {
    image: '/photos/mepos-hero.webp',
    cardObjectPosition: '86% 25%',
    eyebrow_en: 'PHARMACY ERP & POS SYSTEM',
    eyebrow_ar: 'نظام ERP و POS متكامل للصيدليات',
    eyebrow_es: 'SISTEMA ERP Y POS PARA FARMACIAS',
    eyebrow_it: 'SISTEMA ERP E POS PER FARMACIE',
    shortTitle_en: 'MePOS System',
    shortTitle_ar: 'نظام ميبوس',
  },
  meniclinic: {
    image: '/photos/meniclinic%20background.webp',
    cardObjectPosition: '50% 35%',
    eyebrow_en: 'CLINIC & POLY CLINIC CRM',
    eyebrow_ar: 'نظام CRM وإدارة العيادات والمراكز الطبية',
    eyebrow_es: 'CRM PARA CLÍNICAS Y POLICLÍNICAS',
    eyebrow_it: 'CRM PER CLINICHE E POLIAMBULATORI',
    shortTitle_en: 'Meni Clinic CRM',
    shortTitle_ar: 'نظام ميني كلينك',
  },
};

const PRODUCT_HERO_ITEMS: HeroSlideItem[] = [
  {
    id: 'mepos',
    to: '/products/mepos',
    isProduct: true,
    title_en: 'MePOS System',
    title_ar: 'نظام ميبوس (MePOS)',
    title_es: 'Sistema MePOS',
    title_it: 'Sistema MePOS',
    shortDesc_en:
      'Complete pharmacy & chain ERP + fast POS system uniting barcode sales, batch & expiry inventory, HR, accounting, and CRM in one platform.',
    shortDesc_ar:
      'نظام ERP و POS متكامل لإدارة الصيدليات وسلاسل الصيدليات والمستودعات — يجمع البيع السريع، المخزون والصلاحيات، الحسابات، والموارد البشرية في منصة واحدة.',
    shortDesc_es:
      'Sistema ERP y POS completo para farmacias y cadenas que integra ventas rápidas, inventario por lote y caducidad, contabilidad, RR. HH. y CRM.',
    shortDesc_it:
      'Sistema ERP e POS completo per farmacie e catene che unisce vendite rapide, magazzino per lotti e scadenze, contabilità, HR e CRM.',
  },
  {
    id: 'meniclinic',
    to: '/meni-clinic',
    isProduct: true,
    title_en: 'Meni Clinic CRM',
    title_ar: 'نظام ميني كلينك (Meni Clinic)',
    title_es: 'Meni Clinic CRM',
    title_it: 'Meni Clinic CRM',
    shortDesc_en:
      'Specialized medical CRM built exclusively for Clinics & Poly Clinics — uniting smart bookings, patient EMR, live waiting lounge simulation, finances, and analytics.',
    shortDesc_ar:
      'نظام CRM وإدارة ذكية مخصص حصرياً للعيادات والمراكز الطبية (Poly Clinics) — يجمع الحجوزات، التاريخ المرضي، المحاكاة الحية لصالة الانتظار، الحسابات، والتقارير الإحصائية.',
    shortDesc_es:
      'CRM médico especializado exclusivamente para clínicas y policlínicas: reservas inteligentes, historial clínico, simulación en vivo de sala de espera y finanzas.',
    shortDesc_it:
      'CRM medico progettato esclusivamente per cliniche e poliambulatori: prenotazioni, cartella clinica EMR, simulazione sala d’attesa in tempo reale e finanza.',
  },
];

const AUTOPLAY_MS = 6000;
const RESUME_AFTER_INTERACTION_MS = 5000;
const CINEMATIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ExpandingPortal {
  id: number;
  image: string;
  objectPosition?: string;
  topInset: number;
  rightInset: number;
  bottomInset: number;
  leftInset: number;
}

const Hero: React.FC = () => {
  const { dir, language, localizedPath } = useLanguage();
  const isRtl = dir === 'rtl';
  const services = useMemo<HeroSlideItem[]>(() => {
    const allServiceItems: HeroSlideItem[] = HERO_SERVICES.map((s) => ({
      id: s.id,
      to: `/service/${s.slug}`,
      isProduct: false,
      title_en: s.title_en,
      title_ar: s.title_ar,
      title_es: s.title_es,
      title_it: s.title_it,
      shortDesc_en: s.shortDesc_en,
      shortDesc_ar: s.shortDesc_ar,
      shortDesc_es: s.shortDesc_es,
      shortDesc_it: s.shortDesc_it,
    }));
    const [firstService, ...restServices] = allServiceItems;
    return firstService
      ? [firstService, ...PRODUCT_HERO_ITEMS, ...restServices]
      : [...PRODUCT_HERO_ITEMS, ...allServiceItems];
  }, []);
  const total = services.length;

  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [prevIdx, setPrevIdx] = useState<number>(0);
  const [slideTick, setSlideTick] = useState<number>(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isHoveringControls, setIsHoveringControls] = useState<boolean>(false);
  const [isAutoPausedByUser, setIsAutoPausedByUser] = useState<boolean>(false);
  const [portal, setPortal] = useState<ExpandingPortal | null>(null);

  const heroRef = useRef<HTMLElement>(null);
  const heroRectRef = useRef<DOMRect | null>(null);
  const cardRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const portalClearTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dragStartX = useRef<number | null>(null);
  const activeIdxRef = useRef<number>(0);

  activeIdxRef.current = activeIdx;

  // Invalidate cached hero bounding rect on resize (computed lazily on pointer move so initial mount triggers zero layout reflows)
  useEffect(() => {
    const clearRect = () => {
      heroRectRef.current = null;
    };
    window.addEventListener('resize', clearRect, { passive: true });
    return () => window.removeEventListener('resize', clearRect);
  }, []);

  // GPU-friendly subtle mouse parallax (zero React re-renders, 60/120Hz native spring)
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const bgX = useSpring(rawMouseX, { stiffness: 75, damping: 24, mass: 0.8 });
  const bgY = useSpring(rawMouseY, { stiffness: 75, damping: 24, mass: 0.8 });

  const rawCardsX = useMotionValue(0);
  const rawCardsY = useMotionValue(0);
  const cardsX = useSpring(rawCardsX, { stiffness: 85, damping: 24, mass: 0.8 });
  const cardsY = useSpring(rawCardsY, { stiffness: 85, damping: 24, mass: 0.8 });

  const rawTextX = useMotionValue(0);
  const textX = useSpring(rawTextX, { stiffness: 85, damping: 26, mass: 0.8 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = heroRectRef.current || heroRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    heroRectRef.current = rect;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawMouseX.set(nx * -16);
    rawMouseY.set(ny * -12);
    rawCardsX.set(nx * 6);
    rawCardsY.set(ny * 4);
    rawTextX.set(nx * 4);
  };

  const handleMouseLeaveHero = () => {
    heroRectRef.current = null;
    rawMouseX.set(0);
    rawMouseY.set(0);
    rawCardsX.set(0);
    rawCardsY.set(0);
    rawTextX.set(0);
  };

  const getMedia = useCallback((serviceId: string): ServiceHeroMeta => {
    return SERVICE_HERO_MEDIA[serviceId] || SERVICE_HERO_MEDIA['web-mobile'];
  }, []);

  const getLocalized = useCallback(
    (obj: any, key: string): string => obj[`${key}_${language}`] || obj[`${key}_en`] || '',
    [language]
  );

  // Preload upcoming slides asynchronously after initial paint so LCP & Mobile bandwidth stay uncontested
  useEffect(() => {
    const delay = slideTick === 0 ? 3200 : 120;
    const timer = setTimeout(() => {
      const preloadIndices = [(activeIdx + 1) % total, (activeIdx + 2) % total];
      preloadIndices.forEach((idx) => {
        const s = services[idx];
        if (!s) return;
        const img = new Image();
        img.decoding = 'async';
        img.src = getMedia(s.id).image;
      });
    }, delay);
    return () => clearTimeout(timer);
  }, [activeIdx, slideTick, services, total, getMedia]);

  const scheduleAutoplayResume = useCallback(() => {
    setIsAutoPausedByUser(true);
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      setIsAutoPausedByUser(false);
    }, RESUME_AFTER_INTERACTION_MS);
  }, []);

  // Core synchronized transition: captures clicked/next card rect -> expands portal -> updates hero
  const transitionToIndex = useCallback(
    (targetIdx: number, dirSign: 1 | -1 = 1, triggeredByUser = false) => {
      const normalizedTarget = ((targetIdx % total) + total) % total;
      const current = activeIdxRef.current;
      if (normalizedTarget === current) return;

      if (triggeredByUser) {
        scheduleAutoplayResume();
      }

      const targetService = services[normalizedTarget];
      const targetMedia = getMedia(targetService.id);
      const targetImage = targetMedia.image;
      const cardEl = cardRefs.current[targetService.id];
      const heroEl = heroRef.current;

      if (cardEl && heroEl) {
        const cRect = cardEl.getBoundingClientRect();
        const hRect = heroEl.getBoundingClientRect();
        const isCardOnScreen =
          cRect.width > 40 &&
          cRect.right > hRect.left &&
          cRect.left < hRect.right;

        if (isCardOnScreen) {
          const portalId = Date.now() + Math.random();
          setPortal({
            id: portalId,
            image: targetImage,
            objectPosition: targetMedia.cardObjectPosition,
            topInset: Math.max(0, Math.round(cRect.top - hRect.top)),
            rightInset: Math.max(0, Math.round(hRect.right - cRect.right)),
            bottomInset: Math.max(0, Math.round(hRect.bottom - cRect.bottom)),
            leftInset: Math.max(0, Math.round(cRect.left - hRect.left)),
          });
          if (portalClearTimerRef.current) clearTimeout(portalClearTimerRef.current);
          portalClearTimerRef.current = setTimeout(() => {
            setPortal((prev) => (prev && prev.id === portalId ? null : prev));
          }, 1050);
        }
      }

      setPrevIdx(current);
      setDirection(dirSign);
      setActiveIdx(normalizedTarget);
      setSlideTick((t) => t + 1);
    },
    [total, services, getMedia, scheduleAutoplayResume]
  );

  const handleNext = useCallback(
    (byUser = true) => {
      transitionToIndex(activeIdxRef.current + 1, 1, byUser);
    },
    [transitionToIndex]
  );

  const handlePrev = useCallback(
    (byUser = true) => {
      transitionToIndex(activeIdxRef.current - 1, -1, byUser);
    },
    [transitionToIndex]
  );

  // Autoplay every 6 seconds (pauses on hover or user interaction; resumes after 5s)
  const isPaused = isHoveringControls || isAutoPausedByUser;
  useEffect(() => {
    if (isPaused || total <= 1) return;
    const timer = setInterval(() => {
      handleNext(false);
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [isPaused, total, handleNext, slideTick]);

  // Keyboard ArrowLeft / ArrowRight navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') {
        isRtl ? handlePrev(true) : handleNext(true);
      } else if (e.key === 'ArrowLeft') {
        isRtl ? handleNext(true) : handlePrev(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, isRtl]);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
      if (portalClearTimerRef.current) clearTimeout(portalClearTimerRef.current);
    };
  }, []);

  // Touch swipe & mouse drag handlers for the carousel
  const handleCarouselPointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  };

  const handleCarouselPointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(delta) < 42) return;
    if (delta < 0) {
      isRtl ? handlePrev(true) : handleNext(true);
    } else {
      isRtl ? handleNext(true) : handlePrev(true);
    }
  };

  const activeService = services[activeIdx];
  const prevService = services[prevIdx];
  const activeMedia = getMedia(activeService.id);
  const prevMedia = getMedia(prevService.id);

  // Ordered upcoming queue starting from activeIdx + 1 (wrapping circularly)
  const queueServices = useMemo(() => {
    const list: Array<{ service: typeof services[number]; originalIdx: number }> = [];
    for (let step = 1; step < total; step++) {
      const idx = (activeIdx + step) % total;
      list.push({ service: services[idx], originalIdx: idx });
    }
    return list;
  }, [activeIdx, services, total]);

  const activeEyebrow =
    (language === 'ar'
      ? activeMedia.eyebrow_ar
      : language === 'es'
        ? activeMedia.eyebrow_es
        : language === 'it'
          ? activeMedia.eyebrow_it
          : activeMedia.eyebrow_en) || activeMedia.eyebrow_en;

  const activeTitle = getLocalized(activeService, 'title');
  const activeDesc = getLocalized(activeService, 'shortDesc');

  const exploreLabel = activeService.isProduct
    ? language === 'ar'
      ? 'استكشف المنتج'
      : language === 'es'
        ? 'EXPLORAR PRODUCTO'
        : language === 'it'
          ? 'ESPLORA PRODOTTO'
          : 'EXPLORE PRODUCT'
    : language === 'ar'
      ? 'استكشف الخدمة'
      : language === 'es'
        ? 'EXPLORAR SERVICIO'
        : language === 'it'
          ? 'ESPLORA SERVIZIO'
          : 'EXPLORE SERVICE';

  const contactAriaLabel =
    language === 'ar'
      ? 'تواصل معنا'
      : language === 'es'
        ? 'Contáctanos'
        : language === 'it'
          ? 'Contattaci'
          : 'Contact Us';

  const formatNum = (n: number) => (n < 10 ? `0${n}` : `${n}`);

  return (
    <section
      id="hero"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeaveHero}
      className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[#0a0f18] select-none"
    >
      {/* Top Edge Hairline Live Autoplay Progress Bar */}
      <div className="fixed lg:absolute top-0 inset-x-0 h-[2.5px] bg-white/10 z-40 pointer-events-none">
        <motion.div
          key={`top-bar-${slideTick}-${isPaused ? 'paused' : 'play'}`}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: isPaused ? 0 : 1 }}
          transition={{
            duration: isPaused ? 0.2 : AUTOPLAY_MS / 1000,
            ease: 'linear',
          }}
          className={`h-full bg-[#00AEEF] ${isRtl ? 'origin-right' : 'origin-left'}`}
        />
      </div>

      {/* LAYER 1: Outgoing Hero Background (Rendered only during slide transitions) */}
      <motion.div
        style={{ x: bgX, y: bgY }}
        className="absolute -inset-4 z-0 pointer-events-none will-change-transform"
      >
        {slideTick > 0 && (
          <motion.img
            key={`prev-${prevService.id}-${slideTick}`}
            src={prevMedia.image}
            alt=""
            aria-hidden="true"
            initial={{ scale: 1.0, opacity: 1 }}
            animate={{ scale: 1.06, opacity: 0.9 }}
            transition={{ duration: 1.15, ease: CINEMATIC_EASE }}
            className="w-full h-full object-cover object-center"
          />
        )}

        {/* LAYER 2: Incoming Active Hero Background (Immediate paint on first load, cinematic crossfade on transitions) */}
        <AnimatePresence mode="sync" initial={false}>
          <motion.img
            key={`active-${activeService.id}`}
            src={activeMedia.image}
            alt={`${activeTitle} — Medestra Medical Digital Marketing & Healthcare AI`}
            loading="eager"
            decoding="sync"
            width={1672}
            height={941}
            fetchPriority="high"
            initial={
              slideTick === 0
                ? false
                : portal
                  ? { opacity: 0, scale: 1.03 }
                  : { opacity: 0, scale: 1.08, x: direction * 22 }
            }
            animate={{ opacity: 1, scale: 1.0, x: 0 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{
              duration: slideTick === 0 ? 0 : portal ? 0.75 : 1.05,
              delay: slideTick === 0 ? 0 : portal ? 0.25 : 0,
              ease: CINEMATIC_EASE,
            }}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        </AnimatePresence>
      </motion.div>

      {/* LAYER 3: Pure GPU clipPath Card-to-Fullscreen Portal (Zero Layout Reflow -> 60/120Hz) */}
      <AnimatePresence>
        {portal && (
          <motion.div
            key={portal.id}
            initial={{
              clipPath: `inset(${portal.topInset}px ${portal.rightInset}px ${portal.bottomInset}px ${portal.leftInset}px round 18px)`,
              opacity: 1,
            }}
            animate={{
              clipPath: 'inset(0px 0px 0px 0px round 0px)',
              opacity: 1,
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.85,
              ease: CINEMATIC_EASE,
              opacity: { duration: 0.32 },
            }}
            style={{
              willChange: 'clip-path, opacity',
              transform: 'translate3d(0, 0, 0)',
              backfaceVisibility: 'hidden',
            }}
            className="absolute inset-0 z-[5] overflow-hidden pointer-events-none"
          >
            <img
              src={portal.image}
              alt=""
              aria-hidden="true"
              decoding="async"
              className="gpu-media w-full h-full object-cover object-center"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* LAYER 4: Subtle Cinematic Gradient Scrims (Rich & Vibrant Imagery, Crisp Editorial Contrast) */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {/* Top subtle scrim for transparent integrated navbar */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,10,18,0.62) 0%, rgba(6,10,18,0.18) 20%, rgba(6,10,18,0) 40%)',
          }}
        />
        {/* Directional scrim behind typography on start side */}
        <div
          className="absolute inset-0"
          style={{
            background: isRtl
              ? 'linear-gradient(270deg, rgba(6,10,18,0.78) 0%, rgba(6,10,18,0.48) 38%, rgba(6,10,18,0.14) 68%, rgba(6,10,18,0.08) 100%)'
              : 'linear-gradient(90deg, rgba(6,10,18,0.78) 0%, rgba(6,10,18,0.48) 38%, rgba(6,10,18,0.14) 68%, rgba(6,10,18,0.08) 100%)',
          }}
        />
        {/* Subtle bottom edge vignette behind carousel & counter */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(0deg, rgba(6,10,18,0.72) 0%, rgba(6,10,18,0.22) 26%, rgba(6,10,18,0) 52%)',
          }}
        />
      </div>

      {/* Top Spacer to Clear Integrated Transparent Navbar */}
      <div className="h-24 sm:h-28 shrink-0" />

      {/* MAIN CINEMATIC STAGE: Start Editorial Copy + End Interactive Horizontal Service Carousel */}
      <div className="relative z-20 flex-1 flex flex-col justify-end lg:justify-center max-w-[1400px] mx-auto w-full px-5 sm:px-8 lg:px-12 pb-24 md:pb-10 pt-2">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-end">

          {/* LEFT (START): Staggered Editorial Service Content */}
          <motion.div
            style={{ x: textX }}
            className="lg:col-span-5 xl:col-span-5 text-start pb-2 lg:pb-10"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeService.id}
                initial={slideTick === 0 ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -18, transition: { duration: 0.28, ease: CINEMATIC_EASE } }}
              >
                {/* Short Crisp White Editorial Bar */}
                <motion.div
                  initial={slideTick === 0 ? false : { scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{ duration: slideTick === 0 ? 0 : 0.45, ease: CINEMATIC_EASE }}
                  className={`w-8 h-[2.5px] bg-white rounded-full mb-3.5 ${isRtl ? 'origin-right' : 'origin-left'}`}
                />

                {/* Eyebrow */}
                <motion.p
                  initial={slideTick === 0 ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: slideTick === 0 ? 0 : 0.5, delay: slideTick === 0 ? 0 : 0.05, ease: CINEMATIC_EASE }}
                  className="text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-white/85 drop-shadow-xs"
                >
                  {activeEyebrow}
                </motion.p>

                {/* Massive Bold Editorial Title */}
                <motion.h1
                  initial={slideTick === 0 ? false : { opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: slideTick === 0 ? 0 : 0.62, delay: slideTick === 0 ? 0 : 0.12, ease: CINEMATIC_EASE }}
                  className={`mt-2.5 text-3xl sm:text-5xl lg:text-[3.35rem] xl:text-[4rem] font-black text-white uppercase drop-shadow-[0_6px_28px_rgba(0,0,0,0.42)] ${
                    language === 'ar'
                      ? 'leading-[1.2] tracking-normal'
                      : 'leading-[0.98] tracking-[-0.03em]'
                  }`}
                >
                  {activeTitle}
                </motion.h1>

                {/* Short Service Description */}
                <motion.p
                  initial={slideTick === 0 ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: slideTick === 0 ? 0 : 0.6, delay: slideTick === 0 ? 0 : 0.22, ease: CINEMATIC_EASE }}
                  className="mt-4 text-xs sm:text-sm md:text-[15px] text-white/85 leading-relaxed max-w-md font-normal drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]"
                >
                  {activeDesc}
                </motion.p>

                {/* Minimal Glass CTA Row (Accent Contact Circle + Thin-Border Explore Service Pill) */}
                <motion.div
                  initial={slideTick === 0 ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: slideTick === 0 ? 0 : 0.55, delay: slideTick === 0 ? 0 : 0.32, ease: CINEMATIC_EASE }}
                  className="mt-6 sm:mt-7 flex items-center gap-3"
                >
                  <Link
                    to={localizedPath('/contact')}
                    aria-label={contactAriaLabel}
                    title={contactAriaLabel}
                    className="w-10 h-10 rounded-full bg-[#00AEEF] hover:bg-[#0284c7] text-white flex items-center justify-center shadow-[0_8px_24px_-4px_rgba(0,174,239,0.6)] hover:scale-105 active:scale-95 transition-all duration-300 shrink-0 cursor-pointer"
                  >
                    <PhoneCall size={15} />
                  </Link>

                  <Link
                    to={localizedPath(activeService.to)}
                    className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-white/[0.08] hover:bg-white text-white hover:text-slate-950 border border-white/45 hover:border-white backdrop-blur-md text-[11px] font-bold tracking-[0.16em] uppercase transition-all duration-300 active:scale-[0.98]"
                  >
                    <span>{exploreLabel}</span>
                  </Link>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* RIGHT (END): Interactive Horizontal Service Cards Carousel + Controls + Animated Counter */}
          <div
            className="lg:col-span-7 xl:col-span-7 flex flex-col justify-end min-w-0"
            onMouseEnter={() => setIsHoveringControls(true)}
            onMouseLeave={() => setIsHoveringControls(false)}
          >
            {/* Horizontal Swipeable / Draggable Cards Track */}
            <motion.div
              style={{ x: cardsX, y: cardsY }}
              onPointerDown={handleCarouselPointerDown}
              onPointerUp={handleCarouselPointerUp}
              className="gpu-track flex items-end gap-3.5 sm:gap-4 overflow-x-auto lg:overflow-visible no-scrollbar pb-3 pt-4 cursor-grab active:cursor-grabbing touch-pan-y"
            >
              {queueServices.map(({ service, originalIdx }, queuePos) => {
                const media = getMedia(service.id);
                const isNextLead = queuePos === 0;
                const cardTitle =
                  language === 'ar'
                    ? media.shortTitle_ar
                    : getLocalized(service, 'title');
                const cardEyebrow =
                  language === 'ar'
                    ? media.eyebrow_ar
                    : language === 'es'
                      ? media.eyebrow_es
                      : language === 'it'
                        ? media.eyebrow_it
                        : media.eyebrow_en;

                return (
                  <motion.button
                    key={service.id}
                    ref={(el) => {
                      cardRefs.current[service.id] = el;
                    }}
                    type="button"
                    layout="position"
                    transition={{
                      layout: { duration: 0.68, ease: CINEMATIC_EASE },
                    }}
                    onClick={() => transitionToIndex(originalIdx, 1, true)}
                    aria-label={`${formatNum(originalIdx + 1)} ${cardTitle}`}
                    className={`gpu-card group relative shrink-0 w-[142px] h-[196px] sm:w-[162px] sm:h-[224px] lg:w-[168px] lg:h-[234px] rounded-[18px] overflow-hidden text-start focus:outline-none cursor-pointer transition-[transform,opacity,border-color] duration-400 ease-out ${
                      isNextLead
                        ? 'scale-[1.04] -translate-y-2 border border-white/45 shadow-[0_22px_48px_-10px_rgba(0,0,0,0.72)] opacity-100 z-20'
                        : 'scale-100 translate-y-0 border border-white/20 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.55)] opacity-85 hover:opacity-100 hover:scale-[1.03] hover:-translate-y-1 hover:border-white/40 z-10'
                    }`}
                  >
                    {/* Full-bleed Service Image (Pure GPU Transform, No CPU Filter Repaint) */}
                    <img
                      src={SERVICE_HERO_MEDIA[service.id] ? `/photos/hero-thumbs/${service.id}.webp` : media.image}
                      alt={cardTitle}
                      width={168}
                      height={234}
                      loading={queuePos < 1 ? 'eager' : 'lazy'}
                      decoding="async"
                      fetchPriority="low"
                      draggable={false}
                      style={
                        media.cardObjectPosition
                          ? { objectPosition: media.cardObjectPosition }
                          : undefined
                      }
                      className="gpu-media absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    />

                    {/* Pure GPU Opacity Dim Scrim (Replaces CPU CSS brightness filter for 120Hz) */}
                    <div
                      className={`absolute inset-0 pointer-events-none bg-black transition-opacity duration-300 ${
                        isNextLead ? 'opacity-0' : 'opacity-15 group-hover:opacity-0'
                      }`}
                    />

                    {/* Subtle Gradient from Transparent to Black at Bottom */}
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.22) 52%, rgba(0,0,0,0.88) 100%)',
                      }}
                    />

                    {/* Subtle Top Accent Indicator on Leading Card */}
                    {isNextLead && (
                      <div className="absolute top-3 inset-x-3.5 h-[2px] rounded-full bg-[#00AEEF]/90 shadow-[0_0_10px_rgba(0,174,239,0.75)]" />
                    )}

                    {/* Service Number Badge Top-End */}
                    <span className="absolute top-3 end-3 font-mono text-[10px] font-bold tracking-widest text-white bg-black/55 backdrop-blur-sm px-1.5 py-0.5 rounded">
                      {formatNum(originalIdx + 1)}
                    </span>

                    {/* Card Text Sits Cleanly Over Image Bottom */}
                    <div className="absolute inset-x-0 bottom-0 p-3.5 transition-transform duration-300 group-hover:-translate-y-1">
                      <span className="block w-4 h-[1.5px] bg-white/75 mb-1.5" />
                      <p className="text-[9px] font-semibold tracking-wider uppercase text-white/85 truncate">
                        {cardEyebrow}
                      </p>
                      <span className="mt-0.5 block text-[12px] sm:text-[13px] font-black text-white leading-[1.18] uppercase line-clamp-2 drop-shadow-xs">
                        {cardTitle}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>

            {/* Bottom Controls Bar: Circular Arrows + Live Progress Track + Vertical Animated Counter */}
            <div className="mt-4 sm:mt-5 flex items-center gap-4 sm:gap-5">
              {/* Minimal Circular Navigation Buttons */}
              <div className="flex items-center gap-2.5 shrink-0" dir="ltr">
                <button
                  type="button"
                  onClick={() => (isRtl ? handleNext(true) : handlePrev(true))}
                  aria-label="Previous service"
                  className="group w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/40 hover:border-white bg-white/[0.06] hover:bg-white/[0.18] backdrop-blur-md text-white flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <ArrowLeft size={16} className="transition-transform duration-300 group-hover:-translate-x-0.5" />
                </button>
                <button
                  type="button"
                  onClick={() => (isRtl ? handlePrev(true) : handleNext(true))}
                  aria-label="Next service"
                  className="group w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white/40 hover:border-white bg-white/[0.06] hover:bg-white/[0.18] backdrop-blur-md text-white flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                </button>
              </div>

              {/* Subtle Horizontal Slide Progress Track (Pure GPU scaleX -> 60/120Hz) */}
              <div className="flex-1 h-[2px] bg-white/25 rounded-full overflow-hidden">
                <motion.div
                  className="h-full w-full bg-[#00AEEF] rounded-full origin-left will-change-transform"
                  animate={{ scaleX: (activeIdx + 1) / total }}
                  transition={{ duration: 0.65, ease: CINEMATIC_EASE }}
                />
              </div>

              {/* Vertical Animated Mono Counter (01 / 07) */}
              <div className="flex items-baseline gap-1 shrink-0 font-mono" dir="ltr">
                <div className="relative h-9 sm:h-10 w-10 sm:w-12 overflow-hidden flex items-center justify-end">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={activeIdx}
                      initial={{ y: direction * 26, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: direction * -26, opacity: 0 }}
                      transition={{ duration: 0.42, ease: CINEMATIC_EASE }}
                      className="text-2xl sm:text-4xl font-black text-white tracking-tight tabular-nums leading-none"
                    >
                      {formatNum(activeIdx + 1)}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <span className="text-xs sm:text-sm font-semibold text-white/75 tabular-nums">
                  / {formatNum(total)}
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
