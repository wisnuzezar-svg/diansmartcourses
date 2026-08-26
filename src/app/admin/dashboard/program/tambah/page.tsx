import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export default async function TambahProgramPage() {
  const session = await getSession();
  if (session.role !== "ADMIN") {
    redirect("/admin/login");
  }

  async function createProgram(formData: FormData) {
    "use server";
    const title = String(formData.get("title") ?? "");
    const jenjang = String(formData.get("jenjang") ?? "");
    const mode = String(formData.get("mode") ?? "");
    const icon = String(formData.get("icon") ?? "");
    const iconBg = String(formData.get("iconBg") ?? "");
    const iconColor = String(formData.get("iconColor") ?? "");
    const sortOrder = Number(formData.get("sortOrder") ?? 0);
    
    const features = [];
    for (let i = 1; i <= 5; i++) {
      const feature = String(formData.get(`feature${i}`) ?? "").trim();
      if (feature) features.push(feature);
    }

    await prisma.program.create({
      data: {
        title,
        jenjang,
        mode,
        icon,
        iconBg,
        iconColor,
        features: JSON.stringify(features),
        sortOrder,
        active: true,
      },
    });

    revalidatePath("/admin/dashboard/program");
    redirect("/admin/dashboard/program");
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <a href="/admin/dashboard/program" className="text-slate-600 hover:text-blue-600 transition text-sm">
            ← Kembali ke Daftar Program
          </a>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8 max-w-2xl">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h1 className="text-2xl font-bold text-slate-800 mb-6">Tambah Program Baru</h1>
          
          <form action={createProgram} className="space-y-4">
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Judul Program</label>
              <input
                type="text"
                name="title"
                required
                placeholder="SD Kelas 1-6"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Jenjang</label>
              <input
                type="text"
                name="jenjang"
                required
                placeholder="sd"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Mode</label>
              <input
                type="text"
                name="mode"
                required
                placeholder="Privat/Kelompok"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Icon</label>
              <input
                type="text"
                name="icon"
                required
                placeholder="child"
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <p className="text-xs text-slate-500 mt-1">Contoh: child, school, university, graduation, book</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Background Icon</label>
                <input
                  type="text"
                  name="iconBg"
                  required
                  placeholder="bg-blue-100"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Warna Icon</label>
                <input
                  type="text"
                  name="iconColor"
                  required
                  placeholder="text-blue-600"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Urutan</label>
              <input
                type="number"
                name="sortOrder"
                required
                defaultValue={0}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-2">Fitur (maksimal 5)</label>
              {[1, 2, 3, 4, 5].map((i) => (
                <input
                  key={i}
                  type="text"
                  name={`feature${i}`}
                  placeholder={`Fitur ${i}`}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 mb-2"
                />
              ))}
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
              >
                Simpan Program
              </button>
              <a
                href="/admin/dashboard/program"
                className="bg-slate-200 text-slate-700 px-6 py-2 rounded-lg hover:bg-slate-300 transition font-semibold"
              >
                Batal
              </a>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
