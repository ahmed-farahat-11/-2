import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

const CINEMATIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface HeroShowcaseCardProps {
  imageSrc: string;
  imageAlt: string;
  width: number;
  height: number;
  title: string;
  subtitle: string;
  buttonLabel: string;
  buttonHref: string;
}

/**
 * Borderless horizontal frosted-glass product showcase card with a seamless rising bottom gradient.
 */
const HeroShowcaseCard: React.FC<HeroShowcaseCardProps> = ({
  imageSrc,
  imageAlt,
  width,
  height,
  title,
  subtitle,
  buttonLabel,
  buttonHref,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 24, scale: 0.98 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ duration: 0.7, delay: 0.22, ease: CINEMATIC_EASE }}
    className="lg:col-span-6 w-full"
  >
    <div className="group relative w-full rounded-[24px] overflow-hidden border-0 outline-none ring-0 shadow-[0_32px_72px_-16px_rgba(0,0,0,0.68),0_12px_28px_-8px_rgba(0,0,0,0.4)] bg-[#0f172a]">
      {/* Full Uncropped UI Screenshot with gentle bottom edge fade so zero white corners bleed */}
      <img
        src={imageSrc}
        alt={imageAlt}
        width={width}
        height={height}
        loading="eager"
        style={{
          WebkitMaskImage:
            'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 70%, rgba(0,0,0,0.62) 86%, rgba(0,0,0,0) 99%)',
          maskImage:
            'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 70%, rgba(0,0,0,0.62) 86%, rgba(0,0,0,0) 99%)',
        }}
        className="w-full h-auto block object-contain transition-transform duration-700 ease-out group-hover:scale-[1.015]"
      />

      {/* Soft Edge Vignette for Borderless Blending */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          boxShadow: 'inset 0 0 18px 3px rgba(15,23,42,0.34)',
        }}
      />

      {/* Lighter Rising Frosted-Glass Gradient Overlay (Zero Hard Seam) */}
      <div
        className="absolute inset-x-0 bottom-0 h-[36%] pointer-events-none backdrop-blur-md"
        style={{
          WebkitMaskImage:
            'linear-gradient(to top, rgba(0,0,0,1) 24%, rgba(0,0,0,0.72) 60%, rgba(0,0,0,0) 100%)',
          maskImage:
            'linear-gradient(to top, rgba(0,0,0,1) 24%, rgba(0,0,0,0.72) 60%, rgba(0,0,0,0) 100%)',
          background:
            'linear-gradient(to top, rgba(15,23,42,0.80) 0%, rgba(15,23,42,0.48) 52%, rgba(15,23,42,0) 100%)',
        }}
      />

      {/* Integrated Bottom Title & Cover-Matched WhatsApp CTA */}
      <div className="absolute inset-x-0 bottom-0 z-10 px-4 sm:px-5 pb-3.5 pt-6 flex items-center justify-between gap-3">
        <div className="min-w-0 text-start">
          <p className="text-xs sm:text-sm font-black text-white truncate drop-shadow-xs">{title}</p>
          <p className="text-[11px] font-medium text-white/85 truncate mt-0.5 drop-shadow-xs">{subtitle}</p>
        </div>

        <a
          href={buttonHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#0284c7] hover:bg-[#00AEEF] text-white px-4 py-2 sm:px-5 sm:py-2.5 rounded-full font-bold text-xs shadow-[0_12px_28px_-6px_rgba(2,132,199,0.6)] hover:-translate-y-0.5 active:scale-[0.98] transition-all shrink-0 border-0"
        >
          <MessageCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{buttonLabel}</span>
        </a>
      </div>
    </div>
  </motion.div>
);

export default HeroShowcaseCard;
