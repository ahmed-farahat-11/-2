import React from 'react';

const GlobalBackground: React.FC = () => {
    return (
        <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none bg-[#F8FAFC]">
            {/* Serene Clinical Daylight Wash */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_50%_at_50%_0%,rgba(0,174,239,0.06),transparent_70%)]" />
            <div className="absolute inset-0 bg-gradient-to-b from-white via-[#F8FAFC] to-[#F1F5F9]/70" />

            {/* Subtle Architectural Grid for Informational Clarity */}
            <div
                className="absolute inset-0 opacity-[0.4]"
                style={{
                    backgroundImage: `
                        linear-gradient(to right, rgba(148, 163, 184, 0.07) 1px, transparent 1px),
                        linear-gradient(to bottom, rgba(148, 163, 184, 0.07) 1px, transparent 1px)
                    `,
                    backgroundSize: '48px 48px',
                    maskImage: 'radial-gradient(ellipse 85% 65% at 50% 30%, black 20%, transparent 100%)',
                    WebkitMaskImage: 'radial-gradient(ellipse 85% 65% at 50% 30%, black 20%, transparent 100%)',
                }}
            />
        </div>
    );
};

export default GlobalBackground;
