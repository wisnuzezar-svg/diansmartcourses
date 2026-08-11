import { config } from "@/lib/config";

export default function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: config.siteName,
    url: config.siteUrl,
    description:
      "Platform les bimbingan belajar online dan offline untuk SD, SMP, SMA, TKA & UTBK, Umum & Bahasa.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Alawiyah No. 11, RT.1/RW.5",
      addressLocality: "Lubang Buaya, Cipayung, Jakarta Timur",
      postalCode: "13810",
      addressCountry: "ID",
    },
    openingHours: ["Mo-Fr 08:00-21:00", "Sa-Su 09:00-17:00"],
    sameAs: [config.instagram],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
