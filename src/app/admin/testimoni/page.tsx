import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import LogoutButton from "../dashboard/LogoutButton";
import TestimonialForm from "@/components/TestimonialForm";

const AdminLayout = ({ children }: { children: React.ReactNode }) => (
  <div className="min-h-screen bg-slate-50">
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <h1 className="text-lg font-bold text-slate-800">Dashboard Admin - Testimoni</h1>
        </div>
        <div className="flex items-center gap-3">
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
      {children}
    </main>
  </div>
);

export default async function TestimoniAdminPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const session = await getSession();
  if (session.role !== "ADMIN") {
    redirect("/admin/login");
  }

  const { id } = await searchParams;
  const existingTestimonial = id ? await prisma.testimonial.findUnique({
    where: { id },
  }) : null;

  async function handleSubmit(data: { name: string; role: string; rating: number; quote: string; avatarUrl: string }, testimonialId?: string) {
    "use server";

    if (testimonialId) {
      await prisma.testimonial.update({
        where: { id: testimonialId },
        data: {
          ...data,
          active: true,
        },
      });
    } else {
      await prisma.testimonial.create({
        data: {
          ...data,
          active: true,
          sortOrder: (await prisma.testimonial.count({ where: { active: true } })) + 1,
        },
      });
    }
  }

  return (
    <AdminLayout>
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">
            {existingTestimonial ? "Edit Testimoni" : "Tambah Testimoni Baru"}
          </h2>
          <p className="text-slate-600">
            {existingTestimonial ? "Update informasi testimoni" : "Buat testimoni baru untuk ditampilkan di halaman situs"}
          </p>
        </div>

        <TestimonialForm
          existingTestimonial={existingTestimonial}
          onSubmit={handleSubmit}
        />
      </div>
    </AdminLayout>
  );
}