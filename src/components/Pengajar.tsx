import { FaStar } from "react-icons/fa6";

export type TeacherItem = {
  id: string;
  name: string;
  title: string;
  avatarUrl: string;
  rating: number;
  bio: string | null;
};

export default function Pengajar({ teachers }: { teachers: TeacherItem[] }) {
  if (teachers.length === 0) return null;
  const t = teachers[0];

  return (
    <section id="pengajar" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
            Pengajar Berpengalaman
          </h2>
          <p className="text-xl text-slate-600">Dibimbing langsung oleh pengajar profesional</p>
        </div>

        <div className="max-w-xl mx-auto">
          <div className="text-center bg-white rounded-2xl p-8 shadow-lg">
            <div className="relative mb-4 inline-block rounded-full overflow-hidden border-4 border-blue-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={t.avatarUrl}
                alt={t.name}
                className="w-48 h-48 object-cover"
              />
              <div className="absolute bottom-0 right-0 bg-green-500 w-6 h-6 rounded-full border-2 border-white"></div>
            </div>
            <h4 className="text-xl font-semibold text-slate-800 mb-1">{t.name}</h4>
            <p className="text-blue-600 mb-1">{t.title}</p>
            <div className="flex justify-center text-yellow-400 mb-3">
              {Array.from({ length: t.rating }).map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>
            {t.bio && <p className="text-slate-600">{t.bio}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
