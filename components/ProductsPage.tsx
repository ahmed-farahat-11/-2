import React, { useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import {
  MonitorSmartphone,
  ShoppingCart,
  Users,
  Calculator,
  BarChart3,
  LayoutDashboard,
  Building2,
  Warehouse,
  Clock,
  ScanBarcode,
  ShieldCheck,
  Stethoscope,
  Store,
  HeartPulse,
  Truck,
  Link2,
  Settings,
  UserCheck,
  Check,
  ArrowRight,
  ArrowLeft,
  ArrowDown,
  MessageCircle,
  Download,
  PhoneCall,
} from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import HeroShowcaseCard from './HeroShowcaseCard';
import { useLanguage } from '../LanguageContext';

const CALM_ACCENTS = ['#3B97DD', '#E06D63', '#6DB35B', '#DFA93D', '#4F72A8', '#469E9B'];
const CINEMATIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const content = {
  ar: {
    hero: {
      eyebrow: 'MEDESTRA · نظام ERP و POS متكامل للصيدليات',
      title: 'MEPOS SYSTEM',
      desc: 'نظام ERP و POS متكامل طورته ميديسترا لإدارة الصيدليات الفردية وسلاسل الصيدليات والمستودعات الدوائية في مصر والسعودية وإيطاليا وأمريكا اللاتينية — يجمع بين نقطة البيع السريعة، المخزون، الموارد البشرية، الحسابات، وإدارة العملاء في منصة واحدة.',
    },
    vision: {
      title: 'رؤية نظام MEPOS',
      desc: 'أن يكون MEPOS أفضل نظام لإدارة الصيدليات وسلاسل الصيدليات في الشرق الأوسط وأفريقيا وأوروبا؛ يقدم تجربة سهلة، سريعة، وآمنة تساعد أصحاب الصيدليات على مضاعفة الأرباح وتقليل الفاقد والأخطاء البشرية.',
    },
    targets: {
      title: 'الفئات المستهدفة',
      subtitle: 'مصمم ليتوسع معك من صيدلية واحدة وحتى أكبر سلاسل الصيدليات وشركات التوزيع الدوائي.',
      items: [
        { name: 'الصيدليات الفردية', icon: Store },
        { name: 'سلاسل الصيدليات', icon: Building2 },
        { name: 'المستودعات الدوائية', icon: Warehouse },
        { name: 'شركات التوزيع', icon: Truck },
        { name: 'المخازن الطبية', icon: Warehouse },
        { name: 'العيادات الطبية', icon: Stethoscope },
        { name: 'المراكز الطبية', icon: HeartPulse },
      ],
    },
    modules: {
      title: 'الوحدات الرئيسية للنظام',
      subtitle: 'كل عمليات الصيدلية والمخزون والحسابات والموارد البشرية في منصة واحدة مترابطة لحظياً.',
      items: [
        {
          title: 'نقطة البيع (POS)',
          icon: MonitorSmartphone,
          features: [
            'بيع سريع وشاشة Touch Screen',
            'Barcode Scanner و QR Code',
            'البحث السريع بالاسم العلمي والتجاري',
            'طرق دفع متعددة (Cash, Visa, محافظ إلكترونية)',
            'Split Payment و Hold / Resume Invoice',
            'المرتجعات والاستبدال ونقاط الولاء',
          ],
        },
        {
          title: 'إدارة المخزون',
          icon: Warehouse,
          features: [
            'الأصناف والتصنيفات والشركات المنتجة',
            'الحد الأدنى وتنبيهات إعادة الطلب التلقائية',
            'متابعة تواريخ الصلاحية ورقم التشغيلة (Batch)',
            'جرد كامل وجزئي دقيق وسريع',
            'تحويلات لحظية بين الفروع والمخازن',
            'تسويات التالف والهالك والمنتجات البديلة',
          ],
        },
        {
          title: 'المشتريات والموردين',
          icon: ShoppingCart,
          features: [
            'طلبات وعروض وأوامر شراء متكاملة',
            'استلام الأصناف ومرتجعات الموردين',
            'إدارة وتقييم أداء الموردين والشركات',
            'متابعة حسابات وديون الموردين لحظياً',
          ],
        },
        {
          title: 'المبيعات و CRM',
          icon: BarChart3,
          features: [
            'فواتير بيع وعروض أسعار وتعاقدات',
            'متابعة العملاء وحدود الائتمان',
            'تكامل SMS و WhatsApp Business',
            'نقاط الولاء وتذكير المرضى بمواعيد الأدوية',
            'ملفات متابعة الأمراض المزمنة',
          ],
        },
        {
          title: 'الموارد البشرية (HR)',
          icon: Users,
          features: [
            'ملفات الموظفين والعقود والورديات (Shifts)',
            'ربط أجهزة الحضور والانصراف بالبصمة',
            'إدارة الإجازات والرواتب والعمولات',
            'المكافآت والجزاءات وتقييم الأداء',
          ],
        },
        {
          title: 'الحسابات العامة',
          icon: Calculator,
          features: [
            'دليل الحسابات والقيود اليومية التلقائية',
            'إدارة العملاء، الموردين، الخزائن، والبنوك',
            'المصروفات، الإيرادات، والضرائب الإلكترونية',
            'قائمة الأرباح والخسائر والميزانية العمومية',
          ],
        },
      ],
    },
    features: {
      title: 'مميزات تقنية وتشغيلية متقدمة',
      items: [
        {
          title: 'لوحة تحكم (+300 تقرير)',
          desc: 'أكثر من 300 تقرير تفصيلي لمتابعة المبيعات، الأرباح، الأصناف الراكدة، وقرب انتهاء الصلاحية لحظياً.',
          icon: LayoutDashboard,
        },
        {
          title: 'تعدد الفروع والمخازن',
          desc: 'إدارة عدد غير محدود من الفروع والمخازن بتقارير مستقلة ومجمعة ونقل مخزني بضغطة زر.',
          icon: Building2,
        },
        {
          title: 'أولوية البيع (FEFO)',
          desc: 'نظام ذكي يتابع تواريخ الصلاحية ويضمن صرف الأقدم أولاً لتقليل الهالك إلى الصفر.',
          icon: Clock,
        },
        {
          title: 'باركود و QR متكامل',
          desc: 'إنشاء وطباعة وقراءة ملصقات الباركود و QR Code لسرعة الجرد والبيع بلا أخطاء.',
          icon: ScanBarcode,
        },
      ],
    },
    security: {
      title: 'الأمان وحماية البيانات',
      features: [
        'تشفير كامل للبيانات وحركة الاتصال',
        'سجل كامل للعمليات (Audit Log) لكل مستخدم',
        'المصادقة الثنائية (2FA) لتأمين الدخول',
        'تتبع الأجهزة وتقييد الدخول بالـ IP',
        'نسخ احتياطي تلقائي (Cloud & Local)',
      ],
    },
    permissions: {
      title: 'صلاحيات دقيقة حسب الدور',
      items: [
        { title: 'Super Admin', desc: 'تحكم كامل في جميع الفروع، الإعدادات، المستخدمين، التقارير والنسخ الاحتياطية.' },
        { title: 'مدير الفرع', desc: 'إدارة الفرع، المبيعات، المخزون، الموظفين واعتماد الجرد الخاص بالفرع.' },
        { title: 'الصيدلي', desc: 'البيع، المرتجعات، صرف الروشتات، البحث عن البدائل والاطلاع على المخزون.' },
        { title: 'مساعد الصيدلي', desc: 'البيع، البحث عن المنتجات، طباعة الفواتير بدون صلاحيات حذف أو تعديل.' },
      ],
    },
    tech: {
      title: 'تقنيات حديثة وتكامل متقدم',
      tags: ['Web Based', 'Cloud Ready', 'Offline Mode', 'Dark & Light Mode', 'REST API', 'Multi Language (Ar/En)'],
      saas: {
        title: 'نظام التراخيص السحابي (SaaS)',
        desc: 'إدارة مركزية مرنة للتراخيص تسمح بالتوسع السريع والتحكم الكامل في الفروع والمستخدمين:',
        features: [
          'تحديد عدد الفروع والمستخدمين بمرونة تامة',
          'إدارة مواعيد الاشتراك والتجديد التلقائي',
          'تحديثات تلقائية وإدارة إصدارات (Version Control)',
          'ترقية الباقات فورياً مع توسع سلسلة صيدلياتك',
        ],
      },
      integrations: {
        title: 'التكاملات والأجهزة المدعومة',
        features: [
          'بوابات الدفع الإلكتروني والمحافظ الرقمية',
          'WhatsApp Business API و SMS Gateway',
          'أجهزة الباركود، طابعات الفواتير، وقارئات QR',
          'أجهزة البصمة والموازين الإلكترونية',
          'أنظمة المحاسبة الخارجية عبر REST API',
          'دعم كامل للفواتير الإلكترونية (E-invoicing)',
        ],
      },
    },
    cta: {
      title: 'جاهز لنقل صيدليتك إلى مستوى الإدارة الذكية؟',
      desc: 'نحن لا نقدم مجرد برنامج كاشير، بل منصة متكاملة لتقليل الأخطاء والفاقد وتسريع خدمة المرضى ومضاعفة أرباحك بنظام قابل للتوسع مع نمو أعمالك.',
      button: 'تواصل معنا للبدء الآن',
    },
  },
  en: {
    hero: {
      eyebrow: 'MEDESTRA · INTEGRATED PHARMACY ERP & POS',
      title: 'MEPOS SYSTEM',
      desc: 'An integrated ERP & POS platform engineered by Medestra for solo pharmacies, pharmacy chains, and drug warehouses across Egypt, Saudi Arabia (KSA), Italy, and Latin America — unifying rapid POS, FEFO inventory, HR, accounting, and patient CRM.',
    },
    vision: {
      title: 'The Vision Behind MEPOS',
      desc: 'To be the premier pharmacy operating system across MENA, Europe, and Latin America — delivering a fast, secure, and effortless experience that boosts pharmacy profitability, eliminates expiry waste, and streamlines multi-branch operations.',
    },
    targets: {
      title: 'Built For Every Pharmacy Model',
      subtitle: 'Architected to scale seamlessly from a single pharmacy to nationwide chains and distributors.',
      items: [
        { name: 'Individual Pharmacies', icon: Store },
        { name: 'Pharmacy Chains', icon: Building2 },
        { name: 'Drug Warehouses', icon: Warehouse },
        { name: 'Distribution Companies', icon: Truck },
        { name: 'Medical Stores', icon: Warehouse },
        { name: 'Medical Clinics', icon: Stethoscope },
        { name: 'Medical Centers', icon: HeartPulse },
      ],
    },
    modules: {
      title: 'Core System Modules',
      subtitle: 'Every sales counter, warehouse shelf, HR shift, and accounting ledger synced in real time.',
      items: [
        {
          title: 'Point of Sale (POS)',
          icon: MonitorSmartphone,
          features: [
            'High-speed Touch Screen checkout',
            'Barcode Scanner & QR Code support',
            'Instant Scientific & Commercial drug search',
            'Multi-payment (Cash, Visa, E-wallets)',
            'Split Payment & Hold / Resume Invoice',
            'Returns, exchanges & loyalty coupons',
          ],
        },
        {
          title: 'Inventory Management',
          icon: Warehouse,
          features: [
            'Items, categories & pharmaceutical manufacturers',
            'Minimum stock & automated reorder alerts',
            'Expiry date & Batch number tracking',
            'Full and partial cycle inventory checks',
            'Real-time inter-branch stock transfers',
            'Damaged/expired adjustments & alternatives',
          ],
        },
        {
          title: 'Purchasing & Suppliers',
          icon: ShoppingCart,
          features: [
            'Requests, supplier quotes & purchase orders',
            'Goods receiving & supplier return workflows',
            'Supplier performance evaluation & catalogs',
            'Real-time supplier payables & balance tracking',
          ],
        },
        {
          title: 'Sales & Patient CRM',
          icon: BarChart3,
          features: [
            'Sales invoices, quotations & corporate billing',
            'Patient credit limits & account statements',
            'Native SMS & WhatsApp Business integration',
            'Loyalty points & automated refill reminders',
            'Chronic disease medication profiles',
          ],
        },
        {
          title: 'Human Resources (HR)',
          icon: Users,
          features: [
            'Employee files, contracts & shift rosters',
            'Biometric fingerprint attendance sync',
            'Leaves, payroll & pharmacist commissions',
            'Bonuses, deductions & KPI evaluations',
          ],
        },
        {
          title: 'General Accounting',
          icon: Calculator,
          features: [
            'Full chart of accounts & automated journals',
            'Customers, suppliers, cash drawers & banks',
            'Expenses, revenues & e-invoicing tax compliance',
            'Profit & Loss, Balance Sheet & Cash Flow',
          ],
        },
      ],
    },
    features: {
      title: 'Advanced Operational Capabilities',
      items: [
        {
          title: 'Dashboard (300+ Reports)',
          desc: 'Over 300 real-time reports tracking sales, net profit, slow-moving stock, and near-expiry items.',
          icon: LayoutDashboard,
        },
        {
          title: 'Multi-Branch & Stores',
          desc: 'Manage unlimited pharmacy branches and central warehouses with per-branch reporting and transfers.',
          icon: Building2,
        },
        {
          title: 'FEFO Expiry Priority',
          desc: 'Smart First-Expired-First-Out engine with automated expiry alerts to drive waste toward zero.',
          icon: Clock,
        },
        {
          title: 'Integrated Barcode & QR',
          desc: 'Generate, print, and scan Barcodes & QR labels for error-free dispensing and stocktaking.',
          icon: ScanBarcode,
        },
      ],
    },
    security: {
      title: 'Enterprise Security & Protection',
      features: [
        'End-to-End Data Encryption',
        'Complete User Audit Log',
        'Two-Factor Authentication (2FA)',
        'Device Tracking & IP Restrictions',
        'Automated Backup (Cloud & Local)',
      ],
    },
    permissions: {
      title: 'Granular Role Permissions',
      items: [
        { title: 'Super Admin', desc: 'Full control over all branches, system settings, users, financial reports, and backups.' },
        { title: 'Branch Manager', desc: 'Manage branch sales, stock, shifts, employees, and approve inventory counts.' },
        { title: 'Pharmacist', desc: 'Dispensing, sales, returns, drug alternatives lookup, and live inventory visibility.' },
        { title: 'Pharmacist Assistant', desc: 'Checkout, product lookup, and invoice printing without delete or edit privileges.' },
      ],
    },
    tech: {
      title: 'Modern Architecture & Integrations',
      tags: ['Web Based', 'Cloud Ready', 'Offline Mode', 'Dark & Light Mode', 'REST API', 'Multi Language (Ar/En)'],
      saas: {
        title: 'Cloud Licensing (SaaS)',
        desc: 'Flexible centralized licensing designed to scale seamlessly as your pharmacy network expands:',
        features: [
          'Configure branch and user quotas effortlessly',
          'Automated subscription lifecycle & renewals',
          'Seamless version control & cloud updates',
          'Instant plan upgrades as new branches open',
        ],
      },
      integrations: {
        title: 'Hardware & External Integrations',
        features: [
          'Electronic Payment Gateways & digital wallets',
          'WhatsApp Business API & SMS Gateway',
          'Barcode scanners, thermal printers & QR readers',
          'Biometric fingerprint devices & digital scales',
          'External accounting platforms via REST API',
          'Full Government E-Invoicing compliance',
        ],
      },
    },
    cta: {
      title: 'Ready to Modernize Your Pharmacy Operations?',
      desc: 'More than a cashier tool — MEPOS is a complete operating platform engineered to eliminate manual errors, speed up patient service, minimize expiry loss, and multiply pharmacy profitability.',
      button: 'Contact Us to Get Started',
    },
  },
};

const ProductsPage: React.FC = () => {
  const langCtx = useLanguage() as any;
  const language = langCtx?.language || 'en';
  const canonicalUrl = `https://medestra.me${(langCtx?.localizedPath ? langCtx.localizedPath('/products') : '/products').replace(/\/+$/, '')}/`;
  const isArabic = language === 'ar';
  const isRtl = isArabic;
  const t = isArabic ? content.ar : content.en;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const whatsappMsg = encodeURIComponent(
    isArabic
      ? 'مرحباً ميديسترا، أود طلب عرض توضيحي (Demo) وتفاصيل الاشتراك لنظام MePOS لإدارة الصيدليات!'
      : 'Hello Medestra, I would like to request a live demo and pricing for the MePOS Pharmacy ERP & POS system!'
  );
  const waLink = `https://wa.me/201130428384?text=${whatsappMsg}`;
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const jsonLdSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'MePOS — Integrated Pharmacy ERP & POS System by Medestra',
    applicationCategory: 'BusinessApplication, MedicalApplication',
    operatingSystem: 'Web, Cloud, Windows, macOS, Offline Mode',
    image: 'https://medestra.me/photos/mepos-hero.webp',
    url: 'https://medestra.me/products/',
    author: {
      '@type': 'Organization',
      name: 'Medestra Medical Digital Marketing',
      url: 'https://medestra.me/',
    },
    areaServed: [
      { '@type': 'Country', name: 'Egypt' },
      { '@type': 'Country', name: 'Saudi Arabia' },
      { '@type': 'Country', name: 'Italy' },
      { '@type': 'Place', name: 'Latin America' },
    ],
    description:
      'MePOS by Medestra is an integrated Pharmacy ERP & POS platform for solo pharmacies and pharmacy chains across Egypt, Saudi Arabia (KSA), Italy, and Latin America.',
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col font-sans text-slate-900" dir={isArabic ? 'rtl' : 'ltr'}>
      <Helmet>
        <title>
          {isArabic
            ? 'نظام MePOS | سيستم ERP و POS لإدارة الصيدليات وسلاسل الصيدليات - ميديسترا'
            : 'MePOS System | Integrated Pharmacy ERP & POS Software - Medestra'}
        </title>
        <meta
          name="description"
          content={
            isArabic
              ? 'نظام MePOS من ميديسترا: أقوى سيستم ERP و POS متكامل لإدارة الصيدليات وسلاسل الصيدليات في مصر والسعودية وإيطاليا وأمريكا اللاتينية. نقطة بيع سريعة، إدارة مخزون FEFO، حسابات، وموارد بشرية.'
              : 'MePOS by Medestra: Integrated ERP and POS system for individual pharmacies and pharmacy chains across Egypt, Saudi Arabia (KSA), Italy, and Latin America.'
          }
        />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content="MePOS System | Integrated Pharmacy ERP & POS by Medestra" />
        <meta property="og:image" content="https://medestra.me/photos/mepos-hero.webp" />
        <meta property="og:url" content={canonicalUrl} />
        <script type="application/ld+json">{JSON.stringify(jsonLdSchema)}</script>
      </Helmet>

      <Navbar />

      {/* =====================================================================
          1. FULL-SCREEN 100svh CINEMATIC HERO (EXACT HOME DNA)
      ===================================================================== */}
      <section
        id="hero"
        className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[#0a0f18]"
      >
        {/* Full-Bleed MEPOS Photograph */}
        <div className="absolute inset-0 z-0 pointer-events-none select-none">
          <motion.img
            src="/photos/mepos-hero.webp"
            alt="MePOS — Integrated Pharmacy ERP & POS System by Medestra"
            width={1600}
            height={900}
            loading="eager"
            fetchPriority="high"
            initial={{ scale: 1.06, opacity: 0.85 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.1, ease: CINEMATIC_EASE }}
            className="w-full h-full object-cover object-center"
          />

          {/* Top Scrim for Seamless Transparent Navbar */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(6,10,18,0.62) 0%, rgba(6,10,18,0.18) 20%, rgba(6,10,18,0) 40%)',
            }}
          />

          {/* Directional Scrim Behind White Typography */}
          <div
            className="absolute inset-0"
            style={{
              background: isRtl
                ? 'linear-gradient(270deg, rgba(6,10,18,0.82) 0%, rgba(6,10,18,0.54) 42%, rgba(6,10,18,0.16) 72%, rgba(6,10,18,0.06) 100%)'
                : 'linear-gradient(90deg, rgba(6,10,18,0.82) 0%, rgba(6,10,18,0.54) 42%, rgba(6,10,18,0.16) 72%, rgba(6,10,18,0.06) 100%)',
            }}
          />

          {/* Bottom Vignette */}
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

        {/* Main Editorial Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-10 my-auto py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            <div className="lg:col-span-6 text-start">
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.06, ease: CINEMATIC_EASE }}
                className="text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-white/85"
              >
                {t.hero.eyebrow}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.14, ease: CINEMATIC_EASE }}
                className={`mt-3 text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4.25rem] font-black text-white uppercase drop-shadow-[0_6px_28px_rgba(0,0,0,0.42)] ${
                  isArabic ? 'leading-[1.15] tracking-normal' : 'leading-[0.98] tracking-[-0.03em]'
                }`}
              >
                {t.hero.title}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24, ease: CINEMATIC_EASE }}
                className="mt-5 text-sm sm:text-base md:text-lg text-white/85 leading-relaxed max-w-xl font-normal drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]"
              >
                {t.hero.desc}
              </motion.p>

              {/* Editorial CTA Row */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.34, ease: CINEMATIC_EASE }}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-white hover:bg-slate-100 text-slate-950 px-6 sm:px-7 py-3.5 rounded-full font-bold text-xs sm:text-sm tracking-wide shadow-[0_14px_34px_-8px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200"
                >
                  <MessageCircle className="w-4 h-4 text-[#00AEEF]" />
                  <span>{isArabic ? 'احجز تجربة حية الآن' : 'Book a Live Demo'}</span>
                </a>

                <a
                  href="/MePOS - Egypt.pdf"
                  download="MePOS - Egypt.pdf"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/[0.10] hover:bg-white/[0.20] text-white border border-white/35 backdrop-blur-md text-xs sm:text-sm font-bold transition-all duration-200"
                >
                  <Download className="w-4 h-4" />
                  <span>{isArabic ? 'ملف مصر (PDF)' : 'Egypt PDF'}</span>
                </a>

                <a
                  href="/MePOS - KSA.pdf"
                  download="MePOS - KSA.pdf"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/[0.10] hover:bg-white/[0.20] text-white border border-white/35 backdrop-blur-md text-xs sm:text-sm font-bold transition-all duration-200"
                >
                  <Download className="w-4 h-4" />
                  <span>{isArabic ? 'ملف السعودية (PDF)' : 'KSA PDF'}</span>
                </a>

                <a
                  href="#mepos-modules"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('mepos-modules')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/[0.08] hover:bg-white/[0.18] text-white border border-white/30 backdrop-blur-md text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer"
                >
                  <span>{isArabic ? 'الوحدات' : 'Modules'}</span>
                  <ArrowDown size={14} />
                </a>
              </motion.div>
            </div>

            {/* Right / End: Borderless Frosted-Glass Horizontal Showcase Card (Mepos.png) */}
            <HeroShowcaseCard
              imageSrc="/photos/Mepos.png"
              imageAlt={
                isArabic
                  ? 'واجهة نظام MePOS لإدارة الصيدليات وسلاسل الصيدليات'
                  : 'MePOS Pharmacy ERP & POS Live Interface Preview'
              }
              width={1920}
              height={1040}
              title={isArabic ? 'MePOS® لوحة إدارة الصيدلية المباشرة' : 'MePOS® Pharmacy ERP & POS'}
              subtitle={
                isArabic ? 'نقاط بيع سريعة، صلاحيات FEFO، وحسابات لحظية' : 'Live POS, FEFO Inventory & Multi-Branch Sync'
              }
              buttonLabel={isArabic ? 'احصل على طلب' : 'Request Now'}
              buttonHref={waLink}
            />
          </div>
        </div>

        {/* Bottom Telemetry Bar (3 Core KPIs + Frosted Product Switcher) */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-10 pb-24 md:pb-10 pt-4">
          <div className="pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <div className="grid grid-cols-3 gap-6 sm:gap-10 max-w-lg">
              <div>
                <div className="text-lg sm:text-2xl font-black text-white leading-tight">300+</div>
                <div className="text-[10.5px] sm:text-xs text-white/65 font-medium mt-0.5">
                  {isArabic ? 'تقرير لحظي' : 'Live Reports'}
                </div>
              </div>
              <div>
                <div className="text-lg sm:text-2xl font-black text-white leading-tight">FEFO</div>
                <div className="text-[10.5px] sm:text-xs text-white/65 font-medium mt-0.5">
                  {isArabic ? 'إدارة الصلاحية' : 'Expiry Control'}
                </div>
              </div>
              <div>
                <div className="text-lg sm:text-2xl font-black text-white leading-tight">Cloud</div>
                <div className="text-[10.5px] sm:text-xs text-white/65 font-medium mt-0.5">
                  {isArabic ? 'أونلاين وأوفلاين' : '& Offline Mode'}
                </div>
              </div>
            </div>

            {/* Frosted Product Switcher (MePOS / Meni Clinic) */}
            <div className="inline-flex items-center p-1 rounded-full bg-white/[0.10] backdrop-blur-md border border-white/20 self-start sm:self-end">
              <RouterLink
                to="/products"
                className="px-4 py-2 rounded-full text-[11px] sm:text-xs font-bold bg-white text-slate-950 shadow-xs transition-all"
              >
                {isArabic ? 'MePOS · الصيدليات' : 'MePOS · Pharmacies'}
              </RouterLink>
              <RouterLink
                to="/meni-clinic"
                className="px-4 py-2 rounded-full text-[11px] sm:text-xs font-bold text-white/85 hover:text-white transition-all"
              >
                {isArabic ? 'Meni Clinic · العيادات' : 'Meni Clinic · Clinics'}
              </RouterLink>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. VISION & SYSTEM OVERVIEW (UNIFIED HOME EDITORIAL IDENTITY)
      ===================================================================== */}
      <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-[30px] p-6 sm:p-10 md:p-12 border border-slate-200/60 shadow-[0_20px_50px_-14px_rgba(15,23,42,0.07),0_4px_14px_-2px_rgba(15,23,42,0.03)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-4">
                {t.vision.title}
              </h2>
              <p className="text-sm sm:text-base md:text-[17px] text-slate-600 leading-[1.85]">
                {t.vision.desc}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 rounded-[24px] bg-[#F5F6F7]">
              <img
                src="/mepos-logo.webp"
                alt="MEPOS Official Logo"
                loading="lazy"
                className="h-20 sm:h-24 w-auto object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/mesestra.webp';
                }}
              />
              <div className="h-px w-full bg-slate-200/80 my-4" />
              <p className="text-xs font-semibold text-slate-500 text-center">
                {isArabic
                  ? 'نظام ERP & POS معتمد للصيدليات وسلاسل الصيدليات'
                  : 'Enterprise Pharmacy ERP & POS by Medestra'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. TARGET SECTORS GRID
      ===================================================================== */}
      <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70 bg-white/60">
        <div className="max-w-6xl mx-auto">
          <div className="mb-9 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-2">
              {t.targets.title}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">{t.targets.subtitle}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3.5">
            {t.targets.items.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={idx}
                  className="p-4 sm:p-5 rounded-[22px] bg-white border border-slate-200/65 shadow-[0_10px_28px_-12px_rgba(15,23,42,0.06)] hover:-translate-y-0.5 hover:border-[#00AEEF]/40 flex flex-col items-center justify-center text-center gap-3 transition-all"
                >
                  <div
                    className="w-10 h-10 rounded-[14px] bg-[#F5F6F7] flex items-center justify-center"
                    style={{ color: CALM_ACCENTS[idx % CALM_ACCENTS.length] }}
                  >
                    <IconComponent size={20} />
                  </div>
                  <h3 className="font-bold text-slate-800 text-xs leading-snug">{item.name}</h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. MAIN 6 MODULES (APPLE-CARD ELEVATED LANGUAGE)
      ===================================================================== */}
      <section id="mepos-modules" className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10 max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-2.5">
              {t.modules.title}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{t.modules.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {t.modules.items.map((mod, idx) => {
              const IconComponent = mod.icon;
              const accent = CALM_ACCENTS[idx % CALM_ACCENTS.length];
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.04, ease: CINEMATIC_EASE }}
                  className="bg-white rounded-[26px] p-6 border border-slate-200/60 shadow-[0_18px_42px_-14px_rgba(15,23,42,0.06),0_4px_12px_-2px_rgba(15,23,42,0.03)] hover:-translate-y-1 hover:shadow-[0_24px_52px_-14px_rgba(15,23,42,0.11)] transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div
                        className="w-12 h-12 rounded-[16px] bg-[#F5F6F7] flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
                        style={{ color: accent }}
                      >
                        <IconComponent size={22} />
                      </div>
                      <span className="font-sans tabular-nums text-xs font-bold text-slate-300">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-[#171717] mb-4 leading-snug group-hover:text-[#0284c7] transition-colors">
                      {mod.title}
                    </h3>
                  </div>

                  <ul className="space-y-2 pt-4 border-t border-[#EFEFF1]">
                    {mod.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-xs font-medium text-slate-600 leading-snug">
                        <span
                          className="w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-white"
                          style={{ backgroundColor: accent }}
                        >
                          <Check size={10} strokeWidth={3} />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. ADVANCED CAPABILITIES GRID
      ===================================================================== */}
      <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70 bg-white/60">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-9">
            {t.features.title}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.features.items.map((feat, idx) => {
              const IconComponent = feat.icon;
              const accent = CALM_ACCENTS[idx % CALM_ACCENTS.length];
              return (
                <div
                  key={idx}
                  className="bg-white rounded-[24px] p-6 border border-slate-200/65 shadow-[0_14px_34px_-14px_rgba(15,23,42,0.06)] hover:-translate-y-0.5 transition-all"
                >
                  <div
                    className="w-11 h-11 rounded-[14px] bg-[#F5F6F7] flex items-center justify-center mb-4"
                    style={{ color: accent }}
                  >
                    <IconComponent size={22} />
                  </div>
                  <h3 className="text-base font-bold text-[#171717] mb-2">{feat.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. SECURITY & ROLE PERMISSIONS
      ===================================================================== */}
      <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Security Card */}
          <div className="bg-white rounded-[28px] p-7 sm:p-8 border border-slate-200/65 shadow-[0_16px_40px_-14px_rgba(15,23,42,0.06)]">
            <div className="flex items-center gap-3 pb-5 mb-5 border-b border-[#EFEFF1]">
              <div className="w-11 h-11 rounded-[14px] bg-[#EFF7FD] text-[#1C71BF] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">{t.security.title}</h2>
            </div>
            <ul className="space-y-3">
              {t.security.features.map((item, i) => (
                <li
                  key={i}
                  className="flex items-center gap-3 p-3.5 rounded-[16px] bg-[#F5F6F7] text-sm font-semibold text-slate-800"
                >
                  <span className="w-5 h-5 rounded-full bg-[#6DB35B] text-white flex items-center justify-center shrink-0">
                    <Check size={11} strokeWidth={3} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Permissions Card */}
          <div className="bg-white rounded-[28px] p-7 sm:p-8 border border-slate-200/65 shadow-[0_16px_40px_-14px_rgba(15,23,42,0.06)]">
            <div className="flex items-center gap-3 pb-5 mb-5 border-b border-[#EFEFF1]">
              <div className="w-11 h-11 rounded-[14px] bg-[#EFF7FD] text-[#1C71BF] flex items-center justify-center shrink-0">
                <UserCheck className="w-5 h-5" />
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">{t.permissions.title}</h2>
            </div>
            <div className="space-y-3">
              {t.permissions.items.map((perm, i) => (
                <div
                  key={i}
                  className="p-4 rounded-[18px] bg-[#F5F6F7] flex items-start gap-3.5"
                >
                  <span
                    className="w-7 h-7 rounded-[10px] text-white font-sans tabular-nums text-xs font-bold flex items-center justify-center shrink-0 mt-0.5"
                    style={{ backgroundColor: CALM_ACCENTS[i % CALM_ACCENTS.length] }}
                  >
                    0{i + 1}
                  </span>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm sm:text-base mb-0.5">
                      {perm.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">{perm.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. TECH STACK, SAAS LICENSING & EXTERNAL INTEGRATIONS
      ===================================================================== */}
      <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70 bg-white/60">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {t.tech.title}
            </h2>
            <div className="flex flex-wrap gap-2">
              {t.tech.tags.map((tech, i) => (
                <span
                  key={i}
                  className="px-3.5 py-1.5 rounded-full bg-white border border-slate-200/80 text-slate-700 font-bold text-xs shadow-2xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-[28px] p-7 sm:p-8 border border-slate-200/65 shadow-[0_16px_40px_-14px_rgba(15,23,42,0.06)]">
              <div className="flex items-center gap-3 pb-4 mb-4 border-b border-[#EFEFF1]">
                <div className="w-10 h-10 rounded-[13px] bg-[#F5F6F7] text-[#3B97DD] flex items-center justify-center">
                  <Settings size={20} />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#171717]">{t.tech.saas.title}</h3>
              </div>
              <p className="text-sm text-slate-600 mb-4 leading-relaxed">{t.tech.saas.desc}</p>
              <ul className="space-y-2.5 text-xs sm:text-sm font-medium text-slate-700">
                {t.tech.saas.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="w-4 h-4 rounded-full bg-[#3B97DD] text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={10} strokeWidth={3} />
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-[28px] p-7 sm:p-8 border border-slate-200/65 shadow-[0_16px_40px_-14px_rgba(15,23,42,0.06)]">
              <div className="flex items-center gap-3 pb-4 mb-4 border-b border-[#EFEFF1]">
                <div className="w-10 h-10 rounded-[13px] bg-[#F5F6F7] text-[#6DB35B] flex items-center justify-center">
                  <Link2 size={20} />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#171717]">
                  {t.tech.integrations.title}
                </h3>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm font-medium text-slate-700">
                {t.tech.integrations.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="w-4 h-4 rounded-full bg-[#6DB35B] text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={10} strokeWidth={3} />
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. CINEMATIC PHOTO-BACKED FINAL CTA BANNER
      ===================================================================== */}
      <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="relative rounded-[32px] overflow-hidden bg-[#0a0f18] p-8 sm:p-12 md:p-14 shadow-[0_24px_60px_-16px_rgba(15,23,42,0.22)]">
            <img
              src="/photos/mepos-hero.webp"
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

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-7">
              <div className="max-w-xl text-start">
                <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight tracking-tight">
                  {t.cta.title}
                </h2>
                <p className="text-sm sm:text-base text-white/75 mt-3 leading-relaxed">
                  {t.cta.desc}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-slate-100 text-slate-950 font-bold text-sm px-7 py-4 rounded-full shadow-xl hover:-translate-y-0.5 active:scale-[0.98] transition-all"
                >
                  <PhoneCall className="w-4 h-4 text-[#00AEEF]" />
                  <span>{t.cta.button}</span>
                  <ArrowIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default ProductsPage;
