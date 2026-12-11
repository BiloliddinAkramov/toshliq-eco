# ToshloqEko.uz - Vercel Deploy Guide

## 🚀 Vercel ga Deploy Qilish

### Option 1: CLI orqali (Avtomatik)
```bash
cd toshliq-eco
vercel login
vercel --prod
```

### Option 2: Web UI orqali (Qo'lda)

1. **[vercel.com](https://vercel.com)** ga kirib ro'yxatdan o'ting
2. **GitHub** ni ulang:
   - Settings → Integrations → GitHub qo'shing
   - BiloliddinAkramov/toshliq-eco ni tanlang
3. **Proyektni import qiling**
4. **Environment Variables** qo'shing (pastga qarang)
5. **Deploy** bosing! 🎉

---

## 🔐 Environment Variables (Critical!)

Vercel dashboardda qo'shing:

```
DATABASE_URL = postgresql://[connection-string]
NEXT_PUBLIC_SITE_URL = https://toshliq-eco.vercel.app
NEXT_PUBLIC_SITE_NAME = ToshloqEko.uz
NEXT_PUBLIC_DISTRICT_NAME = Toshliq tumani
```

### Database URL olish (Supabase)

1. **supabase.com** ga kirib login qiling
2. **Project** tanlang
3. **Settings → Database → Connection Pooling**
4. **Connection string** nusxalang:
   ```
   postgresql://postgres.[PROJECT_ID]:[PASSWORD]@aws-0-eu-west-1.pooler.supabase.com:6543/postgres
   ```
5. **Vercel Environment Variables** ga qo'shing

---

## 🗄️ Database Migrations (Supabase)

Deploy-dan keyin migrations ishga tushirish:

```bash
# Local da
DATABASE_URL="production_url" npx prisma migrate deploy

# Yoki Vercel CLI orqali
vercel env pull
npx prisma migrate deploy
```

---

## 📊 Deployment Status

Keying o'rnatildi:

- ✅ **Build:** Next.js automatic
- ✅ **Hosting:** Vercel serverless
- ✅ **Database:** Supabase PostgreSQL
- ✅ **Storage:** Vercel Blob (files)
- ✅ **Analytics:** Vercel built-in

---

## 🔗 Custom Domain (Optional)

1. Vercel Domains qo'lga ol
2. Domain registrar da DNS qo'shish:
   - **CNAME:** `toshliq-eco.uz` → `toshliq-eco.vercel.app`

---

## 📈 Monitoring

**Vercel Dashboard:**
- Deployments history
- Build logs
- Edge function analytics
- Error tracking

---

## 🔄 Automatic Deployments

GitHub Push → Vercel avtomatik deploy! 

**Branches:**
- `master` → Production (`toshliq-eco.vercel.app`)
- `dev` → Preview (optional)

---

## ⚡ Performance

Vercel optimizations:

- ✅ Edge caching
- ✅ Next.js automatic code splitting
- ✅ Image optimization
- ✅ Database connection pooling

---

## ❌ Common Issues

### "DATABASE_URL not found"
```
❌ Solution: Vercel dashboardda Environment Variables qo'shing
```

### "Build failed: Prisma error"
```
❌ Solution: 
npm run db:push  # Local da
vercel env pull  # Vercel environment pull qilish
```

### "Deployment timeout"
```
❌ Solution: Vercel Pro upgrade yoki database connectionni optimize qilish
```

---

## 🎯 Final Checklist

- [ ] Vercelda account
- [ ] GitHub connected
- [ ] toshliq-eco repository imported
- [ ] Environment variables qo'shilgan
- [ ] DATABASE_URL to'g'ri
- [ ] Deploy bosilan
- [ ] URL ishlamoqda
- [ ] Admin login test qilingan
- [ ] Custom domain (optional)

---

**Deployment URL:** https://toshliq-eco.vercel.app

🎉 **Live!**
