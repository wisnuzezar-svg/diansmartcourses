import Reveal from "./Reveal";
import { FaUserLarge, FaUsers, FaFile, FaChartBar } from "react-icons/fa6";

const items = [
  {
    icon: <FaUserLarge className="text-blue-600" />,
    title: "Privat 1 on 1",
    desc: "Fokus penuh pada satu siswa, materi disesuaikan dengan kemampuan dan target belajar.",
  },
  {
    icon: <FaUsers className="text-blue-600" />,
    title: "Kelompok Kecil",
    desc: "Belajar bersama dalam kelompok kecil agar siswa lebih aktif dan saling mendukung.",
  },
  {
    icon: <FaFile className="text-blue-600" />,
    title: "Try Out & Evaluasi",
    desc: "Latihan soal berkala dan evaluasi rutin untuk mengukur perkembangan siswa.",
  },
  {
    icon: <FaChartBar className="text-blue-600" />,
    title: "Laporan Berkala",
    desc: "Orang tua mendapat laporan perkembangan belajar secara berkala.",
  },
];

const delays = ["d1", "d2", "d3", ""] as const;

export default function Metode() {
  return (
    <section id="metode" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
            Metode Pembelajaran
          </h2>
          <p className="text-xl text-slate-600">
            Pendekatan belajar yang menyenangkan dan hasil nyata
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, i) => (
            <Reveal
              key={item.title}
              delay={delays[i]}
              className="bg-white rounded-xl p-6 shadow-lg card-hover"
            >
              <div className="text-blue-600 text-3xl mb-4">{item.icon}</div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">{item.title}</h3>
              <p className="text-slate-600">{item.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
