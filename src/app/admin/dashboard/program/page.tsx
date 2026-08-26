import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import LogoutButton from "../LogoutButton";

export default async function ProgramDashboardPage() {
  const session = await getSession();
  if (session.role !== "ADMIN") {
    redirect("/admin/login");
  }

  const programs = await prisma.program.findMany({
    where: { active: true },
    orderBy: { sortOrder: "asc" },
  });

  async function deleteProgram(id: string) {
    "use server";
    await prisma.program.update({
      where: { id },
      data: { active: false },
    });
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <a
              href="/admin/dashboard"
              className="text-slate-600 hover:text-blue-600 transition text-sm"
            >
              ← Dashboard
            </a>
            <h1 className="text-lg font-bold text-slate-800">Kelola Program</h1>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/admin/dashboard/program/tambah"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
            >
              Tambah Program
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
        <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-100 text-slate-700 text-left">
                <th className="px-4 py-3 font-semibold">Urutan</th>
                <th className="px-4 py-3 font-semibold">Judul</th>
                <th className="px-4 py-3 font-semibold">Jenjang</th>
                <th className="px-4 py-3 font-semibold">Mode</th>
                <th className="px-4 py-3 font-semibold">Fitur</th>
                <th className="px-4 py-3 font-semibold">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {programs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                    Belum ada program. <a href="/admin/dashboard/program/tambah" className="text-blue-600 hover:underline">Tambah program pertama</a>
                  </td>
                </tr>
              ) : (
                programs.map((program) => (
                  <tr key={program.id} className="border-t border-slate-100 hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold text-slate-700">{program.sortOrder}</td>
                    <td className="px-4 py-3 text-slate-800 font-medium">{program.title}</td>
                    <td className="px-4 py-3 text-slate-600">{program.jenjang}</td>
                    <td className="px-4 py-3 text-slate-600">{program.mode}</td>
                    <td className="px-4 py-3 text-slate-600">
                      <ul className="text-xs list-disc list-inside">
                        {JSON.parse(program.features).map((f: string, i: number) => (
                          <li key={i}>{f}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <a
                          href={`/admin/dashboard/program/${program.id}/edit`}
                          className="text-blue-600 hover:text-blue-800 text-sm"
                        >
                          Edit
                        </a>
                        <form action={deleteProgram.bind(null, program.id)}>
                          <button
                            type="submit"
                            className="text-red-600 hover:text-red-800 text-sm"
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
