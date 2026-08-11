# 🚀 Quick Start - Deploy ke Vercel

## Ringkasan Cepat

```bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Login
vercel login

# 3. Deploy
vercel

# 4. Deploy ke production
vercel --prod
```

## Environment Variables yang Diperlukan

Set di Vercel Dashboard atau via CLI:

```bash
DATABASE_URL=postgresql://user:pass@host/db?sslmode=require
SESSION_SECRET=min-32-karakter-random-string
ADMIN_EMAIL=admin@diansmartcourse.id
ADMIN_PASSWORD=your-secure-password
```

## Database PostgreSQL Gratis

- **Vercel Postgres**: [vercel.com/storage](https://vercel.com/storage) (Recommended)
- **Neon**: [neon.tech](https://neon.tech)
- **Supabase**: [supabase.com](https://supabase.com)

## Setelah Deploy

```bash
# Push database schema
npx prisma db push

# Seed data (optional)
npm run db:seed
```

## Troubleshooting

**Error Prisma?**
```bash
npx prisma generate
vercel --prod
```

**Database connection error?**
- Pastikan DATABASE_URL benar
- Format: `postgresql://user:pass@host:port/db?sslmode=require`

**Session error?**
- SESSION_SECRET minimal 32 karakter
- Generate: `openssl rand -base64 32`

## Cek Kesiapan Deploy

```bash
node scripts/deploy-check.js
```

---

📖 Panduan lengkap: Lihat **DEPLOY.md**
