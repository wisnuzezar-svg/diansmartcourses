export default function Hero() {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center text-center px-4 overflow-hidden bg-white pt-24">
      {/* Background Waves */}
      <div className="absolute inset-0 z-0 w-full h-full">
        {/* Layer 3 — paling belakang */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1440 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="blue-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>
          </defs>
          <path
            d="M0 0H1440V410C1100 510 900 390 700 530C500 670 250 490 0 590V0Z"
            fill="url(#blue-gradient)"
            opacity="0.35"
          />
        </svg>

        {/* Layer 2 — tengah */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1440 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 0H1440V360C1100 460 900 360 700 480C500 600 250 460 0 540V0Z"
            fill="url(#blue-gradient)"
            opacity="0.55"
          />
        </svg>

        {/* Layer 1 — utama, depan */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1440 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 0H1440V245C1200 325 1000 225 800 385C600 545 300 325 0 425V0Z"
            fill="url(#blue-gradient)"
          />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mb-8">
        <h1 className="text-3xl sm:text-7xl font-extrabold text-white tracking-tight mb-3">
          Dian Smart Courses
        </h1>
        <p className="text-base sm:text-2xl text-white/95 font-medium mb-6">
          Sahabat Belajar Terbaik Menuju Prestasi
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4">
          <a
            href="#program"
            className="w-full sm:w-auto px-6 py-3 sm:px-7 sm:py-3.5 bg-white text-gray-900 font-bold rounded-full text-xs sm:text-sm tracking-wider shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
          >
            MULAI BELAJAR
          </a>
          <a
            href="#program"
            className="w-full sm:w-auto px-6 py-3 sm:px-7 sm:py-3.5 bg-white text-gray-900 font-bold rounded-full text-xs sm:text-sm tracking-wider shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
          >
            LIHAT PROGRAM
          </a>
          <a
            href="#pendaftaran"
            className="w-full sm:w-auto px-6 py-3 sm:px-7 sm:py-3.5 bg-white text-gray-900 font-bold rounded-full text-xs sm:text-sm tracking-wider shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
          >
            DAFTAR SEKARANG
          </a>
        </div>
      </div>
    </section>
  );
}
