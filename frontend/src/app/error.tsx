"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("LOOMERA Application Error caught by boundary:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#ECEBE6] text-[#111111] flex flex-col justify-between selection:bg-[#0E0E0E] selection:text-white">
      {/* Header */}
      <header className="border-b border-[#D6D5D0] py-5 px-6 sm:px-8 text-center bg-[#ECEBE6]">
        <Link
          href="/"
          className="font-geometric text-2xl font-bold tracking-[0.08em] text-[#111111] uppercase hover:text-[#051A6E] transition-colors"
        >
          LOOMERA
        </Link>
        <p className="font-inter text-[10px] tracking-[0.2em] text-[#555555] uppercase mt-1 font-semibold">
          European Flax Linen &amp; Heritage Handloom
        </p>
      </header>

      {/* Main Error Presentation */}
      <main className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="max-w-md w-full text-center bg-white border border-[#D6D5D0] p-8 sm:p-10 rounded-none">
          <div className="w-14 h-14 mx-auto mb-6 rounded-none bg-[#D92D20]/10 border border-[#D92D20]/25 flex items-center justify-center text-[#D92D20]">
            <AlertTriangle className="w-7 h-7 stroke-[1.5]" />
          </div>

          <span className="font-inter text-[11px] uppercase tracking-[0.18em] font-semibold text-[#D92D20] block mb-2">
            Temporary Interruption
          </span>

          <h1 className="font-geometric text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#111111] mb-3">
            Something Went Wrong
          </h1>

          <p className="font-inter text-[#555555] text-xs sm:text-sm leading-relaxed mb-8">
            We encountered a temporary interruption while loading this page. Your shopping bag and saved items remain preserved.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              type="button"
              onClick={() => reset()}
              className="btn-primary w-full sm:w-auto"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Try Again
            </button>
            <Link
              href="/"
              className="btn-secondary w-full sm:w-auto"
            >
              <Home className="w-3.5 h-3.5" />
              Return to Storefront
            </Link>
          </div>

          {error.digest && (
            <p className="mt-8 text-[11px] text-[#555555] font-mono">
              Diagnostic Reference: {error.digest}
            </p>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#D6D5D0] bg-[#0E0E0E] py-6 px-8 text-center font-inter text-xs text-[#A3A3A3]">
        &copy; {new Date().getFullYear()} LOOMERA. Architectural Linen &amp; Handloom Tailoring.
      </footer>
    </div>
  );
}
