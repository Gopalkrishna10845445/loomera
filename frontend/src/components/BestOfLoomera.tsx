"use client";

import React from "react";
import Link from "next/link";
import { Product } from "@/types";
import { PRODUCTS } from "@/data/mockData";
import ProductCard from "./ProductCard";
import { ArrowRight } from "lucide-react";

interface BestOfLoomeraProps {
  products?: Product[];
}

export default function BestOfLoomera({ products }: BestOfLoomeraProps) {
  const allProducts = products && products.length > 0 ? products : PRODUCTS;
  // Curate top 4-8 authoritative products for the flagship grid
  const displayProducts = allProducts.slice(0, 8);

  return (
    <section
      aria-label="Best of LOOMERA product catalog"
      className="w-full bg-[#F4F3EF] py-14 sm:py-18 px-6 sm:px-10 lg:px-12 border-b border-[#D6D5D0]"
      id="best-of-loomera"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Section Header: BEST OF LOOMERA / VIEW ALL */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-4 border-b border-[#D6D5D0]">
          <div>
            <span className="font-inter text-[11px] font-semibold uppercase tracking-[0.2em] text-[#555555] block">
              CURATED SELECTION
            </span>
            <h2 className="font-geometric text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#111111] mt-1">
              BEST OF LOOMERA
            </h2>
          </div>

          <Link
            href="/collections/men"
            className="font-inter text-xs font-semibold uppercase tracking-[0.16em] text-[#111111] hover:text-[#555555] flex items-center gap-2 transition-colors duration-200 group focus-luxury"
          >
            <span>VIEW ALL</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Responsive Product Grid: 4 cols desktop, 3 cols tablet, 2 cols mobile */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {displayProducts.map((product, idx) => (
            <ProductCard key={product.id} product={product} priority={idx < 4} />
          ))}
        </div>
      </div>
    </section>
  );
}
