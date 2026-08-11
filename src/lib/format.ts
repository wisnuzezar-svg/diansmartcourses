import type { JenisLes, RegistrationStatus } from "@prisma/client";

export const statusLabels: Record<RegistrationStatus, string> = {
  PENDING: "Pending",
  ACCEPTED: "Diterima",
  SELESAI_TRIAL: "Selesai Trial",
};

export const statusColors: Record<RegistrationStatus, string> = {
  PENDING: "bg-yellow-100 text-yellow-800",
  ACCEPTED: "bg-green-100 text-green-800",
  SELESAI_TRIAL: "bg-blue-100 text-blue-800",
};

export const jenisLesLabels: Record<JenisLes, string> = {
  PRIVAT: "Privat",
  KELOMPOK: "Kelompok",
};

export function formatDate(d: Date): string {
  return d.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/** Format nomor pendaftaran: 1 -> DSC-0001 */
export function formatNomor(n: number): string {
  return `DSC-${String(n).padStart(4, "0")}`;
}
