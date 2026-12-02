"use client";

import React from "react";
import Link from "next/link";
import { formatInr } from "@/lib/currency";
import { SHIPPING_CONFIG } from "@/lib/pricing";
import { Package, HelpCircle } from "lucide-react";

export default function AnnouncementBar() {
  return (
    <aside
      aria-label="Promotional announcements and customer utilities"
      className="w-full bg-[#0E0E0E] text-white border-b border-[#222222] select-none z-50 relative"
      style={{ minHeight: "32px" }}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-8 flex items-center justify-between text-[10px] sm:text-[11px] font-geometric font-medium tracking-[0.12em] sm:tracking-[0.16em]">
        {/* Left: Verified Complimentary Shipping Message */}
        <div className="flex items-center gap-2 truncate">
          <span className="w-1.5 h-1.5 bg-[#051A6E] inline-block flex-shrink-0" />
          <span className="uppercase text-gray-200 font-semibold truncate">
            COMPLIMENTARY SHIPPING OVER {formatInr(SHIPPING_CONFIG.FREE_SHIPPING_THRESHOLD_INR)}
          </span>
        </div>

        {/* Right: Functional Utility Links */}
        <nav aria-label="Quick utilities" className="hidden sm:flex items-center gap-5 text-[#A3A3A3]">
          <Link
            href="/orders"
            className="hover:text-white transition-colors duration-200 uppercase flex items-center gap-1.5 focus-luxury"
          >
            <Package className="w-3 h-3 stroke-[1.5]" />
            <span>Track Order</span>
          </Link>
          <span className="text-[#333333]">/</span>
          <Link
            href="/guides/linen-care"
            className="hover:text-white transition-colors duration-200 uppercase flex items-center gap-1.5 focus-luxury"
          >
            <HelpCircle className="w-3 h-3 stroke-[1.5]" />
            <span>Help &amp; Linen Care</span>
          </Link>
        </nav>
      </div>
    </aside>
  );
}
