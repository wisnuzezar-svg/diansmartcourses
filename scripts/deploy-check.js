#!/usr/bin/env node

/**
 * Script helper untuk deployment ke Vercel
 * Jalankan dengan: node scripts/deploy-check.js
 */

const fs = require('fs');
const path = require('path');

console.log('🔍 Memeriksa kesiapan deployment...\n');

const checks = {
  pass: [],
  warn: [],
  fail: []
};

// Check 1: Package.json exists
if (fs.existsSync('package.json')) {
  checks.pass.push('✓ package.json ditemukan');
} else {
  checks.fail.push('✗ package.json tidak ditemukan');
}

// Check 2: Next.js config
if (fs.existsSync('next.config.ts') || fs.existsSync('next.config.js')) {
  checks.pass.push('✓ Next.js config ditemukan');
} else {
  checks.fail.push('✗ Next.js config tidak ditemukan');
}

// Check 3: Prisma schema
if (fs.existsSync('prisma/schema.prisma')) {
  const schema = fs.readFileSync('prisma/schema.prisma', 'utf-8');
  if (schema.includes('provider = "postgresql"')) {
    checks.pass.push('✓ Prisma schema menggunakan PostgreSQL');
  } else {
    checks.warn.push('⚠ Prisma schema tidak menggunakan PostgreSQL (diperlukan untuk Vercel)');
  }
} else {
  checks.warn.push('⚠ Prisma schema tidak ditemukan');
}

// Check 4: Environment variables
if (fs.existsSync('.env.example')) {
  checks.pass.push('✓ .env.example ditemukan (panduan untuk production)');
} else {
  checks.warn.push('⚠ .env.example tidak ditemukan');
}

// Check 5: Vercel config
if (fs.existsSync('vercel.json')) {
  checks.pass.push('✓ vercel.json ditemukan');
} else {
  checks.warn.push('⚠ vercel.json tidak ditemukan (opsional, tapi direkomendasikan)');
}

// Check 6: Build script
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf-8'));
if (pkg.scripts && pkg.scripts.build) {
  if (pkg.scripts.build.includes('prisma generate')) {
    checks.pass.push('✓ Build script sudah include "prisma generate"');
  } else {
    checks.warn.push('⚠ Build script tidak include "prisma generate"');
  }
} else {
  checks.fail.push('✗ Build script tidak ditemukan');
}

// Check 7: .gitignore
if (fs.existsSync('.gitignore')) {
  const gitignore = fs.readFileSync('.gitignore', 'utf-8');
  if (gitignore.includes('.env') && gitignore.includes('.db')) {
    checks.pass.push('✓ .gitignore sudah include .env dan .db files');
  } else {
    checks.warn.push('⚠ .gitignore mungkin belum lengkap');
  }
}

// Print results
console.log('📋 Hasil Pemeriksaan:\n');

if (checks.pass.length > 0) {
  console.log('✅ PASS:');
  checks.pass.forEach(msg => console.log('  ' + msg));
  console.log('');
}

if (checks.warn.length > 0) {
  console.log('⚠️  WARNING:');
  checks.warn.forEach(msg => console.log('  ' + msg));
  console.log('');
}

if (checks.fail.length > 0) {
  console.log('❌ FAIL:');
  checks.fail.forEach(msg => console.log('  ' + msg));
  console.log('');
}

// Summary
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
if (checks.fail.length === 0) {
  console.log('✅ Project siap untuk di-deploy ke Vercel!\n');
  console.log('Langkah selanjutnya:');
  console.log('1. Setup database PostgreSQL (Vercel Postgres/Neon/Supabase)');
  console.log('2. Jalankan: vercel login');
  console.log('3. Jalankan: vercel');
  console.log('4. Set environment variables di Vercel Dashboard');
  console.log('5. Jalankan: npx prisma db push');
  console.log('6. Jalankan: vercel --prod\n');
  console.log('Lihat DEPLOY.md untuk panduan lengkap.');
} else {
  console.log('❌ Ada masalah yang harus diperbaiki sebelum deploy.\n');
  console.log('Perbaiki issue di atas, lalu jalankan script ini lagi.');
}
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
