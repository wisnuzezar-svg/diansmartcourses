import { FaStar } from "react-icons/fa6";

export type TestimonialItem = {
  id: string;
  name: string;
  role: string;
  avatarUrl: string;
  rating: number;
  quote: string;
};

export default function Testimoni({ testimonials }: { testimonials: TestimonialItem[] }) {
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
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.avatarUrl} alt={t.name} className="w-12 h-12 rounded-full mr-4" />
                <div>
                  <h4 className="font-semibold text-slate-800">{t.name}</h4>
                  <p className="text-sm text-slate-600">{t.role}</p>
                </div>
              </div>
              <div className="flex text-yellow-400 mb-3">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>
              <p className="text-slate-700">&quot;{t.quote}&quot;</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
