import { Share2, ShoppingCart, Headset, PenTool, Building2, Pill, Sparkles, Baby, Stethoscope, Store, TestTube, Smartphone, Users } from 'lucide-react';

const es = {
    academy: {
      badge: 'Academia Medestra',
      booksStore: 'Tienda de Libros',
      pathTitle: 'Tu Camino hacia',
      specialized: 'Especializada',
      medicalProfessionalism: 'el Profesionalismo Médico',
      booksDesc: 'Obtenga los mejores libros médicos especializados para desarrollar sus habilidades científicas y prácticas.',
      academyDesc: 'Aprende, practica y certifícate para desarrollar tus habilidades de marketing y ventas médicas.',
      pharmacyDesc: 'Un curso completo para dominar las ventas éticas en farmacias, desde entender las necesidades del paciente hasta construir confianza y lealtad.',
      metaAdsDesc: 'Aprenda los secretos de los anuncios de Facebook e Instagram para el sector médico para lograr los mayores retornos.',
      hrCourse: 'Fundamentos de la Gestión de RRHH',
      hrDesc: 'Su guía completa para ingresar al mundo de la gestión de recursos humanos a nivel profesional, aprenda los conceptos básicos y cómo aplicarlos.',
      verifyDesc: '¿Obtuviste un certificado de Medestra? Puede verificar su autenticidad y validarlo ahora a través de su ID de certificado.',
      currency: 'EGP',
    },
    nav: {
      home: 'Inicio',
      aboutUs: 'Nosotros',
      services: 'Servicios',
      markets: 'Presencia',
      contact: 'Contacto',
      book: 'Reservar Consulta',
      metaAdsMaster: 'Masterclass Meta Ads',
      metaAdsManager: 'Simulador Ads Manager',
      faq: 'Preguntas',
      back: 'Volver',
      free: 'Gratis',
      certified: 'Tu Certificado',
      pharmacySales: 'Ventas en Farmacia: Arte y Ética',
      new: 'NUEVO',
      simulators: 'Simuladores',
      courses: 'Cursos',
      specialtyBooks: 'Libros',
      products: 'Productos',
      start: 'Comenzar',
      verifyBtn: 'Verificar Certificado',
    },
    certificate: {
      title: 'Verificación de Certificado',
      subtitle: 'Verifica la autenticidad de tu certificado de Medestra Academy',
      placeholder: 'Ingresa el ID del Certificado (MED-XXX...)',
      verify: 'Verificar Ahora',
      valid: 'Certificado Auténtico y Original ✅',
      invalid: 'Lo sentimos, este ID no coincide con nuestros registros ❌',
      owner: 'Titular del Certificado',
      course: 'Nombre del Curso',
      date: 'Fecha de Emisión',
    },
    aboutUs: {
      heading: 'Sobre Nosotros',
      description: 'Medestra es una agencia líder de marketing digital médico especializada en brindar soluciones innovadoras para el sector salud en Egipto, Arabia Saudita (KSA), Italia y América Latina. Combinamos experiencia médica con creatividad digital para transformar la presencia digital en resultados tangibles y crecimiento sostenible.',
      team: 'Fundadores',
      founder: {
        name: 'Dr. Mahmoud Hussein',
        title: 'Fundador y Director Ejecutivo (CEO)',
      },
      cofounder1: {
        name: 'Dra. Omaima Ali',
        title: 'Cofundadora y Gerente de CRM',
      },
      zonia: {
        name: 'Sonia Marcela Hernández Acosta',
        title: 'Directora de Negocios Internacionales',
      },
      omnia: {
        name: 'Omnia Younis',
        title: 'Gerente de Desarrollo de Negocios',
      },
      ahmed: {
        name: 'Ing. Ahmed Farahat',
        title: 'Ingeniero de Software',
      },
      nada: {
        name: 'Nada Hamdy',
        title: 'Líder del Equipo de Contenido',
      },
      yasmin: {
        name: 'Yasmin Alaa',
        title: 'Especialista en Ventas y Marketing',
      },
      rewan: {
        name: 'Dra. Rewan Hendawy',
        title: 'Creadora de Contenido y Especialista en SEO',
      },
      saif: {
        name: 'Saif El-Din El-Awady',
        title: 'Estratega Creativo Senior',
      },
      mission: 'Nuestra Misión',
      missionDescription: 'Impulsar a médicos e instituciones de salud hacia un crecimiento sostenible mediante soluciones de <span class="text-slate-950 font-bold">marketing ético</span> e innovador que unen rigor médico con creatividad digital.',
      vision: 'Nuestra Visión',
      visionDescription: 'Ser el socio líder y <span class="text-slate-950 font-bold">más confiable</span> en la transformación digital del sector salud en Egipto, Arabia Saudita, Italia y América Latina.',
    },
    hero: {
      badge: '#1 Socio de Marketing en Egipto, Arabia Saudita, Italia y Latinoamérica',
      titleStart: 'El Éxito Médico Comienza con',
      titleHighlight: 'Marketing Inteligente',
      description: 'En Medestra, combinamos experiencia médica con creatividad digital. Proporcionamos soluciones de marketing integrales asegurando que llegues a tu público objetivo y aumentes genuinamente tus reservas.',
      quoteBtn: 'Obtener Cotización',
      servicesBtn: 'Ver Servicios',
      mascotText: 'Imagen de Mascota Aquí',
    },
    services: {
      heading: 'Nuestros Servicios Premium',
      subheading: 'Ofrecemos un conjunto completo de servicios digitales diseñados específicamente para la <span class="text-slate-950 font-bold">práctica médica</span> para satisfacer las necesidades de médicos y centros médicos.',
      items: [
        {
          id: 'social-media',
          title: 'Marketing en Redes Sociales',
          description: 'Gestión integrada de cuentas de redes sociales para aumentar la conciencia de su clínica y atraer a más pacientes.',
          icon: 'Share2',
          color: 'text-brand-blue'
        },
        {
          id: 'ecommerce',
          title: 'Gestión de Comercio Electrónico',
          description: 'Soluciones completas para vender productos y suministros médicos en línea con una experiencia de usuario perfecta.',
          icon: 'ShoppingCart',
          color: 'text-brand-red'
        },
        {
          id: 'customer-service',
          title: 'Gestión de Servicio al Cliente',
          description: 'Un equipo especializado para responder a las consultas de los pacientes y programar citas para garantizar la satisfacción y la lealtad.',
          icon: 'Headset',
          color: 'text-brand-yellow'
        },
        {
          id: 'content-marketing',
          title: 'Marketing de Contenidos',
          description: 'Escritura de contenido médico confiable y atractivo que refuerza su posición como experto en su campo médico.',
          icon: 'PenTool',
          color: 'text-brand-green'
        },
        {
          id: 'web-mobile',
          title: 'Desarrollo de Web y App Móvil',
          description: 'Desarrollo de sitios web médicos profesionales y aplicaciones móviles garantizando una experiencia de usuario distintiva y reservas fáciles.',
          icon: 'Smartphone',
          color: 'text-purple-600'
        },
        {
          id: 'training',
          title: 'Entrenamiento del Equipo de Marketing',
          description: 'Programas de capacitación especializados para desarrollar las habilidades de su equipo de marketing interno.',
          icon: 'Users',
          color: 'text-brand-blue'
        }
      ]
    },
    beneficiaries: {
      heading: 'Industrias que Servimos',
      subheading: 'Servimos al sector médico en diversas especialidades para garantizar el <span class="text-slate-950 font-bold">crecimiento de su negocio</span>',
      items: [
        { label: 'Hospitales', image: '/photos%20of%20services/hospitals.webp?v=2' },
        { label: 'Empresas de Suplementos', image: '/photos%20of%20services/Supplement%20Companies.webp?v=2' },
        { label: 'Cosméticos', image: '/photos%20of%20services/Cosmetics.webp?v=2' },
        { label: 'Centros Ginecológicos', image: '/photos%20of%20services/OBGYN%20Centers.webp?v=2' },
        { label: 'Clínicas', image: '/photos%20of%20services/Clinics.webp' },
        { label: 'Farmacias', image: '/photos%20of%20services/Pharmacies.webp?v=2' },
        { label: 'Laboratorios Médicos', image: '/photos%20of%20services/Medical%20Labs.webp' },
      ]
    },
    markets: {
      badge: 'Presencia Internacional',
      title: 'Experiencia Más Allá de las Fronteras',
      subtitle: 'Egipto, Arabia Saudita, Italia y Latinoamérica',
      description: 'Entendemos la naturaleza del mercado médico en Egipto, Arabia Saudita, Italia y Latinoamérica. Tenemos experiencia en tratar con diversas especialidades médicas y culturas regionales.',
      points: [
        'Profundo conocimiento de las regulaciones del Ministerio de Salud',
        'Segmentación Geográfica Precisa (Geotargeting)',
        'Gestión de campañas publicitarias que se adaptan a las temporadas médicas'
      ],
      stats: [
        { value: '+20', label: 'Clientes Médicos', numericValue: 20, prefix: '+', suffix: '' },
        { value: '4 Países', label: 'Egipto, Arabia Saudita, Italia y Latinoamérica', numericValue: 4, prefix: '', suffix: ' Países' },
        { value: '98%', label: 'Satisfacción del Cliente', numericValue: 98, prefix: '', suffix: '%' },
      ]
    },
    contact: {
      heading: '¿Listo para duplicar sus clientes?',
      subheading: 'Complete el formulario a continuación para enviarnos un correo electrónico o contáctenos.',
      call: 'WhatsApp',
      email: 'Correo',
      addressTitle: 'Sede Central',
      address: 'El Cairo, Egipto | Riad, KSA | Milán, Italia | Latinoamérica',
      whatsappBtn: 'Cotización por WhatsApp',
      formTitle: 'Envíanos un mensaje',
      nameLabel: 'Nombre',
      namePlaceholder: 'Tu Nombre',
      phoneLabel: 'Número de Teléfono',
      phonePlaceholder: 'Número de WhatsApp',
      clinicLabel: 'Nombre de Tu Empresa',
      clinicPlaceholder: 'Ejemplo: Medestra',
      messageLabel: 'Detalles',
      messagePlaceholder: '¿Cómo podemos ayudarte?',
      submit: 'Enviar Solicitud',
      submitting: 'Enviando...',
      success: '¡Enviado Exitosamente!',
    },
    footer: {
      description: 'Tu socio estratégico en marketing médico. Te ayudamos a construir una marca fuerte.',
      quickLinks: 'Enlaces Rápidos',
      contactUs: 'Conéctate con Nosotros',
      policies: 'Políticas de Medestra',
      location: 'El Cairo, Egipto',
      rights: '© ' + new Date().getFullYear() + ' Medestra. Todos los derechos reservados.',
      madeIn: 'Hecho con amor en Egipto 🇪🇬',
      courses: 'Cursos',
      simulators: 'Simulador',
      verifyCert: 'Verificación de Certificado',
      books: 'Libros',
      firstAidBook: 'Notas de Primeros Auxilios',
      commSkillsBook: 'Notas de Habilidades de Comunicación',
      antibioticsBook: 'Clasificación de Antibióticos'
    },
    policies: {
      pageTitle: 'Políticas de Medestra',
      pageSubtitle: 'Por favor, lee nuestras políticas cuidadosamente',
      backHome: 'Volver a Inicio',
      copyright: `© ${new Date().getFullYear()} Medestra — Todos los Derechos Reservados`,
      terms: {
        title: 'Términos y Condiciones',
        titleEn: 'Terms & Conditions',
        intro: 'Bienvenido a "Medestra".',
        outro: 'Para cualquier consulta, contáctenos.',
        points: [
          'Al acceder, los clientes aceptan cumplir con todos los términos establecidos.',
          'Todo el contenido, código fuente, diseño UI/UX y plataformas (BoBo, MePOS) son propiedad intelectual exclusiva de Medestra (Registro Fiscal 773-830-537).',
          'Queda estrictamente prohibida la copia, clonación, extracción automatizada (scraping) o reproducción mediante herramientas de IA sin autorización escrita, sujeta a DMCA y acciones legales internacionales.',
        ],
      },
      privacy: {
        title: 'Política de Privacidad',
        titleEn: 'Privacy Policy',
        points: [
          'Medestra recopila información del cliente.',
          'La información de pago se procesa de forma segura.',
        ],
      },
      returns: {
        title: 'Política de Devolución',
        titleEn: 'Return Policy',
        points: [
          'Los clientes pueden solicitar devoluciones en un plazo de 14 días.',
        ],
      },
      delivery: {
        title: 'Política de Entrega',
        titleEn: 'Delivery Policy',
        points: [
          'Los pedidos se procesan en 1-3 días.',
        ],
      },
    },
    bookStore: {
      addToCart: 'Añadir al Carrito',
      instapayNote: 'Transfiere el precio a través de Instapay',
      amountTransferred: 'Cantidad Transferida',
      enterDetails: 'Ingresa tu nombre, teléfono y correo',
      fullName: 'Nombre Completo',
      phone: 'Teléfono',
      email: 'Correo',
      completePurchase: 'Completar Compra',
      congratulations: 'Compra completada',
      deliveryNote: 'Recibirás el libro en 24 horas',
    },
    checkout: {
      title: 'Pago',
      personalInfo: 'Información Personal',
      paymentMethod: 'Método de Pago',
      bankCard: 'Tarjeta',
      instapay: 'Instapay',
      cod: 'Pago a la Entrega',
      next: 'Siguiente',
      back: 'Atrás',
      summary: 'Resumen',
      total: 'Total',
      confirm: 'Confirmar Pedido',
      payNow: 'Pagar Ahora',
    }
};

export default es;
