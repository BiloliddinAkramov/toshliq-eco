# ToshloqEko.uz 🌱

Toshliq tumanining maktablarining ekologik faoliyatini reytinglash va boshqaruv platformasi.

## Texnologiyalar

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Prisma ORM**
- **PostgreSQL**

## Ishga tushirish

### 1. Dependenciesni o'rnatish

```bash
npm install
```

### 2. .env.local yaratish

```bash
cp .env.example .env.local
```

Ushbu o'zgaruvchilarni qo'ying:
- `DATABASE_URL`: PostgreSQL ulash stringi
- `ADMIN_LOGIN` va `ADMIN_PASSWORD_HASH`: Admin ma'lumotlari

### 3. Bazani yaratish va seed qilish

```bash
npm run db:push
npm run db:seed
```

### 4. Dev serverini ishga tushirish

```bash
npm run dev
```

Sayt `http://localhost:3000` da ochiladi.

## Papka Strukturasi

```
toshliq-eco/
├── src/
│   ├── app/              # Next.js App Router sahifalari
│   ├── components/       # React komponentlari
│   ├── lib/              # Utility funksiyalari
│   ├── types/            # TypeScript turlari
│   └── styles/           # CSS fayllar
├── prisma/               # Prisma schema va seed
├── public/               # Statik fayllar
└── ...
```

## Admin Panel

Admin panelga kirish: `/admin`

**Default kredensiallar:**
- Login: `admin`
- Parol: `admin123`

## Maktab Kabineti

Maktab kabinetiga kirish: `/` → "Boshlash" tugmasi → Kod kiritish

## API Endpoints

- `GET /api/schools` - Barcha maktablar
- `GET /api/schools/:id` - Alohida maktab
- `GET /api/works` - Barcha ishlar
- `GET /api/works/:id` - Alohida ish
- `POST /api/schools/verify` - Maktab kodi tekshirish
- `POST /api/works` - Yangi ish qo'shish
- `POST /api/admin/works/:id/approve` - Ishni tasdiqlash

## Xavfsizlik

- Admin paneli parol bilan himoyalangan
- Maktab faqat o'z ishlarini ko'rishi va tahrirlay olishi mumkin
- Rasmlar serverda validatsiya qilinadi
- SQL injection va XSS hujumlaridan himoya

## Reyting Mantiqi

- Faqat **tasdiqlangan** ishlar ballga hisoblanadi
- Maktab bali = tasdiqlangan ishlar ballari yig'indisi
- Oylik va umumiy reytinglar alohida

## Litsenziya

MIT
