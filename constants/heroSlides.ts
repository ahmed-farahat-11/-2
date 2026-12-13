export interface HeroServiceSummary {
  id: string;
  slug: string;
  isGold?: boolean;
  title_en: string;
  title_ar: string;
  title_es?: string;
  title_it?: string;
  shortDesc_en: string;
  shortDesc_ar: string;
  shortDesc_es?: string;
  shortDesc_it?: string;
}

export const HERO_SERVICES: HeroServiceSummary[] = [
  {
    "id": "bobo-si",
    "slug": "bobo-super-intelligence",
    "isGold": true,
    "title_en": "BoBo Super Intelligence",
    "title_ar": "BoBo Super Intelligence",
    "title_es": "BoBo Super Intelligence",
    "title_it": "BoBo Super Intelligence",
    "shortDesc_en": "Your next SI team member. Built to find clients, build smart databases, automate follow-ups, and close deals.",
    "shortDesc_ar": "عضو فريقك الذكي القادم. يبحث عن العملاء المحتملين، ينظم قواعد البيانات، يتابع التواصل، ويساعدك في إغلاق الصفقات.",
    "shortDesc_es": "Tu próximo miembro de SI. Diseñado para descubrir clientes potenciales, organizar bases de datos y cerrar tratos.",
    "shortDesc_it": "Il tuo prossimo membro del team SI. Progettato per trovare potenziali clienti, organizzare database e chiudere vendite."
  },
  {
    "id": "medical-content",
    "slug": "medical-content",
    "title_en": "Medical Content Marketing",
    "title_ar": "تسويق المحتوى الطبي",
    "title_es": "Marketing de Contenidos",
    "shortDesc_en": "Educate and engage your audience with compelling medical content.",
    "shortDesc_ar": "تثقيف وتفاعل جمهورك بمحتوى طبي جذاب وموثوق.",
    "shortDesc_es": "Escritura de contenido médico confiable."
  },
  {
    "id": "customer-service",
    "slug": "customer-service",
    "title_en": "Customer Service Management",
    "title_ar": "إدارة خدمة العملاء الطبية",
    "title_es": "Gestión de Servicio al Cliente",
    "shortDesc_en": "Transform patient interactions into positive experiences.",
    "shortDesc_ar": "نحوّل كل تفاعل مع مرضاك إلى تجربة استثنائية وإيجابية.",
    "shortDesc_es": "Un equipo especializado para responder a las consultas."
  },
  {
    "id": "ecommerce",
    "slug": "ecommerce",
    "title_en": "Medical E-commerce Management",
    "title_ar": "إدارة التجارة الإلكترونية الطبية",
    "title_es": "Gestión de Comercio Electrónico",
    "shortDesc_en": "Sell medical products and services online with confidence.",
    "shortDesc_ar": "أطلق متجرك الطبي الإلكتروني وضاعف مبيعات منتجاتك بثقة وأمان.",
    "shortDesc_es": "Soluciones completas para vender productos médicos."
  },
  {
    "id": "social-media",
    "slug": "social-media",
    "title_en": "Social Media Marketing",
    "title_ar": "إدارة منصات التواصل الاجتماعي",
    "title_es": "Marketing en Redes Sociales",
    "shortDesc_en": "Build engaged communities and grow your medical brand online.",
    "shortDesc_ar": "نبني لك مجتمعاً متفاعلاً ونعزز حضورك الطبي بقوة على كافة المنصات.",
    "shortDesc_es": "Gestión integrada de cuentas de redes sociales."
  },
  {
    "id": "team-training",
    "slug": "team-training",
    "title_en": "Marketing Team Training",
    "title_ar": "تدريب فرق التسويق الطبي",
    "title_es": "Entrenamiento del Equipo de Marketing",
    "shortDesc_en": "Empower your team with cutting-edge marketing skills.",
    "shortDesc_ar": "زوّد فريقك الداخلي بأحدث مهارات وأسرار التسويق الطبي الاحترافي.",
    "shortDesc_es": "Programas de capacitación especializados."
  },
  {
    "id": "web-mobile",
    "slug": "web-mobile",
    "title_en": "Website & Mobile App Development",
    "title_ar": "برمجة المواقع والتطبيقات الطبية",
    "title_es": "Desarrollo de Web y App Móvil",
    "shortDesc_en": "Professional digital platforms that convert visitors to patients.",
    "shortDesc_ar": "منصات طبية رقمية احترافية تحوّل الزوار إلى مرضى دائمين.",
    "shortDesc_es": "Desarrollo de sitios web médicos profesionales."
  },
  {
    "id": "video-ai-production",
    "slug": "video-ai-production",
    "title_en": "Video Editing, Design & AI Production",
    "title_ar": "تحرير الفيديو والتصميم وإنتاج فيديوهات الـ AI",
    "title_es": "Edición de Video, Diseño y Producción IA",
    "title_it": "Video Editing, Design e Produzione IA",
    "shortDesc_en": "Cinema-grade video editing, medical graphic design, and next-gen AI video production built with industry-leading tools.",
    "shortDesc_ar": "مونتاج وتحرير فيديوهات احترافي، تصميم صور وهويات بصرية طبية، وإنتاج فيديوهات بالذكاء الاصطناعي بأقوى الأدوات العالمية.",
    "shortDesc_es": "Edición de video cinematográfica, diseño gráfico médico y producción de videos con IA usando herramientas líderes.",
    "shortDesc_it": "Video editing cinematografico, graphic design medico e produzione video IA con gli strumenti più avanzati."
  },
  {
    "id": "healthcare-market-intelligence",
    "slug": "healthcare-market-intelligence",
    "title_en": "Healthcare Market Intelligence",
    "title_ar": "Healthcare Market Intelligence — تحليل الأسواق والفرص في القطاع الطبي",
    "title_es": "Inteligencia de Mercado en Salud",
    "title_it": "Healthcare Market Intelligence",
    "shortDesc_en": "Data-driven healthcare market analysis, competitor & pricing intelligence, patient demand mapping, and expansion strategy across Egypt, Saudi Arabia, Italy, and Latin America.",
    "shortDesc_ar": "تحليل الأسواق والفرص في القطاع الطبي: حجم السوق، اتجاهات الطلب، تحليل المنافسين والأسعار، ودراسات التوسع ودخول الأسواق الجديدة ببيانات دقيقة.",
    "shortDesc_es": "Análisis estratégico de mercados médicos, inteligencia competitiva y de precios, demanda de pacientes y estudios de expansión en Egipto, Arabia Saudita, Italia y Latinoamérica.",
    "shortDesc_it": "Analisi dei mercati sanitari, intelligence su concorrenti e prezzi, mappatura della domanda dei pazienti e strategie di espansione in Egitto, Arabia Saudita, Italia e America Latina."
  }
];
