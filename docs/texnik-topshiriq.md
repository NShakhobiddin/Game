# Texnik topshiriq (TZ): "Hudhud" v1.0

**Mahsulot:** 4–8 yoshli bolalar uchun ensiklopedik rivojlantiruvchi o'yinlar to'plami. Telegram Mini App ko'rinishida.
**Ishchi nom:** Hudhud (yakuniy nom keyin tasdiqlanadi).
**Hujjat versiyasi:** 1.0 · 2026-yil dekabr.
**Asos:** [konsepsiya-va-tahlil.md](konsepsiya-va-tahlil.md) va buyurtmachining savollarga bergan javoblari.
**Ijrochi:** Claude (dasturlash, kontent, testlar, joylashtirish).

---

## 1. Buyurtmachi bilan kelishilgan qarorlar

| # | Savol | Qaror | Natijasi |
|---|---|---|---|
| 1 | Birinchi versiyaning maqsadi | **Darhol ommaga chiqarish** | Ilova barqaror bo'lishi, maxfiylik siyosati va real qurilmalarda sinov talab qilinadi |
| 2 | O'yinlar soni | **Barcha 12 ta o'yin, to'liq va chuqur ishlangan** | Har bir o'yinda 3 ta qiyinlik bosqichi, bir nechta rejim, aniq hajmdagi kontent va stikerlar bo'ladi (9-bo'lim) |
| 3 | O'zbekcha ovoz | **Avval matn, keyin ovoz** | Hamma gaplar matnda va ID raqam bilan saqlanadi. Ovoz fayllari uchun joy tayyor turadi (12-bo'lim) |
| 4 | Interfeys tili | **Faqat o'zbek, lotin** | Barcha matnlar bitta lug'at faylida turadi, keyin boshqa til oson qo'shiladi |
| 5 | Ma'lumot saqlash | **Telegram buluti (CloudStorage)** | Alohida server yo'q. Ota-ona hisoboti ilova ichida hisoblanadi |
| 6 | Telegram bot | **Bot bor** | Server bo'lmagani uchun bot xabarlarga javob bermaydi. Ilova bot profilidagi tugma va menyu orqali ochiladi |
| 7 | Hosting | **GitHub Pages** | Repozitoriy ochiq (tekshirildi). Manzil: `https://nshakhobiddin.github.io/Game/` |
| 8 | Grafika | **ChatGPT va Flow'da generatsiya, Claude buni Chrome orqali bajaradi** | Buyurtmachining kompyuteri va Chrome brauzeri sessiyaga ulanishi kerak (13-bo'lim) |
| 9 | Ovozsiz reliz | **Matn bilan chiqaramiz** | Ovozsiz ham tushunarli bo'lishi uchun ko'rsatuvchi qo'l, namoyish animatsiyalari va belgilar ishlatiladi |
| 10 | To'lov | **Bepul** | To'lov moduli yo'q, reklama yo'q |
| 11 | Profillar | **Bir nechta bola profili** | Bir telefonda 4 tagacha profil, har birining alohida progressi va hisoboti |

---

## 2. Loyiha doirasi

### 2.1. v1.0 ga kiradi
- 12 ta o'yin (9-bo'lim), har biri 3 ta qiyinlik bosqichi bilan.
- Ro'yxatdan o'tish, bolalar profillari va "Kim o'ynaydi?" ekrani.
- Bilim orollari xaritasi va "Bugungi sayohat".
- "Mening ensiklopediyam" albomi (taxminan 140 ta stiker-karta).
- **Ota-ona oynasi**: hisobot va sozlamalar, darvoza bilan himoyalangan.
- Vaqt nazorati: kunlik limit, uxlash vaqti, harakat tanaffusi.
- Telegram integratsiyasi va brauzerda sinash rejimi.
- Telegram CloudStorage'da saqlash va telefonda zaxira nusxa.
- GitHub Pages'ga avtomatik joylashtirish (CI).
- Maxfiylik siyosati sahifasi va BotFather sozlash yo'riqnomasi.
- Unit va E2E testlar.

### 2.2. v1.0 ga kirmaydi (keyingi versiyalar, 20-bo'lim)
O'zbekcha ovoz (fayllar uchun joy tayyor turadi) · server va botdan haftalik xabar · to'lov · rus va ingliz interfeysi · shaxsiy muzey (3D yoki zal ko'rinishi) · bog'cha rejimi · foydalanish statistikasi (server bo'lmagani uchun).

---

## 3. Foydalanuvchilar va asosiy ssenariylar

| Rol | Kim | Nima qiladi |
|---|---|---|
| **Bola** | 4–8 yosh, ko'pincha o'qiy olmaydi | Xaritadan orol tanlaydi, o'ynaydi, stiker yig'adi |
| **Ota-ona** | Telegram akkaunt egasi | Profil yaratadi, limit qo'yadi, hisobotni ko'radi |

**Ssenariy A: birinchi ochilish.** Ota-ona botdagi "O'ynash" tugmasini bosadi. Xush kelibsiz ekrani chiqadi. Ota-ona bolaning ismi, yoshi va avatarini kiritadi va kunlik limitni tanlaydi (standart 20 daqiqa). Keyin telefonni bolaga beradi. Hudhud bola bilan salomlashadi va "Nimani yaxshi ko'rasan?" deb so'raydi (8 ta rasmdan 1–3 tasi). Bola xarita bilan qisqa tanishadi.

**Ssenariy B: odatiy kun.** Ilova ochiladi. Profil bir nechta bo'lsa, "Kim o'ynaydi?" ekrani chiqadi. Keyin xarita ochiladi, unda "Bugungi sayohat"ning 3 ta o'yini ko'rinadi. Bola o'ynab stiker oladi. Limit tugaganda Hudhud "uxlashga" ketadi.

**Ssenariy C: ota-ona hisobotni ko'radi.** Ota-ona 🔒 belgisini yoki Telegram menyusidagi "Sozlamalar" bandini bosadi. Darvozadan o'tgach ota-ona oynasi ochiladi va u profilni tanlab hisobotni ko'radi.

---

## 4. Texnologiyalar va arxitektura

| Qatlam | Tanlov | Sabab |
|---|---|---|
| Yig'uvchi (build) | **Vite** | Tez, chunklarga bo'lishni qo'llaydi |
| Til | **TypeScript (strict)** | Xatolar kamroq bo'ladi |
| UI | **Preact** + Preact Signals | 4 KB, React bilan bir xil yozuv |
| O'yin sahnalari | **DOM, SVG va Canvas 2D** (qazish o'yini uchun). Pointer Events | Og'ir o'yin dvigateli shart emas, ilova yengil qoladi |
| Animatsiya | CSS transform va opacity, Web Animations API | Arzon telefonlarda ham silliq ishlaydi |
| Tovush | **Web Audio API**: effektlar sintez qilinadi va audio fayllar ijro etiladi | Effektlar uchun fayl kerak emas |
| Testlar | **Vitest** (unit), **Playwright** (E2E) | — |
| CI/CD | **GitHub Actions**: build, test, keyin GitHub Pages'ga deploy | — |
| Shrift | **Nunito** (OFL litsenziyasi), o'z serverimizdan beriladi | Tashqi so'rov yo'q. `ʻ` (U+02BB) belgisi borligini tekshirish kerak, bo'lmasa tizim shrifti ishlatiladi |

### 4.1. Papkalar tuzilishi

```
/
├── index.html
├── privacy.html                 # maxfiylik siyosati
├── public/
│   ├── img/                     # optimallashtirilgan rasmlar (WebP)
│   ├── audio/uz/                # o'zbekcha ovoz fayllari (keyin), manifest.json
│   ├── audio/lang/              # salomlashish o'yini uchun xorijiy so'zlar
│   └── fonts/
├── assets/manifest.json         # rasmlar ro'yxati: ID, prompt, o'lcham, holat
├── src/
│   ├── main.tsx                 # ishga tushirish
│   ├── app.tsx                  # ekranlar orasida o'tish (router)
│   ├── platform/telegram.ts     # Telegram WebApp o'rami
│   ├── platform/storage.ts      # CloudStorage + localStorage, sinxronlash
│   ├── platform/audio.ts        # effektlar sintezi, say(lineId), ovoz fayllari
│   ├── platform/haptics.ts
│   ├── core/profiles.ts         # profillar
│   ├── core/progress.ts         # stikerlar, o'yin holati
│   ├── core/stats.ts            # kunlik statistika, ko'nikmalar, qiziqish
│   ├── core/difficulty.ts       # moslashuvchan qiyinlik
│   ├── core/journey.ts          # "Bugungi sayohat"
│   ├── core/timeguard.ts        # limit, uxlash vaqti, tanaffus
│   ├── content/lines.uz.ts      # barcha gaplar (ID bilan)
│   ├── content/stickers.ts      # bilim kartalari
│   ├── content/islands.ts       # orollar va o'yinlar ro'yxati
│   ├── content/<o'yin>/*.ts     # har bir o'yin kontenti
│   ├── ui/                      # Button, Bubble, Hudhud, HintHand, GameShell, Celebration...
│   ├── screens/                 # Welcome, ProfileSetup, WhoPlays, Map, Album, Sleep, Gate, Parent/*
│   └── games/<o'yin>/           # 12 ta o'yin, har biri alohida yuklanadi
├── tests/unit, tests/e2e
├── .github/workflows/deploy.yml
└── docs/
```

### 4.2. Asosiy tamoyillar
- Har bir o'yin **alohida chunk** bo'ladi (`import()`). Orolga kirilganda yuklanadi.
- O'yinlar yadro bilan faqat **GameShell API** orqali ishlaydi: `say()`, `award(stickerId)`, `report(event)`, `difficulty`, `finish()`. Shunda yangi o'yin qo'shish oson bo'ladi.
- Kontent (faktlar, so'zlar, davlatlar) kod emas, **ma'lumot** sifatida saqlanadi (`src/content`). Har bir faktda manba va `reviewed` belgisi bor.

---

## 5. Telegram integratsiyasi

| Funksiya | Qachon ishlatiladi | Telegram versiyasi | Zaxira yo'l |
|---|---|---|---|
| `ready()`, `expand()` | Ishga tushganda | barcha | — |
| `requestFullscreen()` | Ishga tushganda | 8.0+ | Faqat `expand()` |
| `lockOrientation()` | Portret holatni qulflash uchun | 8.0+ | CSS orqali, landshaft holatida "telefonni buring" ekrani |
| `disableVerticalSwipes()` | Pastga surib yopilmasligi uchun | 7.7+ | — |
| `enableClosingConfirmation()` | Doim | 6.2+ | — |
| `BackButton` | O'yindan xaritaga, ota-ona oynasidan xaritaga qaytish | 6.1+ | Ekrandagi 🏠 tugmasi |
| `SettingsButton` | Ota-ona darvozasini ochish | 7.0+ | Xaritadagi 🔒 belgisi |
| `HapticFeedback` | Bosish va to'g'ri yoki noto'g'ri javobda | 6.1+ | `navigator.vibrate` |
| `CloudStorage` | Ma'lumot saqlash | 6.9+ | localStorage |
| `addToHomeScreen()` | Ro'yxatdan o'tish oxirida taklif qilinadi | 8.0+ | Ko'rsatilmaydi |
| `activated` / `deactivated` hodisalari | Ilova yig'ilganda ovoz va taymer to'xtaydi | 8.0+ | `visibilitychange` |
| Safe area CSS o'zgaruvchilari | To'liq ekranda chekkalar | 8.0+ | `env(safe-area-inset-*)` |
| `setHeaderColor`, `setBackgroundColor` | Mavzu ranglari | 6.1+ | — |
| `openTelegramLink('https://t.me/share/url?...')` | Ota-ona hisobotni ulashganda (faqat ota-ona oynasida) | barcha | — |

- `telegram-web-app.js` skripti URL'da `tgWebAppData` bo'lsagina yuklanadi. Aks holda ilova **brauzer rejimida** ishlaydi: ma'lumot localStorage'da saqlanadi va tepada "Telegram'da oching" degan kichik yozuv chiqadi.
- Ilovaning ranglari Telegram mavzusiga bog'liq emas, doim bir xil yorqin bolalar mavzusi ishlatiladi.

---

## 6. Ma'lumotlar modeli va saqlash

**CloudStorage cheklovlari:** bitta foydalanuvchiga 1024 ta kalit. Kalit 1–128 belgi (`A-Z a-z 0-9 _ -`), qiymat 4096 belgigacha.

| Kalit | Mazmuni | Hajmi |
|---|---|---|
| `m` | `{v, profiles:[{id,name,age,avatar,created}], active, sound, u}` | < 1 KB |
| `p_{id}_s` | Profil sozlamalari: `{limitMin, bedtime:{from,to}\|null, goal:{island,until}\|null, u}` | < 0.5 KB |
| `p_{id}_k` | Stikerlar: `"stickerId:kun,..."` ko'rinishida (kun = 2026-01-01 dan beri o'tgan kunlar). 4 KB dan oshsa, `_k2` ga bo'linadi | ~2–3 KB |
| `p_{id}_g` | O'yin holati: `{gameId:{lvl, streak, unlocked..}}` | < 3 KB |
| `p_{id}_d_{kun}` | Kunlik statistika: `{t:{gameId:soniya}, o:{island:tanlovlar}, r:{gameId:qayta}, sk:{skill:[birinchi_urinishda_to'g'ri, urinishlar]}, n:[yangi stikerlar]}` | < 2 KB |
| `p_{id}_q` | Kechki savollar: `{asked:[id], done:[id]}` | < 1 KB |
| `p_{id}_i` | Boshlang'ich qiziqishlar (ro'yxatdan o'tishda tanlangan) | < 0.2 KB |

- Kunlik yozuvlar **60 kun** saqlanadi, eskilari o'chiriladi. Jami taxminan 4 × 66 + 1 ≈ 265 ta kalit, bu 1024 dan ancha kam.
- **Yozish tartibi:** avval darhol localStorage'ga yoziladi. CloudStorage'ga 3 soniya kechikish bilan, shuningdek `deactivated` va `visibilitychange` hodisalarida yoziladi.
- **Yuklash:** ikkalasi o'qiladi va `u` (oxirgi o'zgartirish vaqti) yangiroq bo'lgani olinadi.
- Ma'lumotlar sxemasi versiyalanadi (`v`), yangi versiyaga o'tkazish funksiyalari bo'ladi.
- **Bolaning rasmi, ovozi, joylashuvi va kontaktlari yig'ilmaydi.** Bola ismi faqat ota-ona qurilmasida va uning Telegram bulutida saqlanadi.

---

## 7. Ekranlar

### 7.1. Xush kelibsiz va profil sozlash (ota-ona uchun)
- Qisqa matn: "Bu ilova 4–8 yoshli bolalar uchun. Avval bir daqiqada sozlab oling."
- **Profil:** ism (20 belgigacha), yosh (4, 5, 6, 7, 8 tugmalari), avatar (8 ta hayvondan biri).
- **Kunlik limit:** 10, 15, **20**, 30, 45 daqiqa yoki cheklovsiz.
- Telegram 8.0+ bo'lsa, **"Bosh ekranga qo'shish"** taklif qilinadi.
- Ekran chetlarini qulflash bo'yicha maslahat: Android'da "Ekranni mahkamlash", iPhone'da "Yo'naltirilgan kirish". 3 qadamli qisqa yo'riqnoma bilan.

### 7.2. Qiziqishni tanlash (bola uchun)
- Hudhud "Nimani yaxshi ko'rasan?" deb so'raydi. 8 ta katta rasm bor: raketa, bayroq, dinozavr, yurak, mashina, kran, qal'a, sher.
- Bola 1–3 tasini tanlaydi va "Tayyor ✓" tugmasini bosadi. Tanlangan har bir mavzu qiziqish hisobiga boshlang'ich +5 ball beradi.

### 7.3. "Kim o'ynaydi?"
- Profil bir nechta bo'lsa, ilova ochilganda chiqadi. Avatarlar katta qilib ko'rsatiladi. Bu ekranda darvoza yo'q.

### 7.4. Bilim orollari xaritasi (bosh ekran)
- Vertikal aylantiriladigan dengiz xaritasi va unda **12 ta orol**. Har bir orol yonida nomi va progress halqasi bor (masalan, 3/10 stiker).
- Bola hali kirmagan orol ustida yengil tuman turadi, lekin orolni bosish mumkin. **Hech narsa qulflanmagan.**
- Tepada **⭐ Bugungi sayohat** paneli bor: 3 ta o'yin belgisi va bajarilganlariga ✓ belgisi.
- Eng ko'p tavsiya qilinadigan orolda "Hudhud tavsiyasi" nishoni bor.
- Pastki panelda **📖 Albom** tugmasi, yuqori o'ng burchakda **🔒** (ota-ona) belgisi.
- Hudhud markazda turadi, bosilsa salomlashadi yoki maslahat beradi.

### 7.5. "Mening ensiklopediyam" albomi
- Har bir orol uchun alohida bo'lim va to'r ko'rinishidagi stikerlar. Olinmagan stiker kulrang siluet bo'lib turadi.
- Olingan stiker bosilsa, **bilim kartasi** ochiladi: katta rasm, nomi, yoshga mos fakt, 6–8 yosh uchun "Bilasanmi?" va **ko'prik tugmasi** (boshqa orolga yo'l).

### 7.6. Uxlash ekrani
- Kunlik limit tugaganda yoki uxlash vaqti kelganda chiqadi. Hudhud uyasida uxlab yotadi va ekranda "Bugun N ta yangi narsa o'rganding!" degan yozuv chiqadi. Ertangi kun uchun real topshiriq beriladi.
- Ota-ona darvozadan o'tib **+10 daqiqa** qo'sha oladi.

### 7.7. Ota-ona darvozasi
- "Ota-onalar uchun" sarlavhasi va `a × b = ?` misoli, bunda a va b 6 dan 9 gacha. Javob raqamli klaviaturada kiritiladi.
- 3 marta noto'g'ri javob berilsa, darvoza 30 soniyaga qulflanadi. Har safar yangi misol chiqadi.

### 7.8. Ota-ona oynasi
10-bo'limda batafsil yozilgan.

---

## 8. Barcha o'yinlar uchun umumiy qoidalar

### 8.1. GameShell (har bir o'yinning qobig'i)
- **Yuqori chapda 🏠 tugmasi** (72×72 px) xaritaga qaytaradi. Yuqori o'ngda o'yinning progress nuqtalari turadi.
- **Pastda Hudhudning gap pufagi.** Matn kamida 22 px, eng ko'pi 2 qator. Ovoz fayli bo'lsa 🔊 belgisi chiqadi.
- **Ko'rsatuvchi qo'l 👆.** Bola 4 soniya hech narsa qilmasa, qo'l kerakli harakatni ko'rsatadi: qayerni bosish yoki nimani qayerga sudrash kerak.
- **G'alaba ekrani** hamma o'yinda bir xil: konfetti, stiker albomga "uchib" ketadi va ikkita katta tugma chiqadi: **"Yana"** va **"Xarita"**.
- **Ko'prik.** G'alabadan keyin, ba'zan, Hudhud boshqa orolni taklif qiladi.

### 8.2. Teginish va javob qoidalari
- Teginish nishoni kamida **64×64 px**, oraliq kamida 16 px. Ekran chetidan 24 px ichkarida.
- Faqat **bosish** va **bitta barmoq bilan sudrash** ishlatiladi. Ikki marta bosish, chimdish, uzoq bosib turish va ikki barmoqli harakatlar yo'q.
- Sudrab qo'yishda nishonga 48 px yaqinlashsa, element o'z joyiga "yopishadi". Noto'g'ri joyga qo'yilsa, element yumshoq qaytadi va Hudhud maslahat beradi.
- **Javob 100 ms ichida keladi:** tovush, tebranish va animatsiya.
- **Xatoga jazo yo'q.** 2 ta noto'g'ri urinishdan keyin to'g'ri javob yorishadi. "O'yin tugadi" ekrani yo'q.
- Har bir o'yin portret holatida 360×640 px va undan katta ekranlarda ishlaydi.

### 8.3. Qiyinlik
- Har bir o'yinda 3 ta bosqich bor: **Oson** (taxminan 4 yosh), **O'rta** (5–6 yosh) va **Qiyin** (7–8 yosh).
- Boshlang'ich bosqich yoshga qarab tanlanadi: 4 yoshga Oson, 5–6 yoshga O'rta, 7–8 yoshga Qiyin.
- Bola ketma-ket 3 marta birinchi urinishda to'g'ri javob bersa, bir bosqich yuqoriga ko'tariladi. 2 marta ketma-ket xato qilsa, pastga tushadi. Har bir o'yinning bosqichi alohida saqlanadi.

### 8.4. Stikerlar va hodisalar
- `award(stickerId)` bir marta ishlaydi. Takror o'ynalganda stiker qayta berilmaydi, lekin "yana o'ynadi" deb hisoblanadi.
- `report({game, skill, firstTry: bool})` ko'nikmalar statistikasiga yoziladi.
- O'yin vaqti faqat ilova faol bo'lganda hisoblanadi: 30 soniya hech narsa qilinmasa, taymer to'xtaydi.

### 8.5. Ko'nikmalar (ota-ona hisoboti uchun)
`xotira` · `mantiq` · `diqqat` · `til` · `sanash` · `motorika` · `dunyoqarash`

### 8.6. Ovozsiz tushunarlilik (matn bilan reliz)
- Har bir topshiriq **ko'rsatuvchi qo'l animatsiyasi** yoki **bir martalik namoyish** bilan boshlanadi. Masalan, Hudhud birinchi qismni o'zi joyiga qo'yib ko'rsatadi.
- Tugmalarda matn emas, **belgi** bo'ladi: ▶, 🏠, ✓, ↺.
- Ro'yxatdan o'tishda ota-onaga maslahat: "4–5 yoshli bolaga birinchi 2–3 marta yonida o'tirib, Hudhudning gaplarini o'qib bering."

---

## 9. O'yinlar spetsifikatsiyasi

> Har bir o'yin uchun quyidagilar ko'rsatilgan: orol, rejimlar, qiyinlik bosqichlari, kontent hajmi, stikerlar, ko'nikmalar va qabul mezonlari.
> Grafika belgilari: **[SVG]** kodda chiziladi (aniq shakl va bosiladigan hududlar kerak bo'lgan joylar), **[AI]** ChatGPT yoki Flow'da yaratiladi.

### O1. 🚀 Raketa ustaxonasi (Koinot oroli)
**Rejimlar:**
1. **Yig'ish.** Raketa qismlarini kontur ustiga sudrash. Oson: 3 qism (kabina, bak, dvigatel). O'rta: 4 qism (yana qanotlar). Qiyin: 5 qism va yoqilg'i quyish (yoqilg'ini chiziqqacha sudrash).
2. **Teskari sanash.** Oson: 5 dan 1 gacha, ritm bilan bosiladi. O'rta: 10 dan 1 gacha. Qiyin: sonlar ekranda aralash turadi, keyingi sonni topib bosish kerak.
3. **Uchish va manzil tanlash.** 10 ta manzil: 8 ta sayyora, Oy va Quyosh. Quyoshga qo'nib bo'lmaydi va Hudhud buni tushuntiradi.
4. **Qo'nish.** Oson rejimda avtomatik. O'rta va Qiyin rejimda "tormoz" tugmasini bosib turib, raketani sekin qo'ndirish kerak.
5. **Sayyorada.** Sayyora o'zi haqida "gapiradi" (2 darajali fakt). **Sakrash sinovi:** sakrash balandligi tortishish kuchiga teskari proporsional. Nisbiy tortishish: Merkuriy 0,38 · Venera 0,9 · Yer 1 · Oy 0,17 · Mars 0,38 · Yupiter 2,5 · Saturn 1,07 · Uran 0,89 · Neptun 1,14.
6. **Viktorina** (Qiyin, kamida 4 manzil ochilgandan keyin): sayyoralarni Quyoshdan boshlab tartiblash, "Eng katta sayyorani top", "Halqali sayyora qaysi?"

**Stikerlar (10):** Merkuriy, Venera, Yer, Mars, Yupiter, Saturn, Uran, Neptun, Oy, Quyosh.
**Ko'nikmalar:** sanash, mantiq, motorika, dunyoqarash.
**Grafika:** sayyoralar va raketa qismlari [AI], orbitalar va konturlar [SVG].
**Qabul mezoni:** 10 ta manzil va 3 ta bosqich ishlaydi. Sakrash balandligi tortishish kuchiga mos. Viktorina to'g'ri tartibni tekshiradi.

### O2. 🛂 Dunyo pasporti (Bayroqlar oroli)
**16 ta davlat** (shu tartibda ochiladi): O'zbekiston, Qozog'iston, Qirg'iziston, Tojikiston, Turkmaniston, Turkiya, Rossiya, Xitoy, Yaponiya, Hindiston, Misr, Fransiya, Germaniya, Italiya, Braziliya, AQSh.
Har bir davlat uchun: bayroq [SVG, bo'yaladigan hududlar bilan], poytaxt, salomlashish (matn va o'qilishi), obida yoki hayvon [AI], 2 darajali fakt.

**Rejimlar:**
1. **Globus.** Bola globusni aylantiradi va Hudhud navbatdagi davlatga qo'nadi.
2. **Bayroqni bo'ya.** Oson: kerakli hudud yoritiladi, rang nomi aytiladi, palitrada kerakli ranglar va 1 ta ortiqcha rang. O'rta: palitrada 2 ta ortiqcha rang. Qiyin: namuna 3 soniya ko'rsatiladi, keyin bayroq xotiradan bo'yaladi.
3. **Salomlashish.** O'sha davlatdan bir bola salom beradi (matn, ovoz fayli bo'lsa ovoz ham).
4. **Pasport muhri.** Bola muhrni bosadi va animatsiya chiqadi.
5. **Bayroq juftlari** (xotira o'yini): Oson 4 karta, O'rta 6 karta, Qiyin 8 karta.
6. **Bayroq detektivi** (O'rta va Qiyin): "Yulduzi bor bayroqlarni top", "Oyi bor bayroqni top".
7. **Poytaxt poyezdi** (Qiyin): davlatni poytaxti bilan juftlash.

**Stikerlar (16):** har bir davlat uchun bittadan.
**Ko'nikmalar:** xotira, diqqat, dunyoqarash.
**Muhim:** bayroqlar faqat SVG'da chiziladi (AI rasmlar bayroqlarni buzadi). Rangni bilish rang ko'rligi bor bolalar uchun ham oson bo'lishi kerak: rang nomi yoziladi va palitra idishida belgi bo'ladi. Bahsli hududlar ko'rsatilmaydi.
**Qabul mezoni:** 16 ta bayroq rasmiy ranglar va oddiylashtirilgan shakllarda. Barcha rejimlar 3 bosqichda ishlaydi.

### O3. 👋 Salom, dunyo! (Tillar oroli)
**Rejimlar:**
1. **Salomlashish sayohati.** 12 til: o'zbek, rus, ingliz, turk, koreys, xitoy, yapon, arab, hind, fransuz, nemis, ispan. Har bir tilda bola qahramon salom beradi.
2. **So'z ovchisi.** Ingliz va rus tillari, 6 mavzu: ranglar (8 so'z), sonlar 1–10 (10), hayvonlar (8), mevalar (8), oila (6), tana (8). Bola so'zni eshitib, mos rasmni bosadi. Oson: 2 variant, O'rta: 3, Qiyin: 4 va teskari rejim (rasmni ko'rib, yozilgan so'zni tanlash).
3. **"Xo'roz qanday qichqiradi?"** 5 ta hayvon tovushining turli tillarda qanday yozilishi (kontent tekshiruvdan o'tishi shart).
4. **Sanoq qo'shig'i.** Rus va ingliz tilida 1 dan 10 gacha sanash.

**Ovoz:** bu o'yinda xorijiy so'zlarning ovozi **zarur**. v1.0 da ochiq kodli neyron TTS (Piper) yoki brauzerdagi `speechSynthesis` ishlatiladi. Fayllar `public/audio/lang/` papkasida turadi. Ovoz bo'lmasa, "So'z ovchisi" yozilgan so'z bilan ishlaydi (6–8 yosh uchun) va bu haqda ota-ona oynasida ogohlantirish chiqadi.
**Stikerlar (18):** 12 ta til va 6 ta mavzu.
**Ko'nikmalar:** til, xotira, diqqat.
**Qabul mezoni:** 100 ga yaqin so'z (2 til × 50) rasmlari bilan. 12 ta salomlashish. Ovozli rejim xorijiy ovoz fayllari mavjud qurilmalarda ishlaydi.

### O4. 🦖 Kichik paleontolog (Dinozavrlar oroli)
**8 ta jonzot:** Tirannozavr, Triseratops, Stegozavr, Braxiozavr, **Timurlengia** (Qizilqum), Velotsiraptor, Ankilozavr, Pteranodon. Pteranodon kartasida "dinozavr emas, uchuvchi kaltakesak" degan fakt bor.

**Rejimlar:**
1. **Qazish.** Barmoq bilan qumni tozalash (Canvas, ochilgan maydon foizini hisoblash). Oson: 3 ta katta suyak. O'rta: 4 ta. Qiyin: 5 ta suyak va qattiq toshlar (avval bolg'a bilan 3 marta urish kerak).
2. **Yig'ish.** Suyaklarni skelet konturiga sudrash.
3. **Jonlantirish.** Dinozavr "tiriladi" va animatsiya ijro etiladi.
4. **Kattalikni solishtirish.** Dinozavr avtobus (12 m) va bolaning taxminiy bo'yi bilan solishtiriladi. Bo'y yoshga qarab olinadi: 4 yoshda taxminan 1,03 m, 8 yoshda 1,28 m.
5. **"Nima yeydi?"** (O'rta va Qiyin): tishlariga qarab o'txo'r yoki go'shtxo'r ekanini aniqlash.

**Stikerlar (8).** **Ko'nikmalar:** motorika, diqqat, mantiq, dunyoqarash.
**Grafika:** jonlangan dinozavrlar [AI], fotoalbom bo'laklari va konturlar [SVG], qum va tosh teksturasi [AI].
**Qabul mezoni:** qazish 60 fps ga yaqin tezlikda ishlaydi. Ochilgan maydon to'g'ri hisoblanadi (suyak 55% ochilganda topilgan deb hisoblanadi). 8 ta jonzotning hammasi qo'shilgan.

### O5. 🩻 Rentgen ko'zoynak (Tana oroli)
**Sub'yektlar:** Odam (miya, yurak, o'pka, oshqozon, ichaklar, skelet) · Baliq (jabra, umurtqa) · Qush (ichi bo'sh yengil suyaklar) · Toshbaqa (kosa umurtqaga qo'shilgan) · Mushuk (skelet).

**Rejimlar:**
1. **Erkin kashf qilish.** "Rentgen oynasi"ni sudrash (SVG clipPath). Oyna ostida turgan a'zo bosilsa, o'z vazifasini o'zi aytadi.
2. **"...ni top"** topshiriqlari. Oson: 3 ta a'zo. O'rta: 5 ta. Qiyin: 6 ta va savollar ("Qaysi a'zo bilan nafas olamiz?").
3. **Harakat topshirig'i.** "10 marta sakra" (bola sakragan sari "Sakradim" tugmasini bosadi). Keyin yurak urishi animatsiyasi va tovushi tezlashadi.
4. **5 sezgi.** Tovush, hid, ta'm, ko'rish va teginish tegishli a'zoga bog'lanadi. Oson: 2 variant, O'rta: 3, Qiyin: 5.
5. **Sog'lom odatlar.** 2 daqiqalik tish tozalash taymeri va 20 soniyalik qo'l yuvish taymeri (real hayotda bajariladi).

**Stikerlar (12):** 6 ta a'zo, 4 ta hayvon va "5 sezgi".
**Ko'nikmalar:** dunyoqarash, diqqat, motorika.
**Madaniy talab:** tasvirlar sxematik, intim a'zolar, qon va jarohatlar yo'q.
**Grafika:** a'zolar va skelet [SVG, bosiladigan hududlar bilan], bola va hayvonlarning tashqi ko'rinishi [AI].

### O6. 🚦 Shahar qutqaruvchilari (Mashinalar oroli)
**Rejimlar:**
1. **Svetofor.** Hudhudni 3 marta yo'ldan o'tkazish. Qizilda "O'tish" bosilsa, Hudhud to'xtab tushuntiradi. Qiyin rejimda o'tishdan oldin chap va o'ngga qarash tugmalari bosiladi.
2. **Favqulodda vaziyatlar.** 8 ta ssenariy (har bir raqamga 2 tadan): **101** yong'in, **102** politsiya, **103** tez yordam, **104** gaz. Avval kerakli mashinani tanlash (Oson: 2 variant, O'rta: 3, Qiyin: 4). Keyin raqamni terish: Oson rejimda raqamlar yoritiladi, O'rtada faqat birinchi raqam, Qiyinda xotiradan. Oxirida mashina sirena chalib yo'lga chiqadi.
3. **Ovozidan top.** 3 xil sirena (Web Audio'da sintez qilinadi).
4. **Yo'l belgilari** (O'rta va Qiyin): piyodalar o'tish joyi, to'xtash taqiqlangan, ehtiyot bo'ling bolalar, svetofor, velosiped yo'lagi.

**Stikerlar (10):** 4 ta xizmat, svetofor va 5 ta belgi.
**Ko'nikmalar:** xotira, diqqat, dunyoqarash.
**Qabul mezoni:** raqamlar O'zbekiston uchun to'g'ri (101–104). Ota-ona oynasida qo'shimcha eslatma bor: "Bolangiz bilan uy manzilini ham yodlang."

### O7. 🏗️ Qurilish maydoni (Texnika oroli)
**Loyihalar:**
- **Uy** (5 qadam): ekskavator qazadi, samosval tuproqni olib ketadi, betonaralashtirgich poydevor quyadi, kran g'ishtlarni ko'taradi, kran tomni qo'yadi.
- **Yo'l** (3 qadam): buldozer tekislaydi, samosval shag'al to'kadi, katok asfaltni zichlaydi.
- **Ko'prik** (4 qadam): kran ustunlarni qo'yadi, betonaralashtirgich quyadi, kran to'sinlarni qo'yadi, yuk mashinasi sinab ko'radi.

**Rejimlar:** har bir qadamda mashinani tanlash (Oson: 2 variant, O'rta: 3). Qiyin rejimda **avval qadamlar kartochkalarini tartiblash**, keyin bajarish. Har bir mashinaning harakati interaktiv: richag sudraladi, tugma bosib turiladi.

**Stikerlar (10):** 7 ta mashina (ekskavator, samosval, buldozer, betonaralashtirgich, kran, katok, yuk mashinasi) va 3 ta loyiha.
**Ko'nikmalar:** mantiq (ketma-ketlik), motorika, dunyoqarash.
**Grafika:** mashinalar [AI, qo'zg'aluvchi qismlar alohida qatlamlarda], sahna [AI].

### O8. ⏳ Vaqt mashinasi (Tarix oroli)
**7 ta davr:** Dinozavrlar · G'or odamlari · Qadimgi Misr · Al-Xorazmiy (taxminan 1200 yil oldin) · Ibn Sino davridagi Buxoro (taxminan 1000 yil oldin) · Ulug'bek davridagi Samarqand (taxminan 600 yil oldin) · Bobomning bolaligi (taxminan 50 yil oldin).

**Rejimlar:**
1. **Ortiqcha narsani top.** Har bir davrda 2 ta sahna. Oson: 4 ta narsa, ulardan 1 tasi ortiqcha. O'rta: 6 ta narsa, 1 tasi ortiqcha. Qiyin: 8 ta narsa, 2 tasi ortiqcha. Noto'g'ri narsa bosilsa, u o'zini tanishtiradi.
2. **Alloma topshirig'i:**
   - Al-Xorazmiy: oddiy hisob, masalan "3 tuya + 2 tuya".
   - Ibn Sino: sog'lom odatlarni tanlash.
   - Ulug'bek: yulduzlarni sanash.
   - Bobom: real topshiriq, "Bobong yoki buvingdan so'ra".
3. **Vaqt chizig'i** (O'rta va Qiyin): 3, 5 yoki 7 ta davrni qadimiydan yangisiga tartiblash.

**Stikerlar (10):** 7 ta davr va 3 ta alloma.
**Ko'nikmalar:** diqqat, mantiq, sanash, dunyoqarash.
**Talab:** urush va zo'ravonlik yo'q. Allomalarning yuzlari realistik portret emas, uslublashtirilgan bo'ladi.

### O9. 🤖 Robotni uyiga olib bor (Kodlash oroli)
**24 ta daraja:**
- Oson (8 ta): 4×4 maydon, 3 tagacha buyruq, oxirgi darajalarda to'siqlar.
- O'rta (8 ta): 5×5 maydon, 6 tagacha buyruq, to'siqlar va yig'iladigan ⭐.
- Qiyin (8 ta): 5×5 yoki 6×6 maydon, **takrorlash bloki** (×2, ×3) va buyruqlar soniga cheklov.

**Buyruqlar:** ⬆️ ⬇️ ⬅️ ➡️ (ekranga nisbatan yo'nalish, burilish yo'q). Buyruq bosilsa o'chiriladi. ▶ tugmasi bajarishni boshlaydi, ↺ qayta boshlaydi.
**Xatoni tuzatish:** robot to'siqqa urilsa to'xtaydi, xato buyruq qizil bilan belgilanadi. Bola uni to'g'rilab qayta urinadi.
**Stikerlar (4):** Algoritm (Al-Xorazmiy bilan bog'liq), Robot, Takrorlash, Xatoni tuzatish.
**Ko'nikmalar:** mantiq, diqqat, sanash.
**Qabul mezoni:** 24 ta darajaning har biri yechilishi avtomatik test bilan tekshiriladi.

### O10. 🦁 Kim qayerda yashaydi? (Hayvonlar oroli)
**6 ta muhit:** ferma, o'rmon, cho'l, okean, qutb, tog'. **30 ta hayvon**, har bir muhitda 5 tadan. O'zbekiston hayvonlari ham bor: jayron, qor qoploni, Buxoro bug'usi, cho'l toshbaqasi, tuya.

**Rejimlar:**
1. **Saralash.** Oson: 2 ta muhit, O'rta: 3 ta, Qiyin: 4 ta.
2. **Ona va bola.** Oson: 3 juft, O'rta: 4 juft, Qiyin: 6 juft. O'zbekcha nomlar o'rgatiladi: qo'zichoq, buzoq, toycha, kuchukcha, jo'ja, bo'taloq.
3. **Nima yeydi?** (O'rta va Qiyin).
4. **Kim bu ovoz?** Faqat litsenziyasi ruxsat beradigan (CC0) hayvon ovozlari topilsa ishlaydi. Topilmasa, rejim yashiriladi.

**Stikerlar (18):** har bir muhitdan 3 ta hayvon.
**Ko'nikmalar:** mantiq (tasniflash), xotira, til, dunyoqarash.

### O11. 🌦️ Ob-havo sehrgari (Tabiat oroli)
**Rejimlar:**
1. **Hudhudni kiyintir.** 5 xil ob-havo: quyoshli, yomg'irli, qorli, shamolli, jazirama. Oson: bitta narsa tanlanadi. O'rta: ikkita. Qiyin: uchta va noto'g'ri kiyimni olib tashlash.
2. **Ob-havo yasash.** Quyosh, bulut va shamol sahnaga sudraladi. Quyosh va yomg'ir birga bo'lsa, kamalak chiqadi. Bulut va sovuq birga bo'lsa, qor yog'adi.
3. **Fasllar g'ildiragi.** 4 faslni tartiblash. O'rta rejimda daraxt holatiga qarab, Qiyin rejimda oylar bo'yicha.
4. **Tomchining sayohati** (Qiyin): bug'lanish, bulut, yomg'ir va daryo bosqichlarini tartiblash.

**Stikerlar (10):** 4 ta fasl, kamalak, yomg'ir, qor, bulut, quyosh, shamol.
**Ko'nikmalar:** mantiq (sabab va natija), dunyoqarash.

### O12. 🥁 Cholg'ular orkestri (Musiqa oroli)
**12 ta cholg'u:** dutor, rubob, g'ijjak, chang, nay, surnay, karnay, doira (milliy) va pianino, skripka, baraban, gitara (jahon).

**Rejimlar:**
1. **Erkin orkestr.** Cholg'ularni sahnaga sudrab, bosib chalish.
2. **Tovushidan top.** Oson: 2 variant, O'rta: 3, Qiyin: 4.
3. **Doira ritmi** (Simon o'yini usulida). Oson: 2 zarb, O'rta: 3–4 zarb, Qiyin: 5–6 zarb.
4. **Cholg'ular oilasi** (Qiyin): torli, puflama va zarbli guruhlarga ajratish.

**Tovush:** v1.0 da Web Audio sintezi ishlatiladi. Torli cholg'ular uchun Karplus-Strong algoritmi, zarbli cholg'ular uchun shovqin va sinus, puflama cholg'ular uchun ossillyator va filtr. Keyingi versiyada haqiqiy yozuvlar qo'shiladi.
**Stikerlar (12).** **Ko'nikmalar:** xotira, diqqat, sanash (ritm), dunyoqarash.

**Jami stikerlar:** 10 + 16 + 18 + 8 + 12 + 10 + 10 + 10 + 4 + 18 + 10 + 12 = **138 ta**.

---

## 10. Ota-ona oynasi

Oyna darvozadan keyin ochiladi. Tepada profilni tanlash tablari bor.

| # | Blok | Mazmuni | Hisoblash |
|---|---|---|---|
| 1 | **Bugun** | Daqiqalar / limit (progress chizig'i), bugun o'ynalgan o'yinlar belgilari | Faol vaqt |
| 2 | **Shu hafta** | 7 kunlik ustunli grafik (daqiqa), faol kunlar, jami vaqt, o'rtacha seans, yangi stikerlar | `p_{id}_d_*` yozuvlari |
| 3 | **Qiziqish xaritasi** | Orollar bo'yicha foizlar (eng yuqori 5 tasi) va "Eng ko'p qiziqadi: ..." xulosasi | Oxirgi 14 kun uchun: 3 × o'zi tanlab kirgan + 2 × qayta o'ynagan + daqiqalar + boshlang'ich qiziqish (+5, har hafta 2 marta kamayadi) |
| 4 | **Ko'nikmalar** | 7 ta ko'nikma uchun 5 ballik nuqtalar. **💪 Kuchli tomonlar** va **🤝 Birga mashq qiling** | Oxirgi 14 kun. Urinishlar 5 tadan kam bo'lsa: "hali ma'lumot kam". Birinchi urinishda to'g'ri javoblar ulushi: <50% → 2 ball, 50–70% → 3, 70–85% → 4, >85% → 5. "Kuchli" degani kamida 10 urinish va 4–5 ball. "Mashq" degani kamida 10 urinish va 60% dan kam |
| 5 | **Nimalarni o'rgandi** | Oxirgi stikerlar sanasi bilan. Stiker bosilsa, ota-ona uchun izoh ochiladi | `p_{id}_k` |
| 6 | **Kechki savol** | Yaqinda olingan stiker bo'yicha bitta savol va javobi (javob "ko'rsatish" tugmasi ortida). **"So'radim ✓"** tugmasi | Har bir stikerda `question` va `answer` maydonlari bor |
| 7 | **Real hayotda** | Eng kuchli qiziqishga mos 2–3 ta tavsiya: uy faoliyati, kitob turi, boriladigan joy turi | Har bir orol uchun tavsiyalar ro'yxati |
| 8 | **Hafta maqsadi** | Ota-ona bir orolni tanlaydi va u 7 kun davomida "Bugungi sayohat"da birinchi o'rinda turadi | `goal` |
| 9 | **Ulashish** | "Bu hafta Aziza 14 ta yangi narsa o'rgandi" matnini Telegram'da ulashish | `openTelegramLink` (share/url) |
| 10 | **Sozlamalar** | Profilni tahrirlash yoki o'chirish, yangi profil qo'shish (4 tagacha), kunlik limit, uxlash vaqti (o'chiq yoki 19:30–22:00 oralig'idan tanlash), ovoz yoqilgan yoki o'chirilgan, tanaffus eslatmasi, ma'lumotlarni o'chirish (tasdiq bilan), maxfiylik siyosati | — |

**Dizayn:** ota-ona oynasi kattalar uchun mo'ljallangan. Uslubi tinch va oq, shrifti 16 px. Grafik oddiy SVG ustunlardan iborat, tashqi kutubxona ishlatilmaydi. Ohang doim ijobiy bo'ladi, "yomon" yoki "past" kabi so'zlar ishlatilmaydi.

---

## 11. Vaqt nazorati
- **Kunlik limit** har bir profil uchun alohida (standart 20 daqiqa). Limit tugashiga 2 daqiqa qolganda Hudhud: "Yana bitta o'yin va dam olamiz!" deydi. Limit tugagach, joriy raund tugatiladi (eng ko'pi 3 daqiqa), keyin uxlash ekrani chiqadi.
- **Uxlash vaqti** yoqilgan bo'lsa, belgilangan oraliqda ilova faqat uxlash ekranini ko'rsatadi.
- **Harakat tanaffusi.** Bola 15 daqiqa uzluksiz o'ynasa, 30 soniyalik "Hudhud bilan badantarbiya" chiqadi: 3 ta harakat animatsiyasi.
- Sana va vaqt qurilmaning mahalliy vaqti bo'yicha hisoblanadi.

---

## 12. Matn va ovoz
- **Barcha gaplar** `src/content/lines.uz.ts` faylida turadi: `{ id: 'rocket.intro', text: '...' }`. Kodda matn to'g'ridan-to'g'ri yozilmaydi.
- `say(id)` funksiyasi gap pufagini ko'rsatadi. Agar `public/audio/uz/manifest.json` faylida shu ID uchun ovoz fayli bo'lsa, uni ijro etadi.
- `npm run lines:export` buyrug'i barcha gaplarni ovoz aktyori uchun CSV fayl qilib chiqaradi: `id; matn; izoh`.
- **Imlo:** rasmiy o'zbek lotin alifbosi. "Oʻ" va "gʻ" harflari `ʻ` (U+02BB) bilan, tutuq belgisi `ʼ` (U+02BC) bilan yoziladi.
- **Gaplar qisqa:** bitta gap 12 so'zdan oshmaydi va bolalar tushunadigan so'zlar ishlatiladi.
- **Tovush effektlari** Web Audio'da sintez qilinadi: teginish, to'g'ri, yumshoq "xato", stiker, shamol shovqini, teskari sanash, sirena, dvigatel. Fon musiqasi v1.0 da yo'q.

---

## 13. Grafika va rasmlar

### 13.1. Grafika qanday taqsimlanadi
- **[SVG] kodda chiziladi:** bayroqlar, rentgen a'zolari, robot maydoni, svetofor va belgilar, orbitalar, UI elementlari, konturlar va bosiladigan hududlar. Bu joylarda aniqlik kerak, AI esa xato qiladi.
- **[AI] ChatGPT'da (rasm) yaratiladi:** Hudhud (pozalar to'plami), 12 ta orol, sahna fonlari, sayyoralar, dinozavrlar, mashinalar, hayvonlar, cholg'ular, davrlarning predmetlari, 138 ta stiker rasmi va avatarlar.
- **[AI] Flow'da (video) yaratiladi:** **faqat** promo video (Telegram kanal va bot uchun, 15–30 soniya) va ixtiyoriy kirish animatsiyasi (1,5 MB dan kichik). Ilova ichidagi animatsiyalar kodda qilinadi, chunki video ilovani og'irlashtiradi.

### 13.2. Uslub qoidalari (barcha promptlarga umumiy boshlanma)
> "Flat vector children's book illustration, soft rounded shapes, warm friendly pastel palette, clean thick outlines, gentle shading, no text, no letters, centered subject, isolated on transparent background, consistent style."

- Avval **Hudhud uchun model varaq** yaratiladi: 6 ta poza (salom, o'ylash, quvonch, ko'rsatish, uxlash, uchish) va buyurtmachi uni tasdiqlaydi. Keyingi barcha rasmlarda shu varaq namuna sifatida ishlatiladi.
- **Rasmda matn bo'lmaydi.** Barcha yozuvlar ilova interfeysida chiqadi.
- Mavjud brendlar yoki multfilm qahramonlariga o'xshashlik bo'lmasligi kerak.

### 13.3. Ish jarayoni
1. Men `assets/manifest.json` faylini tayyorlayman. Unda har bir rasm uchun `id`, fayl nomi, o'lcham, shaffof fon kerakmi, prompt, qaysi vosita (chatgpt yoki flow) va holat (`todo`, `generated`, `approved`) yoziladi.
2. Rasmlar tayyor bo'lgunicha ilova **vaqtinchalik SVG rasmlar** bilan to'liq ishlaydi. Shuning uchun rasmlar kechiksa ham ish to'xtamaydi.
3. **Generatsiya bosqichida** buyurtmachi kompyuterini sessiyaga ulaydi. Buning uchun Claude ilovasida Remote Control yoqilgan bo'lishi, Chrome'da Claude in Chrome kengaytmasi o'rnatilgan va ChatGPT hamda Flow akkauntlariga kirilgan bo'lishi kerak. Men rasmlarni partiyalab yarataman va yuklab olaman.
4. **Qayta ishlash:** rasm kesiladi, kerakli o'lchamga keltiriladi, WebP formatiga o'tkaziladi va siqiladi (`sharp`). Har bir rasm uchun hajm byudjeti tekshiriladi.
5. Buyurtmachi namunalarni tasdiqlaydi. Tasdiqlangan rasmlar repozitoriyga qo'shiladi.

### 13.4. Hajm byudjeti

| Tur | O'lcham | Hajm (eng ko'pi) |
|---|---|---|
| Stiker va predmet | 512×512 | 40 KB |
| Qahramon pozasi | 768×768 | 60 KB |
| Sahna foni | 1080×1920 | 150 KB |
| Orol rasmi | 640×640 | 60 KB |

---

## 14. Unumdorlik va qurilmalar
- **Birinchi yuklanish** (JS, CSS, shrift va xarita) **1,5 MB dan oshmaydi**. JS hajmi gzip holatida 200 KB dan oshmaydi.
- **Har bir o'yin chunki** rasmlari bilan birga 3 MB dan oshmaydi va faqat o'yin ochilganda yuklanadi.
- Kesh: Vite fayl nomlariga xesh qo'shadi, shuning uchun GitHub Pages keshi to'g'ri ishlaydi.
- **Maqsadli qurilmalar:** Android 9 va undan yangi, 2 GB RAM. iOS 15 va undan yangi. Arzon telefonlarda ham kamida 30 fps.
- `prefers-reduced-motion` sozlamasi yoqilgan bo'lsa, animatsiyalar kamaytiriladi.

---

## 15. Xavfsizlik va maxfiylik
- **Uchinchi tomon skriptlari, reklama va analitika yo'q.** Ilova faqat ikki manzilga murojaat qiladi: Telegram skripti va o'z fayllari (GitHub Pages).
- Bot tokeni ilovaga ham, repozitoriyga ham **kerak emas** va u yerda **saqlanmaydi**.
- Tashqi havolalar va ulashish faqat ota-ona oynasida, darvozadan keyin ishlaydi.
- **`privacy.html`** sahifasi o'zbek tilida bo'ladi. Unda nima saqlanishi (profil nomi, yosh, progress), qayerda saqlanishi (Telegram CloudStorage va qurilma), nima yig'ilmasligi va ma'lumotni qanday o'chirish mumkinligi yoziladi. Shuningdek, akkaunt egasi ota-ona ekani va aloqa ma'lumoti ko'rsatiladi.
- Ota-ona oynasida "Ma'lumotlarni o'chirish" tugmasi bor. U CloudStorage'dan barcha kalitlarni o'chiradi.

---

## 16. Sifat va qabul mezonlari

### 16.1. Avtomatik testlar
- **Unit testlar (Vitest):** storage (birlashtirish, versiyaga o'tkazish, 4 KB dan katta qiymatni bo'lish), stats (qiziqish, ko'nikmalar, haftalik hisob), difficulty, journey, timeguard, gate, robot darajalarining yechilishi, bayroq ranglari to'g'riligi.
- **E2E testlar (Playwright, telefon ekrani 390×844):** ro'yxatdan o'tish, profil yaratish, har bir o'yinning to'liq o'tilishi (har bir o'yinda test uchun yordamchi `?e2e=1` rejimi bor), albom, darvoza, ota-ona oynasi va limit tugashi.
- **CI** har push'da build, test va hajm byudjeti tekshiruvini bajaradi. Asosiy branchga push bo'lganda ilova GitHub Pages'ga joylashtiriladi.

### 16.2. Qo'lda tekshirish (buyurtmachi real Telegram'da bajaradi)
Telegram'ning ichki brauzerini bu muhitda ishga tushirib bo'lmaydi, shuning uchun men 2 sahifalik tekshirish ro'yxatini yozib beraman. Quyidagilar Android va iPhone'da tekshiriladi: to'liq ekran rejimi, pastga surganda ilova yopilmasligi, orqaga tugmasi, sozlamalar tugmasi, CloudStorage (ilovani yopib qayta ochish), tebranish, ovoz va 2 ta qurilmada sinxronlash.

### 16.3. Tayyorlik mezoni (v1.0 qabul qilinadi, agar)
- [ ] 12 ta o'yinning har biri 3 ta bosqichda boshidan oxirigacha o'ynaladi va hech qayerda qotib qolmaydi.
- [ ] 138 ta stiker berilishi mumkin va albomda ko'rinadi.
- [ ] Ota-ona oynasidagi 10 ta blok to'g'ri ma'lumot ko'rsatadi (unit testlar bilan tasdiqlangan).
- [ ] Profillar bir-biridan ajratilgan. Ma'lumot qayta ochilganda va boshqa qurilmada saqlanib qoladi.
- [ ] Limit, uxlash vaqti va darvoza ishlaydi.
- [ ] Birinchi yuklanish 1,5 MB dan oshmaydi. Barcha teginish nishonlari kamida 64 px.
- [ ] Tashqi so'rovlar faqat Telegram skriptiga yuboriladi.
- [ ] `privacy.html` mavjud. BotFather yo'riqnomasi tayyor.
- [ ] Barcha testlar CI'da o'tadi va ilova `https://nshakhobiddin.github.io/Game/` manzilida ochiladi.
- [ ] Kontent faktlari ro'yxati (`docs/kontent-tekshiruv.md`) buyurtmachiga ko'rib chiqish uchun topshirilgan.

---

## 17. Joylashtirish va bot

### 17.1. GitHub Pages
- `vite.config.ts` faylida `base: '/Game/'` sozlanadi.
- `.github/workflows/deploy.yml`: build, test, `actions/upload-pages-artifact` va `actions/deploy-pages`.
- **Buyurtmachi bir marta bajaradi:** repozitoriyning Settings → Pages bo'limida Source → "GitHub Actions"ni tanlaydi. Buyurtmachi ruxsat bersa, buni men API orqali qilaman.

### 17.2. BotFather (buyurtmachi bajaradi, yo'riqnomani men yozaman)
1. `/mybots` → bot → **Bot Settings** → **Configure Mini App** → yoqish va URL kiritish: `https://nshakhobiddin.github.io/Game/`.
2. **Menu Button**: matni "O'ynash", URL yuqoridagi bilan bir xil.
3. `/setdescription`: "4–8 yoshli bolalar uchun bilim o'yinlari. Pastdagi 'O'ynash' tugmasini bosing."
4. `/setabouttext`, `/setuserpic` (Hudhud rasmi), **Edit Bot → Edit Privacy Policy** (maxfiylik siyosati havolasi).
5. Ixtiyoriy: `/newapp` buyrug'i bilan `t.me/<bot>/<app>` ko'rinishidagi to'g'ridan-to'g'ri havola yaratish.

> Server bo'lmagani uchun bot yozilgan xabarlarga javob bermaydi. Foydalanuvchi ilovani profildagi **"Open"** tugmasi yoki menyu tugmasi orqali ochadi.

---

## 18. Ish rejasi (bosqichlar)

| Bosqich | Nima qilinadi | Natija |
|---|---|---|
| **M0. Asos** | Loyiha, Telegram o'rami, storage, router, dizayn tizimi, GameShell, stikerlar, statistika, CI va Pages | Bo'sh xarita Pages'da ochiladi |
| **M1. Ilova qobig'i** | Ro'yxatdan o'tish, profillar, xarita, Bugungi sayohat, albom, darvoza, **ota-ona oynasi**, vaqt nazorati | O'yinlarsiz to'liq ishlaydigan ilova |
| **M2. O'yinlar 1–4** | Raketa, Pasport, Salom dunyo, Paleontolog | 4 ta o'yin, testlar bilan |
| **M3. O'yinlar 5–8** | Rentgen, Qutqaruvchilar, Qurilish, Vaqt mashinasi | 8 ta o'yin |
| **M4. O'yinlar 9–12** | Robot, Hayvonlar, Ob-havo, Orkestr | 12 ta o'yin |
| **M5. Grafika** | Manifest, Chrome orqali ChatGPT va Flow'da generatsiya, qayta ishlash va integratsiya | Haqiqiy rasmlar |
| **M6. Reliz** | Kontentni tekshirish, maxfiylik siyosati, hajm byudjeti, qurilmalarda tekshirish, BotFather | **v1.0 ommaga** |

Har bir bosqich oxirida: commit, push, Pages'dagi yangilanish va buyurtmachiga qisqa hisobot.

---

## 19. Xavflar va ochiq masalalar

| # | Xavf yoki masala | Ta'siri | Yechim |
|---|---|---|---|
| 1 | Ovozsiz relizda 4–5 yoshli bolalar ilovani yaxshi tushunmasligi mumkin | Yuqori | Ko'rsatuvchi qo'l, namoyishlar va belgilar. Ota-onaga maslahat. **Ovoz v1.1 da birinchi navbatda** qo'shiladi |
| 2 | Android'dagi Telegram WebView'da `speechSynthesis` ko'pincha ishlamaydi | O'rta | Xorijiy so'zlar uchun ovoz fayllari oldindan yaratiladi (Piper TTS). Tarmoq ruxsat bermasa, buyurtmachi bilan muqobil yo'l kelishiladi |
| 3 | Server yo'qligi sababli foydalanuvchilar soni va xatolar haqida statistika yo'q | O'rta | v1.1 da minimal serverless hisoblagich, anonim |
| 4 | Rasm generatsiyasi buyurtmachining kompyuteri va akkauntlariga bog'liq | O'rta | Vaqtinchalik SVG rasmlar bilan ilova rasmsiz ham ishlaydi |
| 5 | CloudStorage cheklovlari (1024 kalit, 4 KB qiymat) | Past | Sxema shu chegaralarga moslab loyihalangan (6-bo'lim) |
| 6 | Kontentdagi faktlarda xato | O'rta | Har bir faktda manba bor. Mutaxassis (pedagog, pediatr) ko'rigi tavsiya etiladi |
| 7 | Hayvon ovozlari uchun CC0 manba topilmasligi mumkin | Past | "Kim bu ovoz?" rejimi yashiriladi |
| 8 | Nunito shriftida `ʻ` belgisi bo'lmasligi mumkin | Past | Tekshiriladi, bo'lmasa tizim shrifti ishlatiladi |
| 9 | Yakuniy nom tasdiqlanmagan | Past | Hozircha "Hudhud". Nom bitta konfiguratsiya faylida turadi |

---

## 20. Keyingi versiyalar (v1.1 va undan keyin)
1. **O'zbekcha professional ovoz**, barcha gaplar uchun. Fayl tuzilmasi allaqachon tayyor.
2. **Minimal server** (serverless): botdan haftalik hisobot xabari, anonim statistika.
3. Haqiqiy cholg'u va hayvon ovozlari.
4. "Mening muzeyim" zali.
5. Rus tilidagi interfeys.
6. Telegram Stars obunasi.
7. Bog'cha rejimi (katta ekran).

---

## 21. Amalga oshirish holati (v1.0, 2026-yil 9-dekabr)

### 21.1. Bosqichlar

| Bosqich | Holat | Izoh |
|---|---|---|
| M0. Asos | ✅ Tayyor | Loyiha, Telegram o'rami, saqlash, router, dizayn tizimi, statistika, CI |
| M1. Ilova qobig'i | ✅ Tayyor | Ro'yxatdan o'tish, 4 tagacha profil, xarita, Bugungi sayohat, albom, darvoza, ota-ona oynasi (10 blok), vaqt nazorati |
| M2–M4. 12 ta o'yin | ✅ Tayyor | Har biri 3 bosqichda; 138 ta stiker; 451 ta gap |
| M5. Grafika | ✅ Asosiy qismi tayyor | 48 ta AI rasm: 12 orol, 18 sahna foni, 16 predmet, muqova, Hudhud namunasi. Qolgani Fluent Emoji va o'z vektor rasmlarimiz. Qolgan: targ'ibot videosi, Hudhud pozalari. Batafsil: `docs/rasm-promptlari.md` |
| M6. Reliz | ⏳ Davom etmoqda | Ilova `https://nshakhobiddin.github.io/Game/` manzilida. Qolgani: BotFather (`docs/botfather-sozlash.md`) va telefonda tekshirish (`docs/qolda-tekshirish.md`) |

**Sinovlar:** 62 ta birlik testi va 45 ta brauzer sinovi: 12 o'yin × 3 bosqichda oxirigacha o'ynash, raketa viktorinasi va qobiqning 8 ta sinovi (birinchi ochilish va saqlanish, albom, darvoza va uning qulflanishi, ota-ona oynasi, ma'lumotni o'chirish, vaqt tugashi, maxfiylik sahifasi, orol rasmlari va ularning zaxirasi). **Hajm:** birinchi ochilish 32 KB JS + 7 KB CSS (gzip), eng katta o'yin bo'lagi 11 KB, butun ilova 4,1 MB, lekin har bir rasm faqat kerak bo'lganda yuklanadi (chegara 6 MB).

### 21.2. TZdan farqlar va sabablari

| Joy | TZda | Amalda | Sabab |
|---|---|---|---|
| Grafika (13-bo'lim) | Qahramonlar, orollar, mashinalar, dinozavrlar AI bilan | Hammasi vektor: Fluent Emoji (MIT) va `art/*.mjs` skriptlari chizgan rasmlar | Chrome'ga kirish yo'q edi. Vektor yengil va bir xil uslubda |
| Boshqaruv (barcha o'yinlar) | Ko'p joyda sudrash | Asosan **bosish**: narsani tanla, keyin joyini bos. Sudrash faqat rentgen oynasi va qum tozalashda | Tadqiqot: 4–5 yoshda sudrash eng ko'p xato beradigan harakat |
| Yangi bilim miqdori | Cheklanmagan | Bir raundda ko'pi bilan 2 ta yangi stiker | Tadqiqot: kichik bolada yangi ma'lumot yuklamasi cheklangan |
| Xato javob | "Yumshoq xato" | Xato variant xiralashadi, xatolardan keyin to'g'risi yonadi; jazo va ball ayirish yo'q | Tadqiqot: xatoda uyaltirmaslik, yo'l ko'rsatish |
| O4. Paleontolog | 5 ta alohida rejim | Bitta uzluksiz sayohat: qazish → yig'ish → jonlantirish → solishtirish → nima yeydi | Bola uchun bitta hikoya tushunarliroq; har safar navbatdagi dinozavr chiqadi |
| O4. Yig'ish | Suyaklarni sudrash | Oson: bosilsa joyiga tushadi. O'rta va Qiyin: bo'lakni tanlab, joyini bosish | Yuqoridagi boshqaruv qoidasi |
| O5. Sakrash | Har sakrashda "Sakradim" tugmasi | Hudhud o'zi 10 gacha sanaydi, bola telefonni qo'yib sakraydi | Qo'lda telefon bilan sakrash xavfli va noqulay |
| O5. Erkin kashf | Alohida rejim | "Rentgen oynasi" rejimiga birlashtirilgan | Ikki rejim bir xil ekran edi |
| O6. 102 | "politsiya" | "militsiya" | Kundalik so'z; tekshiruv ro'yxatida savol sifatida turibdi |
| O7. Mashina nomi | "betonaralashtirgich" | "Betonqorgich" | Gap pufagiga sig'ishi uchun; tekshiruv ro'yxatida |
| O7. Mashina harakati | Richag sudrash, bosib turish | Katta ish tugmasini bir necha marta bosish, har bosishda mashina harakatlanadi | Boshqaruv qoidasi |
| O3. Xorijiy ovoz | Piper TTS fayllari | Qurilmaning o'z ovozi (`speechSynthesis`); bo'lmasa so'z yozuv va o'zbekcha o'qilishi bilan chiqadi | Ovoz modellari turgan sayt bu muhitda yopiq |
| O10. "Kim bu ovoz?" | CC0 ovoz topilsa | Yashirilgan | Litsenziyasi toza yozuvlar yuklab olinmadi (19-bo'lim, 7-xavf) |
| 12-bo'lim, CSV | `id; matn; izoh` | `oyin, id, matn, belgilar` → `voice/gaplar.csv` | Aktyor uchun o'yin bo'yicha guruhlash qulayroq |
| 14-bo'lim, hajm | Birinchi yuklanish ≤ 1,5 MB | 6 MB umumiy chegara, amalda 1,1 MB | Rasmlar vektor bo'lgani uchun ancha yengil chiqdi |

### 21.3. Tadqiqotdan olingan va ilovaga kiritilgan qoidalar
To'liq hisobot: `reports/Bolalar ilovalari bozori va dizayni.md`.
1. **Avval bosish, keyin sudrash.** Barcha nishonlar katta (kamida 64 px), oralari keng.
2. **Bir ekranda bitta ish.** Har bir ekranda bitta savol va bitta asosiy tugma.
3. **Bo'sh turganda yordam.** Bola bir necha soniya hech narsa qilmasa, ko'rsatuvchi qo'l chiqadi.
4. **Xatoda yo'l ko'rsatish.** "Noto'g'ri" degan gap yo'q: xato variant xiralashadi, Hudhud esa nimaga qarash kerakligini aytadi.
5. **Maqtov aniq.** "Barakalla" emas, faktni takrorlaydigan gap: "To'g'ri! Kit havodan nafas oladi."
6. **Bosim yo'q.** Vaqt sanagichi, hayot (jon) va reyting yo'q. Mukofot faqat bilim stikeri.
7. **Faqat rangga tayanmaslik.** Har bir belgi shakl yoki yozuv bilan ham beriladi.
8. **Ekrandan hayotga.** Har bir stikerda ota-ona uchun "kechki savol", o'yinlarda real topshiriqlar (sakrash, qo'l yuvish, bobodan so'rash).
9. **Ota-ona nazorati.** Kunlik chegara (standart 20 daqiqa), uyqu vaqti, harakat tanaffusi, ko'paytirish jadvali bilan darvoza.
10. **Hech qanday qorong'i usul yo'q.** Reklama, xarid, "yana bir marta" deb ushlab turish, kunlik majburiy kirish yo'q.

