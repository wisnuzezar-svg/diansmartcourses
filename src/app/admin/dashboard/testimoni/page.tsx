import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import LogoutButton from "../LogoutButton";

export default async function TestimoniDashboardPage() {
  const session = await getSession();
  if (session.role !== "ADMIN") {
    redirect("/admin/login");
  }

  const testimonials = await prisma.testimonial.findMany({
    where: { active: true },
    orderBy: { sortOrder: "asc" },
  });

  async function deleteTestimonial(id: string) {
    "use server";
    await prisma.testimonial.update({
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
            <h1 className="text-lg font-bold text-slate-800">Testimoni</h1>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/admin/dashboard/testimoni/tambah"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
            >
              Tambah Testimoni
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
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-slate-800 mb-4">
            Daftar Testimoni ({testimonials.length})
          </h2>

          {testimonials.length === 0 ? (
            <div className="text-center py-8 text-slate-500">
              Belum ada testimoni. <a href="/admin/dashboard/testimoni/tambah">Tambah testimoni pertama</a>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="border border-slate-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-slate-800">{testimonial.name}</h3>
                    <form action={deleteTestimonial.bind(null, testimonial.id)}>
                      <button
                        type="submit"
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        Hapus
                      </button>
                    </form>
                  </div>
                  <p className="text-sm text-slate-600 mb-2">{testimonial.role}</p>
                  <div className="flex text-yellow-400 mb-2">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                  <p className="text-sm text-slate-700">"{testimonial.quote}"</p>
                  <div className="mt-3">
                    <a
                      href={`/admin/dashboard/testimoni/${testimonial.id}/edit`}
                      className="text-blue-600 hover:text-blue-800 text-sm"
                    >
                      Edit →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}