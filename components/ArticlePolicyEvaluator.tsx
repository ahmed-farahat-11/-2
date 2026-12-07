import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  FileSearch,
  ShieldCheck,
  Target,
  LayoutList,
  Link2,
  Code2,
  Check,
  AlertCircle,
  RotateCcw,
  CheckCircle2,
  ClipboardCheck,
} from 'lucide-react';
import {
  evaluateArticleAgainstGooglePolicies,
  type ArticleEvaluatorInput,
  type ArticleEvaluationReport,
} from '../utils/articleSeoEvaluator';

interface ArticlePolicyEvaluatorProps {
  isOpen: boolean;
  onClose: () => void;
  isArabic: boolean;
}

const INITIAL_INPUT: ArticleEvaluatorInput = {
  language: 'auto',
  intent: 'informational',
  titleTag: '',
  metaDescription: '',
  urlSlug: '',
  primaryKeyword: '',
  h1: '',
  subheadings: '',
  body: '',
  authorName: '',
  authorCredentials: '',
  lastUpdated: '',
  citations: '',
  internalLinksRaw: '',
  imageFilename: '',
  imageAlt: '',
  hasArticleSchema: false,
  hasAuthorSchema: false,
  hasBreadcrumbSchema: false,
  hasSelfCanonical: false,
};

export default function ArticlePolicyEvaluator({
  isOpen,
  onClose,
  isArabic,
}: ArticlePolicyEvaluatorProps) {
  const [form, setForm] = useState<ArticleEvaluatorInput>(INITIAL_INPUT);
  const [report, setReport] = useState<ArticleEvaluationReport | null>(null);
  const reportSectionRef = useRef<HTMLDivElement | null>(null);

  const updateField = <K extends keyof ArticleEvaluatorInput>(
    key: K,
    value: ArticleEvaluatorInput[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleRunTest = (e: React.FormEvent) => {
    e.preventDefault();
    const result = evaluateArticleAgainstGooglePolicies(form);
    setReport(result);
    setTimeout(() => {
      reportSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const handleReset = () => {
    setForm(INITIAL_INPUT);
    setReport(null);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 bg-slate-950/65 backdrop-blur-md overflow-y-auto"
        dir={isArabic ? 'rtl' : 'ltr'}
        role="dialog"
        aria-modal="true"
        aria-labelledby="evaluator-modal-title"
      >
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.985 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-5xl max-h-[92vh] flex flex-col rounded-[30px] bg-[#f8fafc] border border-slate-200/80 shadow-[0_30px_90px_-20px_rgba(15,23,42,0.5)] overflow-hidden"
        >
          {/* Top Sticky Editorial Header */}
          <div className="bg-white border-b border-slate-200/80 px-5 sm:px-8 py-4 flex items-center justify-between gap-4 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-2xl bg-[#F5F6F7] border border-slate-200/80 text-[#00AEEF] flex items-center justify-center shrink-0">
                <FileSearch size={19} />
              </div>
              <div className="min-w-0">
                <h2
                  id="evaluator-modal-title"
                  className="text-base sm:text-lg font-black text-slate-900 tracking-tight truncate"
                >
                  {isArabic
                    ? 'محاكي فحص المقالات وفق سياسات Google & YMYL'
                    : 'Medestra Google Search & YMYL Article Evaluator'}
                </h2>
                <p className="text-[11.5px] text-slate-500 truncate">
                  {isArabic
                    ? 'أدخل عناصر المقال باللغة العربية أو الإنجليزية واضغط اختبار للحصول على تقييم واقعي وأسباب القوة والضعف'
                    : 'Enter each article element (Arabic or English) and run audit for realistic Google policy scoring'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={isArabic ? 'إغلاق المحاكي' : 'Close evaluator'}
              className="w-9 h-9 rounded-full bg-[#F5F6F7] hover:bg-slate-200/80 text-slate-600 hover:text-slate-900 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          {/* Scrollable Form + Results Area */}
          <div className="overflow-y-auto p-5 sm:p-8 space-y-6">
            <form onSubmit={handleRunTest} className="space-y-5">
              {/* Group 1: Language, Intent & SERP Elements */}
              <div className="bg-white rounded-[26px] p-5 sm:p-6 border border-slate-200/70 shadow-2xs space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-xl bg-sky-50 text-[#0284c7] flex items-center justify-center">
                      <Target size={16} />
                    </span>
                    <h3 className="text-sm sm:text-base font-black text-slate-900">
                      {isArabic ? '1. بيانات البحث والعناصر الأساسية (Title, Meta & URL)' : '1. Search Intent, Title Tag, Meta & URL'}
                    </h3>
                  </div>

                  {/* Language & Intent Selectors */}
                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={form.language}
                      onChange={(e) =>
                        updateField('language', e.target.value as ArticleEvaluatorInput['language'])
                      }
                      aria-label={isArabic ? 'لغة المقال' : 'Article language'}
                      className="px-3 py-1.5 rounded-xl bg-[#F5F6F7] border border-slate-200/80 text-xs font-bold text-slate-700 focus:outline-none focus:border-[#00AEEF]"
                    >
                      <option value="auto">{isArabic ? 'تحديد اللغة تلقائياً' : 'Auto Detect (AR / EN)'}</option>
                      <option value="ar">العربية</option>
                      <option value="en">English</option>
                    </select>

                    <select
                      value={form.intent}
                      onChange={(e) =>
                        updateField('intent', e.target.value as ArticleEvaluatorInput['intent'])
                      }
                      aria-label={isArabic ? 'نية البحث' : 'Search intent'}
                      className="px-3 py-1.5 rounded-xl bg-[#F5F6F7] border border-slate-200/80 text-xs font-bold text-slate-700 focus:outline-none focus:border-[#00AEEF]"
                    >
                      <option value="informational">
                        {isArabic ? 'نية البحث: مقال تثقيفي طبي' : 'Intent: Informational Medical Guide'}
                      </option>
                      <option value="commercial">
                        {isArabic ? 'نية البحث: خدمة / حجز عيادة' : 'Intent: Clinical Service / Booking'}
                      </option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1.5">
                      <label htmlFor="ev-title">{isArabic ? 'عنوان الصفحة (<title> Tag)' : 'Title Tag (<title>)'}</label>
                      <span className="text-[11px] font-semibold text-slate-400 tabular-nums">
                        {form.titleTag.trim().length} {isArabic ? 'حرف' : 'chars'}
                      </span>
                    </div>
                    <input
                      id="ev-title"
                      type="text"
                      value={form.titleTag}
                      onChange={(e) => updateField('titleTag', e.target.value)}
                      placeholder={
                        isArabic
                          ? 'مثال: أعراض نقص فيتامين د وطرق التشخيص الدقيق | ميديسترا'
                          : 'e.g., Medical SEO for Dental Clinics in KSA & Egypt | Medestra'
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#00AEEF]"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1.5">
                      <label htmlFor="ev-kw">{isArabic ? 'الكلمة المفتاحية / الموضوع الأساسي' : 'Primary Focus Keyword / Topic'}</label>
                    </div>
                    <input
                      id="ev-kw"
                      type="text"
                      value={form.primaryKeyword}
                      onChange={(e) => updateField('primaryKeyword', e.target.value)}
                      placeholder={
                        isArabic ? 'مثال: نقص فيتامين د' : 'e.g., medical seo for dental clinics'
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#00AEEF]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  <div className="md:col-span-8">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1.5">
                      <label htmlFor="ev-meta">{isArabic ? 'الوصف التعريفي (Meta Description)' : 'Meta Description'}</label>
                      <span className="text-[11px] font-semibold text-slate-400 tabular-nums">
                        {form.metaDescription.trim().length} {isArabic ? 'حرف' : 'chars'}
                      </span>
                    </div>
                    <input
                      id="ev-meta"
                      type="text"
                      value={form.metaDescription}
                      onChange={(e) => updateField('metaDescription', e.target.value)}
                      placeholder={
                        isArabic
                          ? 'ملخص دقيق يوضح ما سيستفيده المريض أو القارئ من المقال...'
                          : 'Concise 140–155 char summary explaining the clinical takeaway...'
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#00AEEF]"
                    />
                  </div>

                  <div className="md:col-span-4">
                    <label htmlFor="ev-slug" className="block text-xs font-bold text-slate-700 mb-1.5">
                      {isArabic ? 'مسار الرابط (URL Slug)' : 'URL Slug'}
                    </label>
                    <input
                      id="ev-slug"
                      type="text"
                      dir="ltr"
                      value={form.urlSlug}
                      onChange={(e) => updateField('urlSlug', e.target.value)}
                      placeholder="/blog/vitamin-d-guide/"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#00AEEF]"
                    />
                  </div>
                </div>
              </div>

              {/* Group 2: Headings & Full Body Content */}
              <div className="bg-white rounded-[26px] p-5 sm:p-6 border border-slate-200/70 shadow-2xs space-y-4">
                <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
                  <span className="w-8 h-8 rounded-xl bg-sky-50 text-[#0284c7] flex items-center justify-center">
                    <LayoutList size={16} />
                  </span>
                  <h3 className="text-sm sm:text-base font-black text-slate-900">
                    {isArabic ? '2. هيكلة العناوين ومحتوى المقال (H1, H2/H3 & Body)' : '2. Headings Structure & Article Body'}
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="ev-h1" className="block text-xs font-bold text-slate-700 mb-1.5">
                      {isArabic ? 'العنوان الرئيسي للمقال (H1)' : 'Primary Article H1'}
                    </label>
                    <input
                      id="ev-h1"
                      type="text"
                      value={form.h1}
                      onChange={(e) => updateField('h1', e.target.value)}
                      placeholder={
                        isArabic ? 'العنوان الظاهر في أعلى المقال' : 'Main visible H1 heading on the page'
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#00AEEF]"
                    />
                  </div>

                  <div>
                    <label htmlFor="ev-sub" className="block text-xs font-bold text-slate-700 mb-1.5">
                      {isArabic ? 'العناوين الفرعية H2 / H3 (عنوان في كل سطر)' : 'Subheadings H2 / H3 (one per line)'}
                    </label>
                    <textarea
                      id="ev-sub"
                      rows={2}
                      value={form.subheadings}
                      onChange={(e) => updateField('subheadings', e.target.value)}
                      placeholder={
                        isArabic
                          ? 'أسباب نقص فيتامين د\nأهم الأعراض المبكرة\nمتى تحتاج لتحليل معملي'
                          : 'H2: Causes\nH2: Early Symptoms\nH3: Diagnostic Lab Tests'
                      }
                      className="w-full px-3.5 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#00AEEF]"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1.5">
                    <label htmlFor="ev-body">{isArabic ? 'نص المقال الكامل (اترك سطراً فارغاً بين كل فقرة وأخرى)' : 'Full Article Body (separate paragraphs with a blank line)'}</label>
                    <span className="text-[11px] font-semibold text-slate-400 tabular-nums">
                      {form.body.trim() ? form.body.trim().split(/\s+/).length : 0}{' '}
                      {isArabic ? 'كلمة' : 'words'}
                    </span>
                  </div>
                  <textarea
                    id="ev-body"
                    rows={6}
                    value={form.body}
                    onChange={(e) => updateField('body', e.target.value)}
                    placeholder={
                      isArabic
                        ? 'الصق هنا نص المقال الكامل لفحص العمق الطبي، كثافة الكلمة المفتاحية، وضوح نية البحث في أول 100 كلمة، وسهولة القراءة على الموبايل...'
                        : 'Paste the full article body here to evaluate YMYL depth, opening intent, keyword stuffing safety, originality, and mobile paragraph pacing...'
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#00AEEF] leading-relaxed"
                  />
                </div>
              </div>

              {/* Group 3: Medical E-E-A-T, Authorship & Citations */}
              <div className="bg-white rounded-[26px] p-5 sm:p-6 border border-slate-200/70 shadow-2xs space-y-4">
                <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
                  <span className="w-8 h-8 rounded-xl bg-sky-50 text-[#0284c7] flex items-center justify-center">
                    <ShieldCheck size={16} />
                  </span>
                  <h3 className="text-sm sm:text-base font-black text-slate-900">
                    {isArabic ? '3. التوثيق الطبي والمصادر (E-E-A-T & YMYL)' : '3. Authorship, Medical Credentials & Citations'}
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="ev-author" className="block text-xs font-bold text-slate-700 mb-1.5">
                      {isArabic ? 'اسم الكاتب / المراجع' : 'Author / Reviewer Name'}
                    </label>
                    <input
                      id="ev-author"
                      type="text"
                      value={form.authorName}
                      onChange={(e) => updateField('authorName', e.target.value)}
                      placeholder={isArabic ? 'مثال: د. محمود حسين' : 'e.g., Dr. Mahmoud Hussein'}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#00AEEF]"
                    />
                  </div>

                  <div>
                    <label htmlFor="ev-cred" className="block text-xs font-bold text-slate-700 mb-1.5">
                      {isArabic ? 'الصفة العلمية أو التخصص الطبي' : 'Clinical Credentials / Role'}
                    </label>
                    <input
                      id="ev-cred"
                      type="text"
                      value={form.authorCredentials}
                      onChange={(e) => updateField('authorCredentials', e.target.value)}
                      placeholder={
                        isArabic
                          ? 'مثال: طبيب / صيدلي إكلينيكي / استشاري'
                          : 'e.g., Pharmacist & Healthcare Strategist'
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#00AEEF]"
                    />
                  </div>

                  <div>
                    <label htmlFor="ev-date" className="block text-xs font-bold text-slate-700 mb-1.5">
                      {isArabic ? 'تاريخ النشر أو آخر مراجعة' : 'Publish / Last Reviewed Date'}
                    </label>
                    <input
                      id="ev-date"
                      type="text"
                      dir="ltr"
                      value={form.lastUpdated}
                      onChange={(e) => updateField('lastUpdated', e.target.value)}
                      placeholder="2026-12-07"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#00AEEF]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="ev-cite" className="block text-xs font-bold text-slate-700 mb-1.5">
                    {isArabic
                      ? 'المصادر والمراجع الطبية المستشهد بها (مرجع في كل سطر)'
                      : 'Cited Medical Sources & References (one per line)'}
                  </label>
                  <textarea
                    id="ev-cite"
                    rows={2}
                    dir="ltr"
                    value={form.citations}
                    onChange={(e) => updateField('citations', e.target.value)}
                    placeholder={'https://pubmed.ncbi.nlm.nih.gov/...\nhttps://www.who.int/...'}
                    className="w-full px-3.5 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#00AEEF]"
                  />
                </div>
              </div>

              {/* Group 4: Internal Links, Media SEO & Schema */}
              <div className="bg-white rounded-[26px] p-5 sm:p-6 border border-slate-200/70 shadow-2xs space-y-4">
                <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
                  <span className="w-8 h-8 rounded-xl bg-sky-50 text-[#0284c7] flex items-center justify-center">
                    <Link2 size={16} />
                  </span>
                  <h3 className="text-sm sm:text-base font-black text-slate-900">
                    {isArabic ? '4. الروابط الداخلية، الصور والبيانات المهيكلة' : '4. Internal Links, Image SEO & Technical Schema'}
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="ev-links" className="block text-xs font-bold text-slate-700 mb-1.5">
                      {isArabic
                        ? 'الروابط الداخلية (نص الرابط -> المسار، رابط في كل سطر)'
                        : 'Internal Links (Anchor Text -> /target-url, one per line)'}
                    </label>
                    <textarea
                      id="ev-links"
                      rows={3}
                      value={form.internalLinksRaw}
                      onChange={(e) => updateField('internalLinksRaw', e.target.value)}
                      placeholder={
                        isArabic
                          ? 'خدمات السيو الطبي -> /service/medical-content/\nنظام ميني كلينك للعيادات -> /meni-clinic/'
                          : 'Medical SEO services -> /service/medical-content/\nMeni Clinic CRM -> /meni-clinic/'
                      }
                      className="w-full px-3.5 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#00AEEF]"
                    />
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label htmlFor="ev-imgfile" className="block text-xs font-bold text-slate-700 mb-1.5">
                        {isArabic ? 'اسم ملف الصورة الرئيسية' : 'Featured Image Filename'}
                      </label>
                      <input
                        id="ev-imgfile"
                        type="text"
                        dir="ltr"
                        value={form.imageFilename}
                        onChange={(e) => updateField('imageFilename', e.target.value)}
                        placeholder="vitamin-d-clinical-guide.webp"
                        className="w-full px-3.5 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#00AEEF]"
                      />
                    </div>
                    <div>
                      <label htmlFor="ev-imgalt" className="block text-xs font-bold text-slate-700 mb-1.5">
                        {isArabic ? 'وصف الصورة (Alt Text)' : 'Image Alt Text'}
                      </label>
                      <input
                        id="ev-imgalt"
                        type="text"
                        value={form.imageAlt}
                        onChange={(e) => updateField('imageAlt', e.target.value)}
                        placeholder={
                          isArabic
                            ? 'وصف طبيعي لما يظهر في الصورة دون حشو كلمات'
                            : 'Natural description of what appears visually in the image'
                        }
                        className="w-full px-3.5 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#00AEEF]"
                      />
                    </div>
                  </div>
                </div>

                {/* Schema Signals Row */}
                <div className="pt-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-700 mb-2.5">
                    <Code2 size={14} className="text-[#0284c7]" />
                    <span>{isArabic ? 'عناصر السكيما والكانونيكال المتوفرة في الصفحة:' : 'Technical Schema & Canonical Signals Included:'}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                    {[
                      {
                        key: 'hasArticleSchema' as const,
                        label_ar: 'Article / MedicalWebPage JSON-LD',
                        label_en: 'Article / MedicalWebPage JSON-LD',
                      },
                      {
                        key: 'hasAuthorSchema' as const,
                        label_ar: 'Person Schema للكاتب',
                        label_en: 'Verified Author Person Schema',
                      },
                      {
                        key: 'hasBreadcrumbSchema' as const,
                        label_ar: 'BreadcrumbList Schema',
                        label_en: 'BreadcrumbList Schema',
                      },
                      {
                        key: 'hasSelfCanonical' as const,
                        label_ar: 'Self-Referencing Canonical',
                        label_en: 'Self-Referencing Canonical',
                      },
                    ].map((item) => {
                      const active = form[item.key];
                      return (
                        <button
                          key={item.key}
                          type="button"
                          onClick={() => updateField(item.key, !active)}
                          className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer text-start ${
                            active
                              ? 'bg-sky-50 border-[#00AEEF]/45 text-[#0284c7]'
                              : 'bg-[#F8FAFC] border-slate-200/80 text-slate-600 hover:border-slate-300'
                          }`}
                        >
                          <span
                            className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                              active
                                ? 'bg-[#00AEEF] border-[#00AEEF] text-white'
                                : 'bg-white border-slate-300'
                            }`}
                          >
                            {active && <Check size={11} strokeWidth={3} />}
                          </span>
                          <span className="truncate">{isArabic ? item.label_ar : item.label_en}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Submit / Reset Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white hover:bg-[#F5F6F7] text-slate-600 border border-slate-200/90 text-xs font-bold transition-colors cursor-pointer"
                >
                  <RotateCcw size={13} />
                  <span>{isArabic ? 'تفريغ الحقول' : 'Clear Form'}</span>
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#00AEEF] hover:bg-[#0284c7] text-white font-bold text-xs sm:text-sm shadow-[0_12px_28px_-8px_rgba(0,174,239,0.5)] hover:-translate-y-0.5 active:scale-[0.98] transition-all cursor-pointer"
                >
                  <ClipboardCheck size={16} />
                  <span>{isArabic ? 'اختبار وتقييم المقال الآن' : 'Run Google Policy Audit'}</span>
                </button>
              </div>
            </form>

            {/* ===============================================================
                EVALUATION REPORT (STRICTLY POLICY REASONS — ZERO EDITS SHOWN)
            ================================================================ */}
            {report && (
              <div ref={reportSectionRef} className="pt-4 space-y-5">
                {/* Main Medestra Editorial Score Card */}
                <div className="bg-white rounded-[30px] p-6 sm:p-8 border border-slate-200/80 shadow-[0_20px_50px_-14px_rgba(15,23,42,0.08)]">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
                    <div className="lg:col-span-4 rounded-[24px] bg-[#F5F6F7] p-6 text-center border border-slate-200/60">
                      <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">
                        {isArabic ? 'النتيجة الفعلية وفق سياسات جوجل' : 'Google Policy Score'}
                      </span>
                      <div className="mt-2 flex items-baseline justify-center gap-1">
                        <span className="text-5xl font-black text-slate-900 tabular-nums">
                          {report.overallScore}
                        </span>
                        <span className="text-base font-bold text-slate-400">/100</span>
                      </div>

                      <div className="w-full h-2 rounded-full bg-slate-200/80 overflow-hidden my-4">
                        <div
                          className="h-full bg-[#00AEEF] rounded-full transition-all duration-500"
                          style={{ width: `${report.overallScore}%` }}
                        />
                      </div>

                      <p className="text-xs font-extrabold text-[#0284c7]">
                        {isArabic ? report.verdict_ar : report.verdict_en}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-1">
                        {report.detectedLang === 'ar' ? 'المحتوى: عربي' : 'Content: English'} ·{' '}
                        {report.wordCount} {isArabic ? 'كلمة' : 'words'} ·{' '}
                        {report.keywordDensityPct}% {isArabic ? 'كثافة' : 'density'}
                      </p>
                    </div>

                    <div className="lg:col-span-8 space-y-4">
                      <div>
                        <h3 className="text-lg sm:text-xl font-black text-slate-900">
                          {isArabic ? 'تفصيل التقييم على معايير جوجل الخمسة' : 'Breakdown Across 5 Google Search Central Pillars'}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                          {isArabic ? report.verdictDetail_ar : report.verdictDetail_en}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                        {report.pillars.map((p) => {
                          const pct = Math.round((p.score / p.maxScore) * 100);
                          return (
                            <div
                              key={p.key}
                              className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200/80"
                            >
                              <div className="flex items-center justify-between text-xs font-bold text-slate-800 mb-2">
                                <span>{isArabic ? p.label_ar : p.label_en}</span>
                                <span className="tabular-nums text-[#0284c7]">
                                  {p.score}/{p.maxScore}
                                </span>
                              </div>
                              <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                                <div
                                  className="h-full bg-[#00AEEF] rounded-full transition-all duration-300"
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Strengths & Weaknesses Grid (Reasons Only — Zero Rewrites/Edits) */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {/* Strengths Card */}
                  <div className="bg-white rounded-[26px] p-5 sm:p-6 border border-slate-200/70 shadow-2xs">
                    <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-slate-100">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 size={18} className="text-[#00AEEF]" />
                        <h4 className="text-sm sm:text-base font-black text-slate-900">
                          {isArabic ? 'أسباب القوة في مقالك' : 'Policy Strengths & Reasons'}
                        </h4>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-sky-50 text-[#0284c7] text-xs font-bold tabular-nums">
                        {report.strengths.length}
                      </span>
                    </div>

                    {report.strengths.length === 0 ? (
                      <p className="text-xs sm:text-sm text-slate-500 py-4">
                        {isArabic
                          ? 'لم تتحقق نقاط قوة مكتملة بعد بناءً على البيانات المدخلة.'
                          : 'No complete policy strengths detected from the current inputs yet.'}
                      </p>
                    ) : (
                      <div className="space-y-3">
                        {report.strengths.map((item) => (
                          <div
                            key={item.id}
                            className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 border-s-[3px] border-s-[#00AEEF]"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                              <span className="text-[10.5px] font-bold text-[#0284c7] uppercase tracking-wide">
                                {isArabic ? item.pillarLabel_ar : item.pillarLabel_en}
                              </span>
                              {item.metric && (
                                <span className="text-[10.5px] font-semibold px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600 tabular-nums">
                                  {item.metric}
                                </span>
                              )}
                            </div>
                            <p className="text-xs sm:text-sm font-bold text-slate-900 mb-1">
                              {isArabic ? item.headline_ar : item.headline_en}
                            </p>
                            <p className="text-xs text-slate-600 leading-relaxed">
                              {isArabic ? item.reason_ar : item.reason_en}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Weaknesses Card */}
                  <div className="bg-white rounded-[26px] p-5 sm:p-6 border border-slate-200/70 shadow-2xs">
                    <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-slate-100">
                      <div className="flex items-center gap-2">
                        <AlertCircle size={18} className="text-[#1a1f2e]" />
                        <h4 className="text-sm sm:text-base font-black text-slate-900">
                          {isArabic ? 'أسباب الضعف وفق معايير جوجل' : 'Policy Weaknesses & Reasons'}
                        </h4>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#F5F6F7] text-slate-700 text-xs font-bold tabular-nums">
                        {report.weaknesses.length}
                      </span>
                    </div>

                    {report.weaknesses.length === 0 ? (
                      <p className="text-xs sm:text-sm text-slate-600 py-4">
                        {isArabic
                          ? 'لم يتم رصد أي فجوات أو نقاط ضعف في العناصر المفحوصة.'
                          : 'Zero Google policy weaknesses detected across the evaluated elements.'}
                      </p>
                    ) : (
                      <div className="space-y-3">
                        {report.weaknesses.map((item) => (
                          <div
                            key={item.id}
                            className="p-3.5 rounded-2xl bg-[#F5F6F7] border border-slate-200/80 border-s-[3px] border-s-[#1a1f2e]"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                              <span className="text-[10.5px] font-bold text-slate-600 uppercase tracking-wide">
                                {isArabic ? item.pillarLabel_ar : item.pillarLabel_en}
                              </span>
                              {item.metric && (
                                <span className="text-[10.5px] font-semibold px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600 tabular-nums">
                                  {item.metric}
                                </span>
                              )}
                            </div>
                            <p className="text-xs sm:text-sm font-bold text-slate-900 mb-1">
                              {isArabic ? item.headline_ar : item.headline_en}
                            </p>
                            <p className="text-xs text-slate-600 leading-relaxed">
                              {isArabic ? item.reason_ar : item.reason_en}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
