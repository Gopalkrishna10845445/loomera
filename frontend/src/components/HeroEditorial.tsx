"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

export default function HeroEditorial() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Editorial Campaign Hero"
      className="relative w-full bg-[#ECEBE6] overflow-hidden border-b border-[#D6D5D0] rounded-none"
    >
      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-16 pt-3 sm:pt-5 lg:pt-6 pb-8 sm:pb-8 lg:pb-10">
        {/* =========================================================================
            MASTHEAD ROW — UNOBSTRUCTED OVERSIZED LOOMERA WORDMARK
            ========================================================================= */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="w-full border-b border-[#D6D5D0] pb-2.5 sm:pb-4 mb-4 sm:mb-6 lg:mb-7"
        >
          <div
            aria-hidden="true"
            className="font-geometric font-bold text-[#111111] uppercase tracking-[-0.035em] leading-[0.86] select-none text-center md:text-left whitespace-nowrap overflow-hidden"
            style={{
              fontSize: "clamp(2.5rem, 8.8vw, 7.25rem)",
            }}
          >
            LOOMERA
          </div>
        </motion.div>

        {/* =========================================================================
            MAIN EDITORIAL SPLIT GRID (RESPONSIVE ACROSS ALL 5 VIEWPORTS)
            - Mobile (<768px): Stacked editorial flow (Copy -> Portrait -> Stamp & CTAs)
            - Tablet / Laptop / Desktop (768px+): 12-col editorial spread with zero overlaps
            ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-8 lg:gap-12 items-center">
          {/* LEFT COLUMN: Editorial Copy, Season Stamp & CTAs */}
          <div className="md:col-span-6 lg:col-span-7 flex flex-col justify-between gap-3.5 sm:gap-6 lg:gap-10 order-1 h-full py-0.5 lg:py-3">
            {/* Top Editorial Statement */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-start gap-1.5 sm:gap-2 max-w-md"
            >
              <div className="w-10 h-[1px] bg-[#111111]/40" aria-hidden="true" />
              <h1 className="font-geometric text-xs sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-[#111111] leading-[1.4]">
                FASHION THAT MOVES WITH YOU.
              </h1>
              <p className="font-inter text-[10px] sm:text-[11px] text-[#555555] tracking-[0.14em] uppercase font-normal leading-relaxed">
                NATURAL EUROPEAN LINEN &amp; HANDLOOM WEAVES
              </p>
            </motion.div>

            {/* Mobile-Only Portrait (Positioned cleanly between eyebrow & season/CTA) */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden relative w-[210px] sm:w-[260px] h-[250px] sm:h-[310px] mx-auto overflow-hidden rounded-none border border-[#D6D5D0] bg-[#E2E1DC]"
            >
              <Image
                src="/images/hero_model_editorial.jpg"
                alt="Male fashion model in LOOMERA European flax linen shirt and tailored linen trousers"
                fill
                priority
                sizes="(max-width: 639px) 210px, (max-width: 767px) 260px, 1px"
                className="object-cover object-[center_16%] select-none rounded-none"
              />
            </motion.div>

            {/* Bottom Season Stamp & Primary Actions */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-3.5 sm:gap-6"
            >
              <div className="flex flex-col items-start gap-1">
                <span className="font-inter text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#051A6E]">
                  SPRING / SUMMER EDIT
                </span>
                <div className="font-geometric text-2xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-[#111111] leading-[0.98]">
                  NEW COLLECTION
                  <br />
                  2026.
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                <Link
                  href="/collections/men"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#0E0E0E] text-[#FFFFFF] hover:bg-[#262626] px-6 py-3 sm:px-8 sm:py-4 text-xs font-bold uppercase tracking-[0.14em] rounded-none transition-colors group focus-luxury"
                >
                  <span>SHOP NOW</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/collections/new-arrivals"
                  className="inline-flex items-center justify-center border-b border-[#111111] bg-transparent text-[#111111] hover:text-[#051A6E] hover:border-[#051A6E] px-1.5 py-2.5 sm:py-4 text-xs font-bold uppercase tracking-[0.14em] rounded-none transition-colors focus-luxury"
                >
                  <span>EXPLORE NEW IN</span>
                </Link>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN (Tablet / Laptop / Desktop): Crisp Borderless Studio Frame */}
          <div className="hidden md:flex md:col-span-6 lg:col-span-5 items-center justify-end order-2">
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[300px] lg:max-w-[330px] xl:max-w-[350px] aspect-[3/4] overflow-hidden rounded-none border border-[#D6D5D0] bg-[#E2E1DC]"
            >
              <Image
                src="/images/hero_model_editorial.jpg"
                alt="Male fashion model in LOOMERA European flax linen shirt and tailored linen trousers"
                fill
                priority
                sizes="(max-width: 1023px) 300px, (max-width: 1279px) 330px, 350px"
                className="object-cover object-[center_18%] select-none rounded-none"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
