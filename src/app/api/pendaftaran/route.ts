import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { registrationSchema } from "@/lib/validations";
import type { JenisLes } from "@prisma/client";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const raw = {
      nama: String(formData.get("nama") ?? ""),
      jenjang: String(formData.get("jenjang") ?? ""),
      mataPelajaran: String(formData.get("mata-pelajaran") ?? ""),
      noWhatsapp: String(formData.get("no-whatsapp") ?? ""),
      jenisLes: String(formData.get("lesson-type") ?? ""),
    };

    const parsed = registrationSchema.safeParse(raw);
    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message ?? "Data tidak valid";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const data = parsed.data;

    const registration = await prisma.registration.create({
      data: {
        nama: data.nama,
        jenjang: data.jenjang,
        mataPelajaran: data.mataPelajaran,
        noWhatsapp: data.noWhatsapp,
        jenisLes: (data.jenisLes === "privat" ? "PRIVAT" : "KELOMPOK") as JenisLes,
      },
    });

    return NextResponse.json({ ok: true, id: registration.id, nomor: registration.nomor });
  } catch {
    return NextResponse.json({ error: "Terjadi kesalahan server" }, { status: 500 });
  }
}
