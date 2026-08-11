import { FaWhatsapp, FaEnvelope, FaInstagram } from "react-icons/fa6";
import { config } from "@/lib/config";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-800 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.jpeg"
                alt="Logo Dian Smart Courses"
                className="h-10 w-10 rounded-full object-cover mr-3"
              />
              <span className="text-2xl font-bold">Dian Smart Courses</span>
            </div>
            <p className="text-slate-400">
              Platform les bimbingan belajar terpercaya dengan pengajar berpengalaman.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Program</h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <a href="#program" className="hover:text-white transition">
                  Les Privat
                </a>
              </li>
              <li>
                <a href="#program" className="hover:text-white transition">
                  Les Kelompok
                </a>
              </li>
              <li>
                <a href="#program" className="hover:text-white transition">
                  Persiapan Ujian
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Layanan</h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <a href="#keunggulan" className="hover:text-white transition">
                  Tentang Kami
                </a>
              </li>
              <li>
                <a href="#metode" className="hover:text-white transition">
                  Metode Pembelajaran
                </a>
              </li>
              <li>
                <a href="#pengajar" className="hover:text-white transition">
                  Pengajar
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Kontak</h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <FaWhatsapp className="inline mr-2" /> {config.waDisplay}
              </li>
              <li>
                <FaEnvelope className="inline mr-2" /> {config.email}
              </li>
              <li>
                <a
                  href={config.instagram}
                  target="_blank"
                  rel="noopener"
                  className="hover:text-white transition"
                >
                  <FaInstagram className="inline mr-2" /> {config.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-8 pt-8 text-center text-slate-400">
          <p>&copy; {year} Dian Smart Courses. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
