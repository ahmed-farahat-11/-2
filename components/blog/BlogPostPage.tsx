import React, { useEffect, useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '../../LanguageContext';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import Navbar from '../Navbar';
import Footer from '../Footer';
import WhatsAppButton from '../WhatsAppButton';
import { blogPosts } from '../../data/blogPosts';
import {
  getEnrichedBlogKeywords,
  estimateWordCount,
  getRelatedMedestraLinks,
} from '../../utils/blogSeo';
import {
  Calendar,
  Clock,
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  ArrowUpRight,
  Share2,
  User,
  Check,
} from 'lucide-react';

const CINEMATIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language, setLanguage, dir, localizedPath } = useLanguage();
  const isAr = language === 'ar';
  const isEs = language === 'es';
  const isRtl = dir === 'rtl';
  const [copied, setCopied] = useState(false);

  const post = useMemo(() => blogPosts.find((p) => p.slug === slug), [slug]);

  const relatedPosts = useMemo(() => {
    if (!post) return [];
    const others = blogPosts.filter((p) => p.slug !== post.slug);
    const sameCategory = others.filter((p) => p.category_en === post.category_en);
    const rest = others.filter((p) => p.category_en !== post.category_en);
    return [...sameCategory, ...rest].slice(0, 3);
  }, [post]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setCopied(false);
  }, [slug]);

  if (!post) {
    return (
      <div
        className="min-h-screen bg-[#f8fafc] flex items-center justify-center flex-col gap-6 px-4 font-sans"
        dir={dir}
      >
        <div className="bg-white border border-slate-200/80 shadow-[0_20px_50px_-14px_rgba(15,23,42,0.08)] p-8 sm:p-12 rounded-[30px] text-center max-w-md w-full">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mb-4">
            {isAr ? 'المقال غير موجود' : 'Article Not Found'}
          </h1>
          <Link
            to={localizedPath('/blog')}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-slate-900 hover:bg-[#00AEEF] text-white font-bold text-sm transition-colors"
          >
            {isAr ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
            <span>{isAr ? 'العودة للمدونة' : 'Back to Blog'}</span>
          </Link>
        </div>
      </div>
    );
  }

  const showEs = isEs && Boolean(post.content_es);
  const showAr = isAr && post.primaryLang !== 'en';
  const articleDir: 'ltr' | 'rtl' = showAr ? 'rtl' : 'ltr';

  const title = showEs
    ? post.title_es || post.title_en
    : showAr
      ? post.title_ar
      : post.title_en;
  const description = showEs
    ? post.excerpt_es || post.excerpt_en
    : showAr
      ? post.excerpt_ar
      : post.excerpt_en;
  const content = showEs
    ? post.content_es || post.content_en
    : showAr
      ? post.content_ar
      : post.content_en;
  const author = showEs
    ? post.author_es || post.author_en
    : showAr
      ? post.author_ar
      : post.author_en;
  const authorRole = showEs
    ? post.authorRole_es || post.authorRole_en
    : showAr
      ? post.authorRole_ar
      : post.authorRole_en;
  const category = showEs
    ? post.category_es || post.category_en
    : showAr
      ? post.category_ar
      : post.category_en;
  const readTime = showEs
    ? post.readTime_es || post.readTime_en
    : showAr
      ? post.readTime_ar
      : post.readTime_en;
  const formattedDate = new Date(post.date).toLocaleDateString(
    showEs ? 'es-MX' : showAr ? 'ar-EG' : 'en-US',
    { year: 'numeric', month: 'long', day: 'numeric' }
  );

  const shareUrl = `https://medestra.me${localizedPath(`/blog/${post.slug}`).replace(/\/+$/, '')}/`;
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const BackArrowIcon = isRtl ? ArrowRight : ArrowLeft;
  const enrichedKeywords = getEnrichedBlogKeywords(post);
  const wordCount = estimateWordCount(content);
  const topicClusterLinks = getRelatedMedestraLinks(post);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': shareUrl,
    },
    headline: title,
    description,
    image: `https://medestra.me${encodeURI(post.coverImage)}`,
    inLanguage: showEs ? 'es' : showAr ? 'ar' : 'en',
    articleSection: category,
    keywords: enrichedKeywords.join(', '),
    wordCount,
    isAccessibleForFree: true,
    about: [
      { '@type': 'Thing', name: 'Medical Digital Marketing' },
      { '@type': 'Country', name: 'Egypt' },
      { '@type': 'Country', name: 'Saudi Arabia' },
      { '@type': 'Country', name: 'Italy' },
      { '@type': 'Place', name: 'Latin America' },
    ],
    author: {
      '@type': 'Person',
      name: author,
      ...(post.authorLink ? { url: post.authorLink, sameAs: post.authorLink } : {}),
      ...(authorRole ? { jobTitle: authorRole } : {}),
      ...(post.authorImage ? { image: `https://medestra.me${encodeURI(post.authorImage)}` } : {}),
    },
    publisher: {
      '@type': 'Organization',
      name: 'Medestra',
      url: 'https://medestra.me/',
      logo: {
        '@type': 'ImageObject',
        url: 'https://medestra.me/mesestra.webp',
      },
    },
    datePublished: post.date,
    dateModified: post.date,
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: isAr ? 'الرئيسية' : 'Home',
        item: 'https://medestra.me/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: isAr ? 'المدونة' : 'Blog',
        item: 'https://medestra.me/blog/',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: title,
        item: shareUrl,
      },
    ],
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title,
          text: description,
          url: shareUrl,
        })
        .catch(() => {});
    } else {
      navigator.clipboard?.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  const waConsultUrl =
    'https://wa.me/201130428384?text=' +
    encodeURIComponent(
      isAr
        ? `مرحباً ميديسترا، قرأت مقال "${title}" وأود حجز استشارة لتطوير عيادتي.`
        : `Hello Medestra, I read "${title}" and would like to book a medical growth consultation.`
    );

  return (
    <div
      className={`min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col font-sans ${isAr ? 'rtl' : 'ltr'}`}
      dir={dir}
    >
      <Helmet>
        <title>{title} | Medestra Blog</title>
        <meta name="description" content={description} />
        <meta name="keywords" content={enrichedKeywords.join(', ')} />
        <link rel="canonical" href={shareUrl} />
        <meta property="og:url" content={shareUrl} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={`https://medestra.me${encodeURI(post.coverImage)}`} />
        <meta property="og:type" content="article" />
        <meta name="author" content={author} />
        <meta property="article:author" content={post.authorLink || author} />
        <meta property="article:section" content={category} />
        <meta property="article:published_time" content={post.date} />
        {enrichedKeywords.slice(0, 10).map((kw, idx) => (
          <meta key={idx} property="article:tag" content={kw} />
        ))}
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <Navbar />

      {/* =====================================================================
          1. FULL-SCREEN 100svh COVER HERO USING THE BLOG POST'S OWN COVER IMAGE
      ===================================================================== */}
      <section
        id="hero"
        className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[#0a0f18]"
      >
        {/* Full-Bleed Article Cover Image */}
        <div className="absolute inset-0 z-0 pointer-events-none select-none">
          <motion.img
            src={post.coverImage}
            alt={title}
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
                'linear-gradient(180deg, rgba(6,10,18,0.68) 0%, rgba(6,10,18,0.22) 22%, rgba(6,10,18,0) 44%)',
            }}
          />

          {/* Directional Scrim Behind Crisp White Editorial Typography */}
          <div
            className="absolute inset-0"
            style={{
              background: isRtl
                ? 'linear-gradient(270deg, rgba(6,10,18,0.88) 0%, rgba(6,10,18,0.62) 48%, rgba(6,10,18,0.28) 78%, rgba(6,10,18,0.14) 100%)'
                : 'linear-gradient(90deg, rgba(6,10,18,0.88) 0%, rgba(6,10,18,0.62) 48%, rgba(6,10,18,0.28) 78%, rgba(6,10,18,0.14) 100%)',
            }}
          />

          {/* Bottom Vignette for Telemetry Metadata Bar */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(0deg, rgba(6,10,18,0.86) 0%, rgba(6,10,18,0.34) 30%, rgba(6,10,18,0) 56%)',
            }}
          />
        </div>

        {/* Top Header Clearance */}
        <div className="h-24 sm:h-28 shrink-0" />

        {/* Editorial Article Cover Content */}
        <div className="relative z-10 max-w-6xl mx-auto w-full px-5 sm:px-8 lg:px-10 my-auto py-8">
          <div className="max-w-3xl text-start">
            <Link
              to={localizedPath('/blog')}
              className="inline-flex items-center gap-2 text-xs font-bold text-white/75 hover:text-white mb-6 transition-colors"
            >
              <BackArrowIcon className="w-3.5 h-3.5" />
              <span>
                {isAr
                  ? 'العودة إلى جميع المقالات'
                  : showEs
                    ? 'Volver a todos los artículos'
                    : 'Back to All Articles'}
              </span>
            </Link>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: CINEMATIC_EASE }}
              className="text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-white/85"
            >
              MEDESTRA JOURNAL · {category}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: CINEMATIC_EASE }}
              className={`mt-3 text-3xl sm:text-5xl lg:text-[3.35rem] xl:text-[3.8rem] font-black text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.45)] ${
                isAr
                  ? 'leading-[1.24] tracking-normal'
                  : 'leading-[1.08] tracking-[-0.025em]'
              }`}
            >
              {title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: CINEMATIC_EASE }}
              className="mt-5 text-sm sm:text-base md:text-lg text-white/85 leading-relaxed max-w-2xl font-normal drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]"
            >
              {description}
            </motion.p>

            {/* Editorial Action Row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: CINEMATIC_EASE }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#article-body"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('article-body')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2.5 bg-white hover:bg-slate-100 text-slate-950 px-6 sm:px-7 py-3.5 rounded-full font-bold text-xs sm:text-sm tracking-wide shadow-[0_14px_34px_-8px_rgba(0,0,0,0.45)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 cursor-pointer"
              >
                <span>
                  {isAr ? 'ابدأ القراءة' : showEs ? 'Empezar a leer' : 'Start Reading'}
                </span>
                <ArrowDown className="w-4 h-4 text-[#00AEEF]" />
              </a>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.10] hover:bg-white/[0.20] text-white border border-white/35 backdrop-blur-md text-xs sm:text-sm font-bold tracking-wide transition-all duration-200 cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-[#6DB35B]" /> : <Share2 className="w-4 h-4" />}
                <span>
                  {copied
                    ? isAr
                      ? 'تم نسخ الرابط'
                      : showEs
                        ? 'Enlace copiado'
                        : 'Link Copied'
                    : isAr
                      ? 'مشاركة المقال'
                      : showEs
                        ? 'Compartir artículo'
                        : 'Share Article'}
                </span>
              </button>

              {post.content_es && (
                <div className="inline-flex items-center rounded-full bg-black/35 border border-white/25 backdrop-blur-md p-1">
                  <button
                    type="button"
                    onClick={() => setLanguage('en')}
                    className={`px-3.5 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      !showEs
                        ? 'bg-white text-slate-950 shadow-xs'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => setLanguage('es')}
                    className={`px-3.5 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      showEs
                        ? 'bg-white text-slate-950 shadow-xs'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    Español
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        </div>

        {/* Bottom Metadata Telemetry Bar */}
        <div className="relative z-10 max-w-6xl mx-auto w-full px-5 sm:px-8 lg:px-10 pb-24 md:pb-10 pt-4">
          <div className="pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* Author Block */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/15 border border-white/30 flex items-center justify-center shrink-0 overflow-hidden">
                {post.authorImage ? (
                  <img
                    src={post.authorImage}
                    alt={author}
                    width={40}
                    height={40}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User className="w-4 h-4 text-white" />
                )}
              </div>
              <div className="text-start">
                {post.authorLink ? (
                  <a
                    href={post.authorLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-white hover:text-[#00AEEF] transition-colors leading-tight"
                  >
                    <span>{author}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#00AEEF]" />
                  </a>
                ) : (
                  <span className="block text-sm font-bold text-white leading-tight">{author}</span>
                )}
                {authorRole && (
                  <span className="block text-[11px] text-white/65 font-medium mt-0.5">
                    {authorRole}
                  </span>
                )}
              </div>
            </div>

            {/* Date & Read Time */}
            <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm text-white/80 font-medium">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#00AEEF]" />
                <time dateTime={post.date}>{formattedDate}</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#00AEEF]" />
                <span>{readTime}</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. EDITORIAL ARTICLE BODY (UNIFIED HOME WHITE CANVAS)
      ===================================================================== */}
      <main id="article-body" className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/70">
        <article className="max-w-4xl mx-auto">
          <div className="bg-white rounded-[30px] p-6 sm:p-10 md:p-14 border border-slate-200/60 shadow-[0_20px_50px_-14px_rgba(15,23,42,0.07),0_4px_14px_-2px_rgba(15,23,42,0.03)]">
            <div
              dir={articleDir}
              lang={showEs ? 'es' : showAr ? 'ar' : 'en'}
              className={`medestra-article-prose max-w-none ${
                articleDir === 'ltr' ? 'text-left' : 'text-right'
              }`}
            >
              <div dangerouslySetInnerHTML={{ __html: content }} />
            </div>

            {/* Tags & Share Footer */}
            <div className="border-t border-[#EFEFF1] mt-10 pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {post.keywords.map((kw, i) => (
                  <span
                    key={i}
                    className="px-3.5 py-1.5 bg-[#F5F6F7] border border-slate-200/70 text-slate-600 rounded-full text-xs font-semibold"
                  >
                    #{kw}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-slate-900 hover:bg-[#00AEEF] text-white rounded-full font-bold text-xs sm:text-sm transition-colors shrink-0 cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                <span>
                  {copied
                    ? isAr
                      ? 'تم نسخ الرابط'
                      : 'Copied!'
                    : isAr
                      ? 'مشاركة المقال'
                      : 'Share Article'}
                </span>
              </button>
            </div>
          </div>

          {/* Author Attribution Card */}
          <div className="mt-6 bg-white rounded-[26px] p-6 sm:p-7 border border-slate-200/60 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.05)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#F5F6F7] border border-slate-200 flex items-center justify-center shrink-0 overflow-hidden">
                {post.authorImage ? (
                  <img
                    src={post.authorImage}
                    alt={author}
                    width={48}
                    height={48}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User className="w-5 h-5 text-[#0284c7]" />
                )}
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {isAr ? 'الكاتب' : showEs ? 'Escrito por' : 'Written By'}
                </p>
                {post.authorLink ? (
                  <a
                    href={post.authorLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-base font-black text-slate-900 hover:text-[#0284c7] transition-colors"
                  >
                    <span>{author}</span>
                    <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-[#EFF7FD] text-[#0284c7] text-[10px] font-bold">
                      LinkedIn
                      <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </a>
                ) : (
                  <p className="text-base font-black text-slate-900">{author}</p>
                )}
                {authorRole && <p className="text-xs text-slate-500 mt-0.5">{authorRole}</p>}
              </div>
            </div>

            <div className="flex flex-col sm:items-end items-start gap-3 shrink-0">
              <img
                src={
                  showAr
                    ? '/photos/Written-By-Human-Not-By-AI-Badge-white.svg'
                    : '/photos/Written-By-a-Human-Not-By-AI-Badge-white.svg'
                }
                alt={
                  showAr
                    ? 'شهادة توثيق: هذا المقال مكتوب بواسطة إنسان وليس بالذكاء الاصطناعي'
                    : 'Verified Badge: Written by a Human, Not by AI'
                }
                width={131}
                height={42}
                loading="lazy"
                decoding="async"
                className="h-[42px] w-[131px] object-contain"
              />
              <Link
                to={localizedPath('/blog')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0284c7] hover:underline shrink-0"
              >
                <span>
                  {isAr
                    ? 'تصفح جميع مقالات المدونة'
                    : showEs
                      ? 'Explorar todos los artículos'
                      : 'Browse All Articles'}
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* SEO Topic-Cluster Internal Links Strip (Connects Blog Articles to Sector & Service Pages) */}
          <div className="mt-6 bg-white rounded-[26px] p-6 sm:p-7 border border-slate-200/60 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.05)]">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#00AEEF] mb-3.5 text-start">
              {isAr
                ? 'حلول ميديسترا المرتبطة بهذا الموضوع'
                : showEs
                  ? 'Soluciones de Medestra relacionadas'
                  : 'Related Medestra Growth Solutions'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {topicClusterLinks.map((item) => (
                <Link
                  key={item.to}
                  to={localizedPath(item.to)}
                  className="group flex flex-col justify-between p-4 rounded-2xl bg-[#f8fafc] hover:bg-[#f0f9ff] border border-slate-200/70 hover:border-[#00AEEF]/40 transition-colors text-start"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {isAr ? item.tag_ar : showEs ? item.tag_es : item.tag_en}
                  </span>
                  <span className="mt-1.5 text-xs sm:text-[13px] font-extrabold text-slate-900 group-hover:text-[#0284c7] leading-snug flex items-center justify-between gap-2">
                    <span>{isAr ? item.label_ar : showEs ? item.label_es : item.label_en}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-[#00AEEF]" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </article>
      </main>

      {/* =====================================================================
          3. RELATED ARTICLES + CINEMATIC PHOTO-BACKED CTA BANNER
      ===================================================================== */}
      <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Related Posts Grid (Same Home Card DNA) */}
          {relatedPosts.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  {isAr ? 'مقالات أخرى قد تهمك' : 'Continue Reading'}
                </h2>
                <Link
                  to={localizedPath('/blog')}
                  className="text-xs font-bold text-[#0284c7] hover:underline inline-flex items-center gap-1"
                >
                  <span>{isAr ? 'كل المقالات' : 'All Articles'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {relatedPosts.map((rp) => {
                  const rpTitle = isAr ? rp.title_ar : rp.title_en;
                  const rpCat = isAr ? rp.category_ar : rp.category_en;
                  return (
                    <Link
                      key={rp.id}
                      to={localizedPath(`/blog/${rp.slug}`)}
                      className="group bg-white rounded-[24px] p-2 border border-slate-200/60 shadow-[0_12px_32px_-12px_rgba(15,23,42,0.06)] hover:-translate-y-1 transition-all duration-300"
                    >
                      <div className="relative aspect-[16/10] rounded-[18px] overflow-hidden bg-[#121412]">
                        <img
                          src={rp.coverImage}
                          alt={rpTitle}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div
                          className="absolute inset-0"
                          style={{
                            background:
                              'linear-gradient(180deg, rgba(10,12,14,0.12) 0%, rgba(10,12,14,0.88) 100%)',
                          }}
                        />
                        <div className="absolute inset-x-0 bottom-0 p-3.5 flex items-end justify-between gap-2">
                          <div className="min-w-0">
                            <span className="block text-[10px] font-semibold text-white/70 truncate mb-0.5">
                              {rpCat}
                            </span>
                            <span className="block text-white font-bold text-sm leading-snug line-clamp-2">
                              {rpTitle}
                            </span>
                          </div>
                          <span className="w-7 h-7 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center shrink-0">
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {/* Cinematic Bottom CTA Banner Using Post Cover */}
          <div className="relative rounded-[32px] overflow-hidden bg-[#0a0f18] p-8 sm:p-12 md:p-14 shadow-[0_24px_60px_-16px_rgba(15,23,42,0.22)]">
            <img
              src={post.coverImage}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover opacity-35"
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
                <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight tracking-tight">
                  {isAr
                    ? 'هل تريد تطبيق هذه الاستراتيجيات في عيادتك أو مستشفاك؟'
                    : 'Ready to Apply These Strategies to Your Clinic?'}
                </h2>
                <p className="text-sm sm:text-base text-white/75 mt-3 leading-relaxed">
                  {isAr
                    ? 'فريق ميديسترا من الأطباء وخبراء التسويق الطبي والذكاء الاصطناعي جاهز لبناء خطة نمو مخصصة لمنشأتك في مصر، السعودية، إيطاليا، وأمريكا اللاتينية.'
                    : 'Partner with Medestra’s physician-led marketing & AI team across Egypt, Saudi Arabia (KSA), Italy, and Latin America.'}
                </p>
              </div>

              <a
                href={waConsultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center justify-center gap-2.5 bg-white hover:bg-slate-100 text-slate-950 font-bold text-sm px-7 py-4 rounded-full shadow-xl hover:-translate-y-0.5 active:scale-[0.98] transition-all"
              >
                <span>{isAr ? 'احجز استشارة مجانية الآن' : 'Book Free Strategy Call'}</span>
                <ArrowIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default BlogPostPage;
