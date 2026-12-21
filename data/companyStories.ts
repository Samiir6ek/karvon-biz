export type StoryStat = {
  value: string;
  label: string;
};

export type TimelineEntry = {
  period: string;
  description: string;
};

export type GlossaryCallout = {
  term: string;
  englishTerm: string;
  definition: string;
};

export type StorySection = {
  heading: string;
  paragraphs: string[];
  glossary?: GlossaryCallout;
};

export type StoryTranslation = {
  title: string;
  subtitle: string;
  content: string[];
};

export type CompanyStory = {
  issueNumber: number;
  slug: string;
  category: string;
  companyName: string;
  readTime: string;
  title: string;
  subtitle: string;
  stats: StoryStat[];
  timeline: TimelineEntry[];
  sections: StorySection[];
  publishedAt: string;
  translations?: {
    ru?: StoryTranslation;
    en?: StoryTranslation;
  };
};

export const companyStories: CompanyStory[] = [
  {
    issueNumber: 1,
    slug: "artel-hikoyasi",
    category: "SANOAT VA STRATEGIYA",
    companyName: "Artel Electronics",
    readTime: "6 daqiqa o‘qish",
    title:
      "Artel qanday qilib o‘z uyidagi 82% bozorni egalladi — va nega 2026-yilda hamma narsani qaytadan o‘zgartirishga majbur bo‘ldi?",
    subtitle:
      "Oddiy gaz plitalari yig‘ishdan boshlangan zavod qanday qilib Qozog‘iston bozorining 80 foizini oldi, va nega birgina valyuta kursi o‘zgarishi gigantni eng qiyin tanlov qarshisiga qo‘ydi?",
    stats: [
      {
        value: "300 → 15 zavod",
        label: "2011-yildagi bitta sexdan 33 toifadagi ~1 500 mahsulotgacha",
      },
      {
        value: "82% / 18%",
        label: "Fitch Ratings 2025: daromadning 82% ichki bozordan, ~18% eksportdan",
      },
      {
        value: "3,1x → 3,6x",
        label: "2026-yilgi raqobat bosimi ostida qarz yuklamasining o‘sishi",
      },
    ],
    timeline: [
      {
        period: "2011",
        description:
          "Toshkentda 300 xodim bilan maishiy gaz plitalari yig‘ish boshlandi; Samsung Electronics bilan hamkorlik yo‘lga qo‘yildi.",
      },
      {
        period: "2014–2015",
        description:
          "Ichki SMT elektron plata va LCM ekran liniyalari, ‘Rohat’ zavodi hamda birinchi kafolatli servis markazi ochildi.",
      },
      {
        period: "2021–2022",
        description:
          "Fitch Ratings’dan ‘B’ xalqaro kredit reytingini oldi; Qozog‘istonda kir yuvish mashinalari bozorining 80,2% ulushini egalladi.",
      },
      {
        period: "2025–2026",
        description:
          "So‘mning mustahkamlanishi va xorijiy raqobat sababli arzon narx poygasidan chiqib, premium texnikalar va EIZ strategiyasiga o‘tdi.",
      },
    ],
    sections: [
      {
        heading:
          "1. Hammasi bitta “otvyortka” tuzog‘idan qochishdan boshlangan",
        paragraphs: [
          "2011-yilda Toshkentda ochilgan birinchi sex atigi 300 nafar xodimga ega edi va vazifasi oddiy edi: xorijdan keltirilgan qismlardan gaz plitalari yig‘ish. O‘sha davrda O‘zbekistonda ko‘plab “ishlab chiqarish” korxonalari aslida shunga o‘xshab ishlar edi — tayyor qismlarni qutidan chiqarib, faqat vidalab yig‘ib qo‘yish, biznes tilida bu “otvyortka yig‘uvi” (screwdriver assembly) deb ataladi.",
          "Bu model tez boshlash uchun qulay, lekin xavfli: kompaniya qiymat zanjirining eng arzon, eng oson ko‘chiriladigan qismida qoladi — har qanday raqobatchi xuddi shu qismlarni sotib olib, xuddi shunday yig‘ib sotishi mumkin. Artel buni tushunib, dastlabki yillardanoq o‘z ichida SMT (elektron platalarni yig‘ish) va LCM (ekran moduli) liniyalarini qura boshladi — ya’ni qism yetkazib beruvchiga qaram bo‘lib qolish o‘rniga, qiymat zanjirining ko‘proq bosqichini o‘z qo‘liga oldi.",
        ],
        glossary: {
          term: "Vertikal integratsiya",
          englishTerm: "Vertical Integration",
          definition:
            "Kompaniyaning ishlab chiqarish zanjirining bir nechta bosqichini (masalan, komponent ishlab chiqarish, yig‘ish va servis xizmati) o‘z ichiga olishi — bu tashqi yetkazib beruvchilarga qaramlikni kamaytiradi va narx hamda sifatni nazorat qilish imkonini beradi.",
        },
      },
      {
        heading: "2. Samsung’dan “dars olish” va qo‘shni bozorlarni olish",
        paragraphs: [
          "Samsung Electronics bilan hamkorlik Artel uchun shunchaki brend emas, balki amaliy “maktab” bo‘ldi: ishlab chiqarish standartlari, sifat nazorati va logistika bo‘yicha bilim almashinuvi kompaniyaga xorijiy gigantlar darajasidagi jarayonlarni mahalliy sharoitda qurish imkonini berdi. 2014–2015-yillarda ochilgan ‘Rohat’ zavodi va birinchi kafolatli servis markazi aynan shu yo‘nalishdagi investitsiyalar edi — endi Artel nafaqat yig‘adi, balki ta’mirlaydi va mijoz bilan uzoq muddatli aloqa quradi.",
          "Mahalliy bozorda mustahkam o‘rin egallagach, Artel qo‘shni Markaziy Osiyo bozorlariga, ayniqsa Qozog‘istonga chiqdi. Natija ta’sirli bo‘ldi: 2021–2022-yillarda kompaniya Qozog‘iston kir yuvish mashinalari bozorining 80,2 foizini egalladi — bu shunchaki eksport emas, balki qo‘shni mamlakatda ham “uy bozori”dagiga o‘xshash dominant mavqega erishish edi.",
        ],
      },
      {
        heading:
          "3. 2025–2026: So‘m mustahkamlandi, darvoza ochildi — muammo boshlandi",
        paragraphs: [
          "Artelning asosiy raqobat ustunliklaridan biri har doim narx edi: mahalliy ishlab chiqarish va past xarajatlar tufayli kompaniya xorijiy brendlarga qaraganda arzonroq texnika taklif qila olardi. Lekin 2025–2026-yillarda so‘mning dollarga nisbatan mustahkamlanishi bu tenglamani butunlay o‘zgartirdi: xorijdan olib kelinadigan texnika O‘zbekiston iste’molchisi uchun birdaniga arzonlashdi, Artelning narx bo‘yicha asosiy ustunligi esa toraydi.",
          "Bu — kompaniya tashqi dunyo bilan raqobatdan “himoyalangan” emasligining aniq dalili edi: ichki bozorda 80 foizdan ortiq ulushga ega bo‘lish ham valyuta kursi kabi makroiqtisodiy omillardan butunlay mustasno qilmaydi. Fitch Ratings 2025-yilda daromadning 82 foizi ichki bozordan, atigi ~18 foizi eksportdan kelayotganini qayd etgan edi — ya’ni Artelning asosiy daromad manbai aynan shu “endi ochilgan darvoza”ga eng ko‘p ta’sir qiladigan segment bo‘lib chiqdi.",
        ],
        glossary: {
          term: "Valyuta kursi riski",
          englishTerm: "Currency / Exchange Rate Risk",
          definition:
            "Milliy valyutaning xorijiy valyutalarga nisbatan qadri o‘zgarishi natijasida kompaniyaning daromadi, xarajatlari yoki raqobatbardoshligiga yetadigan ta’sir — hatto butunlay ichki bozorda ishlaydigan kompaniya ham bu riskdan xoli emas, chunki raqobatchilarining import tannarxi o‘zgarib qoladi.",
        },
      },
      {
        heading: "4. Bugungi qaror: Arzon narx poygasidan chiqish",
        paragraphs: [
          "Arzonroq import mahsulotlar bilan bir xil narx segmentida qolib, marjani qisib raqobatlashish — bu qarz yuklamasini yanada oshirishga olib kelishi mumkin edi (2026-yilga kelib qarz ko‘rsatkichi 3,1x dan 3,6x ga ko‘tarilgani buni ko‘rsatadi). Shu sababli Artel strategik tanlov qildi: eng arzon bo‘lish o‘rniga, premium segmentga va EIZ (Erkin Iqtisodiy Zona) imtiyozlariga asoslangan samaradorlik strategiyasiga o‘tishni boshladi.",
          "Bu degani — endi kompaniya narx bilan emas, balki brend sifati, texnologik xususiyatlar va xizmat ko‘rsatish tajribasi bilan raqobatlashadi. Bu — ko‘plab O‘zbekiston kompaniyalari ertami-kechmi duch keladigan bosqich: mahalliy bozorni “arzonlik” bilan yutib olgach, keyingi o‘sish uchun “qiymat” bilan yutish kerak bo‘ladi.",
        ],
      },
      {
        heading: "5. Bu hikoyadan siz oladigan 3 ta saboq",
        paragraphs: [
          "1. Vertikal integratsiya vaqtinchalik emas, strategik ustunlik yaratadi — lekin uni qurish yillar talab qiladi. Artel “otvyortka yig‘uvchi”dan chiqib, o‘z SMT va LCM liniyalarini qurgani uchun raqobatchilar uni oson nusxalay olmadi.",
          "2. Bozorning 80%+ ulushiga ega bo‘lish ham sizni makroiqtisodiy risklardan himoya qilmaydi. Valyuta kursi, import siyosati yoki global narxlar — bular sizning bozor ulushingizdan qat’i nazar, biznes modelingizga bevosita ta’sir qilishi mumkin.",
          "3. Narx ustunligi yo‘qolganda, keyingi o‘sish manbai — brend va qiymat bo‘lishi kerak. Artelning premium segmentga o‘tishi shuni ko‘rsatadiki, “arzon bo‘lish” strategiyasi abadiy davom etmaydi va kompaniyalar undan oldin keyingi bosqichga tayyorgarlik ko‘rishlari kerak.",
        ],
      },
    ],
    publishedAt: "2026-12-16",
  },
];

export function getCompanyStory(slug: string): CompanyStory | undefined {
  return companyStories.find((story) => story.slug === slug);
}
