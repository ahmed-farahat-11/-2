import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../LanguageContext';

import metaLogo from '../photos/ميتا.webp';
import googleAnalyticsLogo from '../photos/جوجل اناليتكس.webp';
import googleLogo from '../photos/جوجل.webp';
import snapchatLogo from '../photos/سناب شات.webp';
import tiktokLogo from '../photos/تيك توك.webp';
import amazonLogo from '../photos/امازون.webp';
import noonLogo from '../photos/نون.webp';
import jumiaLogo from '../photos/جوميا صورة.webp';
import trendyolLogo from '../photos/ترنديول.webp';
import talabatLogo from '../photos/طلبات.webp';
import shopifyLogo from '../photos/شوبي فاي.webp';
import zidLogo from '../photos/زد.webp';
import wooLogo from '../photos/WOO.webp';

interface Partner {
  name: string;
  logo: any;
}

const PARTNERS: Partner[] = [
  { name: "Meta", logo: metaLogo },
  { name: "Google Analytics", logo: googleAnalyticsLogo },
  { name: "Google", logo: googleLogo },
  { name: "Snapchat", logo: snapchatLogo },
  { name: "TikTok", logo: tiktokLogo },
  { name: "Amazon", logo: amazonLogo },
  { name: "Noon", logo: noonLogo },
  { name: "Jumia", logo: jumiaLogo },
  { name: "Trendyol", logo: trendyolLogo },
  { name: "Talabat", logo: talabatLogo },
  { name: "Shopify", logo: shopifyLogo },
  { name: "Zid", logo: zidLogo },
  { name: "WooCommerce", logo: wooLogo }
];

const Partners: React.FC = () => {
  const { language } = useLanguage();

  return (
    <section
      className="py-10 md:py-14 border-b border-slate-200/70 overflow-hidden relative"
      aria-label="Our Partners"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="text-center">
          <h2 className="text-xs font-bold tracking-[0.18em] text-slate-500 uppercase flex items-center justify-center gap-3">
            <span className="h-px bg-slate-200 w-10 md:w-20 hidden sm:block" />
            {language === 'ar' ? 'شبكة شركاء النجاح' : 'OUR GROWTH NETWORK'}
            <span className="h-px bg-slate-200 w-10 md:w-20 hidden sm:block" />
          </h2>
        </div>
      </div>

      {/* Calm Informational Marquee Track */}
      <div className="relative w-full py-2 overflow-hidden mask-image-linear" dir="ltr">
        <motion.div
          className="flex gap-4 sm:gap-6 items-center w-fit pr-4 sm:pr-6"
          initial={{ x: 0 }}
          animate={{ x: "-50%" }}
          transition={{
            duration: 36,
            ease: "linear",
            repeat: Infinity,
            repeatType: "loop"
          }}
        >
          {[...PARTNERS, ...PARTNERS].map((partner, i) => (
            <div
              key={i}
              className="group flex items-center justify-center px-5 py-3 rounded-xl bg-white border border-slate-200/80 hover:border-[#00AEEF]/40 transition-all duration-300 shrink-0 shadow-2xs"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                loading="lazy"
                draggable="false"
                className="h-6 sm:h-7 md:h-8 w-auto max-w-[110px] object-contain select-none grayscale opacity-65 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
              />
            </div>
          ))}
        </motion.div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .mask-image-linear {
          -webkit-mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
          mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent);
        }
      `}} />
    </section>
  );
};

export default Partners;
