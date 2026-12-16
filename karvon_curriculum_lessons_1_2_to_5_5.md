# Karvon — Lessons 1.2 to 5.5 Complete Curriculum Content

This file contains the complete structured Uzbek content, visual diagrams, interactive sandbox/simulator specifications, key takeaways, and Cambridge A-Level (9609) / IB Business Management Pro Boxes for **Lessons 1.2 through 5.5** across all 5 *Bekat* stops.

---

# 1.2-Dars: 4 Pul Dvigateli: Korzinka, Netflix va Yandex Go aslida qanday pul topadi?

**Bo‘lim:** 1-Bekat: Noldan Boshlash (*Starting From Zero*)  
**O‘qish vaqti:** 4 daqiqa | **Daraja:** Boshlang‘ich  
**O‘rganiladigan tushunchalar:** `Business Model` (Biznes model) • `Subscription` (Obuna) • `Marketplace Platform` (Platforma) • `Network Effects` (Tarmoq effekti)

### 💡 Bilasizmi? (The Hook)

Tasavvur qiling, Toshkentdagi uchta eng mashhur xizmatga bir kunda kirdingiz:
1. Ertalab **Yandex Go** chaqirdingiz — Yandex’ning o‘ziga tegishli **bitta ham mashinasi yo‘q**.
2. Tushlikda **Korzinka**’dan xarid qildingiz — u yerda o‘n minglab mahsulot bor, lekin deyarli hammasini boshqa zavodlar ishlab chiqargan.
3. Kechqurun **Netflix** (yoki **Payme Plus**) ochdingiz — filmni bir marta tomosha qilsangiz ham, umuman ko‘rmasangiz ham oy oxirida bir xil pul yechiladi.

Uchala kompaniya ham milliardlab dollarlik gigantlar. Lekin ularning **pul ishlash mexanizmi (`Business Model`)** mutlaqo boshqa-boshqa. Agar siz biznes boshlamoqchi bo‘lsangiz, birinchi savol *"Nima sotaman?"* emas, balki **"Mijoz menga qaysi mexanizm orqali pul to‘laydi?"** bo‘lishi kerak.

### 📊 1-Vizual Blok: 4 Asosiy Pul Dvigateli (Developer: Horizontal Comparison Cards)

```text
[ 1. Savdo (Retail / Product) ]     [ 2. Xizmat (Service) ]        [ 3. Obuna (Subscription) ]     [ 4. Platforma (Marketplace) ]
 Arzon olib, qimmat sotish           Vaqt va mahorat sotish          Har oy takroriy to'lov          Xaridor + Sotuvchini ulash
 Misol: Korzinka                     Misol: Sartaroshxona / Preply   Misol: Netflix / Payme+         Misol: Yandex Go / Uzum
```

### 1. Biznesda Pul Topishning 4 Xil Dvigateli

Xalqaro biznes maktablari barcha kompaniyalarning daromad mexanizmini 4 ta asosiy modelga ajratadi:

| Biznes Model | Qanday Ishlaydi? | Real Misol | Eng Katta Ustunligi va Xavfi |
| :--- | :--- | :--- | :--- |
| **1. Mahsulot Sotish** (*Product / Retail*) | Tovarni ulgurji narxda sotib olasiz (yoki ishlab chiqarasiz) va ustama qo‘yib sotasiz. | **Korzinka**, **Artel** | **Ustunligi:** Tushunish oson.<br>**Xavfi:** Omborda tovar qolib ketishi va joy ijarasi qimmat. |
| **2. Xizmat Ko‘rsatish** (*Service*) | Mijozga jismoniy tovar emas, o‘z vaqtingiz, bilimingiz yoki mehnatingizni sotasiz. | **O‘quv markazlari**, **Sartaroshxona** | **Ustunligi:** Boshlash uchun katta pul shart emas.<br>**Xavfi:** Kuniga 24 soatdan ko‘p ishlay olmaysiz. |
| **3. Obuna Modeli** (*Subscription*) | Mijoz bir marta emas, har oy yoki har yili avtomatik to‘lov qiladi. | **Netflix**, **Payme Plus**, **Beeline tariflari** | **Ustunligi:** Kelasi oy qancha pul tushishini oldindan bilasiz (*Recurring Revenue*). |
| **4. Vositachi Platforma** (*Marketplace*) | O‘zingiz tovar ishlab chiqarmaysiz — sotuvchi va xaridorni uchrashtirib, har bir kelishuvdan **foiz (komissiya)** olasiz. | **Yandex Go**, **Uzum Market** | **Ustunligi:** Tovar saqlamasdan juda tez kattalashish mumkin (*Scalability*). |

### 2. Nega Hamma Katta Kompaniyalar "Platforma" va "Obuna"ga O‘tmoqda?

Oddiy do‘kon 2 barobar ko‘p pul topishi uchun **2 barobar ko‘p tovar** sotib olishi va **2 barobar ko‘p sotuvchi** yollashi kerak. Bu chiziqli o‘sish (*Linear Growth*).

Platformalarda esa **Tarmoq Effekti (`Network Effects`)** ishlaydi:
* **Yandex Go**’da haydovchilar ko‘paygani sari taksi kelish vaqti 15 daqiqadan 3 daqiqaga tushadi.
* Taksi tez kelgani sari yo‘lovchilar ko‘payadi.
* Yo‘lovchilar ko‘paygani sari yangi haydovchilar yana Yandex’ga ulanadi.

Xuddi shunday, **Payme** ham oddiy pul o‘tkazmasidan (*komissiya*) **Payme Plus** (*obuna*) modeliga o‘tdi — chunki obunachi foydalanuvchilar oddiy foydalanuvchilarga qaraganda 2–3 barobar ko‘proq tranzaksiya qiladi.

### 🎛️ 2-Vizual Blok: Interaktiv "Biznes Model Tanlash" Simulyatori (Developer Spec)

* **Vidjet sarlavhasi:** *100 million so‘m aylanma qilish uchun qaysi model osonroq?*
* **Tanlov tugmalari (Tabs):** `[ Do‘kon (Retail) ]` • `[ Obuna (Subscription) ]` • `[ Platforma (Marketplace) ]`
* **Slayderlar:**
  1. **Mijozlar soni:** `100` — `10 000 kishi` (Default: `1 000 kishi`)
  2. **O‘rtacha chek / obuna / komissiya:** Slayder tanlangan modelga qarab o‘zgaradi.
* **Jonli Natija:**
  * *Do‘kon:* $1\,000\text{ mijoz} \times 100\,000\text{ so‘m} = 100\text{ mln tushum}$ (lekin $75\text{ mln so‘m}$ tovar sotib olishga ketadi $\rightarrow$ **$25\text{ mln foyda}$**).
  * *Obuna:* $2\,000\text{ obunachi} \times 50\,000\text{ so‘m/oy} = 100\text{ mln tushum}$ (har bir yangi obunachi uchun xarajat deyarli $0$ $\rightarrow$ **$85\text{ mln+ foyda}$**).
  * *Platforma:* $10\,000\text{ buyurtma} \times 100\,000\text{ so‘m} \times 10\%\text{ komissiya} =$ **$100\text{ mln sof komissiya tushumi}$**.

### 📌 Xulosa: Esda Qolishi Kerak Bo‘lgan 3 Qoida

1. **Mahsulot emas, mexanizm muhim:** Bir xil sohada ham kimdir tovar sotadi, kimdir esa obuna yoki platforma orqali 5 barobar ko‘proq foyda oladi.
2. **Obuna — barqarorlik kaliti:** Har oy noldan mijoz qidirish o‘rniga, bir marta jalb qilingan mijozdan muntazam to‘lov olish biznesni himoyalaydi.
3. **Tarmoq effekti (`Network Effects`) raqibni to‘xtatadi:** Foydalanuvchilar ko‘paygani sari xizmat sifati oshadigan platformani (masalan, *Yandex Go* yoki *Uzum*) yengish juda qiyin.

### 🎓 A-Level & IB Pro Box (Ochilib-yopiladigan blok)

**Xalqaro Imtihon Terminologiyasi (Cambridge 9609 Topic 1.1 & IB Business Management 1.1):**
* **Economic Sectors (Iqtisodiyot sektorlari):**
  * *Primary Sector:* Xomashyo qazib olish va qishloq xo‘jaligi (paxta, oltin).
  * *Secondary Sector:* Ishlab chiqarish va qayta ishlash (**Artel** zavodlari, non pishirish).
  * *Tertiary Sector:* Xizmat ko‘rsatish va chakana savdo (**Korzinka**, **Oqtepa Lavash**).
  * *Quaternary Sector:* Axborot texnologiyalari, raqamli platformalar va R&D (**Uzum**, **Payme**).
* **Imtihon nuqtasi:** Zamonaviy kompaniyalar ko‘pincha bir nechta sektorlarni birlashtiradi (*Vertical Integration*) — masalan, *Uzum* ham chakana savdo (*Tertiary*), ham IT-fintex (*Quaternary*) sektorida ishlaydi.

---

# 1.3-Dars: Jamg‘armangizni yo‘qotmasdan g‘oyani qanday sinash mumkin?

**Bo‘lim:** 1-Bekat: Noldan Boshlash  
**O‘qish vaqti:** 4 daqiqa | **Daraja:** Boshlang‘ich  
**O‘rganiladigan tushunchalar:** `Customer Discovery` (Mijozni kashf etish) • `MVP` (Minimal ishlaydigan mahsulot) • `Build-Measure-Learn` • `Mom Test`

### 💡 Bilasizmi? (The Hook)

1999-yilda Nik Svinuern ismli yigit internet orqali oyoq kiyim sotmoqchi bo‘ldi. O‘sha paytda hamma unga: *"Odamlar tuflini kiymasdan turib internetdan sotib olmaydi, ahmoq bo‘lma!"* dedi.

Agar u odatiy yo‘ldan borganda, millionlab dollar qarz olib, ulkan ombor qurib, minglab oyoq kiyim sotib olgan bo‘lardi. Buning o‘rniga u **$0$** sarfladi: mahalliy do‘konga kirdi, poyabzallarni rasmga oldi va oddiy saytga joyladi. Saytda kimdir buyurtma berganda, u do‘konga yugurib borib oyoq kiyimni sotib oldi va pochta orqali jo‘natdi. Shu tariqa **Zappos** tug‘ildi (keyinchalik Amazon uni **$\$1.2\text{ milliardga}$** sotib oldi).

O‘zbekistonda ham **Oqtepa Lavash** va o‘nlab mahalliy brendlar qimmat mobil ilova yasashdan oldin buyurtmalarni oddiy **Telegram bot** orqali qabul qilib, odamlar rostdan ham onlayn lavash buyurtma berish-bermasligini tekshirgan.

### 📊 1-Vizual Blok: Odatiy Xato vs. Lean Startup Yondashuvi

```text
[ XATO YO'L (An'anaviy) ]
G'oya -> 6 oy yashirincha qurish -> Katta pul sarflash -> Bozorga chiqish -> Mijoz yo'q (Bankrot)

[ TO'G'RI YO'L (Build - Measure - Learn) ]
G'oya -> 3 kunlik eng kichik sinov (MVP) -> Real mijoz reaktsiyasi -> Tuzatish va kengayish
```

### 1. "Mom Test" Qoidasi: Nega Do‘stlaringiz Sizni Aldaydi?

Ko‘pchilik g‘oyasini tekshirish uchun do‘sti yoki onasidan so‘raydi: *"Men shunaqa ilova qilsam, ishlatarmiding?"* Ular sizni xafa qilmaslik uchun: *"Ha, zo‘r g‘oya, albatta!"* deyishadi. Lekin mahsulot tayyor bo‘lganda **hech kim pul to‘lamaydi**.

Y Combinator asoschilarining mashhur **Mom Test** qoidasi shunday deydi:
1. **Kelajak haqida so‘ramang** (*"Sotib olarmidingiz?"* — yolg‘on javob berishadi).
2. **O‘tmishdagi real harakat haqida so‘rang** (*"Oxirgi marta shu muammoni qanday hal qildingiz? Bunga qancha pul yoki vaqt sarfladingiz?"*).
3. **O‘z g‘oyangizni maqtamang** — faqat mijozning muammosini tinglang.

### 2. MVP (`Minimum Viable Product`) — Eng Kichik Sinov Turlari

**MVP** — bu chala yoki sifatsiz mahsulot emas. Bu **eng kam xarajat va vaqt bilan asosiy gipotezani tekshiradigan eng sodda versiya**.

| MVP Turi | Qanday Ishlaydi? | O‘zbekiston Sharoitida Misol |
| :--- | :--- | :--- |
| **1. Landing Page / Telegram Kanal** | Mahsulotni hali yasamasdan, uning tavsifi va narxini e'lon qilib, nechta odam "Buyurtma berish" tugmasini bosishini sanash. | Yangi o‘quv kursi uchun darslik yozishdan oldin Telegram kanalda **oldindan ro‘yxatga olish** ochish. |
| **2. Concierge MVP** | Avtomatlashtirilgan dastur o‘rniga hamma ishni boshida o‘zingiz qo‘lda bajarib berish. | Yetkazib berish ilovasi yasashdan oldin mijozlar bilan **Telegram chat** orqali gaplashib, buyurtmani o‘zingiz olib borish. |
| **3. Wizard of Oz** | Mijozga hamma narsa avtomatik ishlayotgandek ko‘rinadi, lekin "parda ortida" inson ishlaydi. | **Zappos** misoli: sayt bor, lekin ombor yo‘q — buyurtma tushgach do‘kondan olib jo‘natish. |

### 🎛️ 2-Vizual Blok: Interaktiv "MVP Xavf Kalkulyatori" (Developer Spec)

* **Vidjet sarlavhasi:** *G‘oyangizni sinash uchun qancha pul xavf ostiga qo‘yasiz?*
* **2 ta Yo‘lni Taqqoslash (Toggle / Sliders):**
  * **Boshlang‘ich byudjet:** `1 000 000` — `50 000 000 so‘m` (Default: `20 000 000 so‘m`)
  * **1 ta MVP sinovi narxi:** `500 000 so‘m` (Telegram reklama + 1 haftalik qo‘lda xizmat)
* **Jonli Natija:**
  * *Hamma pulni bitta g‘oyaga tiksangiz:* **1 ta imkoniyat** (xato chiqsa, $20\text{ mln so‘m}$ kuyadi).
  * *MVP usulida sinasangiz:* Sizda **40 ta mustaqil tajriba** o‘tkazish imkoniyati bor!

### 📌 Xulosa: Esda Qolishi Kerak Bo‘lgan 3 Qoida

1. **Taxmin qilmang — tekshiring:** Mijoz pul to‘lamaguncha sizning g‘oyangiz shunchaki faraz (*Hypothesis*).
2. **"Sotib olarmidingiz?" deb so‘ramang:** Odamlarning og‘zaki va'dasiga emas, hamyonidan pul chiqarishiga ishoning.
3. **Avval qo‘lda bajaring, keyin avtomatlashtiring:** 10 ta mijozga Telegram orqali xizmat ko‘rsata olmasangiz, 10 million so‘mlik sayt sizni qutqarmaydi.

### 🎓 A-Level & IB Pro Box (Ochilib-yopiladigan blok)

**Xalqaro Imtihon va Startup Terminologiyasi (Lean Startup & Cambridge 9609 Topic 1.1):**
* **Minimum Viable Product (MVP):** Yangi mahsulotning eng kam resurs sarflab yaratilgan versiyasi bo‘lib, u birinchi mijozlardan maksimal darajada tasdiqlangan bilim (*Validated Learning*) olishga xizmat qiladi.
* **Build–Measure–Learn Loop:** G‘oyani tezkor mahsulotga aylantirish (*Build*) $\rightarrow$ mijozlar xatti-harakatini o‘lchash (*Measure*) $\rightarrow$ natijaga qarab g‘oyani davom ettirish yoki o‘zgartirish (*Pivot or Persevere*).
* **Cambridge 9609 bog‘liqligi:** Yangi tadbirkorlar uchun asosiy muvaffaqiyatsizlik sababi — **bozor tadqiqotining yo‘qligi** va **boshlang‘ich kapitalni noto‘g‘ri sarflash** (*Poor market research & over-capitalization before demand validation*).

---

# 1.4-Dars: Biznes yashab qolishi uchun kimlar yutishi kerak?

**Bo‘lim:** 1-Bekat: Noldan Boshlash  
**O‘qish vaqti:** 4 daqiqa | **Daraja:** Boshlang‘ich  
**O‘rganiladigan tushunchalar:** `Stakeholders` (Manfaatdor tomonlar) • `Stakeholder Conflict` (Manfaatlar to‘qnashuvi) • `SMART Objectives` • `Mission vs. Vision`

### 💡 Bilasizmi? (The Hook)

Tasavvur qiling, **Korzinka** supermarketlar tarmog‘i ertaga ikkita qarordan birini qabul qilishi kerak:
* Non va sut narxini $10\%$ ga arzonlashtirish — **xaridorlar xursand**, lekin kompaniya foydasi kamayadi.
* Sotuvchilar oyligini $20\%$ ga oshirish — **ishchilar xursand**, lekin buni qoplash uchun mahsulot narxini oshirishga to‘g‘ri keladi.
* Yetkazib beruvchilarga pulni 30 kun kechiktirib to‘lash — **kompaniya kassasida pul ko‘payadi**, lekin mahalliy fermalar va zavodlar qiynalib qoladi.

Ko‘ryapsizmi? Biznes egasi yolg‘iz o‘zi qaror qabul qilmaydi. U har kuni arqon tortish o‘yini o‘rtasida turadi. Bu o‘yindagi barcha ishtirokchilar biznes tilida **Manfaatdor Tomonlar (`Stakeholders`)** deyiladi.

### 📊 1-Vizual Blok: Korzinka Atrofidagi 5 Manfaatdor Tomon (Developer: Hub-and-Spoke Card)

```text
                     [ Xaridorlar (Customers) ]
                    Arzon narx + Sifatli tovar
                                 |
[ Xodimlar (Employees) ] --- [ KORZINKA ] --- [ Yetkazib Beruvchilar (Suppliers) ]
 Yaxshi oylik + Barqarorlik      |             O'z vaqtida to'lov + Katta buyurtma
                                 |
         [ Egalar / Investorlar ]   [ Davlat va Jamiyat ]
          Yuqori foyda (Dividend)    Soliqlar + Ekologiya
```

### 1. Ichki va Tashqi Manfaatdor Tomonlar (`Internal vs. External Stakeholders`)

Xalqaro biznes dasturlari (*Cambridge 9609* va *IB*) barcha manfaatdor tomonlarni ikki guruhga bo‘ladi:

1. **Ichki (`Internal Stakeholders`):** Biznesning ichida ishlaydiganlar — **Egalar/Aksiyadorlar** (*Owners*), **Menejerlar** (*Managers*) va **Oddiy xodimlar** (*Employees*).
2. **Tashqi (`External Stakeholders`):** Tashqaridan bog‘langanlar — **Mijozlar** (*Customers*), **Yetkazib beruvchilar** (*Suppliers*), **Banklar/Kreditorlar** (*Lenders*), **Davlat** (*Government*) va **Mahalliy jamoa** (*Local Community*).

> **Muhim farq:** `Shareholder` (Aksiyador — faqat kompaniya ulushiga ega odam) bilan `Stakeholder` (kompaniya faoliyatidan ta'sirlanadigan har qanday odam yoki guruh) tushunchalarini adashtirmang! Har bir aksiyador — stakeholder, lekin har bir stakeholder aksiyador emas.

### 2. Aniq Maqsad Qo‘yish San'ati: `SMART` Tizimi

Ko‘pchilik *"Men boy bo‘lmoqchiman"* yoki *"Biznesimni kattalashtirmoqchiman"* deydi. Bu maqsad emas — bu shunchaki orzu. Yaxshi menejerlar har bir maqsadni **SMART** filtridan o‘tkazadi:

* **S — Specific (Aniq):** *"Savdoni oshirish"* emas, *"Chilonzor filialida tushlik paytidagi savdoni oshirish"*.
* **M — Measurable (O‘lchanadigan):** Raqam bo‘lishi shart — *"$20\%$ ga oshirish"*.
* **A — Achievable (Erishish mumkin):** Yangi ochilgan kafe 1 oyda *Oqtepa Lavash*’dan o‘tib keta olmaydi, real maqsad qo‘ying.
* **R — Relevant (Mos):** Bu maqsad kompaniyaning asosiy yo‘nalishiga xizmat qiladimi?
* **T — Time-bound (Vaqt bilan chegaralangan):** *"Kelasi 3 oy ichida (31-martgacha)"*.

### 🎛️ 2-Vizual Blok: Interaktiv "Manfaatlar Muvozanati" Simulyatori (Developer Spec)

* **Vidjet sarlavhasi:** *Siz Bosh Direktorsiz: Qaysi qarorni tanlaysiz?*
* **3 ta Strategik Tugma (User selects one decision):**
  1. **Narxlarni $10\%$ tushirish** $\rightarrow$ Mijozlar: `95%` (Juda xursand) | Egalar foydasi: `40%` (Kamaydi) | Izoh: *Bozor ulushi oshadi, lekin foyda marjasi qisqaradi.*
  2. **Oyliklarni $15\%$ oshirish** $\rightarrow$ Xodimlar: `92%` | Mijozlar: `70%` | Izoh: *Ishchilar ketib qolmaydi va xizmat sifati oshadi, lekin xarajat ko‘payadi.*
  3. **Yetkazib beruvchilarga to‘lovni 45 kunga cho‘zish** $\rightarrow$ Kompaniya kassasi: `90%` | Yetkazib beruvchilar: `35%` (Norozi) | Izoh: *Kassada naqd pul qoladi, lekin eng yaxshi hamkorlar raqobatchiga o‘tib ketishi mumkin.*

### 📌 Xulosa: Esda Qolishi Kerak Bo‘lgan 3 Qoida

1. **Biznes — muvozanat san'ati:** Faqat o‘z foydasini o‘ylab, mijoz yoki ishchini norozi qilgan kompaniya uzoqqa bormaydi.
2. **To‘qnashuvlar tabiiy (`Stakeholder Conflict`):** Mijoz arzon narx xohlaydi, egasi esa yuqori foyda — menejerning vazifasi ikkalasi uchun maqbul o‘rta yo‘lni topish.
3. **Raqamsiz maqsad — shunchaki orzu:** Har bir biznes reja **SMART** (aniq, o‘lchanadigan va muddatli) bo‘lishi shart.

### 🎓 A-Level & IB Pro Box (Ochilib-yopiladigan blok)

**Xalqaro Imtihon Terminologiyasi (Cambridge 9609 Topics 1.4–1.5 & IB 1.3–1.4):**
* **Mission Statement (Missiya):** Kompaniyaning bugungi kunda nega mavjudligi va kimga qanday qiymat berishi (*"O‘zbekistondagi har bir oilaga qulay va hamyonbop xarid tajribasini taqdim etish"*).
* **Vision Statement (Vizyon):** Kompaniyaning 5–10 yildan keyin qayerga yetib borishini ko‘rsatuvchi uzoq muddatli manzil.
* **CSR (Corporate Social Responsibility):** Kompaniyaning qonun talab qilganidan ham ko‘proq darajada jamiyat va atrof-muhit oldidagi axloqiy mas'uliyatni o‘z zimmasiga olishi.

---

# 1.5-Dars: Rasmiylashtirish: Qachon YaTT va qachon MChJ ochish kerak?

**Bo‘lim:** 1-Bekat: Noldan Boshlash  
**O‘qish vaqti:** 4 daqiqa | **Daraja:** Boshlang‘ich  
**O‘rganiladigan tushunchalar:** `Sole Trader (YaTT)` • `Private Limited Company (MChJ)` • `Public Limited Company (AJ)` • `Limited Liability` (Cheklangan javobgarlik)

### 💡 Bilasizmi? (The Hook)

Tasavvur qiling, ikki do‘st — Sardor va Aziz — alohida-alohida kichik biznes boshladi. Ikkalasi ham **100 million so‘m** qarz olib, mahsulot olib keldi. Afsuski, bozor o‘zgarib, ikkalasining ham biznesi kasodga uchradi.

* **Sardor** biznesini **YaTT** (*Yakka tartibdagi tadbirkor*) sifatida ochgan edi. Qonun bo‘yicha Sardor va uning biznesi — **bitta shaxs**. Qarzni uzish uchun sud Sardorning shaxsiy mashinasini va uyidagi jihozlarni ham musodara qilishi mumkin.
* **Aziz** esa biznesini **MChJ** (*Mas'uliyati cheklangan jamiyat*) sifatida ochgan edi. Qonun bo‘yicha MChJ — **alohida yuridik shaxs**. Aziz faqat kompaniyaga tikkan pulini yo‘qotadi, lekin uning shaxsiy uy-joyi va mashinasiga hech kim tega olmaydi!

Biznes tarixidagi eng buyuk ixtiro — bu **Cheklangan Javobgarlik (`Limited Liability`)**. U bo‘lmaganda, hech bir tadbirkor katta loyihalarga tavakkal qilmagan bo‘lardi.

### 📊 1-Vizual Blok: O‘zbekiston Biznes Shakllari Taqqoslamasi

```text
[ YaTT (Sole Trader) ]            [ MChJ (Private Ltd - LLC) ]        [ AJ (Public Ltd - PLC) ]
 1 kishi • Tez ochiladi           1–50 ta'sischi • Alohida shaxs       Aksiyalar birjada sotiladi
 Shaxsiy mulk xavf ostida         Shaxsiy mulk HIMOYALANGAN           Millionlab dollar jalb qilish
 Misol: Kichik do'kon / Repetitor Misol: Artel Electronics MChJ        Misol: Payme / Banklar (AJ)
```

### 1. Uchta Asosiy Huquqiy Shakl (O‘zbekiston + Xalqaro Standart)

| Huquqiy Shakl | Xalqaro Nomi (A-Level / IB) | Javobgarlik Turi | Qachon Tanlash Kerak? |
| :--- | :--- | :--- | :--- |
| **YaTT** *(Yakka tartibdagi tadbirkor)* | **Sole Trader / Sole Proprietorship** | **Cheklanmagan** (*Unlimited Liability*) — qarz uchun shaxsiy mulk bilan javob berasiz. | Yolg‘iz o‘zingiz boshlayotgan bo‘lsangiz, qarz olmayotgan bo‘lsangiz (masalan, repetitorlik, dizayn, kichik savdo). |
| **MChJ** *(Mas'uliyati cheklangan jamiyat)* | **Private Limited Company (Ltd / LLC)** | **Cheklangan** (*Limited Liability*) — faqat kompaniya ustav fondidagi ulushingiz doirasida javob berasiz. | Sheriklar bilan ishlayotganda, xodim yollaganda yoki qarz/investitsiya olayotganda (masalan, **Artel Electronics MChJ**). |
| **AJ** *(Aksiyadorlik jamiyati)* | **Public Limited Company (PLC)** | **Cheklangan** (*Limited Liability*) — aksiyalar ochiq fond birjasida (*Toshkent RFB*) sotilishi mumkin. | Juda katta kapital jalb qilmoqchi bo‘lgan yirik banklar va korporatsiyalar uchun. |

### 2. Nega Hamma Darhol MChJ Ochavermaydi?

Agar **MChJ** shaxsiy mulkni himoya qilsa, nega hamma birinchi kundanoq MChJ ochmaydi? Chunki **har bir himoyaning o‘z narxi bor**:
* **Buxgalteriya hisobi:** YaTT da hisobot juda oddiy. MChJ da esa har oy va har chorakda rasmiy buxgalteriya hisobotlari (*1-shakl*, *2-shakl*) topshirish va buxgalter yollash kerak.
* **Pulni yechib olish:** YaTT topgan pulini darhol cho‘ntagiga solishi mumkin. MChJ kassasidagi pul esa **kompaniyaning puli** — egasi uni faqat rasmiy oylik yoki dividend sifatida soliq to‘lab oladi.

> **Amaliy maslahat:** G‘oyani tekshirayotganda (*Lesson 1.3 MVP bosqichida*) ortiqcha byurokratiya bilan vaqt yo‘qotmang. Birinchi mijozlar va real tushum paydo bo‘lgach, darhol **MChJ** ochib, o‘zingiz va sheriklaringiz ulushini qonuniy mustahkamlang.

### 🎛️ 2-Vizual Blok: Interaktiv "Qaysi Shakl Sizga Mos?" Qaror Daraxti (Developer Spec)

* **Vidjet sarlavhasi:** *3 ta savolga javob bering va o‘zingizga mos yuridik shaklni biling:*
* **3 ta Oddiy Tanlov (Toggle Switches):**
  1. **Sheriklaringiz bormi?** (`Yo‘q, yolg‘izman` / `Ha, 1+ sherik bor`)
  2. **Katta qarz yoki qimmat uskuna olasizmi?** (`Yo‘q` / `Ha`)
  3. **Yillik aylanmangiz $100\text{ mln so‘mdan}$ oshishi kutilmoqdami?** (`Yo‘q` / `Ha`)
* **Jonli Tavsiya:**
  * Agar hammasi *"Yo‘q"* bo‘lsa $\rightarrow$ **YaTT (Sole Trader)** — tez, arzon va byurokratiyasiz boshlash uchun ideal.
  * Agar kamida bittasi *"Ha"* bo‘lsa $\rightarrow$ **MChJ (Limited Liability Company)** — sheriklar o‘rtasidagi ulushni qonuniy belgilash va shaxsiy mulkingizni himoyalash uchun shart!

### 📌 Xulosa: Esda Qolishi Kerak Bo‘lgan 3 Qoida

1. **Cheklangan javobgarlik (`Limited Liability`) — qalqon:** MChJ biznesdagi muvaffaqiyatsizlik sizning shaxsiy uy-joyingizga o‘tib ketishidan saqlaydi.
2. **Sherikchilik faqat qog‘ozda:** Og‘zaki kelishuvlar biznes kattalashganda buziladi — sheriklar bilan har doim **MChJ** ochib, ulushlarni (*50/50* yoki *60/40*) rasmiylashtiring.
3. **Avval mijoz, keyin muhr:** Birinchi navbatda sotuvni yo‘lga qo‘ying, keyin eng qulay soliq va huquqiy shaklni tanlang.

### 🎓 A-Level & IB Pro Box (Ochilib-yopiladigan blok)

**Xalqaro Imtihon Terminologiyasi (Cambridge 9609 Topic 1.2 & IB 1.2):**
* **Incorporated vs. Unincorporated Business:**
  * *Unincorporated* (*Sole Trader / Partnership*): Biznes va egasi bitta yuridik shaxs (*Unlimited Liability*).
  * *Incorporated* (*Private Limited / Public Limited Company*): Biznes egasidan alohida yuridik shaxs (*Separate Legal Identity* va *Continuity* — egasi o‘zgarsa ham kompaniya yashashda davom etadi).
* **Social Enterprise (Ijtimoiy tadbirkorlik — IB 1.2):** Asosiy maqsadi aksiyadorlarni boyitish emas, balki ijtimoiy yoki ekologik muammoni hal qilish bo‘lgan, foydasining katta qismini yana shu missiyaga qayta yo‘naltiradigan biznes turi.

---

# 2.1-Dars: Nega gavjum Toshkent kafesi ham bankrot bo‘lishi mumkin?

**Bo‘lim:** 2-Bekat: Pul va Omon Qolish Matematikasi (*Survival Math*)  
**O‘qish vaqti:** 4 daqiqa | **Daraja:** Boshlang‘ich  
**O‘rganiladigan tushunchalar:** `Profit` (Foyda) vs. `Cash Flow` (Pul oqimi) • `Working Capital` (Aylanma mablag‘) • `Trade Credit` (Tijorat krediti)

### 💡 Bilasizmi? (The Hook)

Tasavvur qiling, Toshkent markazida bir kafe ochdingiz. Ishlar juda zo‘r: birinchi oyda **100 million so‘mlik** buyurtma oldingiz, hamma xarajatlaringiz esa **70 million so‘m** bo‘ldi. Qog‘ozda siz **30 million so‘m sof foyda** qildingiz!

Lekin oy oxirida kassa bo‘m-bo‘sh — hatto oshpazlarga oylik to‘lashga ham pul yo‘q. Nega? Chunki buyurtmalarning yarmini yirik korporativ mijozlar shartnoma asosida olgan va ular pulni **45 kundan keyin** o‘tkazib berishadi. Siz esa un, go‘sht va ijarani **bugun naqd to‘lashingiz** kerak.

Endi teskarisini ko‘ring: **Korzinka** supermarketlari xaridorlardan pulni **shu zahoti kassada naqd yoki karta orqali** oladi, lekin yetkazib beruvchi zavodlarga pulni **30–60 kundan keyin** to‘laydi. Shu oraliqda Korzinka kassasida milliardlab erkin naqd pul aylanib turadi.

> **Biznesning eng shafqatsiz qonuni:** Kompaniyalar foyda yo‘qligidan emas, balki **kassada naqd pul tugab qolganidan** bankrot bo‘ladi.

### 📊 1-Vizual Blok: Foyda vs. Pul Oqimi Farqi (Developer: Horizontal Comparison Card)

```text
[ QOG'OZDAGI FOYDA (Profit) ]                  [ KASSADAGI NAQD PUL (Cash Flow) ]
 Sotilgan tovar qiymati: 100 mln so'm          Bugun kassaga tushgan pul: 40 mln so'm
 Ketgan xarajatlar:      -70 mln so'm          Bugun to'langan xarajat:  -70 mln so'm
 -------------------------------------         --------------------------------------
 Qog'ozdagi foyda:       +30 mln so'm          Kassadagi holat:          -30 mln so'm (DEFITSIT!)
```

### 1. Aylanma Mablag‘ Sikli (`Working Capital Cycle`)

Biznesda pul doim bir doira ichida aylanadi:  
**Naqd pul $\rightarrow$ Xomashyo / Tovar $\rightarrow$ Nasiyaga sotuv $\rightarrow$ Qaytib kelgan naqd pul.**

Agar bu doira juda sekin aylansa, biznes bo‘g‘ilib qoladi. Aylanma mablag‘ni tezlashtirishning 3 ta asosiy richagi bor:

| Richag | Yomon Holat (Pul muzlaydi) | Yaxshi Holat (Kassa to‘ladi) |
| :--- | :--- | :--- |
| **1. Mijozlardan pul yig‘ish** (*Debtor Days*) | Mijozlarga tovar berib, pulini 60 kun kutish. | Oldindan to‘lov olish yoki kichik chegirma berib naqd undirish. |
| **2. Ombordagi tovar** (*Inventory Days*) | Sotilmaydigan tovarlarni 6 oy omborda ushlab turish. | Faqat tez sotiladigan tovarlarni kichik partiyalarda olib kelish. |
| **3. Hamkorlarga to‘lov** (*Creditor Days*) | Yetkazib beruvchiga hamma pulni oldindan to‘lab qo‘yish. | Ishonchli hamkorlar bilan 30 kunlik kechiktirilgan to‘lovga kelishish (*Trade Credit*). |

### 🎛️ 2-Vizual Blok: Interaktiv "Kassa Tirik Qolish" Simulyatori (Developer Spec)

* **Vidjet sarlavhasi:** *3 oylik kassa prognozi: Biznesingiz bankrot bo‘ladimi?*
* **3 ta Slayder:**
  1. **Boshlang‘ich kassa puli (`Opening Balance`):** `10 mln` — `100 mln so‘m` (Default: `30 mln so‘m`)
  2. **Oylik naqd tushum (`Cash Inflow`):** `20 mln` — `150 mln so‘m` (Default: `50 mln so‘m`)
  3. **Oylik majburiy to‘lovlar (`Cash Outflow`):** `20 mln` — `150 mln so‘m` (Default: `65 mln so‘m`)
* **Jonli Natija (1-oy, 2-oy, 3-oy kassa qoldig‘i):**
  * 1-oy oxiri: `15 mln so‘m`
  * 2-oy oxiri: `0 so‘m`
  * 3-oy oxiri: **`-15 mln so‘m` (Qizil ogohlantirish: *"Diqqat! Qog‘ozda buyurtmalaringiz ko‘p bo‘lsa ham, 3-oyda naqd pul tugab kompaniya to‘xtab qoladi!"*)**

### 📌 Xulosa: Esda Qolishi Kerak Bo‘lgan 3 Qoida

1. **Foyda — bu fikr, naqd pul — bu fakt:** Hisob-kitob daftaridagi foyda bilan oylik va ijara to‘lab bo‘lmaydi, kassadagi real pulni alohida kuzating.
2. **Tez o‘sish ham bankrot qilishi mumkin (*Overtrading*):** Buyurtmalar keskin ko‘payganda xomashyoga oldindan ko‘p pul tikib, mijozlardan pul qaytishini kutish jarayonida kassa bo‘shab qolishi mumkin.
3. **O‘zingiz ertaroq oling, kechroq to‘lang:** Mijozlardan pulni tezroq yig‘ing, yetkazib beruvchilar bilan esa qonuniy to‘lov muddatini uzaytirishga kelishing.

### 🎓 A-Level & IB Pro Box (Ochilib-yopiladigan blok)

**Xalqaro Imtihon Terminologiyasi (Cambridge 9609 AS Topic 5 & IB Business Management 3.7):**
* **Working Capital (Aylanma kapital):** Kundalik xarajatlarni qoplash uchun zarur bo‘lgan mablag‘.  
  $$\text{Working Capital} = \text{Current Assets} - \text{Current Liabilities}$$
* **Net Cash Flow (Sof pul oqimi):** Ma'lum bir davrda kassaga kirgan jami pul (*Cash Inflows*) va chiqib ketgan jami pul (*Cash Outflows*) o‘rtasidagi farq.
* **Imtihon tuzog‘i:** *Cash Flow Forecast* (pul oqimi prognozi) da amortizatsiya (*Depreciation*) kiritilmaydi, chunki unda real naqd pul harakati bo‘lmaydi.

---

# 2.2-Dars: Har bir sotuvchi birinchi navbatda bilishi shart bo‘lgan sehrli raqam

**Bo‘lim:** 2-Bekat: Pul va Omon Qolish Matematikasi  
**O‘qish vaqti:** 4 daqiqa | **Daraja:** Boshlang‘ich  
**O‘rganiladigan tushunchalar:** `Fixed Costs` (Doimiy xarajatlar) • `Variable Costs` (O‘zgaruvchan xarajatlar) • `Contribution per Unit` • `Break-Even Point` (Zararsizlik nuqtasi)

### 💡 Bilasizmi? (The Hook)

Tasavvur qiling, Chilonzorda kichik kiyim-kechak do‘koni ochdingiz. Do‘kon ijarasi va sotuvchi oyligi oyiga **15 000 000 so‘m**. Siz bitta hudini ulgurji bozordan **120 000 so‘mga** olib, do‘konda **220 000 so‘mga** sotasiz.

Har bir sotilgan hudidan qo‘lingizda **100 000 so‘m** qoladi (`220 000 - 120 000`). Savol: ijarani qoplash va nolga chiqish (*na foyda, na zarar*) uchun oyiga nechta hudi sotishingiz shart?
$$\frac{15\,000\,000}{100\,000} = \mathbf{150\text{ ta hudi}}$$

149-hudigacha siz **zarardasiz**. 150-hudida **nolga chiqasiz**. 151-hudidan boshlab esa har bir sotuv sizga **sof foyda** olib keladi!

Endi **Uzum Tezkor** yoki **DoorDash** kabi yetkazib berish ilovalariga qarang: agar buyurtma narxi kuryer maoshi va chegirmalarni qoplamasa, kompaniya **qancha ko‘p buyurtma olsa, shuncha ko‘p zarar ko‘radi**. Shuning uchun har bir tadbirkor birinchi navbatda **Zararsizlik Nuqtasi (`Break-Even Point`)** ni hisoblashi shart.

### 📊 1-Vizual Blok: Xarajatlarning 2 Turi va Zararsizlik Nuqtasi

```text
[ DOIMIY XARAJATLAR (Fixed Costs) ]        [ O'ZGARUVCHAN XARAJATLAR (Variable Costs) ]
 Savdo 0 bo'lsa ham to'lanadi:              Faqat mahsulot sotilganda ketadi:
 • Do'kon ijarasi                           • Xomashyo / Tovar tannarxi
 • Doimiy xodimlar oyligi                   • Qadoq va yetkazib berish
```

### 1. Uchta Oddiy Qadamda Sehrli Raqamni Topish

Xalqaro biznes maktablarida bu hisob-kitob 3 ta bosqichdan iborat:

1. **Birlik hissasi (`Contribution per Unit`):** Bitta mahsulot sotilganda uning o‘z tannarxidan ortib, doimiy xarajatlarni (ijarani) qoplashga qo‘shadigan hissasi.  
   $$\text{Contribution} = \text{Sotuv narxi} - \text{O‘zgaruvchan xarajat}$$
2. **Zararsizlik nuqtasi (`Break-Even Output`):** Barcha doimiy xarajatlarni qoplash uchun kerakli minimal sotuv soni.  
   $$\text{Break-Even} = \frac{\text{Jami doimiy xarajatlar}}{\text{Contribution per Unit}}$$
3. **Xavfsizlik zaxirasi (`Margin of Safety`):** Hozirgi real sotuvlaringiz zararsizlik nuqtasidan nechta mahsulotga yuqori turgani (savdo qanchaga tushsa ham zarar ko‘rmasligingiz chegarasi).

### 🎛️ 2-Vizual Blok: Interaktiv "Zararsizlik Nuqtasi" Kalkulyatori (Developer Spec)

*(Dasturchi uchun: bu vidjet ham 2.2-dars ichida, ham `/tools` bo‘limida ishlaydi.)*

* **Vidjet sarlavhasi:** *Biznesingiz qachon foydaga kiradi? (Zararsizlik nuqtasi kalkulyatori)*
* **4 ta Slayder:**
  1. **Oylik doimiy xarajatlar (Ijara + oylik):** `2 mln` — `50 mln so‘m` (Default: `15 000 000 so‘m`)
  2. **Bitta mahsulot sotuv narxi:** `10 000` — `500 000 so‘m` (Default: `220 000 so‘m`)
  3. **Bitta mahsulot tannarxi (O‘zgaruvchan):** `5 000` — `400 000 so‘m` (Default: `120 000 so‘m`)
  4. **Kutilayotgan oylik sotuv soni:** `10` — `1 000 dona` (Default: `200 dona`)
* **Jonli Natija Kartochkasi:**
  * **Zararsizlik nuqtasi (`Break-Even`):** Oyiga **`150 dona`** (Kuniga **`5 dona`**)
  * **Xavfsizlik zaxirasi (`Margin of Safety`):** **`+50 dona`** (`200 - 150`)
  * **Kutilayotgan sof foyda:** **`+5 000 000 so‘m`**
  * *Agar Sotuv narxi <= Tannarx bo‘lsa:* Qizil ogohlantirish — *"Xato! Har bir sotuvdan zarar ko‘ryapsiz, zarar nuqtasiga hech qachon chiqa olmaysiz!"*

### 📌 Xulosa: Esda Qolishi Kerak Bo‘lgan 3 Qoida

1. **Avval ijarani yoping:** Sotilgan dastlabki o‘nlab mahsulotlar sizning foydangiz emas — ular doimiy xarajatlarni (ijara va oylikni) yopishga ketadi.
2. **Chegirma berishdan oldin `Contribution` ni tekshiring:** Agar bitta mahsulotdan 100 000 so‘m qolayotgan bo‘lsa va siz 50 000 so‘m chegirma bersangiz, endi foydaga chiqish uchun **2 barobar ko‘p** mahsulot sotishingizga to‘g‘ri keladi!
3. **Zararsizlik nuqtasini tushirishning 3 yo‘li bor:** Narxni oshirish, xomashyoni arzonroq topish yoki doimiy xarajatlarni (ijarani) kamaytirish.

### 🎓 A-Level & IB Pro Box (Ochilib-yopiladigan blok)

**Xalqaro Imtihon Terminologiyasi (Cambridge 9609 Topic 5 & IB Business Management 3.3):**
* **Break-Even Point (`Zararsizlik nuqtasi`):** Jami tushum jami xarajatlarga teng bo‘lgan ishlab chiqarish/sotuv hajmi ($\text{Total Revenue} = \text{Total Costs}$).
* **Margin of Safety Formula:**  
  $$\text{Margin of Safety} = \text{Actual Output} - \text{Break-Even Output}$$
* **Imtihon tanqidi (Evaluation):** *Break-Even* tahlili barcha ishlab chiqarilgan mahsulotlar bir xil narxda sotiladi deb faraz qiladi (*assumes all output is sold at a constant price*) va omborda qolib ketadigan tovarlarni hisobga olmaydi.

---

# 2.3-Dars: Istalgan kompaniyaning 2 ta maxfiy hisobotini 3 daqiqada o‘qish

**Bo‘lim:** 2-Bekat: Pul va Omon Qolish Matematikasi  
**O‘qish vaqti:** 4 daqiqa | **Daraja:** Boshlang‘ich  
**O‘rganiladigan tushunchalar:** `Income Statement (2-shakl)` • `Balance Sheet (1-shakl)` • `Gross & Net Profit Margin` • `Liquidity` (Likvidlik)

### 💡 Bilasizmi? (The Hook)

O‘zbekistonda **Payme**, **Click** va yirik aksiyadorlik jamiyatlari har chorakda o‘z moliyaviy natijalarini ochiq e'lon qiladi. Ko‘pchilik bu raqamlarni ko‘rib, *"Bu faqat buxgalterlar uchun"* deb o‘tib ketadi.

Aslida esa investorlar va bankirlar istalgan kompaniyaning sog‘lig‘ini tekshirish uchun atigi **ikkita asosiy hujjatga** qaraydi (O‘zbekiston buxgalteriya standartlari — BHMS bo‘yicha **1-shakl** va **2-shakl**):
1. **Foyda va Zararlar Hisoboti (`Income Statement` / `2-shakl`):** Kompaniyaning **1 yillik videosi** — yil davomida qancha pul kirdi, qanchasi xarajatga ketdi va qancha sof foyda qoldi?
2. **Buxgalteriya Balansi (`Balance Sheet` / `1-shakl`):** Kompaniyaning **bitta kundagi fotosurati** — bugun kompaniyaning qancha mulki (*Assets*), qancha qarzi (*Liabilities*) va egalarining sof ulushi (*Equity*) bor?

### 📊 1-Vizual Blok: Kompaniyaning 2 Ta Asosiy Hisoboti (BHMS + Xalqaro Standart)

```text
[ 2-SHAKL: INCOME STATEMENT (1 yillik video) ]      [ 1-SHAKL: BALANCE SHEET (Bugungi surat) ]
 Tushum (Revenue)                                    Aktivlar (Assets: Naqd pul + Tovar + Bino)
 - Tannarx (Cost of Sales)                           = Majburiyatlar (Liabilities: Bank qarzi)
 = Yalpi foyda (Gross Profit)                        + Xususiy kapital (Equity: Egalar ulushi)
 - Operatsion xarajatlar (Ijara, oylik, reklama)
 = Sof foyda (Net Profit)
```

### 1. Professional Investorlar Tekshiradigan 3 Ta Asosiy Ko‘rsatkich (`Financial Ratios`)

Xom raqamlar aldamchi bo‘lishi mumkin: **1 milliard so‘m foyda** kichik kafe uchun mo‘jiza, lekin **100 milliard so‘m** tushum qilgan bank uchun juda kam. Shuning uchun mutaxassislar foizli nisbatlarga qaraydi:

| Ko‘rsatkich | Oddiy Formulalar | Nima Uchun Kerak? |
| :--- | :--- | :--- |
| **1. Yalpi Foyda Marjasi** (`Gross Profit Margin`) | $\frac{\text{Yalpi foyda}}{\text{Tushum}} \times 100\%$ | Mahsulotning o‘zini qanchalik qimmatga sota olayotganingizni ko‘rsatadi (masalan, IT kompaniyalarda $70\text{–}80\%$, supermarketlarda $15\text{–}25\%$). |
| **2. Sof Foyda Marjasi** (`Net Profit Margin` / *Rentabellik*) | $\frac{\text{Sof foyda}}{\text{Tushum}} \times 100\%$ | Soliqlar, oylik va reklamadan keyin har 100 so‘m tushumdan cho‘ntakda necha so‘m qolganini ko‘rsatadi. |
| **3. Joriy Likvidlik** (`Current Ratio`) | $\frac{\text{Qisqa muddatli aktivlar}}{\text{Qisqa muddatli qarzlar}}$ | Kompaniya yaqin 1 yil ichidagi qarzlarini to‘lay oladimi? Sog‘lom me'yor: **1.5 dan 2.0 gacha**. |

### 🎛️ 2-Vizual Blok: Interaktiv "Kompaniya Rentgeni" Simulyatori (Developer Spec)

* **Vidjet sarlavhasi:** *2 ta kompaniyani solishtiring: Qaysi biri aslida kuchliroq?*
* **2 ta Tayyor Profil Tugmasi (User switches between companies):**
  * **Kompaniya A (Supermarket):** Tushum: `10 mlrd` | Yalpi foyda: `2 mlrd` (`20%` marja) | Sof foyda: `400 mln` (`4%` marja) | Likvidlik: `1.6` $\rightarrow$ *Izoh: Past marja, lekin katta hajm va barqaror to‘lov qobiliyati.*
  * **Kompaniya B (Fintex / IT Ilova):** Tushum: `3 mlrd` | Yalpi foyda: `2.4 mlrd` (`80%` marja) | Sof foyda: `900 mln` (`30%` marja) | Likvidlik: `2.2` $\rightarrow$ *Izoh: Tushumi 3 barobar kam bo‘lsa ham, sof foydasi 2 barobar ko‘p!*

### 📌 Xulosa: Esda Qolishi Kerak Bo‘lgan 3 Qoida

1. **Video va Fotosuratni ajrating:** *Income Statement (2-shakl)* — yillik daromad videosi; *Balance Sheet (1-shakl)* — kompaniya mulki va qarzlarining bugungi fotosurati.
2. **Hajm emas, marja (`Margin`) muhim:** Katta tushum kichik marja bilan katta xavf tug‘diradi — kichik bozor o‘zgarishi ham kompaniyani zararga olib kirishi mumkin.
3. **Likvidlik — omon qolish sharti:** `Current Ratio` 1.0 dan pastga tushsa, kompaniya qisqa muddatli qarzlarini to‘lashga qiynaladi.

### 🎓 A-Level & IB Pro Box (Ochilib-yopiladigan blok)

**Xalqaro Imtihon Terminologiyasi (Cambridge 9609 Topics 10.1–10.2 & IB 3.4–3.6):**
* **ROCE (Return on Capital Employed):** Kompaniya jalb qilgan jami kapitaldan necha foiz daromad olayotganini ko‘rsatuvchi eng muhim samaradorlik ko‘rsatkichi:  
  $$\text{ROCE} = \frac{\text{Operating Profit}}{\text{Capital Employed}} \times 100\%$$
* **Acid-Test Ratio (Tezkor likvidlik):** Joriy aktivlardan ombordagi tovarlarni (*Inventory*) ayirib hisoblanadigan qat'iy to‘lov qobiliyati ko‘rsatkichi, chunki tovarni darhol naqd pulga aylantirish qiyin.
* **O‘zbekiston BHMS bog‘liqligi:** O‘zbekiston Milliy Buxgalteriya Standartlariga ko‘ra **1-shakl** (*Buxgalteriya balansi*) va **2-shakl** (*Moliyaviy natijalar to‘g‘risida hisobot*) har bir MChJ va AJ uchun asosiy moliyaviy hisobotlardir.

---

# 2.4-Dars: Nega ilova yuklanishlar soni aldaydi? (Haqiqiy o‘sishni o‘lchash)

**Bo‘lim:** 2-Bekat: Pul va Omon Qolish Matematikasi  
**O‘qish vaqti:** 4 daqiqa | **Daraja:** Boshlang‘ich  
**O‘rganiladigan tushunchalar:** `Vanity Metrics` (Aldamchi ko‘rsatkichlar) • `Actionable Metrics` (Amaliy ko‘rsatkichlar) • `Engines of Growth` • `Pivot` (Yo‘nalishni o‘zgartirish)

### 💡 Bilasizmi? (The Hook)

Tasavvur qiling, ikkita yosh jamoa yangi mobil ilova chiqardi va investor oldiga keldi:
* **1-jamoa:** *"Bizning ilovani 200 000 kishi yuklab oldi, Instagram sahifamizda 80 000 obunachi bor!"* Lekin tekshirilsa, yuklab olganlarning 95 foizi ilovani 1 marta ochib, ertasi kuni o‘chirib tashlagan.
* **2-jamoa:** *"Bizda atigi 5 000 foydalanuvchi bor, lekin ularning 60 foizi har hafta kamida 3 marta buyurtma bermoqda va har oy mijozlar soni do‘stlari tavsiyasi bilan 15% ga o‘smoqda."*

Erik Ris (*The Lean Startup* muallifi) 1-jamoaning raqamlarini **"Mag‘rurlik ko‘rsatkichlari" (`Vanity Metrics`)** deb ataydi — ular chiroyli eshitiladi, lekin biznes tirikmi yoki o‘likmi, aytmaydi. **Uzum Market** ham bozorga kirganda shunchaki ilova yuklanishlarini emas, balki **takroriy buyurtmalar soni** va **GMV** (umumiy tovar aylanmasi) orqali haqiqiy o‘sishni o‘lchab, zararli modeldan foydali modelga o‘tgan.

### 📊 1-Vizual Blok: Aldamchi Raqamlar vs. Haqiqiy Raqamlar

```text
[ VANITY METRICS (Aldamchi) ]              [ ACTIONABLE METRICS (Haqiqiy) ]
 • Jami ro'yxatdan o'tganlar soni           • Har hafta qayta sotib olayotganlar (%)
 • Instagram layklar va ko'rishlar          • Mijoz jalb qilish narxi vs. Mijoz keltiradigan foyda
 • Saytga kirganlar umumiy soni             • Buyurtmani oxirigacha yakunlaganlar ulushi (Conversion)
```

### 1. Startap O‘sishining 3 Ta Dvigateli (`The 3 Engines of Growth`)

*The Lean Startup* metodologiyasiga ko‘ra, har bir muvaffaqiyatli biznes uchta o‘sish dvigatelidan **bittasiga** asosiy urg‘u beradi:

| O‘sish Dvigateli | Qanday Ishlaydi? | Real Misol | Nimani O‘lchash Kerak? |
| :--- | :--- | :--- | :--- |
| **1. Yopishqoq Dvigatel** (*Sticky Engine*) | Mijoz mahsulotga shu qadar o‘rganib qoladiki, uni tashlab keta olmaydi. | **Payme**, **Telegram** | **Churn Rate** (ketib qolayotgan mijozlar foizi) — yangi kelganlar ketganlardan ko‘p bo‘lishi shart. |
| **2. Virusli Dvigatel** (*Viral Engine*) | Har bir foydalanuvchi o‘z-o‘zidan do‘stlarini taklif qiladi. | **Telegram**, promokodli referral dasturlar | **Viral Coefficient** — 1 ta mijoz o‘rtacha nechta yangi mijoz olib kelmoqda? |
| **3. Pullik Dvigatel** (*Paid Engine*) | Reklama orqali mijoz olib kelasiz va undan reklama xarajatidan ko‘proq foyda olasiz. | **Onlayn do‘konlar**, **O‘quv markazlari** | **LTV > CAC** (Mijozdan keladigan foyda uni jalb qilish narxidan katta bo‘lishi). |

### 2. Qachon "Pivot" Qilish Kerak?

Agar siz barcha ko‘rsatkichlarni to‘g‘ri o‘lchayapsiz, mahsulotni yaxshilayapsiz, lekin raqamlar baribir o‘smayapti — demak, yo‘nalishni keskin o‘zgartirish (**`Pivot`**) vaqti keldi.

*Masalan:* **YouTube** dastlab video-tanishuv sayti sifatida boshlangan, lekin odamlar undan har xil videolarni ulashish uchun foydalanayotganini ko‘rgach, to‘liq video platformaga *Pivot* qilgan. **Instagram** esa *Burbn* nomli murakkab ilovadan faqat rasm va filtrlar qismini qoldirib *Pivot* qilgan.

### 🎛️ 2-Vizual Blok: Interaktiv "O‘sish Dvigateli" Simulyatori (Developer Spec)

* **Vidjet sarlavhasi:** *Startapingiz o‘syaptimi yoki joyida turibdimi?*
* **2 ta Slayder:**
  1. **Har oy qo‘shilayotgan yangi mijozlar:** `100` — `2 000 kishi` (Default: `500 kishi`)
  2. **Oylik mijoz yo‘qotish darajasi (`Churn Rate`):** `1%` — `30%` (Default: `10%`)
* **Jonli Natija (12 oydan keyingi faol mijozlar bazasi):**
  * Agar `Churn = 5%` bo‘lsa $\rightarrow$ 12 oyda baza **4 600+ faol mijozga** yetadi (Barqaror o‘sish!).
  * Agar `Churn = 25%` bo‘lsa $\rightarrow$ Yangi mijozlar kelishiga qaramay, baza **2 000 kishida qotib qoladi** (*"Teshik chelak" effekti — avval teshikni yoping!*).

### 📌 Xulosa: Esda Qolishi Kerak Bo‘lgan 3 Qoida

1. **Layk va yuklanishlar bilan ijara to‘lanmaydi:** Har doim *Actionable Metrics* (takroriy xarid, mijoz saqlanishi) ni kuzating.
2. **Teshik chelakka suv quymang:** Agar mijozlar tez ketib qolayotgan bo‘lsa (*yuqori Churn*), reklamaga pul sarflamang — avval mahsulotni yaxshilang.
3. **Pivot — mag‘lubiyat emas:** Mijozlarning real xatti-harakatiga qarab strategiyani o‘zgartirish aqlli tadbirkorning eng kuchli qurolidir.

### 🎓 A-Level & IB Pro Box (Ochilib-yopiladigan blok)

**Xalqaro Startup va Strategiya Terminologiyasi (*The Lean Startup* & IB Change Management):**
* **Innovation Accounting (Innovatsion buxgalteriya):** Hali barqaror foyda yo‘q bosqichda startapning haqiqiy o‘sishini 3 bosqichda o‘lchash tizimi: *1) Boshlang‘ich bazani aniqlash (Baseline) $\rightarrow$ 2) Dvigatelni sozlash (Tune the Engine) $\rightarrow$ 3) Pivot yoki davom ettirish qarori (Pivot or Persevere)*.
* **3 A's of Actionable Metrics:** Har bir ko‘rsatkich **Actionable** (harakatga undaydigan), **Accessible** (hamma tushunadigan) va **Auditable** (tekshirish mumkin bo‘lgan) bo‘lishi shart.

---

# 2.5-Dars: Yangi filial ochishmi yoki pulni muqobil loyiha / ko‘chmas mulkka tikishmi?

**Bo‘lim:** 2-Bekat: Pul va Omon Qolish Matematikasi  
**O‘qish vaqti:** 4 daqiqa | **Daraja:** Boshlang‘ich  
**O‘rganiladigan tushunchalar:** `Sources of Finance` (Moliyalashtirish manbalari) • `Opportunity Cost` (Muqobil xarajat) • `Payback Period` • `Net Present Value (NPV)`

### 💡 Bilasizmi? (The Hook)

Tasavvur qiling, qo‘lingizda **200 million so‘m** naqd sarmoya bor. Sizga bir tanishingiz kelib: *"Keling, yangi kichik kafe ochamiz, 1 yilda sizga 20 million so‘m ($10\%$) sof foyda beradi"* dedi.

Ko‘pchilik *"$20\text{ million so‘m}$ foyda — zo‘r-ku!"* deb darhol rozi bo‘ladi. Lekin tajribali tadbirkor avval boshqa savol beradi: **"Shu 200 million so‘mni eng yaxshi muqobil variantga (masalan, kichik tijorat xonasi olib ijaraga berishga yoki tayyor ulgurji savdo aylanmasiga) tiksam, qancha daromad olaman?"**

Agar Toshkentda tijorat mulki ijarasi yoki sinalgan savdo hamkorligi (*Mudoraba* / foydaga sherikchilik) sizga yiliga **$15\%$ ($30\text{ million so‘m}$)** daromad keltira olsa, u holda $10\%$ beradigan yangi kafega pul tikish orqali siz aslida **yiliga $10\text{ million so‘m}$ yutqazgan bo‘lasiz**. Iqtisodiyotda eng yaxshi muqobil imkoniyatdan voz kechish qiymati **Muqobil Xarajat (`Opportunity Cost`)** deyiladi.

### 📊 1-Vizual Blok: Biznesga Pul Jalb Qilishning 3 Asosiy Manbasi

```text
[ 1. Ichki Mablag'lar (Internal) ]     [ 2. Tijorat Nasiyasi / Lizing ]       [ 3. Sherikchilik / Investor (Equity) ]
 Shaxsiy jamg'arma & kompaniya foydasi   Tovar yoki uskunani bo'lib to'lash     Foyda va xavfni bo'lishuvchi investor
 + Ulush 100% o'zingizda qoladi          + Naqd pulni tejab qolasiz            + Qarz yuki (foiz) bo'lmaydi
 - Summa cheklangan                      - Muddatida to'lash shart (Nasiya)      - Foyda va qarorlarni bo'lishasiz
```

### 1. Loyiha O‘zini Oqlaydimi? (3 Ta Oddiy Sinov)

Yirik kompaniyalar (masalan, **Uzum** yangi ombor qurishdan yoki **Korzinka** yangi do‘kon ochishdan oldin) har bir investitsiya loyihasini 3 ta filtrdan o‘tkazadi:

| Sinov Usuli | Qanday Hisoblanadi? | Amaliy Qoida |
| :--- | :--- | :--- |
| **1. Qoplash Muddati** (*Payback Period*) | Tikilgan pul necha oy yoki yilda o‘zini to‘liq qaytarib oladi? | Qancha tez qaytsa, shuncha xavfsiz (kichik biznes uchun ideal muddat: **12–24 oy**). |
| **2. O‘rtacha Yillik Daromad** (*ARR*) | Loyiha yiliga tikilgan pulga nisbatan necha foiz sof foyda beradi? | Agar ARR sizning eng ishonchli **muqobil sarmoyangizdan (masalan, $15\%$ ijara/savdodan) past** bo‘lsa, loyihani rad eting! |
| **3. Bugungi Qiymat** (*Net Present Value — NPV*) | Inflyatsiya va muqobil daromad sababli kelajakdagi 100 mln so‘m bugungi 100 mln so‘mdan arzonroq. | Kelajakdagi barcha kutilayotgan foydalarni bugungi qiymatga keltirganda natija **0 dan katta ($\text{NPV} > 0$)** chiqishi shart. |

### 🎛️ 2-Vizual Blok: Interaktiv "Loyiha vs. Muqobil Sarmoya" Kalkulyatori (Developer Spec)

*(Dasturchi uchun: bu vidjet ham 2.5-dars ichida, ham `/tools` bo‘limida ishlaydi.)*

* **Vidjet sarlavhasi:** *200 million so‘mni yangi biznesga tikasizmi yoki muqobil sarmoyaga?*
* **3 ta Slayder:**
  1. **Investitsiya summasi:** `50 mln` — `1 mlrd so‘m` (Default: `200 mln so‘m`)
  2. **Yangi biznesdan kutilayotgan yillik sof foyda:** `10 mln` — `500 mln so‘m` (Default: `25 mln so‘m`)
  3. **Muqobil sarmoya daromadliligi (masalan, ijara yoki mavjud savdo — %):** `8%` — `25%` (Default: `15%`)
* **Jonli Taqqoslash Kartochkasi:**
  * **Muqobil sarmoyadan kutilayotgan daromad (1 yilda):** **`30 000 000 so‘m`**
  * **Yangi biznes g‘oyadan kutilayotgan daromad (1 yilda):** **`25 000 000 so‘m`**
  * **Dinamik Xulosa:** *"Diqqat! Yangi biznes g‘oyangiz muqobil sarmoyadan **5 000 000 so‘m kam** daromad keltirmoqda. Yo foyda marjasini oshiring, yo sarmoyani kuchliroq variantga yo‘naltiring!"*

### 📌 Xulosa: Esda Qolishi Kerak Bo‘lgan 3 Qoida

1. **Har bir sumning o‘z muqobil narxi bor (`Opportunity Cost`):** Yangi biznesingiz boshqa sinalgan, kam xavfli sarmoyadan (ijara yoki mavjud savdodan) ko‘proq daromad bermasa, unga pul tikish mantiqsiz.
2. **Bugungi 100 mln kelajakdagi 100 mlndan qimmat:** Inflyatsiya va vaqt omili (*Time Value of Money*) tufayli uzoq yillardan keyin qaytadigan foyda bugun pastroq baholanadi.
3. **Nasiya va Sherikchilikni to‘g‘ri tanlang:** Aylanma tovar uchun yetkazib beruvchilardan muddatli to‘lov (*Trade Credit / Nasiya*), katta kengayish uchun esa foydaga sherik bo‘ladigan investor (*Equity / Venture Capital*) jalb qilish xavfni kamaytiradi.

### 🎓 A-Level & IB Pro Box (Ochilib-yopiladigan blok)

**Xalqaro Imtihon Terminologiyasi (Cambridge 9609 Topics 1.1.2, 5.2, 10.3 & IB 3.2, 3.8):**
* **Opportunity Cost (Muqobil xarajat):** Bir qarorni tanlash natijasida voz kechilgan **eng yaxshi keyingi muqobil variantning** qiymati.
* **Net Present Value (NPV):** Kelajakdagi barcha kutilayotgan sof pul oqimlarining diskontlangan (bugungi qiymatga keltirilgan) yig‘indisidan boshlang‘ich investitsiya xarajatini ayirganda qoladigan qiymat:  
  $$\text{NPV} = \sum \frac{CF_t}{(1 + r)^t} - C_0$$
  *(Bu yerda $r$ — talab qilinadigan minimal daromadlilik chegarasi / Hurdle Rate, masalan $0.15$)*.
* **Ethical & Islamic Finance (IB Business Management 3.2):** Foizga (*Riba*) asoslanmagan moliyalashtirish vositalari — foyda va zararni bo‘lishish (*Mudoraba / Musharaka*), savdo ustamasi asosida bo‘lib to‘lash (*Murobaha / Nasiya*, masalan **Uzum Nasiya**) va uskuna ijarasi (*Ijara / Lizing*).

---

# 3.1-Dars: Nega mijozlar so‘rovnomada boshqa gap aytib, kassada boshqa ish qiladi?

**Bo‘lim:** 3-Bekat: Mijoz Topish va Narx Sirlari (*Customers & Pricing*)  
**O‘qish vaqti:** 4 daqiqa | **Daraja:** O‘rta  
**O‘rganiladigan tushunchalar:** `Market Orientation` vs. `Product Orientation` • `Sampling Bias` (Tanlama xatosi) • `Price Elasticity of Demand (PED)` (Talabning narx egiluvchanligi)

### 💡 Bilasizmi? (The Hook)

Tasavvur qiling, Toshkentdagi supermarketlar tarmog‘i (**Korzinka**) xaridorlardan so‘rovnoma o‘tkazdi: *"Siz tabiiy, shakarsiz, qimmatroq organik sharbatlarni sotib olasizmi?"* So‘rovnomada qatnashganlarning **$80\%$ i** *"Ha, albatta! Sog‘lig‘imiz muhim!"* deb belgiladi.

Lekin sharbatlar peshtaxtaga qo‘yilgach, xaridorlarning **$85\%$ i** baribir yonidagi oddiy, arzonroq ichimlikni savatga soldi. Nega? Chunki odamlar so‘rovnomada o‘zlarini **aqlli va sog‘lom ko‘rsatish uchun** javob beradi, kassada esa **hamyoniga qarab** qaror qiladi.

Bundan tashqari, narx o‘zgarganda turli mahsulotlarga xaridorlar turlicha reaksiya beradi: agar non yoki benzin narxi $15\%$ oshsa, odamlar baribir sotib olaveradi. Agar qimmat kofe yoki kiyim narxi $15\%$ oshsa, xaridorlarning yarmi darhol boshqa do‘konga qochadi. Iqtisodiyotda bu hodisa **Talabning Narx Egiluvchanligi (`Price Elasticity of Demand — PED`)** deyiladi.

### 📊 1-Vizual Blok: Bozor Tadqiqoti va PED Turlari (Developer: Horizontal Comparison Card)

```text
[ EGILUVCHAN TALAB (Price Elastic: PED > 1) ]      [ NOEGILUVCHAN TALAB (Price Inelastic: PED < 1) ]
 Narx 10% oshsa -> Savdo 25% tushadi!              Narx 10% oshsa -> Savdo atigi 2% tushadi
 Sabab: O'rnini bosuvchi raqobatchilar ko'p        Sabab: Hayotiy zarur tovar yoki kuchli brend
 Misol: Oddiy kofe, kiyim, taksi                   Misol: Non, dori-darmon, kommunal xizmatlar
```

### 1. Mijozni To‘g‘ri O‘rganishning 3 Qoidasi (`Market Research`)

Xalqaro biznes dasturlari (*Cambridge 9609* va *IB*) kompaniyalarni ikki turga ajratadi:
* **Mahsulotga yo‘naltirilgan (`Product-Oriented`):** Avval o‘ziga yoqqan narsani yasaydi, keyin *"Endi buni kimga sotsam ekan?"* deb o‘ylaydi (ko‘pincha bankrot bo‘ladi).
* **Bozorga yo‘naltirilgan (`Market-Oriented`):** Avval mijozning og‘rig‘i va byudjetini o‘rganadi, keyin aynan shunga mos mahsulot yaratadi.

Bozor tadqiqoti ikki usulda olib boriladi:
1. **Birlamchi tadqiqot (`Primary Research` / Field Research):** O‘zingiz yangi ma'lumot yig‘asiz (kassadagi real cheklarni kuzatish, kuzatuv, A/B narx testi).
2. **Ikkilamchi tadqiqot (`Secondary Research` / Desk Research):** Tayyor statistikadan foydalanasiz (*Stat.uz* hisobotlari, *Markaziy bank* inflyatsiya ko‘rsatkichlari, raqobatchilarning ochiq narxlari).

> **Tanlama xatosidan ehtiyot bo‘ling (`Sampling Bias`):** Agar siz faqat Toshkent markazidagi IT-park xodimlaridan so‘rovnoma olsangiz, bu natija butun O‘zbekiston bozorini aks ettirmaydi!

### 🎛️ 2-Vizual Blok: Interaktiv "Narx Ko‘tarish" Simulyatori (`PED` Simulator)

* **Vidjet sarlavhasi:** *Narxni $20\%$ oshirsangiz, tushumingiz ko‘payadimi yoki kamayadimi?*
* **Tanlov tugmasi (Product Type):** `[ Oddiy Kofe / Fast-Food (Elastic) ]` • `[ Kundalik Oziq-ovqat / Dori (Inelastic) ]`
* **Slayder:** **Narx o‘zgarishi:** `-20%` dan `+30%` gacha (Default: `+20%`)
* **Jonli Natija (Boshlang‘ich: $1\,000\text{ mijoz} \times 25\,000\text{ so‘m} = 25\,000\,000\text{ so‘m tushum}$):**
  * *Agar Elastic (Oddiy Kofe) tanlansa va narx `+20%` ($30\,000\text{ so‘m}$) bo‘lsa:* Mijozlar soni $35\%$ ga tushib $650$ kishi qoladi $\rightarrow$ Yangi tushum: **`19 500 000 so‘m`** (**$-5.5\text{ mln}$ zarar!**).
  * *Agar Inelastic (Zarur tovar) tanlansa va narx `+20%` ($30\,000\text{ so‘m}$) bo‘lsa:* Mijozlar soni atigi $5\%$ ga tushib $950$ kishi qoladi $\rightarrow$ Yangi tushum: **`28 500 000 so‘m`** (**$+3.5\text{ mln}$ qo‘shimcha tushum!**).

### 📌 Xulosa: Esda Qolishi Kerak Bo‘lgan 3 Qoida

1. **So‘zga emas, harakatga ishoning:** Mijozlarning *"sotib olaman"* degan gapidan ko‘ra, real kassa cheklari va kichik narx sinovlari 10 barobar aniqroq.
2. **Narx oshirish hamma joyda ishlamaydi:** Raqobatchisi ko‘p sohada (*Elastic*) narx oshirish tushumni tushirib yuboradi; noyob yoki hayotiy zarur mahsulotda (*Inelastic*) esa foydani keskin oshiradi.
3. **Noto‘g‘ri auditoriyadan so‘ramang:** Tanlama (*Sample*) sizning haqiqiy maqsadli mijozlaringizni aniq aks ettirishi shart.

### 🎓 A-Level & IB Pro Box (Ochilib-yopiladigan blok)

**Xalqaro Imtihon Terminologiyasi (Cambridge 9609 Topics 3.1–3.2 & IB 4.3–4.4):**
* **Price Elasticity of Demand (PED) Formula:**  
  $$\text{PED} = \frac{\%\text{ Change in Quantity Demanded}}{\%\text{ Change in Price}}$$
  * Agar $|\text{PED}| > 1$ $\rightarrow$ **Price Elastic** (narxni tushirish tushumni oshiradi).
  * Agar $|\text{PED}| < 1$ $\rightarrow$ **Price Inelastic** (narxni oshirish tushumni oshiradi).
* **Sampling Methods:** *Random Sampling* (tasodifiy), *Stratified Sampling* (qatlamli — yosh va daromad guruhlari bo‘yicha aniq ulushda) va *Quota Sampling* (kvotali).

---

# 3.2-Dars: Kompaniyalar narxni taxmin qilish o‘rniga qanday belgilaydi?

**Bo‘lim:** 3-Bekat: Mijoz Topish va Narx Sirlari  
**O‘qish vaqti:** 4 daqiqa | **Daraja:** O‘rta  
**O‘rganiladigan tushunchalar:** `STP (Segmentation, Targeting, Positioning)` • `Value-Based Pricing` • `Dynamic Pricing` • `Penetration vs. Skimming`

### 💡 Bilasizmi? (The Hook)

Yomg‘ir yog‘ayotgan kechqurun soat 19:00 da **Yandex Go** ilovasini oching: ertalab **15 000 so‘m** bo‘lgan yo‘l haqi birdan **32 000 so‘m** bo‘lib qolgan. Mashina o‘sha-o‘sha, benzin narxi o‘zgarmagan, lekin narx 2 barobar oshgan.

Endi **Payme**’ga qarang: oddiy foydalanuvchi uchun ko‘p funksiyalar bepul, lekin oyiga ko‘p pul o‘tkazadigan faol mijozlar uchun pullik **Payme Plus** obunasi bor — va odamlar komissiyadan tejash uchun unga o‘z xohishi bilan pul to‘laydi.

Yangi tadbirkorlar narxni *"Tannarxim 10 000 so‘m, ustiga $20\%$ qo‘yib 12 000 so‘m qilaman"* (*Cost-Plus Pricing*) deb eng sodda usulda qo‘yadi. Kuchli kompaniyalar esa **mijozning miyasidagi qiymatga** qarab narx belgilaydi.

### 📊 1-Vizual Blok: STP Strategiyasi (Bozorni Zabt Etishning 3 Qadami)

```text
[ 1. SEGMENTATION (Bo'lish) ]  --->  [ 2. TARGETING (Tanlash) ]  --->  [ 3. POSITIONING (O'rin egallash) ]
 Bozorning hammasini emas,           Eng foydali 1–2 guruhni          Mijoz ongida aniq qiyofa yaratish:
 yosh, daromad va odatga             asosiy nishon qilib olish        "Eng arzon" yoki "Eng tezkor/premium"
 qarab guruhlarga ajratish
```

### 1. Biznesdagi 5 Ta Kuchli Narx Strategiyasi (`Pricing Strategies`)

| Narx Strategiyasi | Qanday Ishlaydi? | Real Misol | Qachon Qo‘llanadi? |
| :--- | :--- | :--- | :--- |
| **1. Qiymatga asoslangan narx** (*Value-Based Pricing*) | Tannarxga emas, mijozga keltiradigan foyda va qulaylikka qarab narx qo‘yish. | **Payme Plus**, **Apple** | Mahsulotingiz raqobatchilardan aniq ustunlikka (*USP*) ega bo‘lganda. |
| **2. Bozorga kirish narxi** (*Penetration Pricing*) | Yangi bozorga tez kirish va mijoz yig‘ish uchun boshida juda arzon (yoki bepul) narx qo‘yish. | **Uzum Market** (boshida bepul yetkazib berish va $0\%$ komissiya) | Raqobatchilar kuchli bo‘lgan bozorda tezda katta ulush egallash uchun. |
| **3. Qaymog‘ini olish** (*Price Skimming*) | Yangi texnologiya chiqqanda boshida eng yuqori narx qo‘yib, keyinchalik arzonlashtirish. | **iPhone** (har sentabrda eng qimmat narxda chiqadi) | Bozorda hali o‘xshashi yo‘q innovatsion mahsulot chiqarganda. |
| **4. Dinamik narx** (*Dynamic Pricing*) | Talab va taklifga qarab narxni real vaqt rejimida o‘zgartirish. | **Yandex Go** (yomg‘ir va tig‘iz soatlarda), **Uzbekistan Airways** | Talab kun davomida keskin o‘zgarib turadigan xizmatlarda. |
| **5. Tannarx + Ustama** (*Cost-Plus Pricing*) | Tannarxga ma'lum foiz ustama qo‘shish. | **Qurilish materiallari**, **Oddiy oziq-ovqat do‘konlari** | Hisoblash oson, lekin mijoz ko‘proq to‘lashga tayyor bo‘lsa pul yo‘qotiladi. |

### 🎛️ 2-Vizual Blok: Interaktiv "Narx Strategiyasi" Tanlovchisi (Developer Spec)

* **Vidjet sarlavhasi:** *Sizning mahsulotingizga qaysi narx strategiyasi mos?*
* **3 ta Vaziyat Tugmasi (User picks a scenario):**
  1. **Yangi onlayn kurs yoki IT-xizmat ochdingiz (raqobatchilar ko‘p):** $\rightarrow$ Tavsiya: **Penetration Pricing** (Birinchi 100 ta mijozga $50\%$ chegirma berib, sharh va natija yig‘ing, keyin narxni oshiring).
  2. **O‘zbekistonda hali hech kim qilmagan noyob gadjet yaratdingiz:** $\rightarrow$ Tavsiya: **Price Skimming** (Avval yangilikka o‘ch mijozlarga yuqori marjada soting).
  3. **Mijozning 10 million so‘m pulini tejab beradigan B2B dastur yaratdingiz:** $\rightarrow$ Tavsiya: **Value-Based Pricing** (Dastur tannarxi 100 ming so‘m bo‘lsa ham, uni 2 million so‘mga sota olasiz — chunki mijoz baribir 8 million foyda qiladi!).

### 📌 Xulosa: Esda Qolishi Kerak Bo‘lgan 3 Qoida

1. **Hamma uchun sotishga urinmang (`STP`):** Avval bozorni segmentlarga bo‘ling, eng to‘lovga qodir guruhni tanlang va ularning ongida aniq o‘rin egallang.
2. **Tannarx mijozni qiziqtirmaydi:** Xaridor sizning xarajatingizga emas, o‘zi oladigan foyda va maqomga qarab pul to‘laydi.
3. **Narx — dinamik qurol:** Vaziyatga qarab *Penetration* (tez o‘sish) yoki *Value-Based* (yuqori marja) strategiyalarini almashtirib turing.

### 🎓 A-Level & IB Pro Box (Ochilib-yopiladigan blok)

**Xalqaro Imtihon Terminologiyasi (Cambridge 9609 Topics 3.3, 8.2 & IB 4.5):**
* **Perceptual Map (Idrok xaritasi):** Raqobatchilarni ikki o‘q (masalan, *Narx* va *Sifat*) bo‘yicha joylashtirib, bozordagi bo‘sh o‘rinni (*Market Gap*) topish vositasi.
* **Price Discrimination (Narx diskriminatsiyasi):** Bir xil mahsulot yoki xizmatni turli mijoz guruhlariga har xil narxda sotish (masalan, talabalar uchun chegirmali chipta yoki biznes-klass vs. ekonom-klass).
* **Loss Leader Pricing:** Xaridorlarni do‘konga jalb qilish uchun bitta ommabop tovarni zarariga arzon sotib, yonidagi qimmatroq tovarlardan foyda olish strategiyasi (supermarketlarda keng qo‘llanadi).

---

# 3.3-Dars: Birinchi 100 ta to‘lovchi mijoz qayerdan keladi?

**Bo‘lim:** 3-Bekat: Mijoz Topish va Narx Sirlari  
**O‘qish vaqti:** 4 daqiqa | **Daraja:** O‘rta  
**O‘rganiladigan tushunchalar:** `Distribution Channels` (Sotuv kanallari) • `Unscalable Early Sales` • `Omnichannel` • `Intermediaries` (Vositachilar)

### 💡 Bilasizmi? (The Hook)

2022-yilda **Uzum Market** ishga tushganda O‘zbekistonda onlayn savdo ulushi $2\%$ ga ham yetmasdi — ko‘pchilik internetdan tovar buyurtma berishga ishonmasdi. Uzum faqat internetda reklama berib o‘tirmadi: u mahallalarda yuzlab **buyurtma topshirish punktlari (PVZ)** ochdi va o‘sha punktlarning o‘zida odamlarga bepul **Uzum Bank** kartalarini tarqatdi. Odamlar ko‘chada binafsharang nuqtalarni ko‘rib, avval ishonch hosil qildi, keyin esa ilovadan foydalanishni boshladi.

Endi yosh tadbirkorlarning eng katta xatosiga qarang: ular mahsulot yaratadi-da, darhol 15 million so‘mga alohida veb-sayt yasaydi, keyin esa **saytga hech kim kirmaydi**. O‘zbekistonda 27 milliondan ortiq odam har kuni **Telegram** va **Uzum Market** ichida o‘tiribdi. Birinchi 100 ta mijozni noldan saytga olib kelish o‘rniga, **mijozlar allaqachon turgan joyga borish** kerak.

### 📊 1-Vizual Blok: O‘zbekistondagi 3 Asosiy Sotuv Kanali (`Distribution Channels`)

```text
[ 1. To'g'ridan-to'g'ri (Direct / Telegram) ]   [ 2. Marketpleys (Uzum Market) ]      [ 3. Chakana Do'konlar (Retail) ]
 Ishlab chiqaruvchi ---> Mijoz                  Ishlab chiqaruvchi -> Uzum -> Mijoz    Zavod -> Ulgurji -> Do'kon -> Mijoz
 + 100% foyda sizda qoladi                      + Tayyor millionlab xaridorlar         + Katta hajmda tarqatish
 - Mijozni o'zingiz topishingiz kerak           - 10%–25% komissiya to'laysiz          - Pul kechikib qaytadi (Nasiya)
```

### 1. Y Combinator Qoidasi: "Masshtablanmaydigan Ishlarni Qiling" (*Do Things That Don't Scale*)

Y Combinator asoschisi Pol Grem shunday deydi: *"Startaplar o‘z-o‘zidan uchib ketmaydi — ularni boshida qo‘lda itarib yurgizish kerak."*

Birinchi 100 ta to‘lovchi mijozni topish uchun sizga katta reklama byudjeti kerak emas:
1. **Qo‘lda shaxsiy sotuv:** Birinchi 20 ta mijozga shaxsan yozing, qo‘ng‘iroq qiling va mahsulotingizni o‘zingiz yetkazib bering (shunda ularning haqiqiy fikrini eshitasiz).
2. **Tayyor oqimga ulanish:** O‘zingiz yangi kanal ochish o‘rniga, maqsadli auditoriyangiz yig‘ilgan **Telegram kanallar**, **Uzum Market** yoki mahalliy do‘konlar peshtaxtasiga chiqing.
3. **Bitta kanalga fokus:** Bir vaqtning o‘zida ham Instagram, ham TikTok, ham YouTube, ham sayt yuritishga urinmang — eng yaxshi ishlayotgan **1 ta kanalni** mukammal qiling.

### 🎛️ 2-Vizual Blok: Interaktiv "Sotuv Kanali Marjasi" Kalkulyatori (Developer Spec)

* **Vidjet sarlavhasi:** *Qaysi kanal ko‘proq sof foyda qoldiradi: Telegrammi yoki Marketpleys?*
* **2 ta Taqqoslash Kartochkasi (Slayder: Mahsulot narxi `150 000 so‘m`, Tannarx `70 000 so‘m`):**
  * **1-Variant: Shaxsiy Telegram Kanal + Kuryer**
    * Reklama xarajati (1 mijozga): `25 000 so‘m` | Kuryer: `15 000 so‘m` | Komissiya: `0 so‘m`
    * **Bitta sotuvdan sof foyda:** **`40 000 so‘m`** (Lekin kuniga 5–10 ta buyurtma).
  * **2-Variant: Uzum Market (Tayyor trafik)**
    * Reklama xarajati: `0 so‘m` | Platforma komissiyasi va logistika ($20\%$): `30 000 so‘m`
    * **Bitta sotuvdan sof foyda:** **`50 000 so‘m`** (Va kuniga 50–100 ta buyurtma olish imkoniyati!).

### 📌 Xulosa: Esda Qolishi Kerak Bo‘lgan 3 Qoida

1. **Mijoz bor joyga boring:** O‘zbekiston bozorida birinchi 100 ta sotuv uchun alohida veb-saytdan ko‘ra **Telegram** va **Uzum Market** 10 barobar tezroq ishlaydi.
2. **Birinchi 100 mijozni qo‘lda toping:** Avtomatlashtirishdan oldin mijozlar bilan yuzma-yuz gaplashib, mahsulotni mukammallashtiring.
3. **Kanal xarajatini (`CAC` va komissiya) oldindan hisoblang:** Marketpleys tayyor mijoz beradi, lekin $15\text{–}25\%$ komissiya oladi — buni narx belgilashda hisobga oling.

### 🎓 A-Level & IB Pro Box (Ochilib-yopiladigan blok)

**Xalqaro Imtihon Terminologiyasi (Cambridge 9609 Topic 3.3 & IB 4.5 Place):**
* **Zero-Level Channel (Direct):** Ishlab chiqaruvchidan to‘g‘ridan-to‘g‘ri iste'molchiga sotish (vositachilarsiz — yuqori nazorat va to‘liq marja).
* **One-Level & Two-Level Channels:** Chakana sotuvchilar (*Retailers*) va ulgurji distribyutorlar (*Wholesalers*) orqali keng hududga tarqatish.
* **Omnichannel Distribution:** Mijozga ham oflayn do‘kon, ham mobil ilova, ham Telegram bot orqali uzluksiz yagona xarid tajribasini taqdim etish (masalan, **Korzinka** va **Uzum**).

---

# 3.4-Dars: Nega kuchsiz mahsulotga reklama sotib olish kompaniyani o‘ldiradi?

**Bo‘lim:** 3-Bekat: Mijoz Topish va Narx Sirlari  
**O‘qish vaqti:** 4 daqiqa | **Daraja:** O‘rta  
**O‘rganiladigan tushunchalar:** `Product-Market Fit (PMF)` • `Customer Acquisition Cost (CAC)` • `Customer Lifetime Value (LTV)` • `Retention Loops`

### 💡 Bilasizmi? (The Hook)

Tasavvur qiling, bir startap Instagram va Telegram blogerlariga **100 million so‘m** to‘lab katta reklama berdi. Reklama zo‘r ishladi: saytga $10\,000$ kishi kirdi va birinchi oyda $2\,000$ kishi mahsulotni sotib oldi.

Lekin mahsulot noqulay va sifatsiz edi. O‘sha $2\,000$ kishining **birortasi ham ikkinchi marta qaytib kelmadi**. Natijada kompaniya har bir mijozni olib kelish uchun **50 000 so‘m (`CAC`)** sarfladi, lekin o‘sha mijozdan umri davomida atigi **30 000 so‘m (`LTV`)** foyda ko‘rdi. Reklama qanchalik ko‘paygani sari, kompaniya shunchalik tez bankrot bo‘ldi!

Endi **Payme** yoki **Oqtepa Lavash**’ga qarang: ular bitta mijozni jalb qilish uchun reklama beradi, lekin mijoz o‘sha yilning o‘zida 15–20 marta qaytib buyurtma beradi. Shuning uchun mijozning umrboqiy qiymati (**`LTV`**) reklama xarajatidan (**`CAC`**) 4–5 barobar katta bo‘ladi.

### 📊 1-Vizual Blok: Biznesning Oltin Tenglamasi ($\text{LTV} > 3 \times \text{CAC}$)

```text
[ XAVFLI BIZNES (Bankrotlik) ]               [ SOG'LOM BIZNES (Kengayishga tayyor) ]
 Mijoz olib kelish (CAC): 50 000 so'm        Mijoz olib kelish (CAC): 50 000 so'm
 Mijozdan jami foyda (LTV): 35 000 so'm      Mijozdan jami foyda (LTV): 200 000 so'm (4x!)
 Natija: Har bir mijozdan -15 000 zarar      Natija: Har bir mijozdan +150 000 sof foyda
```

### 1. Reklama Yoqishdan Oldingi 2 Ta Majburiy Belgisi (`Product-Market Fit`)

Y Combinator mutaxassislari **Product-Market Fit (`PMF`)** — ya'ni bozor sizning mahsulotingizni chinakamiga xohlashini ikkita belgi orqali aniqlaydi:

1. **Mijozlarni saqlab qolish chizig‘i tekislanadi (`Retention Curve`):** Birinchi oy kelgan 100 ta mijozdan 3-oyda ham kamida 30–40 nafari faol foydalanishda davom etadi (nolga tushib ketmaydi).
2. **Shon Ellis testi (`The 40% Rule`):** Mijozlardan *"Agar ertaga bizning mahsulotimiz yo‘qolib qolsa, o‘zingizni qanday his qilasiz?"* deb so‘ralganda, kamida **$40\%$ i** *"Juda xafa bo‘laman"* deb javob beradi.

> **Oltin qoida:** Avval **Retention** (mijozning qaytib kelishi), keyin **Marketing** (reklama). Hali PMF topmagan mahsulotga reklama berish — teshik paqirga qimmat suv quyish bilan barobar.

### 🎛️ 2-Vizual Blok: Interaktiv "`CAC vs. LTV`" Rentabellik Simulyatori (Developer Spec)

* **Vidjet sarlavhasi:** *Reklamaga pul tikishga tayyormisiz? (`LTV / CAC` nisbatini tekshiring)*
* **3 ta Slayder:**
  1. **1 ta mijozni jalb qilish narxi (`CAC`):** `10 000` — `200 000 so‘m` (Default: `50 000 so‘m`)
  2. **Bitta xariddan qoladigan sof foyda:** `10 000` — `100 000 so‘m` (Default: `35 000 so‘m`)
  3. **Mijoz o‘rtacha necha marta qaytib sotib oladi?** `1` — `15 marta` (Default: `5 marta`)
* **Jonli Natija:**
  * **Mijozning umrboqiy foydasi (`LTV`):** $35\,000 \times 5 =$ **`175 000 so‘m`**
  * **`LTV / CAC` nisbati:** **`3.5x`** (Yashil belgi: *"Ajoyib! Nisbat 3.0 dan yuqori — endi reklamani bemalol kengaytirishingiz mumkin!"*)
  * *Agar takroriy xarid `1 marta` bo‘lsa:* $\text{LTV} = 35\,000$ (`0.7x`) $\rightarrow$ Qizil ogohlantirish: *"Reklamani to‘xtating! Har bir mijozdan zarar ko‘ryapsiz."*

### 📌 Xulosa: Esda Qolishi Kerak Bo‘lgan 3 Qoida

1. **Birinchi sotuvda emas, takroriy sotuvda foyda bor:** Ko‘p bizneslar birinchi buyurtmada reklama xarajatini zo‘rg‘a qoplaydi, haqiqiy foyda esa mijoz 2-, 3- va 5-marta qaytib kelganda boshlanadi.
2. **`LTV` kamida `3 × CAC` bo‘lishi kerak:** Bu xalqaro startap va marketing standartidagi eng muhim sog‘lomlik ko‘rsatkichidir.
3. **Mahsulotning o‘zi eng yaxshi reklama (`PMF`):** Agar mijozlar mahsulotingizni do‘stlariga tavsiya qilmayotgan bo‘lsa, muammo reklamada emas, mahsulotning o‘zida.

### 🎓 A-Level & IB Pro Box (Ochilib-yopiladigan blok)

**Xalqaro Marketing va Growth Terminologiyasi (YC Growth & IB 4.2 Marketing Planning):**
* **Customer Acquisition Cost (CAC):**  
  $$\text{CAC} = \frac{\text{Total Marketing \& Sales Spend}}{\text{Number of New Customers Acquired}}$$
* **Customer Lifetime Value (LTV):** Bitta mijoz kompaniya bilan hamkorlik davomida keltiradigan jami sof yalpi foyda ($\text{Average Order Profit} \times \text{Repeat Purchases}$).
* **North Star Metric (Shimoliy yulduz ko‘rsatkichi):** Kompaniyaning mijozga berayotgan haqiqiy qiymatini bitta raqamda ifodalovchi asosiy ko‘rsatkich (masalan, *Airbnb* uchun — band qilingan kechalar soni, *Payme* uchun — oylik faol tranzaksiyalar soni).

---

# 3.5-Dars: Mahsulot eskirganda brendlar qanday tirik qoladi?

**Bo‘lim:** 3-Bekat: Mijoz Topish va Narx Sirlari  
**O‘qish vaqti:** 4 daqiqa | **Daraja:** O‘rta  
**O‘rganiladigan tushunchalar:** `Product Life Cycle (PLC)` • `Extension Strategies` • `BCG Matrix` • `Glocalisation` (Glokallashuv)

### 💡 Bilasizmi? (The Hook)

2010-yillarning boshida **Nokia** dunyodagi eng kuchli telefon brendi edi. Lekin kompaniya o‘zining tugmali telefonlari abadiy sotiladi deb o‘yladi va sensorli ekranlarga o‘z vaqtida o‘tmadi — natijada bir necha yil ichida bozordan yo‘qolib ketdi.

Endi **Telegram**’ga qarang: u oddiy bepul messenjer sifatida boshlandi. Foydalanuvchilar soni yuz millionlarga yetib, bozor to‘yingach (*Maturity*), Telegram to‘xtab qolmadi — u **Telegram Stories**, **Telegram Premium**, **Telegram Stars** va mini-ilovalarni ishga tushirib, o‘z hayot sikliga yangi nafas berdi.

Xuddi shunday, O‘zbekistonning **Artel Electronics** kompaniyasi ham bitta mahsulotga bog‘lanib qolmasdan, 33 xil toifadagi maishiy texnika (*Shivaki*, *Avalon*, *Royal* brendlari) ishlab chiqarib, mahsulotlarni Qozog‘iston va qo‘shni mamlakatlar bozorlariga mahalliy sharoitga moslashtirib eksport qilmoqda.

### 📊 1-Vizual Blok: Mahsulotning 4 Hayot Bosqichi (`Product Life Cycle`)

```text
Savdo
  ^              /-------\   <--- Extension Strategy (Yangilash: Telegram Premium / Yangi dizayn)
  |            /           \
  |          /               \  (Decline - Pasayish)
  |        /   (Maturity)      \
  |      /     (Growth)
  |____/  (Introduction)
  +------------------------------------> Vaqt
```

### 1. Mahsulotlar Portfelini Boshqarish: `BCG Matrix`

Katta kompaniyalar o‘z mahsulotlarini **Boston Konsalting Guruhi (`BCG Matrix`)** bo‘yicha 4 katakka ajratadi:

| Katak Nomi | Bozor O‘sishi | Bozor Ulushi | Strategiya va Misol |
| :--- | :--- | :--- | :--- |
| **1. Yulduzlar** (*Stars*) | **Yuqori** | **Yuqori** | Katta investitsiya talab qiladi, lekin kelajak yetakchisi (masalan, **Uzum Nasiya** yoki yangi flagman smartfonlar). |
| **2. Sog‘in Sigirlar** (*Cash Cows*) | **Past** | **Yuqori** | Bozori allaqachon shakllangan, barqaror va katta naqd pul keltiradi — bu pulga *Yulduzlar* moliyalashtiriladi (masalan, **Korzinka**’ning asosiy supermarketlari). |
| **3. Muammoli Bolalar** (*Question Marks*) | **Yuqori** | **Past** | Tez o‘sayotgan bozorda hali ulushi kichik loyihalar — yo kuchaytirib *Yulduz* qilinadi, yo yopiladi. |
| **4. Itlar** (*Dogs*) | **Past** | **Past** | Na o‘sish bor, na foyda — ortiqcha xarajat bo‘lmasligi uchun ishlab chiqarishdan olinadi. |

### 2. Yangi Davlatlarga Chiqish: Standartlashtirish vs. Glokallashuv (`Glocalisation`)

Kompaniya boshqa mamlakatga eksport qilganda ikki yo‘ldan birini tanlaydi:
* **Standartlashtirish (`Standardisation`):** Hamma davlatda bir xil mahsulot sotish (masalan, **iPhone** Toshkentda ham, Tokioda ham bir xil) — zavod xarajatlari arzon bo‘ladi.
* **Glokallashuv (`Glocalisation` — *Global + Local*):** Global brend kuchini saqlagan holda mahsulotni mahalliy madaniyat va talabga moslashtirish (masalan, **McDonald's** Hindistonda mol go‘shtisiz menyu chiqarishi yoki **Artel**’ning eksport bozorlariga mos iqlim va kuchlanish standartlarida texnika ishlab chiqarishi).

### 🎛️ 2-Vizual Blok: Interaktiv "`BCG Matrix`" Portfel Tashxisi (Developer Spec)

* **Vidjet sarlavhasi:** *Kompaniya egasi sifatida qaysi mahsulotga pul tikasiz?*
* **4 ta Mahsulot Kartochkasi (User clicks to allocate 100 mln UZS budget):**
  * **Mahsulot A (`Cash Cow`):** O‘sish `$3\%$`, Bozor ulushi `$45\%$` $\rightarrow$ *Tavsiya: Ko‘p reklama shart emas, undan kelgan foydani Mahsulot B ga yo‘naltiring!*
  * **Mahsulot B (`Star`):** O‘sish `$35\%$`, Bozor ulushi `$30\%$` $\rightarrow$ *Tavsiya: Asosiy investitsiyani shu yerga tiking — bu kompaniyaning ertangi asosiy daromad manbai!*
  * **Mahsulot C (`Dog`):** O‘sish `$1\%$`, Bozor ulushi `$4\%$` $\rightarrow$ *Tavsiya: Pul tikmang, omborni bo‘shating.*

### 📌 Xulosa: Esda Qolishi Kerak Bo‘lgan 3 Qoida

1. **Hech bir mahsulot abadiy emas (`PLC`):** Eng muvaffaqiyatli tovar ham oxir-oqibat eskiradi — pasayish (*Decline*) boshlanishidan oldin yangi funksiya yoki yangi bozor qo‘shing (*Extension Strategy*).
2. **Bugungi foydani ertangi yulduzlarga tiking (`BCG`):** Barqaror mahsulotlardan (*Cash Cows*) kelgan pulni yeb tugatmang, uni yangi o‘sayotgan loyihalarga (*Stars*) investitsiya qiling.
3. **Global o‘ylang, mahalliy moslashing (`Glocalisation`):** Yangi bozorga chiqayotganda mahalliy xaridorning tili, odati va to‘lov qobiliyatini hurmat qiling.

### 🎓 A-Level & IB Pro Box (Ochilib-yopiladigan blok)

**Xalqaro Imtihon Terminologiyasi (Cambridge 9609 Topics 3.3, 8.2 & IB 4.2, 4.5):**
* **Extension Strategies (Hayot siklini uzaytirish usullari):** Mahsulot *Maturity* (yetuklik) bosqichida pasayishga o‘tmasligi uchun qo‘llaniladigan choralar — yangi bozorlarga kirish, mahsulot dizaynini/qadog‘ini yangilash, yangi qo‘llanish usulini taklif qilish yoki narxni o‘zgartirish.
* **Balanced Portfolio:** Yaxshi boshqariladigan kompaniyada bir vaqtning o‘zida ham bugun naqd pul beradigan *Cash Cows*, ham kelajakda o‘sadigan *Stars* bo‘lishi shart.

---

# 4.1-Dars: Nega bitta sekin kassir 20 daqiqalik navbat paydo qiladi?

**Bo‘lim:** 4-Bekat: Tizim va Masshtab (*Operations & Scale*)  
**O‘qish vaqti:** 4 daqiqa | **Daraja:** O‘rta  
**O‘rganiladigan tushunchalar:** `Operations Bottlenecks` (Tizimdagi tor joy) • `Production Methods` (Ishlab chiqarish usullari) • `Capacity Utilisation` (Quvvatdan foydalanish) • `Critical Path Analysis`

### 💡 Bilasizmi? (The Hook)

Tushlik soat 13:00 da **Oqtepa Lavash** filialiga kirdingiz. Oshxonada 4 ta tajribali oshpaz tinimsiz lavash o‘rayapti — ular daqiqasiga **4 ta lavash** tayyorlay oladi. Gril apparati ham daqiqasiga **4 ta lavashni** qizdirib beryapti.

Lekin kassada atigi **bitta yangi xodim** o‘tiribdi va u har bir mijozning buyurtmasini qabul qilish va to‘lovni olishga **1 daqiqa** vaqt sarflayapti (soatiga maksimal 60 ta buyurtma). Natijada oshpazlar bekor o‘tiribdi, tashqarida esa 20 kishilik navbat turibdi!

Operatsion menejmentda (*Wharton Operations* va *Cambridge 9609*) butun tizimning tezligini cheklab turgan mana shu eng sekin bo‘g‘in **"Tor joy" (`Bottleneck`)** deyiladi. Zanjirning mustahkamligi uning **eng kuchsiz halqasi** bilan o‘lchanadi.

### 📊 1-Vizual Blok: Oqtepa Lavash Oshxona Zanjiri (`Bottleneck` Tahlili)

```text
[ Kassa: 1 ta xodim ]   --->   [ Oshpazlar: 4 kishi ]   --->   [ Gril & Qadoqlash ]
 Quvvat: 60 mijoz/soat          Quvvat: 240 lavash/soat        Quvvat: 200 lavash/soat
         ^
         |--- BOTTLENECK (Butun restoran tezligi soatiga 60 mijozda qotib qolgan!)
```

### 1. Biznesda Ishlab Chiqarishning 4 Usuli (`Production Methods`)

Mahsulot turiga qarab kompaniyalar ishlab chiqarishni 4 xil usulda tashkil qiladi:

| Usul Nomi | Qanday Ishlaydi? | Real Misol | Ustunligi va Kamchiligi |
| :--- | :--- | :--- | :--- |
| **1. Yakka tartibda** (*Job Production*) | Har bir mijoz uchun alohida, maxsus buyurtma asosida tayyorlash. | **Maxsus to‘y torti**, **Individul tikilgan kostyum** | Narxi qimmat va sifati noyob, lekin juda sekin va tannarxi baland. |
| **2. Partiyali** (*Batch Production*) | Bir xil mahsulotdan bir guruh (masalan, 100 ta) tayyorlab, keyin boshqa turga o‘tish. | **Novvoyxona** (avval 200 ta patir, keyin 100 ta bulochka) | Uskunalarni qayta sozlashga biroz vaqt ketadi, lekin moslashuvchan. |
| **3. Oqimli / Konveyer** (*Flow / Mass Production*) | Bitta standart mahsulotni to‘xtovsiz konveyerda minglab nusxada chiqarish. | **Artel muzlatgich zavodi**, **Coca-Cola** | Bitta mahsulot tannarxi juda arzon (*Economies of Scale*), lekin dizaynni o‘zgartirish qiyin. |
| **4. Ommaviy moslashtirish** (*Mass Customisation*) | Konveyer tezligi + mijozning shaxsiy tanlovi. | **Oqtepa Lavash** (tayyor asos + *"achchiq soussiz, pishloq qo‘shib"*) | Ham tez, ham har bir mijozning xohishiga mos. |

### 🎛️ 2-Vizual Blok: Interaktiv "Restoran Tezligi va Quvvat" Simulyatori (Developer Spec)

* **Vidjet sarlavhasi:** *Tizimdagi tiqinni (`Bottleneck`) toping va soatlik tushumni oshiring!*
* **3 ta Slayder (Har bir bo‘limning soatlik quvvati):**
  1. **Kassa / Terminal quvvati:** `30` — `200 mijoz/soat` (Default: `60 mijoz/soat`)
  2. **Oshpazlar tezligi:** `60` — `300 porsiya/soat` (Default: `180 porsiya/soat`)
  3. **Gril va qadoqlash:** `60` — `300 porsiya/soat` (Default: `150 porsiya/soat`)
* **Jonli Natija Kartochkasi:**
  * **Haqiqiy o‘tkazuvchanlik (`Throughput`):** Soatiga **`60 ta buyurtma`** (3 ta raqamning eng kichigi!)
  * **Oshpazlar quvvatidan foydalanish (`Capacity Utilisation`):** **`33.3%`** ($60 / 180$ — $67\%$ ishchi kuchi bekor turibdi!)
  * **Tavsiya:** *"Oshpaz qo‘shish foydasiz! 2-kassa yoki o‘z-o‘ziga xizmat ko‘rsatish kioskini qo‘shsangiz, savdo darhol 2.5 barobar oshadi!"*

### 📌 Xulosa: Esda Qolishi Kerak Bo‘lgan 3 Qoida

1. **Eng sekin nuqtani toping (`Bottleneck`):** *Bottleneck* bo‘lmagan joyni tezlashtirish (masalan, kassa sekin paytda ko‘proq oshpaz yollash) pulni havoga sovurishdir.
2. **Bo‘sh turgan uskuna ham pul yeydi (`Capacity Utilisation`):** Zavod yoki restoran quvvatining kamida $80\text{–}85\%$ i ishlashi kerak — aks holda doimiy xarajatlar foydani yeb qo‘yadi.
3. **Vazifalarni parallel bajaring (`Critical Path`):** Loyihani tezlashtirish uchun bir-biriga bog‘liq bo‘lmagan ishlarni navbatma-navbat emas, bir vaqtning o‘zida bajaring.

### 🎓 A-Level & IB Pro Box (Ochilib-yopiladigan blok)

**Xalqaro Imtihon Terminologiyasi (Cambridge 9609 Topic 4.1, Topic 9 & IB 5.2, 5.6):**
* **Capacity Utilisation Formula:**  
  $$\text{Capacity Utilisation (\%)} = \frac{\text{Current Output}}{\text{Maximum Possible Output}} \times 100$$
* **Critical Path Analysis (CPA):** Murakkab loyihani eng qisqa muddatda tugatish uchun vazifalar ketma-ketligini rejalashtirish usuli. *Critical Path* (kritik yo‘l) dagi istalgan vazifaning 1 kunga kechikishi butun loyihaning 1 kunga kechikishiga olib keladi (*Zero Float*).

---

# 4.2-Dars: Tovarni omborda ushlash kerakmi yoki hamkorlar yetkazib bersinmi?

**Bo‘lim:** 4-Bekat: Tizim va Masshtab  
**O‘qish vaqti:** 4 daqiqa | **Daraja:** O‘rta  
**O‘rganiladigan tushunchalar:** `Inventory Management` (Zaxiralarni boshqarish) • `Just-in-Time (JIT)` • `Outsourcing` (Autsorsing) • `Vertical Integration`

### 💡 Bilasizmi? (The Hook)

1970-yillarda **Toyota** zavodi gigant **General Motors** bilan raqobatlashar ekan, ularda ulkan omborlar qurishga joy ham, pul ham yo‘q edi. Shunda Toyota muhandislari inqilobiy tizim yaratdi: **Ayni Vaqtida (`Just-in-Time — JIT`)**. Detallar zavod omborida haftalab chang bosib yotmaydi — ular konveyerga o‘rnatilishidan **atigi bir necha soat oldin** yetkazib beruvchi mashinasidan to‘g‘ri sexga tushiriladi.

Endi O‘zbekistondagi **Uzum Market**’ga qarang: u yerda sotilayotgan yuz minglab tovarlarning hammasini Uzum o‘z puliga sotib olib omborga tiqmagan. Minglab mustaqil sotuvchilar o‘z tovarini olib keladi, Uzum esa faqat **logistika va saqlash infratuzilmasini (FBS / FBO)** boshqaradi.

Har bir tadbirkor oldida doim ikki savol turadi: **1) Omborda qancha tovar saqlash kerak?** va **2) Hamma ishni o‘zimiz qilaylikmi yoki tashqi hamkorga topshiraylikmi (`Outsourcing`)?**

### 📊 1-Vizual Blok: Ombor Boshqaruvi — `JIC` vs. `JIT`

```text
[ JUST-IN-CASE (JIC - Ehtiyot Zaxira) ]          [ JUST-IN-TIME (JIT - Ayni Vaqtida) ]
 Omborda katta zaxira saqlanadi                  Zaxira deyarli 0 ga teng
 + Talab keskin oshsa ham tovar tayyor           + Ombor ijarasi yo'q, naqd pul muzlamaydi
 - Ombor ijarasi qimmat + Tovar eskiradi         - Yetkazib beruvchi 1 kun kechiksa, ish to'xtaydi!
```

### 1. O‘zimiz Qilaylikmi Yoki Tashqariga Beraylikmi? (`Outsourcing` vs. `Vertical Integration`)

Kompaniya o‘sgan sari ba'zi ishlarni (masalan, kuryerlik, buxgalteriya, SMM yoki qadoqlashni) boshqa ixtisoslashgan kompaniyaga berishi (**`Outsourcing`**) yoki aksincha, o‘sha zanjirni o‘zi sotib olishi (**`Vertical Integration`**) mumkin:

| Strategiya | Qanday Ishlaydi? | Real Misol | Qachon Foydali? |
| :--- | :--- | :--- | :--- |
| **Autsorsing** (*Outsourcing*) | Asosiy bo‘lmagan ishlarni tashqi pudratchiga topshirish. | Kichik kiyim brendi o‘z kuryerini yollash o‘rniga **Yandex Delivery** yoki **Uzum** logistikasidan foydalanadi. | Doimiy oylik va mashina sotib olish xarajatidan qochish uchun. |
| **Orqaga Integratsiya** (*Backward Vertical Integration*) | Xomashyo yetkazib beruvchini o‘zingiz tashkil qilishingiz. | **Oqtepa Lavash** o‘zining non va go‘sht qayta ishlash sexlarini ochishi. | Sifatni $100\%$ nazorat qilish va vositachilarga ketadigan foydani o‘zida qoldirish uchun. |
| **Oldinga Integratsiya** (*Forward Vertical Integration*) | Ishlab chiqaruvchining o‘z chakana do‘konlar tarmog‘ini ochishi. | **Artel** zavodlarining o‘z rasmiy *Artel Brand Shop* do‘konlarini ochishi. | Mijoz bilan to‘g‘ridan-to‘g‘ri aloqa o‘rnatish uchun. |

### 🎛️ 2-Vizual Blok: Interaktiv "Ombor Muzlatilgan Pul" Kalkulyatori (Developer Spec)

* **Vidjet sarlavhasi:** *Ombordagi ortiqcha tovar qancha naqd pulingizni muzlatib qo‘ygan?*
* **2 ta Slayder:**
  1. **O‘rtacha oylik sotuv (tannarx bo‘yicha):** `20 mln` — `500 mln so‘m` (Default: `100 mln so‘m`)
  2. **Omborda necha kunlik zaxira ushlaysiz?** `5 kun` (JIT) — `90 kun` (JIC) (Default: `60 kun`)
* **Jonli Natija:**
  * **Omborda "muzlab" yotgan naqd pul:** **`200 000 000 so‘m`**
  * **Yillik ombor saqlash va eskirish xarajati (~$15\%$):** **`30 000 000 so‘m/yil`**
  * **JIT taqqoslovi:** *"Agar zaxirani 60 kundan 15 kunga tushirsangiz, kassangizda **150 million so‘m erkin naqd pul** bo‘shaydi!"*

### 📌 Xulosa: Esda Qolishi Kerak Bo‘lgan 3 Qoida

1. **Ombordagi tovar — bu muzlatilgan naqd pul:** Sotilmay yotgan har bir quti tovar sizning aylanma mablag‘ingizni yeb qo‘yadi.
2. **JIT uchun ishonchli hamkor shart:** *Just-in-Time* tizimi pulni tejaydi, lekin yetkazib beruvchi 1 kun kechiksa, savdo to‘xtaydi — shuning uchun O‘zbekistonda kamida 2 ta zaxira yetkazib beruvchi ushlab turing.
3. **Asosiy ustunlikni autsorsing qilmang:** Buxgalteriya yoki yetkazib berishni tashqariga berish (*Outsourcing*) mumkin, lekin kompaniyangizning asosiy siri va sifat nazoratini hech qachon birovga topshirmang.

### 🎓 A-Level & IB Pro Box (Ochilib-yopiladigan blok)

**Xalqaro Imtihon Terminologiyasi (Cambridge 9609 Topics 4.2–4.3 & IB 5.3 Lean Production):**
* **Buffer Inventory (Bufer zaxira):** Yetkazib berish kechikishi yoki talab kutilmaganda oshib ketishidan himoyalanish uchun omborda saqlanadigan minimal xavfsizlik zaxirasi.
* **Lead Time:** Buyurtma berilgan paytdan boshlab tovar omborga yetib kelguniga qadar o‘tadigan vaqt.
* **Lean Production (Tejamkor ishlab chiqarish):** Mahsulot sifatini pasaytirmasdan barcha turdagi isrofgarchiliklarni (*Waste* — ortiqcha zaxira, kutish vaqti, nuqsonli mahsulot) yo‘qotishga qaratilgan yapon boshqaruv falsafasi.

---

# 4.3-Dars: 100 ta filialda sifatni qanday bir xil ushlab turish mumkin?

**Bo‘lim:** 4-Bekat: Tizim va Masshtab  
**O‘qish vaqti:** 4 daqiqa | **Daraja:** O‘rta  
**O‘rganiladigan tushunchalar:** `Quality Control (QC)` vs. `Quality Assurance (QA)` • `Total Quality Management (TQM)` • `Kaizen` • `R&D`

### 💡 Bilasizmi? (The Hook)

Toshkentda bitta kichik oshxona yoki tikuv sexi ochsangiz, egasi har kuni o‘zi tepada turib har bir taom yoki ko‘ylakni ko‘zdan kechiradi. Sifat zo‘r bo‘ladi. Lekin filiallar soni **10 ta yoki 100 taga** yetganda egasi hamma joyda bo‘la olmaydi — va birdan bir filialda taom mazali, ikkinchisida sho‘r, uchinchisida esa sovuq chiqa boshlaydi.

**Artel** zavodlari kuniga minglab kir yuvish mashinalari va televizorlar chiqaradi, **Oqtepa Lavash** esa o‘nlab filiallarda bir xil ta'mni ushlab turadi. Buning siri — sifatni oxirida tekshirishda emas (**`Quality Control`**), balki xato umuman sodir bo‘lmaydigan tizim qurishda (**`Quality Assurance`**).

### 📊 1-Vizual Blok: Sifatni Boshqarishning 3 Darajasi

```text
[ 1. Quality Control (QC) ]          [ 2. Quality Assurance (QA) ]        [ 3. TQM & Kaizen ]
 Oxirida tekshirish                   Jarayonning o'zini standartlash      Har bir xodim — sifat nazoratchisi
 Tayyor mahsulotni tekshirib,         Retsept, harorat va chek-listlar     Har kuni 1% mayda yaxshilanish
 brakni ajratib tashlash              orqali brak chiqishining oldini olish (Yaponiya falsafasi)
```

### 1. `QC` va `QA` O‘rtasidagi Farq Nima?

Ko‘pchilik bu ikki atamani bir xil deb o‘ylaydi, lekin biznesda ularning narxi mutlaqo boshqacha:

| Tushuncha | Qanday Ishlaydi? | Kamchiligi / Ustunligi |
| :--- | :--- | :--- |
| **Sifat Nazorati** (`Quality Control — QC`) | Mahsulot tayyor bo‘lgandan keyin maxsus nazoratchi (*OTK*) uni tekshiradi va yaroqsizini tashlab yuboradi. | **Muammo:** Xomashyo va ish vaqti allaqachon sarflanib bo‘lgan! Brak mahsulot — sof zarar. |
| **Sifat Kafolati** (`Quality Assurance — QA`) | Ishlab chiqarishning har bir qadamiga qat'iy standart qo‘yiladi (masalan, **ISO 9001** sertifikati, aniq grammaj va harorat). | **Ustunlik:** Xato jarayonning o‘zidayoq to‘xtatiladi, chiqindi (*Scrap*) keskin kamayadi. |
| **Kaizen** (*Doimiy yaxshilanish*) | Yaponiyaning **Toyota** kompaniyasida tug‘ilgan tamoyil: rahbarlardan katta inqilob kutmasdan, oddiy ishchilarning har kungi mayda takliflari bilan jarayonni yaxshilash. | Xodimlar o‘zini tizim egasidek his qiladi va xarajatlar sekin-asta pasayib boradi. |

### 🎛️ 2-Vizual Blok: Interaktiv "Brak Xarajati" Kalkulyatori (`QC` vs. `QA`)

* **Vidjet sarlavhasi:** *Sifatsiz mahsulot kompaniyaga qanchaga tushadi?*
* **3 ta Slayder:**
  1. **Oylik ishlab chiqarish hajmi:** `500` — `20 000 dona` (Default: `5 000 dona`)
  2. **Bitta mahsulot tannarxi:** `10 000` — `200 000 so‘m` (Default: `40 000 so‘m`)
  3. **Yaroqsiz mahsulot ulushi (`Defect Rate`):** `1%` — `15%` (Default: `8%`)
* **Jonli Natija:**
  * **Oyiga tashlab yuborilayotgan brak soni:** **`400 dona`**
  * **Yillik sof yo‘qotish (`Cost of Poor Quality`):** **`192 000 000 so‘m/yil`**!
  * **QA taqqoslovi:** *"Agar jarayon standartlari (`QA`) orqali brakni $8\%$ dan $1\%$ ga tushirsangiz, yiliga **168 million so‘m sof foyda** saqlab qolasiz!"*

### 📌 Xulosa: Esda Qolishi Kerak Bo‘lgan 3 Qoida

1. **Sifatni oxirida tekshirish kech (`QC` vs. `QA`):** Tayyor bo‘lgan yaroqsiz mahsulotni ajratib olish pulni qutqarmaydi — xato chiqmaydigan standart (*chek-list*) yarating.
2. **Sifat — har bir xodimning ishi (`TQM`):** Agar xodim *"Mening ishim — shunchaki tikish, sifatni tekshiruvchi ko‘radi"* desa, kompaniya yutqazadi.
3. **Mayda qadamlar katta natija beradi (`Kaizen`):** Har hafta jarayonni atigi $1\%$ yaxshilash 1 yilda kompaniyani tanib bo‘lmas darajada kuchaytiradi.

### 🎓 A-Level & IB Pro Box (Ochilib-yopiladigan blok)

**Xalqaro Imtihon Terminologiyasi (Cambridge 9609 Topic 9 & IB 5.3, 5.8 R&D):**
* **Total Quality Management (TQM):** Kompaniyadagi barcha bo‘limlar va xodimlarni (*Internal Customers* zanjiri sifatida) sifatni ta'minlashga jalb qiluvchi boshqaruv madaniyati.
* **Benchmarking:** O‘z kompaniyangiz ko‘rsatkichlarini sohadagi eng kuchli yetakchi kompaniya standartlari bilan solishtirib, kamchiliklarni bartaraf etish usuli.
* **R&D (Research & Development):** Bozor talablaridan oldinda yurish uchun yangi texnologiyalar va mahsulot prototiplarini yaratishga qaratilgan ilmiy-tadqiqot investitsiyalari.

---

# 4.4-Dars: Qachon ko‘proq odam yollash kompaniyani sekinlashtiradi?

**Bo‘lim:** 4-Bekat: Tizim va Masshtab  
**O‘qish vaqti:** 4 daqiqa | **Daraja:** O‘rta  
**O‘rganiladigan tushunchalar:** `Organisational Structure (Tall vs. Flat)` • `Span of Control` • `Chain of Command` • `Delegation` (Vakolat berish)

### 💡 Bilasizmi? (The Hook)

Kompaniya 5 kishidan iborat bo‘lganda hammasi bir xonada o‘tiradi va qarorlar **5 daqiqada** qabul qilinadi. Lekin kompaniya o‘sib, xodimlar soni **500 yoki 5 000 kishiga** yetganda (*masalan, Artel yoki yirik banklar*), bitta oddiy qaror uchun 6 ta bo‘lim boshlig‘ining imzosi kerak bo‘lib qoladi va oddiy ish **3 haftaga** cho‘ziladi!

Amazon asoschisi Jeff Bezos bu muammoni hal qilish uchun mashhur **"Ikki Pitsa Qoidasi" (`Two-Pizza Rule`)** ni joriy qilgan: *"Agar bitta jamoani kechki ovqatda ikkita katta pitsa bilan to‘ydirib bo‘lmasa — demak, u jamoa haddan tashqari kattalashib ketgan!"* Jamoa kattalashgani sari muloqot sekinlashadi va mas'uliyat yo‘qoladi.

### 📊 1-Vizual Blok: Baland (`Tall`) vs. Yassi (`Flat`) Boshqaruv Tuzilmasi

```text
[ BALAND TUZILMA (Tall Structure) ]             [ YASSI TUZILMA (Flat Structure) ]
         [ Bosh Direktor ]                                  [ Bosh Direktor ]
                 |                                      /      |       |      \
         [ Vitse-Prezident ]                        [Menejer] [Menejer] [Menejer] [Menejer]
                 |
         [ Bo'lim Boshlig'i ]                       + Tez qaror va erkinlik (Startaplar / IT)
                 |                                  - Rahbar yuklamasi ko'p (Wide Span of Control)
         [ Guruh Rahbari ]
                 |
         [ Oddiy Xodim ]  (Uzun zanjir = Sekin aloqa)
```

### 1. Tashkiliy Tuzilmaning 4 Ta Asosiy Tushunchasi

| Tushuncha | Oddiy Ma'nosi | Amaliy Ta'siri |
| :--- | :--- | :--- |
| **Buyruq zanjiri** (*Chain of Command*) | Yuqoridan pastga buyruq va hisobot o‘tadigan pog‘onalar soni. | Pog‘onalar qancha ko‘p bo‘lsa, axborot shuncha buzilib (*"buzilgan telefon"*) yetib boradi. |
| **Nazorat doirasi** (*Span of Control*) | Bitta rahbarga to‘g‘ridan-to‘g‘ri bo‘ysunadigan xodimlar soni. | *Tor (Narrow):* 3–5 kishi (qat'iy nazorat). *Keng (Wide):* 10–15 kishi (ko‘proq mustaqillik). |
| **Vakolat berish** (*Delegation*) | Menejerning muayyan vazifa va qaror qabul qilish huquqini xodimga topshirishi. | **Muhim:** Rahbar vazifani topshirishi mumkin, lekin yakuniy javobgarlik (*Accountability*) baribir rahbarda qoladi! |
| **Markazlashgan vs. Markazlashmagan** | Qarorlarni faqat bosh ofis qabul qiladimi (*Centralised*) yoki hududiy filiallar ham mustaqilmi (*Decentralised*)? | Masalan, **Korzinka** filiallarida narxlar markazdan belgilanadi, lekin mahalliy sotuv joylashuvi filial menejeriga berilishi mumkin. |

### 🎛️ 2-Vizual Blok: Interaktiv "Qaror Tezligi va Byurokratiya" Simulyatori (Developer Spec)

* **Vidjet sarlavhasi:** *Boshqaruv pog‘onalari ko‘payganda kompaniya qancha vaqt yo‘qotadi?*
* **Slayder:** **Boshqaruv pog‘onalari soni (`Hierarchy Levels`):** `2 pog‘ona (Flat)` dan `7 pog‘ona (Tall)` gacha (Default: `5 pog‘ona`)
* **Jonli Natija:**
  * **Bitta taklifni tasdiqlash vaqti:** **`12 ish kuni`** (Har bir pog‘onada o‘rtacha 2.4 kun kutish)
  * **Xabarning asl mazmuni saqlanib qolishi:** **`58%`** (Har bir bo‘g‘inda ma'lumotning bir qismi yo‘qoladi)
  * **Tavsiya:** *"Pog‘onalarni 5 tadan 3 taga qisqartiring (`Delayering`) — qaror tezligi 3 barobar oshadi va ortiqcha menejerlar oyligi tejaladi!"*

### 📌 Xulosa: Esda Qolishi Kerak Bo‘lgan 3 Qoida

1. **Ko‘p xodim = ko‘p natija degani emas:** Aniq vazifa va mas'uliyat (*Organisational Chart*) bo‘lmasa, yangi odamlar bir-biriga xalaqit bera boshlaydi.
2. **Hamma ishni o‘zingiz qilmang (`Delegation`):** Asoschi har bir mayda detalni o‘zi hal qilaversa, kompaniya asoschining 24 soatlik vaqtidan kattaroq o‘sa olmaydi.
3. **Zanjirni qisqa tuting:** Mijoz bilan gaplashayotgan xodimdan rahbargacha bo‘lgan masofa qancha qisqa bo‘lsa, kompaniya bozor o‘zgarishlariga shuncha tez moslashadi.

### 🎓 A-Level & IB Pro Box (Ochilib-yopiladigan blok)

**Xalqaro Imtihon Terminologiyasi (Cambridge 9609 Topics 2.2, 7.1 & IB 2.2):**
* **Delayering (Qatlamlarni qisqartirish):** Xarajatlarni kamaytirish va muloqotni tezlashtirish maqsadida o‘rta bo‘g‘in menejerlari qatlamini olib tashlash jarayoni.
* **Matrix Structure (Matritsali tuzilma):** Yirik loyihalarda (masalan, IT yoki muhandislik kompaniyalarida) turli bo‘lim mutaxassislarini (dasturchi, dizayner, marketolog) bitta vaqtinchalik loyiha guruhiga birlashtirish tuzilmasi.

---

# 4.5-Dars: Nega oylik oshishi 60 kundan keyin motivatsiya bermay qo‘yadi?

**Bo‘lim:** 4-Bekat: Tizim va Masshtab  
**O‘qish vaqti:** 4 daqiqa | **Daraja:** O‘rta  
**O‘rganiladigan tushunchalar:** `Maslow's Hierarchy of Needs` • `Herzberg's Two-Factor Theory` • `Financial vs. Non-Financial Incentives` • `Leadership Styles`

### 💡 Bilasizmi? (The Hook)

Tasavvur qiling, bir kompaniya eng yaxshi dasturchisi yoki sotuvchisining oyligini **8 million so‘mdan 11 million so‘mga** oshirdi. Birinchi oyda xodim juda xursand bo‘lib, g‘ayrat bilan ishlaydi. Ikkinchi oyda bu summa uning yangi odatiy xarajatlariga (*kredit, ijara, telefon*) singib ketadi. **60 kundan keyin** esa xodim yana eski kayfiyatiga qaytadi!

Psixolog Frederik Gersberg (**`Herzberg's Two-Factor Theory`**) minglab ishchilarni o‘rganib, kutilmagan xulosaga kelgan: **Yaxshi oylik va toza ofis xodimning noroziligini yo‘qotadi, lekin uzoq muddatli ichki yonish (*Motivation*) bermaydi.** Haqiqiy motivatsiyani **e'tirof, o‘sish imkoniyati va mas'uliyat** beradi.

### 📊 1-Vizual Blok: Gersbergning Ikki Omil Nazariyasi (`Herzberg's Two-Factor Theory`)

```text
[ GIGIYENA OMILLARI (Hygiene Factors) ]          [ MOTIVATORLAR (Motivators) ]
 Yo'q bo'lsa -> Xodim ishdan ketadi!               Bor bo'lsa -> Xodim rekord natija qiladi!
 Bor bo'lsa  -> Shunchaki norozilik yo'qoladi:    • Qilgan mehnati e'tirof etilishi (Recognition)
 • Adolatli oylik maosh                           • Karyera va bilim o'sishi (Growth)
 • Xavfsiz va qulay ish sharoiti                  • Mustaqil qaror qabul qilish (Responsibility)
 • Rahbar bilan normal munosabat                  • Qiziqarli va mazmunli ish
```

### 1. Xodimlarni Ruhlantirishning Moliyaviy va Nomoliyaviy Usullari

Yirik korxonalar (masalan, **Artel** minglab muhandis va ishchilarni boshqarishda yoki IT-kompaniyalar dasturchilarni ushlab qolishda) ikkala usulni birgalikda qo‘llaydi:

| Toifa | Usullar | Qachon Eng Yaxshi Ishlaydi? |
| :--- | :--- | :--- |
| **Moliyaviy rag‘bat** (*Financial Incentives*) | • **KPI / Bonus:** Natijaga bog‘langan mukofot.<br>• **Komissiya:** Har bir sotuvdan foiz.<br>• **Profit Sharing:** Yillik foydadan ulush. | Sotuv bo‘limi va natijani aniq raqamda o‘lchash mumkin bo‘lgan ishlarda. |
| **Nomoliyaviy rag‘bat** (*Non-Financial Incentives*) | • **Job Enrichment:** Murakkabroq va qiziqroq vazifa berish.<br>• **Empowerment:** Xodimga mustaqil qaror huquqini berish.<br>• **Ommaviy e'tirof:** Jamoa oldida minnatdorchilik bildirish. | Ijodiy, IT va boshqaruv lavozimlarida — ayniqsa xodim asosiy moddiy ehtiyojlarini qoplab bo‘lganda (*Maslow piramidasi*). |

### 2. Rahbarlikning 3 Asosiy Uslubi (`Leadership Styles`)

* **Avtokratik (`Autocratic`):** Rahbar hamma qarorni yolg‘iz o‘zi qabul qiladi (*Favqulodda vaziyatlarda yoki yangi, tajribasiz ishchilar bilan foydali*).
* **Demokratik (`Democratic`):** Rahbar qaror qabul qilishdan oldin jamoa fikrini tinglaydi (*IT va ijodiy jamoalarda eng yuqori motivatsiya beradi*).
* **Erkin (`Laissez-Faire`):** Rahbar maqsadni aytadi va jamoaga to‘liq erkinlik beradi (*Faqat o‘ta tajribali va o‘zini-o‘zi boshqara oladigan mutaxassislar bilan ishlaydi*).

### 🎛️ 2-Vizual Blok: Interaktiv "Jamoa Motivatsiyasi Tashxisi" Simulyatori (Developer Spec)

* **Vidjet sarlavhasi:** *Xodimingiz nima uchun sust ishlamoqda? Sababini toping:*
* **3 ta Vaziyat Tanlovi (User selects employee issue):**
  1. **Xodim oyligi bozor narxidan $30\%$ past:** $\rightarrow$ Tashxis: *Gigiyena omili buzilgan!* Avval oylikni bozor darajasiga olib chiqing — maqtov bilan qorin to‘ymaydi.
  2. **Oylik zo‘r, lekin xodim 2 yildan beri bir xil zerikarli ishni qilmoqda:** $\rightarrow$ Tashxis: *Motivator yetishmayapti!* Oylik oshirish 2 oydan keyin ta'sirini yo‘qotadi — unga yangi loyiha (*Job Enrichment*) yoki kichik jamoaga rahbarlik bering.
  3. **Sotuv bo‘limi rejani bajarmayapti:** $\rightarrow$ Tashxis: *Natija va daromad bog‘lanmagan!* Qat'iy oylikning bir qismini sotuvdan tushadigan KPI bonusiga o‘tkazing.

### 📌 Xulosa: Esda Qolishi Kerak Bo‘lgan 3 Qoida

1. **Pul — poydevor, tom emas (`Herzberg`):** Adolatli oylik xodimni ishda ushlab turadi, lekin uni chin dildan yonib ishlashga **e'tirof, hurmat va o‘sish** undaydi.
2. **Shablonli ishdan qoching (`Job Enrichment`):** Xodimga faqat buyruqni bajaruvchi robotdek emas, balki fikri qadrlanadigan hamkor sifatida qarang.
3. **Vaziyatga qarab rahbarlik qiling:** Inqiroz paytida qat'iy (*Autocratic*), yangi mahsulot yaratayotganda esa maslahatlashuvchi (*Democratic*) rahbar bo‘ling.

### 🎓 A-Level & IB Pro Box (Ochilib-yopiladigan blok)

**Xalqaro Imtihon Terminologiyasi (Cambridge 9609 Topics 2.3–2.4 & IB 2.3–2.4):**
* **Maslow's Hierarchy of Needs (Maslou ehtiyojlar piramidasi):** Inson ehtiyojlari 5 pog‘onada rivojlanadi: *1) Fiziologik (oylik) $\rightarrow$ 2) Xavfsizlik (barqaror shartnoma) $\rightarrow$ 3) Ijtimoiy (jamoa) $\rightarrow$ 4) Hurmat va e'tirof (Esteem) $\rightarrow$ 5) O‘z salohiyatini to‘liq ro‘yobga chiqarish (Self-Actualisation)*. Bir pog‘ona qondirilmaguncha keyingi pog‘ona motivatsiya bermaydi.
* **Labour Turnover (Kadrlar qo‘nimsizligi):** Bir yil ichida kompaniyani tark etgan xodimlar ulushi ($\frac{\text{Number of Staff Leaving}}{\text{Total Number of Staff}} \times 100$). Yuqori qo‘nimsizlik yangi xodimlarni o‘qitish xarajatlarini oshiradi.

---

# 5.1-Dars: Nega supermarketlar qiynaladi, tor yo‘nalishlar (`Niche`) esa gullaydi?

**Bo‘lim:** 5-Bekat: Raqobat va Katta Strategiya (*Competition & Big Moves*)  
**O‘qish vaqti:** 4 daqiqa | **Daraja:** Yuqori  
**O‘rganiladigan tushunchalar:** `Porter's Five Forces` (Porterning 5 kuchi) • `Porter's Generic Strategies` • `Cost Leadership` vs. `Differentiation` vs. `Focus (Niche)`

### 💡 Bilasizmi? (The Hook)

Tasavvur qiling, sizda **500 million so‘m** bor va Toshkentda oddiy oziq-ovqat do‘koni ochmoqchisiz. Atrofingizga qarang: bir tomonda **Korzinka** (o‘zining yangi *Korzinka Mahalla* do‘konlari bilan), ikkinchi tomonda **Havas** diskaunterlari, uchinchi tomonda esa **Uzum Tezkor** 25 daqiqada uyingizga olib kelib beryapti.

Bu bozorda oddiy do‘kon ochib, ular bilan narx bo‘yicha urushish — o‘zini jarlikka tashlash bilan barobar. Nega? Garvard biznes maktabi professori Maykl Porter (**`Porter's Five Forces`**) buni 5 ta raqobat kuchi bilan tushuntiradi: bu sohada **raqobat o‘ta shafqatsiz**, yangi o‘yinchi kirishi oson, xaridor esa 100 metr naridagi boshqa do‘konga osongina o‘tib ketadi.

Endi teskarisiga qarang: o‘sha 500 million so‘mga hamma narsa sotadigan supermarket emas, faqat **diabetik va shakar-siz shirinliklar** yoki faqat **professional sportchilar ozuqasi** do‘konini ochsangiz-chi? Birdaniga **Korzinka** ham, **Havas** ham sizga raqobatchi bo‘lmay qoladi — siz o‘zingizning tor, yuqori marjali bozoringizda (**`Niche Focus`**) qirolga aylanasiz!

### 📊 1-Vizual Blok: Porterning 5 Raqobat Kuchi (`Porter's Five Forces`)

```text
                      [ 1. Yangi Raqobatchilar Xavfi ]
                     (Bozorga kirish osonmi yoki qiyin?)
                                      |
                                      v
[ 2. Yetkazib Beruvchilar ] ---> [ 5. SOADAGI ICHKI ] <--- [ 3. Xaridorlar Kuchi ]
 (Narxni oshira oladimi?)        [      RAQOBAT     ]      (Arzon narx talab qiladimi?)
                                      ^
                                      |
                     [ 4. O'rnini Bosuvchi Tovarlar ]
                     (Mijoz boshqa yechimga o'tadimi?)
```

### 1. G‘alaba Qozonishning 3 Ta Asosiy Strategiyasi (`Porter's Generic Strategies`)

Maykl Porter aytadiki, bozorda **"o‘rtada qolib ketgan" (*Stuck in the Middle*)** kompaniyalar eng tez sinadi — na eng arzon, na eng zo‘r, na eng maxsus bo‘la olmaganlar. G‘oliblar esa 3 ta yo‘ldan faqat bittasini tanlaydi:

| Strategiya | Qanday Ishlaydi? | Real Misol | Kimga Mos? |
| :--- | :--- | :--- | :--- |
| **1. Eng past tannarx yetakchiligi** (*Cost Leadership*) | Eng arzon narxni taklif qilish uchun xarajatni minimal darajaga tushirish. | **Havas** (ortiqcha hashamatsiz, qutilarda sotuv), **Artel** (katta hajmli zavod) | Faqat juda katta kapital va ulkan hajmga ega gigantlarga mos. |
| **2. Farqlanish** (*Differentiation*) | Noyob sifat, dizayn, tezlik yoki servis orqali boshqalardan ajralib turish va qimmatroq sotish. | **Apple**, **Korzinka** (yuqori servis va keng assortiment) | Kuchli brend va innovatsiyaga ega kompaniyalarga mos. |
| **3. Tor yo‘nalishga fokus** (*Focus / Niche*) | Butun bozorni emas, kichik, ammo sodiq auditoriyani mukammal qondirish. | **Bolalar uchun allergiyasiz kiyimlar**, **Maxsus IT-akademiya** | **Yangi boshlovchilar va kichik bizneslar uchun eng xavfsiz va eng daromadli yo‘l!** |

### 🎛️ 2-Vizual Blok: Interaktiv "Bozor Jozibadorligi" Tahlilchisi (`Porter's 5 Forces` Scorer)

* **Vidjet sarlavhasi:** *Tanlagan sohangizda foyda qoladimi? (5 ta kuchni baholang)*
* **5 ta Slayder (1 = Juda past bosim, 5 = Juda kuchli bosim):**
  1. **Mavjud raqobatchilar soni:** Default `5`
  2. **Yangi raqobatchi ochish osonligi:** Default `4`
  3. **Xaridorlarning narx tushirish talabi:** Default `4`
  4. **Yetkazib beruvchilar bosimi:** Default `3`
  5. **O‘rnini bosuvchi tovarlar ko‘pligi:** Default `4`
* **Jonli Natija:**
  * **Bozor bosimi indeksi:** **`20 / 25` (Qizil hudud: "Qizil okean")**
  * **Strategik tavsiya:** *"Bu umumiy bozorda narx urushi foydani yeb qo‘yadi. Darhol `Focus (Niche)` strategiyasiga o‘ting — tor va aniq mijoz guruhini tanlang!"*

### 📌 Xulosa: Esda Qolishi Kerak Bo‘lgan 3 Qoida

1. **Gigantlar bilan ularning maydonida urishmang:** Katta tarmoqlar (*Havas*, *Korzinka*) narx bo‘yicha har doim kichik do‘konni yengadi — ular bilan *Cost Leadership* o‘ynamang.
2. **"O‘rtada qolib ketmang" (*Stuck in the Middle*):** Yo eng arzon bo‘ling, yo eng noyob bo‘ling, yoki tor yo‘nalishda (*Niche*) tengsiz bo‘ling.
3. **Kichik hovuzda katta baliq bo‘ling:** Tor bozorda (*Niche*) reklama arzonroq, mijozlar sodiqroq va foyda marjasi 2–3 barobar yuqori bo‘ladi.

### 🎓 A-Level & IB Pro Box (Ochilib-yopiladigan blok)

**Xalqaro Imtihon Terminologiyasi (Cambridge 9609 Topics 6.1–6.2 & IB Business Management Toolkit):**
* **Barriers to Entry (Bozorga kirish to‘siqlari):** Yangi raqobatchilarning sohaga kirishini qiyinlashtiruvchi omillar — katta boshlang‘ich kapital, patentlar, davlat litsenziyalari, kuchli brend sodiqligi va *Economies of Scale*.
* **SWOT Analysis:** Kompaniya strategiyasini baholashda ichki omillar (**Strengths** — kuchli tomonlar, **Weaknesses** — zaif tomonlar) va tashqi muhit omillari (**Opportunities** — imkoniyatlar, **Threats** — tahdidlar) ni birlashtiruvchi asosiy vosita.

---

# 5.2-Dars: Raqobatchilar sizdan nusxa ko‘chirishini to‘xtatadigan 7 ta ustunlik

**Bo‘lim:** 5-Bekat: Raqobat va Katta Strategiya  
**O‘qish vaqti:** 5 daqiqa | **Daraja:** Yuqori  
**O‘rganiladigan tushunchalar:** `Competitive Moat` (Himoya xandagi) • `7 Powers` (Hamilton Helmer) • `Switching Costs` • `Economies of Scale`

### 💡 Bilasizmi? (The Hook)

O‘zbekistonda bitta kafe zo‘r ishlab ketsa, 3 oydan keyin o‘sha ko‘chada xuddi shunaqa 5 ta kafe ochiladi. Yangi o‘quv markazi ochilsa, ertasi kuni yonida nusxasi paydo bo‘ladi. Nega? Chunki bu bizneslarda **himoya devori (`Competitive Moat`)** yo‘q!

Uorren Baffet biznesni o‘rta asr qal'asiga o‘xshatadi: **qal'a qanchalik boy bo‘lsa, unga hujum qiluvchilar shunchalik ko‘p bo‘ladi**. Qal'ani saqlab qolish uchun uning atrofida timsohlar suzib yuradigan chuqur suvli xandaq (**`Moat`**) bo‘lishi kerak.

Strategiya mutaxassisi Hamilton Helmer (*7 Powers* kitobi muallifi) va *Acquired* podkasti dunyodagi eng kuchli kompaniyalar (**Apple**, **Netflix**, **Uzum**) raqobatchilardan o‘zini qanday himoya qilishini **7 ta qudratli ustunlik** orqali isbotlab bergan.

### 📊 1-Vizual Blok: Kompaniyani Himoyalovchi 7 Ta Qudrat (`7 Powers`)

```text
1. Scale Economies (Hajm ustunligi)      ---> Artel / Korzinka (Ko'p ishlab chiqarib, tannarxni tushirish)
2. Network Economies (Tarmoq effekti)    ---> Uzum / Yandex Go (Foydalanuvchi ko'paygani sari qiymat oshadi)
3. Counter-Positioning (Qarshi pozitsiya)---> Netflix vs. Blockbuster (Eski gigant nusxa ko'chira olmaydi)
4. Switching Costs (O'tish xarajati)     ---> Apple iOS / Telegram (Boshqasiga o'tish noqulay va qimmat)
5. Branding (Kuchli brend)               ---> Apple / Coca-Cola (Bir xil tovarga ko'proq pul to'lash)
6. Cornered Resource (Noyob resurs)      ---> Patentlar / Eng zo'r mutaxassislar jamoasi
7. Process Power (Mukammal jarayon)      ---> Toyota (Yillar davomida shakllangan ichki tizim)
```

### 1. Eng Kuchli 4 Ta "Himoya Xandagi" Qanday Ishlaydi?

| Ustunlik (`Power`) | Real Hayotdagi Mexanizmi | O‘zbekiston va Jahon Misoli |
| :--- | :--- | :--- |
| **1. O‘tish xarajati** (*Switching Costs*) | Mijoz boshqa kompaniyaga o‘tishi uchun vaqt, ma'lumot yoki pul yo‘qotadi. | **Apple ekotizimi** (iPhone + AirPods + MacBook — Androidga o‘tish noqulay) yoki **1C buxgalteriya dasturi**. |
| **2. Qarshi pozitsiya** (*Counter-Positioning*) | Yangi kompaniya shunday model tanlaydiki, eski gigant undan nusxa ko‘chirsa o‘z foydasini o‘ldiradi. | **Netflix** (obuna) vs. **Blockbuster** (kechikkan kassetalar jarimasidan milliardlab pul topardi — jarimani bekor qila olmadi). |
| **3. Miqyos tejamkorligi** (*Economies of Scale*) | Ishlab chiqarish hajmi oshgani sari bitta mahsulotning tannarxi pasayadi. | **Artel** yiliga millionlab texnika chiqargani uchun butlovchi qismlarni kichik sexlardan $30\%$ arzon sotib oladi. |
| **4. Tarmoq effekti** (*Network Effects*) | Har bir yangi sotuvchi va xaridor platformani barcha uchun foydaliroq qiladi. | **Uzum Market** — eng ko‘p xaridor shu yerda bo‘lgani uchun barcha sotuvchilar shu yerga keladi. |

### 🎛️ 2-Vizual Blok: Interaktiv "Biznesingiz Himoya Xandagi (`Moat`)" Tekshiruvi

* **Vidjet sarlavhasi:** *Raqobatchi ertaga narxni $20\%$ tushirsa, mijozlaringiz ketib qoladimi?*
* **4 ta Savol (Checkboxes):**
  * `[ ]` Mijozlar boshqa kompaniyaga o‘tsa, ma'lumotlari yoki qulayligini yo‘qotadimi? (*Switching Costs*)
  * `[ ]` Foydalanuvchilar ko‘paygani sari mahsulotingiz avtomatik yaxshilanadimi? (*Network Effects*)
  * `[ ]` Hajmingiz kattaligi sababli xomashyoni raqobatchilardan arzonroq olasizmi? (*Scale Economies*)
  * `[ ]` Mijozlar sizning brendingiz uchun xuddi shunday tovarga $20\%$ qimmatroq to‘lashga tayyormi? (*Branding*)
* **Jonli Natija:**
  * `0 ta belgi`: **Himoyasiz biznes** — darhol *Switching Costs* (masalan, sodiqlik tizimi, obuna yoki ma'lumotlar bazasi) qurishni boshlang!
  * `2+ ta belgi`: **Kuchli Moat** — kompaniyangiz uzoq muddatli raqobatga tayyor.

### 📌 Xulosa: Esda Qolishi Kerak Bo‘lgan 3 Qoida

1. **Innovatsiya yetarli emas — himoya (`Moat`) kerak:** Yaxshi g‘oyani hamma ko‘chirib oladi; g‘olib — ko‘chirib bo‘lmaydigan tizim qurgan kompaniya.
2. **Mijozni qulaylik bilan bog‘lang (`Switching Costs`):** Mijozga shunchalik qulay xizmat va tarix yaratingki, boshqa joyga o‘tish unga og‘irlik qilsin.
3. **Miqyos — kuch (`Economies of Scale`):** Katta hajmda xarid qilish va ishlab chiqarish tannarxni tushirib, kichik raqobatchilar uchun yopiq devor yaratadi.

### 🎓 A-Level & IB Pro Box (Ochilib-yopiladigan blok)

**Xalqaro Imtihon Terminologiyasi (Cambridge 9609 Topic 4.1, 6.2 & IB 1.5 Economies of Scale):**
* **Internal Economies of Scale (Ichki miqyos tejamkorligi):** Kompaniya kattalashgani sari o‘rtacha birlik xarajatining (*Average Cost*) pasayishi turlari: *Purchasing Economies* (ulgurji chegirmalar), *Technical Economies* (zamonaviy qimmat stanoklardan to‘liq foydalanish) va *Marketing Economies*.
* **Diseconomies of Scale:** Kompaniya haddan tashqari kattalashib ketganda byurokratiya va nazorat sustlashuvi tufayli birlik xarajatining aksincha oshib ketishi.

---

# 5.3-Dars: Qoidalar bir kechada o‘zgarganda qurish, sotib olish yoki yo‘nalishni o‘zgartirish

**Bo‘lim:** 5-Bekat: Raqobat va Katta Strategiya  
**O‘qish vaqti:** 4 daqiqa | **Daraja:** Yuqori  
**O‘rganiladigan tushunchalar:** `Ansoff Matrix` • `Organic vs. Inorganic Growth` • `Mergers & Acquisitions (M&A)` • `Decision Trees` (Qaror daraxti)

### 💡 Bilasizmi? (The Hook)

O‘zbekiston fintex bozoriga qarang: bir paytlar **Click** va **Payme** faqat kommunal to‘lovlar va kartadan kartaga pul o‘tkazish bilan shug‘ullanardi. Lekin bozorga **Uzum** ekotizimi kirib kelib, bir ilova ichida ham marketpleys, ham bank, ham nasiya xizmatini birlashtirgach, o‘yin qoidalari bir kechada o‘zgardi!

Endi bitta xizmatning o‘zi yetarli emas edi. Kompaniya o‘sishi uchun 4 ta yo‘ldan birini tanlashi kerak bo‘ldi (strategiya professori Igor Ansoffning mashhur **`Ansoff Matrix`** jadvali):
1. Eski mijozlarga ko‘proq sotish (**`Market Penetration`**)
2. Yangi hudud yoki davlatga chiqish (**`Market Development`**)
3. Yangi mahsulot yaratish (**`Product Development`**)
4. Butunlay yangi sohaga kirish (**`Diversification`**)

Va eng muhim savol: buni **o‘zimiz noldan quramizmi (`Organic Growth`)** yoki **tayyor kompaniyani sotib olamizmi (`Acquisition / Joint Venture`)**?

### 📊 1-Vizual Blok: Ansoff Matritsasi (`Ansoff Matrix` — O‘sish va Xavf Xaritasi)

```text
                     ESKI MAHSULOT                        YANGI MAHSULOT
               +-------------------------------+-------------------------------+
  ESKI         | 1. MARKET PENETRATION         | 3. PRODUCT DEVELOPMENT        |
  BOZOR        | (Eng kam xavf)                | (O'rtacha xavf)               |
               | Misol: Payme Plus obunasi     | Misol: Click SuperApp         |
               +-------------------------------+-------------------------------+
  YANGI        | 2. MARKET DEVELOPMENT         | 4. DIVERSIFICATION            |
  BOZOR        | (O'rtacha xavf)               | (Eng yuqori xavf!)            |
               | Misol: Artel eksporti         | Misol: Uzum (E-com + Bank)    |
               +-------------------------------+-------------------------------+
```

### 1. O‘zimiz Quraylikmi (`Organic`) Yoki Sotib Olaylikmi (`Inorganic`)?

| O‘sish Usuli | Qanday Ishlaydi? | Ustunligi va Xavfi |
| :--- | :--- | :--- |
| **Ichki / Organik o‘sish** (*Organic Growth*) | Kompaniya o‘z foydasi hisobidan yangi filial ochadi yoki noldan yangi dastur yozadi. | **+ Xavfsiz va to‘liq nazorat.**<br>**- Sekin:** Bozor tez o‘zgarayotganda ulgurmay qolish mumkin. |
| **Sotib olish / Qo‘shilish** (*Mergers & Acquisitions — M&A*) | Raqobatchini yoki tayyor texnologiyaga ega startapni sotib olish (masalan, **Uzum** va **Apelsin** bankining birlashuvi). | **+ Juda tez:** Tayyor mijozlar bazasi va litsenziyani 1 kunda olasiz.<br>**- Qimmat** va ikki jamoa madaniyati chiqishmay qolishi mumkin. |
| **Qo‘shma korxona** (*Joint Venture*) | Ikkita kompaniya yangi loyiha uchun kuch va pulni birlashtiradi, lekin har biri mustaqil qoladi. | Katta va xavfli loyihalarda xarajat va xavfni 50/50 bo‘lishish imkonini beradi. |

### 🎛️ 2-Vizual Blok: Interaktiv "Qaror Daraxti (`Decision Tree`)" Kalkulyatori (Developer Spec)

* **Vidjet sarlavhasi:** *Qaysi loyiha matematik jihatdan foydaliroq? (`Expected Monetary Value — EMV`)*
* **2 ta Variantni Taqqoslash (User adjusts probability slider):**
  * **A-Variant: Yangi mahsulot yaratish (`Product Development`):**
    * Xarajat: `100 mln so‘m` | Muvaffaqiyat ehtimoli: **`70%`** (Foyda: `+300 mln`) | Muvaffaqiyatsizlik: `$30\%$` (`0 so‘m`)
    * **Kutilayotgan sof qiymat (`EMV`):** $(0.7 \times 300) - 100 =$ **`+110 mln so‘m`**
  * **B-Variant: Butunlay yangi sohaga kirish (`Diversification`):**
    * Xarajat: `100 mln so‘m` | Muvaffaqiyat ehtimoli: **`30%`** (Foyda: `+500 mln`) | Muvaffaqiyatsizlik: `$70\%$` (`0 so‘m`)
    * **Kutilayotgan sof qiymat (`EMV`):** $(0.3 \times 500) - 100 =$ **`+50 mln so‘m`**
  * **Xulosa:** *"B-variantning mukofoti katta ko‘rinsa ham, ehtimollik hisobga olinganda A-variant 2 barobar foydaliroq!"*

### 📌 Xulosa: Esda Qolishi Kerak Bo‘lgan 3 Qoida

1. **Avval bor bozoringizni siqib oling (`Market Penetration`):** Yangi sohaga sakrashdan oldin hozirgi mijozlaringizga ko‘proq xizmat soting — bu eng kam xavfli o‘sishdir.
2. **Vaqt puldan qimmat bo‘lganda sotib oling (`M&A`):** Noldan litsenziya olish va jamoa yig‘ish 2 yil vaqt olsa, tayyor kichik kompaniyani sotib olish bozorni yutib olishning eng tez yo‘li.
3. **Katta qarorlarni hissiyot bilan emas, ehtimollik bilan qabul qiling (`Decision Trees`):** Har bir variantning muvaffaqiyat foizi va xarajatini oldindan hisoblang.

### 🎓 A-Level & IB Pro Box (Ochilib-yopiladigan blok)

**Xalqaro Imtihon Terminologiyasi (Cambridge 9609 Topics 1.3.3, 6.2 & IB 1.5, Toolkit):**
* **Integration Types (M&A):**
  * *Horizontal Integration:* Bir xil soha va bosqichdagi raqobatchini sotib olish (masalan, ikkita supermarket tarmog‘ining birlashuvi).
  * *Conglomerate Integration:* Bir-biriga umuman aloqasi bo‘lmagan sohadagi kompaniyani sotib olish (*Diversification*).
* **Force Field Analysis (Kurt Lewin):** Kompaniyadagi o‘zgarishlarni qo‘llab-quvvatlovchi kuchlar (*Driving Forces*) va unga qarshilik qiluvchi kuchlar (*Restraining Forces*) ni 1 dan 5 gacha ball bilan baholash vositasi.

---

# 5.4-Dars: Dollar kursi va inflyatsiya kompaniya foydasini qanday qayta yozadi?

**Bo‘lim:** 5-Bekat: Raqobat va Katta Strategiya  
**O‘qish vaqti:** 4 daqiqa | **Daraja:** Yuqori  
**O‘rganiladigan tushunchalar:** `PESTLE Analysis` • `Exchange Rate Depreciation/Appreciation` • `Inflation` (Inflyatsiya) • `Crisis Management`

### 💡 Bilasizmi? (The Hook)

Tasavvur qiling, Toshkentdagi bir kompaniya chet eldan (Xitoy yoki Yevropadan) xomashyo olib keladi, uni O‘zbekistonda qayta ishlab, mahalliy bozorda **so‘mda** sotadi. Hamma narsa zo‘r ketayotgan edi — lekin yil davomida dollar kursi o‘sdi va inflyatsiya tezlashdi.

Kompaniya birorta ham xato qilmadi, mijozlari kamaymadi, lekin import xomashyo narxi so‘mda qimmatlashgani sababli uning sof foydasi **2 barobar qisqarib ketdi**!

Endi teskarisini ko‘ring: **Artel** yoki mahalliy tekstil fabrikasi mahsulotining katta qismini **eksportga (dollarda)** sotadi. So‘m qadrsizlanganda (*Depreciation*), uning eksportdan keladigan dollar tushumi so‘mga aylantirilganda **yanada ko‘payadi** va chet el xaridorlari uchun o‘zbek tovari arzonroq ko‘rinadi!

Tashqi dunyo omillarini boshqara olmaysiz, lekin ularni oldindan ko‘ra bilishingiz mumkin — buning uchun **`PESTLE Analysis`** ishlatiladi.

### 📊 1-Vizual Blok: Tashqi Muhitni Skanerlash (`PESTLE Analysis`)

```text
[ P - Political (Siyosiy) ]      ---> Soliq imtiyozlari, bojxona bojlari, davlat subsidiyalari
[ E - Economic (Iqtisodiy) ]     ---> Inflyatsiya, dollar kursi, aholi daromadi
[ S - Social (Ijtimoiy) ]        ---> Yoshlar ulushi (O'zbekistonda aholi yosh!), iste'mol odatlari
[ T - Technological (Texnologik) ]--> Sun'iy intellekt (AI), Uzum / Payme raqamli to'lovlar o'sishi
[ L - Legal (Huquqiy) ]          ---> Mehnat kodeksi, iste'molchilar huquqi, sertifikatlash
[ E - Environmental (Ekologik) ] ---> Yashil energiya, chiqindisiz qadoqlash talablari
```

### 1. Valyuta Kursi O‘zgarishi Kimga Foyda va Kimga Zarar? (`SPICED` Qoidasi)

Xalqaro biznes imtihonlarida valyuta kursi ta'sirini eslab qolish uchun mashhur **`SPICED`** qoidasi qo‘llanadi:
* **S**trong currency (**Milliy valyuta kuchaysa**): **I**mports **C**heaper (Import arzonlashadi — importyorlar yutadi), **E**xports **D**earer (Eksport qimmatlashadi — eksportyorlar qiynaladi).
* **Milliy valyuta qadrsizlansa (`Depreciation`):** Chet eldan tovar olib keluvchilar (*Importyorlar*) uchun xarajat oshadi; chet elga tovar sotuvchilar (*Eksportyorlar* va IT-autsorsing kompaniyalari) uchun esa daromad oshadi!

### 🎛️ 2-Vizual Blok: Interaktiv "Valyuta Kursi va Inflyatsiya" Stress-Testi (Developer Spec)

* **Vidjet sarlavhasi:** *Dollar kursi $10\%$ oshsa, kompaniyangiz foydasi nima bo‘ladi?*
* **Kompaniya Turini Tanlang:** `[ Importyor (Tovar chetdan keladi, sotuv so'mda) ]` • `[ Eksportyor / IT (Xarajat so'mda, tushum dollarda) ]`
* **Slayder:** **Valyuta kursi o‘zgarishi:** `-10%` dan `+25%` gacha (Default: `+10%`)
* **Jonli Natija (Boshlang‘ich oylik sof foyda: `50 000 000 so‘m`):**
  * *Importyor tanlansa:* Xomashyo narxi `+10%` oshadi $\rightarrow$ Sof foyda **`22 000 000 so‘m`** ga tushadi (**$-56\%$ pasayish!**). *Yechim: Mahalliy xomashyo ulushini oshirish (`Localization`).*
  * *Eksportyor tanlansa:* Tushum so‘mda `+10%` oshadi $\rightarrow$ Sof foyda **`78 000 000 so‘m`** ga ko‘tariladi (**$+56\%$ o‘sish!**).

### 📌 Xulosa: Esda Qolishi Kerak Bo‘lgan 3 Qoida

1. **Tashqi bo‘ronlarni oldindan kuting (`PESTLE`):** Soliq, bojxona yoki valyuta qonunlaridagi o‘zgarishlarni 6 oy oldin kuzatgan kompaniya inqirozga tayyor turadi.
2. **Xarajat va daromad valyutasini moslang:** Agar daromadingiz so‘mda bo‘lsa, xomashyoni iloji boricha mahalliy bozordan (*so‘mda*) topishga harakat qiling — shunda valyuta tebranishi sizni yiqita olmaydi.
3. **Inqiroz rejasi (`Contingency Plan`) tuzing:** Eng yaxshi rahbarlar *"Eng yomon ssenariy yuz bersa, ertaga qaysi 3 ta qadamni tashlaymiz?"* degan rejani oldindan yozib qo‘yadi.

### 🎓 A-Level & IB Pro Box (Ochilib-yopiladigan blok)

**Xalqaro Imtihon Terminologiyasi (Cambridge 9609 Topics 6.1–6.2 & IB 1.6, 5.7 Crisis Management):**
* **Inflation (Inflyatsiya):** Iqtisodiyotda narxlar umumiy darajasining barqaror o‘sishi va pul xarid qobiliyatining pasayishi. Inflyatsiya davrida kompaniyalar xomashyo narxi oshishini (*Cost-Push Inflation*) narxni ko‘tarish yoki samaradorlikni oshirish orqali qoplashi kerak.
* **Contingency Planning vs. Crisis Management:**
  * *Contingency Planning:* Favqulodda vaziyat yuz berishidan **oldin** tayyorlab qo‘yiladigan zaxira harakatlar rejasi.
  * *Crisis Management:* Kutilmagan inqiroz sodir bo‘lgan **paytda** zararni kamaytirish va obro‘ni saqlab qolish uchun ko‘riladigan tezkor choralar.

---

# 5.5-Dars: Yakuniy CEO Sinovi: Muammoli biznesni qutqaring (`Capstone Case`)

**Bo‘lim:** 5-Bekat: Raqobat va Katta Strategiya  
**O‘qish vaqti:** 5 daqiqa | **Daraja:** Yakuniy Sinov (*Capstone*)  
**O‘rganiladigan tushunchalar:** `Full Synthesis` (Moliya + Marketing + Operatsiyalar + Strategiya) • `Cambridge AO1–AO4 Evaluation` • `IB Paper 3 Action Plan`

### 💡 Bilasizmi? (The Hook)

Tabriklaymiz — siz **Karvon**ning barcha 5 ta bekatidan o‘tdingiz! Endi nazariyani bir chetga surib, haqiqiy **Bosh Direktor (`CEO`)** kreslosiga o‘tiring.

Sizga Toshkentdagi o‘rtacha kattalikdagi kiyim-kechak ishlab chiqaruvchi va sotuvchi **"SilkRoad Wear" MChJ** kompaniyasini qutqarish vazifasi topshirildi. Oxirgi 6 oyda kompaniyada **4 ta jiddiy muammo** bir vaqtning o‘zida portladi:
1. **Moliya (`2-Bekat`):** Qog‘ozda yillik foyda bor, lekin omborda 350 million so‘mlik sotilmagan qishki kiyim yotibdi, kassada esa xodimlarga oylik to‘lashga pul yetishmayapti.
2. **Marketing (`3-Bekat`):** Instagram reklamasiga oyiga 20 mln so‘m sarflanmoqda, lekin xaridorlarning $90\%$ i faqat bir marta xarid qilib, qaytib kelmayapti ($\text{LTV} < \text{CAC}$).
3. **Operatsiyalar (`4-Bekat`):** Tikuv sexida 30 ta tikuvchi tez ishlayapti, lekin mahsulotni qadoqlash va tekshirish bo‘limida atigi 2 kishi o‘tirgani uchun buyurtmalar 5 kunga kechikyapti (`Bottleneck`).
4. **Strategiya (`5-Bekat`):** *Uzum Market* va xorijiy arzon brendlar bozorga kirib, oddiy futbolkalar narxini tushirib yubordi.

### 📊 1-Vizual Blok: Butun 25-Darslik Xaritangiz (5 Bekatning Yagona Tizimi)

```text
[ 1-BEKAT: Qiymat ] ---> [ 2-BEKAT: Kassa ] ---> [ 3-BEKAT: Mijoz ] ---> [ 4-BEKAT: Tizim ] ---> [ 5-BEKAT: Himoya ]
  Added Value & MVP      Cash Flow & Break-Even    PMF & LTV > 3×CAC       Bottleneck & QA         Niche & 7 Powers
```

### 1. CEO Sifatida 90 Kunlik Qutqaruv Rejasi (`4-Step Turnaround`)

Agar siz *Cambridge A-Level (AO4 Evaluation)* yoki *IB Business Management* imtihonida mana shunday murakkab keysga duch kelsangiz, eng yuqori ball oladigan javob **tartib va ustuvorlik**ka asoslanadi:

| Bosqich | Qaysi Muammo Hal Qilinadi? | Aniq Harakat (Biznes Qoidasi) |
| :--- | :--- | :--- |
| **1–15-kunlar: Kassa va Omon Qolish** | **Pul oqimi (`Cash Flow`)** | Ombordagi 350 mln so‘mlik eski tovarni $30\%$ chegirma bilan (*Cash-in*) zudlik bilan naqd pulga aylantirish + samarasiz Instagram reklamasini vaqtincha to‘xtatish. |
| **16–30-kunlar: Tiqinni Ochish** | **Operatsion (`Bottleneck`)** | Tikuv sexidagi 3 nafar xodimni qadoqlash va sifat nazoratiga (*QA*) o‘tkazib, buyurtma yetkazib berish vaqtini 5 kundan 1 kunga tushirish. |
| **31–60-kunlar: Bozorni Qayta Tanlash** | **Strategiya (`Porter Focus`)** | Arzon futbolkalar bozoridagi narx urushidan chiqib, tor va yuqori marjali yo‘nalishga (**`Niche`** — masalan, maktab va korporativ sport formalari) o‘tish. |
| **61–90-kunlar: Barqaror O‘sish** | **Mijoz Sodiqligi (`LTV`)** | Korporativ mijozlar bilan yillik shartnomalar (*Switching Costs*) tuzib, takroriy buyurtmalar dvigatelini yoqish. |

### 🎛️ 2-Vizual Blok: Interaktiv "CEO Qutqaruv Simulyatori" (Final Capstone Widget)

* **Vidjet sarlavhasi:** *3 ta qarorni tanlang va "SilkRoad Wear" kompaniyasini bankrotlikdan qutqaring!*
* **3 ta Strategik Tanlov (User toggles 3 switches):**
  1. **Ombordagi 350 mln so‘mlik tovar:** `[ Chegirma bilan naqd pulga sotish ]` vs. `[ Kelasi qishgacha kutish ]`
  2. **Reklama byudjeti (20 mln/oy):** `[ To‘xtatib, avval mahsulot sifatini tuzatish ]` vs. `[ Reklamani 2 barobar oshirish ]`
  3. **Bozor yo‘nalishi:** `[ Korporativ/Niche buyurtmalarga o‘tish ]` vs. `[ Arzon futbolka narxini yanada tushirish ]`
* **Jonli Yakuniy Natija:**
  * Agar 3 ta to‘g‘ri qaror tanlansa $\rightarrow$ **Kassa qoldig‘i: `+240 mln so‘m` | Sof marja: `22%` | Tabriklaymiz, kompaniya qutqarildi!**
  * Agar noto‘g‘ri qarorlar tanlansa $\rightarrow$ **Kassa qoldig‘i: `-45 mln so‘m` (Naqd pul tugadi — qaysi bekat qoidasi buzilgani ko‘rsatiladi).**

### 📌 Xulosa: Esda Qolishi Kerak Bo‘lgan 3 Oltin Qoida

1. **Avval naqd pulni qutqaring, keyin kengaying:** Kassasi bo‘sh kompaniya uchun uzoq muddatli strategiya ishlamaydi — birinchi navbatda *Cash Flow* va *Break-Even* ni tiklang.
2. **Muammolarni ketma-ket yeching:** Tizimda *Bottleneck* va past *Retention* turganda reklamaga pul tikish zararni tezlashtiradi.
3. **Biznes — yaxlit tizim:** Moliya, marketing, operatsiyalar va strategiya bir-biriga zanjirdek bog‘langan — bitta bo‘g‘inni o‘zgartirsangiz, qolgan uchtasiga ham ta'sir qiladi.

### 🎓 A-Level & IB Pro Box (Ochilib-yopiladigan blok)

**Xalqaro Imtihon Baholash Standarti (Cambridge 9609 AO1–AO4 & IB Paper 3):**
* **AO1 (Knowledge):** Asosiy biznes atamalari va formulalarini aniq bilish.
* **AO2 (Application):** Nazariyani aynan berilgan kompaniya (masalan, *Korzinka*, *Uzum*, *Artel*) kontekstiga bog‘lash.
* **AO3 (Analysis):** Sabab-oqibat zanjirini (*"Agar X qilinsa $\rightarrow$ Y o‘zgaradi $\rightarrow$ natijada Z sodir bo‘ladi"*) mantiqiy ko‘rsatish.
* **AO4 (Evaluation):** Qarorning ijobiy va salbiy tomonlarini taroziga solib, **"Qaysi sharoitda bu qaror ishlaydi va eng katta xavf nimada?"** degan yakuniy hukm chiqarish.