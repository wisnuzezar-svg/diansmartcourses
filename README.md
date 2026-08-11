# DSC App - Dian Smart Course

Website platform les privat dan kelompok berbasis Next.js dengan Prisma ORM.

## Tech Stack

- **Framework**: Next.js 16.3
- **Database**: PostgreSQL (production) / SQLite (development)
- **ORM**: Prisma
- **Styling**: Tailwind CSS 4
- **Authentication**: Iron Session
- **Language**: TypeScript

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Setup Environment Variables

Copy `.env.example` ke `.env.local`:

```bash
cp .env.example .env.local
```

Edit `.env.local` sesuai kebutuhan.

### 3. Setup Database

```bash
# Generate Prisma Client
npx prisma generate

# Push schema ke database
npx prisma db push

# Seed data awal (optional)
npm run db:seed
```

### 4. Run Development Server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## Available Scripts

- `npm run dev` - Jalankan development server
- `npm run build` - Build untuk production
- `npm run start` - Jalankan production server
- `npm run lint` - Jalankan ESLint
- `npm run db:seed` - Seed database dengan data awal
- `npm run db:push` - Push Prisma schema ke database
- `npm run deploy:check` - Cek kesiapan deployment

## Project Structure

```
dsc-app/
├── prisma/           # Database schema & migrations
├── public/           # Static assets
├── scripts/          # Helper scripts
├── src/
│   ├── app/         # Next.js App Router pages
│   ├── components/  # React components
│   ├── lib/         # Utilities & helpers
│   └── ...
├── .env.example     # Environment variables template
├── DEPLOY.md        # Panduan lengkap deployment
└── DEPLOY-QUICK.md  # Quick reference deployment
```

## 🚀 Deploy ke Vercel

### Quick Start

```bash
# Cek kesiapan deploy
npm run deploy:check

# Install Vercel CLI
npm install -g vercel

# Login & deploy
vercel login
vercel

# Deploy ke production
vercel --prod
```

### Dokumentasi Deployment

- **Panduan Lengkap**: Lihat [DEPLOY.md](./DEPLOY.md)
- **Quick Reference**: Lihat [DEPLOY-QUICK.md](./DEPLOY-QUICK.md)

### Yang Perlu Disiapkan

1. **Database PostgreSQL** (pilih salah satu):
   - Vercel Postgres (recommended)
   - Neon.tech (gratis)
   - Supabase (gratis)

2. **Environment Variables**:
   - `DATABASE_URL` - PostgreSQL connection string
   - `SESSION_SECRET` - Min 32 karakter random string
   - `ADMIN_EMAIL` - Email admin
   - `ADMIN_PASSWORD` - Password admin

## Features

- ✅ Homepage dengan informasi program
- ✅ Form registrasi siswa
- ✅ Admin dashboard
- ✅ Manajemen program, guru, testimonial
- ✅ Authentication & authorization
- ✅ Responsive design

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
