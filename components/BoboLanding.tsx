import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import {
  Search,
  Database,
  MessageSquare,
  CheckCircle2,
  TrendingUp,
  Clock,
  Brain,
  ArrowRight,
  ArrowLeft,
  Send,
  Download,
  Building2,
  Stethoscope,
  ShoppingBag,
  Briefcase,
  ChevronDown,
  PhoneCall,
  Award,
  ShieldCheck,
  Zap,
  Check,
  X,
  Maximize2,
} from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import HeroShowcaseCard from './HeroShowcaseCard';
import comparisonImg from '../photos/bobo-vs-chatbot.webp';

const CALM_ACCENTS = ['#3B97DD', '#6DB35B', '#DFA93D', '#E06D63', '#4F72A8', '#469E9B'];
const CINEMATIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Cute Robot Head Avatar matching the BoBo vs Chatbot infographic
function RobotHeadIcon({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="11" r="5" fill="#38bdf8" />
      <path d="M50 16V25" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
      <rect x="13" y="44" width="7" height="16" rx="3.5" fill="#bae6fd" />
      <rect x="80" y="44" width="7" height="16" rx="3.5" fill="#bae6fd" />
      <rect x="18" y="25" width="64" height="54" rx="18" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="3.5" />
      <rect x="25" y="34" width="50" height="36" rx="12" fill="#0f172a" />
      <ellipse cx="38" cy="52" rx="6.5" ry="7.5" fill="#38bdf8" />
      <ellipse cx="62" cy="52" rx="6.5" ry="7.5" fill="#38bdf8" />
      <circle cx="39.5" cy="50" r="2" fill="#ffffff" />
      <circle cx="63.5" cy="50" r="2" fill="#ffffff" />
    </svg>
  );
}

export default function BoboLanding() {
  const { language, dir, localizedPath } = useLanguage();
  const isArabic = language === 'ar';
  const isItalian = language === 'it';
  const isSpanish = language === 'es';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    companyName: '',
    industry: 'healthcare',
    targetCountry: 'egypt',
    phone: '',
    notes: ''
  });

  const [comparisonTab, setComparisonTab] = useState<'interactive' | 'infographic'>('interactive');
  const [isComparisonModalOpen, setIsComparisonModalOpen] = useState(false);

  const comparisonRows = [
    {
      id: 'main-goal',
      title_en: 'Main Goal',
      title_ar: 'الهدف الأساسي',
      title_it: 'Obiettivo Principale',
      bobo_text_en: 'Execute tasks & achieve goals',
      bobo_text_ar: 'تنفيذ مهام وتحقيق أهداف',
      bobo_text_it: 'Eseguire compiti e raggiungere obiettivi',
      bobo_type: 'text' as const,
      chatbot_text_en: 'Answer questions',
      chatbot_text_ar: 'الرد على الأسئلة',
      chatbot_text_it: 'Rispondere alle domande',
      chatbot_type: 'text' as const,
    },
    {
      id: 'lead-generation',
      title_en: 'Lead Generation',
      title_ar: 'توليد العملاء',
      title_it: 'Generazione Lead',
      bobo_type: 'check' as const,
      chatbot_type: 'cross' as const,
    },
    {
      id: 'database-building',
      title_en: 'Database Building',
      title_ar: 'بناء قواعد البيانات',
      title_it: 'Costruzione Database',
      bobo_type: 'check' as const,
      chatbot_type: 'cross' as const,
    },
    {
      id: 'autonomy',
      title_en: 'Autonomy',
      title_ar: 'العمل باستقلالية',
      title_it: 'Lavoro in Autonomia',
      bobo_type: 'check' as const,
      chatbot_type: 'cross' as const,
    },
    {
      id: 'sales',
      title_en: 'Sales',
      title_ar: 'المبيعات',
      title_it: 'Vendite e Chiusura',
      bobo_type: 'check' as const,
      chatbot_type: 'cross' as const,
    },
  ];

  const whatsappMessage = encodeURIComponent(
    isArabic
      ? `مرحباً ميديسترا، أريد توظيف BoBo Super Intelligence لفريقي ولدعم مبيعات شركتي!`
      : isItalian
        ? `Ciao Medestra, vorrei assumere BoBo Super Intelligence per potenziare il mio team e le vendite aziendali!`
        : isSpanish
          ? `¡Hola Medestra! Me gustaría contratar a BoBo Super Intelligence para mi equipo y aumentar las ventas.`
          : `Hello Medestra, I would like to put BoBo Super Intelligence to work for my company and accelerate our sales pipeline!`
  );

  const whatsappUrl = `https://wa.me/201130428384?text=${whatsappMessage}`;

  const superpowers = [
    {
      id: 'find-customers',
      icon: Search,
      badge_en: 'Market Research',
      badge_ar: 'التنقيب عن الفرص',
      badge_it: 'Ricerche di Mercato',
      title_en: 'Find Potential Customers',
      title_ar: 'إيجاد العملاء المحتملين',
      title_it: 'Trova Potenziali Clienti',
      desc_en: 'I research target markets across Egypt, Saudi Arabia, and Italy, identify promising high-intent leads, and help your sales team discover qualified business opportunities.',
      desc_ar: 'أقوم بمسح الأسواق المستهدفة في مصر والمملكة العربية السعودية وإيطاليا، وتحديد العملاء الأكثر استعداداً للشراء، ومساعدة فريقك في اكتشاف فرص تجارية ذهبية.',
      desc_it: 'Esploro i mercati target in Egitto, Arabia Saudita e Italia, identificando lead qualificati e nuove opportunità commerciali per il tuo team di vendita.',
      benefit_en: 'Up to 3.5x more qualified pipeline meetings with decision-makers.',
      benefit_ar: 'مضاعفة فرص المقابلات مع متخذي القرار 3.5 أضعاف.',
      benefit_it: 'Fino a 3.5 volte più incontri qualificati con i decisori.'
    },
    {
      id: 'build-databases',
      icon: Database,
      badge_en: 'Data Structuring',
      badge_ar: 'هيكلة البيانات',
      badge_it: 'Database Intelligenti',
      title_en: 'Build Smart Databases',
      title_ar: 'بناء قواعد بيانات ذكية',
      title_it: 'Crea Database Intelligenti',
      desc_en: 'I collect, sanitize, organize, and structure valuable prospect data with full contact hierarchies so your team never wastes a minute on messy spreadsheets.',
      desc_ar: 'أجمع وأنظم وأهيكل بيانات العملاء والمستهدفين وأرقامهم بدقة عالية وتصنيفات مفصلة، لتودع الفوضى وجداول الإكسيل غير المنظمة نهائياً.',
      desc_it: 'Raccolgo, organizzo e strutturo informazioni aziendali cruciali per consentirti di prendere decisioni più rapide e contattare i prospect giusti.',
      benefit_en: '100% structured directories with automatic deduplication.',
      benefit_ar: 'قواعد بيانات منظمة ومفهرسة بنسبة 100% بدون تكرار.',
      benefit_it: 'Directory strutturate al 100% con deduplicazione automatica.'
    },
    {
      id: 'communicate-followup',
      icon: MessageSquare,
      badge_en: 'Omnichannel Nurture',
      badge_ar: 'المتابعة الذكية',
      badge_it: 'Comunicazione & Follow-Up',
      title_en: 'Communicate and Follow Up',
      title_ar: 'التواصل والمتابعة الفعالة',
      title_it: 'Comunica e Fai Follow-Up',
      desc_en: 'I maintain warm, professional business communication across Email and WhatsApp, following up at the ideal cadence so no opportunity ever goes cold.',
      desc_ar: 'أدير التواصل الاحترافي عبر البريد الإلكتروني والواتساب في التوقيت المثالي، مما يضمن متابعة منتظمة لكل عميل دون انقطاع أو إلحاح مزعج.',
      desc_it: 'Supporto la comunicazione multicanale via email e WhatsApp, garantendo un follow-up costante e tempestivo con i potenziali clienti.',
      benefit_en: 'Zero forgotten leads and 65% faster response times.',
      benefit_ar: 'استجابة أسرع بنسبة 65% وعدم فقدان أي فرصة بيعية.',
      benefit_it: 'Zero lead dimenticati e tempi di risposta più veloci del 65%.'
    },
    {
      id: 'close-deals',
      icon: TrendingUp,
      badge_en: 'Pipeline Velocity',
      badge_ar: 'إغلاق الصفقات',
      badge_it: 'Chiusura Contratti',
      title_en: 'Help You Close More Deals',
      title_ar: 'المساعدة في إغلاق الصفقات',
      title_it: 'Aiuta a Chiudere Più Accordi',
      desc_en: 'From early interest to objection handling and proposal readiness, I help guide prospects through each stage of your sales funnel toward conversion.',
      desc_ar: 'من لحظة الاهتمام الأولى وحتى معالجة الاعتراضات وتجهيز العروض، أرافق عملاءك خطوة بخطوة في مسار المبيعات لتحويلهم إلى عملاء دائمين.',
      desc_it: 'Dall’identificazione dei lead alla gestione delle obiezioni, aiuto il tuo team a far avanzare le trattative nel funnel di vendita fino alla chiusura.',
      benefit_en: 'Higher conversion velocity and smoother deal stages.',
      benefit_ar: 'تسريع دورة المبيعات وزيادة معدل إتمام الصفقات.',
      benefit_it: 'Maggiore velocità di conversione e passaggi di vendita fluidi.'
    },
    {
      id: 'analytics-reports',
      icon: Award,
      badge_en: 'Actionable Insights',
      badge_ar: 'تقارير ورؤى',
      badge_it: 'Analisi & Report',
      title_en: 'Analyze Data & Generate Reports',
      title_ar: 'تحليل البيانات وإصدار التقارير',
      title_it: 'Analizza Dati e Crea Report',
      desc_en: 'I translate raw numbers into actionable growth clarity. Spot winning market angles, evaluate campaign performance, and make confident executive decisions.',
      desc_ar: 'أحول أرقامك والبيانات الخام إلى قرارات استراتيجية واضحة، وأكشف نقاط القوة وفرص النمو لمساعدتك في اتخاذ قرارات تنفيذية رابحة.',
      desc_it: 'Trasformo le informazioni aziendali in insight azionabili, permettendoti di comprendere le performance e cogliere le migliori opportunità.',
      benefit_en: 'Executive summaries ready in seconds instead of days.',
      benefit_ar: 'تقارير تنفيذية فورية بدلاً من انتظار أيام لإعدادها.',
      benefit_it: 'Riepiloghi esecutivi pronti in pochi secondi.'
    },
    {
      id: 'save-time',
      icon: Clock,
      badge_en: 'Productivity Multiplication',
      badge_ar: 'توفير الوقت والجهد',
      badge_it: 'Risparmio di Tempo',
      title_en: 'Save Time & Increase Productivity',
      title_ar: 'توفير الوقت ورفع الإنتاجية',
      title_it: 'Risparmia Tempo e Aumenta la Produttività',
      desc_en: 'I handle repetitive, time-draining tasks so your human team can focus on what truly matters: building relationships, creative strategy, and closing big deals.',
      desc_ar: 'أتولى الأعمال الروتينية المستنزفة للوقت، ليتفرغ فريقك البشري لما يصنع الفارق الحقيقي: التفكير الاستراتيجي وبناء علاقات عميقة مع كبار العملاء.',
      desc_it: 'Gestisco i compiti ripetitivi e dispendiosi, consentendo al tuo team di concentrarsi sulle relazioni strategiche e sulla crescita del business.',
      benefit_en: 'Reclaim 20+ hours per week per sales representative.',
      benefit_ar: 'توفير أكثر من 20 ساعة عمل أسبوعياً لكل مسؤول مبيعات.',
      benefit_it: 'Recupera oltre 20 ore a settimana per ciascun membro del team.'
    },
    {
      id: 'continuously-improve',
      icon: Brain,
      badge_en: 'Internal Memory & Evolution',
      badge_ar: 'الذاكرة والتطور المستمر',
      badge_it: 'Miglioramento Continuo',
      title_en: 'Continuously Improve',
      title_ar: 'التعلم والتطور المستمر',
      title_it: 'Miglioramento Continuo con Memoria',
      desc_en: 'Built with dedicated internal memory, I learn company nuances, pitch iterations, and past win/loss patterns to become smarter and more valuable each month.',
      desc_ar: 'أمتلك ذاكرة داخلية تتذكر خصوصية عملك وسياق محادثاتك، وأتعلم من نتائج الصفقات السابقة لأصبح أكثر ذكاءً وفاعلية يوماً بعد يوم.',
      desc_it: 'Dotato di memoria interna, apprendo le sfumature della tua azienda migliorando costantemente per diventare un pilastro del tuo team.',
      benefit_en: 'Compounds intelligence and context over time.',
      benefit_ar: 'تراكم المعرفة والخبرة مع مرور الوقت بدون نسيان.',
      benefit_it: 'Crescita costante delle competenze senza perdita di contesto.'
    }
  ];

  const faqs = [
    {
      q_en: 'What makes BoBo fundamentally different from ChatGPT or generic chatbots?',
      q_ar: 'ما الذي يجعل BoBo مختلفاً جوهرياً عن روبوتات المحادثة العادية أو ChatGPT؟',
      q_it: 'Cosa rende BoBo fondamentalmente diverso dai chatbot tradizionali?',
      a_en: 'BoBo is not a chatbot that waits for someone to type a prompt. BoBo is a proactive Super Intelligence (SI) team member. He holds persistent internal memory, executes complex market research, autonomously builds and cleans prospective customer databases, manages multi-touch WhatsApp and email outreach, and is accountable for sales pipeline progression across Egypt, Saudi Arabia, and Italy.',
      a_ar: 'بوبو ليس مجرد بوت ينتظر أن تكتب له سؤالاً؛ إنه عضو فريق ذكي فائق (Super Intelligence) يبادر بالعمل. يمتلك ذاكرة داخلية تحفظ خصوصية عملك، ينقب في الأسواق، يبني قواعد بيانات دقيقة للعملاء، يدير المتابعات عبر واتساب والإيميل، ويدفع الصفقات للأمام باحترافية كاملة.',
      a_it: 'BoBo non è un semplice chatbot reattivo. È una Super Intelligenza (SI) proattiva dotata di memoria interna, capace di svolgere ricerche di mercato complesse, creare database verificati, gestire follow-up multicanale e far progredire le trattative.'
    },
    {
      q_en: 'How was BoBo tested before being made available to clients?',
      q_ar: 'كيف تم اختبار BoBo والتحقق من كفاءته قبل إتاحته للشركات؟',
      q_it: 'Come è stato testato BoBo prima del lancio ufficiale?',
      a_en: 'BoBo underwent six intensive months of internal testing and commercial deployment right inside Medestra. During this period, BoBo handled complex tasks that previously demanded an entire human team, proving unparalleled speed, consistency, and conversion efficiency.',
      a_ar: 'خضع بوبو لـ 6 أشهر كاملة من الاختبار المكثف والتطبيق العملي الحقيقي داخل أروقة Medestra. وأثبت خلالها قدرته على إنجاز مهام معقدة كانت تتطلب جهداً ووقتاً من فريق كامل، محققاً سرعة غير مسبوقة ودقة مذهلة في المتابعة وتحقيق النتائج.',
      a_it: 'BoBo è stato testato per sei mesi all’interno di Medestra, dimostrando la capacità di gestire compiti complessi che avrebbero richiesto un intero team, con standard di efficienza eccezionali.'
    },
    {
      q_en: 'Which industries can benefit from hiring BoBo?',
      q_ar: 'ما هي القطاعات والشركات التي تستفيد من توظيف BoBo؟',
      q_it: 'Quali settori possono beneficiare dell’integrazione di BoBo?',
      a_en: 'BoBo is engineered for high-growth enterprises across Healthcare (clinics, hospital groups, specialized medical centers), Pharmaceuticals and medical supply distributors, E-commerce & Retail, and B2B Corporate Sales organizations operating in Egypt, Saudi Arabia, Italy, and globally.',
      a_ar: 'صُمم BoBo لخدمة المنشآت الطبية (العيادات والمستشفيات)، شركات الأدوية والمستلزمات الطبية، المتاجر الإلكترونية، وشركات مبيعات الـ B2B في مصر والسعودية وإيطاليا والأسواق العالمية الراغبة في تسريع نموها.',
      a_it: 'BoBo è perfetto per la sanità (cliniche, ospedali), il settore farmaceutico, l’e-commerce e le vendite B2B in Italia, Egitto, Arabia Saudita e mercati internazionali.'
    },
    {
      q_en: 'How quickly can BoBo be integrated into our company?',
      q_ar: 'كم يستغرق دمج وتجهيز BoBo للعمل داخل شركتنا؟',
      q_it: 'In quanto tempo può essere integrato BoBo nella nostra azienda?',
      a_en: 'Onboarding is fast and turnkey. Our engineering and marketing teams train BoBo on your company’s ideal customer profile, product catalog, brand voice, and communication rules within just a few days so you start seeing pipeline momentum right away.',
      a_ar: 'عملية التدريب والانضمام سريعة وسلسة؛ يقوم خبراؤنا بتدريب BoBo على منتجاتك، هوية علامتك التجارية، مواصفات عميلك المثالي، وقواعد التواصل الخاصة بك خلال أيام معدودة لتبدأ برؤية النتائج فوراً.',
      a_it: 'L’integrazione è rapida: configuriamo BoBo con i dati della tua azienda, profilo cliente e canali di contatto in pochi giorni.'
    }
  ];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      const summaryText = encodeURIComponent(
        `مرحباً ميديسترا! أود حجز جلسة عمل لتوظيف BoBo لفريقي:\nالشركة: ${formData.companyName}\nالمجال: ${formData.industry}\nالسوق المستهدف: ${formData.targetCountry}\nالهاتف: ${formData.phone}\nملاحظات: ${formData.notes}`
      );
      window.open(`https://wa.me/201130428384?text=${summaryText}`, '_blank');
      setIsModalOpen(false);
      setFormSubmitted(false);
    }, 1200);
  };

  return (
    <div className={`min-h-screen bg-[#f8fafc] text-slate-900 ${isArabic ? 'rtl' : 'ltr'} selection:bg-[#00AEEF]/20 selection:text-slate-900 font-sans`}>
      <Helmet>
        <title>
          {isArabic
            ? 'BoBo Super Intelligence | عضو فريقك الذكي القادم - ميديسترا'
            : isItalian
              ? 'BoBo Super Intelligence | Il Tuo Prossimo Membro del Team SI - Medestra'
              : 'BoBo Super Intelligence | Your Next SI Team Member - Medestra'}
        </title>
        <meta
          name="description"
          content={
            isArabic
              ? 'تعرف على BoBo، الذكاء الفائق (SI) من ميديسترا. عضو فريق ذكي بذاكرة داخلية لاكتشاف العملاء، بناء قواعد البيانات، دعم المبيعات وإغلاق الصفقات في مصر، السعودية، إيطاليا، وأمريكا اللاتينية.'
              : isItalian
                ? 'Scopri BoBo, la Super Intelligenza di Medestra. Trova clienti, costruisce database, gestisce follow-up e chiude vendite in Italia, Egitto, Arabia Saudita e America Latina.'
                : 'Meet BoBo, Medestra’s Super Intelligence (SI). An SI team member with internal memory built to find clients, build smart databases, and close deals in Egypt, Saudi Arabia, Italy, and Latin America.'
          }
        />
        <meta name="keywords" content="BoBo SI, Super Intelligence, Medical Marketing, Sales Automation Egypt, Sales Saudi Arabia, Business Italy, Latin America Healthcare AI, Medestra BoBo" />
        <link rel="canonical" href={`https://medestra.me${localizedPath('/bobo').replace(/\/+$/, '')}/`} />
        <meta property="og:title" content="BoBo Super Intelligence | Your Next SI Team Member - Medestra" />
        <meta property="og:description" content="What if your company had an intelligent team member who could identify new business opportunities, support your sales process, and help you close more deals?" />
        <meta property="og:image" content="https://medestra.me/photos/service-bobo.webp" />
      </Helmet>

      <Navbar />

      {/* Hero Section — Full-Screen 100svh Cinematic Service Hero */}
      <section
        id="hero"
        className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[#0a0f18]"
      >
        {/* Full-Bleed High-Res BoBo Photograph */}
        <div className="absolute inset-0 z-0 pointer-events-none select-none">
          <motion.img
            src="/photos/service-bobo.webp"
            alt="BoBo Super Intelligence — Medestra Healthcare AI Team Member"
            loading="eager"
            fetchPriority="high"
            initial={{ scale: 1.06, opacity: 0.85 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full object-cover object-center"
          />

          {/* Top Scrim for Transparent Integrated Navbar */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(6,10,18,0.62) 0%, rgba(6,10,18,0.18) 20%, rgba(6,10,18,0) 40%)',
            }}
          />

          {/* Directional Editorial Scrim Behind White Typography */}
          <div
            className="absolute inset-0"
            style={{
              background:
                dir === 'rtl'
                  ? 'linear-gradient(270deg, rgba(6,10,18,0.82) 0%, rgba(6,10,18,0.52) 42%, rgba(6,10,18,0.16) 72%, rgba(6,10,18,0.06) 100%)'
                  : 'linear-gradient(90deg, rgba(6,10,18,0.82) 0%, rgba(6,10,18,0.52) 42%, rgba(6,10,18,0.16) 72%, rgba(6,10,18,0.06) 100%)',
            }}
          />

          {/* Subtle Bottom Vignette */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(0deg, rgba(6,10,18,0.78) 0%, rgba(6,10,18,0.22) 26%, rgba(6,10,18,0) 50%)',
            }}
          />
        </div>

        {/* Top Header Clearance */}
        <div className="h-24 sm:h-28 shrink-0" />

        {/* Editorial Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-10 my-auto py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            <div className="lg:col-span-6 text-start">
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.06 }}
                className="text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-white/85"
              >
                {isArabic
                  ? 'MEDESTRA · الذكاء الفائق (SI) · عضو فريقك التنفيذي القادم'
                  : isItalian
                    ? 'MEDESTRA · SUPER INTELLIGENCE (SI) · IL TUO TEAM MEMBER IA'
                    : 'MEDESTRA · SUPER INTELLIGENCE (SI) · YOUR NEXT TEAM MEMBER'}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className={`mt-3 text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4.25rem] font-black text-white uppercase drop-shadow-[0_6px_28px_rgba(0,0,0,0.42)] ${
                  isArabic
                    ? 'leading-[1.18] tracking-normal'
                    : 'leading-[0.98] tracking-[-0.03em]'
                }`}
              >
                BoBo Super Intelligence
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24 }}
                className="mt-5 text-sm sm:text-base md:text-lg text-white/85 leading-relaxed max-w-xl font-normal drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]"
              >
                {isArabic
                  ? 'عضو فريقك الذكي القادم: ينقب عن العملاء المحتملين، يبني قواعد بيانات ذكية، يتابع عبر واتساب والإيميل، ويساعدك في إغلاق المزيد من الصفقات على مدار الساعة.'
                  : isItalian
                    ? 'Il tuo prossimo membro del team intelligente: scopre nuove opportunità, organizza database, automatizza i follow-up e chiude più vendite 24/7.'
                    : 'Your next Super Intelligence team member. Built to discover high-intent leads, structure smart databases, automate WhatsApp & Email follow-ups, and close deals 24/7.'}
              </motion.p>

              {/* Clean Editorial Glass CTA Row */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.34 }}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-white hover:bg-slate-100 text-slate-950 font-bold text-xs sm:text-sm tracking-wide shadow-[0_14px_34px_-8px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200"
                >
                  <span>
                    {isArabic ? 'وظّف BoBo في شركتك الآن' : isItalian ? 'Assumi BoBo Ora' : 'Put BoBo to Work'}
                  </span>
                  {isArabic ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                </a>

                <a
                  href="/Hi I'm BOBO.pdf"
                  download="Hi I'm BOBO.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 rounded-full bg-white/[0.10] hover:bg-white/[0.20] text-white font-bold text-xs sm:text-sm border border-white/35 backdrop-blur-md transition-all duration-200"
                >
                  <Download className="w-4 h-4" />
                  <span>
                    {isArabic ? 'تحميل البرتفليو (PDF)' : isItalian ? 'Portfolio (PDF)' : isSpanish ? 'Portafolio (PDF)' : 'Portfolio (PDF)'}
                  </span>
                </a>

                <button
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 rounded-full bg-white/[0.08] hover:bg-white/[0.18] text-white font-bold text-xs sm:text-sm border border-white/30 backdrop-blur-md transition-all duration-200 cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4 text-[#00AEEF]" />
                  <span>
                    {isArabic ? 'احجز استشارة' : isItalian ? 'Prenota Demo' : 'Request Demo'}
                  </span>
                </button>
              </motion.div>
            </div>

            {/* Right / End: Borderless Frosted-Glass Horizontal Showcase Card (bobo system.png) */}
            <HeroShowcaseCard
              imageSrc="/photos/bobo%20system.png"
              imageAlt={
                isArabic
                  ? 'واجهة منظومة BoBo Super Intelligence للبحث والمتابعة الذاتية'
                  : 'BoBo Super Intelligence Autonomous Operations Console'
              }
              width={1920}
              height={952}
              title={isArabic ? 'BoBo® لوحة الذكاء الفائق المباشرة' : 'BoBo® Super Intelligence Console'}
              subtitle={
                isArabic
                  ? 'تنقيب، قواعد بيانات، ومتابعة عبر واتساب 24/7'
                  : isItalian
                    ? 'Ricerca lead, database e follow-up 24/7'
                    : 'Autonomous Lead Discovery, CRM & 24/7 Outreach'
              }
              buttonLabel={isArabic ? 'احصل على طلب' : isItalian ? 'Richiedi Ora' : 'Request Now'}
              buttonHref={whatsappUrl}
            />
          </div>
        </div>

        {/* Bottom Telemetry Bar */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-10 pb-24 md:pb-10 pt-4">
          <div className="pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <div className="grid grid-cols-3 gap-6 sm:gap-10 max-w-lg">
              <div>
                <div className="text-lg sm:text-2xl font-black text-white leading-tight">24/7</div>
                <div className="text-[10.5px] sm:text-xs text-white/65 font-medium mt-0.5">
                  {isArabic ? 'عمل مستمر' : 'Active SI'}
                </div>
              </div>
              <div>
                <div className="text-lg sm:text-2xl font-black text-white leading-tight">6 Mo</div>
                <div className="text-[10.5px] sm:text-xs text-white/65 font-medium mt-0.5">
                  {isArabic ? 'مختبر داخلياً' : 'Battle-Tested'}
                </div>
              </div>
              <div>
                <div className="text-lg sm:text-2xl font-black text-white leading-tight">4 Regions</div>
                <div className="text-[10.5px] sm:text-xs text-white/65 font-medium mt-0.5">
                  {isArabic ? 'تغطية الأسواق' : 'Egypt · KSA · IT · LATAM'}
                </div>
              </div>
            </div>

            <div className="flex items-baseline gap-1 font-sans tabular-nums self-end" dir="ltr">
              <span className="text-2xl sm:text-3xl font-black text-white tabular-nums">01</span>
              <span className="text-xs sm:text-sm font-semibold text-white/50 tabular-nums">/ 08</span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. ORIGIN STORY / EDITORIAL OVERVIEW (UNIFIED HOME IDENTITY)
      ===================================================================== */}
      <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-[30px] p-6 sm:p-10 md:p-12 border border-slate-200/60 shadow-[0_20px_50px_-14px_rgba(15,23,42,0.07),0_4px_14px_-2px_rgba(15,23,42,0.03)]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 mb-6 border-b border-[#EFEFF1]">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-snug">
                {isArabic
                  ? 'أنا لست مجرد أداة ذكاء اصطناعي أخرى.. أنا عضو حقيقي في فريقك'
                  : isItalian
                    ? 'Non sono un altro strumento di IA. Sono un vero membro del tuo team.'
                    : 'Not Just Another AI Tool — Built to Work Like a Real Team Member'}
              </h2>
              <span className="font-sans tabular-nums text-xs font-bold text-slate-400 shrink-0">
                MEDESTRA · SI 01
              </span>
            </div>

            <p className="text-sm sm:text-base md:text-[17px] text-slate-600 leading-[1.9] mb-6 font-normal">
              {isArabic ? (
                <>
                  تم تزويد BoBo <strong className="text-slate-900 font-bold">بذاكرة داخلية</strong> وقدرة على إدارة المهام المعقدة، وتنظيم المعلومات، وتحسين أدائه باستمرار. بعد <strong className="text-slate-900 font-bold">ستة أشهر كاملة من الاختبار والعمل الفعلي داخل Medestra</strong>، أثبت قدرته على التعامل مع المهام المعقدة التي كانت تتطلب وقتاً وجهداً هائلين من فريق كامل.
                </>
              ) : isItalian ? (
                <>
                  Costruito con una <strong className="text-slate-900 font-bold">memoria interna</strong> e la capacità di gestire compiti complessi, organizzare informazioni e migliorare costantemente le prestazioni. Dopo <strong className="text-slate-900 font-bold">sei mesi di rigorosi test all’interno di Medestra</strong>, ha dimostrato di poter svolgere attività che normalmente richiederebbero un intero team.
                </>
              ) : (
                <>
                  BoBo is built to work like a real team member, with <strong className="text-slate-900 font-bold">internal memory</strong> and the ability to handle complex tasks, organize information, and continuously improve performance. After <strong className="text-slate-900 font-bold">six months of testing inside Medestra</strong>, BoBo demonstrated its ability to execute complex workflows that typically require significant time and effort from an entire team.
                </>
              )}
            </p>

            <div className="p-5 sm:p-6 rounded-[22px] bg-[#F5F6F7] border border-slate-200/70 text-slate-800 font-semibold text-sm sm:text-base mb-8">
              {isArabic
                ? '«أنت تضع الرؤية والأهداف.. وBoBo يقدم الذكاء والتنفيذ لمساعدتك في المضي قُدماً بسرعة غير مسبوقة.»'
                : isItalian
                  ? '«Tu porti la visione. BoBo porta l’intelligenza e l’esecuzione per aiutarti a crescere.»'
                  : '“You bring the vision. BoBo brings the intelligence and execution to help you move forward.”'}
            </div>

            {/* 3 Clean Metric Tiles */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[#EFEFF1]">
              <div className="p-5 rounded-[22px] bg-[#F5F6F7] border border-slate-200/60">
                <div className="text-2xl sm:text-3xl font-black text-[#171717] mb-1">
                  6+ {isArabic ? 'أشهر' : 'Months'}
                </div>
                <div className="text-xs sm:text-sm text-slate-500 font-medium">
                  {isArabic ? 'اختبار وتحقق فعلي داخل ميديسترا' : 'Battle-tested inside Medestra'}
                </div>
              </div>
              <div className="p-5 rounded-[22px] bg-[#F5F6F7] border border-slate-200/60">
                <div className="text-2xl sm:text-3xl font-black text-[#171717] mb-1">
                  4 {isArabic ? 'أسواق' : 'Regions'}
                </div>
                <div className="text-xs sm:text-sm text-slate-500 font-medium">
                  {isArabic
                    ? 'مصر • السعودية • إيطاليا • أمريكا اللاتينية'
                    : isItalian
                      ? 'Egitto • Arabia Saudita • Italia • America Latina'
                      : 'Egypt • Saudi Arabia • Italy • Latin America'}
                </div>
              </div>
              <div className="p-5 rounded-[22px] bg-[#F5F6F7] border border-slate-200/60">
                <div className="text-2xl sm:text-3xl font-black text-[#171717] mb-1">24/7</div>
                <div className="text-xs sm:text-sm text-slate-500 font-medium">
                  {isArabic ? 'عمل ومتابعة بلا انقطاع' : 'Always Active Sales Pipeline'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. THE 7 SUPERPOWERS (UNIFIED APPLE-STYLE WHITE CARDS)
      ===================================================================== */}
      <section id="superpowers" className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10 max-w-3xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-3">
              {isArabic
                ? 'كيف يساعد BoBo شركتك على النمو السريع؟'
                : isItalian
                  ? 'Come BoBo Aiuta la Tua Azienda a Crescere'
                  : 'How BoBo Helps Your Business Grow'}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              {isArabic
                ? 'قدرات تنفيذية مدمجة مصممة خصيصاً للتعامل مع تحديات المبيعات، استقطاب العملاء، وأتمتة المتابعات باحترافية.'
                : isItalian
                  ? 'Capacità esecutive progettate per affrontare le sfide di vendita e acquisizione clienti.'
                  : 'Integrated execution capabilities engineered to solve sales bottlenecks, prospect discovery, and automated follow-ups.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {superpowers.map((power, idx) => {
              const Icon = power.icon;
              const accent = CALM_ACCENTS[idx % CALM_ACCENTS.length];
              return (
                <motion.div
                  key={power.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.04, duration: 0.45, ease: CINEMATIC_EASE }}
                  className="bg-white rounded-[26px] p-6 border border-slate-200/60 shadow-[0_18px_42px_-14px_rgba(15,23,42,0.06),0_4px_12px_-2px_rgba(15,23,42,0.03)] hover:-translate-y-1 hover:shadow-[0_24px_52px_-14px_rgba(15,23,42,0.11)] transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div
                        className="w-12 h-12 rounded-[16px] bg-[#F5F6F7] flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
                        style={{ color: accent }}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="font-sans tabular-nums text-xs font-bold text-slate-300">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-[#171717] mb-2 leading-snug group-hover:text-[#0284c7] transition-colors">
                      {isArabic ? power.title_ar : isItalian ? power.title_it : power.title_en}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mb-5 font-normal">
                      {isArabic ? power.desc_ar : isItalian ? power.desc_it : power.desc_en}
                    </p>
                  </div>

                  <div>
                    <div className="h-px w-full bg-[#EFEFF1] mb-3.5" />
                    <div className="flex items-start gap-2.5 text-xs font-semibold text-slate-700 bg-[#F5F6F7] p-3 rounded-[14px]">
                      <CheckCircle2 className="w-4 h-4 text-[#6DB35B] shrink-0 mt-0.5" />
                      <span>{isArabic ? power.benefit_ar : isItalian ? power.benefit_it : power.benefit_en}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. INDUSTRIES SECTION (CALM WHITE GRID)
      ===================================================================== */}
      <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70 bg-white/60">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10 max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-3">
              {isArabic
                ? 'سواء كنت في الرعاية الصحية، الأدوية، أو مبيعات الشركات'
                : isItalian
                  ? 'Sanità, Farmaceutico, Retail o Vendite B2B'
                  : 'Built for Healthcare, Pharma, Retail & B2B Sales'}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              {isArabic
                ? 'تم تدريب BoBo على التعامل مع متطلبات الأعمال المتقدمة في مختلف القطاعات بكفاءة تامة.'
                : 'BoBo is trained to streamline operations and unlock high-ticket growth across healthcare and enterprise sectors.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Stethoscope,
                accent: '#3B97DD',
                title: isArabic ? 'الرعاية الصحية والعيادات' : 'Healthcare & Clinics',
                desc: isArabic
                  ? 'متابعة استفسارات المرضى، زيادة تأكيد الحجوزات، والتواصل مع الأطباء والمراكز المتخصصة.'
                  : 'Patient inquiry nurturing, appointment confirmation, and physician referral networking.',
              },
              {
                icon: Building2,
                accent: '#6DB35B',
                title: isArabic ? 'شركات الأدوية والمستلزمات' : 'Pharmaceuticals & Supplies',
                desc: isArabic
                  ? 'بناء قواعد بيانات الصيدليات والموزعين في مصر والسعودية وإيطاليا، وتنسيق أوامر التوريد.'
                  : 'Structuring verified pharmacy and distributor directories across Egypt, KSA, Italy & LATAM.',
              },
              {
                icon: ShoppingBag,
                accent: '#DFA93D',
                title: isArabic ? 'التجارة الإلكترونية والتجزئة' : 'Retail & E-Commerce',
                desc: isArabic
                  ? 'استرجاع السلات المتروكة، إرسال عروض الواتساب المخصصة، ورفع تكرار عمليات الشراء.'
                  : 'Cart recovery automation, personalized WhatsApp campaigns, and repeat customer retention.',
              },
              {
                icon: Briefcase,
                accent: '#4F72A8',
                title: isArabic ? 'مبيعات الـ B2B والشركات' : 'B2B Corporate Sales',
                desc: isArabic
                  ? 'التنقيب عن صُنّاع القرار، إرسال خطابات العروض المبدئية، ودعم المبيعات حتى توقيع العقد.'
                  : 'Prospecting high-level decision makers, personalized proposal delivery, and pipeline acceleration.',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-[24px] p-6 border border-slate-200/60 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.05)] hover:-translate-y-1 transition-all duration-300"
                >
                  <div
                    className="w-12 h-12 rounded-[16px] bg-[#F5F6F7] flex items-center justify-center mb-4"
                    style={{ color: item.accent }}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-[#171717] mb-2">{item.title}</h3>
                  <p className="text-xs sm:text-[13px] text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. COMPARISON: BOBO VS CHAT BOT (UNIFIED EDITORIAL TABLE)
      ===================================================================== */}
      <section id="comparison" className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight mb-3">
              BOBO <span className="text-[#0284c7]">vs</span> Chat bot
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {isArabic
                ? 'روبوتات الدردشة تكتفي بالرد على الأسئلة السطحية.. أما BoBo فهو عضو فريق متكامل يستهدف العملاء، يبني قواعد البيانات، ويغلق الصفقات باستقلالية تامة.'
                : isItalian
                  ? 'I chatbot si limitano a rispondere alle domande. BoBo è un membro attivo che genera lead, crea database e chiude trattative in piena autonomia.'
                  : 'Chatbots merely answer questions. BoBo executes complex workflows, generates qualified leads, builds verified databases, and drives sales autonomously.'}
            </p>

            {/* Clean Segmented Switcher */}
            <div className="inline-flex items-center gap-1.5 p-1.5 rounded-full bg-white border border-slate-200/80 shadow-xs mt-7">
              <button
                type="button"
                onClick={() => setComparisonTab('interactive')}
                className={`py-2 px-5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  comparisonTab === 'interactive'
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {isArabic ? 'الجدول التفاعلي' : isItalian ? 'Tabella Interattiva' : 'Interactive View'}
              </button>
              <button
                type="button"
                onClick={() => setComparisonTab('infographic')}
                className={`py-2 px-5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  comparisonTab === 'infographic'
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {isArabic ? 'بوستر الإنفوجرافيك' : isItalian ? 'Poster Infografica' : 'Original Infographic'}
              </button>
            </div>
          </div>

          {/* TAB 1: Interactive Table */}
          {comparisonTab === 'interactive' && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="bg-white rounded-[30px] p-4 sm:p-8 border border-slate-200/60 shadow-[0_20px_50px_-14px_rgba(15,23,42,0.07),0_4px_14px_-2px_rgba(15,23,42,0.03)]"
            >
              {/* Table Header */}
              <div className="grid grid-cols-12 gap-3 sm:gap-5 pb-5 border-b border-[#EFEFF1] items-center">
                <div className="col-span-4 text-start px-2">
                  <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-slate-400">
                    {isArabic ? 'المعيار / الوظيفة' : isItalian ? 'Caratteristica' : 'Capability'}
                  </span>
                </div>

                <div className="col-span-4">
                  <div className="bg-[#EFF7FD] border border-[#00AEEF]/25 rounded-[20px] p-2.5 sm:p-3.5 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3">
                    <img
                      src="/photos/service-bobo.webp"
                      alt="BoBo Super Intelligence"
                      className="w-9 h-9 sm:w-11 sm:h-11 rounded-full object-cover border-2 border-white shadow-xs shrink-0"
                    />
                    <div className="text-center sm:text-start">
                      <span className="block text-sm sm:text-lg font-black text-slate-900 leading-tight">BOBO</span>
                      <span className="hidden sm:block text-[10px] font-bold text-[#0284c7] uppercase tracking-wider">
                        Super Intelligence
                      </span>
                    </div>
                  </div>
                </div>

                <div className="col-span-4">
                  <div className="bg-[#F5F6F7] border border-slate-200/70 rounded-[20px] p-2.5 sm:p-3.5 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3">
                    <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white p-1 flex items-center justify-center border border-slate-200 shrink-0">
                      <RobotHeadIcon className="w-7 h-7 sm:w-8 sm:h-8" />
                    </div>
                    <div className="text-center sm:text-start">
                      <span className="block text-sm sm:text-lg font-black text-slate-700 leading-tight">Chat bot</span>
                      <span className="hidden sm:block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        Standard AI
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Rows */}
              <div className="divide-y divide-[#EFEFF1]">
                {comparisonRows.map((row) => (
                  <div
                    key={row.id}
                    className="grid grid-cols-12 gap-3 sm:gap-5 py-4 sm:py-5 items-center hover:bg-slate-50/70 transition-colors rounded-xl px-1 sm:px-2"
                  >
                    <div className="col-span-4 text-start">
                      <span className="block font-bold text-xs sm:text-base text-[#171717] leading-snug">
                        {isArabic ? row.title_ar : isItalian ? row.title_it : row.title_en}
                      </span>
                      {isArabic && (
                        <span className="hidden sm:block text-xs text-slate-400 mt-0.5">
                          {row.title_en}
                        </span>
                      )}
                    </div>

                    <div className="col-span-4 flex flex-col items-center justify-center text-center">
                      {row.bobo_type === 'text' ? (
                        <div className="px-3 py-2 rounded-[14px] bg-[#6DB35B]/10 text-[#2e6b21]">
                          <span className="block font-bold text-[11px] sm:text-sm leading-snug">
                            {isArabic ? row.bobo_text_ar : isItalian ? row.bobo_text_it : row.bobo_text_en}
                          </span>
                        </div>
                      ) : (
                        <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#6DB35B]/15 text-[#3c872b] flex items-center justify-center">
                          <Check className="w-5 h-5 sm:w-6 sm:h-6 stroke-[3]" />
                        </div>
                      )}
                    </div>

                    <div className="col-span-4 flex flex-col items-center justify-center text-center">
                      {row.chatbot_type === 'text' ? (
                        <div className="px-3 py-2 rounded-[14px] bg-[#E06D63]/10 text-[#9c3228]">
                          <span className="block font-bold text-[11px] sm:text-sm leading-snug">
                            {isArabic ? row.chatbot_text_ar : isItalian ? row.chatbot_text_it : row.chatbot_text_en}
                          </span>
                        </div>
                      ) : (
                        <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#E06D63]/15 text-[#c0483d] flex items-center justify-center">
                          <X className="w-5 h-5 sm:w-6 sm:h-6 stroke-[3]" />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="mt-5 pt-4 border-t border-[#EFEFF1] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
                <span className="font-semibold">Medestra® Super Intelligence (SI)</span>
                <button
                  type="button"
                  onClick={() => setIsComparisonModalOpen(true)}
                  className="inline-flex items-center gap-1.5 text-[#0284c7] hover:underline font-bold cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>{isArabic ? 'عرض البوستر الكامل عالي الدقة' : 'View Full-size Poster'}</span>
                </button>
              </div>
            </motion.div>
          )}

          {/* TAB 2: Infographic Poster */}
          {comparisonTab === 'infographic' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="max-w-4xl mx-auto"
            >
              <div
                className="relative rounded-[28px] overflow-hidden border border-slate-200/80 shadow-[0_20px_50px_-14px_rgba(15,23,42,0.12)] bg-white p-2 group cursor-pointer"
                onClick={() => setIsComparisonModalOpen(true)}
              >
                <img
                  src={comparisonImg}
                  alt="BOBO vs Chat bot - Medestra Infographic"
                  className="w-full h-auto object-contain rounded-[22px] transition-transform duration-500 group-hover:scale-[1.01]"
                />
                <div className="absolute inset-0 bg-slate-950/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none rounded-[28px]">
                  <div className="px-5 py-2.5 rounded-full bg-white text-slate-900 font-bold text-xs sm:text-sm flex items-center gap-2 shadow-xl">
                    <Maximize2 className="w-4 h-4 text-[#0284c7]" />
                    <span>{isArabic ? 'اضغط لتكبير البوستر بالكامل' : 'Click to enlarge'}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 px-2">
                <span>All Rights Reserved Medestra®</span>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setIsComparisonModalOpen(true)}
                    className="inline-flex items-center gap-1.5 text-[#0284c7] hover:underline font-bold cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>{isArabic ? 'تكبير الشاشة' : 'Fullscreen'}</span>
                  </button>
                  <a
                    href="/photos/bobo-vs-chatbot.webp"
                    download="BOBO-vs-Chatbot-Medestra.webp"
                    className="inline-flex items-center gap-1.5 text-[#0284c7] hover:underline font-bold"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{isArabic ? 'تحميل الصورة' : 'Download Poster'}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* =====================================================================
          6. 2027 PRICING SECTION (UNIFIED EDITORIAL CARDS)
      ===================================================================== */}
      <section id="pricing" className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70 bg-white/60">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 mb-3 tracking-tight">
              2027 Pricing
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {isArabic
                ? 'استثمر في عضو فريق ذكي يعمل على مدار الساعة ليضاعف أرباحك وعملاءك، بأسعار واضحة ومباشرة وبدون أي رسوم خفية.'
                : isItalian
                  ? 'Investi in BoBo come membro autonomo del tuo team commerciale: trasparente, scalabile e progettato per massimizzare il ROI.'
                  : 'Invest in BoBo as your autonomous SI team member — clear, scalable pricing with zero hidden fees.'}
            </p>
          </div>

          <div className="space-y-5 max-w-5xl mx-auto">
            {/* Tier 1: Annual Subscription */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, ease: CINEMATIC_EASE }}
              className="bg-white rounded-[28px] p-6 sm:p-8 border border-[#00AEEF]/30 shadow-[0_20px_50px_-14px_rgba(15,23,42,0.08)]"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-4 text-center md:text-start order-2 md:order-1">
                  <h3 className="text-xl sm:text-2xl font-black text-[#171717] mb-1 tracking-tight">
                    Annual Subscription
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 font-medium">
                    Including WhatsApp & Email
                  </p>
                </div>

                <div className="md:col-span-4 flex justify-center order-1 md:order-2">
                  <div className="w-full max-w-[260px] py-4 px-6 rounded-[22px] bg-slate-950 text-white text-center shadow-[0_14px_32px_-10px_rgba(15,23,42,0.4)]">
                    <div className="text-2xl sm:text-3xl font-black tracking-tight">5,999 SAR</div>
                    <div className="text-[11px] font-bold text-[#00AEEF] uppercase tracking-widest mt-0.5">
                      Annually
                    </div>
                  </div>
                </div>

                <div className="md:col-span-4 text-center md:text-end order-3">
                  <h3 className="text-xl sm:text-2xl font-black text-[#171717] mb-1">
                    الاشتراك السنوي
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 font-medium">
                    يشمل ربط الواتساب والبريد الإلكتروني
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#EFEFF1] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs sm:text-sm text-slate-600 font-medium">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#6DB35B] shrink-0" />
                    {isArabic ? 'ذاكرة داخلية مخصصة لشركتك' : 'Dedicated Internal SI Memory'}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#6DB35B] shrink-0" />
                    {isArabic ? 'ربط رسمي للواتساب والإيميل' : 'Full WhatsApp & Email Connection'}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#6DB35B] shrink-0" />
                    {isArabic ? 'تنقيب عن العملاء ومتابعة الصفقات' : 'Lead Discovery & Deal Nurturing'}
                  </span>
                </div>

                <a
                  href={`https://wa.me/201130428384?text=${encodeURIComponent(
                    isArabic
                      ? 'مرحباً ميديسترا، أود الاشتراك في باقة BoBo (الاشتراك السنوي - 5999 ريال سعودي)'
                      : 'Hello Medestra, I would like to subscribe to BoBo Annual subscription plan (5999 SAR)'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 rounded-full bg-slate-900 hover:bg-[#00AEEF] text-white font-bold text-xs sm:text-sm transition-colors shrink-0"
                >
                  {isArabic ? 'اشترك في الباقة السنوية' : 'Subscribe to Annual Plan'}
                </a>
              </div>
            </motion.div>

            {/* Tier 2: Additional Integration */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.06, ease: CINEMATIC_EASE }}
              className="bg-white rounded-[28px] p-6 sm:p-8 border border-slate-200/70 shadow-[0_14px_38px_-14px_rgba(15,23,42,0.06)]"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-4 text-center md:text-start order-2 md:order-1">
                  <h3 className="text-xl sm:text-2xl font-black text-[#171717] mb-1 tracking-tight">
                    Additional Integration
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 font-medium">
                    For any CRM, ERP or Store platform
                  </p>
                </div>

                <div className="md:col-span-4 flex justify-center order-1 md:order-2">
                  <div className="w-full max-w-[260px] py-4 px-6 rounded-[22px] bg-[#F5F6F7] border border-slate-200/80 text-center">
                    <div className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">499 SAR</div>
                    <div className="text-[11px] font-bold text-[#0284c7] uppercase tracking-wider mt-0.5">
                      Per Platform
                    </div>
                  </div>
                </div>

                <div className="md:col-span-4 text-center md:text-end order-3">
                  <h3 className="text-xl sm:text-2xl font-black text-[#171717] mb-1">
                    الربط الإضافي لأي منصة
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 font-medium">
                    ربط مع أنظمة CRM والمتاجر الإلكترونية
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#EFEFF1] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs sm:text-sm text-slate-600 font-medium">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#6DB35B] shrink-0" />
                    {isArabic ? 'ربط مباشر عبر Webhooks & API' : 'Direct API & Webhook Connectors'}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#6DB35B] shrink-0" />
                    {isArabic ? 'مزامنة لحظية للبيانات بدون تأخير' : 'Real-time Synchronous Data Sync'}
                  </span>
                </div>

                <a
                  href={`https://wa.me/201130428384?text=${encodeURIComponent(
                    isArabic
                      ? 'مرحباً ميديسترا، أود طلب ربط إضافي لمنصة مع BoBo (499 ريال سعودي لكل منصة)'
                      : 'Hello Medestra, I would like to request an Additional Platform Integration for BoBo (499 SAR per platform)'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 rounded-full bg-slate-900 hover:bg-[#00AEEF] text-white font-bold text-xs sm:text-sm transition-colors shrink-0"
                >
                  {isArabic ? 'طلب ربط منصة' : 'Request Integration'}
                </a>
              </div>
            </motion.div>

            {/* Tier 3: Marketing Campaigns */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.12, ease: CINEMATIC_EASE }}
              className="bg-white rounded-[28px] p-6 sm:p-8 border border-slate-200/70 shadow-[0_14px_38px_-14px_rgba(15,23,42,0.06)]"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-4 text-center md:text-start order-2 md:order-1">
                  <h3 className="text-xl sm:text-2xl font-black text-[#171717] mb-1 tracking-tight">
                    Marketing Campaigns
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 font-medium">
                    Per 1,000 Targeted Messages
                  </p>
                </div>

                <div className="md:col-span-4 flex justify-center order-1 md:order-2">
                  <div className="w-full max-w-[260px] py-4 px-6 rounded-[22px] bg-[#F5F6F7] border border-slate-200/80 text-center">
                    <div className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">399 SAR</div>
                    <div className="text-[11px] font-bold text-[#0284c7] uppercase tracking-wider mt-0.5">
                      Per 1,000 Messages
                    </div>
                  </div>
                </div>

                <div className="md:col-span-4 text-center md:text-end order-3">
                  <h3 className="text-xl sm:text-2xl font-black text-[#171717] mb-1">
                    الحملات التسويقية
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 font-medium">
                    لكل 1,000 رسالة مستهدفة
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#EFEFF1] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs sm:text-sm text-slate-600 font-medium">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#6DB35B] shrink-0" />
                    {isArabic ? 'إرسال ذكي ومخصص دون حظر' : 'High-Deliverability Smart Outreach'}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#6DB35B] shrink-0" />
                    {isArabic ? 'متابعة تفاعلية آلية للردود' : 'Automated Response Nurture Pipeline'}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#6DB35B] shrink-0" />
                    {isArabic ? 'تقارير أداء وتحويل تفصيلية' : 'Conversion Analytics'}
                  </span>
                </div>

                <a
                  href={`https://wa.me/201130428384?text=${encodeURIComponent(
                    isArabic
                      ? 'مرحباً ميديسترا، أود طلب باقة الحملات التسويقية مع BoBo (399 ريال سعودي لكل 1000 رسالة)'
                      : 'Hello Medestra, I would like to order BoBo Marketing Campaign pack (399 SAR per 1,000 messages)'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 rounded-full bg-slate-900 hover:bg-[#00AEEF] text-white font-bold text-xs sm:text-sm transition-colors shrink-0"
                >
                  {isArabic ? 'طلب باقة حملات' : 'Order Campaign Pack'}
                </a>
              </div>
            </motion.div>
          </div>

          {/* Custom Enterprise Card */}
          <div className="mt-8 bg-white rounded-[28px] p-6 sm:p-8 border border-slate-200/70 shadow-[0_14px_38px_-14px_rgba(15,23,42,0.06)] text-center max-w-3xl mx-auto">
            <h4 className="text-xl sm:text-2xl font-black text-slate-900 mb-2">
              {isArabic ? 'هل تحتاج إلى باقة مخصصة لمنشأتك الطبية أو شركتك؟' : 'Need a Custom Enterprise Setup?'}
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 mb-6 leading-relaxed">
              {isArabic
                ? 'فريقنا جاهز لتصميم خطة متكاملة تشمل تدريب BoBo على بيانات عيادتك، منتجاتك، وتكامل أنظمتك بالكامل.'
                : 'Our team can design a tailored rollout integrating BoBo with your internal databases, CRM, and clinic operations.'}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-slate-900 hover:bg-[#00AEEF] text-white font-bold text-xs sm:text-sm transition-colors"
              >
                <span>{isArabic ? 'تحدث مع مستشار الأعمال عبر واتساب' : 'Talk to Business Advisor'}</span>
                {isArabic ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </a>
              <button
                onClick={() => setIsModalOpen(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#F5F6F7] hover:bg-slate-200 text-slate-800 font-bold text-xs sm:text-sm border border-slate-200 transition-colors cursor-pointer"
              >
                <PhoneCall className="w-4 h-4 text-[#0284c7]" />
                <span>{isArabic ? 'حجز جلسة استشارية مخصصة' : 'Book Custom Consultation'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. FAQs (EXACT UNIFIED ACCORDION STYLE)
      ===================================================================== */}
      <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-2">
              {isArabic ? 'الأسئلة الشائعة حول BoBo' : isItalian ? 'Domande Frequenti su BoBo' : 'Frequently Asked Questions about BoBo'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              {isArabic ? 'كل ما تحتاج معرفته قبل انضمام BoBo إلى فريقك' : 'Everything you need to know before putting BoBo to work.'}
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, fidx) => {
              const isOpen = expandedFaq === fidx;
              return (
                <div
                  key={fidx}
                  className="bg-white rounded-[22px] border border-slate-200/70 shadow-[0_8px_24px_-12px_rgba(15,23,42,0.05)] overflow-hidden transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedFaq(isOpen ? null : fidx)}
                    className="w-full px-6 py-5 text-start flex items-center justify-between gap-4 cursor-pointer group"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#171717] group-hover:text-[#0284c7] transition-colors">
                      {isArabic ? faq.q_ar : isItalian ? faq.q_it : faq.q_en}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                        isOpen
                          ? 'bg-slate-900 text-white rotate-180'
                          : 'bg-[#F5F6F7] text-slate-500'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 pt-2 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-[#EFEFF1]">
                          {isArabic ? faq.a_ar : isItalian ? faq.a_it : faq.a_en}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. CINEMATIC PHOTO-BACKED FINAL CTA BANNER (MATCHES HOME & SERVICE LANDINGS)
      ===================================================================== */}
      <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="relative rounded-[32px] overflow-hidden bg-[#0a0f18] p-8 sm:p-12 md:p-14 shadow-[0_24px_60px_-16px_rgba(15,23,42,0.22)]">
            <img
              src="/photos/service-bobo.webp"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover opacity-40"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(135deg, rgba(6,10,18,0.92) 0%, rgba(6,10,18,0.72) 55%, rgba(6,10,18,0.86) 100%)',
              }}
            />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-xl text-start">
                <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight tracking-tight">
                  {isArabic
                    ? 'جاهز لتوظيف BoBo في شركتك؟'
                    : isItalian
                      ? 'Pronto a Mettere al Lavoro BoBo?'
                      : 'Ready to Put BoBo to Work?'}
                </h2>
                <p className="text-sm sm:text-base text-white/75 mt-3 leading-relaxed">
                  {isArabic
                    ? 'دعنا نتحدث حول كيف يمكن لـ BoBo مساعدة شركتك على النمو السريع، مضاعفة الإنتاجية، واستقطاب المزيد من العملاء في مصر، السعودية، إيطاليا، وأمريكا اللاتينية.'
                    : isItalian
                      ? 'Parliamo di come BoBo può aiutare la tua azienda a crescere, migliorare la produttività e vincere più clienti.'
                      : 'Let’s discuss how BoBo can accelerate your healthcare or enterprise pipeline across Egypt, Saudi Arabia, Italy, and Latin America.'}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-5 text-xs text-white/65 font-medium">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#6DB35B]" />
                    {isArabic ? 'سرية بيانات مشددة' : 'Confidential Data Protection'}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Zap className="w-4 h-4 text-[#00AEEF]" />
                    {isArabic ? 'بدء العمل خلال أيام' : 'Fast Turnkey Onboarding'}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-slate-100 text-slate-950 font-bold text-sm px-7 py-4 rounded-full shadow-xl hover:-translate-y-0.5 active:scale-[0.98] transition-all"
                >
                  <span>
                    {isArabic ? 'تحدث معنا على واتساب' : isItalian ? 'Parla su WhatsApp' : 'Talk on WhatsApp'}
                  </span>
                  {isArabic ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                </a>

                <button
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/[0.10] hover:bg-white/[0.20] text-white font-bold text-sm border border-white/30 backdrop-blur-md transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4 text-[#00AEEF]" />
                  <span>
                    {isArabic ? 'طلب خطة عمل مخصصة' : isItalian ? 'Richiedi Proposta' : 'Request Action Plan'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-lg rounded-[28px] bg-white p-6 sm:p-8 shadow-2xl border border-slate-200/80 relative text-start overflow-hidden"
            >
              <div className="flex items-center justify-between mb-6 border-b border-[#EFEFF1] pb-4">
                <div className="flex items-center gap-3">
                  <img
                    src="/photos/service-bobo.webp"
                    alt="BoBo"
                    className="w-10 h-10 rounded-full object-cover border border-slate-200"
                  />
                  <div>
                    <h3 className="text-lg font-black text-slate-900">
                      {isArabic ? 'طلب انضمام BoBo لشركتك' : 'Request BoBo Integration'}
                    </h3>
                    <p className="text-xs text-slate-500">Medestra Super Intelligence Consultation</p>
                  </div>
                </div>

                <button
                  onClick={() => setIsModalOpen(false)}
                  className="w-8 h-8 rounded-full bg-[#F5F6F7] hover:bg-slate-200 text-slate-600 flex items-center justify-center text-sm font-bold cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {formSubmitted ? (
                <div className="py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-[#6DB35B]/15 text-[#3c872b] flex items-center justify-center mx-auto mb-4">
                    <Check className="w-8 h-8 stroke-[3]" />
                  </div>
                  <h4 className="text-xl font-black text-slate-900 mb-2">
                    {isArabic ? 'جاري فتح المحادثة على واتساب...' : 'Connecting to WhatsApp...'}
                  </h4>
                  <p className="text-sm text-slate-600">
                    {isArabic ? 'تم تجهيز تفاصيل طلبك وسيتم توجيهك فوراً للتحدث مع فريقنا.' : 'Redirecting to our team.'}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {isArabic ? 'اسم الشركة / المنشأة الطبية' : 'Company or Clinic Name'}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={isArabic ? 'مثال: مجمع عيادات النور' : 'e.g. Al Noor Medical Center'}
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#00AEEF] focus:ring-2 focus:ring-[#00AEEF]/20 outline-none text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        {isArabic ? 'مجال العمل' : 'Industry'}
                      </label>
                      <select
                        value={formData.industry}
                        onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:border-[#00AEEF] outline-none text-sm bg-white"
                      >
                        <option value="healthcare">{isArabic ? 'رعاية صحية وعيادات' : 'Healthcare & Clinics'}</option>
                        <option value="pharma">{isArabic ? 'أدوية ومستلزمات طبية' : 'Pharma & Supplies'}</option>
                        <option value="retail">{isArabic ? 'تجارة إلكترونية وتجزئة' : 'E-Commerce / Retail'}</option>
                        <option value="b2b">{isArabic ? 'مبيعات B2B وشركات' : 'B2B Sales'}</option>
                        <option value="other">{isArabic ? 'قطاع آخر' : 'Other'}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        {isArabic ? 'السوق المستهدف' : 'Target Market'}
                      </label>
                      <select
                        value={formData.targetCountry}
                        onChange={(e) => setFormData({ ...formData, targetCountry: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:border-[#00AEEF] outline-none text-sm bg-white"
                      >
                        <option value="egypt">{isArabic ? 'مصر (Egypt)' : 'Egypt'}</option>
                        <option value="ksa">{isArabic ? 'السعودية (KSA)' : 'Saudi Arabia'}</option>
                        <option value="italy">{isArabic ? 'إيطاليا (Italy)' : 'Italy'}</option>
                        <option value="latam">{isArabic ? 'أمريكا اللاتينية (Latin America)' : 'Latin America'}</option>
                        <option value="multi">{isArabic ? 'الكل / أسواق متعددة' : 'Multiple Markets'}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {isArabic ? 'رقم الهاتف / واتساب للتواصل' : 'WhatsApp / Phone Number'}
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+20... / +966... / +39..."
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#00AEEF] focus:ring-2 focus:ring-[#00AEEF]/20 outline-none text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      {isArabic ? 'أي أهداف أو مهام ترغب أن يركز عليها BoBo؟' : 'Primary Goals for BoBo'}
                    </label>
                    <textarea
                      rows={2}
                      placeholder={isArabic ? 'مثال: جلب عملاء جدد للعيادة، متابعة الواتساب، بناء قاعدة بيانات...' : 'e.g. Lead generation, WhatsApp follow-ups...'}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full px-4 py-2 rounded-xl border border-slate-300 focus:border-[#00AEEF] outline-none text-sm"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-full bg-slate-900 hover:bg-[#00AEEF] text-white font-bold text-sm shadow-md transition-colors cursor-pointer"
                    >
                      {isArabic ? 'تأكيد وحجز الجلسة الآن' : 'Confirm & Book Session'}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Fullscreen Lightbox Modal for BoBo vs Chatbot Infographic */}
      <AnimatePresence>
        {isComparisonModalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md"
            onClick={() => setIsComparisonModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full bg-slate-950 rounded-[28px] p-3 sm:p-5 border border-white/15 shadow-2xl flex flex-col items-center"
            >
              <button
                type="button"
                onClick={() => setIsComparisonModalOpen(false)}
                className="absolute -top-3 -right-3 sm:top-3 sm:right-3 z-20 w-10 h-10 rounded-full bg-white text-slate-900 flex items-center justify-center shadow-xl hover:bg-[#00AEEF] hover:text-white transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5 stroke-[2.5]" />
              </button>

              <img
                src={comparisonImg}
                alt="BOBO vs Chat bot - Medestra"
                className="w-full max-h-[80vh] object-contain rounded-2xl select-none"
              />

              <div className="mt-3 w-full flex flex-col sm:flex-row items-center justify-between gap-2 px-2 text-xs sm:text-sm text-slate-300 font-medium">
                <span>Medestra® Super Intelligence (SI) • BOBO vs Chat bot</span>
                <a
                  href="/photos/bobo-vs-chatbot.webp"
                  download="BOBO-vs-Chatbot-Medestra.webp"
                  className="inline-flex items-center gap-1.5 text-[#00AEEF] hover:underline font-bold transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>{isArabic ? 'تحميل الصورة عالية الدقة' : 'Download High-Res Poster'}</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
