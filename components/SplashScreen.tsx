import React from 'react';

const SplashScreen: React.FC = () => {
  const colors = ['#00AEEF', '#EF4136', '#FFD037', '#8DC63F'];

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#f8fafc] overflow-hidden"
      dir="ltr"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,174,239,0.12),transparent_65%)] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center gap-8 px-6">
        <div className="relative flex items-center justify-center p-6 rounded-3xl bg-white/80 backdrop-blur-xl border border-white shadow-[0_20px_50px_rgba(0,174,239,0.12)]">
          <img
            src="/mesestra.webp"
            alt="Medestra"
            width={140}
            height={56}
            className="h-12 md:h-16 w-auto object-contain"
          />
        </div>

        <div className="flex gap-4 items-center px-6 py-3 rounded-full bg-white/70 backdrop-blur-md border border-slate-200/60 shadow-sm">
          {colors.map((color, index) => (
            <div
              key={index}
              className="w-4 h-4 rounded-full animate-bounce"
              style={{
                backgroundColor: color,
                boxShadow: `0 4px 14px ${color}55`,
                animationDelay: `${index * 0.15}s`,
              }}
            />
          ))}
        </div>

        <div className="flex flex-col items-center gap-2.5">
          <span className="text-xs font-bold tracking-[0.35em] text-slate-500 uppercase font-sans">
            Welcome
          </span>
          <div className="w-24 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#00AEEF]/40 to-transparent" />
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
