import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAdmin } from "@/lib/auth";
import { formatNomor, jenisLesLabels, statusLabels } from "@/lib/format";

export const dynamic = "force-dynamic";

function esc(v: string): string {
  return /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
}

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rows = await prisma.registration.findMany({ orderBy: { createdAt: "desc" } });

  const header = [
    "No",
    "Nama",
    "Jenjang",
    "Mata Pelajaran",
    "WhatsApp",
    "Jenis Les",
    "Status",
    "Tanggal",
  ];

  const csv = [
    header.join(","),
    ...rows.map((r) =>
      [
        formatNomor(r.nomor),
        r.nama,
        r.jenjang,
        r.mataPelajaran,
        r.noWhatsapp,
        jenisLesLabels[r.jenisLes],
        statusLabels[r.status],
        r.createdAt.toISOString(),
      ]
        .map(esc)
        .join(",")
    ),
  ].join("\r\n");

  // ﻿ BOM agar Excel membaca UTF-8 Indonesia dengan benar
  return new Response("﻿" + csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="pendaftaran.csv"',
    },
  });
}
