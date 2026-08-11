import PendaftaranForm from "./PendaftaranForm";
import { FaLock } from "react-icons/fa6";

export default function Pendaftaran() {
  return (
    <section id="pendaftaran" className="py-20 bg-blue-600">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-xl p-8 shadow-2xl">
            <h2 className="text-3xl font-bold text-slate-800 mb-6 text-center">
              Form Pendaftaran
            </h2>
            <PendaftaranForm />
            <p className="text-center text-slate-600 mt-4">
              <FaLock className="inline mr-2" />
              Data Anda aman dan hanya akan digunakan untuk komunikasi les
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
