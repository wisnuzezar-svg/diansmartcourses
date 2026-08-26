import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-6">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-blue-600">404</h1>
        <h2 className="text-3xl font-bold text-slate-800 mt-4">Halaman Tidak Ditemukan</h2>
        <p className="text-slate-600 mt-2 mb-8">
          Maaf, halaman yang Anda cari tidak ada atau telah dipindahkan.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
          >
            Kembali ke Beranda
          </Link>
          <Link
            href="/#programs"
            className="bg-white text-blue-600 px-6 py-3 rounded-lg hover:bg-slate-50 transition font-semibold border border-blue-600"
          >
            Lihat Program
          </Link>
        </div>
      </div>
    </div>
  );
}
