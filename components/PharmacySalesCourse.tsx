import { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Play,
    CheckCircle,
    Lock,
    Menu,
    X,
    ChevronRight,
    Award,
    Clock,
    ArrowLeft,
    ArrowRight,
    ArrowDown,
    ArrowUpRight,
    Check,
    Zap,
    Star,
    BookOpen,
    ShieldCheck,
    ChevronDown
} from 'lucide-react';
import { Link } from 'react-router-dom';
const cn = (...classes: (string | undefined | null | false)[]) => classes.filter(Boolean).join(' ');
import { COURSE_CONTENT, Module, QuizQuestion } from './academy/course';
import { Certificate } from './academy/Certificate';
import { BrandLogo } from './academy/BrandLogo';
import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import { useLanguage } from '../LanguageContext';
import { Helmet } from 'react-helmet-async';

const CINEMATIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const CALM_STEP_COLORS = ['#3B97DD', '#6DB35B', '#DFA93D', '#E06D63', '#4F72A8'];
const PHARMACY_SALES_COVER = '/photos/صيدلية.webp';

const COUNTRY_CODES = [
    { code: '+20', country: 'EG', name: 'Egypt' },
    { code: '+966', country: 'SA', name: 'Saudi Arabia' },
    { code: '+971', country: 'AE', name: 'UAE' },
    { code: '+965', country: 'KW', name: 'Kuwait' },
    { code: '+974', country: 'QA', name: 'Qatar' },
    { code: '+973', country: 'BH', name: 'Bahrain' },
    { code: '+968', country: 'OM', name: 'Oman' },
    { code: '+962', country: 'JO', name: 'Jordan' },
    { code: '+961', country: 'LB', name: 'Lebanon' },
    { code: '+964', country: 'IQ', name: 'Iraq' },
    { code: '+212', country: 'MA', name: 'Morocco' },
    { code: '+213', country: 'DZ', name: 'Algeria' },
    { code: '+216', country: 'TN', name: 'Tunisia' },
    { code: '+218', country: 'LY', name: 'Libya' },
    { code: '+249', country: 'SD', name: 'Sudan' },
    { code: '+970', country: 'PS', name: 'Palestine' },
    { code: '+963', country: 'SY', name: 'Syria' },
    { code: '+967', country: 'YE', name: 'Yemen' },
    { code: '+1', country: 'US', name: 'USA/Canada' },
    { code: '+44', country: 'GB', name: 'UK' },
];

export default function PharmacySalesCourse() {
    const { language, dir, localizedPath } = useLanguage();
    const isAr = language === 'ar';
    const isIt = language === 'it';
    const isEs = language === 'es';
    const isRtl = dir === 'rtl';
    const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

    const [view, setView] = useState<'landing' | 'course'>('landing');
    const mainContentRef = useRef<HTMLElement>(null);
    const [activeModuleId, setActiveModuleId] = useState<string>('intro');
    const [completedModules, setCompletedModules] = useState<string[]>([]);
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [showCertificate, setShowCertificate] = useState(false);
    const [firstName, setFirstName] = useState('');
    const [secondName, setSecondName] = useState('');
    const [lastName, setLastName] = useState('');
    const [phone, setPhone] = useState('');
    const [countryCode, setCountryCode] = useState('+20');
    const [email, setEmail] = useState('');
    const [nameInputOpen, setNameInputOpen] = useState(false);
    const [currentCertificateId, setCurrentCertificateId] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [showExplanation, setShowExplanation] = useState(false);
    const [quizCompleted, setQuizCompleted] = useState(false);

    // Exam State
    const [examStarted, setExamStarted] = useState(false);
    const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds
    const finalExamCompleted = completedModules.includes('final-exam');

    const activeModule = COURSE_CONTENT.find(m => m.id === activeModuleId) || COURSE_CONTENT[0];

    const shuffledQuestions = useMemo(() => {
        return activeModule.content.quiz.map(q => {
            // Create an array of objects with value and original index to track the correct answer
            const optionsWithIndex = q.options.map((opt, i) => ({ opt, originalIndex: i }));

            // Fisher-Yates shuffle
            for (let i = optionsWithIndex.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [optionsWithIndex[i], optionsWithIndex[j]] = [optionsWithIndex[j], optionsWithIndex[i]];
            }

            // Reconstruct options and find new correct answer index
            const newOptions = optionsWithIndex.map(o => o.opt);
            const newCorrectAnswer = optionsWithIndex.findIndex(o => o.originalIndex === q.correctAnswer);

            return {
                ...q,
                options: newOptions,
                correctAnswer: newCorrectAnswer
            };
        });
    }, [activeModule.id]);

    const totalQuestions = COURSE_CONTENT.reduce((acc, module) => acc + module.content.quiz.length, 0);

    const answeredQuestions = COURSE_CONTENT.reduce((acc, module) => {
        if (completedModules.includes(module.id)) {
            return acc + module.content.quiz.length;
        }
        if (module.id === activeModuleId) {
            return acc + currentQuestionIndex;
        }
        return acc;
    }, 0);

    const progress = totalQuestions > 0 ? (answeredQuestions / totalQuestions) * 100 : 0;
    const allCompleted = completedModules.length === COURSE_CONTENT.length;

    // Reset quiz state when module changes & scroll content to top
    useEffect(() => {
        // Always scroll main content area back to top on module switch
        if (mainContentRef.current) {
            mainContentRef.current.scrollTo({ top: 0, behavior: 'instant' });
        }
        if (activeModuleId === 'intro') return;
        setQuizAnswers({});
        setCurrentQuestionIndex(0);
        setShowExplanation(false);
        setQuizCompleted(false);
        setExamStarted(false);
        setTimeLeft(300);
    }, [activeModuleId]);

    // Timer Logic
    useEffect(() => {
        if (!examStarted || quizCompleted || activeModule.id !== 'final-exam') return;

        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    setQuizCompleted(true); // Auto-submit/finish when time runs out
                    handleModuleComplete(activeModule.id);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [examStarted, quizCompleted, activeModule.id]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const handleModuleComplete = (id: string) => {
        if (!completedModules.includes(id)) {
            setCompletedModules(prev => [...prev, id]);
        }

        // Auto advance to next module if available
        const currentIndex = COURSE_CONTENT.findIndex(m => m.id === id);
        if (currentIndex < COURSE_CONTENT.length - 1) {
            // Optional: Auto-advance after a delay or let user click next
        }
    };

    const handleAnswerSelect = (questionId: string, optionIndex: number) => {
        if (showExplanation) return; // Prevent changing answer after submission

        setQuizAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
        setShowExplanation(true); // Show explanation immediately after selection
    };

    const handleNextQuestion = () => {
        const currentQuestion = shuffledQuestions[currentQuestionIndex];
        const isCorrect = quizAnswers[currentQuestion.id] === currentQuestion.correctAnswer;

        if (isCorrect) {
            if (currentQuestionIndex < shuffledQuestions.length - 1) {
                setCurrentQuestionIndex(prev => prev + 1);
                setShowExplanation(false);
            } else {
                setQuizCompleted(true);
                handleModuleComplete(activeModule.id);
            }
        } else {
            // If incorrect, they stay on the same question but explanation is shown
            // They can retry by resetting the explanation state? 
            // Requirement: "appear when I answer correctly moves me to the next question"
            // So if incorrect, they should probably see why, and then try again?
            // Let's keep explanation open. They need to select the correct one to proceed?
            // Or maybe we just reset the state to allow re-selection?
            // Let's allow re-selection if incorrect.
            setShowExplanation(false);
            setQuizAnswers(prev => {
                const newAnswers = { ...prev };
                delete newAnswers[currentQuestion.id];
                return newAnswers;
            });
        }
    };

    const generateCertificateId = (name: string) => {
        const random3 = Math.floor(100 + Math.random() * 900);
        const dateObj = new Date();
        const monthNames = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"];
        const month = monthNames[dateObj.getMonth()].substring(0, 2);
        const year = dateObj.getFullYear().toString().slice(-2);
        const initial = name.charAt(0).toUpperCase();

        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        let random4 = '';
        for (let i = 0; i < 4; i++) {
            random4 += chars.charAt(Math.floor(Math.random() * chars.length));
        }

        return `MED-${random3}-${month}ra${year}@${initial}/${random4}`;
    };

    const submitToGoogleSheet = async (data: {
        firstName: string;
        secondName: string;
        lastName: string;
        phone: string;
        email: string;
        courseName: string;
        certificateId: string;
        timestamp: string;
    }) => {
        // This is the Google Apps Script Web App URL
        const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxqhxNVi5kEpjlTsDRVo5JSg3r5isy-10BM2Q4ufkm4etOW_fuvIs_kWP_u3JiTtEy6PA/exec';

        try {
            await fetch(GOOGLE_SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors', // Mode to handle redirect from Google
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });
            console.log('Successfully recorded in Google Sheet');
        } catch (error) {
            console.error('Error recording in Google Sheet:', error);
        }
    };

    const handleGetCertificate = () => {
        if (firstName && secondName && lastName && phone && email) {
            const certId = generateCertificateId(`${firstName} ${secondName} ${lastName}`);
            setCurrentCertificateId(certId);
            setShowCertificate(true);

            // Submit to Google Sheet
            submitToGoogleSheet({
                firstName,
                secondName,
                lastName,
                phone: `(${countryCode})${phone}`,
                email,
                courseName: "Master the Art of Ethical Pharmacy Sales",
                certificateId: certId,
                timestamp: new Date().toLocaleString()
            });
        } else {
            setNameInputOpen(true);
        }
    };

    const courseTitle = isAr
        ? 'فن المبيعات الأخلاقية في الصيدليات'
        : isIt
            ? 'Vendita Etica in Farmacia'
            : isEs
                ? 'Ventas Éticas en Farmacia'
                : 'Master Ethical Pharmacy Sales';

    const courseTagline = isAr
        ? 'MEDESTRA ACADEMY · دورة تفاعلية معتمدة للصيادلة'
        : isIt
            ? 'MEDESTRA ACADEMY · MASTERCLASS INTERATTIVA PER FARMACISTI'
            : isEs
                ? 'MEDESTRA ACADEMY · MASTERCLASS INTERACTIVA PARA FARMACÉUTICOS'
                : 'MEDESTRA ACADEMY · INTERACTIVE PHARMACY MASTERCLASS';

    const courseShortDesc = isAr
        ? 'طوّر مهارات الاستشارة الطبية والبيع الأخلاقي داخل الصيدلية، وتعلّم كيف تبني ثقة المريض وتحقق نمواً مستداماً للمبيعات مع شهادة معتمدة من أكاديمية ميديسترا.'
        : isIt
            ? 'Migliora le tue competenze di consulenza al paziente e vendita etica in farmacia con una masterclass interattiva e certificata Medestra.'
            : isEs
                ? 'Eleva tus habilidades de consulta al paciente y ventas éticas en farmacia con nuestra masterclass interactiva certificada por Medestra.'
                : 'Level up your patient consultation skills, master ethical cross-selling, and grow pharmacy revenue sustainably with our interactive Medestra masterclass.';

    const heroMetrics = isAr
        ? [
            { value: `${COURSE_CONTENT.length}`, label: 'وحدات تدريبية' },
            { value: '6 ساعات', label: 'مدة التدريب' },
            { value: 'شهادة معتمدة', label: 'بعد اجتياز الاختبار' },
        ]
        : [
            { value: `${COURSE_CONTENT.length}`, label: 'Core Modules' },
            { value: '6 Hours', label: 'Masterclass Duration' },
            { value: 'Certified', label: 'Included Upon Passing' },
        ];

    const keyHighlights = isAr
        ? [
            {
                title: 'الصيدلي كمستشار صحي موثوق',
                desc: 'الانتقال من مجرد صرف الدواء إلى تقديم استشارة إكلينيكية تبني ولاء المريض وثقته على المدى الطويل.',
                icon: BookOpen,
            },
            {
                title: 'البيع الإضافي الأخلاقي (Cross-Selling)',
                desc: 'توصيات تكميلية مبنية على الحاجة العلمية والصحية للمريض ترفع متوسط الفاتورة بأسلوب مهني راقٍ.',
                icon: Zap,
            },
            {
                title: 'مؤشرات الأداء ومعالجة الاعتراضات',
                desc: 'قياس KPIs الصيدلية والتعامل الذكي مع اعتراضات الأسعار لتحسين التزام المريض بالعلاج.',
                icon: Clock,
            },
            {
                title: 'اختبار نهائي وشهادة موثقة',
                desc: 'دراسات حالة واقعية واختبار شامل يمنحك شهادة معتمدة برقم تسلسلي قابل للتحقق من ميديسترا.',
                icon: Award,
            },
        ]
        : [
            {
                title: 'The Pharmacist as Health Consultant',
                desc: 'Shift from simple dispensing to trusted clinical advisory that earns lasting patient authority and loyalty.',
                icon: BookOpen,
            },
            {
                title: 'Ethical Cross-Selling Mastery',
                desc: 'Recommend evidence-backed complementary solutions that elevate patient care while growing basket value.',
                icon: Zap,
            },
            {
                title: 'Pharmacy KPIs & Objection Handling',
                desc: 'Track core pharmacy sales metrics and handle price resistance gracefully to maximize treatment adherence.',
                icon: Clock,
            },
            {
                title: 'Final Exam & Verified Certificate',
                desc: 'Pass real-world pharmacy case studies and immediately claim your verified Medestra Academy credential.',
                icon: Award,
            },
        ];

    const courseBenefits = isAr
        ? [
            'تطبيق معادلة الثقة الإكلينيكية أثناء التواصل اليومي مع المريض',
            'إتقان الإنصات الفعّال وتقييم احتياجات المريض بدقة وسرعة',
            'تنفيذ استراتيجيات البيع الإضافي الأخلاقي دون أي ضغط بيعي',
            'فهم وقياس أهم مؤشرات أداء مبيعات الصيدليات (Pharmacy KPIs)',
            'التعامل الاحترافي مع اعتراضات السعر والبدائل الدوائية',
            'الحصول على شهادة معتمدة لتعزيز مسيرتك المهنية في مصر والسعودية وإيطاليا',
        ]
        : [
            'Apply the clinical trust equation in every daily patient consultation',
            'Master active listening and structured needs assessment at the counter',
            'Execute ethical cross-selling with zero pushy sales tactics',
            'Measure and optimize core pharmacy sales KPIs & basket growth',
            'Handle price objections with empathy and clinical confidence',
            'Earn a verified certificate recognized across Egypt, Saudi Arabia & Italy',
        ];

    return (
        <div
            dir={view === 'landing' ? dir : 'ltr'}
            className={cn(
                'min-h-screen font-sans selection:bg-[#00AEEF] selection:text-white',
                view === 'landing'
                    ? `bg-[#f8fafc] text-slate-900 flex flex-col ${isAr ? 'rtl' : 'ltr'}`
                    : 'bg-white text-gray-800'
            )}
            style={view === 'course' ? { direction: 'ltr', textAlign: 'left', unicodeBidi: 'isolate' } : undefined}
        >
            <Helmet>
                <title>
                    {isAr
                        ? 'كورس فن المبيعات الأخلاقية في الصيدليات | أكاديمية ميديسترا'
                        : 'Master Ethical Pharmacy Sales | Medestra Academy'}
                </title>
                <meta
                    name="description"
                    content={
                        isAr
                            ? 'دورة تفاعلية معتمدة لتعلم مهارات المبيعات الأخلاقية والاستشارات الطبية داخل الصيدليات في مصر والسعودية وإيطاليا مع أكاديمية ميديسترا.'
                            : 'Interactive certified pharmacy sales & patient consultation masterclass for pharmacists in Egypt, Saudi Arabia (KSA), and Italy by Medestra Academy.'
                    }
                />
                <meta property="og:image" content="https://medestra.me/photos/صيدلية.webp" />
                <script type="application/ld+json">
                    {`
                        {
                            "@context": "https://schema.org",
                            "@type": "Course",
                            "name": "كورس مبيعات الصيدليات الأخلاقي - Pharmacy Sales Course",
                            "description": "دورة متقدمة لتعلم مهارات المبيعات والاستشارات الطبية داخل الصيدليات بشكل أخلاقي وفعال في مصر والسعودية وإيطاليا.",
                            "provider": {
                                "@type": "Organization",
                                "name": "ميديسترا - Medestra",
                                "sameAs": "https://medestra.me"
                            }
                        }
                    `}
                </script>
            </Helmet>

            {/* Landing View (Unified Home & Service Page Identity) */}
            {view === 'landing' && (
                <>
                    <Navbar />

                    {/* =====================================================================
                        1. FULL-SCREEN 100svh CINEMATIC HERO USING COURSE CARD COVER
                    ===================================================================== */}
                    <section
                        id="hero"
                        className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[#0a0f18]"
                    >
                        {/* Full-Bleed Course Card Photograph */}
                        <div className="absolute inset-0 z-0 pointer-events-none select-none">
                            <motion.img
                                src={PHARMACY_SALES_COVER}
                                alt={`${courseTitle} — Medestra Academy`}
                                loading="eager"
                                fetchPriority="high"
                                initial={{ scale: 1.06, opacity: 0.85 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 1.1, ease: CINEMATIC_EASE }}
                                className="w-full h-full object-cover object-center"
                            />

                            {/* Top Scrim for Seamless Transparent Header */}
                            <div
                                className="absolute inset-0"
                                style={{
                                    background:
                                        'linear-gradient(180deg, rgba(6,10,18,0.66) 0%, rgba(6,10,18,0.20) 22%, rgba(6,10,18,0) 44%)',
                                }}
                            />

                            {/* Directional Editorial Scrim Behind White Typography */}
                            <div
                                className="absolute inset-0"
                                style={{
                                    background: isRtl
                                        ? 'linear-gradient(270deg, rgba(6,10,18,0.88) 0%, rgba(6,10,18,0.60) 46%, rgba(6,10,18,0.22) 75%, rgba(6,10,18,0.08) 100%)'
                                        : 'linear-gradient(90deg, rgba(6,10,18,0.88) 0%, rgba(6,10,18,0.60) 46%, rgba(6,10,18,0.22) 75%, rgba(6,10,18,0.08) 100%)',
                                }}
                            />

                            {/* Bottom Vignette for Clean Telemetry Bar */}
                            <div
                                className="absolute inset-0"
                                style={{
                                    background:
                                        'linear-gradient(0deg, rgba(6,10,18,0.84) 0%, rgba(6,10,18,0.28) 28%, rgba(6,10,18,0) 54%)',
                                }}
                            />
                        </div>

                        {/* Top Header Clearance */}
                        <div className="h-24 sm:h-28 shrink-0" />

                        {/* Main Editorial Hero Content */}
                        <div className="relative z-10 max-w-6xl mx-auto w-full px-5 sm:px-8 lg:px-10 my-auto py-8">
                            <div className="max-w-2xl text-start">
                                {/* White Editorial Accent Line */}
                                <motion.div
                                    initial={{ scaleX: 0, opacity: 0 }}
                                    animate={{ scaleX: 1, opacity: 1 }}
                                    transition={{ duration: 0.5, ease: CINEMATIC_EASE }}
                                    className={`w-9 h-[2.5px] bg-white rounded-full mb-4 ${isRtl ? 'origin-right' : 'origin-left'}`}
                                />

                                {/* Eyebrow */}
                                <motion.p
                                    initial={{ opacity: 0, y: 14 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: 0.06, ease: CINEMATIC_EASE }}
                                    className="text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-white/85"
                                >
                                    {courseTagline}
                                </motion.p>

                                {/* Giant Bold White Course Title */}
                                <motion.h1
                                    initial={{ opacity: 0, y: 22 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.65, delay: 0.14, ease: CINEMATIC_EASE }}
                                    className={`mt-3 text-4xl sm:text-6xl lg:text-[4.15rem] xl:text-[4.65rem] font-black text-white uppercase drop-shadow-[0_6px_28px_rgba(0,0,0,0.45)] ${
                                        isAr
                                            ? 'leading-[1.18] tracking-normal'
                                            : 'leading-[0.98] tracking-[-0.03em]'
                                    }`}
                                >
                                    {courseTitle}
                                </motion.h1>

                                {/* Short Description */}
                                <motion.p
                                    initial={{ opacity: 0, y: 18 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.24, ease: CINEMATIC_EASE }}
                                    className="mt-5 text-sm sm:text-base md:text-lg text-white/85 leading-relaxed max-w-xl font-normal drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]"
                                >
                                    {courseShortDesc}
                                </motion.p>

                                {/* Minimal Editorial CTA Row */}
                                <motion.div
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.55, delay: 0.34, ease: CINEMATIC_EASE }}
                                    className="mt-8 flex flex-wrap items-center gap-3"
                                >
                                    <button
                                        type="button"
                                        onClick={() => setView('course')}
                                        className="inline-flex items-center gap-2.5 bg-white hover:bg-slate-100 text-slate-950 px-6 sm:px-7 py-3.5 rounded-full font-bold text-xs sm:text-sm tracking-wide shadow-[0_14px_34px_-8px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 cursor-pointer"
                                    >
                                        <Play className="w-4 h-4 text-[#00AEEF] fill-[#00AEEF]" />
                                        <span>{isAr ? 'ابدأ رحلتك الآن' : 'Start Your Journey'}</span>
                                        <ArrowIcon className="w-4 h-4" />
                                    </button>

                                    <a
                                        href="#course-details"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            document.getElementById('course-details')?.scrollIntoView({ behavior: 'smooth' });
                                        }}
                                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.10] hover:bg-white/[0.20] text-white border border-white/35 backdrop-blur-md text-xs sm:text-sm font-bold tracking-wide transition-all duration-200 cursor-pointer"
                                    >
                                        <span>{isAr ? 'استعراض المنهج' : 'Explore Modules'}</span>
                                        <ArrowDown size={14} />
                                    </a>
                                </motion.div>
                            </div>
                        </div>

                        {/* Bottom Telemetry Bar */}
                        <div className="relative z-10 max-w-6xl mx-auto w-full px-5 sm:px-8 lg:px-10 pb-24 md:pb-10 pt-4">
                            <div className="pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
                                <div className="grid grid-cols-3 gap-6 sm:gap-10 max-w-lg">
                                    {heroMetrics.map((m, idx) => (
                                        <div key={idx}>
                                            <div className="text-lg sm:text-2xl font-black text-white leading-tight tracking-tight">
                                                {m.value}
                                            </div>
                                            <div className="text-[10.5px] sm:text-xs text-white/65 font-medium mt-0.5">
                                                {m.label}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex items-baseline gap-1 font-mono self-end" dir="ltr">
                                    <span className="text-2xl sm:text-3xl font-black text-white tabular-nums">01</span>
                                    <span className="text-xs sm:text-sm font-semibold text-white/50 tabular-nums">
                                        / 03 · PHARMACY
                                    </span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* =====================================================================
                        2. EDITORIAL HIGHLIGHTS GRID (HOME APPLE-CARD ELEVATED LANGUAGE)
                    ===================================================================== */}
                    <section
                        id="course-details"
                        className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70"
                    >
                        <div className="max-w-6xl mx-auto">
                            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                                <div>
                                    <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                                        {isAr ? 'ماذا ستتعلم في هذا الكورس؟' : 'What’s Included in This Masterclass'}
                                    </h2>
                                    <p className="text-sm sm:text-base text-slate-500 mt-1.5">
                                        {isAr
                                            ? 'منهج تطبيقي يجمع بين الأمانة العلمية والنتائج التجارية المستدامة للصيدليات الحديثة.'
                                            : 'A practical curriculum blending clinical ethics with sustainable pharmacy revenue growth.'}
                                    </p>
                                </div>
                                <span className="font-mono text-xs font-bold text-slate-400 shrink-0">
                                    0{COURSE_CONTENT.length} · {isAr ? 'وحدات تدريبية' : 'MODULES'}
                                </span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
                                {keyHighlights.map((item, idx) => {
                                    const accent = CALM_STEP_COLORS[idx % CALM_STEP_COLORS.length];
                                    const Icon = item.icon;
                                    return (
                                        <motion.div
                                            key={idx}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.45, delay: idx * 0.05, ease: CINEMATIC_EASE }}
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
                                                    <span className="font-mono text-xs font-bold text-slate-300">
                                                        {String(idx + 1).padStart(2, '0')}
                                                    </span>
                                                </div>
                                                <h3 className="text-base sm:text-lg font-bold text-[#171717] mb-2 leading-snug group-hover:text-[#0284c7] transition-colors">
                                                    {item.title}
                                                </h3>
                                            </div>
                                            <div>
                                                <div className="h-px w-full bg-[#EFEFF1] my-3.5" />
                                                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-normal">
                                                    {item.desc}
                                                </p>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </div>
                    </section>

                    {/* =====================================================================
                        3. KEY SKILLS & OUTCOMES (CALM IMPACT GRID)
                    ===================================================================== */}
                    <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70 bg-white/60">
                        <div className="max-w-6xl mx-auto">
                            <div className="mb-9">
                                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                                    {isAr ? 'مخرجات التدريب العملية' : 'Practical Outcomes for Pharmacists'}
                                </h2>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                                {courseBenefits.map((benefit, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, y: 16 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.4, delay: idx * 0.04 }}
                                        className="flex items-start gap-3.5 bg-white p-5 rounded-[22px] border border-slate-200/70 shadow-[0_8px_24px_-10px_rgba(15,23,42,0.05)] hover:border-[#00AEEF]/40 transition-all duration-200"
                                    >
                                        <div className="w-8 h-8 rounded-[11px] bg-[#EFF7FD] text-[#1C71BF] flex items-center justify-center shrink-0 mt-0.5">
                                            <Check size={15} strokeWidth={2.75} />
                                        </div>
                                        <p className="text-sm font-semibold leading-relaxed text-slate-800">{benefit}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* =====================================================================
                        4. CURRICULUM ROADMAP + STICKY COURSE PREVIEW CARD (EXACT SERVICE DNA)
                    ===================================================================== */}
                    <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70">
                        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                            {/* Modules Column */}
                            <div className="lg:col-span-7">
                                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-7 tracking-tight">
                                    {isAr ? 'محتوى الوحدات التدريبية' : 'Course Curriculum & Roadmap'}
                                </h2>

                                <div className="space-y-3.5">
                                    {COURSE_CONTENT.map((module, idx) => {
                                        const badgeColor = CALM_STEP_COLORS[idx % CALM_STEP_COLORS.length];
                                        return (
                                            <motion.div
                                                key={module.id}
                                                initial={{ opacity: 0, y: 14 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 0.4, delay: idx * 0.04 }}
                                                className="bg-white rounded-[22px] p-5 sm:p-6 border border-slate-200/65 shadow-[0_10px_30px_-14px_rgba(15,23,42,0.06)] flex items-start gap-4"
                                            >
                                                <span
                                                    className="w-10 h-10 rounded-[14px] text-white font-mono font-bold text-sm flex items-center justify-center shrink-0 shadow-xs"
                                                    style={{ backgroundColor: badgeColor }}
                                                >
                                                    {String(idx + 1).padStart(2, '0')}
                                                </span>
                                                <div className="min-w-0 flex-1">
                                                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                                                        <h3 className="font-bold text-base sm:text-lg text-[#171717] leading-snug">
                                                            {module.title}
                                                        </h3>
                                                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-400 bg-slate-50 px-2.5 py-1 rounded-full border border-slate-100 shrink-0">
                                                            <Clock size={11} />
                                                            {module.duration}
                                                        </span>
                                                    </div>
                                                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                                                        {module.description}
                                                    </p>
                                                </div>
                                            </motion.div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Sticky Editorial Apple-Style Course Card */}
                            <div className="lg:col-span-5 lg:sticky lg:top-24">
                                <div className="bg-white rounded-[30px] p-2.5 border border-slate-200/60 shadow-[0_20px_50px_-14px_rgba(15,23,42,0.08),0_4px_14px_-2px_rgba(15,23,42,0.04)]">
                                    <div className="relative w-full aspect-[4/3] rounded-[22px] overflow-hidden bg-[#121412] shadow-[0_14px_26px_-10px_rgba(0,0,0,0.28)]">
                                        <img
                                            src={PHARMACY_SALES_COVER}
                                            alt={courseTitle}
                                            loading="lazy"
                                            className="w-full h-full object-cover"
                                        />
                                        <div
                                            className="absolute inset-0 pointer-events-none"
                                            style={{
                                                background:
                                                    'linear-gradient(180deg, rgba(12,14,12,0) 35%, rgba(12,14,12,0.78) 72%, rgba(12,14,12,0.96) 100%)',
                                            }}
                                        />
                                        <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-3">
                                            <div className="min-w-0">
                                                <p className="text-white font-semibold text-sm leading-snug truncate">
                                                    {courseTitle}
                                                </p>
                                                <p className="text-white/60 text-[11px] truncate mt-0.5">
                                                    {isAr ? 'فيديو + اختبارات + شهادة معتمدة' : 'Video + Quizzes + Certificate'}
                                                </p>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => setView('course')}
                                                className="shrink-0 px-4 py-2 rounded-[12px] bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/15 text-white font-medium text-xs transition-colors cursor-pointer"
                                            >
                                                {isAr ? 'ابدأ الآن' : 'Start Now'}
                                            </button>
                                        </div>
                                    </div>

                                    <div className="px-3 pt-4 pb-2.5">
                                        <div className="grid grid-cols-3 gap-2">
                                            <div>
                                                <div className="text-xs sm:text-[13px] font-bold text-[#171717] truncate">
                                                    {COURSE_CONTENT.length} {isAr ? 'وحدات' : 'Modules'}
                                                </div>
                                                <div className="text-[10px] text-[#9A9FA6] truncate mt-0.5">
                                                    {isAr ? 'شامل الامتحان' : 'Incl. Exam'}
                                                </div>
                                            </div>
                                            <div>
                                                <div className="text-xs sm:text-[13px] font-bold text-[#171717] truncate">
                                                    {isAr ? '6 ساعات' : '6 Hours'}
                                                </div>
                                                <div className="text-[10px] text-[#9A9FA6] truncate mt-0.5">
                                                    {isAr ? 'المدة' : 'Duration'}
                                                </div>
                                            </div>
                                            <div>
                                                <div className="text-xs sm:text-[13px] font-bold text-[#171717] truncate">
                                                    {isAr ? 'متقدم' : 'Advanced'}
                                                </div>
                                                <div className="text-[10px] text-[#9A9FA6] truncate mt-0.5">
                                                    {isAr ? 'المستوى' : 'Level'}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="h-px w-full bg-[#EFEFF1] my-3" />
                                        <p className="text-[11.5px] text-slate-500 leading-relaxed mb-4">
                                            {isAr
                                                ? 'موجّه للصيادلة ومديري فروع وسلاسل الصيدليات في مصر والسعودية وإيطاليا لتعزيز الاستشارة الإكلينيكية والمبيعات الأخلاقية.'
                                                : 'Built for community pharmacists and pharmacy chains across Egypt, Saudi Arabia & Italy to elevate clinical consultation and ethical sales.'}
                                        </p>
                                        <button
                                            type="button"
                                            onClick={() => setView('course')}
                                            className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-[#00AEEF] text-white px-6 py-3 rounded-full font-bold text-xs sm:text-sm transition-colors w-full cursor-pointer"
                                        >
                                            <span>{isAr ? 'ابدأ رحلتك الآن' : 'Start Your Journey'}</span>
                                            <ArrowIcon className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* =====================================================================
                        5. CINEMATIC PHOTO-BACKED BOTTOM CTA BANNER
                    ===================================================================== */}
                    <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8">
                        <div className="max-w-6xl mx-auto">
                            <div className="relative rounded-[32px] overflow-hidden bg-[#0a0f18] p-8 sm:p-12 md:p-14 shadow-[0_24px_60px_-16px_rgba(15,23,42,0.22)]">
                                <img
                                    src={PHARMACY_SALES_COVER}
                                    alt=""
                                    aria-hidden="true"
                                    loading="lazy"
                                    className="absolute inset-0 w-full h-full object-cover opacity-40"
                                />
                                <div
                                    className="absolute inset-0 pointer-events-none"
                                    style={{
                                        background:
                                            'linear-gradient(135deg, rgba(6,10,18,0.92) 0%, rgba(6,10,18,0.74) 55%, rgba(6,10,18,0.88) 100%)',
                                    }}
                                />

                                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-7">
                                    <div className="max-w-xl text-start">
                                        <span className="inline-block w-8 h-[2px] bg-[#00AEEF] mb-3.5" />
                                        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/75 mb-2">
                                            <ShieldCheck className="w-4 h-4 text-[#6DB35B]" />
                                            <span>MEDESTRA VERIFIED CREDENTIALS</span>
                                        </div>
                                        <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight tracking-tight">
                                            {isAr ? 'ارتقِ بمستوى استشاراتك داخل الصيدلية اليوم' : 'Elevate Your Pharmacy Practice Today'}
                                        </h2>
                                        <p className="text-sm sm:text-base text-white/75 mt-3 leading-relaxed">
                                            {isAr
                                                ? 'شاهد المحاضرات، اجتز اختبارات الفهم والاختبار النهائي، واستلم شهادتك الموثقة من أكاديمية ميديسترا.'
                                                : 'Watch every module, complete the interactive quizzes and final exam, and unlock your official Medestra Academy certificate.'}
                                        </p>
                                    </div>

                                    <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                                        <button
                                            type="button"
                                            onClick={() => setView('course')}
                                            className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-slate-100 text-slate-950 font-bold text-sm px-7 py-4 rounded-full shadow-xl hover:-translate-y-0.5 active:scale-[0.98] transition-all cursor-pointer"
                                        >
                                            <Play className="w-4 h-4 text-[#00AEEF] fill-[#00AEEF]" />
                                            <span>{isAr ? 'ابدأ الكورس الآن' : 'Start Course Now'}</span>
                                        </button>
                                        <Link
                                            to={localizedPath('/courses')}
                                            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/[0.10] hover:bg-white/[0.20] text-white font-bold text-sm border border-white/30 backdrop-blur-md transition-all"
                                        >
                                            <span>{isAr ? 'استكشف جميع الكورسات' : 'Explore All Courses'}</span>
                                            <ArrowUpRight className="w-4 h-4" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <Footer />
                    <WhatsAppButton />
                </>
            )}

            {/* Course View */}
            {view === 'course' && (
                <div className="flex h-screen overflow-hidden bg-gray-50">

                    {/* Sidebar */}
                    <motion.aside
                        initial={{ x: -300 }}
                        animate={{ x: sidebarOpen ? 0 : -320 }}
                        className="fixed md:relative z-30 w-80 h-full bg-white border-r border-gray-200 flex flex-col shrink-0 shadow-xl"
                    >
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-white">
                            <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView('landing')}>
                                <BrandLogo className="w-10 h-10" />
                                <span className="font-display font-bold text-xl tracking-tight text-gray-900">Medestra Academy</span>
                            </div>
                            <button onClick={() => setSidebarOpen(false)} className="md:hidden text-gray-400 hover:text-gray-600">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="p-6 border-b border-gray-100 bg-gray-50/50">
                            <div className="flex justify-between text-xs text-gray-500 mb-2 uppercase tracking-wider font-bold">
                                <span>Your Progress</span>
                                <span>{Math.round(progress)}%</span>
                            </div>
                            <div className="h-3 w-full bg-gray-200 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-gradient-to-r from-brand-blue to-brand-green transition-all duration-500 rounded-full"
                                    style={{ width: `${progress}%` }}
                                ></div>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto py-4">
                            <div className="px-6 pb-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Curriculum</div>
                            <div className="space-y-2 px-3">
                                {/* Introduction Item */}
                                <button
                                    onClick={() => setActiveModuleId('intro')}
                                    className={cn(
                                        "w-full px-4 py-3 flex items-center gap-3 text-left transition-all rounded-xl relative group",
                                        activeModuleId === 'intro' ? "bg-brand-blue/10 text-brand-blue" : "hover:bg-gray-100 text-gray-600"
                                    )}
                                >
                                    <div className={cn(
                                        "w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors shadow-sm",
                                        activeModuleId === 'intro' ? "bg-brand-blue text-white" : "bg-white border-2 border-gray-200 text-gray-400"
                                    )}>
                                        <BookOpen size={14} />
                                    </div>
                                    <span className={cn("text-sm font-bold", activeModuleId === 'intro' ? "text-brand-blue" : "text-gray-700")}>
                                        Introduction & Roadmap
                                    </span>
                                </button>

                                {COURSE_CONTENT.map((module, index) => {
                                    const isActive = activeModuleId === module.id;
                                    const isCompleted = completedModules.includes(module.id);
                                    // A module is unlocked only if it's the first one, or the previous module is completed
                                    const isLocked = index > 0 && !completedModules.includes(COURSE_CONTENT[index - 1].id);

                                    return (
                                        <button
                                            key={module.id}
                                            onClick={() => !isLocked && setActiveModuleId(module.id)}
                                            disabled={isLocked}
                                            className={cn(
                                                "w-full px-4 py-3 flex items-start gap-3 text-left transition-all rounded-xl relative group",
                                                isActive ? "bg-brand-blue/10 text-brand-blue" : "hover:bg-gray-100 text-gray-600",
                                                isLocked ? "opacity-40 cursor-not-allowed" : "cursor-pointer"
                                            )}
                                        >
                                            <div className={cn(
                                                "mt-0.5 w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors shadow-sm",
                                                isCompleted
                                                    ? "bg-brand-green text-white"
                                                    : isActive
                                                        ? "bg-brand-blue text-white"
                                                        : isLocked
                                                            ? "bg-gray-100 border-2 border-gray-200 text-gray-300"
                                                            : "bg-white border-2 border-gray-200 text-gray-400"
                                            )}>
                                                {isCompleted
                                                    ? <CheckCircle size={14} />
                                                    : isLocked
                                                        ? <Lock size={11} />
                                                        : <span className="text-[10px] font-bold">{index + 1}</span>
                                                }
                                            </div>

                                            <div className="flex-1">
                                                <h4 className={cn("text-sm font-bold mb-0.5 leading-normal", isActive ? "text-brand-blue" : isLocked ? "text-gray-400" : "text-gray-700")}>
                                                    {module.title}
                                                </h4>
                                                <div className="flex items-center gap-2 text-xs opacity-70 font-medium">
                                                    <Clock size={10} />
                                                    <span>{isLocked ? 'Locked' : module.duration}</span>
                                                </div>
                                            </div>

                                            {isLocked && <Lock size={13} className="self-center text-gray-300 shrink-0" />}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="p-6 border-t border-gray-100 bg-gray-50/50 space-y-3">
                            <button
                                onClick={handleGetCertificate}
                                disabled={!finalExamCompleted}
                                className={cn(
                                    "w-full py-3 rounded-xl flex flex-col items-center justify-center gap-0.5 text-sm font-bold transition-all",
                                    finalExamCompleted
                                        ? "bg-gradient-to-r from-brand-yellow to-orange-400 text-white shadow-lg shadow-orange-400/30 hover:shadow-xl hover:shadow-orange-400/40 hover:-translate-y-0.5 ring-2 ring-brand-yellow/30"
                                        : "bg-gray-100 text-gray-400 cursor-not-allowed border-2 border-dashed border-gray-200"
                                )}
                            >
                                <div className="flex items-center gap-2">
                                    {finalExamCompleted ? <Award size={18} /> : <Lock size={16} />}
                                    Claim Certificate
                                </div>
                                <span className={cn(
                                    "text-[10px] font-medium uppercase tracking-wider opacity-80",
                                    finalExamCompleted ? "text-white/90" : "text-gray-400"
                                )}>
                                    {finalExamCompleted ? 'Unlocked Premium Access' : 'Complete Exam to Unlock'}
                                </span>
                            </button>

                            <button
                                onClick={() => {
                                    if (confirm('Are you sure you want to reset your progress?')) {
                                        setCompletedModules([]);
                                        setActiveModuleId(COURSE_CONTENT[0].id);
                                    }
                                }}
                                className="w-full text-xs text-gray-400 hover:text-brand-red transition flex items-center justify-center gap-1 font-medium"
                            >
                                Reset Progress
                            </button>
                        </div>
                    </motion.aside>

                    {/* Main Content */}
                    <main ref={mainContentRef} className="flex-1 flex flex-col h-full relative overflow-y-auto bg-[#F8FAFC]">
                        {/* Mobile Header */}
                        <div className="md:hidden flex items-center justify-between p-4 border-b border-gray-200 bg-white sticky top-0 z-20 shadow-sm">
                            <div className="flex items-center gap-2">
                                <BrandLogo className="w-8 h-8" />
                                <span className="font-display font-bold text-gray-900">Medestra Academy</span>
                            </div>
                            <button onClick={() => setSidebarOpen(true)} className="text-gray-600">
                                <Menu size={24} />
                            </button>
                        </div>

                        {/* Content Area */}
                        <div className="flex-1 max-w-4xl mx-auto w-full p-6 md:p-12">
                            <div className="mb-8">
                                <button
                                    onClick={() => setView('landing')}
                                    className="flex items-center gap-2 text-gray-500 hover:text-brand-blue text-sm mb-6 transition font-medium"
                                >
                                    <ArrowLeft size={16} /> Back to Home
                                </button>

                                {activeModuleId === 'intro' ? (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="space-y-16"
                                    >
                                        {/* Hero Section */}
                                        <div className="relative bg-white rounded-[2.5rem] p-8 md:p-12 overflow-hidden border border-gray-100 shadow-2xl shadow-brand-blue/5">
                                            {/* Background Decor */}
                                            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-to-bl from-brand-blue/5 to-transparent rounded-bl-full -mr-20 -mt-20 pointer-events-none" />
                                            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-gradient-to-tr from-brand-yellow/5 to-transparent rounded-tr-full -ml-20 -mb-20 pointer-events-none" />

                                            <div className="relative z-10">
                                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-blue/5 text-brand-blue text-xs font-bold uppercase tracking-widest mb-8">
                                                    <Zap size={14} fill="currentColor" />
                                                    Interactive Course Roadmap
                                                </div>
                                                <h1 className="text-4xl md:text-6xl font-display font-black text-gray-900 mb-6 leading-normal tracking-tight">
                                                    Your Journey to <br className="hidden md:block" />
                                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-purple-600">Mastery Begins Here</span>
                                                </h1>
                                                <p className="text-xl text-gray-600 max-w-2xl leading-relaxed mb-10">
                                                    Transform your pharmacy practice. This course isn't just about sales; it's about patient care, clinical authority, and sustainable business growth.
                                                </p>

                                                <div className="flex flex-wrap items-center gap-8 text-sm font-bold text-gray-500">
                                                    <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-xl border border-gray-100">
                                                        <div className="w-2.5 h-2.5 rounded-full bg-brand-green shadow-sm shadow-brand-green/50" />
                                                        {completedModules.length} Completed
                                                    </div>
                                                    <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-xl border border-gray-100">
                                                        <div className="w-2.5 h-2.5 rounded-full bg-brand-blue animate-pulse" />
                                                        {COURSE_CONTENT.length - completedModules.length} Remaining
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Introduction Video */}
                                        <div className="max-w-4xl mx-auto px-2 md:px-4 mb-16">
                                            <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100">
                                                <div className="bg-brand-blue/5 p-4 border-b border-gray-100">
                                                    <h3 className="font-display font-bold text-gray-900 flex items-center gap-2">
                                                        <Play size={18} className="text-brand-blue" />
                                                        Course Introduction
                                                    </h3>
                                                </div>
                                                <div className="aspect-video bg-gray-900 w-full relative">
                                                    <iframe
                                                        src="https://drive.google.com/file/d/1E07A1HYHN3jgcJGHjLdK2rSSEio4Sl1_/preview"
                                                        className="w-full h-full border-0 absolute top-0 left-0"
                                                        allow="autoplay; fullscreen"
                                                        allowFullScreen
                                                        title="Course Introduction"
                                                    ></iframe>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Interactive Roadmap */}
                                        <div className="max-w-4xl mx-auto px-2 md:px-4">
                                            {COURSE_CONTENT.map((module, index) => {
                                                const isCompleted = completedModules.includes(module.id);
                                                const isNext = !isCompleted && (index === 0 || completedModules.includes(COURSE_CONTENT[index - 1].id));
                                                const isLocked = !isCompleted && !isNext;
                                                const Icon = module.icon;

                                                return (
                                                    <motion.div
                                                        key={module.id}
                                                        initial={{ opacity: 0, y: 30 }}
                                                        whileInView={{ opacity: 1, y: 0 }}
                                                        viewport={{ once: true, margin: "-50px" }}
                                                        transition={{ delay: index * 0.1 }}
                                                        className="relative pl-16 md:pl-32 pb-16 last:pb-0 group"
                                                    >
                                                        {/* Connecting Line */}
                                                        {index !== COURSE_CONTENT.length - 1 && (
                                                            <div className="absolute left-[27px] md:left-[59px] top-14 bottom-0 w-1 md:w-1.5 bg-gray-100 rounded-full overflow-hidden">
                                                                <motion.div
                                                                    initial={{ height: "0%" }}
                                                                    animate={{ height: isCompleted ? "100%" : "0%" }}
                                                                    transition={{ duration: 1, ease: "easeInOut" }}
                                                                    className="w-full bg-brand-green"
                                                                />
                                                            </div>
                                                        )}

                                                        {/* Node Icon */}
                                                        <button
                                                            onClick={() => !isLocked && setActiveModuleId(module.id)}
                                                            disabled={isLocked}
                                                            className={cn(
                                                                "absolute left-2 md:left-10 top-0 w-14 h-14 rounded-2xl rotate-3 flex items-center justify-center border-[5px] z-10 transition-all duration-500 shadow-xl",
                                                                isCompleted
                                                                    ? "bg-brand-green border-brand-green text-white rotate-0 scale-100"
                                                                    : isNext
                                                                        ? "bg-white border-brand-blue text-brand-blue -rotate-6 scale-110 shadow-brand-blue/30 ring-4 ring-brand-blue/10"
                                                                        : "bg-gray-50 border-gray-200 text-gray-300 rotate-0 grayscale"
                                                            )}
                                                        >
                                                            {isCompleted ? <CheckCircle size={24} strokeWidth={3} /> :
                                                                isLocked ? <Lock size={20} /> :
                                                                    <span className="text-lg font-black">{index + 1}</span>}
                                                        </button>

                                                        {/* Content Card */}
                                                        <div
                                                            onClick={() => !isLocked && setActiveModuleId(module.id)}
                                                            className={cn(
                                                                "relative bg-white p-8 rounded-[2rem] border transition-all duration-300 cursor-pointer overflow-hidden",
                                                                isNext
                                                                    ? "border-brand-blue shadow-2xl shadow-brand-blue/10 scale-[1.02] ring-1 ring-brand-blue/20"
                                                                    : "border-gray-100 shadow-lg shadow-gray-200/50 hover:shadow-xl hover:-translate-y-1",
                                                                isLocked ? "opacity-60 cursor-not-allowed grayscale-[0.5]" : ""
                                                            )}
                                                        >
                                                            {/* Active Indicator Strip */}
                                                            {isNext && <div className="absolute left-0 top-0 bottom-0 w-2 bg-brand-blue" />}

                                                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                                                                <div className="flex items-center gap-3">
                                                                    <div className={cn(
                                                                        "p-2.5 rounded-xl",
                                                                        isCompleted ? "bg-brand-green/10 text-brand-green" : isNext ? "bg-brand-blue/10 text-brand-blue" : "bg-gray-100 text-gray-400"
                                                                    )}>
                                                                        <Icon size={20} />
                                                                    </div>
                                                                    <span className={cn(
                                                                        "text-xs font-bold uppercase tracking-widest",
                                                                        isCompleted ? "text-brand-green" : isNext ? "text-brand-blue" : "text-gray-400"
                                                                    )}>
                                                                        Module 0{index + 1}
                                                                    </span>
                                                                </div>
                                                                <span className="text-xs font-bold text-gray-400 flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100 w-fit">
                                                                    <Clock size={12} /> {module.duration}
                                                                </span>
                                                            </div>

                                                            <h3 className={cn(
                                                                "text-2xl font-bold mb-3 font-display",
                                                                isCompleted ? "text-gray-800" : isNext ? "text-brand-blue" : "text-gray-600"
                                                            )}>
                                                                {module.title}
                                                            </h3>

                                                            <p className="text-gray-600 leading-relaxed mb-6">
                                                                {module.description}
                                                            </p>

                                                            {/* Action Footer */}
                                                            <div className="flex items-center gap-2 text-sm font-bold">
                                                                {isCompleted ? (
                                                                    <span className="text-brand-green flex items-center gap-1">
                                                                        <CheckCircle size={16} /> Completed
                                                                    </span>
                                                                ) : isNext ? (
                                                                    <span className="text-brand-blue flex items-center gap-1 group-hover:gap-2 transition-all">
                                                                        Start Module <ChevronRight size={16} />
                                                                    </span>
                                                                ) : (
                                                                    <span className="text-gray-400 flex items-center gap-1">
                                                                        <Lock size={14} /> Locked
                                                                    </span>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </motion.div>
                                                );
                                            })}

                                            {/* Certificate Node */}
                                            <motion.div
                                                initial={{ opacity: 0 }}
                                                whileInView={{ opacity: 1 }}
                                                viewport={{ once: true }}
                                                className="relative pl-16 md:pl-32 pt-8"
                                            >
                                                {/* Line from last module */}
                                                <div className="absolute left-[27px] md:left-[59px] top-[-30px] bottom-20 w-1 md:w-1.5 bg-gray-100 rounded-full overflow-hidden">
                                                    <motion.div
                                                        initial={{ height: "100%" }}
                                                        animate={{ height: "100%" }}
                                                        transition={{ duration: 1 }}
                                                        className="w-full bg-brand-yellow"
                                                    />
                                                </div>

                                                <div className={cn(
                                                    "absolute left-2 md:left-10 top-2 w-14 h-14 rounded-full border-[5px] flex items-center justify-center z-10 transition-all duration-500",
                                                    "bg-brand-yellow border-brand-yellow text-white shadow-xl shadow-brand-yellow/30"
                                                )}>
                                                    <Award size={24} />
                                                </div>

                                                <div className={cn(
                                                    "p-8 rounded-[2rem] border-2 border-dashed transition-all text-center md:text-left",
                                                    "border-brand-yellow bg-brand-yellow/5"
                                                )}>
                                                    <h3 className={cn("text-xl font-bold mb-2", "text-gray-900")}>
                                                        Course Certificate
                                                    </h3>
                                                    <p className="text-gray-500">
                                                        {finalExamCompleted
                                                            ? "Your certificate is unlocked and ready to claim!"
                                                            : "Finish the final exam to unlock your official certification."}
                                                    </p>
                                                    {finalExamCompleted ? (
                                                        <button
                                                            onClick={handleGetCertificate}
                                                            className="mt-4 px-6 py-2 bg-brand-yellow text-white font-bold rounded-xl shadow-lg hover:bg-yellow-500 transition"
                                                        >
                                                            Claim Now
                                                        </button>
                                                    ) : (
                                                        <div className="mt-4 px-6 py-3 bg-gray-100 text-gray-400 font-bold rounded-xl flex items-center justify-center gap-2 border border-gray-200">
                                                            <Lock size={16} />
                                                            Complete Final Exam to Claim
                                                        </div>
                                                    )}
                                                </div>
                                            </motion.div>
                                        </div>

                                        <div className="mt-16 flex justify-center pb-12">
                                            <button
                                                onClick={() => setActiveModuleId(COURSE_CONTENT[0].id)}
                                                className="px-10 py-5 bg-brand-blue text-white font-bold text-xl rounded-2xl hover:bg-blue-600 transition shadow-2xl shadow-blue-500/30 flex items-center gap-3 hover:scale-105 active:scale-95"
                                            >
                                                Start Your Journey <ChevronRight size={24} />
                                            </button>
                                        </div>
                                    </motion.div>
                                ) : (
                                    <>
                                        <div className="flex items-center gap-3 mb-4">
                                            <span className="px-3 py-1 bg-brand-blue/10 text-brand-blue text-xs font-bold uppercase rounded-full">
                                                Module {COURSE_CONTENT.findIndex(m => m.id === activeModuleId) + 1}
                                            </span>
                                            <span className="text-gray-500 text-sm flex items-center gap-1 font-medium">
                                                <Clock size={14} /> {activeModule.duration}
                                            </span>
                                        </div>
                                        <h1 className="text-3xl md:text-4xl font-display font-black text-gray-900 mb-4">{activeModule.title}</h1>
                                        <p className="text-gray-600 text-lg font-medium max-w-3xl leading-relaxed">{activeModule.description}</p>
                                    </>
                                )}
                            </div>

                            {/* Reading Content - Only show if NOT intro */}
                            {activeModuleId !== 'intro' && (
                                <>
                                    <div className="bg-white border border-gray-100 p-8 md:p-12 rounded-3xl mb-12 shadow-sm relative overflow-hidden">
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-yellow/10 rounded-bl-full -mr-10 -mt-10"></div>

                                        <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed font-normal relative z-10">
                                            {activeModule.content.videoUrl && (
                                                <div className="aspect-video bg-gray-900 w-full rounded-2xl overflow-hidden shadow-lg border border-gray-100 mb-8">
                                                    <iframe
                                                        src={activeModule.content.videoUrl}
                                                        className="w-full h-full border-0"
                                                        allow="autoplay; fullscreen"
                                                        allowFullScreen
                                                        title="Module Video"
                                                    ></iframe>
                                                </div>
                                            )}
                                            {activeModule.content.text && activeModule.content.text.split('\n\n').map((paragraph, idx) => (
                                                <p key={idx} className="mb-6 last:mb-0">
                                                    {paragraph.split(/(\*\*.*?\*\*)/).map((part, i) =>
                                                        part.startsWith('**') && part.endsWith('**') ? (
                                                            <strong key={i} className="text-gray-900 font-bold">
                                                                {part.slice(2, -2)}
                                                            </strong>
                                                        ) : (
                                                            part
                                                        )
                                                    )}
                                                </p>
                                            ))}
                                        </div>

                                        <div className="mt-12 pt-8 border-t border-gray-100 relative z-10">
                                            <h3 className="text-xl font-display font-bold text-gray-900 mb-6 flex items-center gap-3">
                                                <div className="bg-brand-yellow/20 p-2 rounded-lg text-brand-yellow">
                                                    <Star size={20} fill="currentColor" />
                                                </div>
                                                Key Takeaways
                                            </h3>
                                            <div className="grid md:grid-cols-2 gap-4">
                                                {activeModule.content.keyTakeaways.map((point, i) => (
                                                    <div key={i} className="flex items-start gap-3 bg-gray-50 p-5 rounded-2xl border border-gray-100 hover:border-brand-blue/20 transition-colors">
                                                        <div className="bg-brand-blue text-white rounded-full p-1 mt-0.5 shrink-0">
                                                            <CheckCircle size={14} strokeWidth={3} />
                                                        </div>
                                                        <span className="text-sm font-medium text-gray-700">{point}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Quiz Section */}
                                    <div className="mb-20">
                                        <h3 className="text-2xl font-display font-bold text-gray-900 mb-6 flex items-center gap-3 justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="bg-brand-red/10 p-2 rounded-xl text-brand-red">
                                                    <Award size={24} />
                                                </div>
                                                {activeModule.id === 'final-exam' ? 'Final Exam' : 'Knowledge Check'}
                                            </div>

                                            {/* Timer Display - Sticky Header */}
                                            {activeModule.id === 'final-exam' && examStarted && !quizCompleted && (
                                                <motion.div
                                                    initial={{ y: -20, opacity: 0 }}
                                                    animate={{ y: 0, opacity: 1 }}
                                                    className={cn(
                                                        "fixed top-4 right-4 z-50 flex items-center gap-3 px-6 py-3 rounded-full shadow-2xl border-2 backdrop-blur-md transition-all duration-500",
                                                        timeLeft < 60
                                                            ? "bg-red-50/90 border-red-500 text-red-600 shadow-red-500/30 scale-110"
                                                            : "bg-white/90 border-brand-blue/20 text-gray-900 shadow-brand-blue/10"
                                                    )}
                                                >
                                                    {/* Circular Progress Indicator */}
                                                    <div className="relative w-10 h-10 flex items-center justify-center">
                                                        <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                                                            {/* Background Circle */}
                                                            <path
                                                                className="text-gray-200"
                                                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                                                fill="none"
                                                                stroke="currentColor"
                                                                strokeWidth="4"
                                                            />
                                                            {/* Progress Circle */}
                                                            <path
                                                                className={cn(
                                                                    "transition-all duration-1000 ease-linear",
                                                                    timeLeft < 60 ? "text-red-500" : "text-brand-blue"
                                                                )}
                                                                strokeDasharray={`${(timeLeft / 300) * 100}, 100`}
                                                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                                                fill="none"
                                                                stroke="currentColor"
                                                                strokeWidth="4"
                                                                strokeLinecap="round"
                                                            />
                                                        </svg>
                                                        <div className="absolute inset-0 flex items-center justify-center">
                                                            <Clock size={16} className={cn(timeLeft < 60 ? "animate-ping text-red-500" : "text-brand-blue")} />
                                                        </div>
                                                    </div>

                                                    <div className="flex flex-col">
                                                        <span className="text-[10px] uppercase font-bold tracking-widest opacity-60 leading-none mb-1">Time Left</span>
                                                        <span className={cn(
                                                            "font-mono font-black text-2xl leading-none tabular-nums tracking-wider",
                                                            timeLeft < 60 && "animate-pulse text-red-600"
                                                        )}>
                                                            {formatTime(timeLeft)}
                                                        </span>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </h3>

                                        {/* Final Exam Start Screen */}
                                        {activeModule.id === 'final-exam' && !examStarted && !quizCompleted ? (
                                            <div className="bg-white border border-gray-200 p-12 rounded-3xl shadow-sm text-center">
                                                <div className="w-24 h-24 bg-brand-blue/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                                    <ShieldCheck size={48} className="text-brand-blue" />
                                                </div>
                                                <h3 className="text-3xl font-display font-bold text-gray-900 mb-4">Ready for the Final Exam?</h3>
                                                <p className="text-gray-600 text-lg mb-8 max-w-xl mx-auto">
                                                    You have <strong>5 minutes</strong> to complete <strong>5 case study questions</strong>.
                                                    This exam tests your ability to apply what you've learned in real-world scenarios.
                                                </p>
                                                <button
                                                    onClick={() => setExamStarted(true)}
                                                    className="px-10 py-4 bg-brand-blue text-white font-bold text-xl rounded-2xl hover:bg-blue-600 transition shadow-xl shadow-blue-500/20 transform hover:-translate-y-1"
                                                >
                                                    Start Exam Now
                                                </button>
                                            </div>
                                        ) : (
                                            !quizCompleted ? (
                                                <div className="bg-white border border-gray-200 p-8 rounded-3xl shadow-sm">
                                                    {/* Progress Bar for Quiz */}
                                                    <div className="mb-8">
                                                        <div className="flex justify-between text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                                                            <span>Question {currentQuestionIndex + 1} of {shuffledQuestions.length}</span>
                                                            <span>{Math.round(((currentQuestionIndex) / shuffledQuestions.length) * 100)}% Completed</span>
                                                        </div>
                                                        <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                                                            <div
                                                                className="h-full bg-brand-blue transition-all duration-300 rounded-full"
                                                                style={{ width: `${((currentQuestionIndex) / shuffledQuestions.length) * 100}%` }}
                                                            ></div>
                                                        </div>
                                                    </div>

                                                    <AnimatePresence mode="wait">
                                                        <motion.div
                                                            key={currentQuestionIndex}
                                                            initial={{ opacity: 0, x: 20 }}
                                                            animate={{ opacity: 1, x: 0 }}
                                                            exit={{ opacity: 0, x: -20 }}
                                                            transition={{ duration: 0.3 }}
                                                        >
                                                            <h4 className="text-xl font-bold text-gray-900 mb-6 leading-relaxed">
                                                                {shuffledQuestions[currentQuestionIndex].question}
                                                            </h4>

                                                            <div className="space-y-3 mb-8">
                                                                {shuffledQuestions[currentQuestionIndex].options.map((option, idx) => {
                                                                    const currentQuestionId = shuffledQuestions[currentQuestionIndex].id;
                                                                    const isSelected = quizAnswers[currentQuestionId] === idx;
                                                                    const isCorrect = shuffledQuestions[currentQuestionIndex].correctAnswer === idx;

                                                                    let buttonStyle = "border-gray-200 hover:bg-gray-50 hover:border-gray-300 text-gray-600";

                                                                    if (showExplanation) {
                                                                        if (isCorrect) {
                                                                            buttonStyle = "border-green-500 bg-green-50 text-green-700 font-bold ring-2 ring-green-500/20";
                                                                        } else if (isSelected && !isCorrect) {
                                                                            buttonStyle = "border-red-500 bg-red-50 text-red-700 opacity-50";
                                                                        } else {
                                                                            buttonStyle = "border-gray-100 opacity-40";
                                                                        }
                                                                    } else if (isSelected) {
                                                                        buttonStyle = "border-brand-blue bg-brand-blue/5 text-brand-blue font-bold ring-2 ring-brand-blue/20";
                                                                    }

                                                                    return (
                                                                        <button
                                                                            key={idx}
                                                                            onClick={() => !showExplanation && handleAnswerSelect(currentQuestionId, idx)}
                                                                            disabled={showExplanation}
                                                                            className={cn(
                                                                                "w-full text-left p-5 rounded-2xl border-2 transition-all flex justify-between items-center text-lg",
                                                                                buttonStyle
                                                                            )}
                                                                        >
                                                                            <span>{option}</span>
                                                                            {showExplanation && isCorrect && <CheckCircle size={24} className="text-green-500" />}
                                                                            {showExplanation && isSelected && !isCorrect && <X size={24} className="text-red-500" />}
                                                                        </button>
                                                                    );
                                                                })}
                                                            </div>

                                                            {/* Explanation & Next Button */}
                                                            {showExplanation && (
                                                                <motion.div
                                                                    initial={{ opacity: 0, y: 10 }}
                                                                    animate={{ opacity: 1, y: 0 }}
                                                                    className={cn(
                                                                        "p-6 rounded-2xl mb-6 border-l-4",
                                                                        quizAnswers[shuffledQuestions[currentQuestionIndex].id] === shuffledQuestions[currentQuestionIndex].correctAnswer
                                                                            ? "bg-green-50 border-green-500"
                                                                            : "bg-red-50 border-red-500"
                                                                    )}
                                                                >
                                                                    <div className="flex items-start gap-3">
                                                                        <div className={cn(
                                                                            "p-2 rounded-full shrink-0",
                                                                            quizAnswers[shuffledQuestions[currentQuestionIndex].id] === shuffledQuestions[currentQuestionIndex].correctAnswer
                                                                                ? "bg-green-200 text-green-700"
                                                                                : "bg-red-200 text-red-700"
                                                                        )}>
                                                                            {quizAnswers[shuffledQuestions[currentQuestionIndex].id] === shuffledQuestions[currentQuestionIndex].correctAnswer
                                                                                ? <CheckCircle size={20} />
                                                                                : <X size={20} />
                                                                            }
                                                                        </div>
                                                                        <div>
                                                                            <h5 className={cn(
                                                                                "font-bold text-lg mb-1",
                                                                                quizAnswers[shuffledQuestions[currentQuestionIndex].id] === shuffledQuestions[currentQuestionIndex].correctAnswer
                                                                                    ? "text-green-800"
                                                                                    : "text-red-800"
                                                                            )}>
                                                                                {quizAnswers[shuffledQuestions[currentQuestionIndex].id] === shuffledQuestions[currentQuestionIndex].correctAnswer
                                                                                    ? "Correct!"
                                                                                    : "Incorrect"
                                                                                }
                                                                            </h5>
                                                                            <p className="text-gray-700 leading-relaxed">
                                                                                {shuffledQuestions[currentQuestionIndex].explanation}
                                                                            </p>
                                                                        </div>
                                                                    </div>

                                                                    <div className="mt-6 flex justify-end">
                                                                        {quizAnswers[shuffledQuestions[currentQuestionIndex].id] === shuffledQuestions[currentQuestionIndex].correctAnswer ? (
                                                                            <button
                                                                                onClick={handleNextQuestion}
                                                                                className="px-8 py-3 bg-brand-blue text-white font-bold rounded-xl hover:bg-blue-600 transition shadow-lg flex items-center gap-2"
                                                                            >
                                                                                {currentQuestionIndex < shuffledQuestions.length - 1 ? "Next Question" : "Finish Module"} <ChevronRight size={20} />
                                                                            </button>
                                                                        ) : (
                                                                            <button
                                                                                onClick={handleNextQuestion}
                                                                                className="px-6 py-3 bg-white border-2 border-red-200 text-red-600 font-bold rounded-xl hover:bg-red-50 transition"
                                                                            >
                                                                                Try Again
                                                                            </button>
                                                                        )}
                                                                    </div>
                                                                </motion.div>
                                                            )}
                                                        </motion.div>
                                                    </AnimatePresence>
                                                </div>
                                            ) : (
                                                <div className="bg-green-50 border border-green-200 p-8 rounded-3xl text-center">
                                                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                                        <Award size={40} className="text-green-600" />
                                                    </div>
                                                    <h3 className="text-2xl font-bold text-green-800 mb-2">Module Completed!</h3>
                                                    <p className="text-green-700 mb-8 max-w-md mx-auto">
                                                        You've successfully mastered this topic. You can now proceed to the next module or review the content.
                                                    </p>

                                                    <div className="flex justify-center gap-4">
                                                        <button
                                                            onClick={() => {
                                                                setQuizCompleted(false);
                                                                setCurrentQuestionIndex(0);
                                                                setQuizAnswers({});
                                                                setShowExplanation(false);
                                                            }}
                                                            className="px-6 py-3 bg-white border border-green-200 text-green-700 font-bold rounded-xl hover:bg-green-100 transition"
                                                        >
                                                            Review Quiz
                                                        </button>

                                                        {COURSE_CONTENT.findIndex(m => m.id === activeModuleId) < COURSE_CONTENT.length - 1 && (
                                                            <button
                                                                onClick={() => {
                                                                    const currentIndex = COURSE_CONTENT.findIndex(m => m.id === activeModuleId);
                                                                    setActiveModuleId(COURSE_CONTENT[currentIndex + 1].id);
                                                                }}
                                                                className="px-8 py-3 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition shadow-lg flex items-center gap-2"
                                                            >
                                                                Next Module <ChevronRight size={20} />
                                                            </button>
                                                        )}
                                                    </div>
                                                </div>
                                            )
                                        )}
                                    </div>
                                </>
                            )}
                        </div>
                    </main>
                </div>
            )}

            {/* Name Input Modal */}
            <AnimatePresence>
                {nameInputOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden relative"
                        >
                            {/* Decorative Top Bar */}
                            <div className="h-2 w-full bg-gradient-to-r from-brand-blue via-brand-red to-brand-yellow"></div>

                            <div className="p-8">
                                <div className="flex items-center justify-between mb-8">
                                    <div>
                                        <h2 className="text-2xl font-display font-bold text-gray-900">
                                            Certificate Issuance
                                        </h2>
                                        <p className="text-sm text-gray-500 mt-1">
                                            Please enter your legal name as it appears on your ID.
                                        </p>
                                    </div>
                                    <div className="w-12 h-12 bg-brand-blue/5 rounded-full flex items-center justify-center text-brand-blue">
                                        <ShieldCheck size={24} />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-x-4 gap-y-5 relative overflow-hidden">
                                        {/* Watermark */}
                                        <div className="absolute -right-6 -bottom-6 opacity-[0.03] pointer-events-none">
                                            <BrandLogo className="w-32 h-32" />
                                        </div>

                                        <div className="col-span-2">
                                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">First Name</label>
                                            <input
                                                type="text"
                                                value={firstName}
                                                onChange={(e) => {
                                                    if (/^[a-zA-Z\s]*$/.test(e.target.value)) setFirstName(e.target.value);
                                                }}
                                                className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-gray-900 font-semibold focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 transition"
                                                autoFocus
                                            />
                                        </div>
                                        <div className="col-span-1">
                                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">Middle Name</label>
                                            <input
                                                type="text"
                                                value={secondName}
                                                onChange={(e) => {
                                                    if (/^[a-zA-Z\s]*$/.test(e.target.value)) setSecondName(e.target.value);
                                                }}
                                                className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-gray-900 font-semibold focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 transition"
                                            />
                                        </div>
                                        <div className="col-span-1">
                                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">Last Name</label>
                                            <input
                                                type="text"
                                                value={lastName}
                                                onChange={(e) => {
                                                    if (/^[a-zA-Z\s]*$/.test(e.target.value)) setLastName(e.target.value);
                                                }}
                                                className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-gray-900 font-semibold focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 transition"
                                            />
                                        </div>

                                        <div className="col-span-2">
                                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">Phone Number</label>
                                            <div className="flex gap-2">
                                                <select
                                                    value={countryCode}
                                                    onChange={(e) => setCountryCode(e.target.value)}
                                                    className="w-32 bg-white border border-gray-200 rounded-lg px-3 py-3 text-gray-900 font-semibold focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 transition text-sm shadow-sm"
                                                >
                                                    {COUNTRY_CODES.map(c => (
                                                        <option key={c.code + c.country} value={c.code}>
                                                            {c.country} ({c.code})
                                                        </option>
                                                    ))}
                                                </select>
                                                <input
                                                    type="tel"
                                                    value={phone}
                                                    onChange={(e) => {
                                                        const val = e.target.value.replace(/\D/g, '');
                                                        setPhone(val);
                                                    }}
                                                    className="flex-1 bg-white border border-gray-200 rounded-lg px-4 py-3 text-gray-900 font-semibold focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 transition"
                                                    placeholder="123456789"
                                                />
                                            </div>
                                        </div>
                                        <div className="col-span-2">
                                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">Email Address</label>
                                            <input
                                                type="email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-gray-900 font-semibold focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/10 transition"
                                            />
                                        </div>
                                    </div>

                                <div className="mt-8 flex items-center justify-end gap-3">
                                    <button
                                        onClick={() => setNameInputOpen(false)}
                                        className="px-5 py-2.5 text-sm font-bold text-gray-500 hover:text-gray-800 transition"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={() => {
                                            if (firstName.trim() && secondName.trim() && lastName.trim() && phone.trim() && email.trim()) {
                                                const format = (name: string) => name.trim().charAt(0).toUpperCase() + name.trim().slice(1).toLowerCase();
                                                const formattedFirst = format(firstName);
                                                const formattedSecond = format(secondName);
                                                const formattedLast = format(lastName);

                                                setFirstName(formattedFirst);
                                                setSecondName(formattedSecond);
                                                setLastName(formattedLast);

                                                const fullName = `${formattedFirst} ${formattedSecond} ${formattedLast}`;
                                                const certId = generateCertificateId(fullName);
                                                setCurrentCertificateId(certId);

                                                setNameInputOpen(false);
                                                setShowCertificate(true);

                                                // Submit to Google Sheet
                                                submitToGoogleSheet({
                                                    firstName: formattedFirst,
                                                    secondName: formattedSecond,
                                                    lastName: formattedLast,
                                                    phone: `(${countryCode})${phone}`,
                                                    email,
                                                    courseName: "Master the Art of Ethical Pharmacy Sales",
                                                    certificateId: certId,
                                                    timestamp: new Date().toLocaleString()
                                                });
                                            }
                                        }}
                                        className="px-6 py-2.5 bg-brand-blue text-white text-sm font-bold rounded-lg shadow-lg shadow-brand-blue/20 hover:bg-blue-600 transition flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                        disabled={!firstName.trim() || !secondName.trim() || !lastName.trim() || !phone.trim() || !email.trim()}
                                    >
                                        <Award size={16} />
                                        Generate Certificate
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Certificate Modal */}
            {showCertificate && (
                <Certificate
                    studentName={`${firstName} ${secondName} ${lastName}`}
                    courseName="Master the Art of Ethical Pharmacy Sales"
                    date={new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                    certificateId={currentCertificateId}
                    onClose={() => setShowCertificate(false)}
                />
            )}
        </div>
    );
}
