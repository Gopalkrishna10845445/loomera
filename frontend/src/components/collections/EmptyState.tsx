"use client";

import React from "react";
import { RotateCcw, Sparkles } from "lucide-react";

interface EmptyStateProps {
  categoryName?: string;
  onReset: () => void;
}

export default function EmptyState({ categoryName, onReset }: EmptyStateProps) {
  return (
    <div className="py-20 sm:py-28 px-4 text-center flex flex-col items-center justify-center gap-4 bg-white rounded-none border border-[#D6D5D0] my-6">
      <div className="w-12 h-12 rounded-none bg-[#ECEBE6] flex items-center justify-center text-[#051A6E] border border-[#D6D5D0]">
        <Sparkles className="w-5 h-5 stroke-[1.5]" />
      </div>

      <div className="flex flex-col gap-1.5 max-w-md">
        <h3 className="font-geometric text-xl sm:text-2xl font-bold uppercase tracking-tight text-[#111111]">
          No styles match this edit
        </h3>
        <p className="font-inter text-xs sm:text-sm text-[#555555] leading-relaxed">
          {categoryName
            ? `We do not currently have items in "${categoryName}". Our atelier crafts small, considered artisanal batches.`
            : "No garments match your active filters. Try adjusting your selections or reset filters to browse the complete edit."}
        </p>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="btn-primary mt-2 inline-flex items-center gap-2 cursor-pointer focus-luxury"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        <span>VIEW ALL AVAILABLE STYLES</span>
      </button>
    </div>
  );
}
