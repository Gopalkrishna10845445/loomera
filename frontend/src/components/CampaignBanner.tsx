"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function CampaignBanner() {
  return (
    <section
      aria-label="Editorial Campaign Banner"
      className="w-full bg-[#C8C8C8] overflow-hidden border-b border-[#D6D5D0]"
      style={{ minHeight: "440px" }}
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 h-full min-h-[440px] grid grid-cols-1 md:grid-cols-12 items-center gap-8">
        {/* LEFT COLUMN: Editorial Narrative (md:col-span-6 lg:col-span-5) */}
        <div className="md:col-span-6 lg:col-span-5 flex flex-col items-start gap-4 py-12 md:py-16">
          <span className="font-inter text-[11px] font-semibold uppercase tracking-[0.2em] text-[#111111]/80">
            NEW SEASON.
          </span>

          <h2 className="font-geometric text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-[#111111] leading-none">
            NEW VIBES.
          </h2>

          <p className="font-inter text-sm sm:text-base text-[#333333] max-w-sm leading-relaxed">
            Discover everything new and now. Tailored linens, relaxed resort silhouettes, and handloom textures refined for modern living.
          </p>

          <div className="pt-2">
            <Link
              href="/collections/new-arrivals"
              className="btn-primary min-w-[200px] text-center focus-luxury group"
            >
              <span>EXPLORE COLLECTION</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* RIGHT COLUMN: Monochrome Male Fashion Photography (md:col-span-6 lg:col-span-7) */}
        <div className="md:col-span-6 lg:col-span-7 h-full min-h-[360px] md:min-h-[440px] relative flex items-end justify-center md:justify-end">
          <div className="relative w-full max-w-[500px] h-[360px] md:h-[440px] flex items-end overflow-hidden">
            <Image
              src="/assets/reference/col_men.jpg"
              alt="Monochrome male fashion photography in relaxed natural linen trousers and shirt"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-[center_25%] filter grayscale contrast-[108%] brightness-[98%]"
            />
            {/* Clean bottom gradient fade to avoid hard container edge */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#C8C8C8] via-transparent to-transparent h-16 bottom-0 top-auto"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
