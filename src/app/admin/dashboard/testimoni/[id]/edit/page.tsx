import { redirect } from "next/navigation";
import TestimonialForm from "@/components/TestimonialForm";

export default async function EditTestimonialPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const { prisma } = await import("@/lib/prisma");
  const testimonial = await prisma.testimonial.findUnique({
    where: { id },
  });

  if (!testimonial) {
    redirect("/admin/dashboard/testimoni");
  }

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
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="container mx-auto px-6 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Edit Testimoni</h2>
            <p className="text-slate-600">Update informasi testimoni</p>
          </div>

          <TestimonialForm
            existingTestimonial={testimonial}
            onSubmit={handleSubmit}
          />
        </div>
      </div>
    </div>
  );
}