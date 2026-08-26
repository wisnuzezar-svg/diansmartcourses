import { redirect } from "next/navigation";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { updateStatus, deleteRegistration } from "@/lib/actions";
import { statusLabels, statusColors, jenisLesLabels, formatDate, formatNomor } from "@/lib/format";
import LogoutButton from "./LogoutButton";
import type { RegistrationStatus } from "@prisma/client";

export const dynamic = "force-dynamic";

const statusOptions: RegistrationStatus[] = ["PENDING", "ACCEPTED", "SELESAI_TRIAL"];
const jenjangOptions = [
  "SD Kelas 1-6",
  "SMP Kelas 7-9",
  "SMA Kelas 10-12",
  "TKA & UTBK",
  "Umum & Bahasa",
];

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; jenjang?: string }>;
}) {
  const session = await getSession();
  if (session.role !== "ADMIN") {
    redirect("/admin/login");
  }

  const { status, jenjang } = await searchParams;

  const where: { status?: RegistrationStatus; jenjang?: string } = {};
  if (status && statusOptions.includes(status as RegistrationStatus)) {
    where.status = status as RegistrationStatus;
  }
  if (jenjang && jenjangOptions.includes(jenjang)) {
    where.jenjang = jenjang;
  }

  const [registrations, total, testimonialCount, pendingCount, programCount, teacherCount] = await Promise.all([
    prisma.registration.findMany({
      where,
      orderBy: { createdAt: "desc" },
    }),
    prisma.registration.count(),
    prisma.testimonial.count({ where: { active: true } }),
    prisma.registration.count({ where: { status: "PENDING" } }),
    prisma.program.count({ where: { active: true } }),
    prisma.teacher.count({ where: { active: true } }),
  ]);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.jpeg"
              alt="Logo"
              width={36}
              height={36}
              className="rounded-full object-cover"
            />
            <div>
              <h1 className="text-lg font-bold text-slate-800">Dashboard Admin</h1>
              <p className="text-sm text-slate-500">
                {total} total pendaftaran · {registrations.length} ditampilkan · {pendingCount > 0 && <span className="font-bold text-orange-600">{pendingCount} pending</span>}
              </p>
              <p className="text-xs text-slate-400">
                {programCount} program · {teacherCount} pengajar · {testimonialCount} testimoni
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/admin/dashboard/program"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition text-sm font-semibold"
            >
              Program
            </a>
            <a
              href="/admin/dashboard/pengajar"
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition text-sm font-semibold"
            >
              Pengajar
            </a>
            <a
              href="/admin/dashboard/testimoni"
              className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition text-sm font-semibold relative"
            >
              Testimoni
            </a>
            <a
              href="/api/admin/registrations/export"
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition text-sm font-semibold"
            >
              Export CSV
            </a>
            <a
              href="/"
              target="_blank"
              rel="noopener"
              className="text-slate-600 hover:text-blue-600 transition text-sm"
            >
              Lihat Situs
            </a>
            <LogoutButton />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        {/* Filter */}
        <form method="GET" className="bg-white rounded-xl shadow-sm p-4 mb-6 flex flex-wrap gap-4 items-end">
          <div>
            <label className="block text-slate-600 text-sm font-semibold mb-1">Status</label>
            <select
              name="status"
              className="px-3 py-2 border border-slate-300 rounded-lg"
              defaultValue={status ?? ""}
            >
              <option value="">Semua Status</option>
              {statusOptions.map((s) => (
                <option key={s} value={s}>
                  {statusLabels[s]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-slate-600 text-sm font-semibold mb-1">Jenjang</label>
            <select
              name="jenjang"
              className="px-3 py-2 border border-slate-300 rounded-lg"
              defaultValue={jenjang ?? ""}
            >
              <option value="">Semua Jenjang</option>
              {jenjangOptions.map((j) => (
                <option key={j} value={j}>
                  {j}
                </option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
          >
            Filter
          </button>
          {(status || jenjang) && (
            <a href="/admin/dashboard" className="text-slate-500 hover:text-blue-600 transition text-sm">
              Reset
            </a>
          )}
        </form>

        {/* Tabel */}
        <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-100 text-slate-700 text-left">
                <th className="px-4 py-3 font-semibold">No</th>
                <th className="px-4 py-3 font-semibold">Nama</th>
                <th className="px-4 py-3 font-semibold">Jenjang</th>
                <th className="px-4 py-3 font-semibold">Mata Pelajaran</th>
                <th className="px-4 py-3 font-semibold">WhatsApp</th>
                <th className="px-4 py-3 font-semibold">Jenis Les</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Tanggal</th>
                <th className="px-4 py-3 font-semibold">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {registrations.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-4 py-8 text-center text-slate-500">
                    Belum ada pendaftaran.
                  </td>
                </tr>
              ) : (
                registrations.map((r) => (
                  <tr key={r.id} className="border-t border-slate-100 hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold text-slate-700">
                      {formatNomor(r.nomor)}
                    </td>
                    <td className="px-4 py-3 text-slate-700">{r.nama}</td>
                    <td className="px-4 py-3 text-slate-600">{r.jenjang}</td>
                    <td className="px-4 py-3 text-slate-600">{r.mataPelajaran}</td>
                    <td className="px-4 py-3 text-slate-600">{r.noWhatsapp}</td>
                    <td className="px-4 py-3 text-slate-600">{jenisLesLabels[r.jenisLes]}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusColors[r.status]}`}>
                        {statusLabels[r.status]}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-500">{formatDate(r.createdAt)}</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-col gap-1">
                        {statusOptions.map((s) =>
                          s !== r.status ? (
                            <form key={s} action={updateStatus.bind(null, r.id, s)}>
                              <button
                                type="submit"
                                className="text-xs text-blue-600 hover:text-blue-800 hover:underline"
                              >
                                {statusLabels[s]}
                              </button>
                            </form>
                          ) : null
                        )}
                        <form action={deleteRegistration.bind(null, r.id)}>
                          <button
                            type="submit"
                            className="text-xs text-red-600 hover:text-red-800 hover:underline"
                          >
                            Hapus
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
