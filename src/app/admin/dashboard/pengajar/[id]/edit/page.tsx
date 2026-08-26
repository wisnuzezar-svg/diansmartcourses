import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export default async function EditPengajarPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getSession();
  if (session.role !== "ADMIN") {
    redirect("/admin/login");
  }

  const { id } = await params;
  const teacher = await prisma.teacher.findUnique({ where: { id } });

  if (!teacher) {
    redirect("/admin/dashboard/pengajar");
  }

  async function updateTeacher(formData: FormData) {
    "use server";
    const name = String(formData.get("name") ?? "");
    const title = String(formData.get("title") ?? "");
    const avatarUrl = String(formData.get("avatarUrl") ?? "");
    const rating = Number(formData.get("rating") ?? 5);
    const bio = String(formData.get("bio") ?? "");
    const sortOrder = Number(formData.get("sortOrder") ?? 0);

    await prisma.teacher.update({
      where: { id },
      data: {
        name,
        title,
        avatarUrl,
        rating,
        bio,
        sortOrder,
      },
    });

    revalidatePath("/admin/dashboard/pengajar");
    redirect("/admin/dashboard/pengajar");
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <a href="/admin/dashboard/pengajar" className="text-slate-600 hover:text-blue-600 transition text-sm">
            ← Kembali ke Daftar Pengajar
          </a>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8 max-w-2xl">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h1 className="text-2xl font-bold text-slate-800 mb-6">Edit Pengajar</h1>
          
          <form action={updateTeacher} className="space-y-4">
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Nama Lengkap</label>
              <input
                type="text"
                name="name"
                required
                defaultValue={teacher.name}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Nama Panggilan</label>
              <input
                type="text"
                name="title"
                required
                defaultValue={teacher.title}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">URL Avatar</label>
              <input
                type="text"
                name="avatarUrl"
                required
                defaultValue={teacher.avatarUrl}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <p className="text-xs text-slate-500 mt-1">Upload foto ke /public/ lalu masukkan path-nya (contoh: /guru-1.jpg)</p>
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Rating</label>
              <select
                name="rating"
                required
                defaultValue={teacher.rating}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value={5}>★★★★★ (5)</option>
                <option value={4}>★★★★ (4)</option>
                <option value={3}>★★★ (3)</option>
                <option value={2}>★★ (2)</option>
                <option value={1}>★ (1)</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Bio</label>
              <textarea
                name="bio"
                rows={4}
                defaultValue={teacher.bio ?? ""}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Urutan</label>
              <input
                type="number"
                name="sortOrder"
                required
                defaultValue={teacher.sortOrder}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
              >
                Simpan Perubahan
              </button>
              <a
                href="/admin/dashboard/pengajar"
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
