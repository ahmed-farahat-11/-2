export interface InternalLinkEntry {
  anchor: string;
  url: string;
}

export interface ArticleEvaluatorInput {
  language: 'auto' | 'ar' | 'en';
  intent: 'informational' | 'commercial';
  titleTag: string;
  metaDescription: string;
  urlSlug: string;
  primaryKeyword: string;
  h1: string;
  subheadings: string;
  body: string;
  authorName: string;
  authorCredentials: string;
  lastUpdated: string;
  citations: string;
  internalLinksRaw: string;
  imageFilename: string;
  imageAlt: string;
  hasArticleSchema: boolean;
  hasAuthorSchema: boolean;
  hasBreadcrumbSchema: boolean;
  hasSelfCanonical: boolean;
}

export type FindingCategory = 'eeat' | 'intent' | 'onpage' | 'linksMedia' | 'technical';

export interface PolicyFinding {
  id: string;
  type: 'strength' | 'weakness';
  category: FindingCategory;
  pillarLabel_en: string;
  pillarLabel_ar: string;
  headline_en: string;
  headline_ar: string;
  reason_en: string;
  reason_ar: string;
  metric?: string;
  guidelineRef: string;
}

export interface PillarBreakdown {
  key: FindingCategory;
  label_en: string;
  label_ar: string;
  score: number;
  maxScore: number;
}

export interface ArticleEvaluationReport {
  detectedLang: 'ar' | 'en';
  overallScore: number;
  verdict_en: string;
  verdict_ar: string;
  verdictDetail_en: string;
  verdictDetail_ar: string;
  wordCount: number;
  paragraphCount: number;
  keywordCount: number;
  keywordDensityPct: number;
  pillars: PillarBreakdown[];
  strengths: PolicyFinding[];
  weaknesses: PolicyFinding[];
}

const MEDICAL_CREDENTIAL_REGEX =
  /\b(dr\.?|md|m\.d\.|mbbs|phd|pharm\.?d|bpharm|rph|rn|dds|bds|msc|consultant|specialist|physician|pharmacist|doctor|surgeon|professor|clinic\s+director)\b|د\.|دكتور|دكتورة|طبيب|طبيبة|صيدلي|صيدلانية|أخصائي|اخصائي|استشاري|بكالوريوس|ماجستير|بورد|زمالة/i;

const AUTHORITATIVE_CITATION_REGEX =
  /pubmed|ncbi\.nlm\.nih\.gov|who\.int|cdc\.gov|nih\.gov|nice\.org\.uk|nhs\.uk|cochrane|thelancet|nejm|jamanetwork|bmj|mayoclinic|fda\.gov|sfda|moh\.gov|\.gov\b|\.edu\b|who\b|cdc\b|nih\b|pubmed\b|منظمة الصحة العالمية|وزارة الصحة|دورية علمية|دراسة محكمة|ببميد/i;

const HYPE_MEDICAL_CLAIM_REGEX =
  /\b(100%\s*cure|guaranteed\s*cure|miracle\s*cure|instant\s*cure|no\s*side\s*effects\s*ever|100%\s*guaranteed|cure\s*permanently|magic\s*pill)\b|علاج\s*نهائي\s*مضمون|شفاء\s*تأم?\s*100%|مضمون\s*100%|بدون\s*أي\s*أعراض\s*جانبية|وصفة\s*سحرية|يشفي\s*تماماً/i;

const GENERIC_ANCHOR_REGEX =
  /^(click here|here|read more|learn more|more|link|this page|website|view more|check this|source|اضغط هنا|هنا|اقرأ المزيد|المزيد|شاهد المزيد|هذا الرابط|الموقع|التفاصيل)$/i;

const COMMERCIAL_SIGNAL_REGEX =
  /\b(book|appointment|consultation|pricing|cost|clinic|center|schedule|whatsapp|visit|evaluation|demo|session)\b|حجز|موعد|استشارة|سعر|تكلفة|عيادة|مركز|واتساب|كشف/i;

const INFORMATIONAL_SIGNAL_REGEX =
  /\b(how|what|why|symptoms|causes|treatment|guide|diagnosis|prevention|risk|signs|timeline|benefits)\b|كيف|ما هو|ما هي|أسباب|أعراض|علاج|دليل|تشخيص|وقاية|مضاعفات|علامات/i;

function normalizeText(str: string): string {
  return (str || '')
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '') // strip Arabic diacritics
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .trim();
}

function splitWords(text: string): string[] {
  const cleaned = text
    .replace(/https?:\/\/\S+/gi, ' ')
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .trim();
  if (!cleaned) return [];
  return cleaned.split(/\s+/).filter(Boolean);
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function countKeywordOccurrences(haystack: string, keyword: string): number {
  const normHaystack = normalizeText(haystack);
  const normKw = normalizeText(keyword);
  if (!normHaystack || !normKw) return 0;

  if (normKw.includes(' ')) {
    const regex = new RegExp(escapeRegExp(normKw), 'g');
    return (normHaystack.match(regex) || []).length;
  }

  const words = splitWords(normHaystack);
  return words.filter((w) => w === normKw).length;
}

function detectArabic(text: string): boolean {
  const arMatches = text.match(/[\u0600-\u06FF]/g) || [];
  const latinMatches = text.match(/[A-Za-z]/g) || [];
  return arMatches.length >= latinMatches.length;
}

function parseInternalLinks(raw: string): InternalLinkEntry[] {
  return (raw || '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const arrowParts = line.split(/->|\||=>|—/);
      if (arrowParts.length >= 2) {
        return {
          anchor: arrowParts[0].trim(),
          url: arrowParts.slice(1).join(' ').trim(),
        };
      }
      const urlMatch = line.match(/(https?:\/\/\S+|\/\S+)/);
      if (urlMatch) {
        const url = urlMatch[0].trim();
        const anchor = line.replace(url, '').trim();
        return { anchor, url };
      }
      return { anchor: line, url: '' };
    });
}

export function evaluateArticleAgainstGooglePolicies(
  input: ArticleEvaluatorInput
): ArticleEvaluationReport {
  const combinedSample = `${input.titleTag} ${input.h1} ${input.body}`;
  const detectedLang: 'ar' | 'en' =
    input.language === 'auto'
      ? detectArabic(combinedSample)
        ? 'ar'
        : 'en'
      : input.language;

  const strengths: PolicyFinding[] = [];
  const weaknesses: PolicyFinding[] = [];

  const bodyWords = splitWords(input.body);
  const wordCount = bodyWords.length;
  const paragraphs = (input.body || '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  const paragraphCount = paragraphs.length;

  const titleLen = input.titleTag.trim().length;
  const metaLen = input.metaDescription.trim().length;
  const kwTrimmed = input.primaryKeyword.trim();
  const h1Trimmed = input.h1.trim();
  const subheadingLines = (input.subheadings || '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const citationLines = (input.citations || '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const internalLinks = parseInternalLinks(input.internalLinksRaw);

  const kwCountInBody = kwTrimmed ? countKeywordOccurrences(input.body, kwTrimmed) : 0;
  const kwWordsLen = kwTrimmed ? Math.max(1, splitWords(kwTrimmed).length) : 1;
  const keywordDensityPct =
    wordCount > 0 && kwTrimmed
      ? Math.round(((kwCountInBody * kwWordsLen) / wordCount) * 1000) / 10
      : 0;

  // ===========================================================================
  // PILLAR 1: PEOPLE-FIRST & MEDICAL E-E-A-T (25 pts max)
  // ===========================================================================
  let eeatScore = 0;

  // 1A. Word count & clinical depth (max 7 pts)
  if (wordCount >= 750) {
    eeatScore += 7;
    strengths.push({
      id: 'eeat-depth',
      type: 'strength',
      category: 'eeat',
      pillarLabel_en: 'E-E-A-T & YMYL',
      pillarLabel_ar: 'معايير E-E-A-T الطبية',
      headline_en: 'Substantial clinical depth for YMYL topic coverage',
      headline_ar: 'عمق معرفي كافٍ لتغطية موضوع طبي (YMYL)',
      reason_en: `The article reaches ${wordCount} words across structured paragraphs, giving room for context, medical nuance, and patient questions rather than superficial summarizing.`,
      reason_ar: `المقال يحتوي على ${wordCount} كلمة، وهو حجم مناسب يسمح بتغطية التفاصيل الطبية والإجابة الشاملة على تساؤلات المريض بدلاً من الاختصار السطحي.`,
      metric: `${wordCount} words`,
      guidelineRef: 'Google Helpful Content Guidelines',
    });
  } else if (wordCount >= 350) {
    eeatScore += 4;
    weaknesses.push({
      id: 'eeat-depth',
      type: 'weakness',
      category: 'eeat',
      pillarLabel_en: 'E-E-A-T & YMYL',
      pillarLabel_ar: 'معايير E-E-A-T الطبية',
      headline_en: 'Moderate content depth may under-serve competitive YMYL queries',
      headline_ar: 'عمق المحتوى متوسط وقد لا يكفي لمنافسة النتائج الطبية الأولى',
      reason_en: `At ${wordCount} words, the draft covers basic points but carries limited depth compared to comprehensive healthcare resources favored under Google’s People-First standard.`,
      reason_ar: `يبلغ طول النص ${wordCount} كلمة فقط، وهو طول متوسط قد يترك فجوات معرفية أمام الصفحات الطبية المتكاملة في موضوعات YMYL الحساسة.`,
      metric: `${wordCount} words`,
      guidelineRef: 'Google Helpful Content Guidelines',
    });
  } else {
    weaknesses.push({
      id: 'eeat-depth',
      type: 'weakness',
      category: 'eeat',
      pillarLabel_en: 'E-E-A-T & YMYL',
      pillarLabel_ar: 'معايير E-E-A-T الطبية',
      headline_en: 'Thin YMYL content depth',
      headline_ar: 'المحتوى قصير وضعيف العمق الطبي (Thin Content)',
      reason_en: `Only ${wordCount} words were detected in the article body. Google’s Quality Rater Guidelines treat thin healthcare pages as low-trust for YMYL queries.`,
      reason_ar: `تم رصد ${wordCount} كلمة فقط في جسم المقال؛ وتصنّف إرشادات مقيمي الجودة في جوجل المقالات الطبية شديدة القصر كمحتوى منخفض الموثوقية.`,
      metric: `${wordCount} words`,
      guidelineRef: 'Google Quality Rater Guidelines (YMYL)',
    });
  }

  // 1B. Verified author & clinical credentials (max 8 pts)
  const hasAuthorName = input.authorName.trim().length >= 3;
  const isGenericAuthor = /^(admin|editor|team|medestra|staff|فريق التحرير|الادمن|ادمن)$/i.test(
    input.authorName.trim()
  );
  const hasClinicalCredential = MEDICAL_CREDENTIAL_REGEX.test(
    `${input.authorName} ${input.authorCredentials}`
  );

  if (hasAuthorName && !isGenericAuthor && hasClinicalCredential) {
    eeatScore += 8;
    strengths.push({
      id: 'eeat-author',
      type: 'strength',
      category: 'eeat',
      pillarLabel_en: 'E-E-A-T & YMYL',
      pillarLabel_ar: 'معايير E-E-A-T الطبية',
      headline_en: 'Verifiable human author with clinical qualification',
      headline_ar: 'توثيق واضح لكاتب بشري بمؤهل طبي أو مهني متخصص',
      reason_en:
        'A named author accompanied by recognizable clinical or specialist credentials directly satisfies the Experience and Expertise signals required for healthcare YMYL pages.',
      reason_ar:
        'وجود اسم صريح للكاتب مقترناً بمؤهله الطبي أو التخصصي يحقق إشارات الخبرة والموثوقية (E-E-A-T) الأساسية في المحتوى الصحي.',
      metric: 'Verified Byline',
      guidelineRef: 'Google E-E-A-T Authorship Standard',
    });
  } else if (hasAuthorName && !isGenericAuthor) {
    eeatScore += 4;
    weaknesses.push({
      id: 'eeat-author',
      type: 'weakness',
      category: 'eeat',
      pillarLabel_en: 'E-E-A-T & YMYL',
      pillarLabel_ar: 'معايير E-E-A-T الطبية',
      headline_en: 'Author name present without recognizable clinical credentials',
      headline_ar: 'اسم الكاتب موجود لكن بدون صفة طبية أو مراجعة علمية موثقة',
      reason_en:
        'Listing a name alone without medical qualifications or reviewer credentials leaves readers and Google unable to verify clinical authority on a YMYL topic.',
      reason_ar:
        'ذكر اسم الكاتب فقط دون إثبات مؤهله الطبي أو جهة المراجعة السريرية يضعف تقييم الثقة والخبرة أمام القارئ ومحرك البحث.',
      metric: 'Missing Credentials',
      guidelineRef: 'Google E-E-A-T Authorship Standard',
    });
  } else {
    weaknesses.push({
      id: 'eeat-author',
      type: 'weakness',
      category: 'eeat',
      pillarLabel_en: 'E-E-A-T & YMYL',
      pillarLabel_ar: 'معايير E-E-A-T الطبية',
      headline_en: 'Anonymous or missing medical authorship',
      headline_ar: 'غياب اسم الكاتب الحقيقي أو استخدام اسم عام (Admin/Team)',
      reason_en:
        'Google’s “Who, How, and Why” criteria strongly penalize anonymous or generic-team healthcare pages where no qualified individual takes responsibility for medical accuracy.',
      reason_ar:
        'تشدد سياسة جوجل (Who, How, Why) على ضرورة معرفة من كتب أو راجع المعلومة الطبية، وغياب الكاتب أو استخدام اسم عام يُعد نقطة ضعف واضحة في YMYL.',
      metric: 'No Author Byline',
      guidelineRef: 'Google Search Central: Who, How, Why',
    });
  }

  // 1C. Medical citations & freshness date (max 7 pts)
  const authoritativeCitationsCount = citationLines.filter((c) =>
    AUTHORITATIVE_CITATION_REGEX.test(c)
  ).length;
  const hasDate = input.lastUpdated.trim().length >= 4;

  if (citationLines.length >= 2 && authoritativeCitationsCount >= 1 && hasDate) {
    eeatScore += 7;
    strengths.push({
      id: 'eeat-citations',
      type: 'strength',
      category: 'eeat',
      pillarLabel_en: 'E-E-A-T & YMYL',
      pillarLabel_ar: 'معايير E-E-A-T الطبية',
      headline_en: 'Clinical claims backed by authoritative sources and review date',
      headline_ar: 'الادعاءات الطبية مدعومة بمصادر محكّمة وتاريخ مراجعة واضح',
      reason_en: `Found ${citationLines.length} reference(s) including peer-reviewed or official medical bodies plus a visible update date, establishing strong Trustworthiness (the most critical E-E-A-T pillar).`,
      reason_ar: `يوجد ${citationLines.length} مرجعاً من بينها مصادر طبية رسمية أو محكّمة مع تاريخ تحديث ظاهر، مما يرسخ عنصر الثقة (Trust) الأهم في تقييم جوجل.`,
      metric: `${citationLines.length} citations`,
      guidelineRef: 'Google Quality Rater Guidelines: Trust',
    });
  } else {
    if (citationLines.length === 0) {
      weaknesses.push({
        id: 'eeat-citations',
        type: 'weakness',
        category: 'eeat',
        pillarLabel_en: 'E-E-A-T & YMYL',
        pillarLabel_ar: 'معايير E-E-A-T الطبية',
        headline_en: 'Zero cited peer-reviewed or official healthcare references',
        headline_ar: 'عدم وجود أي مصادر طبية محكّمة أو هيئات صحية رسمية',
        reason_en:
          'Clinical statements without verifiable citations (e.g., PubMed, WHO, CDC, or peer-reviewed journals) fail external consensus verification in Google’s YMYL evaluation.',
        reason_ar:
          'غياب المصادر الطبية الموثقة (مثل PubMed أو WHO أو الدوريات المحكّمة) يجعل التحقق من دقة المعلومات غير ممكن ويخفض موثوقية المقال.',
        metric: '0 sources',
        guidelineRef: 'Google Quality Rater Guidelines: Consensus',
      });
    } else {
      eeatScore += 3;
      weaknesses.push({
        id: 'eeat-citations',
        type: 'weakness',
        category: 'eeat',
        pillarLabel_en: 'E-E-A-T & YMYL',
        pillarLabel_ar: 'معايير E-E-A-T الطبية',
        headline_en: 'Partial citation or freshness signal',
        headline_ar: 'نقص في حداثة التاريخ أو الاعتماد على مصادر رسمية كافية',
        reason_en: !hasDate
          ? 'Citations are listed, but no visible "Last Updated / Reviewed" date was provided to signal clinical currency.'
          : 'Only one or unverified references were found; Google expects clear consensus sources from recognized medical institutions.',
        reason_ar: !hasDate
          ? 'تم إدراج مصادر، لكن عدم تحديد تاريخ آخر تحديث/مراجعة يضعف إشارة حداثة المعلومة الطبية.'
          : 'عدد المراجع أو رسميتها غير كافٍ مقارنة بمعايير الإجماع الطبي في مقالات YMYL.',
        metric: `${citationLines.length} source(s)`,
        guidelineRef: 'Google E-E-A-T Trust Signals',
      });
    }
  }

  // 1D. Exaggerated/unverified cure claims (max 3 pts)
  const hasHypeClaims = HYPE_MEDICAL_CLAIM_REGEX.test(combinedSample);
  if (!hasHypeClaims) {
    eeatScore += 3;
  } else {
    weaknesses.push({
      id: 'eeat-hype',
      type: 'weakness',
      category: 'eeat',
      pillarLabel_en: 'E-E-A-T & YMYL',
      pillarLabel_ar: 'معايير E-E-A-T الطبية',
      headline_en: 'Absolute or guaranteed medical outcome phrasing detected',
      headline_ar: 'وجود صياغات طبية مبالغ فيها أو وعود شفاء مضمونة 100%',
      reason_en:
        'Absolute claims like "100% cure", "guaranteed permanent results", or "zero side effects" contradict evidence-based medical consensus and reduce YMYL trustworthiness.',
      reason_ar:
        'استخدام تعبيرات قطعية مثل "علاج نهائي مضمون 100%" أو "بدون أي أعراض جانبية" يخالف الإجماع الطبي القائم على الأدلة ويؤثر سلباً على ثقة الصفحة.',
      metric: 'YMYL Policy Risk',
      guidelineRef: 'Google YMYL Medical Consensus Policy',
    });
  }

  // ===========================================================================
  // PILLAR 2: SEARCH INTENT & SPAM POLICY COMPLIANCE (20 pts max)
  // ===========================================================================
  let intentScore = 0;

  // 2A. Opening 100 words & intent consistency (max 8 pts)
  const first100WordsText = bodyWords.slice(0, 100).join(' ');
  const kwInOpening = kwTrimmed ? countKeywordOccurrences(first100WordsText, kwTrimmed) > 0 : false;
  const matchesIntentTone =
    input.intent === 'informational'
      ? INFORMATIONAL_SIGNAL_REGEX.test(`${input.h1} ${first100WordsText}`)
      : COMMERCIAL_SIGNAL_REGEX.test(`${input.h1} ${first100WordsText}`);

  if (kwTrimmed && kwInOpening && matchesIntentTone) {
    intentScore += 8;
    strengths.push({
      id: 'intent-opening',
      type: 'strength',
      category: 'intent',
      pillarLabel_en: 'Search Intent & Spam Safety',
      pillarLabel_ar: 'نية البحث وسياسات السبام',
      headline_en: 'Clear search intent established within the first 100 words',
      headline_ar: 'توضيح موضوع المقال ونية البحث داخل أول 100 كلمة',
      reason_en:
        'The primary topic appears naturally in the opening paragraph while aligning cleanly with the selected search intent, helping both readers and crawlers classify the page immediately.',
      reason_ar:
        'الموضوع الرئيسي يظهر بسلاسة في الافتتاحية مع تطابق نية البحث المختارة، مما يساعد الزائر ومحرك البحث على فهم هدف الصفحة من اللحظة الأولى.',
      metric: 'Opening Match',
      guidelineRef: 'Google SEO Starter Guide: Know Your Readers',
    });
  } else if (kwTrimmed && (kwInOpening || matchesIntentTone)) {
    intentScore += 4;
    weaknesses.push({
      id: 'intent-opening',
      type: 'weakness',
      category: 'intent',
      pillarLabel_en: 'Search Intent & Spam Safety',
      pillarLabel_ar: 'نية البحث وسياسات السبام',
      headline_en: 'Weak opening alignment between focus topic and search intent',
      headline_ar: 'ترابط متوسط بين الموضوع الأساسي ونية البحث في الافتتاحية',
      reason_en: !kwInOpening
        ? 'The primary topic/keyword is missing from the first 100 words, delaying topical clarity for readers scanning the page.'
        : 'The opening tone does not strongly reflect the selected search intent (informational guidance vs. clinic/service action).',
      reason_ar: !kwInOpening
        ? 'لم يظهر الموضوع الأساسي داخل أول 100 كلمة، مما يؤخر وضوح محور المقال للقارئ وزاحف البحث.'
        : 'صياغة الافتتاحية لا تعكس بوضوح نية البحث المختارة (تثقيفي مقابل خدمي/حجزي).',
      metric: kwInOpening ? 'Intent Drift' : 'Late Topic Entry',
      guidelineRef: 'Google SEO Starter Guide: User Intent',
    });
  } else {
    weaknesses.push({
      id: 'intent-opening',
      type: 'weakness',
      category: 'intent',
      pillarLabel_en: 'Search Intent & Spam Safety',
      pillarLabel_ar: 'نية البحث وسياسات السبام',
      headline_en: 'Missing primary topic focus or intent alignment',
      headline_ar: 'غياب وضوح الكلمة المستهدفة أو نية البحث في بداية النص',
      reason_en:
        'Without a defined primary topic appearing naturally in the opening section and aligned with search intent, rankings fragment across unrelated queries.',
      reason_ar:
        'عدم تحديد موضوع رئيسي واضح في مقدمة المقال وربطه بنية بحث محددة يشتت دلالة الصفحة أمام محركات البحث.',
      metric: 'Unclear Intent',
      guidelineRef: 'Google SEO Starter Guide: Intent Alignment',
    });
  }

  // 2B. Keyword Stuffing check (max 7 pts)
  if (kwTrimmed && wordCount >= 120) {
    if (keywordDensityPct > 2.8) {
      intentScore += 1;
      weaknesses.push({
        id: 'intent-stuffing',
        type: 'weakness',
        category: 'intent',
        pillarLabel_en: 'Search Intent & Spam Safety',
        pillarLabel_ar: 'نية البحث وسياسات السبام',
        headline_en: 'Elevated keyword repetition risks Google Keyword Stuffing signals',
        headline_ar: 'ارتفاع معدل تكرار الكلمة المفتاحية يقترب من حشو الكلمات (Keyword Stuffing)',
        reason_en: `The focus keyword appeared ${kwCountInBody} times (${keywordDensityPct}% density). Above ~2.8% reads unnaturally and conflicts with Google’s Keyword Stuffing spam policy.`,
        reason_ar: `تكررت الكلمة المستهدفة ${kwCountInBody} مرة بنسبة كثافة ${keywordDensityPct}%؛ تجاوز 2.8% يُظهر تكراراً مصطنعاً يتعارض مع سياسة Google ضد Keyword Stuffing.`,
        metric: `${keywordDensityPct}% density`,
        guidelineRef: 'Google Search Spam Policies: Keyword Stuffing',
      });
    } else if (keywordDensityPct >= 0.3) {
      intentScore += 7;
      strengths.push({
        id: 'intent-stuffing',
        type: 'strength',
        category: 'intent',
        pillarLabel_en: 'Search Intent & Spam Safety',
        pillarLabel_ar: 'نية البحث وسياسات السبام',
        headline_en: 'Natural topic distribution with zero keyword stuffing',
        headline_ar: 'توزيع طبيعي للمصطلح الأساسي بدون أي حشو (Keyword Stuffing)',
        reason_en: `Focus keyword density sits at a natural ${keywordDensityPct}% (${kwCountInBody} occurrences), relying on context rather than spammy repetition.`,
        reason_ar: `نسبة تكرار الموضوع الأساسي طبيعية تماماً (${keywordDensityPct}% — ${kwCountInBody} مرات)، مما يتوافق بالكامل مع سياسات جوجل ضد الحشو.`,
        metric: `${keywordDensityPct}% density`,
        guidelineRef: 'Google Search Spam Policies: Keyword Stuffing',
      });
    } else {
      intentScore += 3;
      weaknesses.push({
        id: 'intent-stuffing',
        type: 'weakness',
        category: 'intent',
        pillarLabel_en: 'Search Intent & Spam Safety',
        pillarLabel_ar: 'نية البحث وسياسات السبام',
        headline_en: 'Primary topic barely reinforced inside the article body',
        headline_ar: 'تكرار ضعيف جداً للموضوع الأساسي داخل جسم المقال',
        reason_en: `The focus phrase appeared ${kwCountInBody} time(s) (${keywordDensityPct}%), which may leave semantic topical relevance too weak in the body copy.`,
        reason_ar: `ظهر الموضوع الأساسي ${kwCountInBody} مرة فقط (${keywordDensityPct}%) في النص، وهو معدل منخفض قد يضعف الارتباط الموضوعي في المتن.`,
        metric: `${keywordDensityPct}% density`,
        guidelineRef: 'Google SEO Starter Guide',
      });
    }
  } else if (wordCount > 0 && keywordDensityPct <= 2.8) {
    intentScore += 3;
  }

  // 2C. Repetition / Scaled filler pattern detection (max 5 pts)
  const sentences = (input.body || '')
    .split(/[.!؟?\n]+/)
    .map((s) => normalizeText(s))
    .filter((s) => splitWords(s).length >= 5);
  const uniqueSentences = new Set(sentences);
  const duplicateRatio =
    sentences.length > 3 ? (sentences.length - uniqueSentences.size) / sentences.length : 0;

  if (sentences.length >= 4 && duplicateRatio <= 0.08) {
    intentScore += 5;
  } else if (sentences.length >= 4) {
    intentScore += 1;
    weaknesses.push({
      id: 'intent-scaled',
      type: 'weakness',
      category: 'intent',
      pillarLabel_en: 'Search Intent & Spam Safety',
      pillarLabel_ar: 'نية البحث وسياسات السبام',
      headline_en: 'Repeated templated phrasing detected across body sentences',
      headline_ar: 'رصد جمل مكررة أو قوالب نصية متشابهة داخل المقال',
      reason_en:
        'Multiple near-identical sentences were found. Repetitive boilerplate wording reduces perceived originality under Google’s Scaled Content Abuse guidelines.',
      reason_ar:
        'يحتوي النص على جمل متطابقة أو متكررة بصياغة قالبية، وهو ما يقلل من أصالة المحتوى أمام سياسات جوجل ضد المحتوى المكرر/المولّد آلياً.',
      metric: `${Math.round(duplicateRatio * 100)}% repetition`,
      guidelineRef: 'Google Spam Policies: Scaled Content Abuse',
    });
  }

  // ===========================================================================
  // PILLAR 3: ON-PAGE STRUCTURE, TITLES & META DESCRIPTIONS (20 pts max)
  // ===========================================================================
  let onpageScore = 0;

  // 3A. Title tag (max 6 pts)
  const kwInTitle = kwTrimmed ? countKeywordOccurrences(input.titleTag, kwTrimmed) > 0 : true;
  if (titleLen >= 35 && titleLen <= 65 && kwInTitle) {
    onpageScore += 6;
    strengths.push({
      id: 'onpage-title',
      type: 'strength',
      category: 'onpage',
      pillarLabel_en: 'On-Page & SERP Appearance',
      pillarLabel_ar: 'العناوين والهيكلة',
      headline_en: 'Concise, well-sized <title> tag resilient against SERP truncation',
      headline_ar: 'وسم <title> بطول مثالي متوافق مع عرض نتائج بحث جوجل',
      reason_en: `At ${titleLen} characters and containing the core topic, the title fits cleanly within desktop and mobile SERP display limits.`,
      reason_ar: `طول العنوان (${titleLen} حرفاً) مع وجود الموضوع الأساسي يمنع اقتطاعه في نتائج البحث على الجوال وسطح المكتب.`,
      metric: `${titleLen} chars`,
      guidelineRef: 'Google Title Link Best Practices',
    });
  } else if (titleLen > 0) {
    onpageScore += 2;
    weaknesses.push({
      id: 'onpage-title',
      type: 'weakness',
      category: 'onpage',
      pillarLabel_en: 'On-Page & SERP Appearance',
      pillarLabel_ar: 'العناوين والهيكلة',
      headline_en:
        titleLen > 65
          ? 'Title tag exceeds optimal SERP length (truncation risk)'
          : titleLen < 35
            ? 'Title tag is too brief to convey full topical value'
            : 'Title tag omits the stated primary keyword',
      headline_ar:
        titleLen > 65
          ? 'وسم <title> أطول من الحد الموصى به (معرّض للاقتطاع في جوجل)'
          : titleLen < 35
            ? 'وسم <title> قصير جداً ولا يوضح قيمة المقال كاملة'
            : 'وسم <title> لا يتضمن الموضوع الأساسي المستهدف',
      reason_en: `Measured length is ${titleLen} characters (recommended: 45–60 chars matching core topic) — mismatches or excessive length often cause Google to rewrite title links automatically.`,
      reason_ar: `طول العنوان الحالي ${titleLen} حرفاً (المثالي 45–60 حرفاً شاملاً الموضوع)؛ الطول الزائد أو نقص الوضوح يدفع جوجل لإعادة صياغة العنوان تلقائياً.`,
      metric: `${titleLen} chars`,
      guidelineRef: 'Google Title Link Best Practices',
    });
  } else {
    weaknesses.push({
      id: 'onpage-title',
      type: 'weakness',
      category: 'onpage',
      pillarLabel_en: 'On-Page & SERP Appearance',
      pillarLabel_ar: 'العناوين والهيكلة',
      headline_en: 'Missing <title> tag',
      headline_ar: 'غياب وسم <title> بالكامل',
      reason_en:
        'The <title> element is one of Google’s strongest topical and SERP presentation signals; omitting it prevents proper search snippet rendering.',
      reason_ar:
        'وسم <title> هو واجهة المقال الأساسية في نتائج البحث؛ غيابه يمنع جوجل من عرض عنوان دقيق للصفحة.',
      metric: '0 chars',
      guidelineRef: 'Google Title Link Best Practices',
    });
  }

  // 3B. Meta Description (max 5 pts)
  const sameAsTitle =
    normalizeText(input.metaDescription) !== '' &&
    normalizeText(input.metaDescription) === normalizeText(input.titleTag);

  if (metaLen >= 115 && metaLen <= 165 && !sameAsTitle) {
    onpageScore += 5;
    strengths.push({
      id: 'onpage-meta',
      type: 'strength',
      category: 'onpage',
      pillarLabel_en: 'On-Page & SERP Appearance',
      pillarLabel_ar: 'العناوين والهيكلة',
      headline_en: 'Unique, snippet-ready Meta Description length',
      headline_ar: 'وصف تعريفي (Meta Description) فريد وبطول قياسي',
      reason_en: `At ${metaLen} characters and distinct from the title tag, it summarizes page value cleanly for Google Search snippets.`,
      reason_ar: `الوصف التعريفي بطول ${metaLen} حرفاً ومستقل عن العنوان، مما يعطي محرك البحث والقارئ ملخصاً واضحاً دون تكرار.`,
      metric: `${metaLen} chars`,
      guidelineRef: 'Google Search Snippets Guide',
    });
  } else {
    if (metaLen > 0) onpageScore += 2;
    weaknesses.push({
      id: 'onpage-meta',
      type: 'weakness',
      category: 'onpage',
      pillarLabel_en: 'On-Page & SERP Appearance',
      pillarLabel_ar: 'العناوين والهيكلة',
      headline_en: sameAsTitle
        ? 'Meta description duplicates the Title tag'
        : metaLen === 0
          ? 'Missing Meta Description'
          : metaLen > 165
            ? 'Meta Description exceeds ~160-character snippet window'
            : 'Meta Description is too short to summarize clinical value',
      headline_ar: sameAsTitle
        ? 'الـ Meta Description يكرر نفس نص الـ Title'
        : metaLen === 0
          ? 'غياب الـ Meta Description'
          : metaLen > 165
            ? 'الـ Meta Description أطول من حد العرض (أكثر من 165 حرفاً)'
            : 'الـ Meta Description قصير جداً ولا يلخص محتوى المقال',
      reason_en: `Measured at ${metaLen} characters (optimal unique range: 135–160 characters). Google requires specific, non-repetitive summaries to generate high-CTR snippets.`,
      reason_ar: `طول الوصف الحالي ${metaLen} حرفاً (الموصى به 135–160 حرفاً فريداً)؛ الوصف الناقص أو المكرر يجعل جوجل يقتطع مقتطفات عشوائية من الصفحة.`,
      metric: `${metaLen} chars`,
      guidelineRef: 'Google Search Snippets Guide',
    });
  }

  // 3C. H1 alignment & H2/H3 outline (max 6 pts)
  const h1Words = new Set(splitWords(normalizeText(h1Trimmed)));
  const titleWords = splitWords(normalizeText(input.titleTag));
  const titleOverlap =
    titleWords.length > 0 ? titleWords.filter((w) => h1Words.has(w)).length / titleWords.length : 0;

  if (h1Trimmed.length >= 10 && subheadingLines.length >= 3 && titleOverlap >= 0.4) {
    onpageScore += 6;
    strengths.push({
      id: 'onpage-headings',
      type: 'strength',
      category: 'onpage',
      pillarLabel_en: 'On-Page & SERP Appearance',
      pillarLabel_ar: 'العناوين والهيكلة',
      headline_en: 'Coherent H1-to-Title alignment and scannable H2/H3 hierarchy',
      headline_ar: 'تطابق منطقي بين H1 و Title مع هيكلة فرعية واضحة (H2/H3)',
      reason_en: `The H1 matches the core topic of the <title> and is supported by ${subheadingLines.length} structured subheadings for easy reading and section indexing.`,
      reason_ar: `عنوان H1 منسجم مع وسم <title> ومدعوم بـ ${subheadingLines.length} عناوين فرعية تنظّم القراءة وتساعد جوجل على فهم أقسام المقال.`,
      metric: `H1 + ${subheadingLines.length} subheadings`,
      guidelineRef: 'Google SEO Starter Guide: Headings',
    });
  } else {
    if (h1Trimmed.length >= 8) onpageScore += 2;
    if (subheadingLines.length >= 2) onpageScore += 1;
    weaknesses.push({
      id: 'onpage-headings',
      type: 'weakness',
      category: 'onpage',
      pillarLabel_en: 'On-Page & SERP Appearance',
      pillarLabel_ar: 'العناوين والهيكلة',
      headline_en:
        !h1Trimmed
          ? 'Missing H1 heading'
          : subheadingLines.length < 3
            ? 'Insufficient H2/H3 subheading hierarchy'
            : 'Weak topical alignment between H1 and <title>',
      headline_ar:
        !h1Trimmed
          ? 'غياب عنوان H1 الرئيسي'
          : subheadingLines.length < 3
            ? 'عدد العناوين الفرعية (H2/H3) غير كافٍ لهيكلة المقال'
            : 'تباعد واضح بين صياغة H1 ووسم <title>',
      reason_en:
        'Google relies on a clear single H1 consistent with the <title> plus structured H2/H3 subheadings to segment topics and avoid automated title rewrites.',
      reason_ar:
        'يعتمد جوجل على وجود H1 واحد متوافق مع الـ Title وتقسيم المحتوى بعناوين H2/H3 متعددة لترتيب الأفكار ومنع إعادة كتابة العنوان.',
      metric: `${subheadingLines.length} subheadings`,
      guidelineRef: 'Google Heading & Title Consistency',
    });
  }

  // 3D. Clean URL slug (max 3 pts)
  const slug = input.urlSlug.trim();
  const slugClean =
    slug.length >= 3 &&
    !/\?|=|&|\s/.test(slug) &&
    /^[a-z0-9\-/]+$/i.test(slug) &&
    !/[A-Z]/.test(slug) &&
    !/_/.test(slug);

  if (slugClean) {
    onpageScore += 3;
  } else {
    weaknesses.push({
      id: 'onpage-url',
      type: 'weakness',
      category: 'onpage',
      pillarLabel_en: 'On-Page & SERP Appearance',
      pillarLabel_ar: 'العناوين والهيكلة',
      headline_en: slug ? 'Non-standard URL slug structure' : 'Missing URL slug',
      headline_ar: slug ? 'صياغة رابط URL غير متوافقة مع بنية الروابط النظيفة' : 'غياب رابط الـ URL Slug',
      reason_en:
        'Google’s URL Structure guidelines recommend short, lowercase, hyphen-separated ASCII slugs without spaces, underscores, uppercase letters, or query parameters (?id=).',
      reason_ar:
        'توصي إرشادات Google URL Structure بأن يكون الرابط بحروف صغيرة مفصولة بشرطة (-) فقط بدون مسافات أو شرطة سفلية (_) أو معاملات استعلام.',
      metric: slug || 'Empty URL',
      guidelineRef: 'Google URL Structure Best Practices',
    });
  }

  // ===========================================================================
  // PILLAR 4: INTERNAL LINKING, ANCHOR TEXT & MEDIA SEO (18 pts max)
  // ===========================================================================
  let linksMediaScore = 0;

  // 4A. Internal links & anchor text quality (max 9 pts)
  const genericAnchorsFound = internalLinks.filter((l) => GENERIC_ANCHOR_REGEX.test(l.anchor));
  const descriptiveLinks = internalLinks.filter(
    (l) => l.anchor.trim().length >= 4 && !GENERIC_ANCHOR_REGEX.test(l.anchor) && l.url.length >= 2
  );

  if (descriptiveLinks.length >= 2 && genericAnchorsFound.length === 0) {
    linksMediaScore += 9;
    strengths.push({
      id: 'links-anchors',
      type: 'strength',
      category: 'linksMedia',
      pillarLabel_en: 'Links & Media SEO',
      pillarLabel_ar: 'الروابط الداخلية والوسائط',
      headline_en: 'Descriptive internal anchor text connecting topic clusters',
      headline_ar: 'ربط داخلي سليم بنصوص رابط وصفية واضحة',
      reason_en: `${descriptiveLinks.length} descriptive internal link(s) connect readers and search crawlers to related Medestra pages without generic filler anchors.`,
      reason_ar: `تم رصد ${descriptiveLinks.length} روابط داخلية بنصوص وصفية طبيعية تشرح الصفحة المستهدفة بدون أي نصوص مبهمة.`,
      metric: `${descriptiveLinks.length} links`,
      guidelineRef: 'Google Links & Anchor Text Best Practices',
    });
  } else {
    if (descriptiveLinks.length === 1 && genericAnchorsFound.length === 0) {
      linksMediaScore += 5;
    } else if (descriptiveLinks.length >= 1) {
      linksMediaScore += 3;
    }
    weaknesses.push({
      id: 'links-anchors',
      type: 'weakness',
      category: 'linksMedia',
      pillarLabel_en: 'Links & Media SEO',
      pillarLabel_ar: 'الروابط الداخلية والوسائط',
      headline_en:
        genericAnchorsFound.length > 0
          ? 'Generic non-descriptive anchor text detected ("click here" / "اضغط هنا")'
          : 'Insufficient contextual internal links (fewer than 2 valid links)',
      headline_ar:
        genericAnchorsFound.length > 0
          ? 'استخدام نصوص روابط مبهمة مثل "اضغط هنا" أو "المزيد"'
          : 'ضعف أو غياب الروابط الداخلية السياقية (أقل من رابطين موصوفين)',
      reason_en:
        genericAnchorsFound.length > 0
          ? `Found ${genericAnchorsFound.length} generic anchor(s). Google explicitly advises against vague anchors because they convey zero topical context about the destination URL.`
          : 'Isolated articles without contextual internal links (2–5 recommended) weaken site architecture and crawl discovery.',
      reason_ar:
        genericAnchorsFound.length > 0
          ? `تم اكتشاف ${genericAnchorsFound.length} نص رابط مبهم؛ تؤكد وثائق جوجل أن النصوص العامة تحرم محرك البحث من فهم سياق الصفحة المربوط بها.`
          : 'وجود روابط داخلية سياقية كافية (2 إلى 5 روابط بنص وصفي ومسار صحيح) ضروري لتوزيع القوة الدلالية ومنع الصفحات المعزولة.',
      metric: `${internalLinks.length} link(s)`,
      guidelineRef: 'Google Links Best Practices',
    });
  }

  // 4B. Image filename + Alt text (max 9 pts)
  const imgFile = input.imageFilename.trim();
  const imgAlt = input.imageAlt.trim();
  const hasModernFormat = /\.(webp|avif)$/i.test(imgFile);
  const hasGenericCameraName = /^(img_|dsc|photo_|image_?\d|screenshot|untitled)/i.test(imgFile);
  const altKwCount = kwTrimmed ? countKeywordOccurrences(imgAlt, kwTrimmed) : 0;
  const altWordCount = splitWords(imgAlt).length;
  const altStuffed = altWordCount > 0 && (altKwCount >= 3 || altWordCount > 24);

  if (imgFile && hasModernFormat && !hasGenericCameraName && imgAlt.length >= 12 && !altStuffed) {
    linksMediaScore += 9;
    strengths.push({
      id: 'media-seo',
      type: 'strength',
      category: 'linksMedia',
      pillarLabel_en: 'Links & Media SEO',
      pillarLabel_ar: 'الروابط الداخلية والوسائط',
      headline_en: 'Descriptive WebP/AVIF media filename and accessible Alt text',
      headline_ar: 'اسم صورة وصفي بصيغة حديثة ونص Alt دقيق بدون حشو',
      reason_en:
        'Using descriptive filenames alongside modern WebP/AVIF compression and concise natural Alt text satisfies both Google Images SEO and Core Web Vitals speed.',
      reason_ar:
        'استخدام اسم ملف وصفي بصيغة WebP/AVIF مع نص Alt طبيعي غير محشو يحقق معايير Google Images وتجربة المستخدم السريعة.',
      metric: imgFile,
      guidelineRef: 'Google Images SEO Best Practices',
    });
  } else {
    if (imgAlt.length >= 10 && !altStuffed) linksMediaScore += 4;
    if (imgFile && !hasGenericCameraName) linksMediaScore += 2;
    weaknesses.push({
      id: 'media-seo',
      type: 'weakness',
      category: 'linksMedia',
      pillarLabel_en: 'Links & Media SEO',
      pillarLabel_ar: 'الروابط الداخلية والوسائط',
      headline_en: altStuffed
        ? 'Over-stuffed or overly long image Alt text'
        : !imgAlt
          ? 'Missing descriptive Alt attribute'
          : 'Suboptimal image filename or non-WebP/AVIF format',
      headline_ar: altStuffed
        ? 'نص الـ Alt طويل جداً أو محشو بالكلمات المفتاحية'
        : !imgAlt
          ? 'غياب نص الـ Alt الوصفي للصورة'
          : 'اسم ملف الصورة غير وصفي أو بصيغة ثقيلة غير WebP/AVIF',
      reason_en:
        'Google Images relies on concise, natural Alt text (describing what is visually shown, not stuffed keywords) and lightweight WebP/AVIF assets with descriptive filenames.',
      reason_ar:
        'تعتمد إرشادات Google Images على وصف Alt موجز يصف ما يظهر في الصورة فعلياً دون تكرار كلمات، مع ملفات WebP/AVIF مضغوطة بأسماء معبّرة.',
      metric: imgFile || 'No image metadata',
      guidelineRef: 'Google Images SEO Best Practices',
    });
  }

  // ===========================================================================
  // PILLAR 5: TECHNICAL SCHEMA & MOBILE READABILITY (17 pts max)
  // ===========================================================================
  let techScore = 0;

  // 5A. Schema readiness (max 9 pts)
  const schemaCount =
    (input.hasArticleSchema ? 4 : 0) +
    (input.hasAuthorSchema ? 3 : 0) +
    (input.hasBreadcrumbSchema ? 2 : 0);
  techScore += schemaCount;

  if (schemaCount === 9) {
    strengths.push({
      id: 'tech-schema',
      type: 'strength',
      category: 'technical',
      pillarLabel_en: 'Technical Schema & Mobile UX',
      pillarLabel_ar: 'البيانات المهيكلة وتجربة الجوال',
      headline_en: 'Complete Article, Author Person, and Breadcrumb structured data',
      headline_ar: 'تغطية كاملة لبيانات Article و Author و Breadcrumb المهيكلة',
      reason_en:
        'Combining Article/MedicalWebPage, Author Person, and BreadcrumbList JSON-LD gives search engines and AI answer engines explicit machine-readable entity relationships.',
      reason_ar:
        'اكتمال JSON-LD للمقال والمؤلف ومسار التنقل يمنح محركات البحث والذكاء الاصطناعي فهماً دقيقاً لكيان المقال ومؤلفه.',
      metric: '3/3 Schema signals',
      guidelineRef: 'Google Article Structured Data',
    });
  } else {
    weaknesses.push({
      id: 'tech-schema',
      type: 'weakness',
      category: 'technical',
      pillarLabel_en: 'Technical Schema & Mobile UX',
      pillarLabel_ar: 'البيانات المهيكلة وتجربة الجوال',
      headline_en: 'Incomplete Structured Data (JSON-LD) coverage',
      headline_ar: 'نقص في عناصر البيانات المهيكلة (JSON-LD Schema)',
      reason_en:
        'Missing Article, verified Author Person, or BreadcrumbList JSON-LD weakens rich eligibility and reduces clarity for entity-based AI discovery.',
      reason_ar:
        'عدم اكتمال بيانات Article أو Person (الكاتب) أو BreadcrumbList يقلل من وضوح الكيانات أمام محركات البحث وأنظمة الذكاء الاصطناعي.',
      metric: `${Math.round((schemaCount / 9) * 3)}/3 signals`,
      guidelineRef: 'Google Article Structured Data',
    });
  }

  // 5B. Canonical & Mobile Paragraph Scannability (max 8 pts)
  const longWallsOfText = paragraphs.filter((p) => splitWords(p).length > 130);
  if (input.hasSelfCanonical) {
    techScore += 4;
  } else {
    weaknesses.push({
      id: 'tech-canonical',
      type: 'weakness',
      category: 'technical',
      pillarLabel_en: 'Technical Schema & Mobile UX',
      pillarLabel_ar: 'البيانات المهيكلة وتجربة الجوال',
      headline_en: 'Unverified self-referencing Canonical tag',
      headline_ar: 'عدم تأكيد وجود وسم Canonical ذاتي سليم',
      reason_en:
        'Without a self-referencing canonical URL on an HTTP 200 page, parameter or slash variations risk Google Search Console duplicate-page issues.',
      reason_ar:
        'غياب وسم Canonical الموحد يفتح الباب لمشاكل تكرار الروابط (Duplicate URLs) في Google Search Console.',
      metric: 'Canonical Unchecked',
      guidelineRef: 'Google Canonicalization Guidelines',
    });
  }

  if (paragraphCount >= 3 && longWallsOfText.length === 0) {
    techScore += 4;
    strengths.push({
      id: 'tech-mobile',
      type: 'strength',
      category: 'technical',
      pillarLabel_en: 'Technical Schema & Mobile UX',
      pillarLabel_ar: 'البيانات المهيكلة وتجربة الجوال',
      headline_en: 'Mobile-friendly paragraph pacing with zero text walls',
      headline_ar: 'توزيع فقرات مريح لقراءة الجوال دون كتل نصية خانقة',
      reason_en:
        'Paragraph lengths stay concise under ~130 words each, keeping mobile scrolling comfortable under Google’s Mobile-First Indexing standard.',
      reason_ar:
        'طول الفقرات متوازن وأقل من 130 كلمة للفقرة، مما يحسن قابلية القراءة على الهواتف المتوافقة مع Mobile-First Indexing.',
      metric: `${paragraphCount} paragraphs`,
      guidelineRef: 'Google Mobile-First Indexing Best Practices',
    });
  } else if (wordCount > 0) {
    if (longWallsOfText.length > 0 || paragraphCount < 3) {
      techScore += paragraphCount >= 2 ? 1 : 0;
      weaknesses.push({
        id: 'tech-mobile',
        type: 'weakness',
        category: 'technical',
        pillarLabel_en: 'Technical Schema & Mobile UX',
        pillarLabel_ar: 'البيانات المهيكلة وتجربة الجوال',
        headline_en:
          longWallsOfText.length > 0
            ? 'Dense text walls hurt Mobile-First readability'
            : 'Insufficient paragraph separation',
        headline_ar:
          longWallsOfText.length > 0
            ? 'وجود فقرات طويلة جداً تضعف القراءة على الموبايل'
            : 'تقسيم الفقرات غير كافٍ للقراءة السريعة على الجوال',
        reason_en:
          longWallsOfText.length > 0
            ? `${longWallsOfText.length} paragraph(s) exceed 130 words, creating dense blocks on mobile screens that raise bounce rates.`
            : 'Fewer than 3 distinct paragraphs detected; mobile-first readers expect clear breaks between ideas.',
        reason_ar:
          longWallsOfText.length > 0
            ? `تم رصد ${longWallsOfText.length} فقرة تتجاوز 130 كلمة؛ الفقرات الطويلة جداً تظهر ككتلة ثقيلة على شاشات الهاتف.`
            : 'عدد الفقرات المنفصلة قليل جداً؛ تجربة الموبايل تتطلب فواصل واضحة بين كل فكرة وأخرى.',
        metric: `${paragraphCount} paragraphs`,
        guidelineRef: 'Google Mobile-First Indexing',
      });
    }
  }

  const overallScore = Math.max(
    0,
    Math.min(100, eeatScore + intentScore + onpageScore + linksMediaScore + techScore)
  );

  let verdict_en = 'Needs Significant Work';
  let verdict_ar = 'غير جاهز — يحتاج مراجعة جوهرية';
  let verdictDetail_en =
    'Major Google Search Central and YMYL gaps were detected. Review the flagged policy weaknesses below.';
  let verdictDetail_ar =
    'تم رصد فجوات أساسية في معايير جوجل وسياسات المحتوى الطبي (YMYL). راجع أسباب الضعف الموضحة بالأسفل.';

  if (overallScore >= 85) {
    verdict_en = 'Strong Google YMYL Alignment';
    verdict_ar = 'متوافق بقوة مع معايير Google YMYL';
    verdictDetail_en =
      'High compliance across E-E-A-T, Search Intent, On-Page Structure, Media, and Technical Schema signals.';
    verdictDetail_ar =
      'المقال يحقق توافقاً قوياً في معايير الخبرة والثقة والهيكلة وروابط الأمان وتجربة الموبايل.';
  } else if (overallScore >= 65) {
    verdict_en = 'Competitive — Moderate Gaps Remain';
    verdict_ar = 'مستوى جيد مع وجود نقاط ضعف محددة';
    verdictDetail_en =
      'Core foundations are in place, though specific E-E-A-T, linking, or technical signals are holding back full ranking potential.';
    verdictDetail_ar =
      'الأساس مقبول، ولكن توجد ملاحظات محددة في التوثيق أو الروابط أو الهيكلة تؤثر على القوة التنافسية في النتائج.';
  }

  return {
    detectedLang,
    overallScore,
    verdict_en,
    verdict_ar,
    verdictDetail_en,
    verdictDetail_ar,
    wordCount,
    paragraphCount,
    keywordCount: kwCountInBody,
    keywordDensityPct,
    pillars: [
      {
        key: 'eeat',
        label_en: 'E-E-A-T & YMYL',
        label_ar: 'معايير E-E-A-T الطبية',
        score: eeatScore,
        maxScore: 25,
      },
      {
        key: 'intent',
        label_en: 'Intent & Spam Policy',
        label_ar: 'نية البحث والسبام',
        score: intentScore,
        maxScore: 20,
      },
      {
        key: 'onpage',
        label_en: 'Titles, Meta & Headings',
        label_ar: 'العناوين والوصف',
        score: onpageScore,
        maxScore: 20,
      },
      {
        key: 'linksMedia',
        label_en: 'Internal Links & Media',
        label_ar: 'الروابط والوسائط',
        score: linksMediaScore,
        maxScore: 18,
      },
      {
        key: 'technical',
        label_en: 'Schema & Mobile UX',
        label_ar: 'السكيما والجوال',
        score: techScore,
        maxScore: 17,
      },
    ],
    strengths,
    weaknesses,
  };
}

export type EvaluatableFieldKey =
  | 'titleTag'
  | 'primaryKeyword'
  | 'metaDescription'
  | 'urlSlug'
  | 'h1'
  | 'subheadings'
  | 'body'
  | 'author'
  | 'citations'
  | 'internalLinks'
  | 'imageFilename'
  | 'imageAlt'
  | 'schema';

export interface FieldAuditResult {
  field: EvaluatableFieldKey;
  status: 'strong' | 'moderate' | 'weak';
  headline_en: string;
  headline_ar: string;
  reason_en: string;
  reason_ar: string;
  metric: string;
}

export function evaluateSingleField(
  field: EvaluatableFieldKey,
  input: ArticleEvaluatorInput
): FieldAuditResult {
  const fullReport = evaluateArticleAgainstGooglePolicies(input);
  const allFindings = [...fullReport.strengths, ...fullReport.weaknesses];
  const findById = (id: string) => allFindings.find((f) => f.id === id);

  if (field === 'titleTag') {
    const f = findById('onpage-title');
    return {
      field,
      status: f?.type === 'strength' ? 'strong' : input.titleTag.trim() ? 'moderate' : 'weak',
      headline_en: f?.headline_en || 'Title Tag Audit',
      headline_ar: f?.headline_ar || 'فحص وسم العنوان',
      reason_en: f?.reason_en || '',
      reason_ar: f?.reason_ar || '',
      metric: `${input.titleTag.trim().length} chars`,
    };
  }

  if (field === 'primaryKeyword') {
    const kw = input.primaryKeyword.trim();
    if (!kw) {
      return {
        field,
        status: 'weak',
        headline_en: 'No primary search topic specified',
        headline_ar: 'لم يتم تحديد الكلمة المفتاحية أو الموضوع الأساسي',
        reason_en:
          'Google SEO Starter Guide requires a clear topical anchor so search intent, headings, and body context remain unified.',
        reason_ar:
          'عدم تحديد موضوع أساسي يجعل تقييم نية البحث وتوزيع الدلالة اللغوية داخل العنوان والمتن غير مكتمل.',
        metric: 'Empty',
      };
    }
    const wordLen = splitWords(kw).length;
    const isStuffedPhrase = wordLen > 7;
    if (isStuffedPhrase) {
      return {
        field,
        status: 'weak',
        headline_en: 'Focus keyword looks overly long or multi-stuffed',
        headline_ar: 'العبارة المستهدفة طويلة جداً وقد تميل لحشو الكلمات',
        reason_en: `Contains ${wordLen} words. Over-stuffed target strings distort natural healthcare phrasing and hurt intent precision.`,
        reason_ar: `العبارة تحتوي على ${wordLen} كلمات؛ استهداف جمل طويلة متكدسة يضعف الصياغة الطبيعية ونية البحث.`,
        metric: `${wordLen} words`,
      };
    }
    return {
      field,
      status: 'strong',
      headline_en: 'Clear primary search topic defined',
      headline_ar: 'موضوع أساسي محدد وواضح لنية البحث',
      reason_en:
        'Single coherent topic length supports natural semantic usage across the Title, H1, and first 100 words without forced repetition.',
      reason_ar:
        'طول الكلمة المستهدفة متوازن ويساعد على قياس الترابط الموضوعي الطبيعي في العنوان وأول 100 كلمة دون تكرار مصطنع.',
      metric: `${wordLen} words`,
    };
  }

  if (field === 'metaDescription') {
    const f = findById('onpage-meta');
    return {
      field,
      status: f?.type === 'strength' ? 'strong' : input.metaDescription.trim() ? 'moderate' : 'weak',
      headline_en: f?.headline_en || 'Meta Description Audit',
      headline_ar: f?.headline_ar || 'فحص الوصف التعريفي',
      reason_en: f?.reason_en || '',
      reason_ar: f?.reason_ar || '',
      metric: `${input.metaDescription.trim().length} chars`,
    };
  }

  if (field === 'urlSlug') {
    const f = findById('onpage-url');
    if (f) {
      return {
        field,
        status: 'weak',
        headline_en: f.headline_en,
        headline_ar: f.headline_ar,
        reason_en: f.reason_en,
        reason_ar: f.reason_ar,
        metric: f.metric || 'Invalid URL',
      };
    }
    return {
      field,
      status: 'strong',
      headline_en: 'Clean, hyphenated URL structure',
      headline_ar: 'بنية رابط نظيفة ومقروءة وفق معايير جوجل',
      reason_en:
        'Uses lowercase ASCII characters and hyphens cleanly with zero query parameters, underscores, or uppercase inconsistencies.',
      reason_ar:
        'الرابط يعتمد على حروف صغيرة مفصولة بشرطة (-) فقط بدون علامات استفهام أو رموز معقدة.',
      metric: input.urlSlug.trim(),
    };
  }

  if (field === 'h1') {
    const h1Text = input.h1.trim();
    if (!h1Text) {
      return {
        field,
        status: 'weak',
        headline_en: 'Missing visible H1 heading',
        headline_ar: 'غياب عنوان المقال الرئيسي (H1)',
        reason_en:
          'Google relies on a single descriptive H1 at the top of the page to confirm the main headline matches search intent.',
        reason_ar:
          'يعتمد جوجل على وسم H1 واحد واضح في بداية المقال لتأكيد تطابق العنوان مع نية البحث.',
        metric: '0 chars',
      };
    }
    const hype = HYPE_MEDICAL_CLAIM_REGEX.test(h1Text);
    if (hype) {
      return {
        field,
        status: 'weak',
        headline_en: 'Sensational or guaranteed medical claim in H1',
        headline_ar: 'عنوان H1 يحتوي على وعود علاجية مبالغ فيها (YMYL Risk)',
        reason_en:
          'Absolute medical promises in the primary headline conflict with YMYL healthcare trust and editorial accuracy guidelines.',
        reason_ar:
          'وجود وعود شفاء قطعية في العنوان الرئيسي يتعارض مع معايير الثقة الطبية (YMYL) في جوجل.',
        metric: `${h1Text.length} chars`,
      };
    }
    const h1Words = new Set(splitWords(normalizeText(h1Text)));
    const titleWords = splitWords(normalizeText(input.titleTag));
    const overlap =
      titleWords.length > 0 ? titleWords.filter((w) => h1Words.has(w)).length / titleWords.length : 1;
    return {
      field,
      status: overlap >= 0.4 ? 'strong' : 'moderate',
      headline_en:
        overlap >= 0.4
          ? 'H1 aligns coherently with Title and topic'
          : 'H1 diverges significantly from <title> tag wording',
      headline_ar:
        overlap >= 0.4
          ? 'عنوان H1 متناسق مع وسم <title> والموضوع'
          : 'صياغة H1 متباعدة عن نص <title>',
      reason_en:
        overlap >= 0.4
          ? 'The visible H1 stays clear and consistent with the title link without sensationalized YMYL claims.'
          : 'Significant divergence between H1 and <title> increases the likelihood of Google rewriting the SERP title automatically.',
      reason_ar:
        overlap >= 0.4
          ? 'عنوان H1 واضح ومتناغم مع وسم الصفحة وخالٍ من الصياغات المبالغ فيها.'
          : 'التباعد الكبير بين H1 و <title> قد يدفع جوجل لإعادة صياغة العنوان في نتائج البحث تلقائياً.',
      metric: `${h1Text.length} chars`,
    };
  }

  if (field === 'subheadings') {
    const lines = (input.subheadings || '')
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length >= 3) {
      return {
        field,
        status: 'strong',
        headline_en: 'Clear multi-section subheading outline',
        headline_ar: 'هيكلة فرعية منظمة تدعم الفهم والقراءة السريعة',
        reason_en: `${lines.length} subheadings organize the article into scannable clinical sections for readers and Google’s passage indexing.`,
        reason_ar: `وجود ${lines.length} عناوين فرعية يقسّم المقال لأقسام واضحة تسهل القراءة وفهم جوجل لبنية الفقرات.`,
        metric: `${lines.length} headings`,
      };
    }
    return {
      field,
      status: lines.length >= 1 ? 'moderate' : 'weak',
      headline_en:
        lines.length === 0
          ? 'No subheadings (H2/H3) entered'
          : 'Fewer than 3 subheadings may weaken scannability',
      headline_ar:
        lines.length === 0
          ? 'لا توجد عناوين فرعية (H2/H3) لهيكلة المقال'
          : 'عدد العناوين الفرعية قليل (أقل من 3 عناوين)',
      reason_en:
        'Google’s People-First & Mobile-First guidance favors breaking healthcare topics into structured sub-questions with H2/H3 headings.',
      reason_ar:
        'توصي إرشادات Google بتقسيم الموضوعات الطبية إلى محاور وأسئلة فرعية عبر H2/H3 لتجنب الكتل النصية الثقيلة.',
      metric: `${lines.length} heading(s)`,
    };
  }

  if (field === 'body') {
    const fDepth = findById('eeat-depth');
    const fStuff = findById('intent-stuffing');
    const fHype = findById('eeat-hype');
    const fMobile = findById('tech-mobile');
    const primaryWeakness = fHype || (fStuff?.type === 'weakness' ? fStuff : null) || (fDepth?.type === 'weakness' ? fDepth : null) || (fMobile?.type === 'weakness' ? fMobile : null);

    if (primaryWeakness) {
      return {
        field,
        status: fullReport.wordCount >= 350 && !fHype && fStuff?.type !== 'weakness' ? 'moderate' : 'weak',
        headline_en: primaryWeakness.headline_en,
        headline_ar: primaryWeakness.headline_ar,
        reason_en: primaryWeakness.reason_en,
        reason_ar: primaryWeakness.reason_ar,
        metric: `${fullReport.wordCount}w · ${fullReport.keywordDensityPct}% kw`,
      };
    }
    return {
      field,
      status: 'strong',
      headline_en: 'Strong YMYL body depth, natural density & mobile pacing',
      headline_ar: 'قوة في العمق الطبي وتوزيع طبيعي للكلمات وملاءمة للموبايل',
      reason_en: `${fullReport.wordCount} words across ${fullReport.paragraphCount} well-paced paragraphs with ${fullReport.keywordDensityPct}% keyword density and zero spam/hype triggers.`,
      reason_ar: `يضم المتن ${fullReport.wordCount} كلمة في ${fullReport.paragraphCount} فقرات متوازنة بكثافة ${fullReport.keywordDensityPct}% بدون حشو أو وعود طبية مبالغ فيها.`,
      metric: `${fullReport.wordCount}w · ${fullReport.keywordDensityPct}%`,
    };
  }

  if (field === 'author') {
    const f = findById('eeat-author');
    return {
      field,
      status: f?.type === 'strength' ? 'strong' : input.authorName.trim() ? 'moderate' : 'weak',
      headline_en: f?.headline_en || 'Author Audit',
      headline_ar: f?.headline_ar || 'فحص الكاتب',
      reason_en: f?.reason_en || '',
      reason_ar: f?.reason_ar || '',
      metric: f?.metric || 'Checked',
    };
  }

  if (field === 'citations') {
    const f = findById('eeat-citations');
    return {
      field,
      status: f?.type === 'strength' ? 'strong' : input.citations.trim() ? 'moderate' : 'weak',
      headline_en: f?.headline_en || 'Citations & Date Audit',
      headline_ar: f?.headline_ar || 'فحص المصادر والتاريخ',
      reason_en: f?.reason_en || '',
      reason_ar: f?.reason_ar || '',
      metric: f?.metric || 'Checked',
    };
  }

  if (field === 'internalLinks') {
    const f = findById('links-anchors');
    return {
      field,
      status: f?.type === 'strength' ? 'strong' : input.internalLinksRaw.trim() ? 'moderate' : 'weak',
      headline_en: f?.headline_en || 'Internal Links Audit',
      headline_ar: f?.headline_ar || 'فحص الروابط الداخلية',
      reason_en: f?.reason_en || '',
      reason_ar: f?.reason_ar || '',
      metric: f?.metric || 'Checked',
    };
  }

  if (field === 'imageFilename') {
    const imgFile = input.imageFilename.trim();
    const hasModern = /\.(webp|avif)$/i.test(imgFile);
    const genericName = /^(img_|dsc|photo_|image_?\d|screenshot|untitled)/i.test(imgFile);
    if (imgFile && hasModern && !genericName) {
      return {
        field,
        status: 'strong',
        headline_en: 'Descriptive WebP/AVIF filename protects speed & image indexing',
        headline_ar: 'اسم ملف وصفي بصيغة WebP/AVIF يحمي السرعة وأرشفة الصور',
        reason_en:
          'Modern compressed formats (WebP/AVIF) reduce LCP load times while descriptive filenames give Google Images clear topical signals.',
        reason_ar:
          'استخدام WebP/AVIF يسرّع التحميل (Core Web Vitals) والاسم الوصفي يساعد جوجل على فهم موضوع الصورة.',
        metric: imgFile,
      };
    }
    return {
      field,
      status: imgFile && !genericName ? 'moderate' : 'weak',
      headline_en: !imgFile
        ? 'Missing image filename'
        : genericName
          ? 'Generic camera/screenshot filename (e.g., IMG_ or Screenshot)'
          : 'Non-WebP/AVIF format may increase payload weight',
      headline_ar: !imgFile
        ? 'لم يتم إدخال اسم ملف الصورة'
        : genericName
          ? 'اسم الصورة عام/افتراضي (مثل IMG_ أو Screenshot)'
          : 'صيغة الصورة ليست WebP/AVIF الحديثة',
      reason_en:
        'Google Images SEO recommends meaningful hyphenated filenames alongside next-gen WebP/AVIF compression to safeguard Core Web Vitals.',
      reason_ar:
        'توصي معايير Google Images بتسمية الصور بأسماء وصفية مع استخدام صيغ WebP/AVIF الخفيفة للحفاظ على سرعة الصفحة.',
      metric: imgFile || 'Empty',
    };
  }

  if (field === 'imageAlt') {
    const imgAlt = input.imageAlt.trim();
    const kw = input.primaryKeyword.trim();
    const altKwCount = kw ? countKeywordOccurrences(imgAlt, kw) : 0;
    const altWords = splitWords(imgAlt).length;
    if (!imgAlt) {
      return {
        field,
        status: 'weak',
        headline_en: 'Missing image Alt text',
        headline_ar: 'غياب وصف الصورة (Alt Text)',
        reason_en:
          'Empty Alt attributes prevent screen readers and Google Images from understanding what the medical visual illustrates.',
        reason_ar:
          'ترك Alt فارغاً يحرم قارئات الشاشة و Google Images من فهم محتوى الرسم أو الصورة الطبية.',
        metric: '0 chars',
      };
    }
    if (altKwCount >= 3 || altWords > 24) {
      return {
        field,
        status: 'weak',
        headline_en: 'Alt text appears overly long or keyword-stuffed',
        headline_ar: 'نص Alt طويل جداً أو يحتوي على تكرار للكلمات المفتاحية',
        reason_en: `${altWords} words detected in Alt text. Over-stuffed Alt text violates Google Spam & Image SEO best practices.`,
        reason_ar: `تم رصد ${altWords} كلمة في الـ Alt؛ حشو الكلمات داخل Alt يُعد ممارسة سبام في معايير Google Images.`,
        metric: `${altWords} words`,
      };
    }
    return {
      field,
      status: altWords >= 3 ? 'strong' : 'moderate',
      headline_en:
        altWords >= 3
          ? 'Concise, accessible visual Alt description'
          : 'Alt text may be too brief to describe the visual context',
      headline_ar:
        altWords >= 3
          ? 'وصف Alt موجز وواضح بدون حشو'
          : 'وصف Alt مقتضب جداً وقد لا يوضح محتوى الصورة',
      reason_en:
        altWords >= 3
          ? 'Describes the image naturally without repeating keywords unnecessarily.'
          : 'Adding slightly more visual context helps accessibility and Google Image understanding.',
      reason_ar:
        altWords >= 3
          ? 'النص يصف محتوى الصورة بسلاسة دون حشو كلمات مفتاحية.'
          : 'النص قصير للغاية وقد لا يكفي لشرح ما يظهر بالصورة للقارئ ومحرك البحث.',
      metric: `${altWords} words`,
    };
  }

  // schema
  const fSchema = findById('tech-schema');
  const fCanon = findById('tech-canonical');
  const schemaChecks = [
    input.hasArticleSchema,
    input.hasAuthorSchema,
    input.hasBreadcrumbSchema,
    input.hasSelfCanonical,
  ].filter(Boolean).length;

  if (schemaChecks === 4) {
    return {
      field: 'schema',
      status: 'strong',
      headline_en: fSchema?.headline_en || 'Complete Schema & Canonical Signals',
      headline_ar: fSchema?.headline_ar || 'اكتمال السكيما والكانونيكال',
      reason_en:
        'Article, Author Person, BreadcrumbList JSON-LD, and self-referencing Canonical are all active, maximizing machine readability and indexing clarity.',
      reason_ar:
        'توفّر عناصر السكيما الأربعة مع الكانونيكال يمنح جوجل ومحركات الذكاء الاصطناعي وضوحاً تقنياً كاملاً للصفحة.',
      metric: '4/4 active',
    };
  }
  const activeWeakness = !input.hasSelfCanonical ? fCanon : fSchema;
  return {
    field: 'schema',
    status: schemaChecks >= 2 ? 'moderate' : 'weak',
    headline_en: activeWeakness?.headline_en || 'Incomplete technical Schema / Canonical signals',
    headline_ar: activeWeakness?.headline_ar || 'نقص في إشارات السكيما أو الكانونيكال',
    reason_en: activeWeakness?.reason_en || '',
    reason_ar: activeWeakness?.reason_ar || '',
    metric: `${schemaChecks}/4 active`,
  };
}
