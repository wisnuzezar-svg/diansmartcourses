import Reveal from "./Reveal";
import { FaUserGraduate, FaChartLine, FaClock, FaWhatsapp } from "react-icons/fa6";

const items = [
  {
    icon: <FaUserGraduate className="text-blue-600 text-2xl" />,
    title: "Pengajar Profesional",
    desc: "Dibimbing langsung oleh pengajar berpengalaman dan bersertifikasi.",
  },
  {
    icon: <FaChartLine className="text-blue-600 text-2xl" />,
    title: "Materi Terstruktur",
    desc: "Kurikulum disusun sistematis sesuai jenjang dan kebutuhan belajar.",
  },
  {
    icon: <FaClock className="text-blue-600 text-2xl" />,
    title: "Jadwal Fleksibel",
    desc: "Waktu belajar dapat disesuaikan dengan kesibukan siswa dan orang tua.",
  },
  {
    icon: <FaWhatsapp className="text-blue-600 text-2xl" />,
    title: "Laporan Perkembangan",
    desc: "Pemantauan progres belajar siswa dan komunikasi aktif via WhatsApp.",
  },
];

const delays = ["d1", "d2", "d3", ""] as const;

export default function Keunggulan() {
  return (
    <section id="keunggulan" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
            Kenapa Memilih Dian Smart Courses?
          </h2>
          <p className="text-xl text-slate-600">
            Metode belajar yang terbukti efektif untuk meningkatkan prestasi
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={delays[i]} className="text-center p-6 rounded-xl card-hover">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">{item.title}</h3>
              <p className="text-slate-600">{item.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
