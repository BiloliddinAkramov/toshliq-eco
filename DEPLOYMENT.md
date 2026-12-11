# ToshloqEko.uz - Deployment Guide

## 🌐 Vercel ga Deploy Qilish (Tavsiya Etilgan)

### Step 1: Vercel Account
1. [vercel.com](https://vercel.com) da ro'yxatdan o'ting
2. GitHub akkauntingizni ulang

### Step 2: GitHub ga Push Qilish
```bash
git init
git add .
git commit -m "Initial commit: ToshloqEko.uz platform"
git remote add origin https://github.com/YOUR_USERNAME/toshliq-eco.git
git push -u origin main
```

### Step 3: Vercel Deploy
1. Vercel dashboardga kirib "New Project" bosing
2. GitHub repo tanlang (toshliq-eco)
3. Environment variables qo'shing:
   - `DATABASE_URL`: Supabase connection string
   - `NEXT_PUBLIC_SITE_URL`: https://toshliq-eco.vercel.app
   - `NEXT_PUBLIC_SITE_NAME`: ToshloqEko.uz
   - `NEXT_PUBLIC_DISTRICT_NAME`: Toshliq tumani

4. Deploy button bosing! 🚀

## 🗄️ Supabase Database Setup (Production)

1. [supabase.com](https://supabase.com) da project yarating
2. PostgreSQL connection string nusxalang
3. Tables avtomatik yaratiladi (Prisma migrations)
4. Admin va namuna ma'lumotlarini seed script orqali qo'shing:

```bash
# Production database ga seed qilish
DATABASE_URL="production_url" npm run db:seed
```

## 🔒 Security Checklist

- [ ] `.env.local` ni `.gitignore` ga qo'shilgan
- [ ] Database password nusxalangan emas
- [ ] Admin login bilalarini production da o'zgartirilgan
- [ ] HTTPS enabled
- [ ] CORS sozlangan
- [ ] Rate limiting o'rnatilgan

## 📱 Custom Domain

### Supabase + Vercel:
1. Domain sotuvchisida DNS sozlang
2. Vercel Domains bo'limida qo'shing
3. CNAME records qo'shing

**Example:** `toshliq-eco.uz` → Vercel

## 🔄 Continuous Deployment

GitHub Push → Vercel avtomatik deploy qiladi ✨

## 🎯 Monitoring

- Vercel Logs → Real-time errors
- Supabase Studio → Database monitoring
- Performance → Vercel Analytics

## 📞 Support

- **Database issues:** Supabase docs
- **Deployment issues:** Vercel support
- **Code issues:** Logs va error messages
