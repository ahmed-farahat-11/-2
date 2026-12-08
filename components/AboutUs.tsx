import React from 'react';
import { ExternalLink } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import omniaImg from '../photos/omnia yasser.webp';
import yasminImg from '../photos/yasmin.webp';
import ahmedImg from '../photos/ahmed farahat.jfif';
import nadaImg from '../photos/nada.jpeg';

const AboutUs: React.FC = () => {
  const { t, language } = useLanguage();

  const ceoMember = {
    name: t.aboutUs.founder.name,
    title: t.aboutUs.founder.title,
    image: '/photos/dr-mahmoud-hussein.webp',
    linkedin: 'https://www.linkedin.com/in/pharmacist-mahmoud',
    shortBadge: language === 'ar' ? 'المؤسس · CEO' : 'FOUNDER · CEO',
  };

  // All 7 Founders & Core Team members with calm Medestra-logo-derived colors
  const showcaseMembers = [
    {
      rank: 1,
      name: t.aboutUs.cofounder1?.name || 'Dr. Omaima Ali',
      title: t.aboutUs.cofounder1?.title || 'Co-founder & CRM Manager',
      image: '/photos/dr-omaima-ali.jpeg',
      shortRole:
        language === 'ar'
          ? 'الشريك المؤسس'
          : language === 'es'
            ? 'Cofundadora'
            : language === 'it'
              ? 'Cofondatrice'
              : 'Co-Founder',
      topBg: '#E06D63',
      bottomBg: '#FDF2F1',
      imgClass: 'object-cover object-top group-hover:scale-105',
    },
    {
      rank: 2,
      name: t.aboutUs.zonia?.name || 'Zonia Hernandez',
      title: t.aboutUs.zonia?.title || 'International Business Manager',
      image: '/photos/zoni utu.webp',
      shortRole:
        language === 'ar'
          ? 'الأعمال الدولية'
          : language === 'es'
            ? 'Negocios Intl.'
            : language === 'it'
              ? 'Affari Intl.'
              : 'Intl. Business',
      topBg: '#3B97DD',
      bottomBg: '#EFF7FD',
      imgClass: 'object-cover object-top group-hover:scale-105',
    },
    {
      rank: 3,
      name: t.aboutUs.omnia?.name || 'Omnia Younis',
      title: t.aboutUs.omnia?.title || 'Business Development Manager',
      image: omniaImg,
      shortRole:
        language === 'ar'
          ? 'تطوير الأعمال'
          : language === 'es'
            ? 'Desarrollo'
            : language === 'it'
              ? 'Sviluppo'
              : 'Business Dev',
      topBg: '#6DB35B',
      bottomBg: '#F2F9F0',
      imgClass: 'object-cover object-top group-hover:scale-105',
    },
    {
      rank: 4,
      name: t.aboutUs.ahmed?.name || 'Eng. Ahmed Farahat',
      title: t.aboutUs.ahmed?.title || 'Software Engineer',
      image: ahmedImg,
      shortRole:
        language === 'ar'
          ? 'هندسة البرمجيات'
          : language === 'es'
            ? 'Ingeniería'
            : language === 'it'
              ? 'Ingegneria'
              : 'Engineering',
      topBg: '#4F72A8',
      bottomBg: '#F1F5FB',
      imgClass: 'object-cover object-top group-hover:scale-105',
    },
    {
      rank: 5,
      name: language === 'ar' ? 'م. ندى حمدي' : 'Eng. Nada Hamdy',
      title: t.aboutUs.nada?.title || (language === 'ar' ? 'قائدة فريق المحتوى' : 'Content Team Lead'),
      image: nadaImg,
      shortRole:
        language === 'ar'
          ? 'قيادة المحتوى'
          : language === 'es'
            ? 'Contenido'
            : language === 'it'
              ? 'Contenuti'
              : 'Content Lead',
      topBg: '#469E9B',
      bottomBg: '#EFF8F7',
      imgClass: 'object-cover object-top group-hover:scale-105',
    },
    {
      rank: 6,
      name: t.aboutUs.yasmin?.name || 'Yasmin Alaa',
      title: t.aboutUs.yasmin?.title || 'Sales And Marketing Specialist',
      image: yasminImg,
      shortRole:
        language === 'ar'
          ? 'المبيعات والتسويق'
          : language === 'es'
            ? 'Ventas y Mktg'
            : language === 'it'
              ? 'Vendite e Mktg'
              : 'Sales & Mktg',
      topBg: '#DFA93D',
      bottomBg: '#FDF8EC',
      imgClass: 'object-cover object-top scale-[1.10] group-hover:scale-[1.15]',
    },
    {
      rank: 7,
      name: t.aboutUs.rewan?.name || 'Dr. Rewan Hendawy',
      title: t.aboutUs.rewan?.title || 'Content Creator & SEO Specialist',
      image: '/photos/dr rewan hendawy - content creator and SEO specialist - Medestra.webp',
      shortRole:
        language === 'ar'
          ? 'السيو والمحتوى'
          : language === 'es'
            ? 'SEO y Cont.'
            : language === 'it'
              ? 'SEO e Cont.'
              : 'SEO & Content',
      topBg: '#8B6BB1',
      bottomBg: '#F5F2FA',
      imgClass: 'object-cover object-[50%_20%] scale-[1.15] group-hover:scale-[1.20]',
    },
  ];

  return (
    <section
      id="aboutUs"
      className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70"
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Founders & Core Team Editorial Showcase */}
        <div className="flex flex-col lg:flex-row items-center lg:items-center gap-5 xl:gap-6">
          {/* Left: Compact Featured CEO Vertical Pill Card */}
          <a
            href={ceoMember.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${ceoMember.name} - ${ceoMember.title}`}
            className="gpu-card w-[172px] lg:w-[158px] xl:w-[168px] shrink-0 rounded-full bg-gradient-to-b from-[#3397E4] via-[#2A85D2] to-[#2170BA] p-2.5 flex flex-col items-center justify-between shadow-[0_20px_44px_-14px_rgba(33,112,186,0.34)] hover:-translate-y-1 hover:shadow-[0_26px_52px_-14px_rgba(33,112,186,0.42)] transition-[transform,box-shadow] duration-300 ease-out group relative"
          >
            {/* Top Crisp White Circle with Medestra Blue Typography */}
            <div className="w-[152px] h-[152px] lg:w-[138px] lg:h-[138px] xl:w-[148px] xl:h-[148px] rounded-full bg-white flex flex-col items-center justify-center text-center px-3 shadow-xs relative z-10">
              <span className="text-[7.5px] xl:text-[8px] font-extrabold uppercase tracking-[0.14em] text-[#2A85D2]/80 mb-0.5">
                {ceoMember.shortBadge}
              </span>
              <h3 className="text-[13.5px] lg:text-[13px] xl:text-[14.5px] font-black leading-[1.14] text-[#1C71BF] tracking-tight">
                {ceoMember.name}
              </h3>
              <p className="text-[8.5px] xl:text-[9px] font-medium text-slate-500 mt-1 leading-snug max-w-[120px]">
                {ceoMember.title}
              </p>
              <span className="mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#EFF7FD] text-[#1C71BF] text-[9px] font-bold group-hover:bg-[#E1F1FC] transition-colors">
                <span>LinkedIn</span>
                <ExternalLink size={8.5} />
              </span>
            </div>

            {/* Bottom Circular CEO Portrait Overlapping Upward */}
            <div className="w-[152px] h-[152px] lg:w-[138px] lg:h-[138px] xl:w-[148px] xl:h-[148px] rounded-full overflow-hidden -mt-5 relative z-20 ring-[3.5px] ring-white/95 shadow-[0_10px_24px_-6px_rgba(15,23,42,0.26)] bg-slate-100">
              <img
                src={ceoMember.image}
                alt={`${ceoMember.name} - ${ceoMember.title} | Medestra ميديسترا`}
                width={152}
                height={152}
                loading="lazy"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </a>

          {/* Right: White Rounded Showcase Board with All 7 Founders & Team Cards in One Row */}
          <div className="flex-1 min-w-0 w-full bg-white rounded-[28px] p-4 sm:p-5 border border-slate-200/70 shadow-[0_20px_50px_-16px_rgba(15,23,42,0.08),0_4px_14px_-2px_rgba(15,23,42,0.03)]">
            {/* Board Header */}
            <div className="mb-3.5">
              <h3 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
                {language === 'ar'
                  ? 'ميديسترا · المؤسسون وفريق العمل'
                  : language === 'es'
                    ? 'Medestra · Fundadores y Equipo'
                    : language === 'it'
                      ? 'Medestra · Fondatori e Team'
                      : 'Medestra · Founders & Team'}
              </h3>
              <p className="text-xs text-slate-400 font-medium mt-0.5">
                {language === 'ar'
                  ? 'قيادة طبية وفريق متخصص يجمع بين الرعاية الصحية والتسويق الرقمي والذكاء الاصطناعي'
                  : language === 'es'
                    ? 'Liderazgo médico y especialistas dedicados al crecimiento en salud'
                    : language === 'it'
                      ? 'Leadership medica e specialisti dedicati alla crescita sanitaria'
                      : 'Physician-led leadership & specialized healthcare growth team'}
              </p>
            </div>

            {/* 7 Split-Color Numbered Member Cards — All Visible on One Row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2 xl:gap-2.5">
              {showcaseMembers.map((member) => (
                <div key={member.name} className="flex flex-col group">
                  {/* Split Visual Card: Colored Top + Soft Tinted Bottom + Overlapping Portrait */}
                  <div className="relative">
                    {/* Top Calm Medestra Brand-Color Block */}
                    <div
                      className="gpu-media h-[78px] xl:h-[84px] rounded-[13px] p-2 relative overflow-hidden shadow-2xs transition-transform duration-300 ease-out group-hover:-translate-y-0.5"
                      style={{ backgroundColor: member.topBg }}
                    >
                      <span className="relative z-10 block text-[8.5px] xl:text-[9px] font-bold text-white/95 leading-[1.18] max-w-[70%]">
                        {member.shortRole}
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute top-1 end-1.5 text-[26px] xl:text-[28px] font-black text-white/35 leading-none select-none pointer-events-none"
                      >
                        {member.rank}
                      </span>
                    </div>

                    {/* Bottom Soft Pastel-Tinted Block */}
                    <div
                      className="h-[56px] xl:h-[60px] rounded-[13px] mt-1.5"
                      style={{ backgroundColor: member.bottomBg }}
                    />

                    {/* Centered Portrait Bridging Both Blocks */}
                    <div className="w-[72px] h-[72px] xl:w-[78px] xl:h-[78px] rounded-full overflow-hidden ring-[3px] ring-white shadow-[0_8px_18px_-6px_rgba(15,23,42,0.18)] absolute left-1/2 -translate-x-1/2 top-[43px] xl:top-[46px] z-10 bg-slate-100">
                      <img
                        src={member.image}
                        alt={`${member.name} - ${member.title} | Medestra ميديسترا`}
                        width={78}
                        height={78}
                        loading="lazy"
                        className={`w-full h-full transition-transform duration-500 ${member.imgClass}`}
                      />
                    </div>
                  </div>

                  {/* Clean Editorial Name & Role Below */}
                  <div className="mt-2 px-0.5 text-start">
                    <h4
                      className="text-[11px] xl:text-[11.5px] font-bold text-slate-900 leading-tight group-hover:text-[#1C71BF] transition-colors"
                      title={member.name}
                    >
                      {member.name}
                    </h4>
                    <p
                      className="text-[9.5px] xl:text-[10px] text-slate-500 font-medium leading-[1.35] mt-0.5 line-clamp-2"
                      title={member.title}
                    >
                      {member.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
