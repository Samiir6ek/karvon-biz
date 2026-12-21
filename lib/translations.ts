export const SUPPORTED_LANGUAGES = ["uz", "ru", "en"] as const;
export type Language = (typeof SUPPORTED_LANGUAGES)[number];

export type TranslationDict = {
  nav: {
    lessons: string;
    stories: string;
    tools: string;
    glossary: string;
    videos: string;
    videosBadge: string;
    telegram: string;
    openMenu: string;
  };
  footer: {
    rights: string;
    newsletterTitleFooter: string;
    newsletterDescription: string;
  };
  home: {
    heroPill: string;
    heroTitle: string;
    heroDescription: string;
    ctaStartLessons: string;
    ctaJoinTelegram: string;
    missionPill: string;
    missionTitle: string;
    missionBody: string;
    storiesCardTitle: string;
    storiesCardDescription: string;
  };
  calculators: {
    addedValue: {
      inputCost: string;
      packaging: string;
      sellingPrice: string;
      addedValue: string;
      grossProfit: string;
      revenue: string;
      cost: string;
      netProfit: string;
      feedbackLoss: string;
      feedbackLowMargin: string;
      feedbackGoodBalance: string;
      feedbackExcellent: string;
    };
    breakEven: {
      rent: string;
      salaries: string;
      sellingPrice: string;
      variableCost: string;
      monthlyBreakEven: string;
      dailyBreakEven: string;
      units: string;
      fixedCosts: string;
      breakEvenRevenue: string;
      feedbackImpossible: string;
      feedbackTemplate: (contribution: string, units: string) => string;
    };
    opportunityCost: {
      investment: string;
      ventureReturn: string;
      benchmarkRate: string;
      ventureProfit: string;
      benchmarkProfit: string;
      newVenture: string;
      benchmark: string;
      feedbackBenchmarkBetter: (amount: string) => string;
      feedbackVentureBetter: (amount: string) => string;
    };
  };
  quiz: {
    passedTitle: string;
    viewCertificate: string;
    retakeQuiz: string;
    failedPrefix: string;
    retry: string;
    nextQuestion: string;
    seeResult: string;
  };
  glossary: {
    heading: string;
    description: string;
    searchPlaceholder: string;
    all: string;
    noResults: string;
  };
  lessonFallback: {
    badge: string;
  };
};

export const translations: Record<Language, TranslationDict> = {
  uz: {
    nav: {
      lessons: "Darslar",
      stories: "Hafta Hikoyasi",
      tools: "Kalkulyatorlar",
      glossary: "Lug‘at",
      videos: "Video Darslar",
      videosBadge: "TEZ KUNDA",
      telegram: "Telegram",
      openMenu: "Menyuni ochish",
    },
    footer: {
      rights: "Barcha huquqlar himoyalangan.",
      newsletterTitleFooter: "Yangiliklardan xabardor bo‘ling",
      newsletterDescription:
        "Yangi darslar va foydali maqolalar haqida birinchilardan bo‘lib bilib oling.",
    },
    home: {
      heroPill: "Cambridge A-Level 9609 & IB Business • O‘zbek tilida",
      heroTitle: "Xalqaro biznes ta’limi — har bir o‘zbek o‘quvchisi uchun.",
      heroDescription:
        "Cambridge A-Level va IB standartlari asosidagi darslar hamda Oqtepa Lavash, Uzum, Korzinka va Apple kabi real kompaniyalar tahlili orqali biznes sohasini noldan kashf eting.",
      ctaStartLessons: "Darslarni boshlash",
      ctaJoinTelegram: "Telegram kanalga qo‘shilish",
      missionPill: "BIZNING MAQSADIMIZ",
      missionTitle:
        "Biznes va menejment sohasini O‘zbekistonning har bir o‘quvchisi uchun ochiq qilish.",
      missionBody:
        "Karvon — qayerda yashashingizdan qat’i nazar, xalqaro darajadagi biznes bilimlari va real bozor tahlillarini barcha o‘quvchilarga bepul yetkazish uchun yaratilgan ta’lim platformasi.",
      storiesCardTitle: "Hafta Hikoyasi",
      storiesCardDescription:
        "Har hafta bitta real kompaniyaning qanday qurilgani, inqirozlari va biznes modeli haqida chuqur tahlil.",
    },
    calculators: {
      addedValue: {
        inputCost: "Xomashyo narxi (Input Cost)",
        packaging: "Qadoqlash (Packaging)",
        sellingPrice: "Sotish narxi (Selling Price)",
        addedValue: "Added Value",
        grossProfit: "Gross Profit",
        revenue: "Daromad",
        cost: "Xarajat",
        netProfit: "Sof foyda",
        feedbackLoss: "Diqqat: xarajatlar sotish narxidan oshib ketdi — zarar ko‘rmoqdasiz.",
        feedbackLowMargin:
          "Marjangiz past — brending yoki tezlik orqali qo‘shilgan qiymatni oshirishga harakat qiling.",
        feedbackGoodBalance: "Yaxshi balans — qo‘shilgan qiymatingiz sog‘lom darajada.",
        feedbackExcellent:
          "Ajoyib! Siz xomashyoni juda yuqori qiymatga aylantirdingiz — Apple darajasidagi marja.",
      },
      breakEven: {
        rent: "Oylik ijara (Rent)",
        salaries: "Oylik maoshlar (Fixed Salaries)",
        sellingPrice: "Sotish narxi (birlik uchun)",
        variableCost: "O‘zgaruvchan xarajat (birlik uchun)",
        monthlyBreakEven: "Oylik zararsizlik",
        dailyBreakEven: "Kunlik zararsizlik",
        units: "dona",
        fixedCosts: "Doimiy xarajat (Fixed)",
        breakEvenRevenue: "Zararsizlik daromadi",
        feedbackImpossible:
          "Diqqat: sotish narxi o‘zgaruvchan xarajatdan past — hech qachon zararsizlikka chiqa olmaysiz.",
        feedbackTemplate: (contribution: string, units: string) =>
          `Har bir dona sotilganda ${contribution} so‘m contribution to‘planadi. Doimiy xarajatlarni qoplash uchun oyiga kamida ${units} dona sotishingiz kerak.`,
      },
      opportunityCost: {
        investment: "Sarmoya miqdori",
        ventureReturn: "Yangi loyihadan kutilgan yillik daromad",
        benchmarkRate: "Muqobil benchmark (ko‘chmas mulk ijarasi / ulgurji ulush)",
        ventureProfit: "Loyihadan foyda",
        benchmarkProfit: "Benchmark foyda",
        newVenture: "Yangi loyiha",
        benchmark: "Benchmark",
        feedbackBenchmarkBetter: (amount: string) =>
          `Muqobil imkoniyat qiymati: ${amount} so‘m — benchmarkka sarmoya qo‘yish ko‘proq foyda keltirardi.`,
        feedbackVentureBetter: (amount: string) =>
          `Yangi loyiha benchmarkdan ${amount} so‘mga ko‘proq foyda keltiradi — sarmoya oqlanadi.`,
      },
    },
    quiz: {
      passedTitle: "Tabriklaymiz! Siz sinovdan o‘tdingiz — sertifikat endi ochiq.",
      viewCertificate: "Sertifikatni ko‘rish",
      retakeQuiz: "Sinovni qayta topshirish",
      failedPrefix: "dan kam ball — sertifikat uchun qaytadan urinib ko‘ring. Xato javoblar:",
      retry: "Qayta urinish",
      nextQuestion: "Keyingi savol",
      seeResult: "Natijani ko‘rish",
    },
    glossary: {
      heading: "Biznes Lug‘ati",
      description:
        "Ingliz tilidagi Cambridge/IB atamalari — o‘zbek tilidagi tushuntirish va rasmiy ta’rif bilan.",
      searchPlaceholder: "Atama qidirish...",
      all: "Barchasi",
      noResults: "Hech narsa topilmadi.",
    },
    lessonFallback: {
      badge: "Bu dars hozircha faqat o‘zbek tilida mavjud.",
    },
  },
  ru: {
    nav: {
      lessons: "Уроки",
      stories: "История недели",
      tools: "Калькуляторы",
      glossary: "Словарь",
      videos: "Видеоуроки",
      videosBadge: "СКОРО",
      telegram: "Telegram",
      openMenu: "Открыть меню",
    },
    footer: {
      rights: "Все права защищены.",
      newsletterTitleFooter: "Будьте в курсе новостей",
      newsletterDescription:
        "Узнавайте первыми о новых уроках и полезных статьях.",
    },
    home: {
      heroPill: "Cambridge A-Level 9609 и IB Business • на узбекском языке",
      heroTitle: "Международное бизнес-образование — для каждого узбекского школьника.",
      heroDescription:
        "Изучайте бизнес с нуля через уроки на основе стандартов Cambridge A-Level и IB, а также разборы реальных компаний — Oqtepa Lavash, Uzum, Korzinka и Apple.",
      ctaStartLessons: "Начать уроки",
      ctaJoinTelegram: "Вступить в Telegram-канал",
      missionPill: "НАША МИССИЯ",
      missionTitle:
        "Сделать бизнес и менеджмент доступными для каждого учащегося в Узбекистане.",
      missionBody:
        "Karvon — образовательная платформа, созданная для того, чтобы бесплатно донести до всех учащихся, независимо от места проживания, знания о бизнесе международного уровня и анализ реальных рынков.",
      storiesCardTitle: "История недели",
      storiesCardDescription:
        "Каждую неделю — глубокий разбор того, как построена одна реальная компания, через какие кризисы она прошла и какова её бизнес-модель.",
    },
    calculators: {
      addedValue: {
        inputCost: "Стоимость сырья (Input Cost)",
        packaging: "Упаковка (Packaging)",
        sellingPrice: "Цена продажи (Selling Price)",
        addedValue: "Добавленная стоимость",
        grossProfit: "Валовая прибыль",
        revenue: "Выручка",
        cost: "Расходы",
        netProfit: "Чистая прибыль",
        feedbackLoss: "Внимание: расходы превысили цену продажи — вы несёте убытки.",
        feedbackLowMargin:
          "Ваша маржа низкая — постарайтесь повысить добавленную стоимость за счёт бренда или скорости.",
        feedbackGoodBalance: "Хороший баланс — ваша добавленная стоимость на здоровом уровне.",
        feedbackExcellent:
          "Отлично! Вы превратили сырьё в продукт с очень высокой ценностью — маржа на уровне Apple.",
      },
      breakEven: {
        rent: "Ежемесячная аренда (Rent)",
        salaries: "Ежемесячные оклады (Fixed Salaries)",
        sellingPrice: "Цена продажи (за единицу)",
        variableCost: "Переменные затраты (за единицу)",
        monthlyBreakEven: "Точка безубыточности в месяц",
        dailyBreakEven: "Точка безубыточности в день",
        units: "шт.",
        fixedCosts: "Постоянные затраты (Fixed)",
        breakEvenRevenue: "Выручка на точке безубыточности",
        feedbackImpossible:
          "Внимание: цена продажи ниже переменных затрат — вы никогда не выйдете на безубыточность.",
        feedbackTemplate: (contribution: string, units: string) =>
          `С каждой проданной единицы накапливается вклад в размере ${contribution} сум. Чтобы покрыть постоянные затраты, нужно продавать минимум ${units} шт. в месяц.`,
      },
      opportunityCost: {
        investment: "Сумма инвестиций",
        ventureReturn: "Ожидаемая годовая доходность нового проекта",
        benchmarkRate: "Альтернативный бенчмарк (аренда недвижимости / доля в опте)",
        ventureProfit: "Прибыль от проекта",
        benchmarkProfit: "Прибыль по бенчмарку",
        newVenture: "Новый проект",
        benchmark: "Бенчмарк",
        feedbackBenchmarkBetter: (amount: string) =>
          `Альтернативная стоимость: ${amount} сум — инвестиции в бенчмарк принесли бы больше прибыли.`,
        feedbackVentureBetter: (amount: string) =>
          `Новый проект приносит на ${amount} сум больше прибыли, чем бенчмарк — инвестиция оправдана.`,
      },
    },
    quiz: {
      passedTitle: "Поздравляем! Вы прошли тест — сертификат теперь доступен.",
      viewCertificate: "Посмотреть сертификат",
      retakeQuiz: "Пройти тест заново",
      failedPrefix: "— результат ниже проходного балла. Попробуйте ещё раз. Ошибки:",
      retry: "Попробовать снова",
      nextQuestion: "Следующий вопрос",
      seeResult: "Посмотреть результат",
    },
    glossary: {
      heading: "Словарь бизнес-терминов",
      description:
        "Термины Cambridge/IB на английском языке — с объяснением на узбекском и официальным определением.",
      searchPlaceholder: "Поиск термина...",
      all: "Все",
      noResults: "Ничего не найдено.",
    },
    lessonFallback: {
      badge: "Этот урок пока доступен только на узбекском языке.",
    },
  },
  en: {
    nav: {
      lessons: "Lessons",
      stories: "Story of the Week",
      tools: "Calculators",
      glossary: "Glossary",
      videos: "Video Lessons",
      videosBadge: "COMING SOON",
      telegram: "Telegram",
      openMenu: "Open menu",
    },
    footer: {
      rights: "All rights reserved.",
      newsletterTitleFooter: "Stay up to date",
      newsletterDescription: "Be the first to know about new lessons and useful articles.",
    },
    home: {
      heroPill: "Cambridge A-Level 9609 & IB Business • In Uzbek",
      heroTitle: "International business education — for every Uzbek student.",
      heroDescription:
        "Discover business from the ground up through lessons built on Cambridge A-Level and IB standards, plus real case studies of companies like Oqtepa Lavash, Uzum, Korzinka, and Apple.",
      ctaStartLessons: "Start learning",
      ctaJoinTelegram: "Join our Telegram channel",
      missionPill: "OUR MISSION",
      missionTitle: "Opening up business and management to every student in Uzbekistan.",
      missionBody:
        "Karvon is an education platform built to deliver international-level business knowledge and real market analysis to every student, for free, no matter where they live.",
      storiesCardTitle: "Story of the Week",
      storiesCardDescription:
        "Every week, a deep dive into how one real company was built, the crises it faced, and its business model.",
    },
    calculators: {
      addedValue: {
        inputCost: "Input cost",
        packaging: "Packaging",
        sellingPrice: "Selling price",
        addedValue: "Added Value",
        grossProfit: "Gross Profit",
        revenue: "Revenue",
        cost: "Cost",
        netProfit: "Net profit",
        feedbackLoss: "Warning: costs exceed the selling price — you're making a loss.",
        feedbackLowMargin:
          "Your margin is low — try increasing added value through branding or speed.",
        feedbackGoodBalance: "Good balance — your added value is at a healthy level.",
        feedbackExcellent:
          "Excellent! You've turned raw materials into very high value — an Apple-level margin.",
      },
      breakEven: {
        rent: "Monthly rent",
        salaries: "Monthly fixed salaries",
        sellingPrice: "Selling price (per unit)",
        variableCost: "Variable cost (per unit)",
        monthlyBreakEven: "Monthly break-even",
        dailyBreakEven: "Daily break-even",
        units: "units",
        fixedCosts: "Fixed costs",
        breakEvenRevenue: "Break-even revenue",
        feedbackImpossible:
          "Warning: the selling price is below the variable cost — you can never reach break-even.",
        feedbackTemplate: (contribution: string, units: string) =>
          `Each unit sold contributes ${contribution} UZS. To cover fixed costs you need to sell at least ${units} units per month.`,
      },
      opportunityCost: {
        investment: "Investment amount",
        ventureReturn: "Expected annual return from the new venture",
        benchmarkRate: "Alternative benchmark (real estate rent / wholesale stake)",
        ventureProfit: "Venture profit",
        benchmarkProfit: "Benchmark profit",
        newVenture: "New venture",
        benchmark: "Benchmark",
        feedbackBenchmarkBetter: (amount: string) =>
          `Opportunity cost: ${amount} UZS — investing in the benchmark would have been more profitable.`,
        feedbackVentureBetter: (amount: string) =>
          `The new venture earns ${amount} UZS more than the benchmark — the investment pays off.`,
      },
    },
    quiz: {
      passedTitle: "Congratulations! You passed the quiz — your certificate is now unlocked.",
      viewCertificate: "View certificate",
      retakeQuiz: "Retake the quiz",
      failedPrefix: "— below the passing score. Try again. Incorrect answers:",
      retry: "Try again",
      nextQuestion: "Next question",
      seeResult: "See result",
    },
    glossary: {
      heading: "Business Glossary",
      description:
        "Cambridge/IB terms in English — with a plain-language explanation and the official definition.",
      searchPlaceholder: "Search a term...",
      all: "All",
      noResults: "Nothing found.",
    },
    lessonFallback: {
      badge: "This lesson is currently available in Uzbek only.",
    },
  },
};
