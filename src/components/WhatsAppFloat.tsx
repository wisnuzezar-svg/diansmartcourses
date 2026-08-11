"use client";

import { useState } from "react";
import { FaWhatsapp, FaXmark } from "react-icons/fa6";
import { waLink } from "@/lib/wa";

export default function WhatsAppFloat() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="whatsapp-float" onClick={() => setOpen(true)} aria-label="Hubungi WhatsApp">
        <FaWhatsapp />
      </div>

      {open && (
        <div
          className="fixed bottom-24 right-6 bg-white rounded-lg shadow-2xl p-4 z-50"
          style={{ width: 300 }}
        >
          <div className="flex justify-between items-center mb-3">
            <h4 className="font-semibold text-slate-800">Hubungi Kami</h4>
            <button onClick={() => setOpen(false)} className="text-slate-400 hover:text-slate-600">
              <FaXmark />
            </button>
          </div>
          <div className="space-y-3">
            <a
              href={waLink("Halo, saya tertarik dengan program les Anda")}
              target="_blank"
              rel="noopener"
              className="flex items-center p-3 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition"
            >
              <FaWhatsapp className="text-2xl mr-3" />
              <div>
                <p className="font-semibold">Admin Dian Smart Courses</p>
                <p className="text-sm">Balas dalam 1 jam</p>
              </div>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
