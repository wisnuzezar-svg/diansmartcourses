import { config } from "./config";

export function waLink(message: string): string {
  return `https://wa.me/${config.waNumber}?text=${encodeURIComponent(message)}`;
}

/** Pesan detail program — tombol "Hubungi Admin" di kartu program */
export function programInquiryMessage(program: string): string {
  return `Halo, saya tertarik dengan program *${program}*. Boleh info lebih lanjut?`;
}

/** Pesan konsultasi gratis dari CTA band */
export function consultationMessage(): string {
  return "Halo, saya ingin konsultasi program les";
}

/** Pesan pendaftaran — dipanggil client setelah POST /api/pendaftaran sukses */
export function registrationMessage(input: {
  nomor: number;
  nama: string;
  jenjang: string;
  mataPelajaran: string;
  noWhatsapp: string;
  jenisLes: string;
}): string {
  return (
    `*Pendaftaran Les Privat*\n\n` +
    `*No. Pendaftaran:* DSC-${String(input.nomor).padStart(4, "0")}\n` +
    `*Nama:* ${input.nama}\n` +
    `*Jenjang:* ${input.jenjang}\n` +
    `*Mata Pelajaran:* ${input.mataPelajaran}\n` +
    `*No. WhatsApp:* ${input.noWhatsapp}\n` +
    `*Jenis Les:* ${input.jenisLes}\n\n` +
    `Terima kasih! Kami akan segera menghubungi Anda.`
  );
}
