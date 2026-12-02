"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Feather, Wind, Compass, ArrowDown } from "lucide-react";

export default function CraftsmanshipStory() {
  const craftPillars = [
    {
      icon: Feather,
      title: "Hand-Spun Charkha Yarn",
      desc: "Spun with deliberate rhythm, creating organic slub variations that machine spinning cannot replicate.",
    },
    {
      icon: Wind,
      title: "Microscopic Air Pockets",
      desc: "Traditional wooden looms weave with balanced tension, allowing natural ventilation and thermal ease.",
    },
    {
      icon: Compass,
      title: "Artisanal Guild Weaves",
      desc: "Crafted in small heritage batches with hand-rolled plackets, mandarin collars, and natural wooden buttons.",
    },
  ];

  return (
    <section
      id="craftsmanship-story"
      className="w-full bg-[#ECEBE6] border-y border-[#D6D5D0] py-14 sm:py-20 my-8 sm:my-12 scroll-mt-24 rounded-none"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Left Column: Authentic Fabric Imagery */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="relative w-full aspect-[4/5] rounded-none overflow-hidden border border-[#D6D5D0] bg-[#E2E1DC]">
              <Image
                src="/assets/reference/fabric_story.jpg"
                alt="Close-up texture of handloom slub cotton showing organic weave grain"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E]/60 via-transparent to-transparent pointer-events-none" />

              {/* Provenance Bar */}
              <div className="absolute bottom-0 inset-x-0 bg-[#0E0E0E] text-white p-4 border-t border-[#2D2D2D] flex items-center justify-between gap-4">
                <div>
                  <span className="font-inter text-[10px] uppercase tracking-[0.18em] text-[#A3A3A3] font-semibold block">
                    Heritage Loom Archive
                  </span>
                  <span className="font-geometric text-sm uppercase tracking-wider text-white font-bold">
                    Bengal Weaves &bull; 175 GSM Slub
                  </span>
                </div>
                <span className="text-[10px] font-inter font-semibold uppercase tracking-[0.14em] text-white bg-[#051A6E] px-2.5 py-1 rounded-none shrink-0">
                  Pure Cotton
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Craft Story */}
          <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6 order-1 lg:order-2">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-[1px] bg-[#051A6E] inline-block" />
              <span className="font-inter text-[11px] uppercase tracking-[0.18em] text-[#051A6E] font-semibold">
                CRAFTSMANSHIP &amp; PROVENANCE
              </span>
            </div>

            <h2 className="font-geometric text-2xl sm:text-4xl lg:text-5xl text-[#111111] font-bold uppercase tracking-tight leading-[1.06]">
              Rooted in the Rhythm
              <br />
              of the Wooden Loom
            </h2>

            <p className="font-inter text-sm sm:text-base text-[#555555] leading-relaxed max-w-2xl">
              Every LOOMERA handloom garment honors the tactile beauty of natural slub yarns.
              Hand-spun fibers hold micro air pockets that breathe with the wearer, keeping you naturally
              cool in peak summer heat and comfortably temperate when evening settles.
            </p>

            {/* 3 Pillars of Craftsmanship */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {craftPillars.map((pillar) => {
                const IconComponent = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="flex flex-col gap-2.5 p-5 rounded-none bg-white border border-[#D6D5D0]"
                  >
                    <div className="w-8 h-8 rounded-none bg-[#F4F3EF] border border-[#D6D5D0] flex items-center justify-center text-[#051A6E]">
                      <IconComponent className="w-4 h-4 stroke-[1.75]" />
                    </div>
                    <h3 className="font-geometric text-xs font-bold uppercase tracking-[0.12em] text-[#111111]">
                      {pillar.title}
                    </h3>
                    <p className="font-inter text-xs text-[#555555] leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Quick Action */}
            <div className="pt-2">
              <Link
                href="#products-grid"
                className="inline-flex items-center gap-2 font-inter text-xs uppercase tracking-[0.15em] font-semibold text-[#111111] hover:text-[#051A6E] border-b border-[#111111] hover:border-[#051A6E] pb-1 transition-colors focus-luxury"
              >
                <span>Browse Handloom Heritage Silhouettes</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
