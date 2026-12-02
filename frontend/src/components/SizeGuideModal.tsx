"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { useCart } from "@/context/CartContext";

export default function SizeGuideModal() {
  const { isSizeModalOpen, closeSizeModal } = useCart();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isSizeModalOpen) {
        closeSizeModal();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isSizeModalOpen, closeSizeModal]);

  return (
    <AnimatePresence>
      {isSizeModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Atelier Size Guide"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-[#0E0E0E]/65"
            onClick={closeSizeModal}
            aria-hidden="true"
          />

          {/* Modal Container */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xl bg-white text-[#111111] p-6 sm:p-8 shadow-2xl flex flex-col gap-5 border border-[#D6D5D0] z-10 my-auto max-h-[90vh] overflow-y-auto rounded-none"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#D6D5D0] pb-4">
              <div>
                <span className="font-inter text-[11px] uppercase tracking-[0.18em] text-[#051A6E] font-semibold block">
                  Atelier Tailoring Guide
                </span>
                <h3 className="font-geometric text-xl sm:text-2xl font-bold uppercase tracking-tight text-[#111111] mt-1">
                  FIT &amp; PROPORTIONS
                </h3>
              </div>
              <button
                type="button"
                onClick={closeSizeModal}
                aria-label="Close size guide"
                className="w-9 h-9 flex items-center justify-center text-[#111111] hover:text-[#051A6E] hover:bg-[#F4F3EF] border border-transparent hover:border-[#D6D5D0] rounded-none focus-luxury cursor-pointer transition-colors shrink-0"
              >
                <X className="w-5 h-5 stroke-[1.75]" />
              </button>
            </div>

            <p className="font-inter text-xs sm:text-sm text-[#555555] leading-relaxed">
              LOOMERA silhouettes feature an architectural, relaxed fit designed for
              natural breathability. We recommend your true size.
            </p>

            {/* Menswear table */}
            <div className="flex flex-col gap-2">
              <span className="font-inter text-[11px] uppercase tracking-[0.16em] text-[#111111] font-semibold">
                Men&apos;s Tops &amp; Kurtas
              </span>
              <div className="border border-[#D6D5D0] overflow-x-auto rounded-none bg-white">
                <table className="w-full text-left font-inter text-xs sm:text-sm min-w-[360px]">
                  <thead className="bg-[#F4F3EF] text-[10px] font-semibold uppercase tracking-[0.14em] text-[#111111] border-b border-[#D6D5D0]">
                    <tr>
                      <th className="px-3 py-2.5">Size</th>
                      <th className="px-3 py-2.5">Chest (Inches)</th>
                      <th className="px-3 py-2.5">Shoulder (Inches)</th>
                      <th className="px-3 py-2.5">Collar (Inches)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#D6D5D0] text-[#111111]">
                    <tr>
                      <td className="px-3 py-2.5 font-semibold">S</td>
                      <td className="px-3 py-2.5 text-[#555555]">36 - 38</td>
                      <td className="px-3 py-2.5 text-[#555555]">17.5</td>
                      <td className="px-3 py-2.5 text-[#555555]">15.0</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2.5 font-semibold">M</td>
                      <td className="px-3 py-2.5 text-[#555555]">38 - 40</td>
                      <td className="px-3 py-2.5 text-[#555555]">18.0</td>
                      <td className="px-3 py-2.5 text-[#555555]">15.5</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2.5 font-semibold">L</td>
                      <td className="px-3 py-2.5 text-[#555555]">40 - 42</td>
                      <td className="px-3 py-2.5 text-[#555555]">18.5</td>
                      <td className="px-3 py-2.5 text-[#555555]">16.0</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2.5 font-semibold">XL</td>
                      <td className="px-3 py-2.5 text-[#555555]">42 - 44</td>
                      <td className="px-3 py-2.5 text-[#555555]">19.0</td>
                      <td className="px-3 py-2.5 text-[#555555]">16.5</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2.5 font-semibold">XXL</td>
                      <td className="px-3 py-2.5 text-[#555555]">44 - 46</td>
                      <td className="px-3 py-2.5 text-[#555555]">19.5</td>
                      <td className="px-3 py-2.5 text-[#555555]">17.0</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Boys table note */}
            <div className="flex flex-col gap-1.5 bg-[#F4F3EF] border border-[#D6D5D0] p-4 rounded-none">
              <span className="font-inter text-[11px] uppercase tracking-[0.16em] text-[#111111] font-semibold">
                Boys&apos; Tailoring (4-14 YRS)
              </span>
              <p className="font-inter text-[#555555] text-xs leading-relaxed">
                Sizes directly match your young gentleman&apos;s age with generous
                seam allowances for natural growth and active movement.
              </p>
            </div>

            <button
              type="button"
              onClick={closeSizeModal}
              className="btn-primary w-full focus-luxury"
            >
              Confirm Measurements
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
