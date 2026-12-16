export type Company = {
  id: string;
  name: string;
  category: "uzbek" | "global";
  businessModel: string;
  revenueEngine: string;
  moat: string;
};

export const companies: Company[] = [
  {
    id: "korzinka",
    name: "Korzinka",
    category: "uzbek",
    businessModel: "Supermarket va chakana savdo tarmog‘i",
    revenueEngine: "Oziq-ovqat va iste'mol tovarlari savdosidan yalpi marja",
    moat: "Masshtab iqtisodiyoti va keng tarmoq qamrovi",
  },
  {
    id: "oqtepa-lavash",
    name: "Oqtepa Lavash",
    category: "uzbek",
    businessModel: "Mahalliy tez ovqatlanish tarmog‘i",
    revenueEngine: "Yuqori aylanma tezlikdagi arzon narxli taomlar savdosi",
    moat: "Tezlik, ishonch va joylashuv qulayligi",
  },
  {
    id: "uzum",
    name: "Uzum",
    category: "uzbek",
    businessModel: "E-commerce marketplace va super-ilova",
    revenueEngine: "Komissiya, reklama va tezkor yetkazib berish xizmatlari",
    moat: "Tarmoq effekti (network effect) va logistika infratuzilmasi",
  },
  {
    id: "evos",
    name: "Evos",
    category: "uzbek",
    businessModel: "Zamonaviy fast-food restoranlar tarmog‘i",
    revenueEngine:
      "Oflayn restoranlar va yetkazib berish orqali oilaviy va yoshlar segmenti sotuvi",
    moat: "Kuchli brending, yagona retseptura nazorati va strategik joylashuv",
  },
  {
    id: "express24",
    name: "Express24",
    category: "uzbek",
    businessModel: "Restoran va do‘konlardan tezkor yetkazib berish agregatori",
    revenueEngine:
      "Har bir buyurtmadan restoran komissiyasi va yetkazib berish to‘lovi",
    moat: "Kuryerlar logistikasi tarmog‘i va takroriy buyurtmalar odati",
  },
  {
    id: "payme",
    name: "Payme",
    category: "uzbek",
    businessModel: "Mobil to‘lov va fintech platformasi",
    revenueEngine: "Tranzaksiya komissiyalari va savdogarlar xizmati",
    moat: "Almashtirish xarajati (switching costs) va ulanish effekti",
  },
  {
    id: "click",
    name: "Click",
    category: "uzbek",
    businessModel: "To‘lov tizimi va fintech xizmatlari",
    revenueEngine: "Tranzaksiya komissiyalari",
    moat: "Erta bozorga kirish va keng savdogarlar tarmog‘i",
  },
  {
    id: "artel",
    name: "Artel",
    category: "uzbek",
    businessModel: "Maishiy texnika ishlab chiqarish",
    revenueEngine: "Mahalliy ishlab chiqarilgan texnika savdosi",
    moat: "Masshtab iqtisodiyoti va mahalliy ishlab chiqarish narx ustunligi",
  },
  {
    id: "telegram",
    name: "Telegram",
    category: "global",
    businessModel: "Global messenjer va mini-ilovalar platformasi",
    revenueEngine:
      "Telegram Premium obunalari, reklama platformasi va Telegram Stars ekotizimi",
    moat: "Yuqori o‘tish xarajati (Switching Costs) va virusli tarmoq effekti",
  },
  {
    id: "apple",
    name: "Apple",
    category: "global",
    businessModel: "Premium qurilmalar va ekotizim xizmatlari",
    revenueEngine: "Yuqori marjali hardware va xizmatlar (App Store, iCloud)",
    moat: "Brending va almashtirish xarajati (ekotizim)",
  },
  {
    id: "netflix",
    name: "Netflix",
    category: "global",
    businessModel: "Obuna asosidagi striming xizmati",
    revenueEngine: "Oylik obuna to‘lovlari",
    moat: "Kontent va tavsiya algoritmlari orqali ushlab turish (retention)",
  },
  {
    id: "yandex-go",
    name: "Yandex Go",
    category: "global",
    businessModel: "Taksi va yetkazib berish platformasi",
    revenueEngine: "Komissiya va dinamik narxlashdan tushadigan daromad",
    moat: "Tarmoq effekti va ma'lumotlarga asoslangan narxlash",
  },
  {
    id: "havas",
    name: "Havas",
    category: "uzbek",
    businessModel: "Diskaunter oziq-ovqat do‘konlari tarmog‘i",
    revenueEngine: "Arzon narx va o‘ta yuqori tovar aylanmasi",
    moat: "Eng past tannarx yetakchiligi (Cost Leadership) va ixcham do‘kon formati",
  },
  {
    id: "safia",
    name: "Safia (Safia Cafe & Bakery)",
    category: "uzbek",
    businessModel: "Qandolatchilik ishlab chiqarish va kafe-do‘konlar tarmog‘i",
    revenueEngine:
      "Yuqori qo‘shilgan qiymatli tortlar, shirinliklar va qahvaxona sotuvi",
    moat: "Yuqori Added Value, brending va markazlashgan qandolat fabrikasi",
  },
  {
    id: "bellissimo",
    name: "Bellissimo Pizza",
    category: "uzbek",
    businessModel: "Pitseriyalar tarmog‘i va tezkor yetkazib berish",
    revenueEngine: "Onlayn ilova va restoran buyurtmalari",
    moat: "Operatsion tezlik, sifat nazorati (QA) va raqamli marketing",
  },
  {
    id: "mytaxi",
    name: "MyTaxi",
    category: "uzbek",
    businessModel: "Korporativ va shaxsiy taksi agregatori",
    revenueEngine:
      "Safarlardan olinadigan komissiya va korxonalararo (B2B) korporativ shartnomalar",
    moat: "Mahalliy bozorga moslashuv (Glocalisation) va B2B mijozlar sodiqligi",
  },
  {
    id: "tezbor",
    name: "Tezbor / Yandex Eats (Uzbekistan)",
    category: "uzbek",
    businessModel: "Tezkor oziq-ovqat yetkazib berish",
    revenueEngine: "Yetkazib berish va hamkor do‘konlar komissiyasi",
    moat: "Qulaylik (Convenience orqali Added Value) va algoritmik logistika",
  },
  {
    id: "murad-buildings",
    name: "Murad Buildings",
    category: "uzbek",
    businessModel: "Ko‘chmas mulk qurilishi va development",
    revenueEngine: "Turar-joy va tijorat binolarini qurish va sotish",
    moat:
      "Kuchli brend pozitsiyasi (Differentiation) va katta loyihalarni boshqarish (Critical Path)",
  },
  {
    id: "toyota",
    name: "Toyota",
    category: "global",
    businessModel: "Global avtomobil ishlab chiqarish",
    revenueEngine: "Avtomobillar sotuvi va ehtiyot qismlar",
    moat:
      "Vaqtida yetkazib berish tizimi (Just-in-Time, JIT), Kaizen va mukammal jarayon kuchi (Process Power)",
  },
  {
    id: "zappos",
    name: "Zappos (Amazon)",
    category: "global",
    businessModel: "Onlayn poyabzal va kiyim chakana savdosi",
    revenueEngine: "E-commerce sotuvi",
    moat:
      "Minimal ishlaydigan mahsulot (MVP, Wizard of Oz) sinovi va mijozlarga xizmat ko‘rsatish madaniyati",
  },
  {
    id: "amazon",
    name: "Amazon",
    category: "global",
    businessModel: "Global e-commerce va bulutli texnologiyalar (AWS)",
    revenueEngine: "Marketpleys komissiyasi, Prime obunasi va AWS",
    moat: "Miqyos tejamkorligi (Scale Economies) va logistika infratuzilmasi",
  },
  {
    id: "mcdonalds",
    name: "McDonald's",
    category: "global",
    businessModel: "Global fast-food va franshiza tarmog‘i",
    revenueEngine: "Franshiza to‘lovlari, ko‘chmas mulk ijarasi va taom sotuvi",
    moat: "Standartlashtirish (QA) va mahalliy menyu moslashuvi (Glocalisation)",
  },
  {
    id: "youtube",
    name: "YouTube",
    category: "global",
    businessModel: "Global video platforma va kreatorlar ekotizimi",
    revenueEngine: "Reklama tushumi va YouTube Premium obunasi",
    moat: "Muvaffaqiyatli Pivot va ikki tomonlama tarmoq effekti",
  },
  {
    id: "nokia",
    name: "Nokia (Tarixiy keys)",
    category: "global",
    businessModel: "Mobil telefonlar ishlab chiqaruvchisi",
    revenueEngine: "Hardware sotuvi",
    moat: "Mahsulot hayot sikli (Product Life Cycle) va innovatsiyaga kechikish xavfi",
  },
];

export function getCompany(id: string): Company | undefined {
  return companies.find((c) => c.id === id);
}

export function matchCompany(tag: string): Company | undefined {
  const t = tag.toLowerCase();
  return companies.find(
    (c) => t.includes(c.name.toLowerCase()) || c.name.toLowerCase().includes(t)
  );
}
