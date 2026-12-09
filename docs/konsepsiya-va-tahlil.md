# "Hudhud" — bolalar uchun ensiklopedik rivojlantiruvchi o'yinlar
### Telegram Mini App · Tahlil va mahsulot konsepsiyasi

> Ishchi nom: **Hudhud** (yoki "Bilim orollari"). Brend va savdo belgisini alohida tekshirish kerak.
> Hujjat sanasi: 2026-yil dekabr.

---

## 0. Qisqa xulosa

1. **Bolalar telefonni ikki bosqichda ishlata boshlaydi.** Ota-onaning telefonidan 2–3 yoshda foydalana boshlaydi. O'z telefoni esa 8–11 yoshda paydo bo'ladi. AQShda 2 yoshli bolalarning 40 foizida o'z plansheti bor, 8 yoshda har to'rtinchi bolaning o'z telefoni bor.
2. **Asosiy auditoriya 4–8 yosh.** 2–3 yoshlilar uchun "ota-ona bilan birga" rejimi bo'ladi. 9–11 yoshlilar uchun keyinroq chuqurroq daraja qo'shiladi.
3. **Telegram akkaunti ota-onaniki.** Kichik bolaning o'z Telegrami bo'lmaydi, shuning uchun ilova ota-ona telefonida ishlaydi. Pul to'laydigan va qaror qiladigan odam ham ota-ona. Mahsulot ikki qismdan iborat: **bola uchun o'yin olami** va **ota-ona uchun bot**.
4. **Ovoz hamma narsadan oldin keladi.** 6–7 yoshgacha bola o'qiy olmaydi. Har bir ekran va har bir tugma o'zbek tilida gapiradi.
5. **Konsepsiya: "Bilim orollari".** Xaritada 18 ta mavzu oroli bor: Koinot, Dinozavrlar, Bayroqlar, Tana, Mashinalar, Tarix va boshqalar. Bolaga yo'lboshchi **Hudhud** qushi. Navoiyning "Lison ut-tayr" asarida qushlarni uzoq safarga Hudhud boshlab borgan. O'rganilgan narsa bolaning shaxsiy **"Mening ensiklopediyam"** albomiga va **muzeyiga** yig'iladi.
6. **Qiziqish dvigateli.** Ilova bola nimani tanlayotganini kuzatadi. Mashg'ulotlarning 60 foizi sevimli mavzulardan, 25 foizi ularga yaqin mavzulardan, 15 foizi yangi mavzulardan beriladi. Ota-ona har hafta **"qiziqish xaritasi"**ni oladi: "Farzandingiz koinot va texnikaga qiziqyapti".
7. **Mavzular orasida ko'priklar bor.** Ulug'bek orqali Koinot va Tarix bog'lanadi, Ibn Sino orqali Tana va Tarix, Al-Xorazmiy orqali Kodlash va Tarix, Qizilqumdagi Timurlengia dinozavri orqali Dinozavrlar va Tarix. Bola bitta qiziqishidan boshqasiga o'tadi.
8. **Dvigatel bir marta yoziladi, kontent ko'payaveradi.** 15 ta takrorlanuvchi o'yin shabloni va JSON kontent bor. Ulardan yuzlab mashg'ulot yig'iladi va har birini alohida dasturlash shart emas.
9. **Xavfsizlik qoidalari.** Reklama yo'q. Chat yo'q. Begonalar bilan reyting yo'q. Kerakli ma'lumotdan ortig'i yig'ilmaydi. Telegram'ning to'liq ekran rejimi va pastga surib yopishni o'chirish imkoniyatlari ishlatiladi.
10. **MVP 8–10 haftada qilinadi.** 5 orol, 30 karta, 6 shablon, o'zbek tilidagi ovoz va ota-ona boti.

---

## 1. Bolalar qaysi yoshdan telefondan foydalana boshlaydi?

### 1.1. Dunyo ma'lumotlari

| Ko'rsatkich | Qiymat | Manba |
|---|---|---|
| 2 yoshida o'z plansheti bor bolalar | **40%** | Common Sense Census 2025 (AQSh, 0–8 yosh) |
| 4 yoshida o'z plansheti bor bolalar | **58%** | Common Sense 2025 |
| 8 yoshida o'z telefoni bor bolalar | **~25%** (ularning ~80% smartfon) | Common Sense 2025 |
| 0–8 yoshli bolalarning o'z mobil qurilmasi bor | **51%** | Common Sense 2025 |
| 0–8 yoshlilarning kunlik ekran vaqti | **~2,5 soat** | Common Sense 2025 |
| Telefon bolani tinchlantirish, ovqatlantirish yoki uxlatish uchun ishlatiladi | **~20%** oilalarda | Common Sense 2025 |
| O'z smartfoni bor bolalar: 5 yoshgacha / 5–7 / 8–10 / 11–12 | **8% / 12% / 29% / 57%** | Pew 2025 (ikkilamchi manba orqali) |
| Birinchi smartfon olingan o'rtacha yosh | **~9–10 yosh**. Ota-onalar to'g'ri yosh deb ~12 yoshni aytadi | AQSh so'rovlari, 2025–2026 |
| 12 yoshgacha smartfoni bor bolalar | depressiya, semizlik va uyqu yetishmasligi xavfi yuqoriroq | *Pediatrics*, 2025 |

**Xulosa.** "Telefondan foydalanishni boshlash" amalda **1,5–3 yoshda** ota-ona telefonida boshlanadi. "O'z telefoni" esa **8–11 yoshda** paydo bo'ladi. Bizning mahsulot birinchi bosqichga mo'ljallangan: bola ota-onaning telefonidan foydalanadi.

### 1.2. O'zbekiston sharoiti

- 10 yoshdan katta aholining **99,3 foizi** mobil telefon ishlatadi (Statistika agentligi, 2025). 2025-yil yanvarida internet foydalanuvchilari soni **32,7 mln** bo'lgan (DataReportal).
- **Telegram eng ommabop platforma.** Daryo so'rovida qatnashganlarning 88,9 foizi uni tanlagan. So'rov reprezentativ emas, lekin umumiy manzarani ko'rsatadi. Ota-onalar va bobo-buvilar Telegram'da tayyor turibdi, ilova o'rnatish shart emas.
- **Oilalar katta.** Bitta telefondan bir nechta bola foydalanadi, bolaga ko'pincha bobo-buvi qaraydi. Demak, **bir nechta bola profili** va **oddiy "telefonni bolaga berish"** jarayoni kerak.
- **Huquqiy muhit o'zgaryapti.** 2026-yil iyunida hukumat 16 yoshgacha bolalarning ijtimoiy tarmoqlardan foydalanishini cheklash niyatini e'lon qildi. 2026-yil oktyabr holatiga qonun loyihasi hali e'lon qilinmagan. Bizning qarorimiz: **mahsulot ijtimoiy tarmoq emas.** Unda chat, foydalanuvchi yaratadigan kontent va begonalar bilan aloqa bo'lmaydi. Bu ota-onalar uchun ham muhim ishonch omili.
- **O'quv va til muhiti.** Bolalar maktabda o'zbek tilini lotin yozuvida o'rganadi, ba'zi ota-onalar kirill yozuvida o'qiydi. Ko'p oilada rus tili ham ishlatiladi. Bola qismi asosan ovozli bo'ladi. Ota-ona qismida yozuvni tanlash imkoniyati bo'ladi (lotin, kirill yoki rus).

### 1.3. Mutaxassislar tavsiyasi va undan mahsulot uchun xulosalar

| Yosh | JSST (WHO, 2019) | AAP (Amerika pediatrlar akademiyasi) | Mahsulotdagi qaror |
|---|---|---|---|
| 0–2 | Ekran vaqti tavsiya etilmaydi | 18 oygacha faqat video-qo'ng'iroq. 18–24 oyda sifatli kontent, faqat ota-ona bilan | Bu yosh uchun mahsulot qilmaymiz |
| 2–4 | Kuniga 1 soatdan ko'p emas, qancha kam bo'lsa, shuncha yaxshi | Kuniga 1 soat, sifatli kontent, ota-ona bilan | **"Birga o'ynaymiz" rejimi**, seans 5–10 daqiqa |
| 5–8 | — | Doimiy chegaralar, uyqu va harakat birinchi o'rinda | Ota-ona vaqt chegarasini belgilaydi. Seans 10–20 daqiqa. Ekrandan tashqari topshiriqlar |
| 9–11 | — | Oila media rejasi | Chuqur daraja, viktorinalar |

**Asosiy tamoyil.** Bola ilovada iloji boricha uzoq qolishi maqsad emas. Bola **qisqa, mazmunli seansdan keyin** telefonni qo'yib, real dunyoda davom ettirishi kerak. Bu ota-onaning ishonchini qozonadi, ishonch esa sotuvga aylanadi.

### 1.4. Maqsadli auditoriya bo'yicha xulosa

| Guruh | Yosh | Telefon bilan munosabati | Qobiliyati | Mahsulotdagi o'rni |
|---|---|---|---|---|
| 🐣 **Jajji** | 2–3 | Ota-ona telefoni, ota-ona yonida | Faqat bosish. 1–2 ta tanlov. Gapga emas, tovushga javob beradi | "Birga o'ynaymiz" rejimi. Hayvon va mashina tovushlari, ranglar |
| 🐥 **Kichkintoy** | 4–5 | Ota-ona telefoni, o'zi boshlay oladi | Bosish va bitta barmoq bilan sudrash. 3–4 ta tanlov. O'qimaydi | **Asosiy auditoriya №1** |
| 🐦 **Izlanuvchi** | 6–8 | 1–2-sinf, o'qishni boshlaydi. Ba'zilarida o'z telefoni bor | Barcha oddiy imo-ishoralar, ketma-ketlik, qoidalar | **Asosiy auditoriya №2** |
| 🦅 **Bilimdon** | 9–11 | O'z telefoni paydo bo'ladi | O'qiydi, viktorina, strategiya, faktlarni yig'ish | Keyingi bosqichda: chuqur ensiklopediya |

---

## 2. Bola qanday fikrlaydi va telefonni qanday ishlatadi: dizayn uchun xulosalar

### 2.1. Fikrlash rivojlanishi

- **2–7 yosh (Piaje bo'yicha operatsiyagacha bosqich).** Bola tasvirlar bilan fikrlaydi. Narsalarni "jonli" deb hisoblaydi (animizm), mavhum tushunchalarni tushunmaydi. **Shuning uchun gapiradigan sayyoralar, kuladigan yurak va charchagan poyezd bu yoshga juda mos keladi.** Raqamlarni faqat aniq narsalar orqali berish kerak, masalan "3 ta olma".
- **3–6 yosh: "Nima uchun?" davri.** Bola juda ko'p savol beradi. Ensiklopedik mahsulot shu tabiiy qiziqishga tayanadi.
- **7–11 yosh (aniq operatsiyalar bosqichi).** Bola saralash, tartiblash va qoidalarni tushunadi. **Kolleksiya yig'ish ishtiyoqi eng kuchli bo'ladi** (kartochkalar, stikerlar, muhrlar).
- **Vigotskiyning yaqin rivojlanish zonasi.** Vazifa juda oson ham, juda qiyin ham bo'lmasligi kerak. Shuning uchun moslashuvchan qiyinlik kerak: 3 ta to'g'ri javobdan keyin bir pog'ona yuqoriga, 2 ta xatodan keyin pastga tushiladi. Hudhud yordamchi vazifasini bajaradi.
- **"O'qituvchi effekti".** Bola boshqasini o'rgatganda yaxshiroq o'rganadi. Shuning uchun **"Hudhud adashdi, unga yordam ber!"** mexanikasi ishlatiladi.
- **Diqqat davomiyligi.** Amaliyotda keng qo'llanadigan taxminiy qoida: yoshiga 2–3 daqiqani ko'paytirish. Bitta mini-o'yin **1–3 daqiqa**, bitta seans **5–15 daqiqa** bo'lsin.

### 2.2. Barmoq harakatlari (tadqiqotlar asosida)

| Imo-ishora | 2 yosh | 3 yosh | 4–6 yosh | Qaror |
|---|---|---|---|---|
| Bosish (tap) | ✅ | ✅ | ✅ | Asosiy harakat |
| Bitta barmoq bilan sudrash | ⚠️ qiynaladi | ✅ asosan | ✅ | 3,5 yoshdan |
| Ikki marta bosish | ❌ | ⚠️ | ✅ | **Ishlatmaymiz** |
| Ikki qo'l bilan sudrash | ❌ | ❌ | ⚠️ qiyin | **Ishlatmaymiz** |
| Chimdish yoki kengaytirish (pinch) | ❌ | ⚠️ (kengaytirish qiyin) | ✅ 4 yoshdan | Asosiy o'yinlarda yo'q |
| Uzoq bosib turish | ⚠️ | ⚠️ | ⚠️ | Faqat **ota-ona darvozasi** uchun |
| Vertikal surish | — | — | — | Telegram'da ilovani yopadi, uni **o'chiramiz** |
| Silkitish yoki egish (akselerometr) | ❌ | ⚠️ | ✅ 5 yoshdan | Ixtiyoriy qiziqarli effekt |

Manbalar: Aziz va boshqalar (2–4 yosh), Vatavu va boshqalar (3–6 yosh).

### 2.3. 16 ta oltin UX qoida

1. **Ovoz birinchi.** Har bir ekran topshiriqni ovoz bilan aytadi, har bir tugma bosilganda nomini aytadi. Matn faqat ota-ona va 7 yoshdan kattalar uchun.
2. **Katta nishonlar.** Har bir tugma kamida **64×64 px** (taxminan 1,5–2 sm) bo'lsin, oraliq kamida 16 px. Ekran chetlaridan 24 px ichkarida turing, chunki u yerda tizim imo-ishoralari ishlaydi.
3. **Bitta ekranda bitta vazifa.** Tanlovlar soni: 2–3 yoshga 2 ta, 4–5 yoshga 3 ta, 6–8 yoshga 4 ta, 9 yoshdan 4–6 ta.
4. **Kichiklar uchun faqat bosish va bitta barmoq bilan sudrash.**
5. **Xato jazo emas.** Noto'g'ri javobda element chayqaladi, Hudhud maslahat beradi. 2 ta urinishdan keyin to'g'ri javob yorishadi, ya'ni bola xatosiz o'rganadi. "Game over" degan narsa yo'q.
6. **Darhol javob.** 100 ms ichida tovush, tebranish va animatsiya bo'lishi kerak.
7. **Doimiy joylashuv.** "Uy" tugmasi doim bitta joyda turadi. Orqaga qaytish uchun Telegram'ning BackButton tugmasi ishlatiladi.
8. **Chuqurlik 2 qadamdan oshmaydi:** Xarita → Orol → Mashg'ulot.
9. **Ota-ona darvozasi.** Sozlamalar, to'lov va tashqi havolalar faqat sinovdan keyin ochiladi. Masalan, 3 soniya bosib turish va so'z bilan yozilgan sonlarni tartib bilan bosish kerak: "yetti, ikki, besh". Kichik bola buni o'tolmaydi, kattalar oson o'tadi.
10. **Reklama, tashqi havola, chat va begonalar yo'q.**
11. **Ekran portret holatida qulflanadi.**
12. **Tasodifan chiqib ketishdan himoya.** To'liq ekran rejimi, vertikal surishni o'chirish va yopishdan oldin tasdiq so'rash ishlatiladi (8-bo'lim). Bunga qo'shimcha, ota-onaga telefondagi **"Ekranni mahkamlash"** (Android) yoki **"Yo'naltirilgan kirish"** (iPhone) funksiyasini qisqa video bilan o'rgatamiz.
13. **Tinch dizayn.** Miltillovchi effektlar yo'q, ranglar yumshoq, ovoz balandligi bir xil. Fon musiqasini o'chirish mumkin.
14. **Rang ko'rligi.** Har 12 o'g'il boladan taxminan biri ranglarni ajratishda qiynaladi. Bayroq va rang o'yinlarida rang **nomi va ovozi** bilan ham beriladi, naqsh yoki belgi qo'shiladi.
15. **Tabiiy to'xtash nuqtalari.** Seans epizodlarga bo'linadi. Oxirida "uxlash marosimi" bor: Hudhud esnaydi va "Bugun 3 ta mo'jiza topding! Ertaga yana uchrashamiz" deydi.
16. **Rag'bat harakat uchun beriladi.** "Sen juda aqllisan" o'rniga "Sen qunt bilan harakat qilding!" deyiladi (Dvekning "o'sish tafakkuri" yondashuvi).

---

## 3. Asosiy g'oya: mahsulot konsepsiyasi

### 3.1. Uchta variant va tavsiya

| Variant | Metafora | Afzalligi | Kamchiligi |
|---|---|---|---|
| A. **Bilim orollari** | Xarita bo'ylab suzib yurgan orollar, har biri alohida mavzu | Har yoshga tushunarli. Yangi orol qo'shish oson. Sayohat hissi bor | Ko'p ilovada uchraydigan metafora |
| B. **Mo'jizalar muzeyi** | Muzey zallari: koinot zali, dinozavr zali va boshqalar | Ensiklopediya ruhiga juda mos | 4–5 yoshli bola muzeyni yaxshi bilmasligi mumkin |
| C. **Bilim sayyoralari** | Raketa bilan sayyoradan sayyoraga uchish | Juda qiziqarli | Koinot mavzusi boshqa mavzularni bosib ketadi |

**Tavsiya: A va B birgalikda.** Asosiy navigatsiya "Bilim orollari" bo'ladi. Bola yig'gan bilimlar uning **shaxsiy muzeyi** va **"Mening ensiklopediyam"** albomiga tushadi. Shunda kolleksiya yig'ish uchun tabiiy joy paydo bo'ladi.

### 3.2. Yo'lboshchi: Hudhud

- Navoiyning **"Lison ut-tayr"** ("Qushlar tili") dostonida **Hudhud** qushlarni uzoq safarga boshlab boruvchi dono yo'lboshchi. Uni zamonaviy qilib qayta talqin qilish chuqur madaniy ildiz beradi va xalqaro bozorda ham tushunarli ("hoopoe" qushi).
- **Xarakteri:** qiziquvchan, quvnoq va ba'zan adashadi. U adashganda bola uni to'g'rilaydi.
- **Vizual g'oya:** Hudhudning toji har bir orolda o'sha mavzu rangiga kiradi. Koinot orolida skafandr kiyadi, Tarix orolida chopon kiyadi.
- **O'sish:** Hudhud bola bilan birga "o'rganadi". Yangi bilimlar bilan yangi kiyim va jihozlar ochiladi.

> Muhim: personaj **original** chizilishi kerak, mavjud multfilm qahramonlariga o'xshamasligi kerak.

### 3.3. Asosiy ekran (sxema)

```
┌────────────────────────────────┐
│ 🏠              ⭐ 24     🔒 Ota-ona │
│                                │
│     🚀 Koinot      🦖 Dino      │
│            🐦 Hudhud            │
│   🚗 Mashinalar    ❤️ Tana      │
│     🏰 Tarix     🚩 Bayroqlar   │
│     (pastga yana orollar…)     │
│                                │
│ [ 📖 Mening ensiklopediyam ]   │
│ [ 🏛 Mening muzeyim ]          │
└────────────────────────────────┘
```

- Bolaga yoqqan orollar kattaroq va yorqinroq ko'rinadi (qiziqish dvigateli shunday ishlaydi).
- Hali ochilmagan orollar tuman ichida turadi. "Bu yerda nima bor ekan?" degan qiziqish uyg'onadi.

### 3.4. Kontentning asosiy birligi: **Bilim kartasi**

Har bir mavzu bilim kartasidan iborat. Har bir kartada quyidagilar bor:

| Qism | Tavsif |
|---|---|
| 🎨 Jonli tasvir | Animatsiyali illyustratsiya. Bola bossa, rasm jonlanadi |
| 🔊 3 darajali hikoya | Bir mavzu 3 xil chuqurlikda (pastdagi misolga qarang) |
| 💡 "Bilasanmi?" | Hayratlantiradigan bitta fakt |
| 🎮 Mini-o'yin | 15 ta shablondan biri |
| 🏠 Uyda sinab ko'r | Ekrandan tashqari kichik topshiriq |
| 🔗 Ko'priklar | Boshqa orollardagi bog'liq kartalar |

**Misol: "Quyosh" kartasi**

- 🐥 **4–5 yosh:** "Quyosh juda katta va issiq yulduz. U bizga yorug'lik va issiqlik beradi."
- 🐦 **6–8 yosh:** "Quyosh bu yulduz. U shunchalik uzoqdaki, samolyotda uchsak, unga yetib borishga 19 yil ketadi! Quyoshning ichiga bir milliondan ortiq Yer sig'adi."
- 🦅 **9–11 yosh:** "Quyosh sirtining harorati taxminan 5500 °C. Uning nuri Yerga 8 daqiqa 20 soniyada yetib keladi. Demak, biz Quyoshni 8 daqiqa oldingi holatida ko'ramiz."
- 💡 **Bilasanmi?** "600 yil oldin Samarqandda Ulug'bek osmonni kuzatib, 1018 ta yulduz ro'yxatini tuzgan." Bu yerdan → 🏰 Tarix oroliga ko'prik.
- 🎮 **O'yin:** "Quyosh tizimini yig'". Bola sayyoralarni orbitalarga sudrab qo'yadi.
- 🏠 **Uyda:** "Ertalab va kechqurun soyangni o'lchab ko'r. Qachon uzunroq ekan?"

**Kontent tuzilmasi (JSON) misoli:**

```json
{
  "id": "space.sun",
  "island": "space",
  "levels": {
    "4-5": { "audio": "sun_l1.m4a", "text": "Quyosh juda katta va issiq yulduz..." },
    "6-8": { "audio": "sun_l2.m4a", "text": "Quyosh bu yulduz..." },
    "9-11": { "audio": "sun_l3.m4a", "text": "Quyosh sirtining harorati..." }
  },
  "fact": { "audio": "sun_fact.m4a", "bridge": "history.ulugbek" },
  "game": { "template": "drag_to_place", "config": "solar_system_v1.json" },
  "home_mission": "shadow_measure",
  "bridges": ["history.ulugbek", "nature.seasons"],
  "min_age": 4,
  "reviewed_by": ["pedagog", "astronom"]
}
```

### 3.5. Qiziqish dvigateli

**Birinchi kirish.** Hudhud "Sen nimani yaxshi ko'rasan?" deb so'raydi. Ekranda 8 ta katta rasm chiqadi: raketa, dinozavr, mashina, bayroq, yurak, qal'a, sher, rang qalam. Bola 1–3 tasini bosadi.

**Ilova kuzatadigan signallar:**
- Bola qaysi orolni o'zi tanlayapti va qanchalik tez-tez.
- Qaysi o'yinni qayta-qayta o'ynayapti ("Yana!" tugmasi).
- Kartani oxirigacha tinglayaptimi yoki o'tkazib yuboryaptimi.
- Ko'prikni bosganda qaysi yo'nalishga o'tyapti.

**Tavsiyalar qanday tuziladi (MVP uchun oddiy vaznli hisob yetadi, sun'iy intellekt shart emas):**
- 60% sevimli mavzulardan.
- 25% qo'shni mavzulardan, ya'ni ko'priklar orqali.
- 15% yangi mavzulardan, qiziqish doirasini kengaytirish uchun.

**Ota-ona uchun natija: "Qiziqish xaritasi".** Bu radar diagramma va tavsiya: *"Bolangiz koinot va texnikaga qiziqmoqda. Planetariyga borishni, konstruktor o'yinlarini yoki robototexnika to'garagini ko'rib chiqing."* O'zbek ota-onalari uchun **"farzandimning qobiliyatini erta bilish"** juda katta qadriyat. Bu mahsulotning eng kuchli savdo dalillaridan biri.

### 3.6. Ko'priklar: qiziqishdan qiziqishga

| Bola nimani yaxshi ko'radi | Ko'prik | Bola qayerga o'tadi |
|---|---|---|
| 🚀 Koinot | Ulug'bek rasadxonasi | 🏰 Tarix |
| ❤️ Tana | Ibn Sino va "Tib qonunlari" | 🏰 Tarix |
| 🤖 Robotlar | "Algoritm" so'zi Al-Xorazmiy nomidan kelib chiqqan | 🏰 Tarix |
| 🦖 Dinozavrlar | Qizilqumda topilgan, Amir Temur nomi bilan atalgan **Timurlengia** dinozavri | 🏰 Tarix, 🚩 Geografiya |
| 🚩 Bayroqlar | Har bir davlatda qanday salomlashadi | 🗣️ Tillar |
| 🦁 Hayvonlar | Ko'k kitning yuragi kichik mashinadek keladi | ❤️ Tana |
| 🚗 Mashinalar | Raketa ham transport, faqat koinot uchun | 🚀 Koinot |
| 🎨 San'at | Registon naqshlaridagi simmetriya | 🏰 Tarix, 🔢 Mantiq |

---

## 4. Yo'nalishlar (orollar): batafsil g'oyalar

> Belgilar: 🐣 2–3, 🐥 4–5, 🐦 6–8, 🦅 9–11 yosh. Har bir orolda boshlang'ich bosqichda 8–12 ta karta bo'ladi.

### 4.1. 🚀 Koinot oroli

**Nega qiziq:** raketalar, sayyoralar va kosmonavtlar 4–10 yoshli bolalarning eng sevimli mavzularidan biri.
**Mavzular:** Quyosh tizimi va 8 sayyora · Oy va uning fazalari · Kun va tun · Yulduzlar va yulduz turkumlari · Raketa va kosmonavt · Kosmik stansiyada hayot · Qora tuynuk 🦅

| O'yin | Mexanika | Yosh | Nimani o'rgatadi |
|---|---|---|---|
| **Quyosh tizimini yig'** | Sayyoralarni orbitaga sudrash. 🐥 kattaligi bo'yicha, 🐦 tartibi bo'yicha | 🐥🐦 | Sayyoralar nomi, kattaligi, tartibi |
| **Raketa ustaxonasi** | Qismlarni yig'ish (dvigatel, yoqilg'i, kabina), keyin **10 dan 1 gacha teskari sanash** va start | 🐥🐦 | Qismlar va vazifasi, teskari sanash |
| **Oyda sakra** | Bosib sakrash: Yerda past, Oyda baland, Yupiterda zo'rg'a | 🐥🐦 | Tortishish kuchi |
| **Yulduz turkumi** | Nuqtalarni ketma-ket bog'lab, rasm hosil qilish | 🐥🐦 | Sanash, kuzatuvchanlik |
| **Kun va tun** | Yer sharini barmoq bilan aylantirish: O'zbekistonda qachon tun bo'ladi? | 🐦🦅 | Yerning aylanishi |
| **Kosmonavtning bir kuni** | Kosmonavtni kiyintirish, kosmik ovqat, stansiyada uxlash | 🐥🐦 | Kasb, koinotdagi hayot |

**Mahalliy ildiz:** Ulug'bek rasadxonasi. Toshkent viloyatining Iskandar qishlog'ida tug'ilgan kosmonavt **Vladimir Jonibekov** (koinotga 5 marta uchgan). Al-Farg'oniy.
**Bilasanmi?** "Oyda og'irliging 6 marta kamayadi. U yerda fil ham yengil bo'lib qoladi!"

### 4.2. 🚩 Bayroqlar va davlatlar oroli

**Pedagogik tamoyil: yaqindan uzoqqa.** Avval O'zbekiston, keyin qo'shnilar (Markaziy Osiyo), keyin qit'alar va butun dunyo.
**Mavzular:** O'zbekiston bayrog'i va uning ramzlari · Qo'shni davlatlar · Qit'alar · Poytaxtlar · Mashhur obidalar · Har davlatning hayvoni va taomi

| O'yin | Mexanika | Yosh | Nimani o'rgatadi |
|---|---|---|---|
| **Bayroqni bo'ya** | Ovozli topshiriq: "Yuqoridagi yo'lni ko'kka bo'ya" | 🐥🐦 | Ranglar, yuqori va past, bayroq tuzilishi |
| **Bayroq juftlari** | Xotira kartochkalari: 4, 6, keyin 8 ta karta | 🐥🐦 | Xotira, diqqat |
| **Dunyo bo'ylab sayohat** | Globus aylanadi, Hudhud bir davlatga qo'nadi. Bola bayroq, obida, salomlashish va hayvon bilan tanishadi va **pasportiga muhr** oladi | 🐦🦅 | Geografiya va kolleksiya yig'ish |
| **Bayroq detektivi** | "Qaysi bayroqda yulduz bor? Qaysisida oy bor? Qaysisida hayvon bor?" Bayroqlarni belgisi bo'yicha saralash | 🐦 | Tasniflash |
| **Shakllardan bayroq** | Bayroqni chiziq, doira va uchburchaklardan yig'ish | 🐥🐦 | Shakllar, simmetriya |
| **Poytaxt poyezdi** | Davlatni poytaxti bilan juftlash | 🦅 | Geografiya |

**O'zbekiston bayrog'ini bolaga tushuntirish:** ko'k rang osmon va suvni, oq rang tinchlik va poklikni, yashil rang tabiatni bildiradi. Qizil chiziqlar hayot kuchining ramzi. 12 ta yulduz 12 oyni anglatadi, yarim oy esa yangi mustaqil davlat ramzi.
**Bilasanmi?** "Nepal bayrog'i dunyodagi to'rtburchak bo'lmagan yagona davlat bayrog'i!"
**Ehtiyot bo'ling:** bahsli hududlar va chegaralar ko'rsatilmaydi, xarita neytral bo'ladi. Rang ko'rligi bor bolalar uchun ranglar ovoz bilan ham aytiladi.

### 4.3. 🗣️ Tillar oroli

**Maqsad:** tilni o'rgatish emas, balki **tillarga qiziqish uyg'otish va bolaning qulog'ini turli tillarga ochish.** 3–7 yoshda bola tovushlarni eng yaxshi ajratadi. **Ovozlarni o'sha tilda tug'ilib o'sgan odamlar yozishi shart.**
**Mavzular:** 20 dan ortiq tilda "Salom" · Alifbolar (lotin, kirill, arab, hangul, ieroglif) tasvir sifatida · Birinchi so'zlar (ranglar, 1–10 gacha sonlar, hayvonlar, oila) · Qaysi davlatda qaysi tilda gaplashadi

| O'yin | Mexanika | Yosh | Nimani o'rgatadi |
|---|---|---|---|
| **Salom, dunyo!** | Globusdagi bolalarni bosganda har biri o'z tilida salomlashadi. Bola takrorlaydi | 🐣🐥 | Tillar xilma-xilligi |
| **So'z ovchisi** | Bola inglizcha so'zni eshitadi va mos rasmni bosadi (3–4 tanlov) | 🐥🐦 | Lug'at |
| **Xo'roz qanday qichqiradi?** | Inglizcha "cock-a-doodle-doo", ruscha "kukareku", yaponcha "kokekokko". O'zbekcha-chi? Bola o'zi aytadi | 🐥🐦 | Tillarni sezish, kulgi |
| **Sanoq qo'shig'i** | Turli tillarda 1 dan 10 gacha qo'shiq bilan sanash | 🐥🐦 | Sanash, talaffuz |
| **Harflar bog'i** | Barmoq bilan harf chizish: avval o'zbek lotin alifbosi, keyin boshqa yozuvlar san'at sifatida | 🐦 | Savod, mayda motorika |
| **Tarjimon Hudhud** | Hudhud Tokioda adashib qoldi. Unga kerakli iboralarni topib yordam ber | 🦅 | Iboralar, vaziyatni tushunish |

**Til siyosati:** asosiy til o'zbek (lotin). Birinchi qo'shimcha tillar rus va ingliz. Keyin turk, koreys, arab va xitoy tillari "qiziqarli tanishuv" sifatida qo'shiladi.

### 4.4. ❤️ Inson tanasi oroli

**Mavzular:** tana qismlari · 5 ta sezgi · Skelet · Yurak va qon · O'pka va nafas · Ovqat hazm qilish · Tishlar · Mikroblar va qo'l yuvish · Uyqu · Sog'lom ovqat · O'sish

| O'yin | Mexanika | Yosh | Nimani o'rgatadi |
|---|---|---|---|
| **Tish shifokori** | 2 daqiqa qo'shiq ostida tish tozalash, "mikrob-monstrlar"ni quvish. **Haqiqiy tish tozalash paytida ham o'ynash mumkin** | 🐣🐥 | Gigiyena odati |
| **Sezgi detektivi** | Tovush quloqqa, hid burunga: qaysi sezgi ishlayapti? | 🐣🐥 | 5 ta sezgi |
| **Rentgen** | "Rentgen ko'zoynagi"ni hayvon yoki odam ustidan sudrasa, skelet ko'rinadi | 🐥🐦 | Skelet |
| **Yuragim qanday uradi?** | Avval yurak ritmiga bosish. Keyin **haqiqatda 10 marta sakrash** va yurak tezroq urayotganini sezish | 🐥🐦 | Yurak, harakat |
| **Tanani yig'** | A'zolarni siluetga joylashtirish. 🐥 tashqi qismlar, 🐦 ichki a'zolar | 🐥🐦 | Anatomiya |
| **Olmaning sayohati** | Barmoq bilan olmani og'izdan oshqozon va ichakgacha olib borish | 🐦🦅 | Ovqat hazm qilish |
| **Mikroblarga qarshi** | 20 soniya sovun bilan qo'l yuvish taymeri | 🐣🐥 | Gigiyena |

**Mahalliy ildiz:** Buxoro yaqinidagi Afshona qishlog'ida tug'ilgan **Ibn Sino** va uning "Tib qonunlari" asari.
**Bilasanmi?** "Katta odamda 206 ta suyak bor, chaqaloqda esa undan ko'p. Ba'zi suyaklari o'sib, bir-biriga qo'shilib ketadi!" "Yuraging kuniga taxminan 100 000 marta uradi."
**Ehtiyot bo'ling:** madaniy me'yorlarga rioya qilinadi: tasvirlar sxematik, intim a'zolar ko'rsatilmaydi, qon va jarohatlar ko'rsatilmaydi. Kontentni **pediatr tasdiqlashi shart**.

### 4.5. 🚗 Mashinalar va transport oroli

**Mavzular:** mashina turlari · Maxsus mashinalar · Mashina qismlari · Svetofor va yo'l harakati qoidalari · Poyezdlar (Afrosiyob) · Toshkent metrosi · Samolyot, kema, velosiped · Elektromobil

| O'yin | Mexanika | Yosh | Nimani o'rgatadi |
|---|---|---|---|
| **Ovozidan top** | Sirena, poyezd hushtagi, samolyot ovozi: bu nima? | 🐣🐥 | Eshitish orqali farqlash |
| **Svetofor** | Hudhudga yo'ldan o'tishga yordam berish: qizilda kutish, yashilda chap va o'ngga qarab o'tish | 🐣🐥🐦 | **Yo'l xavfsizligi** |
| **Kim yordamga keladi?** | Vaziyat (yong'in, bemor) uchun kerakli mashinani tanlash. **101, 102, 103, 104** raqamlarini o'rganish | 🐥🐦 | Favqulodda raqamlar |
| **Garaj** | O'z mashinasini qismlardan yig'ib, trassada sinash. Katta g'ildirakli mashina qumdan o'tadi | 🐥🐦 | Qismlar, sabab va natija |
| **Ta'mirlash ustaxonasi** | G'ildirak almashtirish, yoqilg'i quyish, mashinani yuvish: harakatlar ketma-ketligi | 🐥🐦 | Ketma-ketlik |
| **Tezlik poygasi** | Ot, velosiped, mashina, Afrosiyob, samolyot va raketaning tezligini solishtirish | 🐦 | Solishtirish, tezlik |
| **Metro sayohati** | Xaritada A bekatdan B bekatga yo'l topish | 🦅 | Rejalashtirish |

**Bilasanmi?** "Toshkent metrosi 1977-yilda ochilgan va Markaziy Osiyodagi birinchi metro bo'lgan." "Afrosiyob poyezdi soatiga 250 km tezlikda yuradi."

### 4.6. 🏗️ Texnika va qurilish oroli (robotlar va kodlash bilan birga)

**Mavzular:** qurilish texnikasi (ekskavator, kran, buldozer, samosval) · Qishloq xo'jaligi texnikasi (traktor, kombayn, paxta terish mashinasi) · Oddiy mexanizmlar (richag, blok, qiya tekislik) · Uydagi qurilmalar qanday ishlaydi · Elektr · Ixtirolar · **Robotlar va algoritmlar**

| O'yin | Mexanika | Yosh | Nimani o'rgatadi |
|---|---|---|---|
| **Qurilish maydoni** | "Chuqur qaz!", "Yukni ko'tar!": kerakli mashinani tanlab, uni boshqarish | 🐣🐥 | Mashina va uning vazifasi |
| **Ixtiro mashinasi** | 2 ta narsani birlashtirib ixtiro yaratish: g'ildirak va quti birlashsa, arava bo'ladi | 🐥🐦 | Ijodkorlik |
| **Filni ko'tar** | Richag tayanchini surib, sichqon bilan filni ko'tarish | 🐦 | Fizika: richag |
| **Ichida nima bor?** | Muzlatgich yoki kir yuvish mashinasini "ochib", ichini ko'rish | 🐦🦅 | Qurilmalar qanday ishlaydi |
| **Ko'prik quruvchi** | To'sinlardan ko'prik qurib, ustidan yuk mashinasi o'tkazish | 🐦🦅 | Muhandislik fikrlashi |
| **Elektr zanjiri** | Batareya, sim va lampochkani ulab chiroq yoqish | 🐦🦅 | Elektr |
| **Robotni uyiga olib bor** | Strelkalardan buyruqlar ketma-ketligini tuzish | 🐥🐦 | **Algoritmik fikrlash** |
| **Takrorlash sehri** | Bir xil buyruqlarni takrorlash bloki bilan qisqartirish | 🦅 | Kodlash asoslari (sikl) |

### 4.7. 🏰 Tarix oroli

**Tamoyil:** urush va zo'ravonlik ko'rsatilmaydi. Asosiy e'tibor **madaniyat, ilm, ixtirolar va kundalik hayotga** qaratiladi. Kontentni tarixchi ekspert ko'rib chiqadi va u siyosiy jihatdan neytral bo'ladi.
**Mavzular:** vaqt chizig'i (dinozavrlardan bugungacha) · Qadimgi odamlar (olov va g'ildirak) · **Buyuk Ipak yo'li** · Samarqand, Buxoro va Xiva obidalari · **Allomalar:** Ibn Sino, Al-Xorazmiy, Beruniy, Ulug'bek, Al-Farg'oniy, Navoiy, Bobur · Misr piramidalari · Yozuv qanday paydo bo'lgan · Bobolarimiz qanday o'ynagan

| O'yin | Mexanika | Yosh | Nimani o'rgatadi |
|---|---|---|---|
| **Obidani tikla** | Registon koshinlari va naqshlarini o'z joyiga qo'yish (simmetriya) | 🐥🐦 | Madaniy meros, naqsh |
| **Bobom bolaligida** | 50 yil oldingi o'yinchoqlar va turmush bilan bugungisini solishtirish. Topshiriq: **"Bobong yoki buvingdan so'ra"** | 🐥🐦 | Oila tarixi, muloqot |
| **Vaqt mashinasi** | Qadimgi Samarqandda joyiga to'g'ri kelmaydigan narsalarni topish (masalan, telefon) | 🐦 | Davrlarni farqlash, kulgi |
| **Qaysi biri qadimiyroq?** | Dinozavr, piramida, Registon va telefonni yoshi bo'yicha tartiblash | 🐦🦅 | Vaqt tushunchasi |
| **Karvon yo'li** | Karvonni Ipak yo'li bo'ylab boshqarish, ipak, ziravor va qog'ozni almashtirish | 🐦🦅 | Geografiya, oddiy hisob |
| **Allomalar bilan uchrashuv** | Har bir alloma o'z sohasidan topshiriq beradi va **boshqa orolga ko'prik** ochadi | 🐦🦅 | Ilm tarixi |

**Bilasanmi?** "Ming yil oldin Beruniy Yerning o'lchamini hisoblagan, hali kosmik kemalar yo'q edi!" "Kompyuterdagi 'algoritm' so'zi bizning yurtdoshimiz Al-Xorazmiyning nomidan kelib chiqqan."

### 4.8. 🦖 Dinozavrlar oroli

| O'yin | Mexanika | Yosh | Nimani o'rgatadi |
|---|---|---|---|
| **Paleontolog** | Barmoq bilan qumni "cho'tkalab" suyakni topish, keyin skeletni yig'ish | 🐣🐥🐦 | Qazish ishlari, kuzatish |
| **Dino tuxumi** | Tuxumni bir necha kun parvarish qilish: har kuni bir marta kirish yetarli | 🐣🐥 | Sabr, g'amxo'rlik |
| **Kattaligini solishtir** | Dinozavrni avtobus, uy va **bolaning o'zi** bilan solishtirish (bo'yini ota-ona kiritadi) | 🐥🐦 | Kattalik va masshtab |
| **O'txo'rmi yoki go'shtxo'rmi?** | Tishiga qarab nima yeyishini aniqlash | 🐥🐦 | Mantiqiy xulosa |
| **Qizilqum dinozavrlari** | **Timurlengia** taxminan 90 mln yil oldin hozirgi O'zbekiston hududida yashagan | 🐦🦅 | Mahalliy tabiat tarixi |

### 4.9. 🦁 Hayvonot olami oroli

| O'yin | Yosh | Nimani o'rgatadi |
|---|---|---|
| **Ona va bola** (juftlash) | 🐣🐥 | Hayvonlar va ularning bolalari |
| **Kim bu ovoz?** | 🐣🐥 | Eshitish |
| **Kim nima yeydi?** (hayvonni boqish) | 🐣🐥 | Ozuqa |
| **Kim qayerda yashaydi?** (cho'l, o'rmon, okean, qutb bo'yicha saralash) | 🐥🐦 | Yashash muhiti |
| **Hayvon izlari** | 🐦 | Kuzatuvchanlik |
| **Rekordlar olimpiadasi** (gepard, ot va shilliqqurt poygasi) | 🐥🐦 | Solishtirish |
| **Kapalakning hayoti** (tuxum, qurt, g'umbak, kapalak tartibi) | 🐦 | Hayot sikli |
| **Qor qoploni izidan** (Chotqol tog'lari, hayvonlarni asrash) | 🐦🦅 | Ekologiya |

**Mahalliy ildiz:** qor qoploni, Buxoro bug'usi, jayron va albatta **hudhud qushi**.

### 4.10. 🌦️ Tabiat, ob-havo va Yer oroli

| O'yin | Yosh | Nimani o'rgatadi |
|---|---|---|
| **Ob-havo sehrgari** (quyosh, bulut va shamolni sudrash, Hudhudni ob-havoga mos kiyintirish) | 🐣🐥 | Ob-havo |
| **Fasllar g'ildiragi** | 🐥 | Fasllar |
| **Urug'dan daraxtgacha** (ilovada bir necha kun parvarish qilish va **uyda haqiqiy loviya ekish**) | 🐥🐦 | O'simlik qanday o'sadi |
| **Chiqindini sarala** | 🐥🐦 | Ekologiya |
| **Tomchining sayohati** (suvning tabiatda aylanishi) | 🐦 | Fizika |
| **Zilzila bo'lsa nima qilamiz?** (mashq) | 🐦 | Xavfsizlik |
| **Orol dengizi hikoyasi** | 🦅 | Ekologiya, mas'uliyat |

### 4.11. 🌊 Okean va suv osti oroli

- **"Chuqurlikka sho'ng'i"**: ekranni pastga sudragan sari suv qorong'ilashadi va har xil chuqurlikda boshqa jonzotlar chiqadi. 🐥🐦
- **"Akvarium"**: baliqlarni o'z yashash muhitiga mos joylashtirish. 🐥
- **"Kim katta?"**: ko'k kit, akula va delfinni solishtirish. 🐥🐦

### 4.12. 🎨 San'at va musiqa oroli

| O'yin | Yosh | Nimani o'rgatadi |
|---|---|---|
| **Ranglar laboratoriyasi** (sariq va ko'k aralashsa, yashil bo'ladi) | 🐣🐥 | Ranglarni aralashtirish |
| **Cholg'ular orkestri** (dutor, doira, rubob, karnay, surnay, nay, shuningdek skripka va pianino) | 🐣🐥🐦 | Musiqa cholg'ulari |
| **Doira ritmi** (eshitgan ritmni takrorlash) | 🐥🐦 | Ritm, xotira |
| **Naqsh ustasi** (oyna-simmetriya bilan islimiy naqsh chizish) | 🐦🦅 | Simmetriya, milliy san'at |
| **Atlas dizayneri** (Marg'ilon atlasining naqshini yaratish) | 🐥🐦 | Naqsh, ijod |
| **Mashhur rasmlar pazli** (mualliflik huquqi muddati o'tgan rasmlar) | 🐦🦅 | San'at tarixi |

### 4.13. 👩‍🚒 Kasblar oroli: "Bir kun… bo'lib ko'r"

Shifokor, uchuvchi, oshpaz, dasturchi, fermer, quruvchi, arxeolog, o'qituvchi, kosmonavt va o't o'chiruvchi. Har bir kasb 3–4 qadamli rolli o'yin. Har bir kasb boshqa orollarga ko'prik bo'ladi: shifokor Tanaga, arxeolog Dinozavrlar va Tarixga olib boradi. 🐥🐦

### 4.14. 🍎 Ovqat qayerdan keladi? oroli

- **"Non qanday paydo bo'ladi?"**: bug'doydan un, undan xamir, keyin tandirdagi non (ketma-ketlik). 🐥🐦
- **"Sog'lom likopcha"**: likopchani to'g'ri to'ldirish. 🐥
- **"Bozorda"**: O'zbekiston mevalarini tanish. 🦅 uchun pulni sanash ham bor. 🐥🐦
- **"Palov tayyorlaymiz"**: masalliqlar tartibi, qiziqarli mahalliy ketma-ketlik. 🐦

### 4.15. 🛡️ Xavfsizlik oroli

Uydagi xavfsizlik (rozetka, dori, gaz) · Yo'l harakati · **101–104 raqamlari** · Notanish odamlar · **"Adashib qolsam nima qilaman?"**: ota-onaning telefon raqamini yodlash o'yini · 🦅 uchun internetdagi xavfsizlik asoslari.

### 4.16. 🔢 Sonlar va mantiq oroli

Sanash, shakllar, naqshni davom ettirish, tangram, labirint, bolalar sudokusi, o'lchash. **Muhim:** matematika alohida "dars" sifatida emas, **boshqa orollarga singdirilgan holda** beriladi: sayyoralarni sanash, teskari sanash, dinozavrni o'lchash va hokazo.

### 4.17. 🔬 Uyda tajribalar oroli (ekrandan tashqariga chiqish)

Cho'kadimi yoki suzadimi · Magnit nimani tortadi · Qo'l bilan soya teatri · Soda va sirkadan "vulqon" (ota-ona bilan) · Fonar va to'p yordamida Oyning fazalari.
Topshiriq bajarilgach, bola **"Bajardim!"** tugmasini bosadi va ota-ona buni tasdiqlaydi. **Foto yuklanmaydi**, chunki maxfiylik muhim.

### 4.18. ⚽ Sport va harakat oroli (keyingi bosqich)

Olimpiada sport turlari, O'zbekiston sportchilari (boks, kurash), **"Hudhud bilan badantarbiya"**: 2 daqiqalik harakat tanaffusi. Bu ekran vaqtini harakat bilan muvozanatlaydi.

---

## 5. O'yin shablonlari kutubxonasi

Har bir o'yinni noldan dasturlash o'rniga **15 ta shablon** bir marta yoziladi. Keyin har bir yangi o'yin uchun faqat **kontent konfiguratsiyasi** (JSON, rasmlar, ovozlar) qo'shiladi.

| # | Shablon | Yosh | Qaysi orollarda ishlatiladi (misollar) |
|---|---|---|---|
| 1 | **Bosib kashf qil** (sahnadagi narsalarni bosib nomini eshitish) | 🐣+ | Barcha orollar |
| 2 | **To'g'risini tanla** (2–4 variant) | 🐣+ | Hayvon ovozlari, sezgilar, transport |
| 3 | **Sudrab joylashtir** | 🐥+ | Quyosh tizimi, tana a'zolari, obida tiklash |
| 4 | **Saralash** (2–3 savatga) | 🐥+ | Yashash muhiti, chiqindi, bayroq detektivi |
| 5 | **Juftlar** (xotira kartochkalari) | 🐥+ | Bayroqlar, ona va bola, so'zlar |
| 6 | **Qazish yoki tozalash** (yashirin narsani ochish) | 🐣+ | Paleontolog, rentgen, tish shifokori |
| 7 | **Bo'yash** (bilim asosida) | 🐣+ | Bayroqlar, ranglar laboratoriyasi |
| 8 | **Tovushni moslashtir** | 🐣+ | Tillar, cholg'ular, hayvonlar, sirenalar |
| 9 | **Ketma-ketlik** (tartiblash) | 🐦+ | Hayot sikli, non, vaqt chizig'i, sayyoralar |
| 10 | **Yo'l chiz** (labirint yoki marshrut) | 🐦+ | Olma sayohati, karvon, metro, robot |
| 11 | **Ritm** (o'z vaqtida bosish) | 🐥+ | Yurak urishi, doira, sanoq qo'shig'i |
| 12 | **Solishtir** (katta, kichik yoki tez) | 🐥+ | Dinozavr va avtobus, tezlik poygasi |
| 13 | **Yig'ib sinab ko'r** (oddiy fizika) | 🐦+ | Raketa, garaj, ko'prik, richag |
| 14 | **Ortiqchasini top** | 🐦+ | Vaqt mashinasi, tasniflash |
| 15 | **Viktorina** (to'g'ri yoki noto'g'ri, ko'p variantli) | 🦅 | Barcha orollarning 9–11 yosh darajasi |

**Hajm hisobi:** 18 orol × 8–12 karta × 3 yosh darajasi ≈ **400–600 ta bilim kartasi**. Ularning barchasi 15 ta shablon ustida ishlaydi. Kontent jamoasi dasturchisiz ham kontent qo'sha oladi.

---

## 6. Motivatsiya: bolaga zarar bermaydigan geymifikatsiya

**✅ Ishlatamiz:**
- 📖 **"Mening ensiklopediyam" albomi.** Har bir o'rganilgan karta albomga stiker bo'lib yopishadi. Bo'sh joylar "yana nima bor ekan?" degan qiziqish uyg'otadi.
- 🛂 **Sayohat pasporti.** Bayroqlar orolida har bir davlat uchun muhr beriladi.
- 🏛 **Mening muzeyim.** Dinozavr suyaklari, raketa va obida maketlari bolaning shaxsiy muzeyini to'ldiradi.
- 🐦 **Hudhudning o'sishi.** Bilimlar bilan yangi kiyim va jihozlar ochiladi.
- ✨ **"Kunning mo'jizasi".** Har kuni bitta yangi qiziq fakt chiqadi. Bu sog'lom odat, majburiyat emas.
- 👏 **Harakatni maqtash** (o'sish tafakkuri).

**❌ Ishlatmaymiz:**
- Reklama, shu jumladan "reklama ko'rib bonus ol" mexanikasi.
- Vaqt bilan cheklangan takliflar va FOMO ("faqat bugun!").
- Ketma-ket kunlar seriyasini (streak) yo'qotganlik uchun jazo.
- Lootbox, ya'ni tasodifiy sovg'a qutilari.
- Begonalar bilan reyting.
- **Bolaga** keladigan push-bildirishnomalar (bildirishnomalar faqat ota-onaga boradi).
- Keyingi videoning o'zi avtomatik boshlanishi.
- Pulga sotib olinadigan ichki valyuta.

---

## 7. Ota-ona tomoni: Telegram bot

Ota-ona Telegram foydalanuvchisi va pul to'laydigan odam. U qanchalik ko'p **foyda ko'rsa**, mahsulotga shuncha ko'p **ishonadi**.

**Funksiyalar:**
1. **Ro'yxatdan o'tish (/start).** Bolaning taxallusi (haqiqiy ismi shart emas), yoshi va tili kiritiladi. Keyin **"Ilovani ochish"** va **"Bosh ekranga qo'shish"** tugmalari chiqadi. Shunda bola uchun telefonda alohida ikonka paydo bo'ladi va bola chatlarga kirmasdan to'g'ridan-to'g'ri o'yinni ochadi.
2. **Bir nechta bola profili.** Bitta telefonda aka-uka va opa-singillarning har biri uchun alohida profil bo'ladi.
3. **Vaqt chegarasi va uxlash vaqti.** Chegara tugaganda Hudhud "uxlashga" ketadi.
4. **Haftalik hisobot.** Misoli pastda.
5. **"Bugungi suhbat savoli".** Ixtiyoriy kechki xabar. Bu ota-ona va bolaning birga o'rganishini kuchaytiradi, AAP ham buni tavsiya qiladi.
6. **Qiziqish xaritasi** va unga mos offlayn tavsiyalar: kitoblar, to'garaklar, muzeylar.
7. **Oila bilan ulashish.** "Nabirangiz bugun 5 ta sayyorani o'rgandi! 🚀" degan chiroyli kartani **oilaviy chatga** ulashish mumkin. Bu tabiiy reklama vazifasini bajaradi, chunki O'zbekistondagi katta oilaviy guruhlar orqali ilova o'z-o'zidan tarqaladi.

**Haftalik hisobot misoli:**

```
📊 Aziza (5 yosh) — bu hafta

⏱ 4 kun, jami 52 daqiqa (o'rtacha 13 daqiqa)
🚀 Eng sevimli oroli: Koinot (6 karta) · 🦖 Dinozavrlar (4 karta)
🆕 Yangi o'rgangani: Oy fazalari, Raketa qismlari, Tirannozavr
🧭 Qiziqish xaritasi: Koinot ▓▓▓▓▓ Texnika ▓▓▓ Hayvonlar ▓▓

💬 Kechki suhbat uchun savol:
"Nega Oy har kecha har xil ko'rinadi?"
(Javob: Oyni Quyosh yoritadi, biz uning yoritilgan qismini har xil burchakdan ko'ramiz)

🏠 Uyda: fonar va to'p bilan Oyning fazalarini ko'rsatib bering.
```

---

## 8. Telegram Mini App: texnik tomoni

### 8.1. Nima uchun Telegram?

| ✅ Afzalliklari | ⚠️ Xavflari |
|---|---|
| O'rnatish shart emas, telefon xotirasida joy egallamaydi. Arzon telefonlarda xotira ko'pincha to'lib turadi | **Bola chatlarga o'tib ketishi mumkin.** Bu eng katta xavf (8.2 ga qarang) |
| Ota-ona Telegram'da tayyor turibdi | WebView unumdorligi har xil telefonda har xil |
| Bot orqali ota-onaga bildirishnoma yuborish mumkin | Platformaga bog'liqlik |
| Oilaviy chatlar orqali tabiiy tarqalish | iOS'da ovozni avtomatik boshlab bo'lmaydi |
| Bosh ekranga ikonka qo'shish, to'liq ekran rejimi, tebranish (haptic) | Telegram foydalanish shartlari: akkaunt egasi ota-ona (mahsulot shunga qarab joylashtiriladi) |
| App Store yoki Play Market tekshiruvini kutish shart emas | Telegram Stars xaridi O'zbekistonda qiyin bo'lishi mumkin (9-bo'lim) |

**Strategik qaror:** asosiy kod oddiy veb-ilova (TypeScript) sifatida yoziladi. Telegram bitta "qobiq" bo'ladi. Keyinchalik shu kodni PWA, bog'cha versiyasi va native ilovaga moslash mumkin bo'ladi va platformaga bog'liqlik xavfi kamayadi.

### 8.2. Majburiy sozlamalar: bola uchun "qulf"

```js
const tg = window.Telegram.WebApp;
tg.ready();
tg.expand();

if (tg.isVersionAtLeast('8.0')) {
  tg.requestFullscreen();   // to'liq ekran rejimi
  tg.lockOrientation();     // joriy (portret) holatni qulflash
}
if (tg.isVersionAtLeast('7.7')) {
  tg.disableVerticalSwipes(); // pastga surganda ilova yopilmasin
}
tg.enableClosingConfirmation(); // yopishdan oldin tasdiq so'rasin

tg.BackButton.onClick(goBack);                 // orqaga qaytish o'yin ichida ishlaydi
tg.onEvent('deactivated', pauseAudio);         // ilova yig'ilganda ovozni to'xtatish
tg.onEvent('activated', resumeAudio);
tg.HapticFeedback.impactOccurred('light');     // har bosishda yengil tebranish
// to'liq ekran rejimida tg.safeAreaInset va tg.contentSafeAreaInset hisobga olinadi
```

- **Bosh ekranga qo'shish** (`addToHomeScreen`, Bot API 8.0) ota-onani ro'yxatdan o'tkazish jarayonining ajralmas qismi bo'ladi.
- **Ovoz.** iOS'da ovoz faqat foydalanuvchi biror narsani bosgandan keyin yoqiladi. Shuning uchun birinchi ekranda katta **"Boshlash ▶"** tugmasi bo'ladi.
- **Progressni saqlash.** Kichik ma'lumotlar `CloudStorage`da (Telegram serverida, akkauntga bog'liq) yoki o'z serverimizda saqlanadi. Ovoz va rasm paketlari qurilmaning keshida (Cache API yoki IndexedDB) saqlanadi. `DeviceStorage` (Bot API 9.0) ham ishlatilishi mumkin.
- Har bir funksiya `isVersionAtLeast` bilan tekshiriladi, chunki eski Telegram versiyalari ham uchraydi.

### 8.3. Texnologiyalar

| Qatlam | Tavsiya | Nega |
|---|---|---|
| Ilova qobig'i | **Vite + TypeScript + Svelte yoki Preact** | Yengil, tez yuklanadi |
| O'yin sahnalari | **PixiJS** (yengil 2D WebGL) yoki **Phaser** (o'yin uchun tayyor imkoniyatlar ko'p) | Shablonlar shu yerda yoziladi |
| Animatsiya | **Rive** (interaktiv, fayllari kichik) yoki Lottie | Hudhud va jonli kartalar uchun |
| Ovoz | **Howler.js** va **AAC (.m4a)** formati | iOS va Android'da birdek ishlaydi |
| Telegram SDK | `telegram-web-app.js` yoki `@telegram-apps/sdk` | — |
| Bot | **grammY** (Node.js/TS) | Ommabop va yaxshi hujjatlashtirilgan |
| Backend | Node.js (Fastify) yoki Go, **PostgreSQL** | — |
| Kontent CMS | Directus yoki Strapi (headless). JSON eksport qilinib CDN'ga yuklanadi | Pedagoglar dasturchisiz ishlaydi |
| Analitika | **O'z serverida** turadigan yechim (PostHog self-host yoki Umami) | Bola maxfiyligi: uchinchi tomon reklama SDK'lari ishlatilmaydi |

### 8.4. Unumdorlik byudjeti

- **Birinchi yuklanish 1,5 MB dan oshmasin.** Bu JS, CSS va asosiy ekran grafikasi. 3G tarmog'ida 4 soniyadan kam vaqtda ochilishi kerak.
- **Har bir orol alohida paket (2–5 MB).** Paket orolga birinchi kirilganda yuklanadi, Wi-Fi'da oldindan yuklab olinadi.
- **Arzon telefonlarda 30 fps, o'rta telefonlarda 60 fps.** Ilova 150 MB dan ortiq operativ xotira ishlatmasligi kerak.
- **Sinov qurilmalari:** O'zbekistonda ommabop arzon Android telefonlar (Samsung A seriyasi, Redmi) va eski iPhone'lar.
- **Mobil internet.** Ovozlar siqilgan holda saqlanadi. Bir marta yuklangan kontent qayta yuklanmaydi.

### 8.5. Xavfsizlik va shaxsiy ma'lumotlar

- **Telegram `initData` imzosi har doim serverda tekshiriladi** (bot tokeni asosidagi HMAC-SHA256). Mijozdan kelgan ma'lumotga hech qachon ko'r-ko'rona ishonilmaydi.
- **Ma'lumotlarning minimal to'plami:** ota-onaning Telegram ID raqami, bolaning taxallusi, yosh guruhi va progressi. **Bolaning fotosurati, ovoz yozuvi, joylashuvi va kontaktlari yig'ilmaydi.**
- **Qonunchilik.** 2026-yil martidagi o'zgarishlarga ko'ra (yangiliklar asosida), shaxsiy ma'lumotlarni majburiy ravishda O'zbekiston serverlarida saqlash talabi asosan **biometrik va genetik ma'lumotlarga** qoldirilgan. Biz biometrik ma'lumot yig'maymiz. Agar kelajakda nutqni tanish qo'shilsa, u qurilmaning o'zida qayta ishlanadi va saqlanmaydi. **Ishga tushirishdan oldin yurist bilan albatta tekshiring.**
- **Maxfiylik siyosati** ota-onalar uchun oddiy o'zbek tilida, 1 sahifada yoziladi.

---

## 9. Monetizatsiya

| Model | Tavsif | Izoh |
|---|---|---|
| **1. Freemium va obuna (Telegram Stars)** | Bepul qism: 3 ta orol va har orolda 3 ta karta. Premium: hamma orollar | Telegram qoidasi bo'yicha raqamli tovarlar **faqat Stars orqali** sotiladi. ⚠️ **Xavf:** O'zbekistonda Stars sotib olish (App Store, Google Play yoki @PremiumBot orqali) Uzcard yoki Humo kartasi bor ota-onalar uchun qiyin bo'lishi mumkin. Buni **0-bosqichda 20 ta ota-ona bilan tekshirish** kerak |
| **2. B2B: bog'cha va boshlang'ich maktablar** | Litsenziya va **katta ekran rejimi** (proyektorda butun guruh bilan o'ynash), tarbiyachi uchun panel | Shartnoma asosida, Telegram'dan tashqarida, veb-versiya orqali. Daromadning barqaror manbai |
| **3. Homiylik** | Masalan, bank yoki telekom kompaniyasi "Koinot oroli"ga homiylik qiladi | Homiy **faqat ota-ona tomonida** (botda) eslatiladi. Bolaga reklama ko'rsatilmaydi |
| **4. Jismoniy mahsulotlar** | Bosma "Ensiklopediya albomi" va kartochka to'plamlari | Telegram Payments'da jismoniy tovarlar uchun mahalliy to'lov provayderlari mavjudligini tekshirish kerak. Raqamli kontentni shu yo'l bilan ochish qoidalarga to'g'ri keladimi, buni ham tekshirish kerak |
| **5. Grantlar va IT Park** | Ta'lim grantlari va IT Park rezidentligi imtiyozlari | Boshlang'ich bosqich uchun |

**Tavsiya:** dastlab mahsulot **bepul** bo'ladi va maqsad uni bozorga moslashtirish (product–market fit). Keyin **Stars obunasi sinovdan o'tkaziladi** va **3–5 ta bog'chada B2B pilot** boshlanadi.

---

## 10. Raqobat va bozordagi bo'shliq

- **Global mahsulotlar:** Khan Academy Kids (bepul, ingliz tilida), Lingokids, Tinybop (interaktiv ensiklopedik ilovalar, masalan "Inson tanasi"), Toca Boca, Sago Mini, Duolingo ABC, Kiddopia, PBS Kids. Ilhom olish uchun foydali, lekin **dizayn va kontent to'liq original bo'lishi kerak**.
- **Bizning bo'shliq** quyidagilarning birikmasida:
  1. **O'zbek tilida, sifatli ovoz bilan**.
  2. **Mahalliy madaniyat** (allomalar, obidalar, cholg'ular, tabiat) **global bilimlar** bilan birga.
  3. **Ensiklopedik keng qamrov** va qiziqishga moslashish.
  4. **O'rnatishsiz**, Telegram ichida.
  5. **Ota-ona hisoboti** u har kuni ishlatadigan messenjerda keladi.
- **0-bosqichdagi vazifa:** mahalliy raqobatchilarni xaritalash. Telegram botlar, YouTube bolalar kanallari va o'zbek tilidagi ilovalarni o'rganib, ularning kuchli va kuchsiz tomonlarini yozib chiqish.

---

## 11. MVP rejasi va yo'l xaritasi

### 0-bosqich: tadqiqot (2–3 hafta)
- Toshkentda va viloyatlarda **15 ta ota-ona bilan intervyu**: bola telefonni qanday ishlatadi, nima tashvishlantiradi, qancha to'lashga tayyor, Stars sotib olish ular uchun qanchalik oson.
- **2 ta bog'chada 10–15 bola bilan** qog'oz va Figma prototiplarini sinash. Kuzatiladigan narsa: bola nimani o'zi tushunyapti.
- 5 ta arzon telefonda Telegram WebView unumdorligini sinash.
- Nom va savdo belgisini tekshirish. Hudhud personajining eskizlarini chizish.

### 1-bosqich: MVP (8–10 hafta)
- **Jamoa (3–4 kishi):** o'yin va frontend dasturchisi, backend va bot dasturchisi, illyustrator-animator, pedagog va kontent muallifi. Bunga qo'shimcha **professional ovoz aktyori** kerak.
- **5 ta orol:** Koinot, Hayvonlar va Dinozavrlar, Mashinalar, Inson tanasi, Bayroqlar.
- **6 ta shablon:** bosib kashf qil, tanla, sudrab joylashtir, saralash, juftlar, qazish.
- **30 ta karta**, 2 ta yosh darajasi (4–5 va 6–8).
- Hudhud, ensiklopediya albomi, ota-ona darvozasi, bot (ro'yxatdan o'tish va haftalik hisobot), o'zbek tilidagi ovoz.

### 2-bosqich (3–4 oy)
- Yangi orollar: Tarix, Tillar, Texnika va kodlash, Tabiat, San'at.
- Qiziqish dvigateli va ota-ona uchun qiziqish xaritasi.
- Oila bilan ulashish, Stars obunasi sinovi, rus tili.

### 3-bosqich (6+ oy)
- Qolgan orollar, 9–11 yosh uchun "Bilimdon" darajasi.
- **B2B bog'cha rejimi**, PWA yoki native ilova, ingliz tili.
- Ota-ona tomonida AI yordamchi, masalan: "5 yoshli bolamga fotosintezni qanday tushuntiray?". **Bola tomonida erkin AI generatsiyasi bo'lmaydi**, faqat tekshirilgan kontent ishlatiladi.

### Muvaffaqiyat ko'rsatkichlari

- ⭐ **Bosh ko'rsatkich (North Star):** haftada kamida 3 kun o'ynagan **va** kamida 5 ta yangi karta o'rgangan bolalar soni. Ilovada o'tkazilgan vaqt bosh ko'rsatkich emas.
- **Qaytish (retention):** D1, D7 va D30, ota-ona akkaunti bo'yicha.
- **O'rtacha seans: 8–15 daqiqa.** Bu chegara ataylab qo'yilgan, chunki ilova sog'lom foydalanishni rag'batlantiradi.
- **Mustaqillik testi:** 4–5 yoshli bolalarning kamida 80 foizi birinchi mashg'ulotni yordamsiz boshlay olishi kerak.
- **"Asabiy bosishlar":** bola bir joyni tez-tez bosayotgan bo'lsa, bu interfeys tushunarsizligini bildiradi.
- **Ota-ona ko'rsatkichlari:** hisobotlarning ochilish foizi, ulashishlar (K-factor), NPS.

---

## 12. Xavflar va yechimlar

| Xavf | Ehtimoli | Yechim |
|---|---|---|
| Bola Telegram chatlariga o'tib ketadi | Yuqori | To'liq ekran rejimi, vertikal surishni o'chirish, yopishdan oldin tasdiq, bosh ekran ikonkasi, ota-onaga ekranni mahkamlashni o'rgatish |
| Ota-onalar "yana bir ekran vaqti" deb tashvishlanadi | Yuqori | Vaqt chegarasi, uxlash marosimi, ekrandan tashqari topshiriqlar, shaffof hisobot |
| Kontentda xato bo'ladi (ilmiy, tarixiy, tibbiy) | O'rta | Har bir karta uchun ekspert tekshiruvi (pedagog, pediatr, tarixchi, astronom). CMS'da "tasdiqlangan" degan belgi |
| Ovoz sifati past bo'ladi | O'rta | Professional ovoz aktyori. Bolalar uchun o'zbek tilidagi TTS (avtomatik ovoz) yetarli emas |
| Arzon telefonlarda ilova sekin ishlaydi | O'rta | Unumdorlik byudjeti, alohida yuklanadigan orol paketlari, 5 ta qurilmada sinov |
| Telegram Stars orqali to'lov qiyin | O'rta | B2B va homiylik zaxira variantlar sifatida. 0-bosqichda tekshirish |
| Telegram qoidalari yoki API o'zgaradi | Past–o'rta | Kod platformaga bog'liq emas, PWA zaxira variant |
| Qonunchilik o'zgaradi (16 yoshgacha cheklovlar) | O'rta | Ijtimoiy funksiyalar yo'q. Mahsulot ta'limiy sifatida joylashtiriladi. Akkaunt egasi ota-ona |
| Mazmun madaniy jihatdan nomaqbul bo'ladi | Past | Mahalliy pedagoglar kengashi, ota-onalar bilan sinov |

---

## 13. Keyingi aniq qadamlar

1. ✏️ Nom va Hudhud personajining 3 ta eskiz varianti.
2. 🗣️ Ota-onalar uchun intervyu savollari (15 ta intervyu).
3. 📱 **Koinot orolining ishlaydigan prototipi** Telegram Mini App sifatida: 3 ta karta, 2 ta o'yin, ovoz va to'liq ekran rejimi. Uni bog'chada sinab ko'rish.
4. 🎙️ Ovoz aktyorini topish va 30 ta karta matnini yozish.
5. 🧑‍🏫 Ekspertlar kengashini tuzish: pedagog va pediatr.
6. 💳 Telegram Stars orqali to'lov imkoniyatini real ota-onalar bilan sinash.

---

## 14. Yakuniy: 10 ta aniq g'oya

> 1–8 bu flagman o'yinlar, ya'ni har bir orolning "yuzi". 9 va 10 butun loyihani bir-biriga bog'laydigan mahsulot mexanikalari. MVP uchun avval **1–5, 9 va 10**.

### 1. 🚀 "Raketa ustaxonasi" (Koinot) · 4–8 yosh
- **Qanday o'ynaladi:** bola raketani 3–4 ta qismdan yig'adi: dvigatel, yoqilg'i baki va kabina. Keyin Hudhud bilan birga **10 dan 1 gacha teskari sanaydi** va raketa uchadi. Bola sayyorani tanlaydi, qo'nadi va sayyora "gapirib", o'zi haqida hikoya qiladi. Sayyorada bola sakrab ko'radi: Oyda baland sakraydi, Yupiterda zo'rg'a sakraydi.
- **Nimani o'rgatadi:** sayyoralar, tortishish kuchi, teskari sanash, raketaning qismlari.
- **Nega bola qaytadi:** har safar boshqa sayyoraga uchadi va albomga yangi sayyora stikeri qo'shiladi. 8 ta sayyorani to'liq yig'ish istagi paydo bo'ladi.

### 2. 🛂 "Dunyo pasporti" (Bayroqlar + Tillar) · 5–10 yosh
- **Qanday o'ynaladi:** bola globusni barmog'i bilan aylantiradi va Hudhud bir davlatga qo'nadi. Bola davlat **bayrog'ini to'g'ri ranglarga bo'yaydi** (ovozli topshiriq bilan). Mahalliy bola o'z tilida **"salom"** deydi. Bola davlatning obidasi va hayvoni bilan tanishadi va **pasportiga muhr** oladi.
- **Nimani o'rgatadi:** bayroqlar, davlatlar, tillar, geografiya. Avval O'zbekiston va qo'shnilar, keyin butun dunyo.
- **Nega bola qaytadi:** pasportdagi bo'sh sahifalar uni chorlaydi. Muhr yig'ish 6–10 yoshdagi kolleksiya ishtiyoqiga to'liq mos keladi.

### 3. 🦖 "Kichik paleontolog" (Dinozavrlar + Tarix) · 3–8 yosh
- **Qanday o'ynaladi:** bola barmog'i bilan qumni "cho'tkalaydi" va suyaklarni topadi. Keyin skeletni pazl kabi yig'adi. Dinozavr **jonlanib** o'kiradi va yuradi. U avtobus, uy va **bolaning o'zi** bilan bo'yi bo'yicha solishtiriladi (bola bo'yini ota-ona kiritadi). Maxsus qazish joyi bor: Qizilqumda topilgan, Amir Temur nomi bilan atalgan **Timurlengia**.
- **Nimani o'rgatadi:** dinozavrlar, o'lcham va masshtab, o'txo'r va go'shtxo'rni ajratish, mahalliy tabiat tarixi.
- **Nega bola qaytadi:** qazish juda yoqimli taktil tuyg'u beradi. Topilgan suyaklar **shaxsiy muzeyga** qo'yiladi.

### 4. 🩻 "Rentgen ko'zoynak" (Inson tanasi + Hayvonlar) · 4–8 yosh
- **Qanday o'ynaladi:** bola "rentgen oynasini" odam, mushuk, baliq yoki fil ustidan sudraydi va oyna ostida skelet, urayotgan yurak va oshqozon ko'rinadi. A'zoni bossa, u **o'zi gapirib** vazifasini aytadi: "Men yurakman, kuniga 100 000 marta uraman!". Real dunyo topshirig'i ham bor: **"10 marta sakra"**, keyin bola yuragi tezroq urayotganini o'zi sezadi.
- **Nimani o'rgatadi:** anatomiya, odam va hayvon tanasini solishtirish, harakat va sog'liq. Ko'prik: **Ibn Sino** (Tarix oroli).
- **Nega bola qaytadi:** "ko'rinmas narsani ko'rish" hissi kuchli. Har bir yangi jonzotning ichi boshqacha.

### 5. 🚦 "Shahar qutqaruvchilari" (Mashinalar + Xavfsizlik) · 3–7 yosh
- **Qanday o'ynaladi:** shahar sahnasida bola avval Hudhudga **svetofordan o'tishga** yordam beradi: qizilda kutadi, yashilda chap va o'ngga qarab o'tadi. Keyin vaziyat chiqadi, masalan uyda yong'in yoki odam kasal bo'lib qolgan. Bola kerakli mashinani tanlaydi va **raqamni teradi: 101, 102, 103, 104**. Mashina sirena chalib yetib boradi.
- **Nimani o'rgatadi:** transport turlari, yo'l qoidalari va **hayotiy muhim favqulodda raqamlar**.
- **Nega bola qaytadi:** sirena, harakat va "qahramon" roli. Ota-ona uchun aniq va real foyda bor.

### 6. 🏗️ "Qurilish maydoni" (Texnika) · 3–7 yosh
- **Qanday o'ynaladi:** bola uyni qadam-baqadam quradi. **Ekskavator** bilan chuqur qazadi, **betonaralashtirgich** bilan poydevor quyadi, **kran** bilan g'isht ko'taradi, **samosval** bilan chiqindini olib ketadi. Har bir mashinani bola o'zi boshqaradi (richagni sudrab). Oxirida bolaning uyi tayyor bo'ladi va unga Hudhud ko'chib keladi.
- **Nimani o'rgatadi:** texnika turlari va vazifalari, ishlar ketma-ketligi, sabab va natija.
- **Nega bola qaytadi:** 3–6 yoshli bolalarning qurilish texnikasiga bo'lgan katta qiziqishi. Keyingi safar boshqa bino quriladi: ko'prik, maktab, minora.

### 7. ⏳ "Vaqt mashinasi" (Tarix) · 6–10 yosh
- **Qanday o'ynaladi:** bola vaqt mashinasining dastagini buradi va boshqa davrga tushadi: dinozavrlar zamoni, qadimgi Misr, **Ulug'bek davridagi Samarqand**, 1977-yilda yangi ochilgan Toshkent metrosi. Har bir sahnada **"bu yerga to'g'ri kelmaydigan narsa"**ni topadi, masalan Registonda turgan smartfonni. Keyin bola o'sha davr allomasi bilan uchrashadi va undan topshiriq oladi: Ulug'bek bilan yulduz turkumini chizadi, Ibn Sino bilan dorivor o'simlikni topadi.
- **Nimani o'rgatadi:** davrlar ketma-ketligi, mahalliy va jahon tarixi, allomalar.
- **Nega bola qaytadi:** "Xatoni top" o'yini kulgili. Allomalar bolani **boshqa orollarga** olib boradi.

### 8. 🤖 "Robotni uyiga olib bor" (Kodlash + Tarix) · 5–9 yosh
- **Qanday o'ynaladi:** kichik robot labirintda adashib qolgan. Bola strelkalardan **buyruqlar ketma-ketligini** tuzadi (oldinga, o'ngga, oldinga) va ▶ tugmasini bosadi. Robot buyruqlarni bajaradi. Xato bo'lsa, bola tuzatadi. Keyingi bosqichlarda **takrorlash bloki** qo'shiladi. Hikoyaga ko'prik: "'Algoritm' so'zi bizning yurtdoshimiz **Al-Xorazmiy** nomidan kelib chiqqan".
- **Nimani o'rgatadi:** algoritmik fikrlash, rejalashtirish, xatoni topib tuzatish.
- **Nega bola qaytadi:** natijani darhol ko'radi ("men robotni boshqardim!"). Darajalar sekin-asta qiyinlashadi.

### 9. 📖 "Mening ensiklopediyam" va "Mening muzeyim" (butun loyihani bog'laydigan mexanika)
- **Nima bu:** bola o'rgangan har bir bilim kartasi **stiker albomiga** yopishadi. Topilgan narsalar (dinozavr suyagi, raketa maketi, pasport muhri) bolaning **shaxsiy muzeyi** zallariga qo'yiladi. Bola muzeyni ota-onasi yoki bobo-buvisiga "ekskursiya qilib" ko'rsatadi: eksponatni bosadi, o'zi esa gapirib beradi.
- **Nima beradi:** albomdagi bo'sh joylar qiziqishni yo'naltiradi. Muzeyni tushuntirish esa **"o'qituvchi effekti"**ni ishga soladi: bola boshqaga tushuntirganda bilimni yaxshiroq mustahkamlaydi.

### 10. 👨‍👩‍👧 Ota-ona boti: "Qiziqish xaritasi" va "Kechki savol" (ota-ona uchun mahsulot)
- **Nima bu:** Telegram botida ota-ona **har hafta** hisobot oladi: bola qaysi kunlari va qancha vaqt o'ynagani, nima o'rgangani va **qiziqish xaritasi** ("koinot va texnikaga qiziqyapti → planetariy va konstruktor tavsiya qilinadi"). **Har kecha** bitta savol keladi: "Bugun bolangizdan so'rang: nega Oy shaklini o'zgartiradi?". Javob ham birga beriladi. Bundan tashqari, **"Nabirangiz 5 ta sayyorani o'rgandi!"** degan kartani oilaviy chatga ulashish tugmasi bor.
- **Nima beradi:** ota-onaning ishonchi va obuna sotib olishga sabab paydo bo'ladi. Oilaviy chatlar orqali ilova **bepul tarqaladi**. Bola qobiliyatini erta aniqlash O'zbek ota-onalari uchun muhim qadriyat.

---

## 15. Yagona ilova: tuzilishi, 12 ta o'yin va ota-ona oynasi

> Talab: **bitta ilova**, **4–8 yosh**, ichida bir nechta o'yin, har biri boshqa bilimni o'rgatadi. Ota-ona uchun **alohida hisobot oynasi**.

### 15.1. Ilova tuzilishi

Ilova ikki qismdan iborat: **🧒 Bola olami** (xarita, o'yinlar, albom) va **👨‍👩‍👧 Ota-ona oynasi** (hisobot va sozlamalar, qulf bilan yopilgan).

```
[Birinchi ochilish]
  Ota-ona: bolaning ismi va yoshi (4–8)
  Bola: "Nimani yaxshi ko'rasan?" (8 ta rasmdan 1–3 tasini tanlaydi)
        ↓
[Bosh ekran: Bilim orollari xaritasi]
  ├── 12 ta orol, har biri bitta o'yin
  ├── ⭐ "Bugungi sayohat": Hudhud taklif qilgan 3 ta o'yin
  ├── 📖 Mening albomim (barcha o'yinlardagi stikerlar)
  └── 🔒 Ota-ona oynasi (faqat darvoza orqali)
```

### 15.2. Ilovadagi 12 ta o'yin

| # | O'yin | Orol | Nimani o'rgatadi | 4–5 yosh | 6–8 yosh | Ko'nikmalar |
|---|---|---|---|---|---|---|
| 1 | 🚀 **Raketa ustaxonasi** | Koinot | Sayyoralar, tortishish kuchi | 3 qism, 5 dan teskari sanash | 4 qism, 10 dan sanash, sayyoralarni tartiblash | Mantiq, sanash |
| 2 | 🛂 **Dunyo pasporti** | Bayroqlar | Bayroqlar, davlatlar, poytaxtlar | Yo'riqnoma bilan bo'yash | Bayroqni 3 soniya ko'rib, xotiradan bo'yash. Poytaxtlar | Xotira, ranglar |
| 3 | 👋 **Salom, dunyo!** | Tillar | Salomlashish, birinchi inglizcha va ruscha so'zlar | So'zni eshitib rasmni bosish (2–3 variant) | 4 variant, so'zni ovoz chiqarib takrorlash | Nutq, eshitish |
| 4 | 🦖 **Kichik paleontolog** | Dinozavrlar | Dinozavrlar, o'lcham | 3 ta suyak | 5 ta suyak va "Nima yeydi?" savoli | Mayda motorika, kuzatuvchanlik |
| 5 | 🩻 **Rentgen ko'zoynak** | Tana | A'zolar va ularning vazifasi | 3 ta a'zoni topish | 5 ta a'zo va "Qaysi a'zo bilan nafas olamiz?" | Dunyoqarash, diqqat |
| 6 | 🚦 **Shahar qutqaruvchilari** | Mashinalar | Svetofor, 101–104 raqamlari | Raqamlar yoritib ko'rsatiladi | Raqamni xotiradan terish | Xavfsizlik, xotira |
| 7 | 🏗️ **Qurilish maydoni** | Texnika | Qurilish mashinalari | Har qadamda 3 ta tanlov | Qadamlar tartibini o'zi tuzadi | Ketma-ketlik, mantiq |
| 8 | ⏳ **Vaqt mashinasi** | Tarix | Davrlar, allomalar | Ortiqcha narsani topish | Davrlarni tartiblash | Tasniflash, vaqt tushunchasi |
| 9 | 🤖 **Robotni uyiga olib bor** | Kodlash | Algoritm | 4×4 maydon, 3–4 buyruq | 5×5 maydon, takrorlash bloki | Algoritmik fikrlash |
| 10 | 🦁 **Kim qayerda yashaydi?** | Hayvonlar | Yashash muhiti, ona va bola, hayvon ovozlari | 2 ta muhit | 4 ta muhit va "Nima yeydi?" | Tasniflash |
| 11 | 🌦️ **Ob-havo sehrgari** | Tabiat | Fasllar, ob-havo, kiyinish | Hudhudni ob-havoga mos kiyintirish | Suvning tabiatda aylanishi | Sabab va natija |
| 12 | 🥁 **Cholg'ular orkestri** | Musiqa | Milliy va jahon cholg'ulari, ritm | Tovushdan cholg'uni topish | Doira ritmini takrorlash | Eshitish, ritm, xotira |

### 15.3. O'yinlarni bitta ilovaga bog'laydigan 6 ta g'oya

1. **Bitta qahramon.** Hudhud har bir o'yinda bor va kiyimi orolga moslashadi: Koinotda skafandr, Qurilishda kaska kiyadi.
2. **Bitta albom.** Barcha o'yinlardagi stikerlar bitta "Mening ensiklopediyam" albomiga yig'iladi (taxminan 100 ta stiker).
3. **"Bugungi sayohat".** Har kuni Hudhud 3 ta o'yin taklif qiladi: **bitta sevimli, bitta yangi va bitta takrorlash uchun**. Jami 10–15 daqiqa davom etadi va "uxlash marosimi" bilan tugaydi. Shu tarzda cheksiz o'ynash emas, kunlik ritm paydo bo'ladi.
4. **Ko'priklar.** O'yin tugagach, Hudhud boshqa orolga yo'l ko'rsatadi: "Bilasanmi? Ulug'bek ham yulduzlarni o'rgangan. Vaqt mashinasiga boramizmi?"
5. **Qiyinlik bolaga moslashadi.** Boshlang'ich darajani ota-ona kiritgan yosh belgilaydi. Bola ketma-ket 3 marta to'g'ri javob bersa, o'yin qiyinlashadi. 2 marta xato qilsa, osonlashadi.
6. **Hamma o'yinlarda bir xil qoidalar.** Uy tugmasi doim chap yuqorida, Hudhud doim pastda gapiradi. Bola 4 soniya hech narsa qilmasa, ko'rsatuvchi qo'l 👆 nima qilishni ko'rsatadi. G'alaba ekrani ham hamma joyda bir xil. **Bola bitta o'yinni o'rgansa, qolganlarini ham tushunadi.**

### 15.4. Ota-ona oynasi

**Kirish:** 🔒 belgisi bosilgach, ota-ona darvozasi chiqadi. Masalan, "7 × 8 = ?" kabi misolni yechish yoki 3 soniya bosib turib son kiritish kerak. Bola bu oynaga tasodifan kirib qolmaydi.

```
┌─────────────────────────────────────┐
│ ← Ota-ona oynasi              ⚙️    │
│ Aziza · 5 yosh   [Aziza] [Sardor]   │
│ Bugun: 12 / 20 daqiqa  ▓▓▓▓▓▓░░░    │
├─────────────────────────────────────┤
│ 📅 Shu hafta                        │
│   Du  Se  Ch  Pa  Ju  Sh  Ya         │
│   ▇   ▅   ▂   ▇   ▃   ·   ▆          │
│   5 kun · 64 daqiqa · 14 yangi bilim │
├─────────────────────────────────────┤
│ 🧭 Qiziqish xaritasi                │
│   🚀 Koinot      ▓▓▓▓▓▓▓▓  35%      │
│   🦖 Dinozavrlar ▓▓▓▓▓     22%      │
│   🚗 Mashinalar  ▓▓▓       14%      │
├─────────────────────────────────────┤
│ 🧠 Ko'nikmalar                      │
│   Xotira  ●●●●○    Mantiq  ●●●○○    │
│   Diqqat  ●●●●○    Nutq    ●●○○○    │
│   💪 Kuchli: ranglar, xotira         │
│   🤝 Birga mashq qiling: ketma-ketlik│
├─────────────────────────────────────┤
│ 🆕 Nimalarni o'rgandi               │
│   🪐 Saturn · 🇯🇵 Yaponiya · 🦴 Skelet │
├─────────────────────────────────────┤
│ 💬 Kechki savol                     │
│   "Nega Oyda baland sakraymiz?"     │
│   [Javobni ko'rish]   [So'radim ✓]   │
├─────────────────────────────────────┤
│ 💡 Real hayotda                     │
│   Kechqurun birga Oyni kuzating     │
└─────────────────────────────────────┘
```

**Oynadagi 8 ta blok:**

1. **Bugun.** Shu kungi vaqt va kunlik limitning qancha qismi ishlatilgani. Bugun qaysi o'yinlar o'ynalgani.
2. **Haftalik faollik.** 7 kunlik ustunli grafik va o'rtacha seans davomiyligi. Vaqt me'yordan oshsa, yumshoq ogohlantirish chiqadi.
3. **Qiziqish xaritasi.** Bola qaysi orolni o'zi tanlagani va qaysi o'yinni qayta o'ynagani foizlarda ko'rsatiladi. Masalan: "Bolangiz eng ko'p koinotga qiziqyapti".
4. **Ko'nikmalar.** Har bir o'yin ma'lum ko'nikmalarga bog'langan: xotira, mantiq, diqqat, nutq va til, sanash, mayda motorika, dunyoqarash. Hisobot **kuchli tomonlarni** va **birga mashq qilish kerak bo'lgan joylarni** ko'rsatadi. Ohang doim rag'batlantiruvchi bo'ladi, bolaga "baho" qo'yilmaydi.
5. **Nimalarni o'rgandi.** Olingan stikerlar sanasi bilan ro'yxat qilinadi. Bittasini bossangiz, kartaning ota-ona uchun yozilgan matni ochiladi.
6. **Kechki savol.** Bitta savol va uning javobi. Ota-ona bolasidan so'ragach, **"So'radim ✓"** tugmasini bosadi.
7. **Real hayotda.** Bolaning qiziqishiga mos uy faoliyati, kitob yoki boriladigan joy taklif qilinadi.
8. **Sozlamalar.** Kunlik vaqt limiti (10, 15, 20 yoki 30 daqiqa), uxlash vaqti (masalan, 20:30 dan keyin ilova ochilmaydi), yosh, **bir nechta bola profili**, ovoz, til va ma'lumotlarni o'chirish.

**Qo'shimcha g'oyalar:**

- 🎯 **Ota-ona maqsadi.** Ota-ona "Shu hafta bayroqlarni o'rgansin" deb belgilaydi va Hudhud o'sha orolni ko'proq taklif qiladi.
- 📩 **Telegram orqali haftalik xabar.** Hisobotning qisqa varianti botdan keladi, ota-ona ilovani ochmasa ham ko'radi.
- 🏅 **Oylik "rivojlanish xati".** Chiroyli rasm ko'rinishida: "Bu oy Aziza 42 ta yangi narsani o'rgandi". Uni oilaviy chatga ulashish mumkin.
- 🔐 **Maxfiylik.** Bolaning rasmi va ovozi yig'ilmaydi. Ma'lumot faqat ota-onaning qurilmasida yoki akkauntida saqlanadi.

### 15.5. Birinchi versiyaga nimalar kiradi

**6 ta o'yin:** Raketa ustaxonasi, Dunyo pasporti, Kichik paleontolog, Rentgen ko'zoynak, Shahar qutqaruvchilari va Robotni uyiga olib bor. Ularga **albom va ota-ona oynasi** qo'shiladi (1–5, 7–8-bloklar). Qolgan 6 ta o'yin va Telegram orqali keladigan haftalik xabar ikkinchi versiyaga qoladi.

---

## Manbalar

- [The 2025 Common Sense Census: Media Use by Kids Zero to Eight](https://www.commonsensemedia.org/research/the-2025-common-sense-census-media-use-by-kids-zero-to-eight) · [Matbuot relizi](https://www.commonsensemedia.org/press-releases/digital-childhood-starts-at-age-two-landmark-study-shows-evolution-of-young-childrens-media-use)
- [EdWeek: How old kids are when they get their first phone (2025)](https://www.edweek.org/leadership/how-old-kids-are-when-they-get-their-first-phone-according-to-a-new-survey/2025/07) · [The Star: Parents giving kids phones earlier than they want (2026)](https://www.thestar.com.my/tech/tech-news/2026/11/26/parents-are-giving-their-kids-phones-tablets-earlier-than-they-want-to-us-survey-finds)
- [AAP: Early adoption of smartphones associated with depression, obesity, insufficient sleep (2025)](https://www.aap.org/en/news-room/news-releases/pediatrics2/2025/early-adoption-of-smartphones-associated-with-depression-obesity-and-insufficient-sleep/)
- [WHO: To grow up healthy, children need to sit less and play more (2019)](https://www.who.int/news/item/24-04-2019-to-grow-up-healthy-children-need-to-sit-less-and-play-more)
- [AAP: Media and Young Minds](https://publications.aap.org/pediatrics/article/138/5/e20162591/60503/Media-and-Young-Minds)
- [Statistika agentligi: O'zbekistonliklarning 99,3% telefondan foydalanadi](https://stat.uz/en/press-center/news-of-committee/68714-zbekistonliklarning-99-3-foizi-telefondan-fojdalanadi-4) · [DataReportal: Digital 2025 Uzbekistan](https://datareportal.com/reports/digital-2025-uzbekistan) · [Daryo: ijtimoiy tarmoqlar so'rovi](https://daryo.uz/ru/2026/09/17/uzbekistantsy-sotsseti/)
- [Kun.uz: 16 yoshgacha ijtimoiy tarmoqlarni cheklash rejasi (2026-yil iyun)](https://kun.uz/en/news/2026/06/29/uzbekistan-looks-to-legally-restrict-social-media-for-children-under-16-b6e2df) · [Daryo: vazir izohi (2026-yil oktyabr)](https://daryo.uz/en/2026/10/25/uzbekistans-social-media-restrictions-for-children-under-16-will-not-solve-all-problems-minister-says/)
- [Daryo: Shaxsiy ma'lumotlar qonuniga o'zgartirishlar (2026-yil mart)](https://daryo.uz/en/2026/03/29/uzbekistan-amends-personal-data-law-for-domestic-storage-and-regulated-foreign-processing/) · [Kun.uz: 49 davlat ro'yxati (2026-yil avgust)](https://kun.uz/en/news/2026/08/04/uzbekistan-approves-49-countries-for-simplified-personal-data-transfers)
- [Telegram Mini Apps hujjatlari](https://core.telegram.org/bots/webapps) · [Mini Apps 2.0: full-screen, home screen va boshqalar](https://telegram.org/blog/fullscreen-miniapps-and-more) · [Telegram Stars to'lovlari](https://core.telegram.org/bots/payments-stars)
- [Open Terms Archive: Telegram yosh talabi (EI, Buyuk Britaniya, Avstraliya)](https://opentermsarchive.org/en/memos/telegram-expands-its-age-eligibility-requirement-to-australian-users/)
- [Vatavu va boshqalar: 3–6 yoshli bolalarning sensorli ekran bilan ishlashi](https://rd.springer.com/chapter/10.1007/978-3-319-22668-2_42) · [Anthony va boshqalar: bolalarning imo-ishoralari (IJHCS 2019)](https://init.cise.ufl.edu/wp-content/uploads/sites/378/2019/03/anthony-et-al-IJHCS2019-MTAGIC-final-preprint.pdf)

> ⚠️ Pew 2025 raqamlari ikkilamchi manbalar orqali olingan. Huquqiy masalalar (shaxsiy ma'lumotlar, 16 yoshgacha cheklovlar, Telegram Stars qoidalari) ishga tushirishdan oldin yurist bilan va rasmiy manbalardan qayta tekshirilishi kerak.
