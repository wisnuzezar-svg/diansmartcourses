"use client";

import { useState } from "react";
import { FaChevronDown } from "react-icons/fa6";

const faqs = [
  {
    q: "Berapa lama durasi setiap pertemuan les?",
    a: "Durasi setiap pertemuan umumnya 60–90 menit, dapat disesuaikan dengan jenjang dan kebutuhan siswa.",
  },
  {
    q: "Apakah tersedia les online dan offline?",
    a: "Ya. Kami menyediakan pilihan les tatap muka di lokasi kami maupun les online via video call.",
  },
  {
    q: "Bagaimana cara mendaftar?",
    a: "Sangat mudah. Isi form pendaftaran di halaman ini, detail Anda akan langsung diteruskan ke admin kami via WhatsApp.",
  },
  {
    q: "Apakah orang tua mendapat laporan perkembangan anak?",
    a: "Tentu. Kami memberikan laporan perkembangan belajar siswa secara berkala kepada orang tua.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
            Pertanyaan Umum (FAQ)
          </h2>
          <p className="text-xl text-slate-600">
            Temukan jawaban atas pertanyaan yang sering diajukan
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={item.q}
                className={`faq-item bg-slate-50 rounded-xl overflow-hidden ${
                  isOpen ? "open" : ""
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="faq-q w-full text-left px-6 py-4 flex justify-between items-center font-semibold text-slate-800 hover:bg-slate-100 transition"
                >
                  {item.q}
                  <FaChevronDown
                    className={`text-blue-600 transition-transform ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                <div
                  className={`px-6 overflow-hidden transition-all duration-300 text-slate-600 ${
                    isOpen ? "max-h-[300px] pb-4" : "max-h-0"
                  }`}
                >
                  {item.a}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
