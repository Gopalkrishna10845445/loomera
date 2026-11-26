import React from "react";
import Header from "@/components/Header";
import HeroEditorial from "@/components/HeroEditorial";
import DarkCategorySpotlight from "@/components/DarkCategorySpotlight";
import CampaignBanner from "@/components/CampaignBanner";
import ValuePropositionStrip from "@/components/ValuePropositionStrip";
import BestOfLoomera from "@/components/BestOfLoomera";
import FeaturedCollectionsBanner from "@/components/FeaturedCollectionsBanner";
import LinenEditorialSection from "@/components/LinenEditorialSection";
import BrandStorySection from "@/components/BrandStorySection";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import SearchModal from "@/components/SearchModal";
import SizeGuideModal from "@/components/SizeGuideModal";
import ToastNotification from "@/components/ToastNotification";
import AiAssistantWidget from "@/components/assistant/AiAssistantWidget";
import { getProductsFromDb } from "@/lib/products";
import { Product } from "@/types";

export default async function HomePage() {
  let products: Product[] = [];
  try {
    products = await getProductsFromDb();
  } catch (err) {
    console.error("Database query fallback on homepage render:", err);
  }

  return (
    <div className="flex flex-col min-h-screen bg-[#ECEBE6] text-[#111111]">
      {/* =========================================================================
          BAND 1 — ANNOUNCEMENT BAR (32px, #0E0E0E)
          BAND 2 — MAIN NAVIGATION (72px, 3-Column Grid + Full-Screen Editorial Menu)
          ========================================================================= */}
      <Header />

      <main className="w-full flex flex-col">
        {/* =======================================================================
            BAND 3 — EDITORIAL HERO (~680–760px, #ECEBE6, 3-Layer Architecture)
            - Layer 1: Oversized LOOMERA Wordmark clamp(6rem, 18vw, 15rem)
            - Layer 2: Full-Body Linen Fashion Model Overlapping Wordmark
            - Layer 3: Editorial Copy & Direct Collection CTAs
            ======================================================================= */}
        <HeroEditorial />

        {/* =======================================================================
            BAND 4 — DARK CATEGORY SPOTLIGHT (#0E0E0E, 3-Column Grid)
            - MEN / BOYS / LINEN & HANDLOOM with 100x130 Thumbnails
            ======================================================================= */}
        <DarkCategorySpotlight />

        {/* =======================================================================
            BAND 5 — EDITORIAL CAMPAIGN BANNER (~440px, #C8C8C8 Studio Grey)
            - Asymmetric 2-Column: NEW SEASON / NEW VIBES + Monochrome Photography
            ======================================================================= */}
        <CampaignBanner />

        {/* =======================================================================
            BAND 6 — VALUE PROPOSITION STRIP (#ECEBE6, 4-Column Layout)
            - Fast Delivery, Easy Returns, Quality Assured, Secure Payment
            ======================================================================= */}
        <ValuePropositionStrip />

        {/* =======================================================================
            BAND 7 — BEST OF LOOMERA (#F4F3EF Product Grid)
            - 4-Column Grid, 3:4 Aspect Ratio, Circular Wishlist Disk, Server INR Prices
            ======================================================================= */}
        <BestOfLoomera products={products.length > 0 ? products : undefined} />

        {/* =======================================================================
            ADDITIONAL EDITORIAL STOREFRONT SECTIONS
            - Featured Curated Editions
            - Linen & Textile Craftsmanship Showcase
            - Brand Story & Textile Heritage Archive
            ======================================================================= */}
        <FeaturedCollectionsBanner />
        <LinenEditorialSection />
        <BrandStorySection />
      </main>

      {/* Minimalist Luxury Footer with Editorial Newsletter */}
      <Footer />

      {/* Preserved Global Interactive Overlays & Modals */}
      <CartDrawer />
      <SearchModal />
      <SizeGuideModal />
      <ToastNotification />
      <AiAssistantWidget />
    </div>
  );
}
