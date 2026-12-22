import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';

export interface ExpandingCardItem {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  icon?: React.ReactNode;
  iconColor?: string;
  url?: string;
}

interface ExpandingCardsCarouselProps {
  items: ExpandingCardItem[];
  autoplayMs?: number;
  dir?: 'ltr' | 'rtl';
  exploreLabel?: string;
  ariaLabel?: string;
}

const CINEMATIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const ExpandingCardsCarousel: React.FC<ExpandingCardsCarouselProps> = ({
  items,
  autoplayMs = 3500,
  dir = 'ltr',
  exploreLabel = 'Explore',
  ariaLabel = 'Interactive expanding cards showcase',
}) => {
  const navigate = useNavigate();
  const { localizedPath } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const total = items.length;

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isTabHidden, setIsTabHidden] = useState<boolean>(() =>
    typeof document !== 'undefined' ? document.hidden : false
  );
  const [isTouching, setIsTouching] = useState<boolean>(false);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  // Ref-driven GPU progress bar (0 React re-renders during autoplay -> locked 60fps)
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const elapsedRef = useRef<number>(0);
  const lastFrameRef = useRef<number | null>(null);
  const lockUntilRef = useRef<number>(0);
  const swipeStartXRef = useRef<number | null>(null);
  const swipeStartYRef = useRef<number | null>(null);

  const isPaused = isHovered || isTabHidden || isTouching || total <= 1;

  // Responsive viewport listener
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Pause autoplay when browser tab becomes inactive
  useEffect(() => {
    const onVisibility = () => {
      setIsTabHidden(document.hidden);
      if (!document.hidden) {
        lastFrameRef.current = null;
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  // Preload all sector images once for zero-flicker GPU transitions
  useEffect(() => {
    items.forEach((item) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = item.image;
    });
  }, [items]);

  const resetProgressBar = useCallback(() => {
    elapsedRef.current = 0;
    lastFrameRef.current = null;
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = 'translate3d(0, 0, 0) scaleX(0)';
    }
  }, []);

  const activateIndex = useCallback(
    (nextIdx: number) => {
      const now = performance.now();
      if (now < lockUntilRef.current) return;
      lockUntilRef.current = now + 200;
      const normalized = ((nextIdx % total) + total) % total;
      resetProgressBar();
      setActiveIndex(normalized);
    },
    [total, resetProgressBar]
  );

  const goNext = useCallback(() => {
    activateIndex(activeIndex + 1);
  }, [activateIndex, activeIndex]);

  const goPrev = useCallback(() => {
    activateIndex(activeIndex - 1);
  }, [activateIndex, activeIndex]);

  // 60 FPS GPU-composited RAF progress & autoplay timer (zero React state updates per frame)
  useEffect(() => {
    if (isPaused) {
      lastFrameRef.current = null;
      return;
    }

    let rafId: number;
    const tick = (now: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      }
      const delta = Math.min(now - lastFrameRef.current, 64);
      lastFrameRef.current = now;
      elapsedRef.current += delta;

      const ratio = Math.min(elapsedRef.current / autoplayMs, 1);
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `translate3d(0, 0, 0) scaleX(${ratio})`;
      }

      if (elapsedRef.current >= autoplayMs) {
        elapsedRef.current = 0;
        lastFrameRef.current = null;
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = 'translate3d(0, 0, 0) scaleX(0)';
        }
        setActiveIndex((prev) => (prev + 1) % total);
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPaused, autoplayMs, total, activeIndex]);

  // Build visible centered window:
  // Desktop/Tablet: 5 cards [-2, -1, 0 (CENTER ACTIVE), +1, +2]
  // Mobile: 3 cards [-1 (left peek), 0 (DOMINANT ACTIVE), +1 (right peek)]
  const visibleSlots = useMemo(() => {
    if (total === 0) return [];
    const offsets = isMobile ? [-1, 0, 1] : [-2, -1, 0, 1, 2];
    const seen = new Set<number>();
    const result: Array<{ item: ExpandingCardItem; index: number; offset: number }> = [];

    for (const offset of offsets) {
      const idx = ((activeIndex + offset) % total + total) % total;
      if (!seen.has(idx)) {
        seen.add(idx);
        result.push({ item: items[idx], index: idx, offset });
      }
    }
    return result;
  }, [activeIndex, items, total, isMobile]);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (dir === 'rtl') goPrev();
      else goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (dir === 'rtl') goNext();
      else goPrev();
    }
  };

  // Touch swipe handlers for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsTouching(true);
    swipeStartXRef.current = e.touches[0].clientX;
    swipeStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (swipeStartXRef.current !== null && swipeStartYRef.current !== null) {
      const dx = e.changedTouches[0].clientX - swipeStartXRef.current;
      const dy = e.changedTouches[0].clientY - swipeStartYRef.current;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) goNext();
        else goPrev();
      }
    }
    swipeStartXRef.current = null;
    swipeStartYRef.current = null;
    setIsTouching(false);
  };

  const handleCardClick = (item: ExpandingCardItem, index: number, isActive: boolean) => {
    if (!isActive) {
      activateIndex(index);
      return;
    }
    if (item.url) {
      if (item.url.startsWith('http')) {
        window.open(item.url, '_blank', 'noopener,noreferrer');
      } else {
        navigate(localizedPath(item.url));
      }
    }
  };

  if (total === 0) return null;

  const layoutTransition = prefersReducedMotion
    ? { duration: 0.2 }
    : { duration: 0.62, ease: CINEMATIC_EASE };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      dir="ltr"
      className="w-full select-none outline-none focus-visible:ring-2 focus-visible:ring-[#00AEEF]/40 rounded-[34px]"
    >
      <div className="flex items-center justify-center gap-2.5 sm:gap-3 lg:gap-4 w-full h-[375px] sm:h-[405px] md:h-[415px] lg:h-[465px]">
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleSlots.map(({ item, index, offset }) => {
            const isActive = offset === 0;
            const flexValue = isActive ? (isMobile ? 6.6 : 6.2) : 1;

            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  layout: layoutTransition,
                  opacity: { duration: 0.32, ease: CINEMATIC_EASE },
                  scale: { duration: 0.45, ease: CINEMATIC_EASE },
                }}
                onClick={() => handleCardClick(item, index, isActive)}
                role="button"
                tabIndex={0}
                aria-label={isActive ? `${item.title} — ${item.subtitle}` : `Expand ${item.title}`}
                aria-pressed={isActive}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCardClick(item, index, isActive);
                  }
                }}
                style={{
                  flexGrow: flexValue,
                  flexBasis: 0,
                  minWidth: isActive ? undefined : isMobile ? 42 : 54,
                  willChange: 'transform',
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  contain: 'layout paint style',
                }}
                className={`relative overflow-hidden cursor-pointer group ${
                  isActive
                    ? 'h-[365px] sm:h-[395px] md:h-[405px] lg:h-[455px] rounded-[28px] sm:rounded-[32px] shadow-[0_26px_56px_-18px_rgba(15,23,42,0.34),0_8px_20px_-6px_rgba(15,23,42,0.16)] z-20'
                    : 'h-[310px] sm:h-[335px] md:h-[345px] lg:h-[390px] rounded-[26px] sm:rounded-[30px] shadow-[0_14px_28px_-14px_rgba(15,23,42,0.22)] z-10'
                }`}
              >
                {/* Full-Bleed GPU-Accelerated Sharp Image with Subtle Zoom (1 -> 1.04) */}
                <motion.img
                  src={item.image}
                  alt={item.title}
                  loading="eager"
                  decoding="async"
                  draggable={false}
                  initial={false}
                  animate={{
                    scale: isActive && !prefersReducedMotion ? 1.04 : 1,
                  }}
                  transition={{
                    duration: isActive ? autoplayMs / 1000 : 0.5,
                    ease: isActive ? 'linear' : CINEMATIC_EASE,
                  }}
                  style={{
                    willChange: 'transform',
                    backfaceVisibility: 'hidden',
                  }}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />

                {/* Pure GPU Opacity Scrim (No CPU CSS Filter Repaints!) */}
                <div
                  className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
                    isActive
                      ? 'opacity-0'
                      : 'opacity-100 group-hover:opacity-60'
                  }`}
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(6,10,18,0.28) 0%, rgba(6,10,18,0.32) 60%, rgba(6,10,18,0.62) 100%)',
                  }}
                />

                {/* Bottom Readability Gradient for Active Expanded Card */}
                <div
                  className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(6,10,18,0.05) 0%, rgba(6,10,18,0.02) 45%, rgba(6,10,18,0.48) 74%, rgba(6,10,18,0.86) 100%)',
                  }}
                />

                {/* Subtle Inner Rim Highlight */}
                <div className="absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/20 pointer-events-none" />

                {/* ACTIVE EXPANDED CARD: Title + Subtitle + Explore Action */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      key={`content-${item.id}`}
                      dir={dir}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.36, delay: 0.1, ease: CINEMATIC_EASE }}
                      className="absolute inset-x-0 bottom-0 p-4 sm:p-6 lg:p-7 z-10 flex items-end justify-between gap-3"
                    >
                      <div className="min-w-0 text-start">
                        <h3 className="text-base sm:text-xl lg:text-2xl font-black text-white leading-tight truncate drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
                          {item.title}
                        </h3>
                        <p className="text-[11.5px] sm:text-xs lg:text-sm text-white/85 font-medium leading-snug line-clamp-1 mt-0.5 drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]">
                          {item.subtitle}
                        </p>
                      </div>

                      {item.url && (
                        <span className="inline-flex items-center gap-1 sm:gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 text-white text-[11px] sm:text-xs font-bold transition-colors shrink-0">
                          <span>{exploreLabel}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Locked 60 FPS GPU-Composited Thin Progress Bar (scaleX via ref, zero re-renders) */}
                {isActive && (
                  <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/20 z-20 overflow-hidden">
                    <div
                      ref={progressBarRef}
                      className="h-full w-full bg-white origin-left"
                      style={{
                        transform: 'scaleX(0)',
                        willChange: 'transform',
                      }}
                    />
                  </div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ExpandingCardsCarousel;
