import type { ProjectItem } from './components/ProjectModal';

export type Language = 'ar' | 'en';

export interface ProcessStep {
  numeral: string;
  title: string;
  description: string;
  items: string[];
}

export interface StatItem {
  to: number;
  suffixAr: string;
  suffixEn: string;
  label: string;
  offset: boolean;
}

export interface LocaleContent {
  metaTitle: string;
  brandName: string;
  brandSubtitle: string;
  homeAria: string;
  navAria: string;
  nav: {
    philosophy: string;
    projects: string;
    process: string;
  };
  bookConsultation: string;
  hero: {
    ariaLabel: string;
    line1: string;
    line2: string;
    subtitle: string;
    cta: string;
  };
  philosophy: {
    line1: string;
    line2: string;
    p1: string;
    p2: string;
    stats: StatItem[];
  };
  projects: {
    heading: string;
    lead: string;
    viewAriaPrefix: string;
    items: ProjectItem[];
  };
  process: {
    heading: string;
    lead: string;
    tablistAria: string;
    steps: ProcessStep[];
  };
  contact: {
    line1: string;
    line2: string;
    subtitle: string;
    cta: string;
  };
  footer: {
    brand: string;
    location: string;
    contactTitle: string;
    whatsappLabel: string;
    hoursTitle: string;
    hoursLine1: string;
    hoursLine2: string;
    copyright: string;
  };
  ui: {
    cursorView: string;
    closeModalAria: string;
    whatsappAria: string;
    switchToLight: string;
    switchToDark: string;
    lightTitle: string;
    darkTitle: string;
    switchLangLabel: string;
    switchLangAria: string;
  };
}

export const CONTENT: Record<Language, LocaleContent> = {
  ar: {
    metaTitle: 'أركان للعمارة والتصميم الداخلي — الرياض',
    brandName: 'أركان',
    brandSubtitle: 'للعمارة والتصميم الداخلي',
    homeAria: 'أركان — الصفحة الرئيسية',
    navAria: 'التنقل الرئيسي',
    nav: {
      philosophy: 'فلسفتنا',
      projects: 'مشاريعنا',
      process: 'مراحل العمل',
    },
    bookConsultation: 'احجز استشارة',
    hero: {
      ariaLabel: 'نصمم المساحات التي تُشبهك',
      line1: 'نصمم المساحات',
      line2: 'التي تُشبهك',
      subtitle:
        'فلل ومجالس ومقرات تنفيذية تُبنى على تفاصيل دقيقة، وخامات مختارة بعناية، وإشراف هندسي حتى آخر قطعة رخام.',
      cta: 'تحدث معنا على واتساب',
    },
    philosophy: {
      line1: 'البيت الجيد لا يُرى،',
      line2: 'بل يُحَسّ.',
      p1: 'نبدأ من طريقة عيشك لا من كتالوج الخامات: كيف يستقبل بيتك ضيوفه، أين تجلس العائلة عند المغرب، وكيف يدخل ضوء الرياض إلى الغرفة في كل ساعة من اليوم.',
      p2: 'نمزج الدفء الخليجي بالخطوط المعاصرة، ونكتب لكل مشروع لغة خاصة من الحجر والخشب والرخام والإضاءة، ثم نتابع التنفيذ في الموقع بأنفسنا حتى يطابق ما سلّمناه لك على الورق.',
      stats: [
        {
          to: 120,
          suffixAr: '+',
          suffixEn: '+',
          label: 'مشروع منفذ في مختلف أحياء الرياض',
          offset: false,
        },
        {
          to: 15,
          suffixAr: '+',
          suffixEn: '+',
          label: 'سنة من الخبرة في العمارة والتصميم الداخلي',
          offset: true,
        },
        {
          to: 40,
          suffixAr: '+',
          suffixEn: '+',
          label: 'مهندس وفني وحرفي في فريق واحد',
          offset: false,
        },
        {
          to: 98,
          suffixAr: '٪',
          suffixEn: '%',
          label: 'من العملاء يعودون لمشروع ثانٍ معنا',
          offset: true,
        },
      ],
    },
    projects: {
      heading: 'أعمال نفتخر بها',
      lead: 'ثلاثة مشاريع من الرياض، من بيت عائلة إلى مقر شركة، يجمعها اهتمام واحد بالتفاصيل.',
      viewAriaPrefix: 'استعرض مشروع',
      items: [
        {
          id: 'malqa',
          location: 'حي الملقا، الرياض',
          title: 'فيلا سكنية خاصة',
          description:
            'فيلا من طابقين بتصميم مفتوح يربط المجلس والصالة بحديقة داخلية، مع أرضيات رخام وإضاءة مخفية تتغير مع ساعات اليوم.',
          image: '/src/assets/images/project_malqa_villa_1796675632379.jpg',
          alt: 'فيلا سكنية خاصة في حي الملقا، الرياض',
        },
        {
          id: 'yasmin',
          location: 'حي الياسمين، الرياض',
          title: 'مجلس معاصر وواجهة بلورية',
          description:
            'مجلس رجال بسقف مزخرف بخطوط هادئة، وواجهة بلورية مضيئة تستقبل الضيف بمدخل عميق وإضاءة دافئة.',
          image: '/assets/aistudio/Villa_Riyadh_3802659b.jpg',
          alt: 'مجلس معاصر وواجهة بلورية في حي الياسمين، الرياض',
          reverseOnDesktop: true,
          fullAspect: 'natural',
        },
        {
          id: 'olaya',
          location: 'حي العليا، الرياض',
          title: 'مقر تنفيذي ومكاتب إدارية',
          description:
            'مكاتب إدارية على ثلاثة طوابق، تفصل بين الهدوء التنفيذي وحركة الفرق، بخامات تعكس هوية الشركة وتتحمل الاستخدام اليومي.',
          image: '/assets/aistudio/Office_Interior_Riyadh_5c2b6b85.png',
          alt: 'مقر تنفيذي ومكاتب إدارية في حي العليا، الرياض',
          fullAspect: true,
        },
      ],
    },
    process: {
      heading: 'كيف نعمل معك',
      lead: 'ثلاث مراحل واضحة، وفي كل مرحلة تعرف ما سيحدث وما ننتظره منك.',
      tablistAria: 'مراحل العمل',
      steps: [
        {
          numeral: '١',
          title: 'الدراسة والتصور ثلاثي الأبعاد',
          description:
            'نبدأ بجلسة استماع وزيارة للموقع، ثم نحوّل احتياجك إلى مخططات وتصور ثلاثي الأبعاد واقعي، فترى المساحة قبل أن يُوضع فيها حجر واحد.',
          items: [
            'زيارة الموقع ورفع المقاسات',
            'مخططات توزيع الفراغات',
            'تصور ثلاثي الأبعاد وجولة افتراضية',
            'تعديلات حتى تعتمد التصميم',
          ],
        },
        {
          numeral: '٢',
          title: 'اختيار الخامات والرخام',
          description:
            'نصحبك إلى المعارض والمصانع لاختيار الرخام والحجر والخشب والأقمشة بيدك، ونجهز لوحة خامات متكاملة تضمن انسجام كل ما في المشروع.',
          items: [
            'لوحة خامات وألوان معتمدة',
            'اختيار الرخام والحجر من المصدر',
            'الإضاءة والأثاث والتفاصيل',
            'جدول كميات وميزانية واضحة',
          ],
        },
        {
          numeral: '٣',
          title: 'التنفيذ والإشراف الهندسي',
          description:
            'يتابع مهندسنا الموقع بشكل دوري، ويراجع كل مرحلة مع المقاول والحرفيين، ونسلّمك المشروع مطابقًا للتصميم المعتمد وفي الموعد المتفق عليه.',
          items: [
            'جدول زمني ومتابعة أسبوعية',
            'مراجعة جودة كل مرحلة',
            'تنسيق المقاولين والحرفيين',
            'تسليم نهائي وضمان على الأعمال',
          ],
        },
      ],
    },
    contact: {
      line1: 'ابدأ مشروعك',
      line2: 'بمحادثة واحدة',
      subtitle:
        'أخبرنا عن موقع المشروع ونوعه، وسيتواصل معك أحد مهندسينا لتحديد موعد الاستشارة الأولى.',
      cta: 'احجز استشارتك على واتساب',
    },
    footer: {
      brand: 'أركان',
      location: 'للعمارة والتصميم الداخلي\nالرياض، المملكة العربية السعودية',
      contactTitle: 'تواصل معنا',
      whatsappLabel: 'واتساب: +966 50 000 0000',
      hoursTitle: 'ساعات العمل',
      hoursLine1: 'من الأحد إلى الخميس',
      hoursLine2: '٩ صباحًا — ٦ مساءً',
      copyright: 'أركان للعمارة والتصميم الداخلي. جميع الحقوق محفوظة.',
    },
    ui: {
      cursorView: 'استعرض',
      closeModalAria: 'إغلاق عرض المشروع',
      whatsappAria: 'تواصل معنا عبر واتساب',
      switchToLight: 'التبديل إلى الوضع الفاتح',
      switchToDark: 'التبديل إلى الوضع الداكن',
      lightTitle: 'الوضع الفاتح',
      darkTitle: 'الوضع الداكن',
      switchLangLabel: 'EN',
      switchLangAria: 'Switch language to English',
    },
  },
  en: {
    metaTitle: 'Arkan Architecture & Interior Design — Riyadh',
    brandName: 'Arkan',
    brandSubtitle: 'Architecture & Interior Design',
    homeAria: 'Arkan — Home',
    navAria: 'Main Navigation',
    nav: {
      philosophy: 'Philosophy',
      projects: 'Projects',
      process: 'Process',
    },
    bookConsultation: 'Book Consultation',
    hero: {
      ariaLabel: 'Designing spaces that reflect you',
      line1: 'Designing Spaces',
      line2: 'That Reflect You',
      subtitle:
        'Private villas, majlis lounges, and executive headquarters built on meticulous detailing, curated materials, and engineering supervision down to the final slab of marble.',
      cta: 'Chat on WhatsApp',
    },
    philosophy: {
      line1: 'A great home is not just seen,',
      line2: 'it is felt.',
      p1: 'We begin with how you live rather than a catalog of finishes: how your home welcomes guests, where the family gathers at dusk, and how Riyadh sunlight moves across each room through the hours of the day.',
      p2: 'We weave Gulf warmth with contemporary lines, composing a distinct vocabulary of stone, timber, marble, and light for every commission—then oversee site execution ourselves until reality matches every drawing.',
      stats: [
        {
          to: 120,
          suffixAr: '+',
          suffixEn: '+',
          label: 'Completed projects across Riyadh districts',
          offset: false,
        },
        {
          to: 15,
          suffixAr: '+',
          suffixEn: '+',
          label: 'Years of experience in architecture & interior design',
          offset: true,
        },
        {
          to: 40,
          suffixAr: '+',
          suffixEn: '+',
          label: 'Architects, engineers, and master craftsmen in one team',
          offset: false,
        },
        {
          to: 98,
          suffixAr: '٪',
          suffixEn: '%',
          label: 'Of clients return for a second project with us',
          offset: true,
        },
      ],
    },
    projects: {
      heading: 'Works We Take Pride In',
      lead: 'Three Riyadh commissions—from a family residence to a corporate headquarters—united by an obsession with detail.',
      viewAriaPrefix: 'View project',
      items: [
        {
          id: 'malqa',
          location: 'Al-Malqa, Riyadh',
          title: 'Private Residential Villa',
          description:
            'A two-story open-plan residence connecting the majlis and main lounge to an inner courtyard garden, finished in honed marble with concealed lighting that shifts with the day.',
          image: '/src/assets/images/project_malqa_villa_1796675632379.jpg',
          alt: 'Private residential villa in Al-Malqa, Riyadh',
        },
        {
          id: 'yasmin',
          location: 'Al-Yasmin, Riyadh',
          title: 'Contemporary Majlis & Glass Facade',
          description:
            'A men’s majlis featuring a calm coffered ceiling and an illuminated glass facade welcoming guests through a deep architectural threshold and warm lighting.',
          image: '/assets/aistudio/Villa_Riyadh_3802659b.jpg',
          alt: 'Contemporary majlis and illuminated glass facade in Al-Yasmin, Riyadh',
          reverseOnDesktop: true,
          fullAspect: 'natural',
        },
        {
          id: 'olaya',
          location: 'Al-Olaya, Riyadh',
          title: 'Executive Headquarters & Offices',
          description:
            'Three floors of executive offices separating leadership calm from team flow, crafted in durable materials tailored to the company’s identity.',
          image: '/assets/aistudio/Office_Interior_Riyadh_5c2b6b85.png',
          alt: 'Executive headquarters and offices in Al-Olaya, Riyadh',
          fullAspect: true,
        },
      ],
    },
    process: {
      heading: 'How We Work With You',
      lead: 'Three clear stages—at every milestone you know what happens next and what we need from you.',
      tablistAria: 'Work Stages',
      steps: [
        {
          numeral: '01',
          title: 'Study & 3D Visualization',
          description:
            'We begin with a discovery session and site visit, translating your brief into spatial plans and photorealistic 3D visuals so you experience the space before a single stone is laid.',
          items: [
            'Site visit and architectural surveying',
            'Spatial zoning and floor plans',
            '3D visualization and virtual walkthrough',
            'Refinements until design sign-off',
          ],
        },
        {
          numeral: '02',
          title: 'Material & Marble Selection',
          description:
            'We accompany you to showrooms and ateliers to select marble, stone, timber, and textiles firsthand, compiling a cohesive material board for the entire project.',
          items: [
            'Approved finish and palette board',
            'Sourcing natural marble and stone directly',
            'Lighting fixtures, furniture, and joinery details',
            'Bill of quantities and clear budget',
          ],
        },
        {
          numeral: '03',
          title: 'Execution & Engineering Supervision',
          description:
            'Our dedicated engineer conducts regular site inspections, coordinates contractors and artisans at every phase, and delivers on schedule true to the approved design.',
          items: [
            'Master timeline and weekly site reports',
            'Quality inspection at every phase',
            'Contractor and artisan coordination',
            'Final handover and workmanship warranty',
          ],
        },
      ],
    },
    contact: {
      line1: 'Begin Your Project',
      line2: 'With One Conversation',
      subtitle:
        'Share your site location and project scope, and one of our architects will reach out to schedule your first consultation.',
      cta: 'Book Your Consultation on WhatsApp',
    },
    footer: {
      brand: 'Arkan',
      location: 'Architecture & Interior Design\nRiyadh, Saudi Arabia',
      contactTitle: 'Contact Us',
      whatsappLabel: 'WhatsApp: +966 50 000 0000',
      hoursTitle: 'Working Hours',
      hoursLine1: 'Sunday to Thursday',
      hoursLine2: '9:00 AM — 6:00 PM',
      copyright: 'Arkan Architecture & Interior Design. All rights reserved.',
    },
    ui: {
      cursorView: 'View',
      closeModalAria: 'Close project view',
      whatsappAria: 'Contact us on WhatsApp',
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
      lightTitle: 'Light mode',
      darkTitle: 'Dark mode',
      switchLangLabel: 'عربي',
      switchLangAria: 'التبديل إلى اللغة العربية',
    },
  },
};
