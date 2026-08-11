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
