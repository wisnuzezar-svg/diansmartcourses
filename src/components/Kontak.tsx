import { FaMapLocationDot, FaClock, FaPhone, FaEnvelope, FaInstagram, FaWhatsapp } from "react-icons/fa6";
import { config } from "@/lib/config";
import { waLink } from "@/lib/wa";

const addressLines = [
  "Jl. Alawiyah No. 11, RT.1/RW.5",
  "Lubang Buaya, Cipayung",
  "Jakarta Timur 13810",
];

export default function Kontak() {
  return (
    <section id="kontak" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Lokasi & Kontak</h2>
          <p className="text-xl text-slate-600">Kunjungi kami atau hubungi via WhatsApp</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Alamat */}
          <div>
            <div className="bg-white rounded-xl p-8 shadow-lg h-[400px] flex flex-col justify-center">
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-slate-800 mb-3">
                  <FaMapLocationDot className="inline text-blue-600 mr-2" />
                  Alamat
                </h4>
                <p className="text-slate-700 mb-2">
                  {addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              </div>

              <div className="mb-6">
                <h4 className="text-lg font-semibold text-slate-800 mb-3">
                  <FaClock className="inline text-blue-600 mr-2" />
                  Jam Operasional
                </h4>
                {config.hours.map(([days, hours]) => (
                  <p key={days} className="text-slate-700">
                    {days}: {hours}
                  </p>
                ))}
              </div>

              <div className="mb-6">
                <h4 className="text-lg font-semibold text-slate-800 mb-3">
                  <FaPhone className="inline text-blue-600 mr-2" />
                  Kontak
                </h4>
                <p className="text-slate-700">
                  <FaWhatsapp className="inline text-green-500 mr-2" />
                  <a
                    href={waLink("Halo, saya ingin bertanya tentang program les")}
                    target="_blank"
                    rel="noopener"
                    className="hover:text-blue-600 transition"
                  >
                    {config.waDisplay}
                  </a>
                </p>
                <p className="text-slate-700">
                  <FaEnvelope className="inline text-blue-600 mr-2" />
                  {config.email}
                </p>
                <p className="text-slate-700 mt-2">
                  <FaInstagram className="inline text-pink-600 mr-2" />
                  <a
                    href={config.instagram}
                    target="_blank"
                    rel="noopener"
                    className="hover:text-blue-600 transition"
                  >
                    {config.instagramHandle}
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Google Maps Embed */}
          <div>
            <div className="bg-white rounded-xl overflow-hidden shadow-lg h-[400px]">
              <iframe
                src={config.mapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Lokasi Dian Smart Courses"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
