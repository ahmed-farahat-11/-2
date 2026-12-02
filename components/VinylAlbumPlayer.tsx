import React, { useEffect, useId, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, SkipBack, SkipForward, Plus, Minus, Volume2, VolumeX } from 'lucide-react';
import { useAudio } from '../AudioContext';
import { useLanguage } from '../LanguageContext';

interface VinylAlbumPlayerProps {
  compact?: boolean;
}

const formatTime = (seconds: number): string => {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

const VinylAlbumPlayer: React.FC<VinylAlbumPlayerProps> = ({ compact = false }) => {
  const {
    tracks,
    currentTrackIndex,
    currentTrack,
    isPlaying,
    volume,
    currentTime,
    duration,
    togglePlay,
    nextTrack,
    prevTrack,
    selectTrack,
    setVolume,
    stepVolume,
    seek,
  } = useAudio();

  const langCtx = useLanguage() as any;
  const language = langCtx?.language || 'en';
  const isAr = language === 'ar';

  const [swapDirection, setSwapDirection] = useState<1 | -1>(1);
  const [isDraggingVolume, setIsDraggingVolume] = useState(false);

  const svgUid = useId().replace(/:/g, '');
  const tonearmMetalId = `tonearmMetal-${svgUid}`;
  const tonearmShadowId = `tonearmShadow-${svgUid}`;

  const volumeTrackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const discSwipeStartX = useRef<number | null>(null);
  const discSwipedRef = useRef(false);

  const handleNext = () => {
    setSwapDirection(1);
    nextTrack();
  };

  const handlePrev = () => {
    setSwapDirection(-1);
    prevTrack();
  };

  const handleSelectTrack = (idx: number) => {
    if (idx === currentTrackIndex) return;
    setSwapDirection(idx > currentTrackIndex ? 1 : -1);
    selectTrack(idx);
  };

  // Vertical volume slider pointer handler (smooth on both mouse & touch, keeps custom cursor moving freely)
  const updateVolumeFromClientY = (clientY: number) => {
    const track = volumeTrackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const ratio = 1 - (clientY - rect.top) / rect.height;
    setVolume(Math.max(0, Math.min(1, ratio)));
  };

  useEffect(() => {
    if (!isDraggingVolume) return;

    const handleWindowMove = (e: PointerEvent) => {
      updateVolumeFromClientY(e.clientY);
    };
    const handleWindowUp = () => {
      setIsDraggingVolume(false);
    };

    window.addEventListener('pointermove', handleWindowMove, { passive: true });
    window.addEventListener('pointerup', handleWindowUp);
    window.addEventListener('pointercancel', handleWindowUp);

    return () => {
      window.removeEventListener('pointermove', handleWindowMove);
      window.removeEventListener('pointerup', handleWindowUp);
      window.removeEventListener('pointercancel', handleWindowUp);
    };
  }, [isDraggingVolume]);

  const handleVolumePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Only prevent default on touch to avoid blocking compatibility mousemove events for CustomCursor
    if (e.pointerType !== 'mouse') {
      e.preventDefault();
    }
    setIsDraggingVolume(true);
    updateVolumeFromClientY(e.clientY);
  };

  // Horizontal swipe on vinyl platter to swap albums smoothly (touch & mouse)
  const handleDiscPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    discSwipeStartX.current = e.clientX;
    discSwipedRef.current = false;
  };

  const handleDiscPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (discSwipeStartX.current === null) return;
    const deltaX = e.clientX - discSwipeStartX.current;
    discSwipeStartX.current = null;
    if (Math.abs(deltaX) >= 34) {
      discSwipedRef.current = true;
      if (deltaX < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const handleDiscClick = () => {
    if (discSwipedRef.current) {
      discSwipedRef.current = false;
      return;
    }
    togglePlay();
  };

  const handleProgressSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const bar = progressBarRef.current;
    if (!bar || duration <= 0) return;
    const rect = bar.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    seek(ratio * duration);
  };

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const remainingTime = duration > 0 ? Math.max(0, duration - currentTime) : 0;
  const displayTimer =
    isPlaying && duration > 0 ? formatTime(remainingTime) : duration > 0 ? formatTime(duration) : '00:00';
  const volumePercent = Math.round(volume * 100);

  return (
    <div
      dir="ltr"
      aria-label={isAr ? 'مشغل ألبومات ميديسترا' : 'Medestra Vinyl Album Player'}
      className={`relative w-full bg-gradient-to-b from-[#FAFBFD] via-[#F3F5F8] to-[#EBEEF3] border border-white/90 ring-1 ring-slate-200/80 shadow-[0_16px_36px_-14px_rgba(15,23,42,0.12),0_4px_12px_-4px_rgba(15,23,42,0.05),inset_0_1px_0_rgba(255,255,255,0.95)] select-none ${
        compact ? 'rounded-[24px] p-3' : 'rounded-[26px] p-4'
      }`}
    >
      {/* Top Status Bar + Mini Album Cover Sleeves Switcher */}
      <div className={`flex items-center justify-between gap-1.5 ${compact ? 'mb-2.5' : 'mb-3'}`}>
        <div className="flex items-center gap-1.5 min-w-0">
          {isPlaying ? (
            <span className="inline-flex items-end gap-[2px] h-2.5 shrink-0" aria-hidden="true">
              <span className="w-[2px] h-full rounded-full bg-[#00AEEF] origin-bottom animate-eq-bar-1" />
              <span className="w-[2px] h-full rounded-full bg-[#00AEEF] origin-bottom animate-eq-bar-2" />
              <span className="w-[2px] h-full rounded-full bg-[#00AEEF] origin-bottom animate-eq-bar-3" />
            </span>
          ) : (
            <span className="w-1.5 h-1.5 rounded-full bg-slate-300 shrink-0" aria-hidden="true" />
          )}
          <span
            dir={isAr ? 'rtl' : 'ltr'}
            className={`font-bold tracking-[0.06em] uppercase text-slate-500 truncate ${
              compact ? 'text-[9px]' : 'text-[10px]'
            }`}
          >
            {isPlaying
              ? isAr
                ? 'قيد التشغيل'
                : 'Now Spinning'
              : isAr
                ? 'اسمع ميديسترا'
                : 'Medestra Vinyl'}
          </span>
        </div>

        {/* Mini Album Cover Thumbnails (Click to Swap Disc) */}
        <div className="flex items-center gap-1 shrink-0">
          {tracks.map((track, idx) => {
            const active = idx === currentTrackIndex;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => handleSelectTrack(idx)}
                title={track.title}
                aria-label={`Select ${track.title}`}
                aria-pressed={active}
                className={`relative overflow-hidden transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00AEEF] ${
                  compact ? 'w-6 h-6 rounded-[7px]' : 'w-7 h-7 rounded-[8px]'
                } ${
                  active
                    ? 'ring-2 ring-[#00AEEF] ring-offset-1 ring-offset-[#F5F7FA] scale-105 shadow-sm opacity-100'
                    : 'ring-1 ring-slate-300/80 opacity-60 hover:opacity-95 hover:scale-105'
                }`}
              >
                <img
                  src={track.cover}
                  alt={track.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Turntable Stage: Tonearm (Left) + Vinyl Disc (Center) + Vertical Volume Slider (Right) */}
      <div className="relative flex items-center justify-between gap-1 py-0.5">
        {/* Left: Articulated Minimalist Tonearm */}
        <button
          type="button"
          onClick={togglePlay}
          title={
            isPlaying ? (isAr ? 'إيقاف مؤقت' : 'Pause turntable') : isAr ? 'تشغيل الأسطوانة' : 'Drop needle & play'
          }
          aria-label={isPlaying ? 'Lift tonearm to pause' : 'Drop tonearm to play'}
          className={`relative shrink-0 flex items-center justify-center cursor-pointer focus:outline-none group ${
            compact ? 'w-[24px] h-[118px]' : 'w-[30px] h-[142px]'
          }`}
        >
          <span
            className={`absolute rounded-full bg-slate-300/80 shadow-inner ${
              compact ? 'top-4 left-[8px] w-2 h-1' : 'top-5 left-[10px] w-2.5 h-1.5'
            }`}
            aria-hidden="true"
          />

          <svg
            viewBox="0 0 46 156"
            className={`overflow-visible pointer-events-none ${
              compact ? 'w-[34px] h-[118px]' : 'w-[42px] h-[142px]'
            }`}
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={tonearmMetalId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="55%" stopColor="#E4E7EE" />
                <stop offset="100%" stopColor="#CBD2DE" />
              </linearGradient>
              <filter id={tonearmShadowId} x="-40%" y="-20%" width="180%" height="140%">
                <feDropShadow dx="1" dy="3" stdDeviation="2.2" floodColor="#0F172A" floodOpacity="0.16" />
              </filter>
            </defs>

            <g
              style={{
                transformOrigin: '18px 126px',
                transform: isPlaying ? 'rotate(20deg)' : 'rotate(-6deg)',
                transition: 'transform 650ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              filter={`url(#${tonearmShadowId})`}
            >
              <path
                d="M18 126 L18 46 Q18 32 25 22"
                fill="none"
                stroke={`url(#${tonearmMetalId})`}
                strokeWidth="4.2"
                strokeLinecap="round"
              />
              <g transform="translate(24, 15) rotate(26)">
                <rect
                  x="-4.2"
                  y="0"
                  width="8.4"
                  height="15"
                  rx="2.6"
                  fill="#F8FAFC"
                  stroke="#CBD5E1"
                  strokeWidth="0.9"
                />
                <rect x="-2.2" y="10.5" width="4.4" height="3.2" rx="1" fill="#334155" />
                <circle cx="0" cy="4.2" r="1.2" fill={isPlaying ? '#00AEEF' : '#94A3B8'} />
              </g>
            </g>

            <circle
              cx="18"
              cy="126"
              r="13.5"
              fill="#F8FAFC"
              stroke="#E2E8F0"
              strokeWidth="1.2"
              filter={`url(#${tonearmShadowId})`}
            />
            <circle cx="18" cy="126" r="8.2" fill="#EEF2F6" stroke="#CBD5E1" strokeWidth="0.9" />
            <circle cx="18" cy="126" r="3.2" fill="#94A3B8" />
          </svg>
        </button>

        {/* Center: White Recessed Platter + Glossy Black Vinyl Disc with Spinning Cover Label */}
        <div
          onPointerDown={handleDiscPointerDown}
          onPointerUp={handleDiscPointerUp}
          onClick={handleDiscClick}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              togglePlay();
            } else if (e.key === 'ArrowRight') {
              handleNext();
            } else if (e.key === 'ArrowLeft') {
              handlePrev();
            }
          }}
          aria-label={
            isPlaying
              ? `Pause ${currentTrack.title} (swipe to swap album)`
              : `Play ${currentTrack.title} (swipe to swap album)`
          }
          className={`relative shrink-0 rounded-full bg-gradient-to-br from-white via-[#F6F8FA] to-[#E6EAF0] shadow-[0_10px_24px_-8px_rgba(15,23,42,0.16),inset_0_2px_4px_rgba(255,255,255,0.95),inset_0_-2px_5px_rgba(15,23,42,0.06)] ring-1 ring-slate-200/80 cursor-pointer touch-pan-y focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00AEEF] ${
            compact ? 'w-[114px] h-[114px] p-[5px]' : 'w-[144px] h-[144px] p-[6px]'
          }`}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentTrack.id}
              initial={{ opacity: 0, x: swapDirection * 16, scale: 0.92 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: swapDirection * -16, scale: 0.92 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full h-full rounded-full overflow-hidden shadow-[0_6px_14px_rgba(0,0,0,0.26)]"
            >
              {/* Spinning Vinyl Disc Layer */}
              <div
                className="relative w-full h-full rounded-full animate-vinyl-spin"
                style={{
                  animationPlayState: isPlaying ? 'running' : 'paused',
                  background: `
                    repeating-radial-gradient(
                      circle at center,
                      #141519 0px,
                      #141519 2px,
                      #1F2229 2.6px,
                      #121317 3.6px
                    )
                  `,
                }}
              >
                <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/15 pointer-events-none" />

                {/* Center Circular Album Cover Label */}
                <div className="absolute inset-0 m-auto w-[52%] h-[52%] rounded-full overflow-hidden ring-[2.5px] ring-[#0D0E11] shadow-[0_0_0_3px_rgba(255,255,255,0.08)]">
                  <img
                    src={currentTrack.cover}
                    alt={currentTrack.title}
                    className="w-full h-full object-cover"
                    draggable={false}
                  />
                  {/* Center Metallic Spindle Hole */}
                  <div
                    className={`absolute inset-0 m-auto rounded-full bg-[#F1F5F9] ring-2 ring-black/65 shadow-inner ${
                      compact ? 'w-2.5 h-2.5' : 'w-3 h-3'
                    }`}
                  />
                  <div className="absolute inset-0 m-auto w-1 h-1 rounded-full bg-slate-400" />
                </div>
              </div>

              {/* Static Realistic Diagonal Vinyl Light Sheen */}
              <div
                className="absolute inset-0 rounded-full pointer-events-none"
                style={{
                  background:
                    'linear-gradient(132deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.03) 26%, rgba(0,0,0,0) 48%, rgba(255,255,255,0.09) 72%, rgba(255,255,255,0) 100%)',
                }}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right: Vertical Tactile Volume Slider (+ / Track / -) */}
        <div
          className={`flex flex-col items-center justify-between shrink-0 py-0.5 ${
            compact ? 'h-[118px] w-[24px]' : 'h-[142px] w-[28px]'
          }`}
        >
          <button
            type="button"
            onClick={() => stepVolume(0.1)}
            aria-label={isAr ? 'رفع الصوت' : 'Increase volume'}
            className={`rounded-full bg-white/90 hover:bg-white border border-slate-200/90 text-slate-600 hover:text-[#00AEEF] shadow-[0_2px_6px_rgba(15,23,42,0.06)] flex items-center justify-center active:scale-90 transition-all cursor-pointer ${
              compact ? 'w-5 h-5' : 'w-6 h-6'
            }`}
          >
            <Plus size={compact ? 10 : 11} strokeWidth={2.6} />
          </button>

          {/* Draggable Vertical Rail */}
          <div
            ref={volumeTrackRef}
            onPointerDown={handleVolumePointerDown}
            role="slider"
            tabIndex={0}
            aria-label={isAr ? 'مستوى الصوت' : 'Volume control'}
            aria-orientation="vertical"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={volumePercent}
            onKeyDown={(e) => {
              if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
                e.preventDefault();
                stepVolume(0.1);
              } else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
                e.preventDefault();
                stepVolume(-0.1);
              }
            }}
            className={`relative flex items-center justify-center touch-none cursor-ns-resize group ${
              compact ? 'w-6 h-[68px]' : 'w-7 h-[86px]'
            }`}
          >
            {/* Recessed Pill Track */}
            <div
              className={`relative h-full rounded-full bg-slate-200/90 shadow-[inset_0_1px_3px_rgba(15,23,42,0.14)] overflow-hidden ${
                compact ? 'w-[6px]' : 'w-[7px]'
              }`}
            >
              <div
                className="absolute inset-x-0 bottom-0 rounded-full transition-[height] duration-75"
                style={{
                  height: `${volumePercent}%`,
                  background: volumePercent === 0 ? '#94A3B8' : 'linear-gradient(180deg, #00AEEF 0%, #0284C7 100%)',
                }}
              />
            </div>

            {/* Tactile White Thumb Knob */}
            <div
              className={`absolute left-1/2 -translate-x-1/2 translate-y-1/2 rounded-full bg-white border border-slate-200/90 shadow-[0_3px_8px_rgba(15,23,42,0.18)] flex items-center justify-center transition-transform duration-100 ${
                compact ? 'w-[14px] h-[14px]' : 'w-[16px] h-[16px]'
              } ${isDraggingVolume ? 'scale-115 ring-2 ring-[#00AEEF]/35' : 'group-hover:scale-110'}`}
              style={{ bottom: `${volumePercent}%` }}
            >
              <span
                className={`rounded-full ${compact ? 'w-1 h-1' : 'w-1.5 h-1.5'} ${
                  volumePercent === 0 ? 'bg-slate-300' : 'bg-[#00AEEF]'
                }`}
              />
            </div>

            {/* Live Percentage Pill While Dragging */}
            {isDraggingVolume && (
              <div className="absolute right-7 px-1.5 py-0.5 rounded-md bg-slate-900 text-white text-[9.5px] font-bold tabular-nums shadow-md pointer-events-none">
                {volumePercent}%
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => stepVolume(-0.1)}
            aria-label={isAr ? 'خفض الصوت' : 'Decrease volume'}
            className={`rounded-full bg-white/90 hover:bg-white border border-slate-200/90 text-slate-600 hover:text-[#00AEEF] shadow-[0_2px_6px_rgba(15,23,42,0.06)] flex items-center justify-center active:scale-90 transition-all cursor-pointer ${
              compact ? 'w-5 h-5' : 'w-6 h-6'
            }`}
          >
            <Minus size={compact ? 10 : 11} strokeWidth={2.6} />
          </button>
        </div>
      </div>

      {/* Live Timer + Scrubbable Progress Track */}
      <div className={compact ? 'mt-2 px-0.5' : 'mt-2.5 px-1'}>
        <div
          className={`flex items-center justify-between font-semibold tabular-nums text-slate-400 mb-1 ${
            compact ? 'text-[9.5px]' : 'text-[10px]'
          }`}
        >
          <span>{formatTime(currentTime)}</span>
          <span className="inline-flex items-center gap-0.5 text-slate-500 font-bold">
            {volumePercent === 0 ? (
              <VolumeX size={10} className="text-slate-400" />
            ) : (
              <Volume2 size={10} className="text-[#00AEEF]" />
            )}
            <span>{volumePercent}%</span>
          </span>
          <span>{displayTimer}</span>
        </div>

        <div
          ref={progressBarRef}
          onClick={handleProgressSeek}
          role="progressbar"
          aria-label={isAr ? 'شريط التقدم' : 'Track progress'}
          aria-valuemin={0}
          aria-valuemax={Math.round(duration || 0)}
          aria-valuenow={Math.round(currentTime)}
          className={`relative w-full rounded-full bg-slate-200/90 overflow-hidden cursor-pointer ${
            compact ? 'h-1' : 'h-1.5'
          }`}
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#00AEEF] to-[#0284C7] transition-[width] duration-150"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Track Title & Album Info */}
      <div
        className={`text-center px-0.5 flex flex-col justify-center ${
          compact ? 'mt-2 min-h-[32px]' : 'mt-2.5 min-h-[36px]'
        }`}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentTrack.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
          >
            <p
              className={`font-bold italic tracking-[-0.01em] text-slate-900 leading-tight line-clamp-1 ${
                compact ? 'text-[11px]' : 'text-[12.5px]'
              }`}
              title={currentTrack.title}
            >
              {currentTrack.title}
            </p>
            <p
              dir={isAr ? 'rtl' : 'ltr'}
              className={`font-medium text-slate-500 mt-0.5 leading-tight ${
                compact ? 'text-[9.5px]' : 'text-[10.5px]'
              }`}
            >
              {isAr ? currentTrack.subtitleAr : currentTrack.subtitle}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Tactile Circular Control Trio: Prev/Swap · Play/Pause · Next/Swap */}
      <div className={`flex items-center justify-center ${compact ? 'mt-2.5 gap-2.5' : 'mt-3 gap-3'}`}>
        <button
          type="button"
          onClick={handlePrev}
          aria-label={isAr ? 'الأغنية السابقة' : 'Previous track'}
          className={`rounded-full bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-950 border border-slate-200/80 shadow-[0_5px_12px_-4px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,1)] flex items-center justify-center active:scale-95 transition-all cursor-pointer ${
            compact ? 'w-8 h-8' : 'w-9 h-9'
          }`}
        >
          <SkipBack size={compact ? 13 : 15} fill="currentColor" strokeWidth={1.8} />
        </button>

        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? (isAr ? 'إيقاف مؤقت' : 'Pause') : isAr ? 'تشغيل' : 'Play'}
          className={`rounded-full flex items-center justify-center active:scale-95 transition-all cursor-pointer ${
            compact ? 'w-10 h-10' : 'w-11 h-11'
          } ${
            isPlaying
              ? 'bg-[#00AEEF] hover:bg-[#0284C7] text-white shadow-[0_10px_20px_-6px_rgba(0,174,239,0.55),inset_0_1px_0_rgba(255,255,255,0.35)]'
              : 'bg-white hover:bg-slate-50 text-slate-900 border border-slate-200/90 shadow-[0_8px_16px_-5px_rgba(15,23,42,0.16),inset_0_1px_0_rgba(255,255,255,1)]'
          }`}
        >
          {isPlaying ? (
            <Pause size={compact ? 15 : 17} fill="currentColor" strokeWidth={1.8} />
          ) : (
            <Play size={compact ? 15 : 17} fill="currentColor" strokeWidth={1.8} className="translate-x-[1px]" />
          )}
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label={isAr ? 'الأغنية التالية' : 'Next track'}
          className={`rounded-full bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-950 border border-slate-200/80 shadow-[0_5px_12px_-4px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,1)] flex items-center justify-center active:scale-95 transition-all cursor-pointer ${
            compact ? 'w-8 h-8' : 'w-9 h-9'
          }`}
        >
          <SkipForward size={compact ? 13 : 15} fill="currentColor" strokeWidth={1.8} />
        </button>
      </div>

      {/* Subtle Album Track Indicator Dots */}
      <div className={`flex items-center justify-center gap-1.5 ${compact ? 'mt-2' : 'mt-2.5'}`}>
        {tracks.map((track, idx) => (
          <button
            key={track.id}
            type="button"
            onClick={() => handleSelectTrack(idx)}
            aria-label={track.title}
            className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
              idx === currentTrackIndex ? 'w-4 bg-[#00AEEF]' : 'w-1.5 bg-slate-300 hover:bg-slate-400'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default VinylAlbumPlayer;
