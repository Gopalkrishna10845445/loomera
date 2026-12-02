"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Feather, Wind, Shield } from "lucide-react";

export default function FabricInspector() {
  return (
    <section
      className="w-full bg-[#ECEBE6] border-t border-[#D6D5D0] overflow-hidden relative scroll-mt-24 md:scroll-mt-28"
      id="fabric-story"
      aria-label="Fabric craftsmanship and textile provenance"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[380px] lg:min-h-[420px]">
          {/* Left: Tactile Macro Photo of Folded Handloom Fabric */}
          <div className="lg:col-span-5 relative w-full h-[280px] sm:h-[340px] lg:h-full min-h-[320px] bg-[#E2E1DC] border-b lg:border-b-0 lg:border-r border-[#D6D5D0]">
            <Image
              src="/assets/reference/fabric_story.jpg"
              alt="Rich folds of natural European flax linen and artisan handloom cotton"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              priority
              className="object-cover object-center filter contrast-[104%]"
            />
            <div className="absolute top-4 left-4 bg-[#0E0E0E] text-white px-3 py-1 text-[10px] font-geometric font-semibold uppercase tracking-[0.18em]">
              TEXTILE PROVENANCE &bull; 2026
            </div>
          </div>

          {/* Right: Editorial Story Copy & Craftsmanship Features */}
          <div className="lg:col-span-7 flex flex-col justify-center px-6 sm:px-12 lg:px-16 py-10 lg:py-14 relative z-10 bg-[#ECEBE6]">
            {/* Eyebrow with Brand Navy accent line */}
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[1.5px] bg-[#051A6E] inline-block" aria-hidden="true" />
              <span className="text-[11px] font-inter font-semibold uppercase tracking-[0.2em] text-[#555555]">
                OUR FABRIC STORY
              </span>
            </div>

            {/* Headline */}
            <h2 className="font-geometric text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight text-[#111111] leading-[1.12] mb-3">
              Rooted in Tradition. <br />
              Woven for Modern Living.
            </h2>

            {/* Layout: Copy + Button on left, 3 Features on right */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mt-3">
              <div className="md:col-span-7 flex flex-col items-start">
                <p className="font-inter text-sm text-[#555555] leading-relaxed mb-6 font-normal">
                  We work with unadulterated natural fibres like pure Normandy flax and Bengal handloom cotton to
                  craft garments that breathe naturally in heat, soften with every wash, and outlast fleeting fast-fashion cycles.
                </p>

                <Link
                  href="/collections/handloom"
                  className="btn-primary min-w-[200px] text-center focus-luxury group"
                >
                  <span>EXPLORE HANDLOOM EDITS</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* 3 Vertical Features */}
              <div className="md:col-span-5 flex flex-col gap-4 border-t md:border-t-0 md:border-l border-[#D6D5D0] pt-4 md:pt-0 md:pl-8">
                {/* Feature 1 */}
                <div className="flex items-center gap-3.5 group">
                  <div className="w-8 h-8 rounded-none bg-[#0E0E0E] text-white flex items-center justify-center flex-shrink-0">
                    <Feather className="w-4 h-4 stroke-[1.5]" />
                  </div>
                  <div>
                    <span className="text-xs font-geometric font-bold uppercase tracking-[0.14em] text-[#111111] block">
                      Natural European Flax
                    </span>
                    <span className="text-[11px] font-inter text-[#555555]">Zero synthetic polyester</span>
                  </div>
                </div>

                {/* Feature 2 */}
                <div className="flex items-center gap-3.5 group">
                  <div className="w-8 h-8 rounded-none bg-[#051A6E] text-white flex items-center justify-center flex-shrink-0">
                    <Wind className="w-4 h-4 stroke-[1.5]" />
                  </div>
                  <div>
                    <span className="text-xs font-geometric font-bold uppercase tracking-[0.14em] text-[#111111] block">
                      Micro-Porous Weave
                    </span>
                    <span className="text-[11px] font-inter text-[#555555]">Absorbs 20% moisture</span>
                  </div>
                </div>

                {/* Feature 3 */}
                <div className="flex items-center gap-3.5 group">
                  <div className="w-8 h-8 rounded-none bg-[#2D2D2D] text-white flex items-center justify-center flex-shrink-0">
                    <Shield className="w-4 h-4 stroke-[1.5]" />
                  </div>
                  <div>
                    <span className="text-xs font-geometric font-bold uppercase tracking-[0.14em] text-[#111111] block">
                      Heritage Shuttle Looms
                    </span>
                    <span className="text-[11px] font-inter text-[#555555]">Tactile artisanal slub yarns</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
