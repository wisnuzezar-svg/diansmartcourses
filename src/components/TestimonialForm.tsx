"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface TestimonialFormData {
  name: string;
  role: string;
  rating: number;
  quote: string;
  avatarUrl: string;
}

export default function TestimonialForm({
  existingTestimonial,
  onSubmit,
}: {
  existingTestimonial?: any;
  onSubmit: (data: TestimonialFormData, id?: string) => Promise<void>;
}) {
  const router = useRouter();
  const [formData, setFormData] = useState<TestimonialFormData>({
    name: existingTestimonial?.name || "",
    role: existingTestimonial?.role || "",
    rating: existingTestimonial?.rating || 5,
    quote: existingTestimonial?.quote || "",
    avatarUrl: existingTestimonial?.avatarUrl || "",
  });
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    try {
      await onSubmit(formData, existingTestimonial?.id);
      if (!existingTestimonial) {
        router.push("/admin/dashboard/testimoni");
      }
    } catch (error) {
      console.error("Error submitting testimonial:", error);
    } finally {
      setLoading(false);
    }
  }

  const StarRatingInput = ({ value, onChange }: { value: number; onChange: (value: number) => void }) => (
    <div className="flex items-center gap-2">
      <label className="block text-slate-700 font-semibold mb-2">Rating Bintang</label>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onChange(star)}
            className={`text-2xl ${
              star <= value ? "text-yellow-400" : "text-gray-300"
            } hover:text-yellow-400 transition`}
          >
            ★
          </button>
        ))}
      </div>
      <span className="text-sm text-slate-600 ml-2">{value}/5</span>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-slate-700 font-semibold mb-2">Nama</label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Masukkan nama testimoni"
        />
      </div>

      <div>
        <label className="block text-slate-700 font-semibold mb-2">Peran/Jabatan</label>
        <input
          type="text"
          value={formData.role}
          onChange={(e) => setFormData({ ...formData, role: e.target.value })}
          required
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Contoh: Siswa, Orang Tua, Alumni"
        />
      </div>

      <div>
        <label className="block text-slate-700 font-semibold mb-2">Avatar URL</label>
        <input
          type="text"
          value={formData.avatarUrl}
          onChange={(e) => setFormData({ ...formData, avatarUrl: e.target.value })}
          required
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="https://picsum.photos/seed/x/60/60"
        />
      </div>

      <StarRatingInput value={formData.rating} onChange={(value) => setFormData({ ...formData, rating: value })} />

      <div>
        <label className="block text-slate-700 font-semibold mb-2">Testimoni</label>
        <textarea
          value={formData.quote}
          onChange={(e) => setFormData({ ...formData, quote: e.target.value })}
          required
          rows={4}
          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Masukkan testimoni atau ulasan"
        />
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-60"
        >
          {loading ? "Simpan..." : (existingTestimonial ? "Update Testimoni" : "Tambah Testimoni")}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="px-6 py-3 border border-slate-300 rounded-lg font-semibold text-slate-700 hover:bg-slate-50 transition"
        >
          Batal
        </button>
      </div>
    </form>
  );
}