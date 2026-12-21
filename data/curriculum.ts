export type LessonTranslation = {
  title: string;
};

export type Lesson = {
  id: string;
  trackId: number;
  slug: string;
  title: string;
  companies: string[];
  concepts: string[];
  syllabus: string;
  published: boolean;
  readingTime?: string;
  youtubeId?: string;
  translations?: {
    ru?: LessonTranslation;
    en?: LessonTranslation;
  };
};

export type TrackTranslation = {
  title: string;
  description: string;
};

export type Track = {
  id: number;
  titleUz: string;
  subtitleEn: string;
  lessons: Lesson[];
  translations?: {
    ru?: TrackTranslation;
    en?: TrackTranslation;
  };
};

export function getLessonTitle(lesson: Lesson, language: "uz" | "ru" | "en"): string {
  if (language === "uz") return lesson.title;
  return lesson.translations?.[language]?.title ?? lesson.title;
}

export function getTrackTitle(track: Track, language: "uz" | "ru" | "en"): string {
  if (language === "uz") return track.titleUz;
  return track.translations?.[language]?.title ?? track.titleUz;
}

export function getTrackDescription(track: Track, language: "uz" | "ru" | "en"): string {
  if (language === "uz") return track.subtitleEn;
  return track.translations?.[language]?.description ?? track.subtitleEn;
}

export const tracks: Track[] = [
  {
    id: 1,
    titleUz: "Biznes va uning muhiti",
    subtitleEn: "Biznes va uning muhiti",
    translations: {
      ru: {
        title: "Бизнес и его среда",
        description: "Добавленная стоимость, бизнес-модели, поиск клиентов и правовые формы",
      },
      en: {
        title: "Business and its Environment",
        description: "Added value, business models, customer discovery, and legal structures",
      },
    },
    lessons: [
      {
        id: "1.1",
        trackId: 1,
        slug: "added-value",
        title:
          "Oddiy qandolatxona 5 000 so‘mlik unni qanday qilib 25 000 so‘mlik tortga aylantiradi?",
        companies: ["Local Bakery", "Apple", "Oqtepa Lavash", "Safia", "Tezbor"],
        concepts: ["Added Value", "Revenue", "Cost of Sales", "Gross Profit"],
        syllabus: "Cambridge 9609 1.1.3 / IB 1.1",
        published: true,
        readingTime: "4 daqiqa",
        translations: {
          ru: {
            title: "Как обычная кондитерская превращает муку за 5 000 сум в торт за 25 000 сум?",
          },
          en: {
            title: "How does an ordinary bakery turn 5,000 UZS of flour into a 25,000 UZS cake?",
          },
        },
      },
      {
        id: "1.2",
        trackId: 1,
        slug: "business-models",
        title:
          "4 Pul Dvigateli: Korzinka, Netflix va Yandex Go aslida qanday pul topadi?",
        companies: ["Korzinka", "Netflix", "Yandex Go", "Uzum", "Express24", "MyTaxi", "Amazon", "YouTube"],
        concepts: [
          "Business Models",
          "Subscription",
          "Marketplace Platform",
          "Network Effects",
        ],
        syllabus: "Cambridge 1.1 / IB 1.1",
        published: true,
        readingTime: "4 daqiqa",
        translations: {
          ru: {
            title: "4 денежных двигателя: как на самом деле зарабатывают Korzinka, Netflix и Yandex Go?",
          },
          en: {
            title: "4 Money Engines: how do Korzinka, Netflix, and Yandex Go actually make money?",
          },
        },
      },
      {
        id: "1.3",
        trackId: 1,
        slug: "customer-discovery",
        title: "Jamg‘armangizni yo‘qotmasdan g‘oyani qanday sinash mumkin?",
        companies: ["Oqtepa Lavash", "Zappos"],
        concepts: [
          "Customer Discovery",
          "Mom Test",
          "Minimum Viable Product (MVP)",
          "Build-Measure-Learn",
        ],
        syllabus: "Lean Startup / YC",
        published: true,
        readingTime: "4 daqiqa",
        translations: {
          ru: {
            title: "Как проверить идею, не потеряв все сбережения?",
          },
          en: {
            title: "How can you test an idea without losing your savings?",
          },
        },
      },
      {
        id: "1.4",
        trackId: 1,
        slug: "stakeholders-objectives",
        title: "Biznes yashab qolishi uchun kimlar yutishi kerak?",
        companies: ["Korzinka"],
        concepts: [
          "SMART Objectives",
          "Mission & Vision",
          "Stakeholder Conflict",
        ],
        syllabus: "Cambridge 1.4-1.5 / IB 1.3-1.4",
        published: true,
        readingTime: "4 daqiqa",
        translations: {
          ru: {
            title: "Кто должен выигрывать, чтобы бизнес выжил?",
          },
          en: {
            title: "Who needs to win for a business to survive?",
          },
        },
      },
      {
        id: "1.5",
        trackId: 1,
        slug: "legal-structures",
        title: "Rasmiylashtirish: Qachon YaTT va qachon MChJ ochish kerak?",
        companies: ["Artel", "Payme"],
        concepts: [
          "Legal Structures (YaTT, MChJ, AJ)",
          "Limited Liability",
          "Social Enterprise",
        ],
        syllabus: "Cambridge 1.2 / IB 1.2",
        published: true,
        readingTime: "4 daqiqa",
        translations: {
          ru: {
            title: "Оформление бизнеса: когда открывать ИП, а когда ООО?",
          },
          en: {
            title: "Getting legal: when should you register as a sole proprietor vs. an LLC?",
          },
        },
      },
    ],
  },
  {
    id: 2,
    titleUz: "Pul va Omon Qolish Matematikasi",
    subtitleEn: "Omon qolish matematikasi",
    translations: {
      ru: {
        title: "Деньги и математика выживания",
        description: "Денежный поток, точка безубыточности, финансовая отчётность и источники финансирования",
      },
      en: {
        title: "Money and the Math of Survival",
        description: "Cash flow, break-even point, reading financial statements, and sources of finance",
      },
    },
    lessons: [
      {
        id: "2.1",
        trackId: 2,
        slug: "cash-flow-vs-profit",
        title: "Nega gavjum Toshkent kafesi ham bankrot bo‘lishi mumkin?",
        companies: ["Korzinka"],
        concepts: [
          "Cash Flow vs. Profit",
          "Working Capital Cycle",
          "Overtrading",
        ],
        syllabus: "Cambridge AS Topic 5 / IB 3.7",
        published: true,
        readingTime: "4 daqiqa",
        translations: {
          ru: { title: "Почему даже многолюдное кафе в Ташкенте может обанкротиться?" },
          en: { title: "Why can even a packed Tashkent café go bankrupt?" },
        },
      },
      {
        id: "2.2",
        trackId: 2,
        slug: "break-even-point",
        title:
          "Har bir sotuvchi birinchi navbatda bilishi shart bo‘lgan sehrli raqam",
        companies: ["Uzum Tezkor", "Uzum", "Express24", "Tezbor"],
        concepts: [
          "Fixed vs. Variable Costs",
          "Contribution per Unit",
          "Break-Even Point",
          "Margin of Safety",
        ],
        syllabus: "Cambridge Topic 5 / IB 3.3",
        published: true,
        readingTime: "4 daqiqa",
        translations: {
          ru: { title: "Волшебное число, которое каждый продавец обязан знать в первую очередь" },
          en: { title: "The magic number every seller needs to know first" },
        },
      },
      {
        id: "2.3",
        trackId: 2,
        slug: "reading-financial-statements",
        title:
          "Istalgan kompaniyaning 2 ta maxfiy hisobotini 3 daqiqada o‘qish",
        companies: ["Payme", "Click", "Uzum"],
        concepts: [
          "Income Statement (2-shakl)",
          "Balance Sheet (1-shakl)",
          "Profit Margins",
          "Liquidity & ROCE",
        ],
        syllabus: "Cambridge 10.1-10.2 / IB 3.4-3.6",
        published: true,
        readingTime: "4 daqiqa",
        translations: {
          ru: { title: "Как прочитать 2 секретных отчёта любой компании за 3 минуты" },
          en: { title: "How to read any company's 2 secret reports in 3 minutes" },
        },
      },
      {
        id: "2.4",
        trackId: 2,
        slug: "vanity-vs-actionable-metrics",
        title: "Nega ilova yuklanishlar soni aldaydi?",
        companies: ["Uzum Market", "Telegram", "YouTube"],
        concepts: [
          "Vanity vs. Actionable Metrics",
          "Paid/Viral/Sticky Growth Engines",
          "Pivoting",
        ],
        syllabus: "Lean Startup",
        published: true,
        readingTime: "4 daqiqa",
        translations: {
          ru: { title: "Почему число загрузок приложения вводит в заблуждение?" },
          en: { title: "Why does app download count lie to you?" },
        },
      },
      {
        id: "2.5",
        trackId: 2,
        slug: "sources-of-finance",
        title:
          "Yangi filial ochishmi yoki pulni muqobil loyiha / ko‘chmas mulkka tikishmi?",
        companies: ["Uzum Nasiya", "Korzinka", "Murad Buildings"],
        concepts: [
          "Sources of Finance",
          "Opportunity Cost",
          "Payback Period",
          "ARR & NPV",
        ],
        syllabus: "Cambridge 1.1.2, 5.2, 10.3 / IB 3.2, 3.8",
        published: true,
        readingTime: "4 daqiqa",
        translations: {
          ru: { title: "Открыть новый филиал или вложить деньги в альтернативный проект / недвижимость?" },
          en: { title: "Open a new branch, or put the money into an alternative project / real estate?" },
        },
      },
    ],
  },
  {
    id: 3,
    titleUz: "Mijoz Topish va Narx Sirlari",
    subtitleEn: "Mijozlar va narx siyosati",
    translations: {
      ru: {
        title: "Поиск клиентов и секреты ценообразования",
        description: "Исследование рынка, стратегии ценообразования, каналы сбыта и жизненный цикл продукта",
      },
      en: {
        title: "Finding Customers and Pricing Secrets",
        description: "Market research, pricing strategy, distribution channels, and the product life cycle",
      },
    },
    lessons: [
      {
        id: "3.1",
        trackId: 3,
        slug: "market-research-ped",
        title:
          "Nega mijozlar so‘rovnomada boshqa gap aytib, kassada boshqa ish qiladi?",
        companies: ["Korzinka"],
        concepts: [
          "Market Research",
          "Sampling Bias",
          "Price Elasticity of Demand (PED)",
        ],
        syllabus: "Cambridge 3.1-3.2 / IB 4.3-4.4",
        published: true,
        translations: {
          ru: { title: "Почему клиенты говорят одно в опросе, а делают другое на кассе?" },
          en: { title: "Why do customers say one thing in a survey and do another at the till?" },
        },
      },
      {
        id: "3.2",
        trackId: 3,
        slug: "pricing-strategy",
        title: "Kompaniyalar narxni taxmin qilish o‘rniga qanday belgilaydi?",
        companies: ["Payme", "Yandex Go", "Uzum", "Apple", "MyTaxi", "Murad Buildings"],
        concepts: [
          "STP & Positioning",
          "Perceptual Maps",
          "Value-Based Pricing",
          "Dynamic Pricing",
        ],
        syllabus: "Cambridge Topic 3, 8.2 / IB 4.5",
        published: true,
        translations: {
          ru: { title: "Как компании на самом деле устанавливают цену — вместо того чтобы угадывать?" },
          en: { title: "How do companies actually set a price, instead of just guessing?" },
        },
      },
      {
        id: "3.3",
        trackId: 3,
        slug: "distribution-channels",
        title: "Birinchi 100 ta to‘lovchi mijoz qayerdan keladi?",
        companies: ["Uzum", "Korzinka", "Express24", "Telegram", "Tezbor"],
        concepts: [
          "Distribution Channels",
          "Omnichannel",
          "Unscalable Early Sales",
        ],
        syllabus: "YC / Cambridge 3.3",
        published: true,
        translations: {
          ru: { title: "Откуда берутся первые 100 платящих клиентов?" },
          en: { title: "Where do the first 100 paying customers come from?" },
        },
      },
      {
        id: "3.4",
        trackId: 3,
        slug: "product-market-fit",
        title: "Nega kuchsiz mahsulotga reklama sotib olish kompaniyani o‘ldiradi?",
        companies: ["Payme", "Oqtepa Lavash", "Bellissimo"],
        concepts: [
          "Product-Market Fit",
          "Retention Cohorts",
          "CAC vs. LTV",
          "North Star Metric",
        ],
        syllabus: "YC Growth",
        published: true,
        translations: {
          ru: { title: "Почему покупка рекламы для слабого продукта убивает компанию?" },
          en: { title: "Why does buying ads for a weak product kill the company?" },
        },
      },
      {
        id: "3.5",
        trackId: 3,
        slug: "product-life-cycle",
        title: "Mahsulot eskirganda brendlar qanday tirik qoladi?",
        companies: ["Telegram", "Artel", "Korzinka", "McDonald's", "Nokia"],
        concepts: [
          "Product Life Cycle (PLC)",
          "BCG Matrix",
          "Glocalisation",
        ],
        syllabus: "Cambridge Topic 3, 8.2 / IB 4.2, 4.5",
        published: true,
        translations: {
          ru: { title: "Как бренды выживают, когда их продукт устаревает?" },
          en: { title: "How do brands survive once their product gets old?" },
        },
      },
    ],
  },
  {
    id: 4,
    titleUz: "Tizim va Masshtab",
    subtitleEn: "Tizim va masshtab",
    translations: {
      ru: {
        title: "Системы и масштаб",
        description: "Узкие места в операциях, управление запасами, качество, структура и мотивация",
      },
      en: {
        title: "Systems and Scale",
        description: "Operational bottlenecks, inventory management, quality, structure, and motivation",
      },
    },
    lessons: [
      {
        id: "4.1",
        trackId: 4,
        slug: "operations-bottlenecks",
        title: "Nega bitta sekin kassir 20 daqiqalik navbat paydo qiladi?",
        companies: ["Oqtepa Lavash", "Evos", "Safia", "Bellissimo", "McDonald's", "Murad Buildings"],
        concepts: [
          "Production Methods",
          "Capacity Utilisation",
          "Operations Bottlenecks",
          "Critical Path Analysis",
        ],
        syllabus: "Wharton Ops / Cambridge 4.1, Topic 9 / IB 5.2, 5.6",
        published: true,
      },
      {
        id: "4.2",
        trackId: 4,
        slug: "inventory-jit",
        title: "Tovarni omborda ushlash kerakmi yoki hamkorlar yetkazib bersinmi?",
        companies: ["Uzum Market", "Toyota", "Oqtepa Lavash", "Express24"],
        concepts: [
          "Inventory Management",
          "Just-in-Time (JIT)",
          "Outsourcing",
          "Vertical Integration",
        ],
        syllabus: "Cambridge 4.2-4.3 / IB 5.3",
        published: true,
      },
      {
        id: "4.3",
        trackId: 4,
        slug: "quality-management",
        title: "100 ta filialda sifatni qanday bir xil ushlab turish mumkin?",
        companies: ["Artel", "Oqtepa Lavash", "Evos", "Safia", "Bellissimo", "Toyota", "McDonald's"],
        concepts: [
          "Quality Control (QC) vs. Quality Assurance (QA)",
          "TQM",
          "Kaizen",
          "R&D",
        ],
        syllabus: "Cambridge Topic 9 / IB 5.3, 5.8",
        published: true,
      },
      {
        id: "4.4",
        trackId: 4,
        slug: "organisational-structure",
        title: "Qachon ko‘proq odam yollash kompaniyani sekinlashtiradi?",
        companies: ["Artel", "Korzinka", "Amazon"],
        concepts: [
          "Organisational Structure (Tall vs. Flat)",
          "Span of Control",
          "Delegation",
          "Delayering",
        ],
        syllabus: "Cambridge Topic 2, 7 / IB 2.1-2.2",
        published: true,
      },
      {
        id: "4.5",
        trackId: 4,
        slug: "motivation-theory",
        title: "Nega oylik oshishi 60 kundan keyin motivatsiya bermay qo‘yadi?",
        companies: ["Artel"],
        concepts: [
          "Maslow",
          "Herzberg Two-Factor Theory",
          "Financial vs. Non-Financial Incentives",
          "Leadership Styles",
        ],
        syllabus: "Cambridge Topic 2, 7 / IB 2.3-2.5",
        published: true,
      },
    ],
  },
  {
    id: 5,
    titleUz: "Raqobat va Katta Strategiya",
    subtitleEn: "Raqobat va strategiya",
    translations: {
      ru: {
        title: "Конкуренция и большая стратегия",
        description: "Пять сил Портера, конкурентные преимущества, матрица Ансоффа, PESTLE и стратегия CEO",
      },
      en: {
        title: "Competition and Grand Strategy",
        description: "Porter's Five Forces, competitive moats, the Ansoff Matrix, PESTLE, and CEO-level strategy",
      },
    },
    lessons: [
      {
        id: "5.1",
        trackId: 5,
        slug: "five-forces-swot",
        title: "Nega supermarketlar qiynaladi, tor yo‘nalishlar (niche) esa gullaydi?",
        companies: ["Korzinka Mahalla", "Evos", "Havas", "MyTaxi"],
        concepts: [
          "Porter's Five Forces",
          "Porter's Generic Strategies",
          "SWOT Analysis",
        ],
        syllabus: "Cambridge 6.1-6.2 / IB Toolkit",
        published: true,
      },
      {
        id: "5.2",
        trackId: 5,
        slug: "competitive-moats",
        title: "Raqobatchilar sizdan nusxa ko‘chirishini to‘xtatadigan 7 ta ustunlik",
        companies: ["Uzum", "Netflix", "Apple", "Korzinka", "Telegram", "Toyota", "Amazon", "YouTube"],
        concepts: ["Competitive Moats (7 Powers)"],
        syllabus: "Acquired / Helmer",
        published: true,
      },
      {
        id: "5.3",
        trackId: 5,
        slug: "ansoff-matrix",
        title:
          "Qoidalar bir kechada o‘zgarganda qurish, sotib olish yoki yo‘nalishni o‘zgartirish",
        companies: ["Click", "Payme", "Uzum"],
        concepts: [
          "Ansoff Matrix",
          "Mergers & Joint Ventures",
          "Force Field Analysis",
          "Decision Trees",
        ],
        syllabus: "Cambridge 1.3.3, 6.2 / IB 1.5, Toolkit",
        published: true,
      },
      {
        id: "5.4",
        trackId: 5,
        slug: "pestle-analysis",
        title: "Dollar kursi va inflyatsiya kompaniya foydasini qanday qayta yozadi?",
        companies: ["Artel"],
        concepts: [
          "PESTLE Analysis",
          "Exchange Rate Appreciation/Depreciation",
          "Inflation",
          "Crisis Management",
        ],
        syllabus: "Cambridge 6.1-6.2 / IB 1.6, 5.7",
        published: true,
      },
      {
        id: "5.5",
        trackId: 5,
        slug: "ceo-capstone",
        title: "Yakuniy CEO Sinovi: Muammoli biznesni qutqaring",
        companies: ["Integrated Capstone"],
        concepts: ["Full Synthesis across Finance, Marketing, Operations & Strategy"],
        syllabus: "Cambridge AO1-AO4 / IB Paper 3",
        published: true,
      },
    ],
  },
];

export const allLessons: Lesson[] = tracks.flatMap((t) => t.lessons);

export function getLessonBySlug(trackId: number, slug: string): Lesson | undefined {
  return allLessons.find((l) => l.trackId === trackId && l.slug === slug);
}

export function getTrack(trackId: number): Track | undefined {
  return tracks.find((t) => t.id === trackId);
}

export function getNextLesson(lesson: Lesson): Lesson | undefined {
  const idx = allLessons.findIndex((l) => l.id === lesson.id);
  return allLessons[idx + 1];
}

export function totalLessons(): number {
  return allLessons.length;
}

export function getTrackQuizHref(trackId: number): string {
  const track = getTrack(trackId);
  if (!track || track.lessons.length === 0) return "/library";
  const lastLesson = track.lessons[track.lessons.length - 1];
  return `/bekat-${trackId}/${lastLesson.slug}`;
}
