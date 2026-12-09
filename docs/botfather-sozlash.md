# Hudhud: ishga tushirish qo'llanmasi (GitHub Pages va BotFather)

Bu ikki ishni faqat siz bajara olasiz: GitHub sozlamasi sizning hisobingizda, bot esa sizning Telegram hisobingizda. Ikkalasi birga 10 daqiqacha vaqt oladi. **Bot tokeni hech qayerga kerak emas: uni hech kimga yubormang va repozitoriyga qo'ymang.**

## 1-qadam. GitHub Pages'ni yoqish (bir marta)

1. Brauzerda repozitoriyni oching: `github.com/NShakhobiddin/Game`.
2. **Settings → Pages** bo'limiga kiring.
3. **Build and deployment → Source** ro'yxatidan **GitHub Actions** ni tanlang. Boshqa hech narsa bosish shart emas.
4. **Actions** bo'limiga o'ting, chapdan **Deploy** ni tanlang va **Run workflow** tugmasini bosing (yoki navbatdagi push'ni kuting: u o'zi ishga tushadi).
5. 3–5 daqiqadan keyin ilova shu manzilda ochiladi: `https://nshakhobiddin.github.io/Game/`

Har bir push'da avtomatik ravishda quyidagilar bajariladi: birlik testlari, yig'ish, hajm tekshiruvi, 12 ta o'yinni uch bosqichda oxirigacha o'ynab ko'rish. Biror tekshiruv o'tmasa, eski versiya joyida qoladi.

> Agar **Deploy** ishi "branch is not allowed to deploy" degan xato bersa: **Settings → Environments → github-pages → Deployment branches** ro'yxatiga `claude/gifted-newton-a3m7pn` (yoki `main`) branchini qo'shing.

## 2-qadam. Botga Mini App'ni ulash

Telegram'da **@BotFather** ni oching. Tugma nomlari Telegram versiyasiga qarab biroz farq qilishi mumkin.

**A. Asosiy Mini App** (botning profilida "Ochish" tugmasi paydo bo'ladi):
1. `/mybots` → botingizni tanlang → **Bot Settings** → **Configure Mini App** → **Enable Mini App**.
2. Manzilni yuboring: `https://nshakhobiddin.github.io/Game/`

**B. Menyu tugmasi** (yozishma oynasining pastki chap burchagidagi tugma):
1. `/mybots` → botingiz → **Bot Settings** → **Menu Button** → **Configure menu button**.
2. Manzil: `https://nshakhobiddin.github.io/Game/`
3. Tugma nomi: `O'ynash`

**C. To'g'ridan-to'g'ri havola** (do'stlarga ulashish uchun, `t.me/<bot>/hudhud` ko'rinishida):
1. `/newapp` → botingizni tanlang.
2. Nomi: `Hudhud`
3. Tavsifi: `4–8 yoshli bolalar uchun 12 ta bilim o'yini. Reklamasiz va bepul.`
4. Rasm (640×360): `brand/png/hudhud-promo-640x360.png` faylini yuboring.
5. GIF so'ralsa: `/empty`
6. Manzil: `https://nshakhobiddin.github.io/Game/`
7. Qisqa nom: `hudhud`

**D. Botning ko'rinishi:**
- `/setuserpic` → `brand/png/hudhud-bot-512.png`
- `/setdescription` (bot birinchi ochilganda ko'rinadigan matn):
  `Hudhud — 4–8 yoshli bolalar uchun bilim orollari: koinot, dinozavrlar, bayroqlar, tana, mashinalar, musiqa va boshqalar. Reklama yo'q, xarid yo'q. Pastdagi "O'ynash" tugmasini bosing.`
- `/setabouttext` (profildagi qisqa matn, 120 belgigacha):
  `4–8 yoshli bolalar uchun bilim o'yinlari. Bepul va reklamasiz. Aloqa: @sizning_manzilingiz`

- **Maxfiylik siyosati:** `/mybots` → botingiz → **Edit Bot** → **Edit Privacy Policy** → `https://nshakhobiddin.github.io/Game/privacy.html`

> **Aloqa manzili kerak.** Botga yozilgan xabarlarni hech kim o'qimaydi (botning serveri yo'q). Shuning uchun `Aloqa:` qatoriga o'zingizning Telegram manzilingizni yoki kanalingizni yozing. Maxfiylik sahifasi ota-onalarni aynan shu yerga yo'naltiradi.

## 3-qadam. Menga ikki narsani ayting

1. **Botning manzili** (`@...`): men ulashish havolasini `t.me/<bot>/hudhud` ga almashtiraman (`src/platform/env.ts`, `APP_LINK`). Bot manzili sir emas; **token esa kerak emas**.
2. **Aloqa manzili**: xohlasangiz, uni maxfiylik sahifasiga ham yozib qo'yaman.

## 4-qadam. Telefonda tekshirish

[qolda-tekshirish.md](qolda-tekshirish.md) ro'yxati bo'yicha Android va iPhone'da tekshirib chiqing. Telegram'ning ichki brauzerini men ishga tushira olmayman, shuning uchun bu qism sizda.
