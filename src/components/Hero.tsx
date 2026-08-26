export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center text-center px-4 overflow-hidden bg-white pt-24">
      {/* Background with wave image */}
      <div className="absolute inset-0 z-0 w-full h-full">
        <div 
          className="absolute inset-0 bg-cover bg-top bg-no-repeat"
          style={{ backgroundImage: 'url(/wave.png)' }}
        />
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