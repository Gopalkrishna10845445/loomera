"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HeroEditorial() {
  return (
    <section
      aria-label="Editorial Campaign Hero"
      className="relative w-full bg-[#ECEBE6] overflow-hidden border-b border-[#D6D5D0]"
      style={{ minHeight: "clamp(680px, 85vh, 760px)" }}
    >
      {/* =========================================================================
          LAYER 1 — BACKGROUND OVERSIZED TYPOGRAPHY
          Font size: clamp(4rem, 18vw, 15rem), Weight: 700, Letter spacing: -0.03em
          Width: ~92% of viewport, #111111, overflow-hidden containment
          ========================================================================= */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="font-geometric font-bold text-[#111111] uppercase tracking-[-0.03em] whitespace-nowrap text-center opacity-95 transition-transform duration-700 max-w-full"
          style={{
            fontSize: "clamp(3.8rem, 17.5vw, 15rem)",
            lineHeight: 0.85,
            width: "92%",
          }}
        >
          LOOMERA
        </span>
      </div>

      {/* =========================================================================
          LAYER 2 — FASHION PHOTOGRAPHY (MODEL OVERLAPPING WORDMARK)
          Full-body male model wearing linen shirt & trousers, natural posture,
          editorial pose, neutral studio/warm environment, soft floor shadow.
          ========================================================================= */}
      <div className="absolute inset-0 flex items-end justify-center pointer-events-none z-10 overflow-hidden">
        <div className="relative w-[300px] sm:w-[440px] md:w-[560px] lg:w-[680px] h-[500px] sm:h-[620px] lg:h-[730px] flex items-end justify-center">
          {/* Floor Contact Shadow */}
          <div
            className="absolute bottom-0 w-3/4 h-12 bg-black/15 blur-2xl rounded-full"
            aria-hidden="true"
          />

          {/* Model Image Frame with Architectural Soft-Edge Vignette */}
          <div className="relative w-full h-full overflow-hidden">
            <Image
              src="/assets/reference/hero_model.jpg"
              alt="Male fashion model in LOOMERA European flax linen shirt and tailored linen trousers"
              fill
              priority
              sizes="(max-width: 640px) 300px, (max-width: 768px) 440px, (max-width: 1280px) 560px, 680px"
              className="object-cover object-[center_18%] select-none filter contrast-[104%] saturate-[92%]"
            />
            {/* Seamless Canvas Blending Vignette Overlays */}
            <div
              className="absolute inset-y-0 left-0 w-20 sm:w-28 bg-gradient-to-r from-[#ECEBE6] via-[#ECEBE6]/60 to-transparent pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute inset-y-0 right-0 w-20 sm:w-28 bg-gradient-to-l from-[#ECEBE6] via-[#ECEBE6]/60 to-transparent pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute inset-x-0 top-0 h-20 sm:h-28 bg-gradient-to-b from-[#ECEBE6] via-[#ECEBE6]/60 to-transparent pointer-events-none"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* =========================================================================
          LAYER 3 — EDITORIAL COPY & INTERACTIVE ACTIONS
          Top-left: FASHION THAT MOVES WITH YOU.
          Bottom-left: SHOP NOW, EXPLORE NEW IN.
          Bottom-right: NEW COLLECTION 2026.
          ========================================================================= */}
      <div className="relative z-20 max-w-[1440px] h-full min-h-[640px] sm:min-h-[720px] lg:min-h-[760px] mx-auto px-4 sm:px-10 lg:px-16 py-10 sm:py-16 flex flex-col justify-between pointer-events-none">
        {/* Top-Left: Editorial Campaign Header */}
        <div className="flex flex-col items-start gap-2.5 sm:gap-3 pointer-events-auto max-w-xs bg-[#ECEBE6]/80 sm:bg-transparent backdrop-blur-[2px] sm:backdrop-blur-none p-2 sm:p-0">
          <div className="w-8 h-[1.5px] bg-[#111111]" aria-hidden="true" />
          <h1 className="font-geometric text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight text-[#111111] leading-[1.08]">
            FASHION<br />
            THAT MOVES<br />
            WITH YOU.
          </h1>
          <p className="font-inter text-[11px] sm:text-xs text-[#555555] tracking-wide uppercase font-medium">
            Natural European Linen &amp; Handloom Weaves
          </p>
        </div>

        {/* Bottom Row: Left CTAs & Right Season Metadata */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 sm:gap-8 pt-8">
          {/* Bottom-Left: Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pointer-events-auto w-full sm:w-auto">
            <Link
              href="/collections/men"
              className="btn-primary w-full sm:w-auto sm:min-w-[170px] text-center focus-luxury justify-center"
            >
              <span>SHOP NOW</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/collections/new-arrivals"
              className="btn-secondary w-full sm:w-auto sm:min-w-[170px] text-center focus-luxury justify-center bg-[#ECEBE6]/90 backdrop-blur-sm"
            >
              <span>EXPLORE NEW IN</span>
            </Link>
          </div>

          {/* Bottom-Right: Season Editorial Marker */}
          <div className="text-left sm:text-right pointer-events-auto flex flex-col items-start sm:items-end gap-1 bg-[#ECEBE6]/80 sm:bg-transparent backdrop-blur-[2px] sm:backdrop-blur-none p-1.5 sm:p-0">
            <span className="font-inter text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#555555]">
              SPRING / SUMMER EDIT
            </span>
            <div className="font-geometric text-xl sm:text-3xl font-bold uppercase tracking-tight text-[#111111] leading-none">
              NEW<br className="hidden sm:inline" /> COLLECTION<br className="hidden sm:inline" /> 2026.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
