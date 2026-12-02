"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertCircle, RefreshCw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("LOOMERA Global Root Error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body className="bg-[#ECEBE6] text-[#111111] font-sans min-h-screen flex items-center justify-center p-6">
        <div className="max-w-md w-full text-center bg-white border border-[#D6D5D0] p-8 sm:p-10 rounded-none">
          <div className="w-14 h-14 mx-auto mb-6 rounded-none bg-[#D92D20]/10 border border-[#D92D20]/25 flex items-center justify-center text-[#D92D20]">
            <AlertCircle className="w-7 h-7 stroke-[1.5]" />
          </div>

          <span className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#051A6E] block mb-2">
            LOOMERA
          </span>

          <h1 className="text-2xl font-bold uppercase tracking-tight text-[#111111] mb-3">
            Service Interruption
          </h1>

          <p className="text-sm text-[#555555] mb-6 leading-relaxed">
            A critical application error occurred. Please reload the page or return to the storefront.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              type="button"
              onClick={() => reset()}
              className="inline-flex items-center justify-center gap-2 bg-[#0E0E0E] hover:bg-[#262626] text-white px-6 py-3 text-xs uppercase tracking-[0.15em] font-semibold cursor-pointer rounded-none"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Reload Page
            </button>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 border border-[#111111] text-[#111111] hover:bg-[#0E0E0E] hover:text-white px-6 py-3 text-xs uppercase tracking-[0.15em] font-semibold rounded-none transition-colors"
            >
              Storefront
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
