# Hudhud: sun'iy intellekt rasmlari rejasi

## Hozirgi holat

**2026-yil 10-dekabr:** rejadagi 49 ta rasmdan 48 tasi tayyor (buyurtmachi yaratdi), faqat targ'ibot videosi qoldi. Qayerda ishlatilgani `assets/manifest.json` dagi `use` maydonida.
- **12 ta orol** — xaritada (`public/img/g/isle-*.webp`, 400 px). Yuklanmasa, oddiy vektor orol ko'rinadi.
- **18 ta sahna foni** — xaritada va 6 ta o'yinda butun ekran orqasida (`useBackdrop`): raketa, paleontolog, qurilish, orkestr, vaqt mashinasining har bir davri. Hayvonlar muhitlari saralash kartalarida kichik nusxa (`th-*.webp`, 300×400).
- **16 ta predmet** — milliy cholg'ular, O'zbekiston hayvonlari va allomalar: o'yinlarda va albom kartalarida (320 px).
- **Keng muqova** — `brand/ai/promo-wide.webp`, Telegram uchun JPG: `brand/png/hudhud-kanal-1280x720.jpg`, `brand/png/hudhud-muqova-ai-640x360.jpg`.
- **Hudhud namuna varag'i** — `assets/ai/hudhud-sheet.webp`. Keyingi qadam: 6 ta pozani alohida shaffof faylda yaratib, ilovadagi Hudhudni almashtirish.

v1.0 da ilovadagi **hamma rasm tayyor va ishlaydi**, lekin ular sun'iy intellekt bilan emas, ikki yo'l bilan qilingan:
- **Fluent Emoji Flat** (Microsoft, MIT litsenziyasi): 228 ta rasmcha.
- **O'z vektor rasmlarimiz** (`art/*.mjs` skriptlari chizadi): 16 ta bayroq, 10 ta sayyora, 8 ta dinozavr va ularning skeleti, 7 ta qurilish mashinasi, 5 ta tana va rentgen ko'rinishi, 8 ta milliy cholg'u, yo'l belgilari, allomalar, Hudhudning o'zi.

Sabab: ChatGPT va Flow'da rasm yaratish uchun Chrome kerak, bu sessiyaga esa kompyuter ulanmagan. Vektor rasmlar yengil (butun ilova 1,1 MB), har qanday ekranda tiniq va bir xil uslubda.

## AI rasmlar qayerda foyda beradi
Tadqiqot xulosasi: bolalar ilovasida sifatni eng ko'p **yaxlit uslub** va **katta, tushunarli sahna** belgilaydi. Shuning uchun AI rasmlar hamma joyga emas, faqat eng ko'p ko'rinadigan joylarga rejalashtirilgan. To'liq ro'yxat va tayyor promptlar: [`assets/manifest.json`](../assets/manifest.json) (49 ta rasm).

| Navbat | Guruh | Soni | O'lcham | Nima uchun |
|---|---|---|---|---|
| 1 | Hudhud namuna varag'i | 1 | 1536×1024 | Keyingi barcha rasmlarga uslub namunasi. Avval siz tasdiqlaysiz |
| 1 | 12 ta orol | 12 | 640×640, shaffof | Xarita: bola eng ko'p ko'radigan ekran |
| 2 | Sahna fonlari | 18 | 1080×1920 | Raketa, hayvonlar muhiti, davrlar, qazish joyi, sahna |
| 2 | Targ'ibot videosi (Flow) | 1 | 9:16, 15–20 s | Kanal va bot uchun |
| 3 | Predmetlar | 16 | 512×512, shaffof | Milliy cholg'ular, O'zbekiston hayvonlari, allomalar |
| 3 | Keng muqova | 1 | 1280×720 | Kanal uchun |

**AI bilan qilinmaydi** (xato chiqadi yoki aniqlik kerak): bayroqlar, rentgen a'zolari, yo'l belgilari, robot maydoni, skeletlar, barcha bosiladigan hududlar, har qanday yozuv.

## Ish tartibi
1. Siz kompyuterni ulaysiz: Claude ilovasi → **Settings → Claude Code → Remote Control** yoqilgan, Chrome'da **Claude in Chrome** kengaytmasi o'rnatilgan, ChatGPT va Flow hisoblariga kirilgan.
2. Men avval **Hudhud namuna varag'ini** yarataman va sizga ko'rsataman. Tasdiqlasangiz, davom etaman.
3. Rasmlar 1-navbatdan boshlab, 4–6 tadan partiyalab yaratiladi. Har bir rasmga namuna varag'i biriktiriladi.
4. Har bir rasm tekshiriladi: yozuv yo'qmi, uslub bir xilmi, barmoq va oyoqlar soni to'g'rimi, milliy buyumlar haqiqiysiga o'xshaydimi.
5. Qayta ishlash: kesish, o'lchamga keltirish, WebP, hajm chegarasi (orol 60 KB, fon 150 KB, predmet 40 KB).
6. Fayllar `public/img/g/` papkasiga tushadi va kodda `im:g/<nom>.webp` deb ulanadi. Manifestdagi `status` maydoni `todo → generated → approved` bo'lib o'zgaradi.
7. Rasm yoqmasa yoki kechiksa, ilova hozirgi vektor rasm bilan ishlayveradi: hech narsa buzilmaydi.

## Umumiy uslub (har bir promptning boshida)
> Flat vector children's book illustration, soft rounded shapes, warm friendly palette, clean shapes without harsh outlines, gentle flat shading, no text, no letters, no numbers, consistent style.

Ranglar brend palitrasiga yaqin tutiladi: zarg'aldoq `#F5821F`, dengiz `#19A7B8`, quyosh `#FFC844`, siyoh `#1B2440`.
