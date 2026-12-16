# Project: Karvon (`karvon.uz`) — Interactive Uzbek Business Education Platform

## 1. Mission & Product Vision
Build Karvon, a mobile-first, fast, modern interactive learning website in Uzbek that teaches Cambridge International AS & A Level Business (9609) and IB Business Management concepts to high school students in Uzbekistan through real-world company autopsies (inspired by the storytelling style of *Modern MBA* and *Acquired*).

- Core Metaphor ("Karvon" = Caravan): The curriculum is structured as 5 Stops (`5 Bekat`) along a journey, containing 5 lessons each (25 lessons total).
- Zero-Backend V1 Architecture: No user logins, no passwords, and no external databases. Everything works out-of-the-box using static/MDX/JSON content collections and browser localStorage.
- Ethical Finance Constraint: Do NOT use interest-based bank deposits or interest-bearing loans as benchmarks. For opportunity cost and investment appraisal comparisons, use real asset-backed benchmarks (e.g., commercial property rental yield or existing wholesale trade profit-sharing).

## 2. Visual & Brand Identity System (`Karvon` Brand Identity)
- Overall Aesthetic: Clean, modern fintech/edtech UI rooted in warm Central Asian tones—approachable, crisp, and data-forward rather than sterile Silicon Valley blue or overly ornate craft decor.
- Color Palette (Strict Adherence):
  - Background Canvas: Soft Warm Sand Cream (`#FAF6F0`)
  - Card Surfaces: Pure White (`#FFFFFF`) with hairline subtle borders (`1px solid #E2E8F0`) and soft, minimal elevation
  - Primary Brand & Positive Metrics: Samarkand Turquoise Teal (`#0E7490`)
  - Secondary Accent & Highlights: Warm Apricot Amber (`#D97706`)
  - Primary Typography & Dark Contrast: Deep Indigo Slate (`#1E293B`)
- Logo Mark (SVG in Top-Left Navbar): A clean, flat geometric mark combining a subtle Samarkand pointed arch outline with 5 ascending growth nodes/bars inside (representing the 5 *Bekat* stops and business growth), paired with a clean geometric sans-serif `karvon` wordmark.
- Typography (Google Fonts with clean Uzbek `o‘` / `g‘` Latin support):
  - Headings: Plus Jakarta Sans or Space Grotesk (Bold, generous negative space around headlines)
  - Body Text: Inter (high legibility on mobile)
  - Numbers, Calculators & Formulas: JetBrains Mono
- UI & Data Layout Rules:
  - DO: Use clean, pattern-free rectangular cards with rounded corners (`12px`–`16px`), interactive UZS sliders, pill badges, progress trackers, and sharp bar/donut charts comparing revenue (*Daromad*), expenses (*Xarajat*), and net profit (*Sof foyda*).
  - DON'T: Do NOT put decorative traditional/ikat corner borders or heavy patterns inside functional UI cards, charts, or calculators—keep the Uzbek cultural warmth in the #FAF6F0 / #0E7490 / #D97706 color palette, language, and local company case studies so numbers and UI controls stay the focal point.
- Icons: Use lucide-react clean line icons throughout.

## 3. Tech Stack & Content Architecture
- Framework: Next.js (App Router) + TypeScript + Tailwind CSS.
- Modular Content Contract: Store lessons as structured JSON/MDX files in content/lessons/ and curriculum metadata in data/curriculum.ts so adding Lessons 1.2 through 5.5 requires ONLY dropping a new lesson file without editing UI components.
- Analytics Ready: Include clean placeholders/hooks for Vercel Web Analytics (`@vercel/analytics`) so unique visitors and lesson completions are tracked without user accounts.
- Deployment Target: Ready to deploy immediately to Vercel with zero environment secrets required.

## 4. Complete Site Map & Navigation
### Top Navigation Bar (Clean & Minimal)
- Left: karvon geometric SVG logo mark
- Center Links: `5 Bekat` (`/library`) | `Video Darslar` (`/videos` with a subtle Amber "SOON" pill badge) | `Kalkulyatorlar` (`/tools`) | `Kompaniyalar` (`/companies`) | `Lug‘at` (`/glossary`)
- Right CTA: `Telegram ↗` (`https://t.me/karvon_biz`)

### A. Homepage (`/`)
1. Hero Section:
   - Pill Badge: Cambridge A-Level 9609 & IB Business • O‘zbek tilida
   - Headline: *"Karvon — Xalqaro biznes bilimlari real kompaniyalar misolida."*
   - Subheadline: *"Quruq darsliklarsiz. Oqtepa Lavash, Uzum, Korzinka, Payme va Apple kabi real kompaniyalar tahlili orqali biznesni noldan strategiyagacha o‘rganing."*
   - Primary CTA (`#0E7490` button): "1-Bekatdan boshlash" (`/bekat-1/added-value`)
   - Secondary CTA: "Telegram kanalga qo‘shilish"
2. The 5 Stops Route Map (`5 Bekat`):
   - Clean, pattern-free interactive journey cards showing live user completion progress from localStorage (`0/5`, 1/5, etc.) with Turquoise Teal completed states and Apricot Amber active milestones:
     - 1-Bekat: Noldan Boshlash *(Starting From Zero — 5 dars)*
     - 2-Bekat: Pul va Omon Qolish Matematikasi *(Survival Math — 5 dars)*
     - 3-Bekat: Mijoz Topish va Narx Sirlari *(Customers & Pricing — 5 dars)*
     - 4-Bekat: Tizim va Masshtab *(Operations & Scale — 5 dars)*
     - 5-Bekat: Raqobat va Katta Strategiya *(Competition & Big Moves — 5 dars)*
3. Weekly Case Challenge Card (`Haftalik Keys`):
   - Clean white card with Amber accent badge posing one real Uzbek business dilemma (e.g., *"Toshkentdagi mahalliy kitob do‘koni Uzum Market bilan qanday raqobatlasha oladi?"*) and a button linking to Telegram to submit a 3-sentence strategy.
4. Video Lessons Teaser Banner:
   - Compact banner previewing upcoming *Modern MBA / Acquired*-style Uzbek video breakdowns with a link to /videos.

### B. Curriculum Library (`/library`)
- Displays all 5 *Bekat* tracks and all 25 lessons populated from data/curriculum.ts.
- Published lessons (starting with Lesson 1.1) are clickable; upcoming lessons display a sleek *"Tez kunda"* pill badge and preview their anchor company and Cambridge/IB concepts.

### C. Video Darslar Page (`/videos` — Dedicated "SOON / Tez Kunda" Hub)
- A dedicated page for upcoming Uzbek video lessons (*Modern MBA / Acquired*-style visual explainers mapped to the 5 *Bekat* stops).
- Features on `/videos`:
  - Prominent `TEZ KUNDA • SOON` badge and headline: *"Video darslar ustida ishlayapmiz"*
  - Preview grid of the first 5 planned video episodes (e.g., *1. Novvoyxona va Apple siri: Qo‘shilgan qiymat*, *2. Yandex Go va Korzinka pul dvigatellari*, *3. Oqtepa Lavash oshxona tiqinlari*) with estimated durations (`6–8 daqiqa`) and "Tez kunda" status tags.
  - Direct CTA card to join the Telegram channel to get notified the moment Episode 1 drops, plus a link back to start reading the interactive text lessons right now.
### D. The 5-Block Lesson Page (`/bekat-[trackId]/[lessonSlug]`)
Every lesson page renders from a single clean template with these exact 5 vertical blocks:
1. Header & Optional Video Slot: Track badge (`1-Bekat • 1-Dars`), reading time (`4 daqiqa`), syllabus tags (`Cambridge 9609 • IB`), clickable company tags (linking to /companies`), and a responsive YouTube embed player (gracefully hidden when `youtubeId is empty).
2. Block 1 — "Bilasizmi?" Company Hook & Story: Crisp editorial typography with horizontal flow diagrams, comparison tables, and callout quotes on Pure White (`#FFFFFF`) cards.
3. Block 2 — Bilingual Concept Breakdown & Hover/Tap Glossary: Uzbek explanation where highlighted English terms (`<Term id="added-value">Added Value</Term>`) open a crisp popover/modal card showing:
   - Plain Uzbek explanation
   - Official Cambridge 9609 / IB definition
   - Uzbek/Russian accounting equivalent
4. Block 3 — Interactive "Founder Sandbox" Widget: Embedded live UZS slider calculator/simulator with sharp bar/donut visualizers comparing *Daromad* (Revenue), *Xarajat* (Expenses), and *Sof foyda* (Net Profit).
5. Block 4 — 3-Bullet Key Takeaways + Collapsible "A-Level & IB Pro Box":
   - A 3-bullet summary card.
   - An expandable accordion box (`"🎓 A-Level & IB Pro Box — Xalqaro imtihon formulalari"`) containing formal formulas and exam nuances.
6. Bottom Navigation & Shareable Proof Card Trigger:
   - "Darsni yakunlash" button (`#0E7490`): saves completion to localStorage, updates the progress bar, and opens a Shareable "Concept Unlocked" Proof Card modal when all 5 lessons in a *Bekat* are completed—allowing the student to type their name and download a clean PNG card (styled in #0E7490 Turquoise Teal, #D97706 Amber, and #1E293B Indigo Slate, formatted for Telegram/Instagram Stories via HTML5 Canvas or `html-to-image`).
   - "Keyingi darsga o‘tish →" button.

### E. Practical Uzbek Business Calculators (`/tools`)
Build 3 interactive, slider-driven UZS calculators (pattern-free cards with live visual bar/donut breakdown):
1. Qo‘shilgan Qiymat (`Added Value`) & Novvoyxona Simulyatori (also embedded in Lesson 1.1)
2. Zararsizlik Nuqtasi (`Break-Even`) Kalkulyatori: Monthly rent + fixed salaries vs. selling price & unit variable cost → outputs exact monthly/daily units needed to break even + visual chart.
3. Loyiha vs. Muqobil Sarmoya (`Opportunity Cost`) Kalkulyatori: Compares investing X million UZS into a new business venture vs. a real asset-backed benchmark (such as commercial property rental yield or existing wholesale trade at a configurable 8%`–`25% hurdle rate, default `15%`). No interest-based bank comparisons.

### F. Bilingual Business Glossary (`/glossary`)
- Searchable, filterable A–Z index powered by data/glossary.json (same source used by in-lesson <Term> tooltips).

### G. Company Autopsy Hub (`/companies`)
- Browsable directory of real companies analyzed across the curriculum (*Oqtepa Lavash*, *Uzum*, *Korzinka*, *Payme*, *Click*, *Artel*, *Apple*, *Netflix*, *Yandex Go*).
- Each company card displays its Business Model, Main Revenue Engine, Core Moat, and automatically lists clickable links to every lesson where that company appears.

## 5. Complete 25-Lesson Curriculum Data (`data/curriculum.ts`)
Populate data/curriculum.ts with all 5 *Bekat* tracks and all 25 exact lessons:
### 1-Bekat: Noldan Boshlash (Starting From Zero)
1. Oddiy novvoyxona 5 000 so‘mlik unni qanday qilib 25 000 so‘mlik tortga aylantiradi? | Companies: Local Bakery, Apple | Concepts: Added Value, Revenue, Cost of Sales, Gross Profit (Cambridge 9609 1.1.3 / IB 1.1)
2. 4 Pul Dvigateli: Korzinka, Netflix va Yandex Go aslida qanday pul topadi? | Companies: Korzinka, Netflix, Yandex Go | Concepts: Business Models, Subscription, Marketplace Platform, Network Effects (Cambridge 1.1 / IB 1.1)
3. Jamg‘armangizni yo‘qotmasdan g‘oyani qanday sinash mumkin? | Companies: Oqtepa Lavash, Zappos | Concepts: Customer Discovery, Mom Test, Minimum Viable Product (MVP), Build-Measure-Learn (Lean Startup / YC)
4. Biznes yashab qolishi uchun kimlar yutishi kerak? | Companies: Korzinka | Concepts: SMART Objectives, Mission & Vision, Stakeholder Conflict (Cambridge 1.4–1.5 / IB 1.3–1.4)
5. Rasmiylashtirish: Qachon YaTT va qachon MChJ ochish kerak? | Companies: Artel, Payme | Concepts: Legal Structures (YaTT, MChJ, AJ), Limited Liability, Social Enterprise (Cambridge 1.2 / IB 1.2)

### 2-Bekat: Pul va Omon Qolish Matematikasi (Survival Math)
6. Nega gavjum Toshkent kafesi ham bankrot bo‘lishi mumkin? | Companies: Korzinka | Concepts: Cash Flow vs. Profit, Working Capital Cycle, Overtrading (Cambridge AS Topic 5 / IB 3.7)
7. Har bir sotuvchi birinchi navbatda bilishi shart bo‘lgan sehrli raqam | Companies: Uzum Tezkor | Concepts: Fixed vs. Variable Costs, Contribution per Unit, Break-Even Point (Zararsizlik nuqtasi), Margin of Safety (Cambridge Topic 5 / IB 3.3)
8. Istalgan kompaniyaning 2 ta maxfiy hisobotini 3 daqiqada o‘qish | Companies: Payme, Click, Uzum | Concepts: Income Statement (2-shakl), Balance Sheet (1-shakl), Profit Margins, Liquidity & ROCE (Cambridge 10.1–10.2 / IB 3.4–3.6)
9. Nega ilova yuklanishlar soni aldaydi? (Haqiqiy o‘sishni o‘lchash) | Companies: Uzum Market | Concepts: Vanity vs. Actionable Metrics, Paid/Viral/Sticky Growth Engines, Pivoting (Lean Startup)
10. Yangi filial ochishmi yoki pulni muqobil loyiha / ko‘chmas mulkka tikishmi? | Companies: Uzum Nasiya, Korzinka | Concepts: Sources of Finance (Equity, Trade Credit/Nasiya, Profit-Sharing), Opportunity Cost, Payback Period, ARR & NPV (Cambridge 1.1.2, 5.2, 10.3 / IB 3.2, 3.8)

### 3-Bekat: Mijoz Topish va Narx Sirlari (Customers & Pricing)
11. Nega mijozlar so‘rovnomada boshqa gap aytib, kassada boshqa ish qiladi? | Companies: Korzinka | Concepts: Market Research, Sampling Bias, Price Elasticity of Demand (PED) (Cambridge 3.1–3.2 / IB 4.3–4.4)
12. Kompaniyalar narxni taxmin qilish o‘rniga qanday belgilaydi? | Companies: Payme, Yandex Go | Concepts: STP & Positioning, Perceptual Maps, Value-Based Pricing, Dynamic Pricing (Cambridge Topic 3, 8.2 / IB 4.5)
13. Birinchi 100 ta to‘lovchi mijoz qayerdan keladi? | Companies: Uzum | Concepts: Distribution Channels, Omnichannel, Unscalable Early Sales (YC / Cambridge 3.3)
14. Nega kuchsiz mahsulotga reklama sotib olish kompaniyani o‘ldiradi? | Companies: Payme | Concepts: Product-Market Fit, Retention Cohorts, CAC vs. LTV, North Star Metric (YC Growth)
15. Mahsulot eskirganda brendlar qanday tirik qoladi? | Companies: Telegram, Artel | Concepts: Product Life Cycle (PLC), BCG Matrix, Glocalisation (Cambridge Topic 3, 8.2 / IB 4.2, 4.5)
### 4-Bekat: Tizim va Masshtab (Operations & Scale)
16. Nega bitta sekin kassir 20 daqiqalik navbat paydo qiladi? | Companies: Oqtepa Lavash | Concepts: Production Methods, Capacity Utilisation, Operations Bottlenecks, Critical Path Analysis (Wharton Ops / Cambridge 4.1, Topic 9 / IB 5.2, 5.6)
17. Tovarni omborda ushlash kerakmi yoki hamkorlar yetkazib bersinmi? | Companies: Uzum Market, Toyota | Concepts: Inventory Management, Just-in-Time (JIT), Outsourcing, Vertical Integration (Cambridge 4.2–4.3 / IB 5.3)
18. 100 ta filialda sifatni qanday bir xil ushlab turish mumkin? | Companies: Artel, Oqtepa Lavash | Concepts: Quality Control (QC) vs. Quality Assurance (QA), TQM, Kaizen, R&D (Cambridge Topic 9 / IB 5.3, 5.8)
19. Qachon ko‘proq odam yollash kompaniyani sekinlashtiradi? | Companies: Artel | Concepts: Organisational Structure (Tall vs. Flat), Span of Control, Delegation, Delayering (Cambridge Topic 2, 7 / IB 2.1–2.2)
20. Nega oylik oshishi 60 kundan keyin motivatsiya bermay qo‘yadi? | Companies: Artel | Concepts: Maslow, Herzberg Two-Factor Theory, Financial vs. Non-Financial Incentives, Leadership Styles (Cambridge Topic 2, 7 / IB 2.3–2.5)

### 5-Bekat: Raqobat va Katta Strategiya (Competition & Big Moves)
21. Nega supermarketlar qiynaladi, tor yo‘nalishlar (niche) esa gullaydi? | Companies: Korzinka Mahalla | Concepts: Porter's Five Forces, Porter's Generic Strategies, SWOT Analysis (Cambridge 6.1–6.2 / IB Toolkit)
22. Raqobatchilar sizdan nusxa ko‘chirishini to‘xtatadigan 7 ta ustunlik | Companies: Uzum, Netflix, Apple | Concepts: Competitive Moats (7 Powers: Scale, Network Effects, Counter-Positioning, Switching Costs, Branding, Cornered Resource, Process Power) (Acquired / Helmer)
23. Qoidalar bir kechada o‘zgarganda qurish, sotib olish yoki yo‘nalishni o‘zgartirish | Companies: Click, Payme | Concepts: Ansoff Matrix, Mergers & Joint Ventures, Force Field Analysis, Decision Trees (Cambridge 1.3.3, 6.2 / IB 1.5, Toolkit)
24. Dollar kursi va inflyatsiya kompaniya foydasini qanday qayta yozadi? | Companies: Artel | Concepts: PESTLE Analysis, Exchange Rate Appreciation/Depreciation, Inflation, Crisis Management (Cambridge 6.1–6.2 / IB 1.6, 5.7)
25. Yakuniy CEO Sinovi: Muammoli biznesni qutqaring | Companies: Integrated Capstone | Concepts: Full Synthesis across Finance, Marketing, Operations & Strategy (Cambridge AO1–AO4 / IB Paper 3)

## 6. Seed Data for Lesson 1.1 (`1-bekat/added-value`) — Make 100% Live
Populate data/glossary.json and full Lesson 1.1 with this exact Uzbek content:
- Title: Oddiy novvoyxona 5 000 so‘mlik unni qanday qilib 25 000 so‘mlik tortga aylantiradi?
- Hook: Compare buying raw flour, eggs, sugar, and cream in a Tashkent bazaar for 5,000–7,000 UZS vs. a Chilonzor/Yunusobod bakery selling the finished cake for 30,000 UZS—and Apple selling $450–$500 of hardware components as a $1,199 iPhone.
- 4 Levers Table: Convenience (*Korzinka Go / Uzum Tezkor*), Packaging & Branding, Speed & Trust (*Oqtepa Lavash*), Customer Experience (Barbershop).
- Interactive Sandbox: Sliders for Input Cost (`5,000–20,000 UZS`, default 8,000`), Packaging (`0–10,000 UZS, default 2,000`), and Selling Price (`10,000–60,000 UZS, default 30,000`), showing real-time `Added Value (`22,000 UZS`), Gross Profit (`20,000 UZS`), clean bar comparison (*Daromad* vs. *Xarajat* vs. *Sof foyda*), and dynamic founder feedback.
- Pro Box: Official Cambridge 9609 (Topic 1.1.3) & IB Business Management (Topic 1.1) formula: Added Value = Selling Price - Cost of Bought-in Materials, noting why Added Value != Profit (overheads not yet deducted).

Ha, hamma sahifalar (pages) va barcha 25 ta darsning sarlavhalari hamda tuzilmasi kiritilgan — lekin bitta muhim farqni aniq bilishingiz kerak:
 1 Barcha sahifalar (Pages) 100% kiritilgan:
 ◦ Bosh sahifa (/) — 5 Bekat xaritasi + Haftalik Keys + Video teaser
 ◦ Kutubxona (/library) — barcha 5 Bekat va 25 ta dars ro‘yxati
 ◦ Video darslar (/videos) — alohida "SOON / Tez kunda" sahifasi
 ◦ Kalkulyatorlar (/tools) — 3 ta interaktiv UZS kalkulyatori
 ◦ Kompaniyalar (/companies) — Oqtepa Lavash, Uzum, Korzinka, Payme, Click, Artel, Apple, Netflix, Yandex Go profillari
 ◦ Lug‘at (/glossary) — A–Z qidiruvli lug‘at + dars ichidagi Hover kartochkalar
 ◦ Dars sahifasi shabloni (/bekat-[trackId]/[lessonSlug]) — 5 blokli shablon + Proof Card sertifikat generatori
 2 25 ta darsning holati:
 ◦ Barcha 25 ta darsning sarlavhasi, kompaniyalari va A-Level/IB mavzulari (1.1 dan 5.5 gacha) CLAUDE.md ichidagi data/curriculum.ts ro‘yxatida to‘liq bor — shuning uchun kutubxonada 25 ta darsning hammasi ko‘rinadi.
 ◦ To‘liq matni (5 blokli maqola + simulyator + Pro Box): Hozirgi CLAUDE.md faylida faqat 1.1-darsning to‘liq matni jonli (Seed data) sifatida yozilgan, qolgan 24 ta dars (1.2 dan 5.5 gacha) esa yuqoridagi chatda tayyor yozib berilgan holda turibdi.
Do‘stingiz nima qilishi kerak?
 1 Avval shu CLAUDE.md bilan saytning o‘zini va 1.1-darsni ishga tushiradi (10–15 daqiqa).
 2 Keyin chatda tayyor yozilgan 1.2–1.5, 2.1–2.5, 3.1–3.5, 4.1–4.5 va 5.1–5.5 dars matnlarini content/lessons/papkasiga nusxalab qo‘shadi (yoki Claude Code’ga "Mana shu 1.2–1.5 dars matnlarini JSON fayl qilib content/lessons/ ga qo‘sh" deb beradi) — shunda 25 ta darsning hammasi to‘liq ochiladi
