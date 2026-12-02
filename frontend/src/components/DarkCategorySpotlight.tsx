"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function DarkCategorySpotlight() {
  const categories = [
    {
      id: "men",
      title: "MEN",
      eyebrow: "TAILORED & RELAXED",
      desc: "Pure European flax shirts, pleated trousers, and structured casual tailoring.",
      href: "/collections/men",
      image: "/assets/reference/col_men.jpg",
      alt: "Men's European linen tailoring",
    },
    {
      id: "boys",
      title: "BOYS",
      eyebrow: "GENTLEMEN IN TRAINING",
      desc: "Breathable natural linen button-downs and shorts crafted for sensitive skin.",
      href: "/collections/boys",
      image: "/assets/reference/col_boys_smiling.jpg",
      alt: "Boys' linen shirts and shorts",
    },
    {
      id: "handloom",
      title: "LINEN & HANDLOOM",
      eyebrow: "ARTISANAL HERITAGE",
      desc: "Heritage shuttle-loom textures, slub weaves, and classic mandarin collar kurtas.",
      href: "/collections/handloom",
      image: "/assets/reference/col_handloom.jpg",
      alt: "Artisanal handloom textiles and weaves",
    },
  ];

  return (
    <section
      aria-label="Core Department Spotlight"
      className="w-full bg-[#0E0E0E] text-white py-12 sm:py-16 px-6 sm:px-10 lg:px-16 border-b border-[#222222]"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Section Header */}
        <div className="flex items-center justify-between pb-6 mb-8 border-b border-[#222222]">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 bg-[#FFFFFF]" aria-hidden="true" />
            <h2 className="font-geometric text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#C8C8C8]">
              DISCOVER DEPARTMENTS
            </h2>
          </div>
          <span className="font-mono text-xs text-[#555555]">
            CURATED / 2026
          </span>
        </div>

        {/* Responsive Spotlight Grid (1-col Mobile, 2+1 Tablet/Laptop, 3-col Desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6 xl:gap-8">
          {categories.map((cat, idx) => (
            <Link
              key={cat.id}
              href={cat.href}
              className={`group flex bg-[#141414] border border-[#222222] hover:border-[#051A6E] p-4 sm:p-5 xl:p-6 transition-all duration-300 cursor-pointer focus-luxury relative rounded-none min-w-0 ${
                idx === 2 ? "md:col-span-2 xl:col-span-1" : ""
              }`}
            >
              <div className="flex items-stretch gap-4 xl:gap-5 w-full min-w-0">
                {/* 100px x 130px Editorial Thumbnail */}
                <div className="relative w-[88px] sm:w-[96px] xl:w-[100px] min-h-[120px] xl:min-h-[130px] flex-shrink-0 bg-[#1f1f1f] overflow-hidden border border-[#262626] rounded-none self-stretch">
                  <Image
                    src={cat.image}
                    alt={cat.alt}
                    fill
                    sizes="100px"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                </div>

                {/* Card Editorial Information */}
                <div className="flex-1 min-w-0 flex flex-col justify-between min-h-[120px] xl:min-h-[130px] py-0.5">
                  <div>
                    <span className="font-inter text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A3A3A3] block mb-1">
                      {cat.eyebrow}
                    </span>
                    <h3 className="font-geometric text-lg sm:text-xl xl:text-2xl font-bold uppercase tracking-wide text-white group-hover:text-[#ECEBE6] transition-colors break-words">
                      {cat.title}
                    </h3>
                    <p className="font-inter text-xs text-[#A3A3A3] mt-1.5 line-clamp-2 leading-relaxed">
                      {cat.desc}
                    </p>
                  </div>

                  {/* Explore Link with Animated Underline */}
                  <div className="flex items-center gap-2 pt-3">
                    <span className="font-inter text-[11px] font-semibold uppercase tracking-[0.16em] text-white relative after:content-[''] after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-[1.5px] after:bg-[#051A6E] group-hover:after:w-full after:transition-all after:duration-300">
                      EXPLORE
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-white group-hover:translate-x-1.5 transition-transform duration-200" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
