import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#ECEBE6] text-[#111111] flex flex-col justify-between selection:bg-[#0E0E0E] selection:text-white">
      {/* Editorial Header */}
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

      {/* Main 404 Visual Content */}
      <main className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="max-w-md w-full text-center bg-white border border-[#D6D5D0] p-8 sm:p-10 rounded-none">
          <div className="w-14 h-14 mx-auto mb-6 rounded-none bg-[#F4F3EF] border border-[#D6D5D0] flex items-center justify-center text-[#051A6E]">
            <Compass className="w-7 h-7 stroke-[1.5]" />
          </div>

          <span className="font-inter text-[11px] uppercase tracking-[0.18em] font-semibold text-[#051A6E] block mb-2">
            Error 404 &bull; Page Not Found
          </span>

          <h1 className="font-geometric text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#111111] mb-3">
            Piece Not Found
          </h1>

          <p className="font-inter text-[#555555] text-xs sm:text-sm leading-relaxed mb-8">
            The garment or archive page you requested has moved, expired, or is no longer available in our collection.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/collections/men"
              className="btn-primary w-full sm:w-auto"
            >
              Browse Collections
            </Link>
            <Link
              href="/"
              className="btn-secondary w-full sm:w-auto"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Return Home
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#D6D5D0] bg-[#0E0E0E] py-6 px-8 text-center font-inter text-xs text-[#A3A3A3]">
        &copy; {new Date().getFullYear()} LOOMERA. Architectural Linen &amp; Handloom Tailoring.
      </footer>
    </div>
  );
}
