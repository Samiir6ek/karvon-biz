import type { LessonContentTranslation } from "./schema";

/**
 * Condensed RU/EN translations, keyed by lessonId. Only lessons that have
 * been translated appear here — everything else falls back to the Uzbek
 * content (content/lessons/registry.ts) with a "Uzbek only" badge on the
 * lesson page. First batch: Bekat 1, lessons 1.1–1.5.
 */
const lessonTranslations: Record<string, { ru?: LessonContentTranslation; en?: LessonContentTranslation }> = {
  "1.1": {
    ru: {
      title: "Как обычная кондитерская превращает муку за 5 000 сум в торт за 25 000 сум?",
      summary:
        "Эта разница в цене — не магия и не обман покупателя, а добавленная стоимость (Added Value): то, что компания создаёт сверх стоимости купленного сырья.",
      content: [
        "Добавленная стоимость (Added Value) = Цена продажи – Стоимость купленного сырья и материалов. Если кондитерская купила муку, яйца и сахар за 8 000 сум, а продала торт за 30 000 сум, добавленная стоимость равна 22 000 сум.",
        "Важно не путать добавленную стоимость с чистой прибылью (Net Profit). Аренда, зарплата, электричество и прочие расходы ещё не вычтены — они вычитаются позже, чтобы получить валовую прибыль (Gross Profit), а затем и чистую прибыль.",
        "Компании повышают добавленную стоимость тремя способами: брендом (люди платят больше за имя, как Apple), удобством/скоростью (быстрая доставка, как Tezbor) или качеством обслуживания (как Oqtepa Lavash с чистотой и сервисом).",
        "Урок на реальных компаниях: Apple покупает те же компоненты, что и другие производители телефонов, но продаёт готовый продукт в несколько раз дороже — это и есть добавленная стоимость бренда и дизайна.",
      ],
      keyTerms: [
        { term: "Added Value", definition: "Цена продажи минус стоимость купленного сырья/материалов." },
        { term: "Revenue", definition: "Общая выручка — всё, что компания получила от продаж." },
        { term: "Cost of Sales", definition: "Прямые затраты на производство проданного товара." },
        { term: "Gross Profit", definition: "Выручка минус себестоимость продаж (до вычета аренды, зарплат и пр.)." },
      ],
    },
    en: {
      title: "How does an ordinary bakery turn 5,000 UZS of flour into a 25,000 UZS cake?",
      summary:
        "That price gap isn't magic or overcharging — it's Added Value: what a business creates on top of the cost of the raw materials it bought.",
      content: [
        "Added Value = Selling price – Cost of raw materials bought. If a bakery spent 8,000 UZS on flour, eggs, and sugar, and sold the cake for 30,000 UZS, the added value is 22,000 UZS.",
        "It’s important not to confuse added value with net profit. Rent, wages, electricity, and other costs haven't been subtracted yet — those come later, to get gross profit and eventually net profit.",
        "Businesses raise added value in three ways: branding (people pay more for a name, like Apple), convenience/speed (fast delivery, like Tezbor), or service quality (like Oqtepa Lavash’s cleanliness and service).",
        "The lesson in real companies: Apple buys largely the same components as other phone makers, but sells the finished product for several times more — that's the added value of brand and design.",
      ],
      keyTerms: [
        { term: "Added Value", definition: "Selling price minus the cost of raw materials/components bought." },
        { term: "Revenue", definition: "Total income a business receives from sales." },
        { term: "Cost of Sales", definition: "The direct costs of producing the goods that were sold." },
        { term: "Gross Profit", definition: "Revenue minus cost of sales (before rent, wages, etc. are deducted)." },
      ],
    },
  },
  "1.2": {
    ru: {
      title: "4 денежных двигателя: как на самом деле зарабатывают Korzinka, Netflix и Yandex Go?",
      summary:
        "За любым бизнесом стоит бизнес-модель — способ, которым компания превращает свою деятельность в деньги. Разные компании используют разные «денежные двигатели», даже если выглядят похоже.",
      content: [
        "Подписка (Subscription): клиент платит регулярно (ежемесячно/ежегодно) за постоянный доступ к продукту — так зарабатывает Netflix.",
        "Торговая наценка (Cost-Plus / Retail): магазин покупает товар оптом и продаёт в розницу с наценкой — классическая модель Korzinka.",
        "Платформа-посредник (Marketplace): компания не владеет товаром или транспортом, а соединяет покупателя и продавца/водителя, забирая комиссию с каждой сделки — так работают Yandex Go и Uzum Market.",
        "Сетевой эффект (Network Effects): чем больше людей использует платформу, тем она ценнее для каждого нового пользователя — больше водителей привлекает больше пассажиров, и наоборот.",
        "Понимание своего денежного двигателя критично: бизнес, который путает модель подписки с розничной торговлей, будет неправильно считать цены и прибыль.",
      ],
      keyTerms: [
        { term: "Business Model", definition: "Способ, которым компания создаёт, доставляет и получает ценность (и деньги)." },
        { term: "Subscription", definition: "Регулярная оплата за постоянный доступ к продукту или услуге." },
        { term: "Marketplace Platform", definition: "Платформа, соединяющая покупателей и продавцов за комиссию, без владения товаром." },
        { term: "Network Effects", definition: "Эффект, при котором ценность продукта растёт с числом его пользователей." },
      ],
    },
    en: {
      title: "4 Money Engines: how do Korzinka, Netflix, and Yandex Go actually make money?",
      summary:
        "Behind every business is a business model — the way it turns its activity into money. Different companies run on different \"money engines\", even when they look similar on the surface.",
      content: [
        "Subscription: the customer pays regularly (monthly/yearly) for ongoing access to the product — this is how Netflix earns.",
        "Cost-Plus / Retail: a shop buys goods wholesale and sells them at a markup — Korzinka's classic model.",
        "Marketplace platform: the company doesn't own the goods or the vehicles, it connects a buyer with a seller/driver and takes a commission on each transaction — this is how Yandex Go and Uzum Market work.",
        "Network effects: the more people use a platform, the more valuable it becomes for each new user — more drivers attract more riders, and vice versa.",
        "Knowing your money engine matters: a business that confuses a subscription model with retail will price things and calculate profit incorrectly.",
      ],
      keyTerms: [
        { term: "Business Model", definition: "The way a company creates, delivers, and captures value (and money)." },
        { term: "Subscription", definition: "A recurring payment for ongoing access to a product or service." },
        { term: "Marketplace Platform", definition: "A platform that connects buyers and sellers for a commission, without owning the goods." },
        { term: "Network Effects", definition: "When a product becomes more valuable as more people use it." },
      ],
    },
  },
  "1.3": {
    ru: {
      title: "Как проверить идею, не потеряв все сбережения?",
      summary:
        "Большинство стартапов проваливаются не из-за плохого исполнения, а потому что строят то, что никому не нужно. Customer Discovery — это способ проверить идею до того, как потрачены все деньги.",
      content: [
        "Mom Test (тест на маме): не спрашивайте людей, понравится ли им ваша идея — они почти всегда вежливо соврут \"да\". Вместо этого спрашивайте про их прошлое поведение: как они решали эту проблему раньше и сколько денег/времени на это тратили.",
        "MVP (Minimum Viable Product) — минимально жизнеспособный продукт: простейшая версия продукта, которая уже позволяет проверить, готовы ли люди им пользоваться или платить за него, не вкладывая месяцы разработки.",
        "Build-Measure-Learn (Строй-Измеряй-Учись): цикл бережливого стартапа — сделать маленький эксперимент, измерить реальную реакцию рынка, сделать выводы и повторить, вместо того чтобы годами разрабатывать \"идеальный\" продукт втайне.",
        "Пример: вместо того чтобы сразу арендовать кухню и нанимать персонал, можно сначала продавать лепёшки с одного столика на рынке — если люди покупают, идея подтверждена дёшево и быстро.",
      ],
      keyTerms: [
        { term: "Customer Discovery", definition: "Процесс проверки бизнес-идеи через разговоры с реальными потенциальными клиентами." },
        { term: "Mom Test", definition: "Техника задавать вопросы о прошлом поведении клиента, а не о мнении про идею." },
        { term: "Minimum Viable Product (MVP)", definition: "Простейшая версия продукта, достаточная, чтобы проверить гипотезу на рынке." },
        { term: "Build-Measure-Learn", definition: "Цикл быстрого эксперимента, измерения результата и обучения из цикла Lean Startup." },
      ],
    },
    en: {
      title: "How can you test an idea without losing your savings?",
      summary:
        "Most startups don't fail from bad execution — they fail by building something nobody wanted. Customer Discovery is how you test an idea before spending all your money.",
      content: [
        "The Mom Test: don't ask people whether they'd like your idea — they'll almost always politely say \"yes\". Instead, ask about their past behavior: how they solved this problem before and how much time/money they spent on it.",
        "MVP (Minimum Viable Product): the simplest version of a product that already lets you test whether people will use it or pay for it, without months of development.",
        "Build-Measure-Learn: the Lean Startup cycle — run a small experiment, measure the market's real reaction, learn from it, and repeat, instead of secretly building a \"perfect\" product for years.",
        "Example: instead of renting a kitchen and hiring staff right away, you could first sell flatbread from a single market stall — if people buy, the idea is validated cheaply and fast.",
      ],
      keyTerms: [
        { term: "Customer Discovery", definition: "The process of testing a business idea by talking to real potential customers." },
        { term: "Mom Test", definition: "A technique for asking about a customer's past behavior rather than their opinion of an idea." },
        { term: "Minimum Viable Product (MVP)", definition: "The simplest version of a product that's enough to test a hypothesis in the market." },
        { term: "Build-Measure-Learn", definition: "The Lean Startup cycle of running a fast experiment, measuring the result, and learning from it." },
      ],
    },
  },
  "1.4": {
    ru: {
      title: "Кто должен выигрывать, чтобы бизнес выжил?",
      summary:
        "Бизнес — это не только владелец. Чтобы выжить и расти, компания должна удовлетворять множество сторон одновременно, у которых часто противоречивые интересы.",
      content: [
        "Stakeholders (заинтересованные стороны) — это все, кого затрагивает деятельность бизнеса: владельцы, сотрудники, клиенты, поставщики, государство и местное сообщество.",
        "Stakeholder Conflict (конфликт интересов): то, что хорошо для одной стороны, может навредить другой. Например, повышение зарплаты радует сотрудников, но снижает прибыль владельцев; снижение цен радует клиентов, но может урезать маржу.",
        "SMART Objectives — цели должны быть: Specific (конкретные), Measurable (измеримые), Achievable (достижимые), Relevant (актуальные) и Time-bound (с чётким сроком). Пример: \"увеличить продажи на 20% за 6 месяцев\" вместо расплывчатого \"продавать больше\".",
        "Mission & Vision (миссия и видение): миссия объясняет, зачем компания существует сегодня, видение — какой компания хочет стать в будущем. Они помогают согласовывать интересы разных заинтересованных сторон вокруг общей цели.",
      ],
      keyTerms: [
        { term: "SMART Objectives", definition: "Цели, сформулированные конкретно, измеримо, достижимо, актуально и со сроком." },
        { term: "Mission & Vision", definition: "Миссия — зачем компания существует сейчас; видение — какой она хочет стать." },
        { term: "Stakeholder Conflict", definition: "Ситуация, когда интересы разных заинтересованных сторон противоречат друг другу." },
      ],
    },
    en: {
      title: "Who needs to win for a business to survive?",
      summary:
        "A business isn't just its owner. To survive and grow, a company has to satisfy many different parties at once — parties whose interests often conflict.",
      content: [
        "Stakeholders are everyone affected by a business's activity: owners, employees, customers, suppliers, the government, and the local community.",
        "Stakeholder conflict: what's good for one party can hurt another. A pay raise pleases employees but cuts into owners' profit; lower prices please customers but can squeeze margins.",
        "SMART Objectives should be Specific, Measurable, Achievable, Relevant, and Time-bound. Example: \"increase sales by 20% in 6 months\" instead of a vague \"sell more\".",
        "Mission & Vision: the mission explains why a company exists today; the vision describes what it wants to become in the future. Together they help align different stakeholders around a shared goal.",
      ],
      keyTerms: [
        { term: "SMART Objectives", definition: "Objectives that are specific, measurable, achievable, relevant, and time-bound." },
        { term: "Mission & Vision", definition: "The mission is why a company exists now; the vision is what it wants to become." },
        { term: "Stakeholder Conflict", definition: "When different stakeholders' interests work against each other." },
      ],
    },
  },
  "1.5": {
    ru: {
      title: "Оформление бизнеса: когда открывать ИП, а когда ООО?",
      summary:
        "Выбор правовой формы бизнеса определяет, кто отвечает по долгам компании и сколько бумажной работы потребуется — и эта ошибка дорого обходится, если выбрать форму неправильно.",
      content: [
        "ИП (Индивидуальный предприниматель / YaTT) — простая форма для небольшого бизнеса с минимумом бюрократии, но владелец отвечает по долгам бизнеса своим личным имуществом.",
        "ООО (MChJ — общество с ограниченной ответственностью) — отдельное от владельца юридическое лицо. Если компания обанкротится, личный дом или машина владельца, как правило, защищены — под риском только капитал, вложенный в бизнес (Limited Liability).",
        "АО (Акционерное общество) — форма для крупных компаний, которые привлекают капитал через продажу акций множеству инвесторов.",
        "Social Enterprise (социальное предприятие) — бизнес, созданный в первую очередь для решения социальной или экологической проблемы, а прибыль — не единственная цель.",
        "Правило выбора: пока риски малы и бизнес простой, YaTT подходит. Как только появляются большие займы, партнёры или риск судебных исков, MChJ защищает личные активы владельца.",
      ],
      keyTerms: [
        { term: "Legal Structures (YaTT, MChJ, AJ)", definition: "Разные юридические формы регистрации бизнеса с разным уровнем ответственности и бюрократии." },
        { term: "Limited Liability", definition: "Защита личного имущества владельца от долгов компании — рискует только вложенный капитал." },
        { term: "Social Enterprise", definition: "Бизнес, созданный в первую очередь ради социальной/экологической цели, а не только ради прибыли." },
      ],
    },
    en: {
      title: "Getting legal: when should you register as a sole proprietor vs. an LLC?",
      summary:
        "Choosing a legal structure decides who is liable for the business's debts and how much paperwork is involved — getting it wrong can be costly.",
      content: [
        "Sole proprietorship (YaTT) is a simple structure for a small business with minimal red tape, but the owner is personally liable for the business's debts with their own assets.",
        "LLC (MChJ — limited liability company) is a legal entity separate from its owner. If the company goes bankrupt, the owner's personal home or car are generally protected — only the capital invested in the business is at risk (Limited Liability).",
        "A joint-stock company (AJ) is a structure for larger companies that raise capital by selling shares to many investors.",
        "A Social Enterprise is a business built primarily to solve a social or environmental problem, where profit isn't the only goal.",
        "A rule of thumb: while risk is low and the business is simple, a sole proprietorship works fine. Once large loans, partners, or lawsuit risk appear, an LLC protects the owner's personal assets.",
      ],
      keyTerms: [
        { term: "Legal Structures (YaTT, MChJ, AJ)", definition: "Different legal registration forms with different levels of liability and paperwork." },
        { term: "Limited Liability", definition: "Protection of an owner's personal assets from company debt — only the invested capital is at risk." },
        { term: "Social Enterprise", definition: "A business built primarily for a social/environmental goal rather than profit alone." },
      ],
    },
  },
  "2.1": {
    ru: {
      title: "Почему даже многолюдное кафе в Ташкенте может обанкротиться?",
      summary:
        "Прибыль и денежный поток — это два совершенно разных понятия. Компания может показывать прибыль на бумаге и при этом оказаться с пустой кассой.",
      content: [
        "Profit (прибыль) — это бухгалтерский показатель: выручка минус расходы за период, независимо от того, оплачена продажа наличными или в рассрочку. Продажа засчитывается в момент поставки, даже если деньги ещё не поступили.",
        "Cash Flow (денежный поток) — это реальное движение денег, которое действительно поступило на счёт или ушло с него. Net Cash Flow = Реальные поступления – Реальные платежи. Суммы, проданные в кредит, но ещё не оплаченные, сюда не входят.",
        "Пример: кафе заработало 100 млн сум выручки за месяц (50 млн — по договору с корпоративными клиентами на 45 дней отсрочки), расходы — 70 млн сум. На бумаге прибыль = 30 млн сум. Но реально в кассу поступило лишь 50 млн, а ушло 70 млн — реальная нехватка 20 млн сум!",
        "Working Capital Cycle (цикл оборотного капитала) — это время, за которое деньги проходят путь: наличные → сырьё → продажа (часто в кредит) → возврат наличных. Чем длиннее цикл, тем выше риск кассового разрыва.",
        "Overtrading — скрытая опасность быстрого роста: когда заказов резко становится больше, компания вынуждена закупать больше сырья сегодня, а деньги от новых клиентов вернутся только позже. Именно в этот промежуток касса может полностью опустеть.",
      ],
      keyTerms: [
        { term: "Cash Flow vs. Profit", definition: "Прибыль — цифра в отчёте; денежный поток — реальные деньги в кассе на сегодня." },
        { term: "Working Capital Cycle", definition: "Время одного полного оборота денег в бизнесе: от закупки сырья до возврата наличных от клиента." },
        { term: "Overtrading", definition: "Кассовый разрыв, возникающий, когда бизнес растёт быстрее, чем позволяют его финансовые возможности." },
      ],
    },
    en: {
      title: "Why can even a packed Tashkent café go bankrupt?",
      summary:
        "Profit and cash flow are two completely different things. A company can show a profit on paper and still end up with an empty till.",
      content: [
        "Profit is an accounting figure: revenue minus costs for a period, regardless of whether a sale was paid in cash or on credit. A sale counts the moment it's delivered, even if the money hasn't arrived yet.",
        "Cash Flow is the real movement of money that actually hit or left your account. Net Cash Flow = Real cash in – Real cash out. Amounts sold on credit but not yet paid aren't included.",
        "Example: a café earned 100M UZS in revenue in a month (50M of it under a 45-day-credit contract with corporate clients), with 70M UZS in costs. On paper, profit = 30M UZS. But only 50M actually came in while 70M went out — a real 20M UZS shortfall!",
        "The Working Capital Cycle is the time it takes money to travel: cash → raw materials → sale (often on credit) → cash returns. The longer the cycle, the higher the risk of a cash crunch.",
        "Overtrading is the hidden danger of fast growth: when orders surge, a business has to buy more materials today, but money from new customers only comes back later. The till can run completely dry in that gap.",
      ],
      keyTerms: [
        { term: "Cash Flow vs. Profit", definition: "Profit is a figure on a report; cash flow is the real money actually in the till today." },
        { term: "Working Capital Cycle", definition: "The time for one full cycle of money through a business, from buying materials to collecting cash from a customer." },
        { term: "Overtrading", definition: "A cash crunch caused by a business growing faster than its finances can support." },
      ],
    },
  },
  "2.2": {
    ru: {
      title: "Волшебное число, которое каждый продавец обязан знать в первую очередь",
      summary:
        "Прежде чем радоваться продажам, нужно знать: сколько единиц товара нужно продать, чтобы просто выйти в ноль — ни прибыли, ни убытка.",
      content: [
        "Fixed Costs (постоянные затраты) не меняются от объёма продаж — аренда, фиксированные оклады. Variable Costs (переменные затраты) возникают только при производстве/продаже единицы товара — сырьё, упаковка.",
        "Contribution per Unit (вклад с единицы) = Цена продажи – Переменные затраты на единицу. Это сумма, которую каждая проданная единица добавляет в \"общий котёл\", из которого сначала покрываются постоянные затраты.",
        "Break-Even Point (точка безубыточности) = Постоянные затраты / Вклад с единицы. Пример: магазин одежды — аренда и зарплата 15 млн сум/мес, вклад с одной вещи 100 000 сум. Точка безубыточности = 15 000 000 / 100 000 = 150 единиц.",
        "Margin of Safety (запас прочности) = Реальный объём продаж – Точка безубыточности. Если магазин продаёт 180 единиц, запас прочности = 30 единиц — именно настолько продажи могут упасть, прежде чем бизнес уйдёт в минус.",
        "Важно: если точка безубыточности не достигнута, даже кажущиеся большими продажи всё ещё означают убыток. А если вклад с единицы отрицательный (как иногда бывает у служб доставки при скидках), каждый новый заказ только увеличивает убыток.",
      ],
      keyTerms: [
        { term: "Fixed vs. Variable Costs", definition: "Постоянные затраты не зависят от объёма продаж; переменные возникают только при продаже единицы товара." },
        { term: "Contribution per Unit", definition: "Цена продажи минус переменные затраты — сумма, которую каждая единица товара вносит в покрытие постоянных затрат." },
        { term: "Break-Even Point", definition: "Объём продаж, при котором выручка равна затратам — ни прибыли, ни убытка." },
        { term: "Margin of Safety", definition: "Насколько реальные продажи превышают точку безубыточности." },
      ],
    },
    en: {
      title: "The magic number every seller needs to know first",
      summary:
        "Before celebrating sales, you need to know: how many units do you have to sell just to break even — no profit, no loss?",
      content: [
        "Fixed Costs don't change with sales volume — rent, fixed salaries. Variable Costs only arise when a unit is produced/sold — raw materials, packaging.",
        "Contribution per Unit = Selling price – Variable cost per unit. This is the amount each unit sold adds to the \"shared pot\" that covers fixed costs first.",
        "Break-Even Point = Fixed Costs / Contribution per Unit. Example: a clothing shop — rent and salary 15M UZS/month, contribution per item 100,000 UZS. Break-even = 15,000,000 / 100,000 = 150 items.",
        "Margin of Safety = Actual sales – Break-even sales. If the shop sells 180 items, the margin of safety is 30 items — that's how far sales could drop before the business goes into the red.",
        "Important: until break-even is reached, even sales that look large still mean a loss. And if contribution per unit is negative (as sometimes happens with delivery services during discounts), every new order just deepens the loss.",
      ],
      keyTerms: [
        { term: "Fixed vs. Variable Costs", definition: "Fixed costs don't depend on sales volume; variable costs only arise when a unit is sold." },
        { term: "Contribution per Unit", definition: "Selling price minus variable cost — what each unit contributes toward covering fixed costs." },
        { term: "Break-Even Point", definition: "The sales volume at which revenue equals costs — no profit, no loss." },
        { term: "Margin of Safety", definition: "How far actual sales exceed the break-even point." },
      ],
    },
  },
  "2.3": {
    ru: {
      title: "Как прочитать 2 секретных отчёта любой компании за 3 минуты",
      summary:
        "Инвесторы и банкиры проверяют здоровье компании всего по двум документам: Отчёту о прибылях и убытках и Балансу.",
      content: [
        "Income Statement (Отчёт о прибылях и убытках) — это \"видео\" за период (обычно год): Выручка – Себестоимость продаж = Валовая прибыль; минус накладные расходы = Операционная прибыль; минус налоги и проценты = Чистая прибыль.",
        "Пример: выручка 500 млн сум, себестоимость 200 млн → валовая прибыль 300 млн. Накладные расходы 220 млн → операционная прибыль 80 млн. После налогов чистая прибыль ≈ 60 млн сум.",
        "Balance Sheet (Баланс) — это \"фотография\" на конкретную дату: Активы (всё, чем владеет компания) = Обязательства (долги) + Капитал собственников. Пример: активы 1 млрд сум, обязательства 400 млн → капитал = 600 млн сум.",
        "Profit Margins переводят абсолютные цифры в проценты: Валовая маржа = Валовая прибыль / Выручка × 100%; Чистая маржа = Чистая прибыль / Выручка × 100%. IT-компании обычно имеют маржу 70–80%, супермаркеты — 15–25%.",
        "Liquidity (ликвидность) показывает, может ли компания оплатить краткосрочные долги: Current Ratio = Краткосрочные активы / Краткосрочные обязательства, здоровая норма 1.5–2.0. ROCE = Операционная прибыль / Задействованный капитал × 100% показывает эффективность использования капитала.",
      ],
      keyTerms: [
        { term: "Income Statement (2-shakl)", definition: "Отчёт о выручке, расходах и прибыли компании за период." },
        { term: "Balance Sheet (1-shakl)", definition: "Снимок активов, обязательств и капитала компании на конкретную дату." },
        { term: "Profit Margins", definition: "Прибыль, выраженная в процентах от выручки, а не в абсолютных суммах." },
        { term: "Liquidity & ROCE", definition: "Способность платить по краткосрочным долгам и эффективность использования капитала." },
      ],
    },
    en: {
      title: "How to read any company's 2 secret reports in 3 minutes",
      summary:
        "Investors and bankers check a company's health using just two documents: the Income Statement and the Balance Sheet.",
      content: [
        "The Income Statement is a \"video\" over a period (usually a year): Revenue – Cost of Sales = Gross Profit; minus overheads = Operating Profit; minus tax and interest = Net Profit.",
        "Example: 500M UZS revenue, 200M cost of sales → 300M gross profit. 220M overheads → 80M operating profit. After tax, net profit is roughly 60M UZS.",
        "The Balance Sheet is a \"snapshot\" on one specific date: Assets (everything the company owns) = Liabilities (debts) + Equity (owners' capital). Example: 1B UZS in assets, 400M in liabilities → equity = 600M UZS.",
        "Profit Margins turn absolute figures into percentages: Gross Margin = Gross Profit / Revenue × 100%; Net Margin = Net Profit / Revenue × 100%. IT companies typically run 70–80% margins, supermarkets 15–25%.",
        "Liquidity shows whether a company can pay its short-term debts: Current Ratio = Current Assets / Current Liabilities, a healthy range is 1.5–2.0. ROCE = Operating Profit / Capital Employed × 100% shows how efficiently capital is being used.",
      ],
      keyTerms: [
        { term: "Income Statement", definition: "A report of a company's revenue, costs, and profit over a period." },
        { term: "Balance Sheet", definition: "A snapshot of a company's assets, liabilities, and equity on one specific date." },
        { term: "Profit Margins", definition: "Profit expressed as a percentage of revenue, rather than an absolute amount." },
        { term: "Liquidity & ROCE", definition: "The ability to pay short-term debts, and how efficiently capital is being used." },
      ],
    },
  },
  "2.4": {
    ru: {
      title: "Почему число загрузок приложения вводит в заблуждение?",
      summary:
        "Красивые цифры вроде количества загрузок ничего не говорят о том, жив бизнес или умирает. Важны показатели, на основе которых можно действовать.",
      content: [
        "Vanity Metrics (\"показатели тщеславия\") выглядят впечатляюще, но ничего не говорят о реальном здоровье компании: число загрузок, подписчиков, разовых визитов на сайт. Они почти всегда только растут, создавая ложное чувство безопасности.",
        "Actionable Metrics (показатели для действия) помогают принимать реальные решения: доля повторных покупок, удержание клиентов (Retention). Хороший показатель отвечает правилу 3 A's: Actionable (понятно, что делать, если он изменится), Accessible (понятен всей команде), Auditable (проверяем, не поддаётся манипуляции).",
        "Три двигателя роста стартапа: Sticky Engine (клиент настолько привыкает к продукту, что не может его бросить — Payme, Telegram); Viral Engine (каждый пользователь сам приводит друзей); Paid Engine (приводите клиента через рекламу и зарабатываете больше, чем потратили — LTV > CAC).",
        "Pivot — осознанная смена стратегии, когда данные показывают, что текущая идея не работает, хотя продукт улучшается. Это не поражение, а один из самых сильных инструментов предпринимателя (так начинали Instagram и YouTube).",
        "Решение о развороте (pivot) нужно принимать только на основе Actionable Metrics, а не Vanity Metrics — иначе команда будет утешать себя \"ростом загрузок\", продолжая двигаться в тупик.",
      ],
      keyTerms: [
        { term: "Vanity vs. Actionable Metrics", definition: "Показатели тщеславия выглядят красиво, но бесполезны для решений; показатели для действия реально помогают принимать решения." },
        { term: "Paid/Viral/Sticky Growth Engines", definition: "Три основных механизма привлечения новых клиентов в стартапе." },
        { term: "Pivoting", definition: "Осознанная смена направления бизнеса на основе данных о реальном поведении клиентов." },
      ],
    },
    en: {
      title: "Why does app download count lie to you?",
      summary:
        "Flashy numbers like download counts say nothing about whether a business is actually alive or dying. What matters are metrics you can act on.",
      content: [
        "Vanity Metrics look impressive but say nothing about a company's real health: download counts, followers, one-time site visits. They almost always only go up, creating a false sense of safety.",
        "Actionable Metrics help you make real decisions: repeat purchase rate, customer retention. A good metric passes the 3 A's test: Actionable (you know what to do if it changes), Accessible (the whole team understands it), Auditable (verifiable, hard to game).",
        "A startup's three growth engines: the Sticky Engine (a customer gets so used to the product they can't leave — Payme, Telegram); the Viral Engine (every user brings in friends on their own); the Paid Engine (you acquire customers through ads and earn more than you spent — LTV > CAC).",
        "A Pivot is a deliberate change of strategy when the data shows the current idea isn't working, even as the product keeps improving. It isn't failure — it's one of a founder's most powerful tools (this is how Instagram and YouTube started).",
        "A pivot decision should only be made on Actionable Metrics, never Vanity Metrics — otherwise the team comforts itself with \"rising downloads\" while heading straight into a dead end.",
      ],
      keyTerms: [
        { term: "Vanity vs. Actionable Metrics", definition: "Vanity metrics look good but are useless for decisions; actionable metrics genuinely guide decisions." },
        { term: "Paid/Viral/Sticky Growth Engines", definition: "The three core mechanisms a startup uses to acquire new customers." },
        { term: "Pivoting", definition: "A deliberate change of business direction based on real customer behavior data." },
      ],
    },
  },
  "2.5": {
    ru: {
      title: "Открыть новый филиал или вложить деньги в альтернативный проект / недвижимость?",
      summary:
        "Прибыльность проекта недостаточна сама по себе — она должна превышать доходность лучшей упущенной альтернативы.",
      content: [
        "Opportunity Cost (альтернативная стоимость) — ценность лучшей упущенной альтернативы. Если вложить 200 млн сум в кафе и получить 10% (20 млн), а аренда недвижимости дала бы 15% (30 млн), альтернативная стоимость решения — 30 млн, то есть вы теряете 10 млн сум в год.",
        "Три источника финансирования: Internal (личные сбережения/прибыль компании — 100% доли остаётся у вас, но сумма ограничена); Trade Credit/Лизинг (платите в рассрочку, экономите наличные, но обязаны платить в срок); Equity/Инвестор (делите прибыль и риск, нет процентной нагрузки, но делите контроль).",
        "Payback Period (срок окупаемости) = Начальные инвестиции / Годовой денежный поток. Пример: оборудование за 120 млн сум, приносящее 40 млн/год → окупаемость 3 года. Для малого бизнеса идеал — 12–24 месяца.",
        "ARR (средняя годовая доходность) = Средняя годовая прибыль / Начальные инвестиции × 100%. Если ARR ниже вашей лучшей альтернативы (например, 15% от аренды), проект стоит отклонить.",
        "NPV (чистая приведённая стоимость) приводит будущие денежные потоки к сегодняшней стоимости, вычитая начальные инвестиции — потому что 100 млн сум через год стоят меньше, чем 100 млн сум сегодня. Проект стоит принимать только если NPV > 0.",
      ],
      keyTerms: [
        { term: "Sources of Finance", definition: "Способы привлечения денег для бизнеса: внутренние средства, заём, или инвестор/акционерный капитал." },
        { term: "Opportunity Cost", definition: "Ценность лучшей упущенной альтернативы при выборе одного варианта вложения денег." },
        { term: "Payback Period", definition: "Время, за которое вложенные деньги полностью возвращаются." },
        { term: "ARR & NPV", definition: "ARR — средняя годовая доходность проекта; NPV — приведённая к сегодняшнему дню ценность будущих денежных потоков." },
      ],
    },
    en: {
      title: "Open a new branch, or put the money into an alternative project / real estate?",
      summary:
        "A project being profitable isn't enough on its own — it has to beat the return of the best alternative you gave up.",
      content: [
        "Opportunity Cost is the value of the best alternative given up. If you invest 200M UZS in a café and earn 10% (20M), but renting out property would have earned 15% (30M), the opportunity cost of the café is 30M — you're losing 10M UZS a year.",
        "Three sources of finance: Internal (personal savings/company profit — you keep 100% of the stake, but the amount is limited); Trade Credit/Leasing (pay in installments, saves cash, but must be paid on time); Equity/Investor (share profit and risk, no interest burden, but you share control).",
        "Payback Period = Initial investment / Annual cash flow. Example: equipment costing 120M UZS generating 40M/year → 3-year payback. For a small business, the ideal is 12–24 months.",
        "ARR (Average Rate of Return) = Average annual profit / Initial investment × 100%. If ARR is below your best alternative (say, 15% from renting out property), the project should be rejected.",
        "NPV (Net Present Value) brings future cash flows back to today's value and subtracts the initial investment — because 100M UZS a year from now is worth less than 100M UZS today. A project should only go ahead if NPV > 0.",
      ],
      keyTerms: [
        { term: "Sources of Finance", definition: "Ways a business can raise money: internal funds, debt, or equity/investor capital." },
        { term: "Opportunity Cost", definition: "The value of the best alternative given up when choosing one option over another." },
        { term: "Payback Period", definition: "The time it takes for invested money to be fully recovered." },
        { term: "ARR & NPV", definition: "ARR is a project's average annual return; NPV is the present-day value of its future cash flows." },
      ],
    },
  },
  "3.1": {
    ru: {
      title: "Почему клиенты говорят одно в опросе, а делают другое на кассе?",
      summary:
        "То, что говорят люди, и то, что они реально делают, часто расходится. Исследование рынка полно похожих ловушек, если задавать не те вопросы не тем людям.",
      content: [
        "Market-Oriented vs. Product-Oriented: компании, ориентированные на продукт, сначала создают то, что нравится им самим, а потом думают, кому это продать. Компании, ориентированные на рынок, сначала изучают боль и бюджет клиента, а потом создают продукт под это.",
        "Primary Research (первичное исследование) — новые данные, которые вы собираете сами (интервью, наблюдение, A/B-тест цены); дороже и дольше, но даёт точный ответ именно для вашего бизнеса. Secondary Research (вторичное исследование) — готовая статистика (отчёты, данные конкурентов); быстрее и дешевле, но не про вашего конкретного клиента.",
        "Sampling Bias (ошибка выборки) возникает, когда группа опрошенных не отражает реальный целевой рынок. Если опросить только сотрудников IT-парка в центре города, результат не отразит сельские регионы и семьи с низким доходом.",
        "PED (эластичность спроса по цене) = (% изменения спроса) / (% изменения цены). Если |PED| > 1 — спрос эластичен: снижение цены увеличивает общую выручку. Если |PED| < 1 — спрос неэластичен: повышение цены увеличивает выручку, так как спрос почти не падает.",
        "Пример: если цена дорогого кофе выросла на 10%, а продажи упали на 20% — PED = −2 (эластичный спрос). Если цена хлеба выросла на 10%, а продажи упали всего на 2% — PED = −0.2 (неэластичный спрос). Знание своей категории критично перед изменением цены.",
      ],
      keyTerms: [
        { term: "Market Research", definition: "Сбор и анализ данных о клиентах и рынке перед принятием бизнес-решений." },
        { term: "Sampling Bias", definition: "Ошибка, при которой опрошенная группа не отражает реальный целевой рынок." },
        { term: "Price Elasticity of Demand (PED)", definition: "Насколько сильно меняется спрос при изменении цены на 1%." },
      ],
    },
    en: {
      title: "Why do customers say one thing in a survey and do another at the till?",
      summary:
        "What people say and what they actually do often diverge. Market research is full of similar traps when you ask the wrong questions to the wrong people.",
      content: [
        "Market-Oriented vs. Product-Oriented: product-oriented companies build what they like first and figure out who to sell it to later. Market-oriented companies study the customer's pain and budget first, then build a product around it.",
        "Primary Research is new data you collect yourself (interviews, observation, price A/B tests); more expensive and slower, but gives an exact answer for your business. Secondary Research is ready-made statistics (reports, competitor data); faster and cheaper, but not about your specific customer.",
        "Sampling Bias happens when the group surveyed doesn't reflect the real target market. Surveying only IT-park employees downtown won't reflect rural areas or lower-income families.",
        "PED (Price Elasticity of Demand) = (% change in quantity demanded) / (% change in price). If |PED| > 1, demand is elastic: cutting the price raises total revenue. If |PED| < 1, demand is inelastic: raising the price increases revenue since demand barely drops.",
        "Example: if expensive coffee's price rises 10% and sales drop 20%, PED = −2 (elastic). If bread's price rises 10% and sales drop only 2%, PED = −0.2 (inelastic). Knowing which category your product falls into is critical before changing its price.",
      ],
      keyTerms: [
        { term: "Market Research", definition: "Collecting and analyzing data about customers and the market before making business decisions." },
        { term: "Sampling Bias", definition: "An error where the group surveyed doesn't reflect the real target market." },
        { term: "Price Elasticity of Demand (PED)", definition: "How much quantity demanded changes when price changes by 1%." },
      ],
    },
  },
  "3.2": {
    ru: {
      title: "Как компании на самом деле устанавливают цену — вместо того чтобы угадывать?",
      summary:
        "Цена — это не просто \"себестоимость плюс прибыль\". Это один из самых мощных инструментов, формирующих образ бренда в голове клиента.",
      content: [
        "STP: Segmentation (сегментация) делит рынок на группы со схожими потребностями (по возрасту, доходу, привычкам). Targeting (таргетинг) — выбор 1–2 самых выгодных сегментов, где сильные стороны компании совпадают лучше всего. Positioning (позиционирование) — создание чёткого образа в сознании клиента (например, \"самый дешёвый\" или \"самый премиальный\"), часто с помощью Perceptual Map, чтобы найти незанятую нишу (Market Gap).",
        "Value-Based Pricing — цена устанавливается исходя из пользы для клиента, а не из себестоимости (так работает Payme Plus или Apple). Dynamic Pricing — цена меняется в реальном времени в зависимости от спроса и предложения (например, тариф Yandex Go взлетает в дождь).",
        "Penetration Pricing (цена проникновения) — очень низкая цена при выходе на рынок ради быстрого набора клиентов (так начинал Uzum Market). Price Skimming (снятие сливок) — максимально высокая цена на инновационный продукт с постепенным снижением (новый iPhone). Cost-Plus Pricing — себестоимость плюс фиксированная наценка: просто считать, но можно упустить готовность клиента платить больше.",
        "Пример: такси ночью в дождь стоит вдвое дороже — это Dynamic Pricing: машина та же, но спрос вырос. Payme Plus даёт базовые функции бесплатно, а платную подписку предлагает за удобство активным пользователям — это Value-Based Pricing.",
        "Клиента не волнует ваша себестоимость: он платит исходя из пользы и удобства, которые получает. Привязка цены только к себестоимости часто означает упущенные деньги, которые клиент был готов заплатить.",
      ],
      keyTerms: [
        { term: "STP & Positioning", definition: "Сегментация рынка, выбор целевой группы и создание чёткого образа в сознании клиента." },
        { term: "Perceptual Maps", definition: "Карта, размещающая конкурентов по двум осям (например, цена и качество), чтобы найти незанятую нишу." },
        { term: "Value-Based Pricing", definition: "Установка цены на основе пользы для клиента, а не себестоимости." },
        { term: "Dynamic Pricing", definition: "Изменение цены в реальном времени в зависимости от спроса и предложения." },
      ],
    },
    en: {
      title: "How do companies actually set a price, instead of just guessing?",
      summary:
        "Price isn't just \"cost plus profit\". It's one of the most powerful tools shaping how a brand looks inside a customer's head.",
      content: [
        "STP: Segmentation splits the market into groups with similar needs (by age, income, habits). Targeting is picking the 1–2 most profitable segments where the company's strengths fit best. Positioning is creating a clear image in the customer's mind (e.g. \"the cheapest\" or \"the most premium\"), often using a Perceptual Map to find an unoccupied Market Gap.",
        "Value-Based Pricing sets the price based on the benefit to the customer, not the cost (this is how Payme Plus or Apple price things). Dynamic Pricing changes price in real time based on supply and demand (Yandex Go fares spike in the rain).",
        "Penetration Pricing is a very low entry price to win customers fast (how Uzum Market started). Price Skimming is the highest possible price on an innovative product, lowered gradually over time (every new iPhone). Cost-Plus Pricing is cost plus a fixed markup: easy to calculate, but can miss how much a customer was actually willing to pay.",
        "Example: a taxi at night in the rain costs twice as much — that's Dynamic Pricing: same car, higher demand. Payme Plus gives basic features for free and charges a subscription for convenience to active users — that's Value-Based Pricing.",
        "The customer doesn't care about your costs: they pay based on the benefit and convenience they get. Tying price only to cost usually means leaving money on the table that the customer would have paid.",
      ],
      keyTerms: [
        { term: "STP & Positioning", definition: "Segmenting the market, picking a target group, and building a clear image in the customer's mind." },
        { term: "Perceptual Maps", definition: "A map placing competitors on two axes (e.g. price and quality) to find an unoccupied niche." },
        { term: "Value-Based Pricing", definition: "Setting price based on the benefit to the customer rather than the cost." },
        { term: "Dynamic Pricing", definition: "Changing price in real time based on supply and demand." },
      ],
    },
  },
  "3.3": {
    ru: {
      title: "Откуда берутся первые 100 платящих клиентов?",
      summary:
        "Отличный продукт — только половина успеха. Вторая половина — доставить его клиенту через правильный канал, а не самый дорогой.",
      content: [
        "Unscalable Early Sales (не масштабируемые ранние продажи): по Полу Грэму, стартапы не взлетают сами — их нужно вручную подталкивать первое время. Лично писать первым 20 клиентам, доставлять продукт самому, подключаться к уже существующим площадкам (Telegram-каналы, прилавки местных магазинов) вместо создания нового канала с нуля — всё это не масштабируется на 1000 клиентов, но отлично работает для первых 10–20.",
        "Direct Channel (прямой канал, без посредников) — 100% прибыли остаётся у вас, но клиентов приходится искать самому. Пример: товар за 50 000 сум с себестоимостью 20 000 сум даёт полные 30 000 сум прибыли без комиссий.",
        "Marketplace Channel — платформа вроде Uzum Market даёт доступ к готовым миллионам покупателей за комиссию 10–25%. Тот же товар за 50 000 сум при комиссии 15% (7 500 сум) и себестоимости 20 000 сум даёт 22 500 сум прибыли — меньше, чем Direct, но гораздо больше видимости.",
        "Retail Channel (розница) — товар идёт от завода через оптового дистрибьютора в магазины; позволяет охватить большую территорию, но каждое звено добавляет наценку, а деньги часто возвращаются с задержкой (Nasiya/рассрочка).",
        "Omnichannel Distribution объединяет офлайн-магазин, приложение и Telegram-бот в единый бесшовный опыт — именно так PVZ-пункты Uzum Market сочетают онлайн-заказ с привычным офлайн-получением, что быстро завоевало доверие на рынке, ещё не привыкшем к онлайн-покупкам.",
      ],
      keyTerms: [
        { term: "Distribution Channels", definition: "Пути, которыми продукт доходит от производителя до конечного покупателя." },
        { term: "Omnichannel", definition: "Единый бесшовный опыт покупки через все каналы — офлайн, приложение, мессенджер." },
        { term: "Unscalable Early Sales", definition: "Немасштабируемые, но очень эффективные ручные методы привлечения первых клиентов." },
      ],
    },
    en: {
      title: "Where do the first 100 paying customers come from?",
      summary:
        "A great product is only half the battle. The other half is getting it to the customer through the right channel — not the most expensive one.",
      content: [
        "Unscalable Early Sales: per Paul Graham, startups don't take off on their own — they need to be manually pushed at first. Personally messaging the first 20 customers, delivering the product yourself, plugging into channels that already have your audience (Telegram groups, local shop counters) instead of building a new channel from scratch — none of this scales to 1,000 customers, but it works brilliantly for the first 10–20.",
        "The Direct Channel (no middlemen) keeps 100% of the profit with you, but you have to find customers yourself. Example: a 50,000 UZS item costing 20,000 UZS to make nets the full 30,000 UZS profit with no commission.",
        "The Marketplace Channel — a platform like Uzum Market gives access to millions of ready buyers for a 10–25% commission. The same 50,000 UZS item, at a 15% commission (7,500 UZS) and 20,000 UZS cost, nets 22,500 UZS profit — less than Direct, but far more visibility.",
        "The Retail Channel — goods go from factory through a wholesale distributor into shops; it reaches a wide area, but every link adds a markup, and money often comes back late (trade credit).",
        "Omnichannel Distribution unifies an offline store, an app, and a Telegram bot into one seamless experience — this is exactly how Uzum Market's pickup points combine online ordering with familiar offline collection, which quickly won trust in a market not yet used to buying online.",
      ],
      keyTerms: [
        { term: "Distribution Channels", definition: "The routes a product travels from producer to final customer." },
        { term: "Omnichannel", definition: "A single, seamless buying experience across every channel — offline, app, messenger." },
        { term: "Unscalable Early Sales", definition: "Hands-on, non-scalable but highly effective methods for winning the first customers." },
      ],
    },
  },
  "3.4": {
    ru: {
      title: "Почему покупка рекламы для слабого продукта убивает компанию?",
      summary:
        "Если продукт ещё не достиг соответствия рынку, реклама не чинит проблему — она только ускоряет банкротство.",
      content: [
        "CAC (Customer Acquisition Cost, стоимость привлечения клиента) = Общие расходы на маркетинг и продажи / Число новых клиентов. Пример: 100 млн сум на рекламу и 2 000 новых клиентов → CAC = 50 000 сум.",
        "LTV (Customer Lifetime Value, пожизненная ценность клиента) = Средняя прибыль с покупки × Среднее число повторных покупок. Если клиент купил только раз и принёс 30 000 сум — LTV = 30 000. Если клиент возвращается 15 раз в год по 10 000 сум — LTV = 150 000 сум.",
        "Правило: LTV должна быть минимум в 3 раза больше CAC. В провалившемся стартапе LTV (30 000) оказалась ниже CAC (50 000) — компания теряла деньги на каждом клиенте, и чем больше рекламы покупала, тем быстрее банкротилась.",
        "Retention Curve (кривая удержания) показывает, сколько из первых клиентов остаются активными со временем. У хорошего продукта кривая сначала падает, а потом \"выравнивается\"; у плохого — продолжает падать к нулю. Проверять эту кривую нужно до, а не после покупки рекламы.",
        "The Sean Ellis Test спрашивает клиентов напрямую: \"Как вы себя почувствуете, если наш продукт завтра исчезнет?\" Если минимум 40% отвечают \"очень расстроюсь\" — это сильный сигнал Product-Market Fit. North Star Metric — единственная цифра, которая лучше всего отражает реальную ценность для клиента (для Airbnb — забронированные ночи, для Payme — активные транзакции в месяц).",
      ],
      keyTerms: [
        { term: "Product-Market Fit", definition: "Момент, когда рынок действительно хочет ваш продукт, подтверждённый реальным поведением, а не словами." },
        { term: "CAC vs. LTV", definition: "Стоимость привлечения клиента должна быть минимум втрое меньше его пожизненной ценности." },
        { term: "Retention Cohorts", definition: "Группы клиентов, отслеживаемые по тому, сколько из них остаются активными со временем." },
        { term: "North Star Metric", definition: "Единственный ключевой показатель, отражающий реальную ценность продукта для клиента." },
      ],
    },
    en: {
      title: "Why does buying ads for a weak product kill the company?",
      summary:
        "If a product hasn't reached product-market fit yet, advertising doesn't fix the problem — it just speeds up the bankruptcy.",
      content: [
        "CAC (Customer Acquisition Cost) = Total marketing and sales spend / Number of new customers. Example: 100M UZS on ads and 2,000 new customers → CAC = 50,000 UZS.",
        "LTV (Customer Lifetime Value) = Average profit per purchase × Average number of repeat purchases. If a customer bought only once and generated 30,000 UZS, LTV = 30,000. If a customer returns 15 times a year at 10,000 UZS each, LTV = 150,000 UZS.",
        "Rule of thumb: LTV should be at least 3× CAC. In the failed startup example, LTV (30,000) was below CAC (50,000) — the company lost money on every customer, and the more ads it bought, the faster it went bankrupt.",
        "The Retention Curve shows how many of the early customers stay active over time. A good product's curve drops at first, then \"flattens out\"; a bad product's curve keeps dropping toward zero. This curve should be checked before buying ads, not after.",
        "The Sean Ellis Test asks customers directly: \"How would you feel if our product disappeared tomorrow?\" If at least 40% say \"very disappointed\", that's a strong Product-Market Fit signal. A North Star Metric is the one number that best reflects real customer value (for Airbnb, nights booked; for Payme, monthly active transactions).",
      ],
      keyTerms: [
        { term: "Product-Market Fit", definition: "The point where the market genuinely wants your product, proven by real behavior, not words." },
        { term: "CAC vs. LTV", definition: "Customer acquisition cost should be at least 3x lower than a customer's lifetime value." },
        { term: "Retention Cohorts", definition: "Groups of customers tracked over time to see how many remain active." },
        { term: "North Star Metric", definition: "The single key metric that best reflects a product's real value to customers." },
      ],
    },
  },
  "3.5": {
    ru: {
      title: "Как бренды выживают, когда их продукт устаревает?",
      summary:
        "Каждый продукт рождается, растёт, достигает зрелости и в итоге устаревает — но бренды, которые это понимают, успевают переизобрести себя вовремя.",
      content: [
        "Product Life Cycle (жизненный цикл продукта) состоит из четырёх стадий: Introduction (внедрение — продажи низкие, маркетинг дорогой), Growth (рост — продукт узнают, продажи быстро растут, появляются конкуренты), Maturity (зрелость — рост замедляется, рынок насыщен), Decline (спад — продажи падают из-за новой технологии или конкурента).",
        "Ошибка Nokia была в том, что компания восприняла стадию зрелости как вечную безопасность и не перешла на сенсорные экраны вовремя — и быстро скатилась в спад.",
        "Extension Strategies (стратегии продления) не дают продукту скатиться в спад: выход на новые рынки, обновление дизайна, новые способы применения, изменение цены. Telegram добавил Stories, Premium и Stars — классический пример: ядро продукта не изменилось, но новые слои вернули продукт в стадию роста.",
        "BCG Matrix делит продукты компании на 4 категории по росту рынка и доле на нём: Stars (звёзды — высокий рост и доля, нужны большие инвестиции), Cash Cows (дойные коровы — низкий рост, высокая доля, стабильно приносят деньги), Question Marks (вопросительные знаки — высокий рост, низкая доля), Dogs (собаки — низкий рост, низкая доля, кандидаты на закрытие). Деньги от \"дойных коров\" финансируют \"звёзды\".",
        "При выходе на новый рынок: Standardisation — продавать одинаковый продукт везде (iPhone одинаков в Ташкенте и Токио). Glocalisation (глобальный + локальный) — адаптировать продукт под местную культуру, сохраняя силу глобального бренда (McDonald's без говядины в Индии). Игнорирование местных особенностей может привести к полному отторжению продукта на новом рынке.",
      ],
      keyTerms: [
        { term: "Product Life Cycle (PLC)", definition: "Четыре стадии, которые проходит продукт: внедрение, рост, зрелость и спад." },
        { term: "BCG Matrix", definition: "Инструмент классификации продуктов компании по росту рынка и доле на нём." },
        { term: "Glocalisation", definition: "Адаптация глобального продукта под местную культуру и потребности." },
      ],
    },
    en: {
      title: "How do brands survive once their product gets old?",
      summary:
        "Every product is born, grows, matures, and eventually gets old — but brands that understand this manage to reinvent themselves in time.",
      content: [
        "The Product Life Cycle has four stages: Introduction (sales are low, marketing is expensive), Growth (the product becomes known, sales rise fast, competitors appear), Maturity (growth slows, the market is saturated), Decline (sales fall, usually due to new technology or a competitor).",
        "Nokia's mistake was treating the maturity stage as permanent safety and not moving to touchscreens in time — it slid into decline quickly as a result.",
        "Extension Strategies keep a product from sliding into decline: entering new markets, refreshing the design, offering new uses, or changing the price. Telegram adding Stories, Premium, and Stars is a classic example: the core product didn't change, but new layers pushed it back into a growth stage.",
        "The BCG Matrix splits a company's products into 4 categories by market growth and market share: Stars (high growth, high share, need heavy investment), Cash Cows (low growth, high share, reliably generate cash), Question Marks (high growth, low share), Dogs (low growth, low share, candidates for discontinuation). Cash from the Cash Cows funds the Stars.",
        "Entering a new market: Standardisation means selling the same product everywhere (an iPhone is the same in Tashkent and Tokyo). Glocalisation (global + local) adapts the product to local culture while keeping the global brand's strength (McDonald's drops beef in India). Ignoring local differences can get a product rejected outright in a new market.",
      ],
      keyTerms: [
        { term: "Product Life Cycle (PLC)", definition: "The four stages a product goes through: introduction, growth, maturity, and decline." },
        { term: "BCG Matrix", definition: "A tool for classifying a company's products by market growth and market share." },
        { term: "Glocalisation", definition: "Adapting a global product to local culture and needs." },
      ],
    },
  },
};

export function getLessonTranslation(
  lessonId: string,
  language: "ru" | "en"
): LessonContentTranslation | undefined {
  return lessonTranslations[lessonId]?.[language];
}
