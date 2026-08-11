# ✅ Checklist Deployment ke Vercel

## Persiapan Lokal

- [ ] Install Vercel CLI: `npm install -g vercel`
- [ ] Jalankan deployment check: `npm run deploy:check`
- [ ] Pastikan semua pass ✅

## Setup Database PostgreSQL

Pilih salah satu:

- [ ] **Vercel Postgres** (Recommended)
  - [ ] Login ke vercel.com
  - [ ] Create new project
  - [ ] Storage → Create Database → Postgres
  - [ ] Copy connection string

- [ ] **Neon** (Alternative gratis)
  - [ ] Sign up di neon.tech
  - [ ] Create new database
  - [ ] Copy connection string

- [ ] **Supabase** (Alternative gratis)
  - [ ] Sign up di supabase.com
  - [ ] Create new project
  - [ ] Settings → Database → Connection String (Pooling)
  - [ ] Copy connection string

## Deploy ke Vercel

- [ ] Login: `vercel login`
- [ ] Deploy pertama: `vercel`
  - [ ] Set up and deploy? → Yes
  - [ ] Which scope? → Pilih akun Anda
  - [ ] Link to existing project? → No
  - [ ] Project name? → `dsc-app` (atau nama lain)
  - [ ] Directory? → `./`

## Set Environment Variables

Di Vercel Dashboard atau via CLI:

- [ ] `DATABASE_URL` → PostgreSQL connection string
  ```
  postgresql://user:password@host/database?sslmode=require
  ```

- [ ] `SESSION_SECRET` → Random string min 32 karakter
  ```bash
  # Generate dengan:
  openssl rand -base64 32
  ```

- [ ] `ADMIN_EMAIL` → Email admin
  ```
  admin@diansmartcourse.id
  ```

- [ ] `ADMIN_PASSWORD` → Password admin yang aman

- [ ] Pastikan set untuk **Production**, **Preview**, dan **Development**

## Push Database Schema

- [ ] Update `.env.local` dengan DATABASE_URL production
- [ ] Generate Prisma client: `npx prisma generate`
- [ ] Push schema: `npx prisma db push`
- [ ] Seed data (optional): `npm run db:seed`

## Deploy ke Production

- [ ] Deploy: `vercel --prod`
- [ ] Copy URL production (misal: `https://dsc-app.vercel.app`)

## Verifikasi Website

- [ ] Buka URL production
- [ ] Test homepage loading
- [ ] Test form registrasi
- [ ] Login ke admin dashboard
- [ ] Test CRUD di admin panel

## Troubleshooting (Jika Ada Error)

### Prisma Error
- [ ] `vercel env pull .env.local`
- [ ] `npx prisma generate`
- [ ] `vercel --prod`

### Database Connection Error
- [ ] Cek DATABASE_URL format benar
- [ ] Cek database online
- [ ] Cek SSL mode: `?sslmode=require`

### Session Cookie Error
- [ ] Pastikan SESSION_SECRET min 32 karakter
- [ ] Generate ulang: `openssl rand -base64 32`

## Optional: Custom Domain

- [ ] Vercel Dashboard → Project → Settings → Domains
- [ ] Add domain (contoh: `diansmartcourse.id`)
- [ ] Update DNS sesuai instruksi
- [ ] Tunggu propagasi (5-10 menit)

## Optional: Git Integration

- [ ] Push code ke GitHub
- [ ] Vercel Dashboard → Project → Settings → Git
- [ ] Connect repository
- [ ] Enable auto-deploy on push

## Monitoring & Maintenance

- [ ] Bookmark Vercel Dashboard untuk monitoring
- [ ] Bookmark Database Dashboard
- [ ] Setup alerts (optional)
- [ ] Backup database secara berkala

---

## 🎉 Selamat! Website Anda sudah online!

**Next Steps:**
- Share URL ke tim/client
- Monitor traffic di Vercel Analytics
- Update content via admin dashboard
- Deploy update dengan: `vercel --prod`

**Need Help?**
- Lihat `DEPLOY.md` untuk panduan lengkap
- Lihat `DEPLOY-QUICK.md` untuk quick reference
