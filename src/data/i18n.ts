export type Language = 'en' | 'es';

export interface SelectedWorkProject {
  id: string;
  anchorId?: string;
  companyRole: string;
  title: string;
  description: string;
  tags: string[];
  visualType: 'vertical-videos' | 'square-videos' | 'image' | 'funnel-card' | 'regional-card';
  mediaItems?: Array<{
    src: string;
    poster?: string;
    label: string;
    alt?: string;
  }>;
  funnelCard?: {
    label: string;
    rows: Array<{ step: string; title: string; detail: string }>;
    closing: string;
  };
  regionalCard?: {
    label: string;
    layers: Array<{ title: string; detail: string }>;
    markets: Array<{ code: string; name: string }>;
  };
}

export interface ExperienceItem {
  company: string;
  role: string;
  note: string;
}

export interface SiteCopy {
  nav: {
    skipToContent: string;
    about: string;
    work: string;
    experience: string;
    bookCall: string;
    themeLabel: string;
    langLabel: string;
  };
  hero: {
    eyebrow: string;
    h1: string;
    h1Lines: [string, string, string];
    h1Prefix: string;
    rotatingWords: string[];
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    portraitCaption: string;
    portraitMetric: string;
    workedWithLabel: string;
    playVideoLabel: string;
    quickRoutes: Array<{ label: string; targetId: string }>;
    telemetry: {
      liveLabel: string;
      previewLabel: string;
      tabs: {
        pipeline: string;
        paid: string;
        retention: string;
      };
      kpis: {
        pipelineGenerated: string;
        deliverabilityLift: string;
        abmReplyRate: string;
        monthlyAdSpend: string;
        launchRoas: string;
        ecommTransactions: string;
        userGrowth: string;
        countriesScaled: string;
        studentsTrained: string;
      };
    };
  };
  workedWith: {
    heading: string;
    companies: string[];
  };
  about: {
    index: string;
    label: string;
    heading: string;
    body: string;
    portraitMetric: string;
    capabilities: string[];
    stats: Array<{ value: string; label: string }>;
  };
  work: {
    index: string;
    label: string;
    projects: SelectedWorkProject[];
  };
  experience: {
    index: string;
    label: string;
    heading: string;
    subtitlePrefix: string;
    subtitleLinkText: string;
    subtitleSuffix: string;
    metaLabel: string;
    items: ExperienceItem[];
  };
  footer: {
    copyright: string;
    sendMessage: string;
    linkedin: string;
    wordmark: string;
    backToTopLabel: string;
    designByPrefix: string;
    designByName: string;
    legalNotice: string;
    privacyPolicy: string;
  };
}

export const WORKED_WITH_MARQUEE = [
  'Pensero AI',
  'Zrsoc',
  'Product Hackers',
  'Hey!Broadband',
  'Tul',
  'alegra',
  'NotCo',
  'Nuk',
  'PedidosYa',
  'Coderhouse',
  'CryptoMate',
  'momento seguros',
  'Alquimia Interior España',
];

export const SITE_COPY: Record<Language, SiteCopy> = {
  en: {
    nav: {
      skipToContent: 'Skip to main content',
      about: 'About',
      work: 'Work',
      experience: 'Experience',
      bookCall: 'Get in touch',
      themeLabel: 'Toggle color theme',
      langLabel: 'Switch language',
    },
    hero: {
      eyebrow: 'Growth marketing + GTM systems',
      h1: 'A growth marketer who also builds the systems.',
      h1Lines: ['Traffic is the', 'easy part.', 'I build growth'],
      h1Prefix: 'that',
      rotatingWords: ['pays back', 'compounds', 'converts', 'scales'],
      subtitle:
        "GTM Engineer and Growth Marketer. For eight years I've built acquisition, experimentation and go-to-market systems for B2B SaaS, marketplaces and consumer brands across Latin America, the UK and Europe.",
      ctaPrimary: 'Get in touch',
      ctaSecondary: 'See the work',
      portraitCaption: 'LATAM · Europe',
      portraitMetric: '8+ yrs GTM',
      workedWithLabel: 'worked with:',
      playVideoLabel: 'Play video',
      quickRoutes: [
        { label: '+8 years of experience', targetId: 'experience' },
        { label: 'Based in Spain, working globally', targetId: 'about' },
        { label: 'GTM engineering & growth', targetId: 'work' },
        { label: 'Languages: ES · EN (C2) · PT (C1)', targetId: 'about' },
      ],
      telemetry: {
        liveLabel: 'Live telemetry',
        previewLabel: 'Interactive preview',
        tabs: {
          pipeline: 'Pipeline',
          paid: 'Paid Media',
          retention: 'Retention',
        },
        kpis: {
          pipelineGenerated: 'Pipeline generated',
          deliverabilityLift: 'Deliverability lift',
          abmReplyRate: 'ABM reply rate',
          monthlyAdSpend: 'Monthly ad spend',
          launchRoas: 'Launch ROAS',
          ecommTransactions: 'E-comm transactions',
          userGrowth: 'User growth',
          countriesScaled: 'Countries scaled',
          studentsTrained: 'Students trained',
        },
      },
    },
    workedWith: {
      heading: 'Worked with',
      companies: [
        'Pensero AI',
        'Zrsoc',
        'Product Hackers',
        'Hey!Broadband',
        'Tul',
        'alegra',
        'NotCo',
        'Nuk',
        'PedidosYa',
        'Coderhouse',
        'CryptoMate',
        'momento seguros',
      ],
    },
    about: {
      index: '01',
      label: 'About me',
      heading: 'I turn scattered marketing into a growth system.',
      body: 'I started in paid media and brand launches and moved toward owning growth end to end: positioning, acquisition, conversion, retention and the measurement that ties them together. I work best between teams, with Product, Engineering and Sales, turning data into decisions and making sure what we test actually ships. Based in Barcelona; I work in Spanish, English and Portuguese.',
      portraitMetric: '8+ yrs GTM',
      capabilities: [
        'Go-to-market strategy',
        'Experimentation & CRO',
        'Paid media & SEO',
        'CRM & lifecycle',
        'Analytics & funnel diagnostics',
        'Influencer & content',
      ],
      stats: [
        { value: '6,000%', label: 'user growth on Alegra POS' },
        { value: '$20M', label: 'pipeline generated at Pensero AI' },
        { value: '5×', label: 'e-commerce transactions at NotCo' },
        { value: '4:1', label: "ROAS on NUK's product launch" },
      ],
    },
    work: {
      index: '02',
      label: 'Selected work',
      projects: [
        {
          id: 'alegra',
          anchorId: 'alegra-pos',
          companyRole: 'Alegra · Growth Specialist',
          title: 'Growing an invoicing SaaS across 10+ countries',
          description:
            'Built and ran the marketing plan for every channel with the Heads of Growth, Product and Sales: content and social, creator partnerships, landing-page CRO and regional campaigns, including the Alegra Nómina launch.',
          tags: ['B2B SaaS', '6,000% POS user growth', '~2 years'],
          visualType: 'vertical-videos',
          mediaItems: [
            {
              src: 'https://pub-b75e834f8f90461fbe4d7dc4f2df11c4.r2.dev/alegra-nomina.mp4',
              poster: 'https://pub-b75e834f8f90461fbe4d7dc4f2df11c4.r2.dev/alegra-nomina.jpg',
              label: 'Alegra Nómina',
            },
            {
              src: 'https://pub-b75e834f8f90461fbe4d7dc4f2df11c4.r2.dev/alegra-reel.mp4',
              poster: 'https://pub-b75e834f8f90461fbe4d7dc4f2df11c4.r2.dev/alegra-reel.jpg',
              label: 'Alegra Reel',
            },
          ],
        },
        {
          id: 'product-hackers',
          companyRole: 'Product Hackers · Lead Growth Manager',
          title: 'An experimentation system for a UK telecom challenger',
          description:
            'For Hey!Broadband, I replaced channel-by-channel optimization with one full-funnel system: A/B and multivariate tests, funnel diagnostics, offer and messaging experiments, each sized, prioritized and reported against revenue.',
          tags: ['Telecom', 'United Kingdom', 'Experimentation'],
          visualType: 'funnel-card',
          funnelCard: {
            label: 'Full-funnel, not channel-based',
            rows: [
              {
                step: '01',
                title: 'Acquisition',
                detail: 'channel mix · creative · landing CRO',
              },
              {
                step: '02',
                title: 'Activation & conversion',
                detail: 'friction · offer framing',
              },
              {
                step: '03',
                title: 'Retention & cohorts',
                detail: 'churn · post-purchase',
              },
            ],
            closing: 'Revenue, not vanity metrics.',
          },
        },
        {
          id: 'tul',
          companyRole: 'TUL · Marketplace',
          title: 'One growth engine for three markets at once',
          description:
            'Colombia, Brazil and Mexico had different buyers, seasonality and brand maturity. I set a regional framework for positioning, channels and ROI, then adapted messaging, channel mix and budget per country, measuring every campaign on CAC, ROI and market revenue.',
          tags: ['LATAM', 'Regional GTM', 'Paid · CRM · Trade'],
          visualType: 'regional-card',
          regionalCard: {
            label: 'Global framework, local execution',
            layers: [
              {
                title: 'Regional',
                detail: 'Positioning · core channels · paid-media efficiency · ROI model',
              },
              {
                title: 'Per country',
                detail: 'Audience research · seasonality · pain points by business size · journey mapping',
              },
            ],
            markets: [
              { code: 'CO', name: 'Colombia' },
              { code: 'BR', name: 'Brazil' },
              { code: 'MX', name: 'Mexico' },
            ],
          },
        },
        {
          id: 'notco',
          companyRole: 'NotCo · Brand launch',
          title: 'Launching a food-tech brand in the US, Argentina and Brazil',
          description:
            'Website, social, paid media, influencers, PR and brand design, managing USD 300k a month in paid media. E-commerce transactions grew 5× and social 3×.',
          tags: ['Food-tech', '5× e-commerce'],
          visualType: 'vertical-videos',
          mediaItems: [
            {
              src: 'https://pub-b75e834f8f90461fbe4d7dc4f2df11c4.r2.dev/notco-kid.mp4',
              poster: 'https://pub-b75e834f8f90461fbe4d7dc4f2df11c4.r2.dev/notco-kid.jpg',
              label: 'NotCo Kid',
            },
            {
              src: 'https://pub-b75e834f8f90461fbe4d7dc4f2df11c4.r2.dev/notco-lady.mp4',
              poster: 'https://pub-b75e834f8f90461fbe4d7dc4f2df11c4.r2.dev/notco-lady.jpg',
              label: 'NotCo Lady',
            },
            {
              src: 'https://pub-b75e834f8f90461fbe4d7dc4f2df11c4.r2.dev/notco-notice.mp4',
              poster: 'https://pub-b75e834f8f90461fbe4d7dc4f2df11c4.r2.dev/notco-notice.jpg',
              label: 'NotCo Notice',
            },
          ],
        },
        {
          id: 'pedidosya',
          companyRole: 'PedidosYa · Paid Media Analyst (via Lanzallamas)',
          title: 'Paid media and creator content for a delivery platform',
          description:
            'Campaign orchestration across on- and offline channels, full-funnel lead generation and nurturing, and influencer coordination for content like these creator spots.',
          tags: ['Argentina', 'Paid media', 'Influencers'],
          visualType: 'square-videos',
          mediaItems: [
            {
              src: 'https://pub-b75e834f8f90461fbe4d7dc4f2df11c4.r2.dev/pedidosya-mama1.mp4',
              poster: 'https://pub-b75e834f8f90461fbe4d7dc4f2df11c4.r2.dev/pedidosya-mama1.jpg',
              label: 'PedidosYa Spot 01',
            },
            {
              src: 'https://pub-b75e834f8f90461fbe4d7dc4f2df11c4.r2.dev/pedidosya-mama2.mp4',
              poster: 'https://pub-b75e834f8f90461fbe4d7dc4f2df11c4.r2.dev/pedidosya-mama2.jpg',
              label: 'PedidosYa Spot 02',
            },
          ],
        },
        {
          id: 'nuk',
          companyRole: 'NUK · Product launch',
          title: "4:1 ROAS on Argentina's first temperature-control bottle",
          description:
            'Led the launch for a multinational baby brand. Most e-commerce traffic came organically from social and SEO, with influencer marketing building awareness.',
          tags: ['Consumer', '4:1 ROAS', 'Argentina'],
          visualType: 'image',
          mediaItems: [
            {
              src: 'https://pub-b75e834f8f90461fbe4d7dc4f2df11c4.r2.dev/nuk.jpg',
              label: 'NUK Launch Creative',
              alt: 'NUK launch creative',
            },
          ],
        },
      ],
    },
    experience: {
      index: '03',
      label: 'Experience',
      heading: 'Eight years of building growth engines.',
      subtitlePrefix: 'B2B SaaS, marketplaces, fintech and consumer brands. Full history on ',
      subtitleLinkText: 'LinkedIn',
      subtitleSuffix: '.',
      metaLabel: 'companies · SaaS / B2C / Fintech',
      items: [
        { company: 'Pensero AI', role: 'GTM & pipeline', note: '$20M pipeline' },
        {
          company: 'Product Hackers',
          role: 'Lead Growth Manager · client Hey!Broadband',
          note: 'United Kingdom',
        },
        {
          company: 'TUL',
          role: 'Marketing operations → growth leadership',
          note: 'Colombia · Brazil · Mexico',
        },
        {
          company: 'Alegra',
          role: 'Growth Specialist · ~2 years',
          note: '10+ countries',
        },
        {
          company: 'CryptoMate',
          role: 'Growth strategy · brand, manifesto, website',
          note: 'USA · Spain',
        },
        {
          company: 'Momento Seguros',
          role: 'Growth strategy · brand and market launch',
          note: 'Mexico',
        },
        { company: 'Coderhouse', role: 'Growth Marketing Strategist', note: 'LATAM' },
        { company: 'NotCo', role: 'Brand launch', note: '' },
        { company: 'NUK', role: 'Product launch', note: 'Argentina' },
        {
          company: 'PedidosYa',
          role: 'Paid Media Analyst · via Lanzallamas',
          note: 'Argentina',
        },
        {
          company: 'Alquimia Interior España',
          role: 'Growth & digital launch',
          note: 'Spain',
        },
      ],
    },
    footer: {
      copyright: 'Tadeo Lescano 2026',
      sendMessage: '+ Send me a message',
      linkedin: '+ LinkedIn',
      wordmark: 'LEscano',
      backToTopLabel: 'Back to top',
      designByPrefix: 'Designed by ',
      designByName: 'Erick',
      legalNotice: 'Legal Notice',
      privacyPolicy: 'Privacy Policy',
    },
  },
  es: {
    nav: {
      skipToContent: 'Ir al contenido principal',
      about: 'Sobre mí',
      work: 'Proyectos',
      experience: 'Experiencia',
      bookCall: 'Hablemos',
      themeLabel: 'Cambiar tema de color',
      langLabel: 'Cambiar idioma',
    },
    hero: {
      eyebrow: 'Growth marketing + sistemas GTM',
      h1: 'Un growth marketer que también construye los sistemas.',
      h1Lines: ['El tráfico es', 'lo fácil.', 'Hago growth'],
      h1Prefix: 'que',
      rotatingWords: ['se paga', 'escala', 'convierte', 'perdura'],
      subtitle:
        'GTM Engineer y Growth Marketer. Durante ocho años construí sistemas de adquisición, experimentación y go-to-market para SaaS B2B, marketplaces y marcas de consumo en Latinoamérica, Reino Unido y Europa.',
      ctaPrimary: 'Hablemos',
      ctaSecondary: 'Ver el trabajo',
      portraitCaption: 'LATAM · Europa',
      portraitMetric: '+8 años GTM',
      workedWithLabel: 'trabajé con:',
      playVideoLabel: 'Reproducir video',
      quickRoutes: [
        { label: '+8 años de experiencia', targetId: 'experience' },
        { label: 'Con base en España, trabajo global', targetId: 'about' },
        { label: 'GTM engineering y growth', targetId: 'work' },
        { label: 'Idiomas: ES · EN (C2) · PT (C1)', targetId: 'about' },
      ],
      telemetry: {
        liveLabel: 'Telemetría en vivo',
        previewLabel: 'Vista interactiva',
        tabs: {
          pipeline: 'Pipeline',
          paid: 'Paid Media',
          retention: 'Retención',
        },
        kpis: {
          pipelineGenerated: 'Pipeline generado',
          deliverabilityLift: 'Mejora en entregabilidad',
          abmReplyRate: 'Tasa de respuesta ABM',
          monthlyAdSpend: 'Inversión mensual',
          launchRoas: 'ROAS de lanzamiento',
          ecommTransactions: 'Transacciones e-comm',
          userGrowth: 'Crecimiento de usuarios',
          countriesScaled: 'Países escalados',
          studentsTrained: 'Alumnos formados',
        },
      },
    },
    workedWith: {
      heading: 'Empresas con las que trabajé',
      companies: [
        'Pensero AI',
        'Zrsoc',
        'Product Hackers',
        'Hey!Broadband',
        'Tul',
        'alegra',
        'NotCo',
        'Nuk',
        'PedidosYa',
        'Coderhouse',
        'CryptoMate',
        'momento seguros',
      ],
    },
    about: {
      index: '01',
      label: 'Sobre mí',
      heading: 'Convierto el marketing disperso en un sistema de crecimiento.',
      body: 'Empecé en paid media y lanzamientos de marca y evolucioné hacia liderar el crecimiento de punta a punta: posicionamiento, adquisición, conversión, retención y la medición que los conecta. Trabajo mejor entre equipos, junto a Producto, Ingeniería y Ventas, transformando datos en decisiones y asegurando que lo que testeamos realmente salga a producción. Con base en Barcelona; trabajo en español, inglés y portugués.',
      portraitMetric: '+8 años GTM',
      capabilities: [
        'Estrategia go-to-market',
        'Experimentación y CRO',
        'Paid media y SEO',
        'CRM y lifecycle',
        'Analítica y diagnóstico de embudos',
        'Influencers y contenido',
      ],
      stats: [
        { value: '6,000%', label: 'crecimiento de usuarios en Alegra POS' },
        { value: '$20M', label: 'en pipeline generado en Pensero AI' },
        { value: '5×', label: 'transacciones e-commerce en NotCo' },
        { value: '4:1', label: 'ROAS en el lanzamiento de NUK' },
      ],
    },
    work: {
      index: '02',
      label: 'Proyectos seleccionados',
      projects: [
        {
          id: 'alegra',
          anchorId: 'alegra-pos',
          companyRole: 'Alegra · Growth Specialist',
          title: 'Haciendo crecer un SaaS de facturación en más de 10 países',
          description:
            'Construí y ejecuté el plan de marketing para todos los canales junto a los Heads of Growth, Producto y Ventas: contenido y redes, alianzas con creadores, CRO en landing pages y campañas regionales, incluido el lanzamiento de Alegra Nómina.',
          tags: ['SaaS B2B', '6,000% crecimiento POS', '~2 años'],
          visualType: 'vertical-videos',
          mediaItems: [
            {
              src: 'https://pub-b75e834f8f90461fbe4d7dc4f2df11c4.r2.dev/alegra-nomina.mp4',
              poster: 'https://pub-b75e834f8f90461fbe4d7dc4f2df11c4.r2.dev/alegra-nomina.jpg',
              label: 'Alegra Nómina',
            },
            {
              src: 'https://pub-b75e834f8f90461fbe4d7dc4f2df11c4.r2.dev/alegra-reel.mp4',
              poster: 'https://pub-b75e834f8f90461fbe4d7dc4f2df11c4.r2.dev/alegra-reel.jpg',
              label: 'Alegra Reel',
            },
          ],
        },
        {
          id: 'product-hackers',
          companyRole: 'Product Hackers · Lead Growth Manager',
          title: 'Un sistema de experimentación para una telco desafiante en Reino Unido',
          description:
            'Para Hey!Broadband reemplacé la optimización canal por canal por un único sistema full-funnel: tests A/B y multivariantes, diagnóstico de embudo y experimentos de oferta y mensajería, cada uno dimensionado, priorizado y reportado frente a ingresos.',
          tags: ['Telecom', 'Reino Unido', 'Experimentación'],
          visualType: 'funnel-card',
          funnelCard: {
            label: 'Full-funnel, no basado en canales',
            rows: [
              {
                step: '01',
                title: 'Adquisición',
                detail: 'mix de canales · creatividades · CRO en landing',
              },
              {
                step: '02',
                title: 'Activación y conversión',
                detail: 'fricción · encuadre de oferta',
              },
              {
                step: '03',
                title: 'Retención y cohortes',
                detail: 'churn · post-compra',
              },
            ],
            closing: 'Ingresos, no métricas de vanidad.',
          },
        },
        {
          id: 'tul',
          companyRole: 'TUL · Marketplace',
          title: 'Un motor de crecimiento para tres mercados al mismo tiempo',
          description:
            'Colombia, Brasil y México tenían compradores, estacionalidad y madurez de marca distintos. Definí un marco regional de posicionamiento, canales y ROI, y luego adapté mensajería, mix de canales y presupuesto por país, midiendo cada campaña por CAC, ROI e ingresos por mercado.',
          tags: ['LATAM', 'GTM Regional', 'Paid · CRM · Trade'],
          visualType: 'regional-card',
          regionalCard: {
            label: 'Marco global, ejecución local',
            layers: [
              {
                title: 'Regional',
                detail: 'Posicionamiento · canales clave · eficiencia en paid media · modelo de ROI',
              },
              {
                title: 'Por país',
                detail: 'Investigación de audiencia · estacionalidad · dolores por tamaño de negocio · journey mapping',
              },
            ],
            markets: [
              { code: 'CO', name: 'Colombia' },
              { code: 'BR', name: 'Brasil' },
              { code: 'MX', name: 'México' },
            ],
          },
        },
        {
          id: 'notco',
          companyRole: 'NotCo · Lanzamiento de marca',
          title: 'Lanzamiento de una marca food-tech en EE. UU., Argentina y Brasil',
          description:
            'Sitio web, redes sociales, paid media, influencers, PR y diseño de marca, gestionando USD 300k mensuales en pauta. Las transacciones e-commerce crecieron 5× y las redes sociales 3×.',
          tags: ['Food-tech', '5× e-commerce'],
          visualType: 'vertical-videos',
          mediaItems: [
            {
              src: 'https://pub-b75e834f8f90461fbe4d7dc4f2df11c4.r2.dev/notco-kid.mp4',
              poster: 'https://pub-b75e834f8f90461fbe4d7dc4f2df11c4.r2.dev/notco-kid.jpg',
              label: 'NotCo Kid',
            },
            {
              src: 'https://pub-b75e834f8f90461fbe4d7dc4f2df11c4.r2.dev/notco-lady.mp4',
              poster: 'https://pub-b75e834f8f90461fbe4d7dc4f2df11c4.r2.dev/notco-lady.jpg',
              label: 'NotCo Lady',
            },
            {
              src: 'https://pub-b75e834f8f90461fbe4d7dc4f2df11c4.r2.dev/notco-notice.mp4',
              poster: 'https://pub-b75e834f8f90461fbe4d7dc4f2df11c4.r2.dev/notco-notice.jpg',
              label: 'NotCo Notice',
            },
          ],
        },
        {
          id: 'pedidosya',
          companyRole: 'PedidosYa · Paid Media Analyst (vía Lanzallamas)',
          title: 'Paid media y contenido con creadores para una plataforma de delivery',
          description:
            'Orquestación de campañas en canales online y offline, generación y nurturing de leads full-funnel, y coordinación con influencers para piezas como estos spots con creadores.',
          tags: ['Argentina', 'Paid media', 'Influencers'],
          visualType: 'square-videos',
          mediaItems: [
            {
              src: 'https://pub-b75e834f8f90461fbe4d7dc4f2df11c4.r2.dev/pedidosya-mama1.mp4',
              poster: 'https://pub-b75e834f8f90461fbe4d7dc4f2df11c4.r2.dev/pedidosya-mama1.jpg',
              label: 'PedidosYa Spot 01',
            },
            {
              src: 'https://pub-b75e834f8f90461fbe4d7dc4f2df11c4.r2.dev/pedidosya-mama2.mp4',
              poster: 'https://pub-b75e834f8f90461fbe4d7dc4f2df11c4.r2.dev/pedidosya-mama2.jpg',
              label: 'PedidosYa Spot 02',
            },
          ],
        },
        {
          id: 'nuk',
          companyRole: 'NUK · Lanzamiento de producto',
          title: 'ROAS 4:1 en la primera mamadera con control de temperatura en Argentina',
          description:
            'Lideré el lanzamiento para una marca multinacional de bebés. La mayor parte del tráfico e-commerce llegó de forma orgánica desde redes y SEO, con marketing de influencers impulsando el awareness.',
          tags: ['Consumo', '4:1 ROAS', 'Argentina'],
          visualType: 'image',
          mediaItems: [
            {
              src: 'https://pub-b75e834f8f90461fbe4d7dc4f2df11c4.r2.dev/nuk.jpg',
              label: 'Creatividad lanzamiento NUK',
              alt: 'NUK launch creative',
            },
          ],
        },
      ],
    },
    experience: {
      index: '03',
      label: 'Experiencia',
      heading: 'Ocho años construyendo motores de crecimiento.',
      subtitlePrefix: 'SaaS B2B, marketplaces, fintech y marcas de consumo. Historial completo en ',
      subtitleLinkText: 'LinkedIn',
      subtitleSuffix: '.',
      metaLabel: 'empresas · SaaS / B2C / Fintech',
      items: [
        { company: 'Pensero AI', role: 'GTM y pipeline', note: '$20M pipeline' },
        {
          company: 'Product Hackers',
          role: 'Lead Growth Manager · cliente Hey!Broadband',
          note: 'Reino Unido',
        },
        {
          company: 'TUL',
          role: 'Operaciones de marketing → liderazgo de growth',
          note: 'Colombia · Brasil · México',
        },
        {
          company: 'Alegra',
          role: 'Growth Specialist · ~2 años',
          note: '+10 países',
        },
        {
          company: 'CryptoMate',
          role: 'Estrategia de growth · marca, manifiesto, web',
          note: 'EE. UU. · España',
        },
        {
          company: 'Momento Seguros',
          role: 'Estrategia de growth · marca y lanzamiento',
          note: 'México',
        },
        { company: 'Coderhouse', role: 'Growth Marketing Strategist', note: 'LATAM' },
        { company: 'NotCo', role: 'Lanzamiento de marca', note: '' },
        { company: 'NUK', role: 'Lanzamiento de producto', note: 'Argentina' },
        {
          company: 'PedidosYa',
          role: 'Paid Media Analyst · vía Lanzallamas',
          note: 'Argentina',
        },
        {
          company: 'Alquimia Interior España',
          role: 'Growth y lanzamiento digital',
          note: 'España',
        },
      ],
    },
    footer: {
      copyright: 'Tadeo Lescano 2026',
      sendMessage: '+ Envíame un mensaje',
      linkedin: '+ LinkedIn',
      wordmark: 'LEscano',
      backToTopLabel: 'Volver arriba',
      designByPrefix: 'Diseño ',
      designByName: 'Erick',
      legalNotice: 'Aviso Legal',
      privacyPolicy: 'Política de Privacidad',
    },
  },
};
