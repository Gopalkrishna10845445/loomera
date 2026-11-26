"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function BrandStorySection() {
  const brandPillars = [
    {
      title: "PURE FLAX LINEN",
      desc: "Cultivated in Normandy with natural dew-retting. Spun to preserve porous, cool drape across warm climates.",
    },
    {
      title: "HERITAGE HANDLOOM",
      desc: "Woven on manual shuttle looms by artisan clusters in Bengal, lending distinct character to every thread.",
    },
    {
      title: "TIMELESS TAILORING",
      desc: "Architectural, relaxed silhouettes designed for comfortable everyday wear across men and boys.",
    },
  ];

  return (
    <section
      aria-label="Brand Story and Craftsmanship Heritage"
      className="w-full bg-[#ECEBE6] py-16 sm:py-24 px-6 sm:px-10 lg:px-16 border-b border-[#D6D5D0]"
      id="brand-story"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Column: Architectural Imagery */}
          <div className="lg:col-span-6 relative aspect-[4/5] sm:aspect-[1/1] overflow-hidden bg-[#E2E1DC] border border-[#D6D5D0]">
            <Image
              src="/assets/reference/fabric_story.jpg"
              alt="Artisan loom craftsmanship and linen fabric weave"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center filter contrast-[105%]"
            />
            <div className="absolute top-4 left-4 bg-[#0E0E0E] text-white px-3.5 py-1.5 text-[11px] font-mono font-semibold uppercase tracking-[0.16em]">
              TEXTILE ARCHIVE &bull; 2026
            </div>
          </div>

          {/* Right Column: Editorial Narrative */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div>
              <span className="font-inter text-[11px] font-semibold uppercase tracking-[0.2em] text-[#555555] block mb-2">
                OUR IDENTITY
              </span>
              <h2 className="font-geometric text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-[#111111] leading-[1.08]">
                CRAFTED FOR COMFORT. <br />
                WOVEN TO ENDURE.
              </h2>
            </div>

            <p className="font-inter text-sm sm:text-base text-[#555555] leading-relaxed">
              LOOMERA was founded on an uncompromising dedication to natural fibres. We reject synthetic blends in favor of European flax linen and traditional Indian handlooms that breathe effortlessly, soften with every wash, and transcend fleeting seasonal trends.
            </p>

            {/* 3 Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-[#D6D5D0]">
              {brandPillars.map((pillar, idx) => (
                <div key={pillar.title} className="flex flex-col gap-1.5">
                  <span className="font-mono text-[10px] text-[#555555]">0{idx + 1}</span>
                  <h3 className="font-geometric text-xs font-bold uppercase tracking-[0.15em] text-[#111111]">
                    {pillar.title}
                  </h3>
                  <p className="font-inter text-xs text-[#555555] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/guides/linen-care"
                className="btn-primary min-w-[200px] text-center focus-luxury"
              >
                <span>EXPLORE LINEN GUIDE</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/collections/men"
                className="btn-secondary min-w-[180px] text-center focus-luxury"
              >
                <span>SHOP COLLECTION</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
