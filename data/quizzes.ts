export type QuizQuestion = {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type QuizTranslation = {
  title: string;
  questions: { prompt: string; options: string[]; explanation: string }[];
};

export type Quiz = {
  trackId: number;
  title: string;
  questions: QuizQuestion[];
  translations?: {
    ru?: QuizTranslation;
    en?: QuizTranslation;
  };
};

export const quizzes: Quiz[] = [
  {
    trackId: 1,
    title: "1-Bekat Sinovi — Biznes va uning muhiti",
    questions: [
      {
        prompt:
          "Qandolatxona 8 000 so‘mlik xomashyo (un, tuxum, shakar) ishlatib, tortni 30 000 so‘mga sotdi. Do‘kon ijarasi va ishchi haqi esa har bir tortga 7 000 so‘mdan to‘g‘ri keladi. Added Value (Qo‘shilgan qiymat) nechaga teng?",
        options: ["22 000 so‘m", "15 000 so‘m", "30 000 so‘m", "8 000 so‘m"],
        correctIndex: 0,
        explanation:
          "Added Value = Sotuv narxi – Sotib olingan xomashyo narxi = 30 000 – 8 000 = 22 000 so‘m. Ijara va ishchi haqi (7 000 so‘m) bu formuladan ayirilmaydi — shuning uchun Added Value ≠ Sof foyda!",
      },
      {
        prompt: "Yandex Go va Uzum Market aslida qaysi pul dvigateliga asoslangan?",
        options: [
          "Obuna modeli (Subscription)",
          "Tannarx + ustama (Cost-Plus)",
          "Vositachi platforma (Marketplace) va tarmoq effekti",
          "Yakka tartibdagi xizmat (Job Production)",
        ],
        correctIndex: 2,
        explanation:
          "Ikkalasi ham xaridor va sotuvchi/haydovchini bir-biriga ulaydigan platforma — foydalanuvchilar ko‘paygani sari xizmat sifati oshadi (Network Effects).",
      },
      {
        prompt:
          "Mijozni haqiqat bilan sinash qoidasi (Mom Test) ga ko‘ra mijozdan nimani so‘rash kerak?",
        options: [
          "Kelajakda shu mahsulotni sotib olish-olmasligini",
          "Mahsulot g‘oyasi yoqqan-yoqmaganini",
          "O‘tmishda shu muammoni qanday hal qilgani va qancha pul sarflaganini",
          "Narxni qancha deb o‘ylashini",
        ],
        correctIndex: 2,
        explanation:
          "Mom Test — kelajakdagi va’dalar emas, mijozning o‘tmishdagi real xatti-harakati va pul sarflashi haqida so‘rash kerak, chunki so‘zlar aldashi mumkin.",
      },
      {
        prompt:
          "Kompaniya egasidan alohida yuridik shaxs bo‘lib, shaxsiy mulkni qarzdan himoya qiladigan shakl qaysi?",
        options: ["YaTT", "MChJ — Cheklangan javobgarlik", "Oddiy shirkat", "Nodavlat notijorat tashkilot"],
        correctIndex: 1,
        explanation:
          "MChJ (Limited Liability) — kompaniya qarzga botsa ham, egasining shaxsiy uyi yoki mashinasi tortib olinmaydi, faqat kompaniyaga qo‘yilgan kapital xavf ostida.",
      },
      {
        prompt: "SMART maqsadlardagi \"M\" harfi nimani anglatadi?",
        options: ["Motivatsion", "Moliyaviy", "Measurable — raqam bilan o‘lchanadigan", "Muhim"],
        correctIndex: 2,
        explanation:
          "M — Measurable: maqsad aniq raqam yoki foiz bilan o‘lchanishi kerak (masalan, \"6 oyda 20% ko‘proq savdo\").",
      },
    ],
    translations: {
      ru: {
        title: "Тест по 1-Бекату — Бизнес и его среда",
        questions: [
          {
            prompt:
              "Кондитерская использовала сырьё (муку, яйца, сахар) на 8 000 сум и продала торт за 30 000 сум. Аренда магазина и зарплата рабочего составляют 7 000 сум на каждый торт. Чему равна добавленная стоимость (Added Value)?",
            options: ["22 000 сум", "15 000 сум", "30 000 сум", "8 000 сум"],
            explanation:
              "Added Value = Цена продажи – Стоимость сырья = 30 000 – 8 000 = 22 000 сум. Аренда и зарплата (7 000 сум) не вычитаются по этой формуле — поэтому Added Value ≠ Чистая прибыль!",
          },
          {
            prompt: "На какой денежный двигатель на самом деле опираются Yandex Go и Uzum Market?",
            options: [
              "Модель подписки (Subscription)",
              "Себестоимость + наценка (Cost-Plus)",
              "Посредническая платформа (Marketplace) и сетевой эффект",
              "Индивидуальная услуга (Job Production)",
            ],
            explanation:
              "Обе компании — это платформа, соединяющая покупателя и продавца/водителя: чем больше пользователей, тем выше качество сервиса (Network Effects).",
          },
          {
            prompt:
              "Согласно правилу проверки клиента реальностью (Mom Test), что нужно спрашивать у клиента?",
            options: [
              "Купит ли он этот продукт в будущем",
              "Понравилась ли ему идея продукта",
              "Как он решал эту проблему в прошлом и сколько денег на это тратил",
              "Сколько, по его мнению, должен стоить продукт",
            ],
            explanation:
              "Mom Test — нужно спрашивать не про будущие обещания, а про реальное прошлое поведение и траты клиента, потому что слова могут обманывать.",
          },
          {
            prompt:
              "Какая правовая форма является отдельным от владельца юридическим лицом и защищает личное имущество от долгов?",
            options: ["ИП", "ООО — ограниченная ответственность", "Простое товарищество", "Некоммерческая организация"],
            explanation:
              "ООО (Limited Liability) — даже если компания в долгах, личный дом или машина владельца не изымаются, под риском только капитал, вложенный в компанию.",
          },
          {
            prompt: "Что означает буква «М» в SMART-целях?",
            options: ["Мотивационная", "Материальная", "Measurable — измеримая в цифрах", "Многозначная"],
            explanation:
              "M — Measurable: цель должна измеряться конкретной цифрой или процентом (например, «рост продаж на 20% за 6 месяцев»).",
          },
        ],
      },
      en: {
        title: "Bekat 1 Quiz — Business and its Environment",
        questions: [
          {
            prompt:
              "A bakery used 8,000 UZS worth of raw materials (flour, eggs, sugar) and sold the cake for 30,000 UZS. Rent and wages come to 7,000 UZS per cake. What is the Added Value?",
            options: ["22,000 UZS", "15,000 UZS", "30,000 UZS", "8,000 UZS"],
            explanation:
              "Added Value = Selling price – Cost of raw materials = 30,000 – 8,000 = 22,000 UZS. Rent and wages (7,000 UZS) are not subtracted in this formula — which is why Added Value ≠ Net Profit!",
          },
          {
            prompt: "What revenue engine do Yandex Go and Uzum Market actually rely on?",
            options: [
              "Subscription model",
              "Cost-Plus pricing",
              "Marketplace platform and network effects",
              "One-off job production",
            ],
            explanation:
              "Both are platforms connecting a buyer with a seller/driver — the more users join, the better the service gets (Network Effects).",
          },
          {
            prompt: "According to the Mom Test, what should you ask a customer?",
            options: [
              "Whether they would buy this product in the future",
              "Whether they liked the product idea",
              "How they solved this problem in the past and how much they spent",
              "What price they think is fair",
            ],
            explanation:
              "The Mom Test is about the customer's real past behavior and spending, not future promises — because words can be misleading.",
          },
          {
            prompt:
              "Which legal structure is a separate legal entity from its owner and protects personal assets from business debt?",
            options: ["Sole proprietorship", "LLC — Limited Liability", "General partnership", "Non-profit organization"],
            explanation:
              "An LLC (Limited Liability) means that even if the company is in debt, the owner's personal house or car can't be seized — only the capital invested in the company is at risk.",
          },
          {
            prompt: "What does the \"M\" in SMART objectives stand for?",
            options: ["Motivational", "Monetary", "Measurable", "Meaningful"],
            explanation:
              "M — Measurable: the objective must be measurable with a specific number or percentage (e.g. \"20% more sales in 6 months\").",
          },
        ],
      },
    },
  },
  {
    trackId: 2,
    title: "2-Bekat Sinovi — Pul va Omon Qolish Matematikasi",
    questions: [
      {
        prompt:
          "Qog‘ozda 30 mln so‘m foyda ko‘rgan kafe nega kassada pul topa olmay qolishi mumkin?",
        options: [
          "Buxgalteri xato hisoblagan",
          "Mijozlar pulni kechiktirib to‘laydi, xarajatlar esa bugun naqd to‘lanadi — Cash Flow muammosi",
          "Foyda hech qachon naqd pulga aylanmaydi",
          "Soliq idorasi pulni band qilib qo‘ygan",
        ],
        correctIndex: 1,
        explanation:
          "Foyda (Profit) va pul oqimi (Cash Flow) bir xil emas: hisobotda foyda ko‘rinsa ham, pul kelib tushishi kechiksa — aylanma mablag‘ sikli (Working Capital Cycle) uzayadi — kompaniya bugungi xarajatlarni to‘lay olmasligi mumkin.",
      },
      {
        prompt:
          "Oylik ijara va maosh 15 mln so‘m, bitta mahsulotdan qoladigan ulush summasi (Contribution per Unit) 100 000 so‘m bo‘lsa, zararsizlik nuqtasi (Break-Even) nechta mahsulotda kelib chiqadi?",
        options: ["100 dona", "150 dona", "15 dona", "1 500 dona"],
        correctIndex: 1,
        explanation:
          "Break-Even = Doimiy xarajatlar / Bitta birlikdan qoladigan ulush (Contribution per Unit) = 15 000 000 / 100 000 = 150 dona.",
      },
      {
        prompt:
          "Kompaniyaning ma’lum bir kundagi aktivlari va majburiyatlarini ko‘rsatadigan hisobot qaysi?",
        options: [
          "Income Statement (2-shakl)",
          "Pul oqimi hisoboti (Cash Flow Statement)",
          "Balance Sheet (1-shakl)",
          "Byudjet prognozi (Budget Forecast)",
        ],
        correctIndex: 2,
        explanation:
          "Balance Sheet (1-shakl) — bitta sanadagi aktivlar, majburiyatlar va kapitalning suratini ko‘rsatadi; Income Statement esa ma’lum davrdagi foyda-zararni ko‘rsatadi.",
      },
      {
        prompt: "Quyidagilardan qaysi biri Vanity Metric (aldamchi ko‘rsatkich) hisoblanadi?",
        options: [
          "Ilovani jami yuklab olishlar soni",
          "3-oydagi mijozlarni saqlab qolish foizi (Retention)",
          "Bitta mijozning umrboqiy foydasi (LTV)",
          "Oylik faol to‘lovchi mijozlar soni",
        ],
        correctIndex: 0,
        explanation:
          "Jami yuklab olishlar soni chiroyli ko‘rinadi, lekin real foydalanish yoki pul to‘lashni ko‘rsatmaydi — bu Vanity Metric. Retention va faol foydalanuvchilar esa harakatga undaydigan ko‘rsatkich (Actionable Metric) hisoblanadi, chunki ular haqiqiy biznes natijasini aks ettiradi.",
      },
      {
        prompt:
          "200 mln so‘mni 10% foyda beradigan loyihaga tikish o‘rniga 15% daromad beradigan muqobil sarmoyadan voz kechish nima deyiladi?",
        options: ["Sof foyda", "Opportunity Cost (Muqobil xarajat)", "Break-Even", "Working Capital"],
        correctIndex: 1,
        explanation:
          "Opportunity Cost — eng yaxshi tashlab yuborilgan muqobil variantning qiymati; bu yerda yo‘qotilgan 5% farq (15%−10%) muqobil xarajat hisoblanadi.",
      },
    ],
    translations: {
      ru: {
        title: "Тест по 2-Бекату — Деньги и математика выживания",
        questions: [
          {
            prompt:
              "Почему кафе, показавшее на бумаге 30 млн сум прибыли, может не найти денег в кассе?",
            options: [
              "Бухгалтер ошибся в расчётах",
              "Клиенты платят с задержкой, а расходы оплачиваются наличными уже сегодня — проблема денежного потока",
              "Прибыль никогда не превращается в наличные",
              "Налоговая служба заблокировала деньги",
            ],
            explanation:
              "Прибыль и денежный поток — не одно и то же: даже если в отчёте есть прибыль, при задержке поступления денег цикл оборотного капитала удлиняется, и компания может не суметь оплатить сегодняшние расходы.",
          },
          {
            prompt:
              "Если аренда и зарплата составляют 15 млн сум в месяц, а вклад с единицы товара (Contribution per Unit) — 100 000 сум, при каком объёме продаж наступает точка безубыточности?",
            options: ["100 штук", "150 штук", "15 штук", "1 500 штук"],
            explanation:
              "Точка безубыточности = Постоянные затраты / Вклад с единицы = 15 000 000 / 100 000 = 150 штук.",
          },
          {
            prompt: "Какой отчёт показывает активы и обязательства компании на конкретную дату?",
            options: [
              "Отчёт о прибылях и убытках (2-shakl)",
              "Отчёт о движении денежных средств",
              "Баланс (1-shakl)",
              "Бюджетный прогноз",
            ],
            explanation:
              "Баланс (1-shakl) показывает снимок активов, обязательств и капитала на одну дату; Income Statement показывает прибыль/убыток за период.",
          },
          {
            prompt: "Какой из следующих показателей является Vanity Metric (показателем тщеславия)?",
            options: [
              "Общее число загрузок приложения",
              "Удержание клиентов за 3 месяца (Retention)",
              "Пожизненная ценность одного клиента (LTV)",
              "Число активных платящих клиентов в месяц",
            ],
            explanation:
              "Общее число загрузок выглядит красиво, но ничего не говорит о реальном использовании или оплате — это Vanity Metric. Retention и активные пользователи — Actionable Metric, так как отражают реальный результат бизнеса.",
          },
          {
            prompt:
              "Как называется отказ от альтернативы с доходностью 15% ради вложения 200 млн сум в проект с доходностью 10%?",
            options: ["Чистая прибыль", "Opportunity Cost (альтернативная стоимость)", "Точка безубыточности", "Оборотный капитал"],
            explanation:
              "Opportunity Cost — ценность лучшей упущенной альтернативы; здесь упущенная разница в 5% (15%−10%) и есть альтернативная стоимость.",
          },
        ],
      },
      en: {
        title: "Bekat 2 Quiz — Money and the Math of Survival",
        questions: [
          {
            prompt: "Why might a café that shows 30M UZS of profit on paper find no money in the till?",
            options: [
              "The accountant miscalculated",
              "Customers pay late while expenses are paid in cash today — a cash flow problem",
              "Profit never turns into cash",
              "The tax office froze the money",
            ],
            explanation:
              "Profit and cash flow aren't the same: even if a report shows profit, if cash collection is delayed the working capital cycle stretches out, and the company may not be able to pay today's expenses.",
          },
          {
            prompt:
              "If rent and salaries are 15M UZS a month and the contribution per unit is 100,000 UZS, at what sales volume does the business break even?",
            options: ["100 units", "150 units", "15 units", "1,500 units"],
            explanation: "Break-even = Fixed costs / Contribution per unit = 15,000,000 / 100,000 = 150 units.",
          },
          {
            prompt: "Which report shows a company's assets and liabilities on one specific date?",
            options: [
              "Income Statement",
              "Cash Flow Statement",
              "Balance Sheet",
              "Budget Forecast",
            ],
            explanation:
              "The Balance Sheet is a snapshot of assets, liabilities, and equity on one date; the Income Statement shows profit/loss over a period.",
          },
          {
            prompt: "Which of the following is a Vanity Metric?",
            options: [
              "Total app downloads",
              "3-month customer retention",
              "Customer Lifetime Value (LTV)",
              "Monthly active paying customers",
            ],
            explanation:
              "Total downloads looks impressive but says nothing about real usage or payment — that's a Vanity Metric. Retention and active users are Actionable Metrics, since they reflect real business outcomes.",
          },
          {
            prompt:
              "What is it called when you give up a 15%-return alternative to invest 200M UZS in a project returning only 10%?",
            options: ["Net profit", "Opportunity Cost", "Break-Even Point", "Working Capital"],
            explanation:
              "Opportunity Cost is the value of the best alternative given up; here, the lost 5% difference (15%−10%) is the opportunity cost.",
          },
        ],
      },
    },
  },
  {
    trackId: 3,
    title: "3-Bekat Sinovi — Mijoz Topish va Narx Sirlari",
    questions: [
      {
        prompt: "Narx 10% oshganda talab 25% ga tushib ketsa, bu mahsulot talabi qanday?",
        options: [
          "Narxga noegiluvchan (Inelastic, PED < 1)",
          "Narxga egiluvchan (Elastic, PED > 1)",
          "Talab o‘zgarmaydi",
          "Bu Sampling Bias misoli",
        ],
        correctIndex: 1,
        explanation:
          "PED = %ΔQuantity / %ΔPrice = −25% / 10% = −2.5. |PED| > 1 bo‘lgani uchun talab narxga juda sezgir — Price Elastic.",
      },
      {
        prompt: "Yomg‘irli soatda Yandex Go narxining oshishi qaysi narx strategiyasi?",
        options: [
          "Bozorga kirish narxi (Penetration Pricing)",
          "Narx qaymog‘ini olish (Price Skimming)",
          "Tannarx + ustama (Cost-Plus Pricing)",
          "Dynamic Pricing (Dinamik narx)",
        ],
        correctIndex: 3,
        explanation:
          "Dynamic Pricing — talab va taklifga qarab narxni real vaqt rejimida o‘zgartirish, masalan yomg‘ir yoki tig‘iz soatlarda.",
      },
      {
        prompt:
          "Startap reklamaga pul sarflashdan oldin mijozning umrbod foydasi (LTV) va uni jalb qilish xarajati (CAC) nisbati kamida qanday bo‘lishi tavsiya etiladi?",
        options: ["LTV = CAC (1x)", "LTV kamida 3 × CAC bo‘lishi kerak", "CAC LTV dan katta bo‘lishi kerak", "Bu nisbatning ahamiyati yo‘q"],
        correctIndex: 1,
        explanation:
          "Xalqaro startap standarti: LTV kamida 3 × CAC bo‘lmasa, reklama xarajati o‘zini oqlamay, kompaniya har bir mijozdan zarar ko‘rishi mumkin.",
      },
      {
        prompt:
          "BCG Matrix bo‘yicha bozori barqaror va yuqori ulushga ega, katta naqd pul keltiradigan mahsulotlar nima deb ataladi?",
        options: ["Yulduzlar (Stars)", "Itlar (Dogs)", "Sog‘in sigirlar (Cash Cows)", "Muammoli bolalar (Question Marks)"],
        correctIndex: 2,
        explanation:
          "Cash Cows — past bozor o‘sishi, lekin yuqori bozor ulushi: barqaror naqd pul keltiradi va bu pul Stars'ga investitsiya qilinadi.",
      },
      {
        prompt: "Global brend mahsulotini mahalliy madaniyat va talabga moslashtirish nima deyiladi?",
        options: [
          "Standartlashtirish (Standardisation)",
          "Glocalisation",
          "Bozorga chuqurroq kirish (Market Penetration)",
          "Narxiy kamsitish (Price Discrimination)",
        ],
        correctIndex: 1,
        explanation:
          "Glocalisation (Global + Local) — global brend kuchini saqlab, mahsulotni mahalliy bozor talabiga moslashtirish.",
      },
    ],
    translations: {
      ru: {
        title: "Тест по 3-Бекату — Поиск клиентов и секреты ценообразования",
        questions: [
          {
            prompt: "Если цена выросла на 10%, а спрос упал на 25%, каков спрос на этот продукт?",
            options: [
              "Неэластичный (Inelastic, PED < 1)",
              "Эластичный (Elastic, PED > 1)",
              "Спрос не меняется",
              "Это пример Sampling Bias",
            ],
            explanation:
              "PED = %ΔКоличество / %ΔЦена = −25% / 10% = −2.5. Поскольку |PED| > 1, спрос очень чувствителен к цене — Price Elastic.",
          },
          {
            prompt: "Рост цены Yandex Go во время дождя — пример какой ценовой стратегии?",
            options: [
              "Цена проникновения (Penetration Pricing)",
              "Снятие сливок (Price Skimming)",
              "Себестоимость + наценка (Cost-Plus Pricing)",
              "Динамическое ценообразование (Dynamic Pricing)",
            ],
            explanation:
              "Dynamic Pricing — изменение цены в реальном времени в зависимости от спроса и предложения, например в дождь или в часы пик.",
          },
          {
            prompt:
              "Каким минимум должно быть соотношение пожизненной ценности клиента (LTV) к стоимости его привлечения (CAC) перед тем, как тратить деньги на рекламу?",
            options: ["LTV = CAC (1x)", "LTV должна быть минимум в 3 раза больше CAC", "CAC должна быть больше LTV", "Это соотношение не важно"],
            explanation:
              "Международный стандарт для стартапов: если LTV не превышает CAC минимум в 3 раза, расходы на рекламу не окупаются, и компания теряет деньги на каждом клиенте.",
          },
          {
            prompt:
              "Как в BCG Matrix называются продукты со стабильным, высоким рыночным сегментом, приносящие много наличных денег?",
            options: ["Звёзды (Stars)", "Собаки (Dogs)", "Дойные коровы (Cash Cows)", "Вопросительные знаки (Question Marks)"],
            explanation:
              "Cash Cows — низкий рост рынка, но высокая доля: приносят стабильные деньги, которые инвестируются в Stars.",
          },
          {
            prompt: "Как называется адаптация продукта глобального бренда под местную культуру и спрос?",
            options: [
              "Стандартизация (Standardisation)",
              "Glocalisation",
              "Глубокое проникновение на рынок (Market Penetration)",
              "Ценовая дискриминация (Price Discrimination)",
            ],
            explanation:
              "Glocalisation (Global + Local) — сохранение силы глобального бренда при адаптации продукта под требования местного рынка.",
          },
        ],
      },
      en: {
        title: "Bekat 3 Quiz — Finding Customers and Pricing Secrets",
        questions: [
          {
            prompt: "If price rises 10% and demand falls 25%, what kind of demand does this product have?",
            options: [
              "Inelastic (PED < 1)",
              "Elastic (PED > 1)",
              "Demand doesn't change",
              "This is an example of Sampling Bias",
            ],
            explanation:
              "PED = %ΔQuantity / %ΔPrice = −25% / 10% = −2.5. Since |PED| > 1, demand is very sensitive to price — Price Elastic.",
          },
          {
            prompt: "Yandex Go's price rising during a rainstorm is an example of which pricing strategy?",
            options: [
              "Penetration Pricing",
              "Price Skimming",
              "Cost-Plus Pricing",
              "Dynamic Pricing",
            ],
            explanation:
              "Dynamic Pricing changes price in real time based on supply and demand, such as during rain or peak hours.",
          },
          {
            prompt:
              "What's the minimum recommended ratio of Customer Lifetime Value (LTV) to Customer Acquisition Cost (CAC) before spending on ads?",
            options: ["LTV = CAC (1x)", "LTV should be at least 3x CAC", "CAC should be greater than LTV", "The ratio doesn't matter"],
            explanation:
              "The international startup standard: if LTV isn't at least 3x CAC, ad spend doesn't pay off and the company loses money on every customer.",
          },
          {
            prompt:
              "In the BCG Matrix, what are stable, high-market-share products that generate lots of cash called?",
            options: ["Stars", "Dogs", "Cash Cows", "Question Marks"],
            explanation:
              "Cash Cows have low market growth but high market share: they reliably generate cash, which is invested into Stars.",
          },
          {
            prompt: "What is adapting a global brand's product to local culture and demand called?",
            options: [
              "Standardisation",
              "Glocalisation",
              "Market Penetration",
              "Price Discrimination",
            ],
            explanation:
              "Glocalisation (Global + Local) keeps the global brand's strength while adapting the product to local market needs.",
          },
        ],
      },
    },
  },
  {
    trackId: 4,
    title: "4-Bekat Sinovi — Tizim va Masshtab",
    questions: [
      {
        prompt:
          "Oshpazlar soatiga 180 ta lavash tayyorlaydi, lekin kassa atigi 60 ta buyurtma qabul qiladi. Tizimdagi Bottleneck qayerda?",
        options: ["Oshpazlarda", "Kassada", "Gril apparatida", "Mijozlarda"],
        correctIndex: 1,
        explanation:
          "Bottleneck — tizimning eng sekin bo‘g‘ini. Kassa soatiga faqat 60 ta qabul qila olgani uchun butun restoran tezligini shu raqamda cheklab qo‘yadi.",
      },
      {
        prompt:
          "Xomashyoni omborda haftalab saqlamasdan, ishlab chiqarishdan bir necha soat oldin olib kelish tizimi nima deyiladi?",
        options: [
          "Partiyali ishlab chiqarish (Batch Production)",
          "Just-in-Time (JIT)",
          "Tashqi manbalardan foydalanish (Outsourcing)",
          "Vertikal integratsiya (Vertical Integration)",
        ],
        correctIndex: 1,
        explanation:
          "Just-in-Time — ombor xarajatlarini kamaytirish uchun xomashyoni aynan kerak bo‘lgan vaqtda yetkazib berish tizimi.",
      },
      {
        prompt:
          "Brak mahsulotni oxirida ajratib olish o‘rniga xato chiqmaydigan standart jarayon qurish nima deyiladi?",
        options: ["Quality Control (QC)", "Quality Assurance (QA)", "Kaizen", "TQM natijasi emas, tasodif"],
        correctIndex: 1,
        explanation:
          "Quality Assurance (QA) — jarayonni shunday loyihalaydiki, xato umuman chiqmaydi; Quality Control esa xatoni keyin topib ajratadi.",
      },
      {
        prompt: "Boshqaruv pog‘onalarini qisqartirib, qaror qabul qilishni tezlashtirish jarayoni nima deyiladi?",
        options: [
          "Vakolatlarni topshirish (Delegation)",
          "Boshqaruv ko‘lami (Span of Control)",
          "Delayering",
          "Markazlashtirish (Centralisation)",
        ],
        correctIndex: 2,
        explanation:
          "Delayering — tashkilotdagi boshqaruv qatlamlarini kamaytirish, bu qarorlarni tezroq va to‘g‘ridan-to‘g‘ri qabul qilishga yordam beradi.",
      },
      {
        prompt: "Gersberg (Herzberg) nazariyasiga ko‘ra, oylik maosh qaysi omillar guruhiga kiradi?",
        options: ["Motivatsion omillar", "Gigiyena omillari (Hygiene Factors)", "Ijtimoiy ehtiyojlar", "O‘z-o‘zini namoyon qilish"],
        correctIndex: 1,
        explanation:
          "Herzberg bo‘yicha maosh — Gigiyena omili: yo‘qligi norozilik keltiradi, lekin ko‘payishi uzoq muddatli motivatsiya bermaydi.",
      },
    ],
  },
  {
    trackId: 5,
    title: "5-Bekat Sinovi — Raqobat va Katta Strategiya",
    questions: [
      {
        prompt:
          "Katta supermarketlar bilan narx urushiga kirmasdan, faqat diabetik mahsulotlarga ixtisoslashish qaysi strategiya?",
        options: [
          "Narx yetakchiligi (Cost Leadership)",
          "Focus / Niche strategiyasi",
          "Farqlanish strategiyasi (Differentiation, umumiy bozorda)",
          "Narx qaymog‘ini olish (Price Skimming)",
        ],
        correctIndex: 1,
        explanation:
          "Focus/Niche strategiyasi — butun bozor bilan kurashish o‘rniga, tor va aniq segmentga ixtisoslashib, u yerda yetakchi bo‘lish.",
      },
      {
        prompt: "Apple ekotizimidan boshqa brendga o‘tishda mijoz ma’lumotlari va qulayligini yo‘qotishi qaysi himoya ustunligi (Moat)?",
        options: [
          "Miqyos tejamkorligi (Economies of Scale)",
          "Tarmoq effekti (Network Effects)",
          "Switching Costs (O‘tish xarajati)",
          "Resurs nazorati (Cornered Resource)",
        ],
        correctIndex: 2,
        explanation:
          "Switching Costs — mijoz boshqa tizimga o‘tganda vaqt, ma’lumot yoki qulaylikni yo‘qotishi, bu uni brendga \"bog‘lab\" qo‘yadi.",
      },
      {
        prompt:
          "O‘sish strategiyalari matritsasi (Ansoff Matrix) bo‘yicha mavjud mijozlarga mavjud mahsulotni ko‘proq sotish qaysi katak?",
        options: [
          "Bozorni rivojlantirish (Market Development)",
          "Mahsulotni rivojlantirish (Product Development)",
          "Diversifikatsiya (Diversification)",
          "Bozorga chuqurroq kirish (Market Penetration)",
        ],
        correctIndex: 3,
        explanation:
          "Market Penetration — eng kam xavfli strategiya: yangi mahsulot yoki yangi bozor izlamasdan, mavjud mijozlarga mavjud mahsulotni ko‘proq sotish.",
      },
      {
        prompt: "Milliy valyuta qadrsizlanganda (Depreciation) qaysi kompaniya ko‘proq yutadi?",
        options: [
          "Faqat ichki bozorda soladigan kompaniya",
          "Mahsulotini chet elga dollarda sotuvchi eksportyor",
          "Xorijdan importga tayangan kompaniya",
          "Hech kim o‘zgarishni sezmaydi",
        ],
        correctIndex: 1,
        explanation:
          "Valyuta qadrsizlanganda, eksportyor chet eldan dollarda pul olib, uni mahalliy valyutaga arzonroq ayirboshlagani uchun ko‘proq foyda ko‘radi; importyor esa zarar ko‘radi.",
      },
      {
        prompt: "Tashqi muhit omillarini (siyosiy, iqtisodiy, ijtimoiy, texnologik, huquqiy, ekologik) tahlil qilish vositasi qaysi?",
        options: [
          "SWOT tahlili (kuchli/zaif tomonlar, imkoniyat/tahdidlar)",
          "Porterning besh raqobat kuchi (Porter's Five Forces)",
          "PESTLE tahlili",
          "BCG Matrix",
        ],
        correctIndex: 2,
        explanation:
          "PESTLE — siyosiy (Political), iqtisodiy (Economic), ijtimoiy (Social), texnologik (Technological), huquqiy (Legal) va ekologik (Environmental) omillarni tahlil qilib, kompaniyaga ta’sir qiluvchi tashqi muhitni baholash vositasi.",
      },
    ],
  },
];

export function getQuiz(trackId: number): Quiz | undefined {
  return quizzes.find((q) => q.trackId === trackId);
}
