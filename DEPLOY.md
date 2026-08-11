# Panduan Deploy ke Vercel

## Persiapan

### 1. Install Vercel CLI
```bash
npm install -g vercel
```

### 2. Setup Database PostgreSQL

Karena Vercel tidak support SQLite, Anda perlu database PostgreSQL. Pilihan gratis:

#### Opsi A: Vercel Postgres (Recommended)
1. Buka [vercel.com](https://vercel.com)
2. Login/Sign up
3. Buat project baru
4. Pilih tab "Storage" → "Create Database" → "Postgres"
5. Copy connection string yang diberikan

#### Opsi B: Neon (Gratis)
1. Buka [neon.tech](https://neon.tech)
2. Sign up gratis
3. Buat database baru
4. Copy connection string (format: `postgresql://user:pass@host/db`)

#### Opsi C: Supabase (Gratis)
1. Buka [supabase.com](https://supabase.com)
2. Sign up gratis
3. Buat project baru
4. Settings → Database → Connection String (pilih "Connection Pooling")
5. Copy connection string

## Langkah Deploy

### 1. Login ke Vercel
```bash
vercel login
```

### 2. Deploy Project
Jalankan di folder project:
```bash
vercel
```

Akan muncul pertanyaan:
- Set up and deploy? → **Yes**
- Which scope? → Pilih akun Anda
- Link to existing project? → **No**
- What's your project's name? → `dsc-app` (atau nama lain)
- In which directory is your code located? → `./`

### 3. Set Environment Variables

Setelah deploy pertama, set environment variables di Vercel Dashboard atau via CLI:

```bash
vercel env add DATABASE_URL
```
Paste connection string PostgreSQL Anda, contoh:
```
postgresql://user:password@host.region.neon.tech/database?sslmode=require
```

```bash
vercel env add SESSION_SECRET
```
Paste secret random minimal 32 karakter, contoh:
```
your-very-long-random-secret-min-32-chars-here
```

```bash
vercel env add ADMIN_EMAIL
```
```
admin@diansmartcourse.id
```

```bash
vercel env add ADMIN_PASSWORD
```
```
your-secure-admin-password
```

**PENTING**: Set environment variables untuk semua environment (Production, Preview, Development)

### 4. Push Database Schema

Setelah environment variables ter-set, jalankan migrasi:

```bash
# Generate Prisma Client
npx prisma generate

# Push schema ke database PostgreSQL
npx prisma db push

# Seed data awal (optional)
npm run db:seed
```

**Catatan**: Pastikan `DATABASE_URL` di file `.env.local` sudah diset ke PostgreSQL URL production.

### 5. Deploy Ulang
```bash
vercel --prod
```

## Verifikasi

1. Buka URL yang diberikan Vercel (contoh: `https://dsc-app.vercel.app`)
2. Test halaman utama
3. Test fitur registrasi
4. Login ke admin dashboard

## Troubleshooting

### Error: Prisma Client not generated
```bash
vercel env pull .env.local
npx prisma generate
vercel --prod
```

### Error: Database connection
- Pastikan DATABASE_URL benar
- Pastikan database PostgreSQL online
- Cek connection string format: `postgresql://user:pass@host:port/db?sslmode=require`

### Error: Session cookie
- Pastikan SESSION_SECRET minimal 32 karakter
- Generate dengan: `openssl rand -base64 32`

## Update Website

Setiap kali ada perubahan code:

```bash
# Deploy ke preview
vercel

# Deploy ke production
vercel --prod
```

Atau setup Git integration di Vercel Dashboard untuk auto-deploy saat push ke GitHub.

## Database Migration

Jika ada perubahan schema:

1. Edit `prisma/schema.prisma`
2. Generate migration:
   ```bash
   npx prisma migrate dev --name describe_changes
   ```
3. Push ke production:
   ```bash
   npx prisma migrate deploy
   ```
4. Deploy ulang:
   ```bash
   vercel --prod
   ```

## Custom Domain (Optional)

1. Buka Vercel Dashboard → Project Settings → Domains
2. Add domain Anda (contoh: `diansmartcourse.id`)
3. Ikuti instruksi DNS configuration

## Monitoring

- Lihat logs: `vercel logs`
- Lihat analytics di Vercel Dashboard
- Monitor database di provider dashboard (Neon/Supabase/Vercel Postgres)
