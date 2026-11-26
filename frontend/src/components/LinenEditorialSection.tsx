"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Feather, Wind, Shield } from "lucide-react";

export default function LinenEditorialSection() {
  const textileAttributes = [
    {
      icon: Feather,
      title: "100% EUROPEAN FLAX",
      desc: "Harvested in Normandy and Flanders with zero synthetic polymers or polyester blends.",
    },
    {
      icon: Wind,
      title: "MICRO-POROUS BREATHABILITY",
      desc: "Natural linen fibers absorb up to 20% of their weight in moisture before feeling damp.",
    },
    {
      icon: Shield,
      title: "SHUTTLE-LOOM TEXTURE",
      desc: "Hand-spun slub yarns woven on heritage wooden looms yield an irreproducible, tactile drape.",
    },
  ];

  return (
    <section
      aria-label="Linen Craftsmanship and Fabric Editorial"
      className="w-full bg-[#ECEBE6] py-16 sm:py-24 px-6 sm:px-10 lg:px-16 border-b border-[#D6D5D0]"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Textile Narrative */}
          <div className="lg:col-span-5 flex flex-col items-start gap-6">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#111111]" aria-hidden="true" />
              <span className="font-inter text-[11px] font-semibold uppercase tracking-[0.2em] text-[#555555]">
                MATERIAL FOCUS
              </span>
            </div>

            <h2 className="font-geometric text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-[#111111] leading-[1.08]">
              THE ARCHITECTURE<br />OF NATURAL FIBRE.
            </h2>

            <p className="font-inter text-sm sm:text-base text-[#555555] leading-relaxed">
              Every LOOMERA garment begins with raw European flax and heritage Indian cotton. We treat the wrinkle not as an imperfection, but as the authentic signature of living cloth—softening with age, moving with ease, and breathing effortlessly in tropical heat.
            </p>

            <div className="w-full flex flex-col gap-5 pt-4 border-t border-[#D6D5D0]">
              {textileAttributes.map((attr) => {
                const Icon = attr.icon;
                return (
                  <div key={attr.title} className="flex items-start gap-4">
                    <div className="p-2 bg-[#0E0E0E] text-white flex-shrink-0 mt-0.5">
                      <Icon className="w-3.5 h-3.5 stroke-[1.5]" />
                    </div>
                    <div>
                      <h3 className="font-geometric text-xs font-bold uppercase tracking-[0.15em] text-[#111111]">
                        {attr.title}
                      </h3>
                      <p className="font-inter text-xs text-[#555555] mt-1 leading-relaxed">
                        {attr.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2">
              <Link
                href="/guides/linen-care"
                className="btn-secondary min-w-[200px] text-center focus-luxury group"
              >
                <span>READ LINEN CARE GUIDE</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Right Column: Dual Editorial Textile Frames */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Image 1: Stacked Handloom Weaves */}
            <div className="relative aspect-[3/4] bg-[#E2E1DC] overflow-hidden border border-[#D6D5D0]">
              <Image
                src="/assets/reference/col_handloom.jpg"
                alt="Stacked folded artisanal handloom linen and cotton fabrics"
                fill
                sizes="(max-width: 1024px) 100vw, 35vw"
                className="object-cover object-center filter contrast-[104%]"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-[#0E0E0E]/90 text-white p-3">
                <span className="font-mono text-[10px] uppercase text-[#A3A3A3] block">PLATE 01</span>
                <span className="font-geometric text-xs font-bold uppercase tracking-wider">HERITAGE SLUB WEAVE</span>
              </div>
            </div>

            {/* Image 2: Macro Fabric Texture */}
            <div className="relative aspect-[3/4] bg-[#E2E1DC] overflow-hidden border border-[#D6D5D0] sm:mt-8">
              <Image
                src="/assets/reference/fabric_story.jpg"
                alt="Close-up macro of pure flax linen textile weave"
                fill
                sizes="(max-width: 1024px) 100vw, 35vw"
                className="object-cover object-center filter contrast-[104%]"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-[#0E0E0E]/90 text-white p-3">
                <span className="font-mono text-[10px] uppercase text-[#A3A3A3] block">PLATE 02</span>
                <span className="font-geometric text-xs font-bold uppercase tracking-wider">MACRO TEXTILE ARCHIVE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
