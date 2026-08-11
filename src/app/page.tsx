import { prisma } from "@/lib/prisma";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Keunggulan from "@/components/Keunggulan";
import ProgramSection from "@/components/ProgramSection";
import Pengajar from "@/components/Pengajar";
import Metode from "@/components/Metode";
import Testimoni from "@/components/Testimoni";
import Kontak from "@/components/Kontak";
import Pendaftaran from "@/components/Pendaftaran";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [programs, teachers, testimonials] = await Promise.all([
    prisma.program.findMany({
      where: { active: true },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.teacher.findMany({
      where: { active: true },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.testimonial.findMany({
      where: { active: true },
      orderBy: { sortOrder: "asc" },
    }),
  ]);

  const programItems = programs.map((p) => ({
    ...p,
    features: JSON.parse(p.features) as string[],
  }));

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Keunggulan />
        <ProgramSection programs={programItems} />
        <Pengajar teachers={teachers} />
        <Metode />
        <Testimoni testimonials={testimonials} />
        <Kontak />
        <Pendaftaran />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
