import type { Metadata } from "next";
import { cache } from "react";
import Link from "next/link";
import { resolveCampaignPageState } from "@/lib/marketing/campaign-page-loader";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import CartDrawer from "@/components/CartDrawer";
import SearchModal from "@/components/SearchModal";
import ToastNotification from "@/components/ToastNotification";
import AiAssistantWidget from "@/components/assistant/AiAssistantWidget";
import {
  Tag,
  ShieldCheck,
  Truck,
  RefreshCw,
  AlertTriangle,
  ArrowRight,
  PackageSearch,
} from "lucide-react";

export const dynamic = "force-dynamic";

const getCachedCampaignPageState = cache(async (code: string) => {
  return resolveCampaignPageState(code);
});

interface CampaignPageProps {
  params: Promise<{
    code: string;
  }>;
}

export async function generateMetadata({ params }: CampaignPageProps): Promise<Metadata> {
  try {
    const resolved = await params;
    const state = await getCachedCampaignPageState(resolved?.code);

    if (state.status !== "ready") {
      return {
        title: "Campaigns — LOOMERA",
        description: "Discover curated menswear and young gentleman's linen and handloom tailoring.",
      };
    }

    return {
      title: `${state.campaign.name} — LOOMERA Private Edition`,
      description: state.campaign.bannerText || state.campaign.headline,
      openGraph: {
        title: state.campaign.headline,
        description: state.campaign.bannerText,
      },
    };
  } catch (error) {
    console.error("[LOOMERA CampaignPage] Metadata resolution failed safely:", {
      message: error instanceof Error ? error.message : "Unknown metadata error",
    });
    return {
      title: "Campaigns — LOOMERA",
      description: "Discover curated menswear and young gentleman's linen and handloom tailoring.",
    };
  }
}

function getUnavailableHeroCopy(
  status: "not_found" | "inactive" | "expired" | "invalid" | "db_error",
  requestedCode: string
) {
  switch (status) {
    case "db_error":
      return {
        badge: "SERVICE TEMPORARILY UNAVAILABLE",
        title: "CAMPAIGN TEMPORARILY UNAVAILABLE",
        description:
          "We are unable to retrieve this campaign from our catalog service right now. Please try again in a moment or explore our core collections.",
      };
    case "inactive":
    case "expired":
      return {
        badge: `CAMPAIGN ENDED • ${requestedCode || "ARCHIVE"}`,
        title: "THIS CAMPAIGN HAS CONCLUDED",
        description:
          "The seasonal showcase you requested is no longer active. Explore our current European flax linen and handloom releases below.",
      };
    case "invalid":
      return {
        badge: "CAMPAIGN UNAVAILABLE",
        title: "CAMPAIGN CURRENTLY UNAVAILABLE",
        description:
          "This campaign edition is currently being updated and cannot be displayed right now. Explore our active collections instead.",
      };
    case "not_found":
    default:
      return {
        badge: requestedCode ? `CAMPAIGN • ${requestedCode}` : "CAMPAIGN ARCHIVE",
        title: "CAMPAIGN NOT FOUND",
        description: requestedCode
          ? `We could not find an active campaign matching "${requestedCode}". Explore our latest curated linen and handloom edits.`
          : "We could not find the requested campaign. Explore our latest curated linen and handloom edits.",
      };
  }
}

export default async function CampaignPage({ params }: CampaignPageProps) {
  const resolved = await params;
  const state = await getCachedCampaignPageState(resolved?.code);

  const isReady = state.status === "ready";
  const unavailableCopy = !isReady
    ? getUnavailableHeroCopy(state.status, state.requestedCode)
    : null;

  return (
    <div className="min-h-screen bg-[#ECEBE6] text-[#111111] flex flex-col">
      <Header />

      <main className="flex-1 w-full">
        {/* Campaign Editorial Hero */}
        <section className="relative overflow-hidden bg-[#2D2D2D] text-white py-16 sm:py-20 px-4 sm:px-8 border-b border-[#D6D5D0]">
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#051A6E] text-white text-xs font-bold uppercase tracking-wider mb-6">
              <Tag className="w-3.5 h-3.5" />
              <span>
                {isReady
                  ? `SPECIAL CAMPAIGN • ${state.campaign.code}`
                  : unavailableCopy?.badge}
              </span>
            </div>

            <h1 className="font-geometric text-3xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-white mb-4 leading-tight">
              {isReady ? state.campaign.headline : unavailableCopy?.title}
            </h1>

            <p className="font-inter text-xs sm:text-sm md:text-base text-gray-300 max-w-2xl mx-auto font-normal leading-relaxed mb-6">
              {isReady ? state.campaign.bannerText : unavailableCopy?.description}
            </p>

            {isReady ? (
              <div className="flex flex-col items-center gap-5">
                {/* Promo Voucher Box */}
                <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-4 bg-black/50 border border-gray-700">
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-white font-medium">
                    <Tag className="w-4 h-4 text-white" />
                    <span>Use code at checkout:</span>
                    <span className="font-mono font-bold text-white tracking-wider px-2.5 py-1 bg-[#051A6E]">
                      {state.campaign.code}
                    </span>
                  </div>
                  <div className="text-xs text-gray-300 border-t sm:border-t-0 sm:border-l border-gray-700 pt-2 sm:pt-0 sm:pl-4 uppercase tracking-wider font-bold">
                    Free Express Delivery Included
                  </div>
                </div>

                {state.campaign.ctaLink && (
                  <Link
                    href={state.campaign.ctaLink}
                    className="btn-white inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider"
                  >
                    <span>{state.campaign.ctaText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                {state.status === "db_error" && (
                  <Link
                    href={`/campaign/${encodeURIComponent(state.requestedCode || "SUMMER26")}`}
                    className="btn-white inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Try Again</span>
                  </Link>
                )}
                <Link
                  href="/collections/men"
                  className="btn-navy inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider"
                >
                  <span>Explore Men&apos;s Collection</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/collections/new-arrivals"
                  className="inline-flex items-center justify-center border border-white/40 text-white hover:bg-white hover:text-[#0E0E0E] px-6 py-3 h-[46px] text-xs font-semibold uppercase tracking-[0.15em] transition-colors"
                >
                  <span>View New Arrivals</span>
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* Curated Garment Collection */}
        <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-14 bg-white border-b border-[#D6D5D0]">
          {isReady ? (
            <>
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-[#D6D5D0]">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[1.5px] text-[#051A6E]">
                    CURATED CAMPAIGN STYLES
                  </span>
                  <h2 className="font-geometric text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#111111] mt-1">
                    ELIGIBLE PIECES
                  </h2>
                </div>
                <p className="text-xs font-bold text-[#555555] uppercase tracking-wider mt-2 md:mt-0">
                  {state.products.length} {state.products.length === 1 ? "STYLE" : "STYLES"} IN THIS CAMPAIGN
                </p>
              </div>

              {state.productsUnavailable ? (
                <div
                  role="alert"
                  className="bg-[#F4F3EF] border border-[#D6D5D0] p-8 sm:p-12 text-center max-w-2xl mx-auto"
                >
                  <AlertTriangle className="w-8 h-8 text-[#D92D20] mx-auto mb-3 stroke-[1.5]" />
                  <h3 className="font-geometric text-lg font-bold uppercase tracking-tight text-[#111111]">
                    Catalog Service Temporarily Unavailable
                  </h3>
                  <p className="font-inter text-xs sm:text-sm text-[#555555] mt-2 mb-6 leading-relaxed">
                    We could not load eligible campaign garments from the catalog right now. Please refresh in a moment or browse our collections.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <Link
                      href={`/campaign/${encodeURIComponent(state.campaign.code)}`}
                      className="btn-primary"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Retry Loading Styles</span>
                    </Link>
                    <Link href="/collections/men" className="btn-secondary">
                      <span>Browse Collections</span>
                    </Link>
                  </div>
                </div>
              ) : state.products.length === 0 ? (
                <div className="bg-[#F4F3EF] border border-[#D6D5D0] p-8 sm:p-12 text-center max-w-2xl mx-auto">
                  <PackageSearch className="w-8 h-8 text-[#051A6E] mx-auto mb-3 stroke-[1.5]" />
                  <h3 className="font-geometric text-lg font-bold uppercase tracking-tight text-[#111111]">
                    No Styles Currently Listed
                  </h3>
                  <p className="font-inter text-xs sm:text-sm text-[#555555] mt-2 mb-6 leading-relaxed">
                    There are currently no published garments assigned to this campaign edit. Explore our full seasonal collection below.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <Link href="/collections/new-arrivals" className="btn-primary">
                      <span>Explore New Arrivals</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link href="/collections/men" className="btn-secondary">
                      <span>Shop Men&apos;s Linen</span>
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                  {state.products.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="bg-[#F4F3EF] border border-[#D6D5D0] p-8 sm:p-12 text-center max-w-2xl mx-auto">
              <AlertTriangle className="w-8 h-8 text-[#051A6E] mx-auto mb-3 stroke-[1.5]" />
              <h2 className="font-geometric text-lg sm:text-xl font-bold uppercase tracking-tight text-[#111111]">
                {state.status === "db_error"
                  ? "Unable to Load Campaign Catalog"
                  : "Continue Exploring LOOMERA"}
              </h2>
              <p className="font-inter text-xs sm:text-sm text-[#555555] mt-2 mb-6 leading-relaxed">
                {state.status === "db_error"
                  ? "Our catalog database could not be reached. No placeholder items are shown so pricing and availability remain accurate."
                  : "Browse our current European flax linen shirts, pleated trousers, and heritage handloom kurtas."}
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link href="/collections/men" className="btn-primary">
                  <span>Shop Men&apos;s Wardrobe</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link href="/" className="btn-secondary">
                  <span>Return Home</span>
                </Link>
              </div>
            </div>
          )}

          {/* Reassurance Strip */}
          <div className="mt-16 p-8 bg-[#F4F3EF] border border-[#D6D5D0] grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="flex flex-col items-center">
              <ShieldCheck className="w-6 h-6 text-[#051A6E] mb-2" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#111111]">
                100% PURE FLAX &amp; HANDLOOM
              </h4>
              <p className="text-xs text-[#555555] mt-1">European Flax &amp; Authentic Loom Weaves</p>
            </div>
            <div className="flex flex-col items-center border-t md:border-t-0 md:border-l md:border-r border-[#D6D5D0] pt-4 md:pt-0">
              <RefreshCw className="w-6 h-6 text-[#051A6E] mb-2" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#111111]">
                15-DAY DOORSTEP RETURNS
              </h4>
              <p className="text-xs text-[#555555] mt-1">Free exchanges and swift refunds</p>
            </div>
            <div className="flex flex-col items-center border-t md:border-t-0 border-[#D6D5D0] pt-4 md:pt-0">
              <Truck className="w-6 h-6 text-[#051A6E] mb-2" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#111111]">
                EXPRESS INSURED SHIPPING
              </h4>
              <p className="text-xs text-[#555555] mt-1">Real-time airway tracking updates</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <CartDrawer />
      <SearchModal />
      <ToastNotification />
      <AiAssistantWidget />
    </div>
  );
}
