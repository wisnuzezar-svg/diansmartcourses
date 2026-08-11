"use client";

import { useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import { config } from "@/lib/config";

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const count = config.heroImages.length;

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), 4000);
    return () => clearInterval(timer);
  }, [count]);

  const prev = () => setIndex((i) => (i - 1 + count) % count);
  const next = () => setIndex((i) => (i + 1) % count);

  return (
    <div className="relative w-full max-w-md">
      <div className="relative rounded-lg shadow-2xl overflow-hidden aspect-[3/4]">
        {config.heroImages.map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={src}
            src={src}
            alt={`Foto Dian Smart Courses ${i + 1}`}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      {/* Panah */}
      <button
        onClick={prev}
        aria-label="Foto sebelumnya"
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-slate-800 rounded-full w-9 h-9 flex items-center justify-center shadow transition"
      >
        <FaChevronLeft />
      </button>
      <button
        onClick={next}
        aria-label="Foto berikutnya"
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-slate-800 rounded-full w-9 h-9 flex items-center justify-center shadow transition"
      >
        <FaChevronRight />
      </button>

      {/* Dot */}
      <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
        {config.heroImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Foto ${i + 1}`}
            className={`h-2 rounded-full transition-all ${
              i === index ? "w-6 bg-blue-600" : "w-2 bg-slate-300 hover:bg-slate-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
