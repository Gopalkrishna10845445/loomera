"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatInr } from "@/lib/currency";
import { SHIPPING_CONFIG } from "@/lib/pricing";
import { Mail, Phone, Truck, RefreshCw } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const { showToast } = useCart();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      showToast("Please provide a valid email address", "alert");
      return;
    }
    showToast("Thank you for subscribing to LOOMERA updates", "check_circle");
    setEmail("");
  };

  return (
    <footer id="footer" aria-label="Storefront footer" className="w-full bg-[#0E0E0E] text-white border-t border-[#222222]">
      {/* Editorial Newsletter Strip */}
      <div className="w-full bg-[#141414] border-b border-[#222222] py-12 px-6 sm:px-10 lg:px-16">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <span className="font-inter text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A3A3A3] block mb-1">
              THE LOOMERA DISPATCH
            </span>
            <h3 className="font-geometric text-xl sm:text-2xl font-bold uppercase tracking-tight text-white">
              SIGN UP FOR PRIVATE EDITS &amp; SEASON DROPS
            </h3>
            <p className="font-inter text-xs text-[#A3A3A3] mt-1.5 leading-relaxed">
              Curated notifications regarding limited-batch European flax drops, artisanal handloom releases, and textile care guides.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="w-full md:w-auto flex flex-col sm:flex-row gap-2 max-w-md">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              aria-label="Newsletter email address"
              className="bg-[#0E0E0E] text-white border border-[#333333] px-4 py-3 h-11 text-xs sm:text-sm w-full sm:w-72 focus:outline-none focus:border-white rounded-none transition-colors"
            />
            <button
              type="submit"
              className="btn-white h-11 px-6 whitespace-nowrap cursor-pointer"
            >
              SUBSCRIBE
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer Directory */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Column 1: Brand Info */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 flex flex-col gap-4">
            <span className="font-geometric text-2xl font-bold tracking-[0.08em] text-white uppercase">
              LOOMERA
            </span>
            <p className="font-inter text-xs text-[#A3A3A3] leading-relaxed max-w-xs">
              Modern men&apos;s and boys&apos; fashion commerce sculpted from pure European flax linen, organic cotton, and heritage Indian handlooms.
            </p>
            <div className="flex items-center gap-4 text-xs font-mono text-[#A3A3A3] pt-2">
              <span className="hover:text-white transition-colors cursor-pointer" title="Instagram">IG</span>
              <span>/</span>
              <span className="hover:text-white transition-colors cursor-pointer" title="Twitter / X">X</span>
              <span>/</span>
              <span className="hover:text-white transition-colors cursor-pointer" title="Facebook">FB</span>
            </div>
          </div>

          {/* Column 2: Customer Service */}
          <div className="flex flex-col gap-3">
            <h4 className="font-geometric text-xs font-bold uppercase tracking-[0.16em] text-white">
              CUSTOMER SERVICE
            </h4>
            <ul className="flex flex-col gap-2.5 font-inter text-xs text-[#A3A3A3]">
              <li>
                <Link href="/guides/linen-care" className="hover:text-white transition-colors">
                  Help &amp; FAQs
                </Link>
              </li>
              <li>
                <Link href="/orders" className="hover:text-white transition-colors">
                  Track Your Order
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => showToast("Easy 15-day doorstep returns on all unworn items", "local_shipping")}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Returns &amp; Refunds
                </button>
              </li>
              <li>
                <Link href="/guides/linen-care" className="hover:text-white transition-colors">
                  Size &amp; Fit Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Shopping & Collections */}
          <div className="flex flex-col gap-3">
            <h4 className="font-geometric text-xs font-bold uppercase tracking-[0.16em] text-white">
              COLLECTIONS
            </h4>
            <ul className="flex flex-col gap-2.5 font-inter text-xs text-[#A3A3A3]">
              <li>
                <Link href="/collections/men" className="hover:text-white transition-colors">
                  Men&apos;s Linen Shirts
                </Link>
              </li>
              <li>
                <Link href="/collections/boys" className="hover:text-white transition-colors">
                  Boys&apos; Collection
                </Link>
              </li>
              <li>
                <Link href="/collections/handloom" className="hover:text-white transition-colors">
                  Handloom Kurtas
                </Link>
              </li>
              <li>
                <Link href="/collections/new-arrivals" className="hover:text-white transition-colors">
                  New Season Drops
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: About LOOMERA */}
          <div className="flex flex-col gap-3">
            <h4 className="font-geometric text-xs font-bold uppercase tracking-[0.16em] text-white">
              ABOUT LOOMERA
            </h4>
            <ul className="flex flex-col gap-2.5 font-inter text-xs text-[#A3A3A3]">
              <li>
                <Link href="/#brand-story" className="hover:text-white transition-colors">
                  Brand Manifesto
                </Link>
              </li>
              <li>
                <Link href="/guides/linen-care" className="hover:text-white transition-colors">
                  Loom Craftsmanship
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => showToast("Guild inquiries: guild@loomera.com", "info")}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Artisan Guilds
                </button>
              </li>
              <li>
                <Link href="/collections/men" className="hover:text-white transition-colors">
                  Seasonal Lookbooks
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Contact & Assurance */}
          <div className="flex flex-col gap-3">
            <h4 className="font-geometric text-xs font-bold uppercase tracking-[0.16em] text-white">
              FULFILMENT
            </h4>
            <div className="flex flex-col gap-2 font-inter text-xs text-[#A3A3A3]">
              <p className="flex items-center gap-2">
                <Truck className="w-3.5 h-3.5 text-white flex-shrink-0" />
                <span>Complimentary over {formatInr(SHIPPING_CONFIG.FREE_SHIPPING_THRESHOLD_INR)}</span>
              </p>
              <p className="flex items-center gap-2">
                <RefreshCw className="w-3.5 h-3.5 text-white flex-shrink-0" />
                <span>15-Day Doorstep Returns</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-white flex-shrink-0" />
                <span>+91 (080) 4567-8900</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-white flex-shrink-0" />
                <span>care@loomera.com</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal Policies */}
        <div className="mt-12 pt-6 border-t border-[#222222] flex flex-col sm:flex-row items-center justify-between font-inter text-xs text-[#767676] gap-4">
          <p>© 2026 LOOMERA RETAIL LTD. ALL RIGHTS RESERVED.</p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => showToast("Privacy Policy: LOOMERA protects patron data.", "info")}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => showToast("Terms of Sale: Authentic Indian Handloom & Pure Flax Guarantees.", "info")}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={() => showToast("Encrypted 256-bit Razorpay Payment Security", "info")}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Payment Security
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
