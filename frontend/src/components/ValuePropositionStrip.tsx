"use client";

import React from "react";
import { formatInr } from "@/lib/currency";
import { SHIPPING_CONFIG } from "@/lib/pricing";
import { Truck, RotateCcw, ShieldCheck, Award } from "lucide-react";

export default function ValuePropositionStrip() {
  const propositions = [
    {
      icon: Truck,
      title: "FAST DELIVERY",
      description: `Complimentary express on orders over ${formatInr(
        SHIPPING_CONFIG.FREE_SHIPPING_THRESHOLD_INR
      )}.`,
    },
    {
      icon: RotateCcw,
      title: "EASY RETURNS",
      description: "Within 15 days. Hassle-free doorstep pickup.",
    },
    {
      icon: Award,
      title: "QUALITY ASSURED",
      description: "Pure European flax linen & heritage handloom cottons.",
    },
    {
      icon: ShieldCheck,
      title: "SECURE PAYMENT",
      description: "256-bit encrypted checkout powered by Razorpay.",
    },
  ];

  return (
    <section
      aria-label="Service commitments and value propositions"
      className="w-full bg-[#ECEBE6] py-10 sm:py-14 px-6 sm:px-10 lg:px-16 border-b border-[#D6D5D0]"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {propositions.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-4 p-4 border border-[#D6D5D0] bg-[#ECEBE6] transition-colors hover:border-[#111111]"
              >
                <div className="p-2.5 bg-[#0E0E0E] text-white flex-shrink-0">
                  <Icon className="w-4 h-4 stroke-[1.5]" />
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-[10px] text-[#555555]">0{idx + 1}</span>
                    <h3 className="font-geometric text-xs font-bold uppercase tracking-[0.16em] text-[#111111]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="font-inter text-xs text-[#555555] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
