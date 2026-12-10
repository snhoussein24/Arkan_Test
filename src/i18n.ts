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

export interface StudioInfo {
  whatsappNumber: string;
  whatsappDisplay: string;
  whatsappMessage: string;
  email: string;
  city: string;
}

export interface LocaleContent {
  metaTitle: string;
  brandName: string;
  brandSubtitle: string;
  homeAria: string;
  navAria: string;
  studio: StudioInfo;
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
    videoUrl: string;
    posterUrl: string;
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
    inquiryCtaText: string;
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
    studio: {
      whatsappNumber: '966500000000',
      whatsappDisplay: '+966 50 000 0000',
      whatsappMessage: 'السلام عليكم، أريد حجز استشارة مع أركان للعمارة والتصميم الداخلي.',
      email: 'hello@arkan-studio.sa',
      city: 'الرياض، المملكة العربية السعودية',
    },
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
      videoUrl: '/assets/aistudio/Living_room_camera_glide_extended_c6462819.mp4',
      posterUrl: '/src/assets/images/hero_arkan_villa_1796675631672.jpg',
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
      inquiryCtaText: 'استفسر عن مشروع مشابه',
      items: [
        {
          id: 'malqa',
          location: 'حي الملقا، الرياض',
          category: 'فلل سكنية',
          title: 'فيلا سكنية خاصة',
          description:
            'فيلا من طابقين بتصميم مفتوح يربط المجلس والصالة بحديقة داخلية، مع أرضيات رخام وإضاءة مخفية تتغير مع ساعات اليوم.',
          image: '/src/assets/images/project_malqa_villa_1796675632379.jpg',
          alt: 'فيلا سكنية خاصة في حي الملقا، الرياض',
        },
        {
          id: 'yasmin',
          location: 'حي الياسمين، الرياض',
          category: 'مجالس وواجهات',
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
          category: 'مقرات تنفيذية',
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
    studio: {
      whatsappNumber: '966500000000',
      whatsappDisplay: '+966 50 000 0000',
      whatsappMessage:
        'Hello, I would like to book an interior design consultation with Arkan Studio.',
      email: 'hello@arkan-studio.sa',
      city: 'Riyadh, Saudi Arabia',
    },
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
      videoUrl: '/assets/aistudio/Living_room_camera_glide_extended_c6462819.mp4',
      posterUrl: '/src/assets/images/hero_arkan_villa_1796675631672.jpg',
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
      inquiryCtaText: 'Inquire About Similar Project',
      items: [
        {
          id: 'malqa',
          location: 'Al-Malqa, Riyadh',
          category: 'Private Villas',
          title: 'Private Residential Villa',
          description:
            'A two-story open-plan residence connecting the majlis and main lounge to an inner courtyard garden, finished in honed marble with concealed lighting that shifts with the day.',
          image: '/src/assets/images/project_malqa_villa_1796675632379.jpg',
          alt: 'Private residential villa in Al-Malqa, Riyadh',
        },
        {
          id: 'yasmin',
          location: 'Al-Yasmin, Riyadh',
          category: 'Majlis & Facades',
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
          category: 'Executive Offices',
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

type JsonRecord = Record<string, unknown>;

const isRecord = (value: unknown): value is JsonRecord =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const asString = (value: unknown, fallback: string): string =>
  typeof value === 'string' && value.trim().length > 0 ? value : fallback;

function mergeSingleLocale(
  fallback: LocaleContent,
  raw: JsonRecord,
  lang: Language
): LocaleContent {
  const studioRaw = isRecord(raw.studio) ? raw.studio : {};
  const navRaw = isRecord(raw.nav) ? raw.nav : {};
  const heroRaw = isRecord(raw.hero) ? raw.hero : {};
  const aboutRaw = isRecord(raw.about) ? raw.about : {};
  const projectsRaw = isRecord(raw.projects) ? raw.projects : {};
  const processRaw = isRecord(raw.process) ? raw.process : {};
  const contactRaw = isRecord(raw.contact) ? raw.contact : {};

  const brandName = asString(studioRaw.name, fallback.brandName);
  const brandSubtitle = asString(studioRaw.subtitle, fallback.brandSubtitle);
  const city = asString(studioRaw.city, fallback.studio.city);
  const whatsappNumber = asString(studioRaw.whatsappNumber, fallback.studio.whatsappNumber);
  const whatsappDisplay = asString(studioRaw.whatsappDisplay, fallback.studio.whatsappDisplay);
  const whatsappMessage = asString(studioRaw.whatsappMessage, fallback.studio.whatsappMessage);
  const email = asString(studioRaw.email, fallback.studio.email);

  const heroTitle = asString(heroRaw.title, '');
  const heroLine1 = asString(
    heroRaw.titleLine1,
    heroTitle ? heroTitle : fallback.hero.line1
  );
  const heroLine2 = asString(
    heroRaw.titleLine2,
    heroTitle ? '' : fallback.hero.line2
  );

  const paragraphsRaw = Array.isArray(aboutRaw.paragraphs) ? aboutRaw.paragraphs : null;
  const p1 = asString(paragraphsRaw?.[0], fallback.philosophy.p1);
  const p2 = asString(paragraphsRaw?.[1], fallback.philosophy.p2);

  const statsRaw = Array.isArray(aboutRaw.stats) ? aboutRaw.stats : null;
  const stats: StatItem[] = statsRaw
    ? statsRaw
        .filter(isRecord)
        .map((s, idx) => {
          const fb = fallback.philosophy.stats[idx] ?? fallback.philosophy.stats[0];
          return {
            to: typeof s.to === 'number' && Number.isFinite(s.to) ? s.to : fb.to,
            suffixAr: typeof s.suffixAr === 'string' ? s.suffixAr : fb.suffixAr,
            suffixEn: typeof s.suffixEn === 'string' ? s.suffixEn : fb.suffixEn,
            label: asString(s.label, fb.label),
            offset: typeof s.offset === 'boolean' ? s.offset : idx % 2 === 1,
          };
        })
    : fallback.philosophy.stats;

  const projectItemsRaw = Array.isArray(projectsRaw.items) ? projectsRaw.items : null;
  const projectItems: ProjectItem[] = projectItemsRaw
    ? projectItemsRaw
        .filter(isRecord)
        .map((p, idx) => {
          const fb = fallback.projects.items[idx] ?? fallback.projects.items[0];
          const title = asString(p.title, fb.title);
          const location = asString(p.location, fb.location);
          const rawFullAspect = p.fullAspect;
          const fullAspect: ProjectItem['fullAspect'] =
            rawFullAspect === true || rawFullAspect === 'square' || rawFullAspect === 'natural'
              ? rawFullAspect
              : rawFullAspect === false
              ? false
              : fb.fullAspect;

          return {
            id: asString(p.id, fb?.id ?? `project-${idx + 1}`),
            title,
            location,
            category: asString(p.category, fb?.category ?? ''),
            description: asString(p.description, fb.description),
            image: asString(p.image, fb.image),
            alt: asString(p.alt, `${title} — ${location}`),
            reverseOnDesktop:
              typeof p.reverseOnDesktop === 'boolean' ? p.reverseOnDesktop : idx % 2 === 1,
            fullAspect,
          };
        })
    : fallback.projects.items;

  const stepsRaw = Array.isArray(processRaw.steps) ? processRaw.steps : null;
  const steps: ProcessStep[] = stepsRaw
    ? stepsRaw
        .filter(isRecord)
        .map((st, idx) => {
          const fb = fallback.process.steps[idx] ?? fallback.process.steps[0];
          const itemsArr = Array.isArray(st.items)
            ? st.items.filter((x): x is string => typeof x === 'string' && x.trim().length > 0)
            : fb.items;
          return {
            numeral: asString(st.numeral, fb.numeral),
            title: asString(st.title, fb.title),
            description: asString(st.description, fb.description),
            items: itemsArr.length > 0 ? itemsArr : fb.items,
          };
        })
    : fallback.process.steps;

  const whatsappPrefix = lang === 'ar' ? 'واتساب: ' : 'WhatsApp: ';

  return {
    ...fallback,
    metaTitle: `${brandName} ${brandSubtitle} — ${city}`,
    brandName,
    brandSubtitle,
    studio: {
      whatsappNumber,
      whatsappDisplay,
      whatsappMessage,
      email,
      city,
    },
    nav: {
      philosophy: asString(navRaw.philosophy, fallback.nav.philosophy),
      projects: asString(navRaw.projects, fallback.nav.projects),
      process: asString(navRaw.process, fallback.nav.process),
    },
    bookConsultation: asString(studioRaw.bookConsultation, fallback.bookConsultation),
    hero: {
      ariaLabel: asString(heroRaw.title, `${heroLine1} ${heroLine2}`.trim()),
      line1: heroLine1,
      line2: heroLine2,
      subtitle: asString(heroRaw.subtitle, fallback.hero.subtitle),
      cta: asString(heroRaw.ctaText, fallback.hero.cta),
      videoUrl: asString(heroRaw.videoUrl, fallback.hero.videoUrl),
      posterUrl: asString(heroRaw.posterUrl, fallback.hero.posterUrl),
    },
    philosophy: {
      line1: asString(aboutRaw.line1, fallback.philosophy.line1),
      line2: asString(aboutRaw.line2, fallback.philosophy.line2),
      p1,
      p2,
      stats: stats.length > 0 ? stats : fallback.philosophy.stats,
    },
    projects: {
      heading: asString(projectsRaw.heading, fallback.projects.heading),
      lead: asString(projectsRaw.lead, fallback.projects.lead),
      viewAriaPrefix: fallback.projects.viewAriaPrefix,
      inquiryCtaText: asString(projectsRaw.inquiryCtaText, fallback.projects.inquiryCtaText),
      items: projectItems.length > 0 ? projectItems : fallback.projects.items,
    },
    process: {
      heading: asString(processRaw.heading, fallback.process.heading),
      lead: asString(processRaw.lead, fallback.process.lead),
      tablistAria: fallback.process.tablistAria,
      steps: steps.length > 0 ? steps : fallback.process.steps,
    },
    contact: {
      line1: asString(contactRaw.line1, fallback.contact.line1),
      line2: asString(contactRaw.line2, fallback.contact.line2),
      subtitle: asString(contactRaw.subtitle, fallback.contact.subtitle),
      cta: asString(contactRaw.ctaText, fallback.contact.cta),
    },
    footer: {
      brand: brandName,
      location: `${brandSubtitle}\n${city}`,
      contactTitle: fallback.footer.contactTitle,
      whatsappLabel: `${whatsappPrefix}${whatsappDisplay}`,
      hoursTitle: asString(studioRaw.hoursTitle, fallback.footer.hoursTitle),
      hoursLine1: asString(studioRaw.hoursLine1, fallback.footer.hoursLine1),
      hoursLine2: asString(studioRaw.hoursLine2, fallback.footer.hoursLine2),
      copyright: asString(studioRaw.copyright, fallback.footer.copyright),
    },
  };
}

/**
 * Merges external `/content.json` payload with the static fallback dictionary.
 * Top-level keys map to Arabic (`ar`), while optional `en` object maps to English (`en`).
 */
export function mergeExternalContent(
  base: Record<Language, LocaleContent>,
  rawJson: unknown
): Record<Language, LocaleContent> {
  if (!isRecord(rawJson)) return base;
  const arMerged = mergeSingleLocale(base.ar, rawJson, 'ar');
  const enRaw = isRecord(rawJson.en) ? rawJson.en : null;

  // Inherit shared media/contact technical fields into EN if not specified in enRaw
  const enMerged = enRaw
    ? mergeSingleLocale(base.en, enRaw, 'en')
    : {
        ...base.en,
        studio: {
          ...base.en.studio,
          whatsappNumber: arMerged.studio.whatsappNumber,
          whatsappDisplay: arMerged.studio.whatsappDisplay,
          email: arMerged.studio.email,
        },
        hero: {
          ...base.en.hero,
          videoUrl: arMerged.hero.videoUrl,
          posterUrl: arMerged.hero.posterUrl,
        },
        footer: {
          ...base.en.footer,
          whatsappLabel: `WhatsApp: ${arMerged.studio.whatsappDisplay}`,
        },
      };

  return {
    ar: arMerged,
    en: enMerged,
  };
}
