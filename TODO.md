# ToshloqEko.uz - TODO va Next Steps

## ✅ Tugatilgan

### Landing Page
- [x] Navbar + responsive menu
- [x] Hero section
- [x] Stats section (animatsiyali raqamlar)
- [x] TOP-10 Ranking jadval
- [x] How it works section
- [x] Footer

### Infrastructure
- [x] TypeScript + Tailwind CSS
- [x] Prisma ORM + Database schema
- [x] Seed data (5 ta maktab, 5 ta ish turi, admin)
- [x] API endpoints (stats, ranking, schools, verify)

### Authentication
- [x] Maktab kodiga kirish
- [x] Admin login
- [x] Session management (cookies)

## 🚀 To'ldirilishi Kerak (Priority Order)

### 1. URGENT - Maktab Kabineti (Cabinet)
```tsx
// /cabinet/dashboard/[schoolId]/page.tsx
- [ ] Yangi ish qo'shish formi
  - [ ] Ish turi tanlash dropdown
  - [ ] Sarlavha va tavsif
  - [ ] Sana tanlash
  - [ ] Rasmlar yuklash (1-5 ta, max 5MB)
  - [ ] Submit button
  
- [ ] O'z ishlarini ko'rish
  - [ ] Kutilmoqda / Tasdiqlandi / Rad etildi filtrlar
  - [ ] Tahrirlash / O'chirish tugmalari
  - [ ] Rasm galereyasi
  
- [ ] Statistika widgets
  - [ ] Jami ball
  - [ ] Reyting o'rni
  - [ ] Tasdiqlangan ishlar soni
```

### 2. URGENT - Admin Panel
```tsx
// /admin/dashboard/page.tsx + subpages
- [ ] Maktablar boshqaruvi
  - [ ] Maktablar ro'yxati
  - [ ] Yangi maktab qo'shish
  - [ ] Tahrirlash / O'chirish
  - [ ] Kirish kodini qayta yaratish
  - [ ] Logotp yuklash
  
- [ ] Ish turlari boshqaruvi
  - [ ] CRUD operatsiyalari
  - [ ] Ball sozlash
  - [ ] Icon/emoji tanlash
  
- [ ] Ishlarni moderatsiya qilish
  - [ ] Kutilayotganlar ro'yxati
  - [ ] Rasmlarni ko'rish
  - [ ] Tasdiqlash / Rad etish
  - [ ] Rad etish sababi yozish
```

### 3. MEDIUM - File Upload & Images
- [ ] Rasmlar yuklash handler (`/api/upload`)
- [ ] Image validation (type, size)
- [ ] Storage integration (Supabase Storage yoki vercel)
- [ ] Image optimization

### 4. MEDIUM - Additional Features
- [ ] Monthly vs Total ranking toggle
- [ ] Schools page (barcha maktablar ro'yxati + qidiruv)
- [ ] Latest works feed
- [ ] School search/filter

### 5. NICE TO HAVE
- [ ] Email notifications
- [ ] SMS notifications
- [ ] Export statistics (PDF/Excel)
- [ ] Dark mode
- [ ] Multi-language support

## 📋 API Endpoints to Add

```typescript
// Cabinet (School)
POST   /api/works                    // Yangi ish qo'shish
PUT    /api/works/:id               // Ish tahrirlash
DELETE /api/works/:id               // Ish o'chirish
GET    /api/schools/:id/works       // Maktabning barcha ishlar
POST   /api/works/:id/images        // Rasmlar yuklash

// Admin
GET    /api/admin/works             // Barcha ishlar (filtering)
GET    /api/admin/schools           // Maktablar
POST   /api/admin/schools           // Maktab qo'shish
PUT    /api/admin/schools/:id       // Tahrirlash
DELETE /api/admin/schools/:id       // O'chirish
POST   /api/admin/work-types        // Ish turi qo'shish
```

## 🗂️ Files to Create

```
src/
├── components/
│   ├── WorkForm.tsx                 // Ish qo'shish formi
│   ├── WorksList.tsx                // Ishlar ro'yxati
│   ├── ImageUpload.tsx              // Rasmlar yuklash
│   └── SchoolsList.tsx              // Maktablar ro'yxati
│
├── app/
│   ├── admin/
│   │   ├── schools/page.tsx         // Maktablar boshqaruvi
│   │   ├── works/page.tsx           // Ish moderatsiyasi
│   │   └── settings/page.tsx        // Sozlamalar
│   │
│   ├── schools/page.tsx             // Barcha maktablar
│   └── works/page.tsx               // Barcha ishlar lentasi
│
└── lib/
    └── storage.ts                    // Supabase Storage
```

## 🧪 Testing Checklist

- [ ] Dev serverda ishlab yuborish
- [ ] Database migrate va seed
- [ ] Admin login
- [ ] Maktab kodiga kirish
- [ ] Yangi ish qo'shish va rasm upload
- [ ] Admin panelida moderatsiya
- [ ] Reytingni yangilash
- [ ] Mobile responsive test
- [ ] Error handling

## 📝 Notes

1. **Rasmlar:** Supabase Storage yoki Vercel Blob ishlatish
2. **Rate Limiting:** Admin kiritishida brute force himoyasi
3. **Validation:** Zod orqali server-side validation
4. **Performance:** Image optimization, lazy loading
5. **Security:** CSRF tokens, SQL injection prevention

## 🚀 Launch Checklist

- [ ] Database backup
- [ ] Admin password o'zgartirilgan
- [ ] SEO optimized
- [ ] Analytics integrated
- [ ] Error logging setup
- [ ] Email setup (notifications)
- [ ] Domain configured
- [ ] SSL certificate
- [ ] Backup strategy

---

**Estimated Time:** 10-15 hours (xozir = 3-4 soat)
