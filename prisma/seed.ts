import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Program — data asli dari landing page
  const programs = [
    {
      title: "SD Kelas 1-6",
      jenjang: "sd",
      features: ["Matematika & IPA", "Bahasa Indonesia", "Bahasa Inggris Dasar"],
      icon: "child",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      mode: "Privat/Kelompok",
      sortOrder: 1,
    },
    {
      title: "SMP Kelas 7-9",
      jenjang: "smp",
      features: ["Matematika & IPA", "Bahasa Indonesia & Sastra", "Bahasa Inggris & TPA"],
      icon: "school",
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      mode: "Privat/Kelompok",
      sortOrder: 2,
    },
    {
      title: "SMA Kelas 10-12",
      jenjang: "sma",
      features: ["IPA & IPS (Terpadu)", "Matematika & Kimia", "Persiapan Ujian Nasional"],
      icon: "university",
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      mode: "Privat/Kelompok",
      sortOrder: 3,
    },
    {
      title: "TKA & UTBK",
      jenjang: "sma",
      features: ["Tes Kompetensi Akademik (TKA)", "UTBK - Tes Potensi Skolastik", "Try Out & Pembahasan Intensif"],
      icon: "graduation",
      iconBg: "bg-indigo-100",
      iconColor: "text-indigo-600",
      mode: "Privat/Kelompok",
      sortOrder: 4,
    },
    {
      title: "Umum & Bahasa",
      jenjang: "umum",
      features: ["Bahasa Inggris Conversation", "TOEFL/IELTS Preparation", "Computer & Programming"],
      icon: "book",
      iconBg: "bg-yellow-100",
      iconColor: "text-yellow-600",
      mode: "Privat/Kelompok",
      sortOrder: 5,
    },
  ];

  const teachers = [
    {
      name: "Hardiani Setyoningrum, M.Pd",
      title: "Ka Dian",
      avatarUrl: "/guru-1.jpg",
      rating: 5,
      bio: "Pengajar berpengalaman untuk SD, SMP, SMA, TKA & UTBK, dan Umum & Bahasa.",
      sortOrder: 1,
    },
  ];

  const testimonials = [
    {
      name: "Rizky Pratama",
      role: "Siswa SMA",
      avatarUrl: "https://picsum.photos/seed/student1/60/60",
      rating: 5,
      quote: "Matematika saya dari 60 jadi 85! Pengajarnya jelas dan sabar. Recommended!",
      sortOrder: 1,
    },
    {
      name: "Ibu Lina",
      role: "Orang Tua",
      avatarUrl: "https://picsum.photos/seed/parent1/60/60",
      rating: 5,
      quote: "Pelayanan sangat baik, komunikasi via WhatsApp cepat. Anak jadi lebih percaya diri.",
      sortOrder: 2,
    },
    {
      name: "Maya Putri",
      role: "Siswa SMP",
      avatarUrl: "https://picsum.photos/seed/student2/60/60",
      rating: 5,
      quote: "Bahasa Inggris saya lancar banyak! Pengajarnya fun dan tidak membosankan.",
      sortOrder: 3,
    },
  ];

  await prisma.program.deleteMany();
  await prisma.teacher.deleteMany();
  await prisma.testimonial.deleteMany();

  for (const p of programs) {
    await prisma.program.create({
      data: { ...p, features: JSON.stringify(p.features) },
    });
  }
  for (const t of teachers) {
    await prisma.teacher.create({ data: t });
  }
  for (const t of testimonials) {
    await prisma.testimonial.create({ data: t });
  }

  console.log(`Seeded: ${programs.length} programs, ${teachers.length} teacher, ${testimonials.length} testimonials`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
