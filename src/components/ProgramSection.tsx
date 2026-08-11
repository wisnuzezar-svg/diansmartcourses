"use client";

import { useState } from "react";
import { FaCircleCheck, FaUsers } from "react-icons/fa6";
import { iconMap, type IconKey } from "@/lib/icons";
import { programInquiryMessage, waLink } from "@/lib/wa";

export type ProgramItem = {
  id: string;
  title: string;
  jenjang: string;
  features: string[];
  icon: string;
  iconBg: string;
  iconColor: string;
  mode: string;
};

const filters = [
  { key: "all", label: "Semua Jenjang" },
  { key: "sd", label: "SD" },
  { key: "smp", label: "SMP" },
  { key: "sma", label: "SMA" },
  { key: "umum", label: "Umum & Bahasa" },
];

export default function ProgramSection({ programs }: { programs: ProgramItem[] }) {
  const [active, setActive] = useState("all");

  const visible = programs.filter((p) => active === "all" || p.jenjang === active);

  return (
    <section id="program" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
            Pilih Program Les Anda
          </h2>
          <p className="text-xl text-slate-600">
            Pilih jenjang pendidikan dan mata pelajaran yang sesuai
          </p>
        </div>

        {/* Jenjang Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((f) => {
            const isActive = active === f.key;
            return (
              <button
                key={f.key}
                onClick={() => setActive(f.key)}
                className={`px-6 py-3 rounded-full font-semibold transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "bg-slate-200 text-slate-700 hover:bg-slate-300"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Program Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visible.map((p) => {
            const Icon = iconMap[p.icon as IconKey] ?? FaUsers;
            return (
              <div
                key={p.id}
                className="program-card bg-white rounded-xl shadow-lg border-2 border-transparent p-6 card-hover"
              >
                <div className="flex items-center mb-4">
                  <div className={`${p.iconBg} p-3 rounded-full mr-4`}>
                    <Icon className={`${p.iconColor} text-2xl`} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800">{p.title}</h3>
                </div>
                <ul className="mb-4 space-y-2">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center text-slate-600">
                      <FaCircleCheck className="text-green-500 mr-2" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">
                    <FaUsers className="inline mr-1" /> {p.mode}
                  </span>
                  <a
                    href={waLink(programInquiryMessage(p.title))}
                    target="_blank"
                    rel="noopener"
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    Hubungi Admin
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
