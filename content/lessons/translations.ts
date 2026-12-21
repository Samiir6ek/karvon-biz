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
        "It's important not to confuse added value with net profit. Rent, wages, electricity, and other costs haven't been subtracted yet — those come later, to get gross profit and eventually net profit.",
        "Businesses raise added value in three ways: branding (people pay more for a name, like Apple), convenience/speed (fast delivery, like Tezbor), or service quality (like Oqtepa Lavash's cleanliness and service).",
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
};

export function getLessonTranslation(
  lessonId: string,
  language: "ru" | "en"
): LessonContentTranslation | undefined {
  return lessonTranslations[lessonId]?.[language];
}
