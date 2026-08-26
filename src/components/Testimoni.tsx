import { FaStar, FaRegStar } from "react-icons/fa6";

export type TestimonialItem = {
  id: string;
  name: string;
  role: string;
  avatarUrl?: string;
  rating: number;
  quote: string;
};

export default function Testimoni({ testimonials }: { testimonials: TestimonialItem[] }) {
  const getRatingStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <div key={i} className="text-xl">
        {i < rating ? (
          <FaStar className="text-yellow-400" />
        ) : (
          <FaRegStar className="text-gray-300" />
        )}
      </div>
    ));
  };

  return (
    <section id="testimoni" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
            Testimoni & Ulasan
          </h2>
          <p className="text-xl text-slate-600">Dari siswa dan orang tua yang telah bergabung</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-slate-50 rounded-xl p-6 card-hover">
              <div className="flex items-center mb-4">
                {t.avatarUrl ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={t.avatarUrl} alt={t.name} className="w-12 h-12 rounded-full mr-4" />
                  </>
                ) : (
                  <div className="w-12 h-12 bg-blue-100 rounded-full mr-4 flex items-center justify-center">
                    <span className="text-blue-600 font-bold text-lg">
                      {t.name.charAt(0)}
                    </span>
                  </div>
                )}
                <div>
                  <h4 className="font-semibold text-slate-800">{t.name}</h4>
                  <p className="text-sm text-slate-600">{t.role}</p>
                </div>
              </div>
              <div className="flex gap-1 mb-3">
                {getRatingStars(t.rating)}
              </div>
              <p className="text-slate-700 italic">&quot;{t.quote}&quot;</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
