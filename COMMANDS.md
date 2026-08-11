# 🎯 Vercel Deploy - Command Cheat Sheet

## 🚀 Quick Deploy (Untuk yang Buru-buru)

```bash
# 1. Install CLI
npm install -g vercel

# 2. Login
vercel login

# 3. Deploy
vercel

# 4. Set env vars (di Vercel Dashboard)
# DATABASE_URL, SESSION_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD

# 5. Push database
npx prisma db push

# 6. Production deploy
vercel --prod
```

## 📦 Vercel CLI Commands

```bash
# Login/Logout
vercel login
vercel logout

# Deploy
vercel                    # Deploy ke preview
vercel --prod            # Deploy ke production
vercel --yes             # Skip konfirmasi

# Environment Variables
vercel env ls                           # List semua env vars
vercel env add VARIABLE_NAME            # Tambah env var
vercel env rm VARIABLE_NAME             # Hapus env var
vercel env pull .env.local              # Pull env vars ke local

# Logs & Info
vercel logs                             # Lihat logs
vercel logs --follow                    # Follow logs real-time
vercel ls                               # List projects
vercel inspect                          # Info deployment

# Domains
vercel domains ls                       # List domains
vercel domains add domain.com           # Tambah domain

# Rollback
vercel rollback                         # Rollback ke deployment sebelumnya
```

## 🗄️ Prisma Commands

```bash
# Generate Client
npx prisma generate

# Database Schema
npx prisma db push                      # Push schema ke DB (dev)
npx prisma db pull                      # Pull schema dari DB
npx prisma migrate dev --name desc      # Create migration
npx prisma migrate deploy               # Deploy migrations (prod)
npx prisma migrate reset                # Reset database (WARNING!)

# Seed
npm run db:seed

# Studio (GUI)
npx prisma studio                       # Open Prisma Studio
```

## 🛠️ Project Commands

```bash
# Development
npm run dev                             # Start dev server
npm run build                           # Build untuk production
npm run start                           # Start production server

# Database
npm run db:push                         # Push Prisma schema
npm run db:seed                         # Seed database
npm run db:migrate                      # Deploy migrations

# Deployment
npm run deploy:check                    # Cek kesiapan deploy

# Linting
npm run lint                            # Run ESLint
```

## 🔑 Generate Secret Key

```bash
# Linux/Mac (OpenSSL)
openssl rand -base64 32

# Windows PowerShell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))

# Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"

# Online
# https://generate-secret.vercel.app/32
```

## 🌐 Database Connection Strings

```bash
# PostgreSQL (Standard)
postgresql://user:password@host:5432/database?sslmode=require

# PostgreSQL (Connection Pooling - Neon)
postgresql://user:password@host:5432/database?sslmode=require&connection_limit=10

# Supabase (Pooler)
postgresql://user:password@host:6543/database?pgbouncer=true
```

## 🔍 Debugging Commands

```bash
# Vercel Logs
vercel logs                             # Latest logs
vercel logs --follow                    # Real-time logs
vercel logs [deployment-url]            # Logs untuk deployment tertentu

# Build Logs
npm run build                           # Test build locally

# Prisma Logs
DATABASE_URL="your-url" npx prisma db push --verbose

# Check Environment
vercel env pull .env.local
cat .env.local
```

## 📊 Monitoring & Analytics

```bash
# Vercel Dashboard
https://vercel.com/dashboard

# Specific Project
https://vercel.com/[username]/[project]

# Analytics
https://vercel.com/[username]/[project]/analytics

# Logs
https://vercel.com/[username]/[project]/logs
```

## 🔄 Update Workflow

```bash
# 1. Make changes to code
# 2. Test locally
npm run dev

# 3. Build & test
npm run build

# 4. Deploy preview
vercel

# 5. Test preview URL
# 6. Deploy to production
vercel --prod
```

## 🐛 Common Fixes

```bash
# Prisma Client issues
npx prisma generate
vercel --prod

# Clear cache & rebuild
rm -rf .next node_modules
npm install
npm run build

# Reset database (WARNING!)
npx prisma migrate reset
npx prisma db push
npm run db:seed

# Pull production env vars
vercel env pull .env.local
```

## 📝 Git Integration Commands

```bash
# Push to Git (auto-deploy if integrated)
git add .
git commit -m "Deploy to production"
git push origin main

# Tag release
git tag v1.0.0
git push --tags
```

## 🎨 Useful One-Liners

```bash
# Full redeploy
vercel --prod --force

# Deploy with specific name
vercel --name my-project

# Deploy to specific team
vercel --scope team-name

# Production URL
vercel --prod | tail -1

# Environment variables dari file
cat .env | xargs -I {} vercel env add {}
```

## 🆘 Emergency Commands

```bash
# Rollback immediately
vercel rollback

# Cancel ongoing deployment
vercel cancel

# List all deployments
vercel ls

# Remove project
vercel remove project-name
```

## 📱 Shortcuts

```bash
# Alias untuk commands sering dipakai
alias vdeploy="vercel --prod"
alias vlog="vercel logs --follow"
alias venv="vercel env pull .env.local"
alias pgen="npx prisma generate"
alias ppush="npx prisma db push"

# Tambahkan ke .bashrc atau .zshrc
```

---

💡 **Pro Tips:**
- Gunakan `vercel --yes` untuk skip konfirmasi
- Set `VERCEL_ORG_ID` dan `VERCEL_PROJECT_ID` untuk deploy otomatis
- Bookmark Vercel Dashboard untuk monitoring cepat
- Gunakan `vercel env pull` sebelum development lokal

📚 **Dokumentasi Lengkap:**
- Vercel: https://vercel.com/docs
- Prisma: https://prisma.io/docs
- Next.js: https://nextjs.org/docs
