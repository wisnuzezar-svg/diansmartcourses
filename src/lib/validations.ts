import { z } from "zod";

export const registrationSchema = z.object({
  nama: z.string().min(2, "Nama minimal 2 karakter").trim(),
  jenjang: z
    .string()
    .min(1, "Pilih jenjang")
    .refine(
      (v) =>
        ["SD Kelas 1-6", "SMP Kelas 7-9", "SMA Kelas 10-12", "TKA & UTBK", "Umum & Bahasa"].includes(v),
      "Jenjang tidak valid"
    ),
  mataPelajaran: z.string().min(2, "Mata pelajaran minimal 2 karakter").trim(),
  noWhatsapp: z
    .string()
    .regex(/^[0-9+\-\s]{9,16}$/, "Nomor WhatsApp tidak valid"),
  jenisLes: z.enum(["privat", "kelompok"]),
});

export type RegistrationInput = z.infer<typeof registrationSchema>;

// Rate limiter menggunakan in-memory store (untuk production pakai Redis)
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(ip: string, maxRequests = 3, windowMs = 60000): boolean {
  const now = Date.now();
  const record = rateLimitStore.get(ip);

  if (!record || now > record.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (record.count >= maxRequests) {
    return false;
  }

  record.count++;
  return true;
}

// Cleanup old entries setiap 5 menit
setInterval(() => {
  const now = Date.now();
  for (const [ip, record] of rateLimitStore.entries()) {
    if (now > record.resetAt) {
      rateLimitStore.delete(ip);
    }
  }
}, 5 * 60 * 1000);
