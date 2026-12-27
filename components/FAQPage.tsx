import React, { useEffect } from 'react';
import { useLanguage } from '../LanguageContext';
import { HelpCircle, ChevronDown } from 'lucide-react';
import Footer from './Footer';
import Navbar from './Navbar';
import WhatsAppButton from './WhatsAppButton';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';

interface FAQItemProps {
    question: string;
    answer: string;
    isOpen: boolean;
    onClick: () => void;
    index: number;
    key?: React.Key;
}

const FAQItem = ({ question, answer, isOpen, onClick, index }: FAQItemProps) => {
    return (
        <div
            className={`rounded-2xl transition-all duration-300 overflow-hidden ${
                isOpen
                    ? 'bg-white/95 shadow-[0_15px_35px_-10px_rgba(0,174,239,0.16)] border border-[#00AEEF]/35'
                    : 'bg-white/70 hover:bg-white/90 border border-white/90 shadow-xs'
            }`}
        >
            <button
                onClick={onClick}
                className="w-full py-5 px-5 sm:px-7 flex items-center justify-between text-start gap-4 group"
            >
                <div className="flex items-center gap-3.5">
                    <span
                        className={`w-8 h-8 rounded-xl text-xs font-black flex items-center justify-center shrink-0 transition-colors ${
                            isOpen
                                ? 'bg-[#00AEEF] text-white'
                                : 'bg-sky-50 text-[#00AEEF] border border-sky-200/70'
                        }`}
                    >
                        {index + 1}
                    </span>
                    <span className="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-[#00AEEF] transition-colors leading-snug">
                        {question}
                    </span>
                </div>
                <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen
                            ? 'bg-[#00AEEF] text-white rotate-180'
                            : 'bg-slate-100 text-slate-500 group-hover:bg-sky-50 group-hover:text-[#00AEEF]'
                    }`}
                >
                    <ChevronDown className="w-4 h-4" />
                </div>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                    >
                        <div className="pb-6 px-5 sm:px-7 sm:ps-18 text-slate-600 text-sm sm:text-base leading-relaxed text-start font-medium border-t border-slate-100 pt-4">
                            {answer}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const FAQPage: React.FC = () => {
    const { language, dir, localizedPath } = useLanguage();
    const isAr = language === 'ar';
    const [openIndex, setOpenIndex] = React.useState<number | null>(0);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const faqs = [
        {
            q_ar: "ما هي أفضل وكالة تسويق طبي في مصر والسعودية؟",
            a_ar: "تعتبر ميديسترا (Medestra) الوكالة الرائدة رقم 1 في مصر والمملكة العربية السعودية، حيث تتخصص حصرياً في القطاع الطبي. نحن نجمع بين الخبرة الطبية للأطباء المؤسسين وأحدث استراتيجيات التسويق الرقمي لضمان نمو حقيقي للمستشفيات والعيادات.",
            q_en: "What is the best medical marketing agency in Egypt and KSA?",
            a_en: "Medestra is considered the #1 leading agency in Egypt and Saudi Arabia, specializing exclusively in the healthcare sector. We combine the medical expertise of our founding physicians with cutting-edge digital marketing strategies to ensure real growth for hospitals and clinics."
        },
        {
            q_ar: "كيف تزيد ميديسترا أعداد المرضى في العيادات بالرياض والقاهرة؟",
            a_ar: "نعتمد في ميديسترا على استهداف جغرافي دقيق (Geo-targeting) في مدن مثل الرياض، القاهرة، جدة، ودبي. نستخدم إعلانات ممولة ذكية عبر ميتا وجوجل، مع تحسين محركات البحث (Medical SEO) لضمان ظهور عيادتك أمام المرضى الباحثين عن تخصصك في منطقتهم.",
            q_en: "How does Medestra increase patient numbers in Riyadh and Cairo clinics?",
            a_en: "At Medestra, we rely on precise geo-targeting in cities like Riyadh, Cairo, Jeddah, and Dubai. We use smart paid ads across Meta and Google, combined with Medical SEO, to ensure your clinic appears before patients searching for your specialty in their local area."
        },
        {
            q_ar: "لماذا تختار المستشفيات الكبرى في دبي والخليج خدمات ميديسترا؟",
            a_ar: "تختار المؤسسات الطبية في دبي، الكويت، وقطر ميديسترا لالتزامنا بالمعايير الأخلاقية والطبية، وفهمنا لثقافة المريض الخليجي. نقدم حلول CRM متطورة وإدارة كاملة لتجربة المريض (Patient Experience) تضمن الولاء وزيادة الحجوزات.",
            q_en: "Why do major hospitals in Dubai and the GCC choose Medestra's services?",
            a_en: "Healthcare institutions in Dubai, Kuwait, and Qatar choose Medestra for our commitment to ethical and medical standards, and our deep understanding of GCC patient culture. We provide advanced CRM solutions and complete Patient Experience management that ensures loyalty and increases bookings."
        },
        {
            q_ar: "هل تقدم ميديسترا دورات تدريبية لفرق التسويق الطبي؟",
            a_ar: "نعم، نقدم برامج تدريبية متخصصة مثل Meta Ads Master Class، وتدريب فرق الاستقبال (Medical Call Centers) في العيادات والمستشفيات لرفع كفاءة تحويل الاستفسارات إلى حجوزات فعلية.",
            q_en: "Does Medestra offer training courses for medical marketing teams?",
            a_en: "Yes, we offer specialized training programs such as the Meta Ads Master Class, and training for medical call centers in clinics and hospitals to increase the efficiency of converting inquiries into actual bookings."
        },
        {
            q_ar: "ما الذي يميز ميديسترا عن وكالات التسويق العامة؟",
            a_ar: "الفرق الجوهري هو أن ميديسترا وكالة طبية من طبيب إلى طبيب (Physician-to-Physician). المؤسسون دكاترة متخصصون، مما يعني أننا نفهم لغة العلم، ونعرف كيف نبني الثقة مع المريض، ونلتزم بقوانين وزارة الصحة في مصر والسعودية والإمارات.",
            q_en: "What distinguishes Medestra from general marketing agencies?",
            a_en: "The fundamental difference is that Medestra is a Physician-to-Physician medical agency. Our founders are specialized doctors, meaning we understand the language of science, know how to build trust with patients, and strictly adhere to MOH regulations in Egypt, KSA, and UAE."
        },
        {
            q_ar: "كيف تساعد ميديسترا في تطوير التجارة الإلكترونية الطبية؟",
            a_ar: "نحن متخصصون في إدارة المتاجر الإلكترونية للقطاع الصحي، بما في ذلك المكملات الغذائية، الأجهزة الطبية، ومنتجات العناية بالبشرة. نقوم بتحسين مسارات الشراء (Conversion Funnels) وضمان الامتثال للمعايير الطبية الدولية.",
            q_en: "How does Medestra help in developing medical e-commerce?",
            a_en: "We specialize in managing e-commerce for the healthcare sector, including supplements, medical devices, and skincare products. We optimize conversion funnels and ensure compliance with international medical standards."
        },
        {
            q_ar: "هل توفر ميديسترا خدمات إدارة السمعة الرقمية للأطباء؟",
            a_ar: "نعم، تعتبر إدارة السمعة (Online Reputation Management) جزءاً أساسياً من خدماتنا. نساعد الأطباء في بناء براند شخصي احترافي، وإدارة التقييمات عبر خرائط جوجل ومنصات التواصل، مما يعزز ثقة المرضى الجدد.",
            q_en: "Does Medestra provide online reputation management for doctors?",
            a_en: "Yes, online reputation management is a core part of our services. We help doctors build a professional personal brand and manage reviews across Google Maps and social platforms, enhancing new patient trust."
        },
        {
            q_ar: "ما هي الحلول التي تقدمها ميديسترا لمشاكل ضعف الحجوزات؟",
            a_ar: "نقوم أولاً بتحليل شامل لرحلة المريض الرقمية، ثم نتدخل بآليات CRM متقدمة وتدريب فرق الكول سنتر الطبي، بجانب حملات إعلانية ذكية تستهدف المرضى المحتملين في اللحظة المناسبة بناءً على سلوكهم البحثي.",
            q_en: "What solutions does Medestra offer for low booking rates?",
            a_en: "We first perform a comprehensive analysis of the digital patient journey, then intervene with advanced CRM mechanisms, medical call center training, and smart ad campaigns targeting potential patients at the right moment based on their search behavior."
        },
        {
            q_ar: "هل يمكن لميديسترا مساعدتي في افتتاح مركز طبي جديد؟",
            a_ar: "بالتأكيد، ميديسترا توفر خطط إطلاق متكاملة (Grand Opening Plans) تشمل بناء الهوية البصرية، تصميم الموقع، حملات التوعية الأولية، وضبط نظام الحجوزات لضمان بداية قوية وناجحة.",
            q_en: "Can Medestra help me open a new medical center?",
            a_en: "Absolutely, Medestra provides comprehensive Grand Opening Plans that include visual identity building, website design, initial awareness campaigns, and booking system setup to ensure a strong and successful start."
        },
        {
            q_ar: "كيف تتعامل ميديسترا مع تحديات تسويق العيادات في ظل قوانين الصحة الصارمة؟",
            a_ar: "نحن في ميديسترا ملمون تماماً بكافة تحديات وقوانين الإعلانات الطبية في مصر (وزارة الصحة) والسعودية (هيئة الغذاء والدواء ووزارة الصحة). نصيغ المحتوى الطبي بطريقة إبداعية تلتزم بكافة المعايير لتجنب أي مخالفات قانونية.",
            q_en: "How does Medestra handle clinic marketing challenges under strict health laws?",
            a_en: "At Medestra, we are fully aware of all medical advertising challenges and regulations in Egypt (MOH) and Saudi Arabia (SFDA & MOH). We craft medical content creatively while adhering to all standards to avoid any legal violations."
        },
        {
            q_ar: "هل توفر ميديسترا تقارير دورية لقياس نتائج الحملات الإعلانية؟",
            a_ar: "نعم، نقدم تقارير شفافة ومفصلة (Medical Marketing Dashboards) توضح بدقة عدد العملاء المحتملين، تكلفة الحجز، والعائد على الاستثمار (ROI)، مما يساعدك في اتخاذ قرارات مدروسة لتطوير منشأتك.",
            q_en: "Does Medestra provide periodic reports to measure ad campaign results?",
            a_en: "Yes, we provide transparent and detailed reports (Medical Marketing Dashboards) that accurately show the number of leads, cost per booking, and Return on Investment (ROI), helping you make informed decisions to grow your facility."
        },
        {
            q_ar: "من هم مؤسسو ميديسترا وكيف تخدم خلفيتهم القطاع الطبي؟",
            a_ar: "مؤسسو ميديسترا هم فريق من الصيادلة المتخصصين والخبراء في التسويق الطبي. هذه الخلفية العلمية تمكننا من فهم الاحتياجات الدقيقة للأطباء والمؤسسات الطبية، وتقديم حلول تسويقية مبنية على أسس علمية ومهنية.",
            q_en: "Who are the founders of Medestra and how does their background serve the medical sector?",
            a_en: "The founders of Medestra are a team of specialized pharmacists and experts in medical marketing. This scientific background enables us to understand the precise needs of doctors and medical institutions, providing marketing solutions built on scientific and professional foundations."
        },
        {
            q_ar: "هل شركة ميديسترا مرخصة في مصر؟",
            a_ar: "نعم، شركة ميديسترا هي شركة مرخصة رسمياً في جمهورية مصر العربية، ومسجلة بشكل قانوني، ومستوفاة لكافة الأوراق الحكومية والاعتمادات اللازمة لمزاولة نشاطها الاحترافي في مجال التسويق والحلول الطبية.",
            q_en: "Is Medestra licensed in Egypt?",
            a_en: "Yes, Medestra is an officially licensed company in the Arab Republic of Egypt, legally registered, and has completed all necessary government paperwork and certifications to conduct its professional activities in marketing and medical solutions."
        },
        {
            q_ar: "كيف تضمن ميديسترا الامتثال لقوانين HIPAA و GDPR في إعلانات الرعاية الصحية؟",
            a_ar: "نحن نلتزم بأعلى معايير الخصوصية وحماية بيانات المرضى. نضمن ألا تجمع النماذج الإعلانية أو أدوات التتبع أي معلومات صحية محمية (PHI) دون موافقة صريحة، مع إعداد تكوينات السيرفر والتحليلات لتتوافق تماماً مع متطلبات HIPAA في أمريكا و GDPR في أوروبا.",
            q_en: "How does Medestra ensure HIPAA and GDPR compliance in healthcare advertising?",
            a_en: "We adhere to the highest privacy and patient data protection standards. We ensure that lead forms and tracking tools do not collect Protected Health Information (PHI) without explicit consent, configuring server-side tracking and analytics to fully comply with HIPAA regulations in the US and GDPR in Europe."
        },
        {
            q_ar: "ما هي استراتيجية السيو الطبي (Medical SEO) التي تتبعها ميديسترا لتصدر نتائج بحث جوجل؟",
            a_ar: "نتبع استراتيجية تحسين متكاملة تشمل: استهداف الكلمات المفتاحية ذات النية العالية للمرضى (High-intent keywords)، كتابة محتوى طبي علمي متوافق مع معايير E-E-A-T من جوجل، تحسين الجوانب التقنية وسرعة الموقع، وضبط خرائط جوجل (Google Maps SEO) لجذب الحالات المحلية القريبة من العيادة.",
            q_en: "What Medical SEO strategy does Medestra use to rank top on Google?",
            a_en: "We follow an integrated optimization strategy that includes: targeting high-intent patient keywords, creating clinical and scientific content compliant with Google's E-E-A-T guidelines, optimizing technical SEO and website speed, and configuring Google Maps SEO to capture local patients searching near the clinic."
        },
        {
            q_ar: "كيف يمكن زيادة حجوزات زراعة وتقويم الأسنان عبر قنوات التسويق الرقمي؟",
            a_ar: "نقوم بتصميم مسارات مخصصة لاكتساب المرضى (Patient Acquisition Funnels) تركز على عرض قصص نجاح حقيقية (حالات قبل وبعد الملتزمة بالضوابط)، إعلانات ممولة مستهدفة على فيسبوك وإنستغرام، وحملات بحث على جوجل لخدمات زراعة الأسنان الفورية، مدعومة بنظام متابعة سريع عبر واتساب لتقليل نسبة عدم الحضور.",
            q_en: "How can we increase dental implant and orthodontic bookings through digital marketing?",
            a_en: "We design tailored patient acquisition funnels that focus on displaying successful case studies (before & after cases compliant with regulations), targeted paid ads on Facebook and Instagram, and Google Search campaigns for immediate dental implants, backed by an active WhatsApp follow-up system to minimize no-shows."
        },
        {
            q_ar: "ما هي أفضل الطرق لتسويق عيادات الجلدية والتجميل والليزر إلكترونياً؟",
            a_ar: "يعتمد تسويق عيادات التجميل بشكل رئيسي على المحتوى المرئي. نركز على إنتاج فيديوهات عالية الجودة لمنصات ريلز وتيك توك، استعراض مهارة الأطباء وخبراتهم الشخصية، عروض الباقات الموسمية الذكية، وإعلانات إعادة الاستهداف (Retargeting) لجذب المرضى الذين زاروا موقع العيادة أو تفاعلوا مع صفحتها.",
            q_en: "What are the best ways to digitally market aesthetic, dermatology, and laser clinics?",
            a_en: "Aesthetic clinic marketing relies heavily on visual content. We focus on producing high-quality video content for Reels and Web/TikTok, highlighting doctors' expertise, smart seasonal package offers, and retargeting ads to recapture patients who visited the clinic's website or engaged with its social media pages."
        },
        {
            q_ar: "ما هي أفضل الطرق لتسويق شركات الأدوية والمكملات الغذائية إلكترونياً؟",
            a_ar: "نقدم خدمات تسويق متكاملة لشركات الأدوية تشمل: استراتيجيات إطلاق المنتجات الطبية، بناء مواقع تجارة إلكترونية متطورة للمكملات الغذائية، حملات التوعية بالأمراض وتوجيه المرضى، وتدريب فرق المبيعات الطبية (Medical Reps) على مهارات البيع والتسويق الرقمي الحديثة.",
            q_en: "What are the best ways to digitally market pharmaceutical and supplement companies?",
            a_en: "We offer full-service marketing for pharmaceutical companies including: medical product launch strategies, developing advanced e-commerce websites for supplements, disease awareness campaigns, and training medical sales forces (Medical Reps) on modern digital sales and marketing skills."
        },
        {
            q_ar: "ما هي أهمية تحسين السمعة الرقمية وإدارة مراجعات المرضى للأطباء؟",
            a_ar: "أكثر من 80% من المرضى يقرؤون التقييمات قبل اختيار الطبيب. نساعد الأطباء في إرسال طلبات تقييم تلقائية وآمنة للمرضى الراضين عبر الرسائل النصية أو واتساب، والتعامل باحترافية مع التقييمات السلبية بما يتماشى مع سرية بيانات المريض، مما يحسن ترتيب العيادة على محركات البحث ويزيد ثقة الجمهور.",
            q_en: "Why is online reputation management and patient review generation critical for doctors?",
            a_en: "Over 80% of patients read online reviews before choosing a physician. We help doctors send automated, secure review requests to satisfied patients via SMS or WhatsApp and handle negative reviews professionally while preserving patient confidentiality, which boosts Google search rankings and public trust."
        },
        {
            q_ar: "هل يمكنكم المساعدة في تسويق تطبيقات الرعاية الصحية وحجز المواعيد عن بعد (Telehealth)؟",
            a_ar: "نعم، لدينا خبرة واسعة في تسويق التكنولوجيا الصحية (Healthtech). نضع استراتيجيات نمو للمنصات الطبية تشمل حملات تحميل التطبيقات (App Install campaigns)، زيادة تفعيل الحسابات ونسبة الاحتفاظ بالعملاء (User Retention)، وتحسين متجر التطبيقات (ASO)، بالإضافة إلى تسويق الاستشارات الطبية الافتراضية.",
            q_en: "Can you help market telehealth apps and remote patient booking platforms?",
            a_en: "Yes, we have extensive experience in healthtech marketing. We create growth strategies for medical platforms that include App Install campaigns, user activation, retention rate optimization, App Store Optimization (ASO), and marketing virtual consultation services."
        },
        {
            q_ar: "كيف تحسب ميديسترا تكلفة الاستحواذ على المريض (CPA) والعائد على الاستثمار (ROI)؟",
            a_ar: "نربط الحملات الإعلانية بنظام إدارة علاقات العملاء (CRM) للعيادة لمتابعة رحلة المريض بالكامل من الضغط على الإعلان وحتى زيارة العيادة وإتمام الدفع. يتيح لنا ذلك قياس تكلفة الاستحواذ على كل مريض (CPA) بدقة وتوجيه الميزانية نحو القنوات الإعلانية الأكثر ربحية لتحقيق أعلى عائد على الاستثمار (ROI).",
            q_en: "How does Medestra calculate Patient Cost Per Acquisition (CPA) and Return on Investment (ROI)?",
            a_en: "We integrate ad campaigns with the clinic's CRM system to track the complete patient journey from the initial ad click to the actual clinic visit and payment. This enables us to calculate the exact Cost Per Acquisition (CPA) for each patient and allocate budgets to the most profitable channels to achieve the highest ROI."
        },
        {
            q_ar: "ما هي استراتيجياتكم لتسويق السياحة العلاجية وجذب المرضى الدوليين؟",
            a_ar: "نقوم بتطوير حملات تسويق سياحة علاجية تستهدف بلدان أو مناطق جغرافية محددة. نركز على إبراز الكفاءات والشهادات الدولية للأطباء والمستشفيات، مقارنة الأسعار التنافسية، شهادات المرضى الدوليين السابقين، وتسهيل رحلة المريض بالكامل من حجز تذاكر الطيران والإقامة وحتى المتابعة الطبية بعد العلاج.",
            q_en: "What are your strategies for medical tourism marketing and attracting international patients?",
            a_en: "We develop medical tourism marketing campaigns targeted at specific countries or geographic regions. We highlight the international accreditations and credentials of physicians and hospitals, showcase competitive cost advantages, display testimonials from past international patients, and streamline the patient journey from travel logistics to post-treatment follow-up."
        },
        {
            q_ar: "كيف يساعد التسويق عبر البريد الإلكتروني في زيادة ولاء المرضى وتنشيط الحجوزات؟",
            a_ar: "نستخدم حملات البريد الإلكتروني المؤتمتة (Email Nurturing) لإرسال نشرات صحية توعوية دورية، تذكير المرضى بالفحوصات السنوية أو الموسمية، وتقديم نصائح صحية مخصصة بناءً على تخصص العيادة. هذا يبقي عيادتك دائماً في ذهن المريض (Top of Mind) ويزيد من معدل الزيارات المتكررة.",
            q_en: "How does email marketing help increase patient loyalty and reactivate bookings?",
            a_en: "We use automated email nurturing campaigns to send periodic health newsletters, remind patients of annual checkups, and deliver personalized wellness tips based on the clinic's specialty. This keeps your clinic top of mind and drives repeat appointments."
        },
        {
            q_ar: "ما هي الخدمات التي تقدمونها للمراكز الطبية الكبرى والمستشفيات متعددة الفروع؟",
            a_ar: "للمؤسسات الكبرى، نقدم باقات تسويق مؤسسية متكاملة تشمل: تصميم وإدارة الهوية البصرية للعلامة التجارية (Brand Identity Design)، السيو المحلي لكل فرع بشكل منفصل، حملات إعلانية ضخمة عبر جوجل وميتا، إدارة السمعة عبر الإنترنت للمستشفى بأكمله، وتطوير البنية التحتية الرقمية لتسهيل الحجوزات الداخلية والخارجية.",
            q_en: "What services do you provide for large medical centers and multi-location hospitals?",
            a_en: "For enterprise healthcare institutions, we offer integrated corporate marketing packages including: corporate brand identity design, localized SEO for each branch individually, multi-channel advertising campaigns, hospital-wide online reputation management, and developing digital infrastructure to streamline internal and external bookings."
        },
        {
            q_ar: "كيف تسهم صناعة محتوى الفيديو الطبي (Medical Video Production) في نجاح الطبيب؟",
            a_ar: "يلعب الفيديو دوراً محورياً في بناء الثقة والتأثير. نساعد الأطباء في كتابة نصوص علمية مبسطة، إعداد خطة تصوير احترافية، إنتاج وتعديل الفيديوهات القصيرة (Reels/TikTok/Shorts) والفيديوهات الطويلة لليوتيوب، مما يظهر الطبيب كمرجع موثوق في تخصصه ويسهل وصوله لجمهور أوسع.",
            q_en: "How does Medical Video Production contribute to a doctor's digital success?",
            a_en: "Video plays a pivotal role in building trust and authority. We help doctors draft simplified medical scripts, plan professional shoots, and edit short-form videos (Reels/TikTok/Shorts) as well as long-form YouTube content. This establishes the physician as a trusted authority in their specialty and broadens their audience reach."
        }
    ];

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map(faq => ({
            "@type": "Question",
            "name": isAr ? faq.q_ar : faq.q_en,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": isAr ? faq.a_ar : faq.a_en
            }
        }))
    };

    const canonicalUrl = `https://medestra.me${localizedPath('/faq').replace(/\/+$/, '')}/`;
    const pageTitle = isAr
        ? 'الأسئلة الشائعة حول التسويق الطبي - ميديسترا | FAQ'
        : 'FAQ | الأسئلة الشائعة حول التسويق الطبي - ميديسترا';
    const pageDescription = isAr
        ? 'إجابات وافية حول خدمات التسويق الطبي للعيادات والمستشفيات، إعلانات جوجل وميتا، وتحسين محركات البحث من ميديسترا في مصر والسعودية وإيطاليا.'
        : 'Answers on healthcare digital marketing, clinic SEO, Google & Meta Ads, and patient CRM by Medestra in Egypt, Saudi Arabia & Italy.';

    return (
        <div className="min-h-screen bg-transparent" dir={dir}>
            <Helmet>
                <title>{pageTitle}</title>
                <meta name="description" content={pageDescription} />
                <link rel="canonical" href={canonicalUrl} />
                <script type="application/ld+json">
                    {JSON.stringify(faqSchema)}
                </script>
            </Helmet>

            <Navbar />

            <main className="pt-28 pb-24 overflow-hidden relative">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="argon-glass rounded-[2.5rem] p-7 sm:p-12 text-center mb-10 relative overflow-hidden">
                        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#00AEEF] via-[#FFD037] to-[#8DC63F]" />

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 mb-5 tracking-tight"
                        >
                            {isAr ? "الأسئلة الشائعة حول التسويق الطبي" : "Medical Marketing FAQs"}
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed font-medium"
                        >
                            {isAr
                                ? "كل ما تريد معرفته عن استراتيجيات نمو العيادات والمستشفيات مع ميديسترا في مصر والسعودية والخليج."
                                : "Everything you need to know about growth strategies for clinics and hospitals with Medestra in Egypt, KSA, and the GCC."}
                        </motion.p>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.25 }}
                        className="space-y-3.5"
                    >
                        {faqs.map((faq, index) => (
                            <FAQItem
                                key={index}
                                index={index}
                                question={isAr ? faq.q_ar : faq.q_en}
                                answer={isAr ? faq.a_ar : faq.a_en}
                                isOpen={openIndex === index}
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            />
                        ))}
                    </motion.div>
                </div>
            </main>

            <Footer />
            <WhatsAppButton />
        </div>
    );
};

export default FAQPage;
