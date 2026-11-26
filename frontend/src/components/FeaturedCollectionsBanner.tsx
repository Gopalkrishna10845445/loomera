"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function FeaturedCollectionsBanner() {
  const collections = [
    {
      title: "EVERYDAY LINEN",
      subtitle: "UNSTRUCTURED SHIRTS & DRAWSTRING TROUSERS",
      desc: "Lightweight European flax woven for all-day breathability and effortless, living drape.",
      href: "/collections/men",
      image: "/assets/reference/prod_linen_shirt.jpg",
      cta: "EXPLORE EVERYDAY LINEN",
    },
    {
      title: "HANDLOOM ESSENTIALS",
      subtitle: "HERITAGE BENGAL WEAVES & ARTISANAL KURTAS",
      desc: "Hand-spun slub textures crafted by master artisan guilds with refined minimal collar lines.",
      href: "/collections/handloom",
      image: "/assets/reference/col_handloom.jpg",
      cta: "DISCOVER HANDLOOM",
    },
  ];

  return (
    <section
      aria-label="Featured curated editions"
      className="w-full bg-[#ECEBE6] py-14 sm:py-20 px-6 sm:px-10 lg:px-16 border-b border-[#D6D5D0]"
      id="featured-collections"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="mb-10 pb-4 border-b border-[#D6D5D0] flex items-end justify-between">
          <div>
            <span className="font-inter text-[11px] font-semibold uppercase tracking-[0.2em] text-[#555555] block">
              CURATED EDITIONS
            </span>
            <h2 className="font-geometric text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#111111] mt-1">
              FEATURED COLLECTIONS
            </h2>
          </div>
          <span className="font-mono text-xs text-[#555555] hidden sm:inline-block">
            ARCHIVE / 2026
          </span>
        </div>

        {/* Full-Width Editorial Banners with Sharp 0px Geometry */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {collections.map((col) => (
            <div
              key={col.title}
              className="group relative bg-white border border-[#D6D5D0] hover:border-[#111111] transition-all duration-200 rounded-none overflow-hidden flex flex-col justify-between"
            >
              {/* Image banner */}
              <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] bg-[#E2E1DC] overflow-hidden">
                <Image
                  src={col.image}
                  alt={col.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-[center_30%] group-hover:scale-105 transition-transform duration-700 ease-out filter contrast-[104%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E]/80 via-[#0E0E0E]/20 to-transparent" />
                <div className="absolute bottom-4 left-6 right-6 text-white">
                  <span className="font-inter text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C8C8C8] block mb-1">
                    {col.subtitle}
                  </span>
                  <h3 className="font-geometric text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white">
                    {col.title}
                  </h3>
                </div>
              </div>

              {/* Description & Action */}
              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
                <p className="font-inter text-xs sm:text-sm text-[#555555] max-w-md leading-relaxed">
                  {col.desc}
                </p>
                <Link
                  href={col.href}
                  className="btn-primary whitespace-nowrap px-6 inline-flex items-center gap-2 group/btn focus-luxury"
                >
                  <span>{col.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
