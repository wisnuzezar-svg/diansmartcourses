"use client";

import { useState } from "react";
import { registrationMessage, waLink } from "@/lib/wa";

const inputClass =
  "w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent";

export default function PendaftaranForm() {
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setError(null);

    const formData = new FormData(e.currentTarget);

    try {
      const res = await fetch("/api/pendaftaran", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Terjadi kesalahan, coba lagi.");
        setSubmitting(false);
        return;
      }

      const msg = registrationMessage({
        nomor: data.nomor,
        nama: String(formData.get("nama") ?? ""),
        jenjang: String(formData.get("jenjang") ?? ""),
        mataPelajaran: String(formData.get("mata-pelajaran") ?? ""),
        noWhatsapp: String(formData.get("no-whatsapp") ?? ""),
        jenisLes: String(formData.get("lesson-type") ?? "") === "privat" ? "Privat" : "Kelompok",
      });
      window.open(waLink(msg), "_blank");
    } catch {
      setError("Gagal terhubung ke server. Coba lagi.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-slate-700 font-semibold mb-2">Nama Lengkap</label>
        <input
          type="text"
          name="nama"
          required
          className={inputClass}
          placeholder="Masukkan nama lengkap"
        />
      </div>

      <div>
        <label className="block text-slate-700 font-semibold mb-2">Jenjang Pendidikan</label>
        <select name="jenjang" required className={inputClass} defaultValue="">
          <option value="">Pilih jenjang</option>
          <option value="SD Kelas 1-6">SD Kelas 1-6</option>
          <option value="SMP Kelas 7-9">SMP Kelas 7-9</option>
          <option value="SMA Kelas 10-12">SMA Kelas 10-12</option>
          <option value="TKA & UTBK">TKA & UTBK</option>
          <option value="Umum & Bahasa">Umum & Bahasa</option>
        </select>
      </div>

      <div>
        <label className="block text-slate-700 font-semibold mb-2">Mata Pelajaran</label>
        <input
          type="text"
          name="mata-pelajaran"
          required
          className={inputClass}
          placeholder="Contoh: Matematika, Bahasa Inggris"
        />
      </div>

      <div>
        <label className="block text-slate-700 font-semibold mb-2">No. WhatsApp</label>
        <input
          type="tel"
          name="no-whatsapp"
          required
          className={inputClass}
          placeholder="0812-xxxx-xxxx"
        />
      </div>

      <div>
        <label className="block text-slate-700 font-semibold mb-2">Jenis Les</label>
        <div className="flex gap-4">
          <label className="flex items-center">
            <input type="radio" name="lesson-type" value="privat" required className="mr-2" />
            <span>Privat</span>
          </label>
          <label className="flex items-center">
            <input type="radio" name="lesson-type" value="kelompok" required className="mr-2" />
            <span>Kelompok</span>
          </label>
        </div>
      </div>

      {/* Honeypot field - hidden from users, only bots will fill this */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        style={{
          position: "absolute",
          left: "-9999px",
          width: "1px",
          height: "1px",
          opacity: 0,
        }}
        aria-hidden="true"
      />

      {error && (
        <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg px-4 py-3">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {submitting ? "Mengirim..." : "Kirim via WhatsApp"}
      </button>
    </form>
  );
}
