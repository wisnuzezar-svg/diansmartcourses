# 🔧 Troubleshooting - Common Issues

## 1. Prisma Client Error

### Error: "PrismaClient is unable to run in the browser"

**Penyebab**: Prisma Client digunakan di komponen client-side

**Solusi**:
- Pastikan `'use server'` ada di file yang menggunakan Prisma
- Atau buat API route untuk database operations
- Gunakan Server Components, bukan Client Components

### Error: "Prisma Client not generated"

**Solusi**:
```bash
npx prisma generate
vercel --prod
```

## 2. Database Connection Issues

### Error: "Can't reach database server"

**Solusi**:
1. Cek DATABASE_URL format:
   ```
   postgresql://user:password@host:5432/database?sslmode=require
   ```
2. Pastikan database online
3. Cek firewall/network restrictions
4. Tambahkan `?sslmode=require` di akhir URL

### Error: "SSL connection required"

**Solusi**: Tambahkan parameter SSL di DATABASE_URL:
```
?sslmode=require
# atau
?ssl=true
```

### Error: "Too many connections"

**Solusi**:
1. Gunakan connection pooling
2. Untuk Neon: gunakan pooled connection string
3. Tambahkan di DATABASE_URL:
   ```
   ?connection_limit=5&pool_timeout=10
   ```

## 3. Build Errors

### Error: "Module not found"

**Solusi**:
```bash
# Hapus node_modules dan lock file
rm -rf node_modules package-lock.json
npm install
vercel --prod
```

### Error: "Type error in TypeScript"

**Solusi**:
1. Cek error di terminal
2. Fix type errors locally
3. Test build local: `npm run build`
4. Deploy ulang

### Error: "Out of memory"

**Solusi**:
- Upgrade Vercel plan (jika diperlukan)
- Atau optimize build dengan:
  ```json
  // next.config.ts
  export default {
    experimental: {
      workerThreads: false,
      cpus: 1
    }
  }
  ```

## 4. Environment Variables

### Error: "process.env.XXX is undefined"

**Solusi**:
1. Set di Vercel Dashboard:
   - Project → Settings → Environment Variables
2. Pastikan set untuk environment yang benar (Production/Preview/Development)
3. Redeploy setelah set env vars:
   ```bash
   vercel --prod
   ```

### Error: "SESSION_SECRET must be at least 32 characters"

**Solusi**: Generate secret yang lebih panjang:
```bash
# Linux/Mac:
openssl rand -base64 32

# Windows PowerShell:
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))

# Atau manual: buat string random min 32 karakter
```

## 5. Deployment Issues

### Error: "Command 'vercel' not found"

**Solusi**:
```bash
# Install global
npm install -g vercel

# Atau gunakan npx
npx vercel
```

### Error: "No access to project"

**Solusi**:
1. Login ulang: `vercel login`
2. Pilih scope/team yang benar saat deploy
3. Atau invite akun Anda ke project

### Deployment stuck/timeout

**Solusi**:
1. Cancel dan deploy ulang
2. Cek Vercel status: https://vercel.com/status
3. Cek build logs untuk error spesifik

## 6. Runtime Errors

### Error 500: Internal Server Error

**Solusi**:
1. Cek Vercel logs: `vercel logs` atau di Dashboard
2. Common causes:
   - Database connection error
   - Missing environment variables
   - Uncaught exceptions in API routes

### Error 404: Page Not Found

**Solusi**:
1. Cek routing di `src/app/`
2. Pastikan file structure benar
3. Clear cache dan rebuild

### Error: "CORS policy blocked"

**Solusi**: Tambahkan CORS headers di `next.config.ts`:
```typescript
const nextConfig = {
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Access-Control-Allow-Methods', value: 'GET,POST,PUT,DELETE' },
        ],
      },
    ];
  },
};
```

## 7. Performance Issues

### Website lambat load

**Solusi**:
1. Optimize images (gunakan Next.js Image component)
2. Enable caching
3. Use React Server Components
4. Check database query performance
5. Add database indexes

### Database query lambat

**Solusi**:
```prisma
// Tambah index di schema.prisma
model Registration {
  id     String @id
  nomor  Int    @unique
  status String
  
  @@index([status]) // Tambahkan index
  @@index([createdAt])
}
```

Setelah update schema:
```bash
npx prisma db push
```

## 8. Migration Issues

### Error: "Migration failed"

**Solusi**:
```bash
# Reset database (WARNING: data akan hilang!)
npx prisma migrate reset

# Atau push schema langsung
npx prisma db push --force-reset
```

### Error: "Drift detected"

**Solusi**:
```bash
# Pull schema dari database
npx prisma db pull

# Atau push schema Anda
npx prisma db push
```

## 9. Admin Dashboard Issues

### Tidak bisa login

**Solusi**:
1. Cek ADMIN_EMAIL dan ADMIN_PASSWORD di env vars
2. Cek SESSION_SECRET sudah di-set
3. Clear browser cookies
4. Cek database connection

### Session expired terus

**Solusi**:
1. Pastikan SESSION_SECRET konsisten (tidak berubah)
2. Check cookie settings di iron-session config
3. Pastikan HTTPS di production

## 10. Getting Help

### Cek Logs

```bash
# Via CLI
vercel logs

# Atau di Dashboard:
# Project → Deployments → Click deployment → Logs
```

### Debug Mode

Tambahkan di `.env.local`:
```
DEBUG=*
NODE_ENV=development
```

### Vercel Support

- Docs: https://vercel.com/docs
- Community: https://github.com/vercel/vercel/discussions
- Support: https://vercel.com/support

### Prisma Support

- Docs: https://www.prisma.io/docs
- Community: https://github.com/prisma/prisma/discussions

---

## Masih Ada Masalah?

1. Copy error message lengkap
2. Cek logs di Vercel Dashboard
3. Search error di Google/StackOverflow
4. Tanya di community forum
5. Buat issue di GitHub repo

**Tips**: Sertakan:
- Error message lengkap
- Steps to reproduce
- Environment (Node version, OS, dll)
- Relevant code snippets
