"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { FaBars } from "react-icons/fa6";

const navLinks = [
  { href: "#program", label: "Program Les" },
  { href: "#metode", label: "Metode" },
  { href: "#pengajar", label: "Pengajar" },
  { href: "#testimoni", label: "Testimoni" },
  { href: "#kontak", label: "Kontak" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 50);
      // Sembunyikan saat scroll turun, munculkan saat scroll naik
      if (y > 100 && y > lastY.current) setHidden(true);
      else if (y < lastY.current) setHidden(false);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`bg-[#2563EB] fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      } ${scrolled ? "shadow-lg" : "shadow-xs"}`}
    >
      <div className="container mx-auto px-4 py-3 sm:px-6 sm:py-4">
        <div className="flex justify-between items-center">
          <a href="#" className="flex items-center" aria-label="Dian Smart Courses">
            <Image
              src="/logo.jpeg"
              alt="Logo Dian Smart Courses"
              width={32}
              height={32}
              className="h-8 w-8 sm:h-10 sm:w-10 rounded-full object-cover mr-2 sm:mr-3 shadow-xs"
            />
            <span className="text-lg sm:text-2xl font-bold text-white">Dian Smart Courses</span>
          </a>
          <div className="hidden md:flex space-x-8">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-white hover:text-blue-100 transition"
              >
                {l.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <a
              href="#pendaftaran"
              className="hidden md:inline-block bg-white text-blue-700 px-6 py-2 rounded-full hover:bg-blue-50 transition"
            >
              Daftar Sekarang
            </a>
            <button
              className="md:hidden text-white text-2xl"
              aria-label="Menu navigasi"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <FaBars />
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="md:hidden mt-4 pb-2 space-y-3">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="block text-white hover:text-blue-100 transition py-2"
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <a
              href="#pendaftaran"
              className="block bg-white text-blue-700 px-6 py-3 rounded-full text-center hover:bg-blue-50 transition"
              onClick={() => setMenuOpen(false)}
            >
              Daftar Sekarang
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
