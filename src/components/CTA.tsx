import { FaWhatsapp } from "react-icons/fa6";
import { waLink, consultationMessage } from "@/lib/wa";

export default function CTA() {
  return (
    <section id="cta" className="hero-gradient text-white py-16">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl lg:text-4xl font-bold mb-4">
          Siap Tingkatkan Prestasi Belajar?
        </h2>
        <p className="text-xl text-blue-100 mb-8">Konsultasikan kebutuhan belajar Anda. Gratis!</p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="#pendaftaran"
            className="bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-slate-100 transition"
          >
            Daftar Sekarang
          </a>
          <a
            href={waLink(consultationMessage())}
            target="_blank"
            rel="noopener"
            className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-blue-600 transition"
          >
            <FaWhatsapp className="inline mr-2" />
            Konsultasi Gratis
          </a>
        </div>
      </div>
    </section>
  );
}
