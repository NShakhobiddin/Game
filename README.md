# Hudhud — bolalar uchun ensiklopedik rivojlantiruvchi o'yinlar

Telegram Mini App ko'rinishidagi loyiha. Asosiy auditoriya 4–8 yoshli bolalar. O'yinlar bolaning qiziqishiga qarab turli yo'nalishlarda bo'ladi: koinot, bayroqlar va davlatlar, tillar, inson tanasi, mashinalar, texnika, tarix, dinozavrlar, hayvonlar, tabiat, san'at va boshqalar.

- 📄 To'liq tahlil va konsepsiya: [docs/konsepsiya-va-tahlil.md](docs/konsepsiya-va-tahlil.md)
- 💡 10 ta aniq g'oya: [14-bo'lim](docs/konsepsiya-va-tahlil.md#14-yakuniy-10-ta-aniq-goya)
- 📱 Yagona ilova: 12 ta o'yin va ota-ona oynasi: [15-bo'lim](docs/konsepsiya-va-tahlil.md#15-yagona-ilova-tuzilishi-12-ta-oyin-va-ota-ona-oynasi)
- 🛠 Texnik topshiriq (v1.0): [docs/texnik-topshiriq.md](docs/texnik-topshiriq.md)
- 🎨 Brend: logo fayllari, ranglar va shriftlar: [brand/](brand/README.md)
- 🔬 Bozor va dizayn tadqiqoti: [reports/Bolalar ilovalari bozori va dizayni.md](reports/Bolalar%20ilovalari%20bozori%20va%20dizayni.md)

## Holat (v1.0)

12 ta o'yin, ota-ona oynasi va vaqt nazorati tayyor. Har bir o'yin 3 bosqichda avtomatik sinovdan o'tadi. Amalda nima qilingani va TZdan farqlari: [TZ, 21-bo'lim](docs/texnik-topshiriq.md#21-amalga-oshirish-holati-v10-2026-yil-9-dekabr).

| Nima | Qayerda |
|---|---|
| Ishga tushirish: GitHub Pages va BotFather | [docs/botfather-sozlash.md](docs/botfather-sozlash.md) |
| Telefonda qo'lda tekshirish ro'yxati | [docs/qolda-tekshirish.md](docs/qolda-tekshirish.md) |
| Mazmunni (faktlar, so'zlar) tekshirish ro'yxati | [docs/kontent-tekshiruv.md](docs/kontent-tekshiruv.md) |
| AI rasmlar rejasi va promptlar | [docs/rasm-promptlari.md](docs/rasm-promptlari.md), [assets/manifest.json](assets/manifest.json) |
| Bot uchun tayyor rasmlar (PNG) | [brand/png/](brand/png/) |

## Ishlab chiqish

```bash
npm ci
npm run dev        # ishlab chiqish serveri
npm run build      # turlarni tekshirish va yig'ish (dist/)
npm test           # birlik testlari
npm run e2e        # 12 o'yinni 3 bosqichda oxirigacha o'ynab ko'rish
npm run size       # hajm byudjeti
npm run lines:export   # barcha gaplar -> voice/gaplar.csv (ovoz yozish uchun)
```

Tuzilma: `src/games/<o'yin>/` (har bir o'yin alohida bo'lak), `src/content/` (gaplar va stikerlar), `src/core/` (holat, statistika, vaqt nazorati), `src/ui/` (umumiy mexanikalar), `art/` (vektor rasmlarni chizadigan skriptlar).

**Ko'rib chiqish uchun havolalar** (brauzerda, ro'yxatdan o'tmasdan): manzil oxiriga `?demo=6&game=dino&lvl=1` qo'shing. `demo` — yosh (4–8), `game` — o'yin (`rocket`, `passport`, `hello`, `dino`, `xray`, `rescue`, `build`, `time`, `robot`, `animals`, `weather`, `music`), `lvl` — bosqich (0–2). Ekranlar: `?demo=6&screen=sleep` (`bedtime`, `done`, `break`, `who`).

