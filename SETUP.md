# ToshloqEko.uz - Setup va Ishga Tushirish Guide

## 📋 Prerequisites
- Node.js 18+ va npm o'rnatilgan
- PostgreSQL o'rnatilgan (yoki Supabase account)

## 🚀 1. Loyihani O'rnatish

```bash
cd toshliq-eco
npm install
```

## 🗄️ 2. Database Setup (Ikki Variant)

### **Variant A: Supabase (Tavsiya etilgan)**

1. [supabase.com](https://supabase.com) da ro'yxatdan o'ting
2. Yangi project yarating
3. Settings → Database → Connection String (PostgreSQL) nusxalang
4. `.env.local` ni ochib quyidagini qo'ying:

```env
DATABASE_URL=postgresql://postgres.[PROJECT_ID]:[PASSWORD]@aws-0-eu-west-1.pooler.supabase.com:6543/postgres
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=ToshloqEko.uz
NEXT_PUBLIC_DISTRICT_NAME=Toshliq tumani
```

### **Variant B: Lokal PostgreSQL**

```bash
# PostgreSQL shell ochib:
createdb toshliq_eco

# .env.local ga:
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/toshliq_eco
```

## 📊 3. Database Migratsiyalari va Seed Data

```bash
# Bazani yaratish va schema qo'shish
npm run db:push

# Namunaviy ma'lumotlar qo'shish (5 ta maktab, ish turlari, admin)
npm run db:seed
```

**Seed Data:**
- 5 ta namunaviy maktab
- 5 ta ish turi
- 1 ta admin: `login: admin`, `password: admin123`
- 3 ta namuna ishi

## 🏃 4. Dev Server Ishga Tushirish

```bash
npm run dev
```

Sayt **http://localhost:3000** da ochiladi

## 🔑 5. Test Akkaunti

### **Admin Panel**
- URL: `http://localhost:3000/admin`
- Login: `admin`
- Password: `admin123`

### **Maktab Kabineti**
- URL: `http://localhost:3000/cabinet`
- Kod: seed da yaratilgan kodlar (database da ko'ring)

## 📁 Mapan

```
toshliq-eco/
├── src/
│   ├── app/              # Next.js App Router
│   │   ├── page.tsx      # Landing page
│   │   ├── cabinet/      # Maktab kabinetiga kirish
│   │   ├── admin/        # Admin login
│   │   └── api/          # API endpoints
│   ├── components/       # React komponentlar
│   ├── lib/              # Utils va database
│   ├── types/            # TypeScript turlari
│   └── styles/
├── prisma/
│   ├── schema.prisma     # Database sxemasi
│   └── seed.js           # Namuna ma'lumotlari
└── public/               # Statik fayllar
```

## 🔗 API Endpoints

| Method | URL | Maqsad |
|--------|-----|--------|
| GET | `/api/schools` | Barcha maktablar |
| GET | `/api/ranking?period=total` | TOP-10 reyting |
| GET | `/api/stats` | Statistika |
| POST | `/api/schools/verify` | Maktab kodini tekshirish |
| POST | `/api/admin/login` | Admin login |
| POST | `/api/admin/logout` | Admin logout |
| POST | `/api/admin/works/:id` | Ishni tasdiqlash/rad etish |

## 🛠️ Build va Production

```bash
# Build qilish
npm run build

# Production da ishga tushirish
npm start
```

## ⚠️ Muhim

- `.env.local` faylni `.gitignore` ga qo'shilgan (upload qilmang!)
- Barcha sirlı ma'lumotlar (database URL, parol) faqat `.env.local` da bo'lsin
- Production da `.env.local` ni server o'zgaruvchilari sifatida o'rnatish kerak

## 📞 Qo'shimcha Qadamlar

Qolgan qismlari (maktab dashboard, admin panel details, rasmlar) **tez orada** qo'shiladi.

**Savollar bo'lsa:** admin@toshloqeco.uz
