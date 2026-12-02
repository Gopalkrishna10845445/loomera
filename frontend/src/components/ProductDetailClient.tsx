"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import CartDrawer from "@/components/CartDrawer";
import SearchModal from "@/components/SearchModal";
import SizeGuideModal from "@/components/SizeGuideModal";
import ToastNotification from "@/components/ToastNotification";
import AiAssistantWidget from "@/components/assistant/AiAssistantWidget";
import FabricInspector from "@/components/FabricInspector";
import { Heart, ShoppingBag, Truck, Check, Share2, ShieldCheck, RefreshCw, ZoomIn } from "lucide-react";
import { Product } from "@/types";
import { formatInr } from "@/lib/currency";
import { SHIPPING_CONFIG } from "@/lib/pricing";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

function ProductDetailContent({
  product,
  relatedProducts,
}: {
  product: Product;
  relatedProducts: Product[];
}) {
  const [selectedColor, setSelectedColor] = useState(
    product.swatches[0]?.name || "Natural"
  );
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "Standard");
  const [qty, setQty] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  // Multi-angle Image Gallery
  const galleryImages = [
    {
      id: "main",
      src: product.image,
      alt: `${product.title} - Primary Editorial Look`,
      label: "Studio View",
    },
    {
      id: "fabric",
      src: "/assets/reference/fabric_story.jpg",
      alt: `${product.title} - Linen Weave Texture Detail`,
      label: "Textile Texture",
    },
    {
      id: "editorial",
      src:
        product.categorySlug === "boys"
          ? "/assets/reference/col_boys_smiling.jpg"
          : product.categorySlug === "handloom"
          ? "/assets/reference/col_handloom.jpg"
          : "/assets/reference/col_men.jpg",
      alt: `${product.title} - Living Silhouette`,
      label: "Living Drape",
    },
  ];
  const [activeImage, setActiveImage] = useState(galleryImages[0].src);

  // Interactive Zoom Lens on Hover
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomCoords, setZoomCoords] = useState({ x: 50, y: 50 });
  const imageFrameRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageFrameRef.current) return;
    const { left, top, width, height } = imageFrameRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - left) / width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - top) / height) * 100));
    setZoomCoords({ x, y });
  };

  const { addToCart, openSizeModal, toggleWishlist, isInWishlist } = useCart();

  const handleShare = () => {
    if (typeof window === "undefined") return;
    const shareUrl = `${window.location.origin}/products/${product.id}?utm_source=whatsapp&utm_medium=social_share&utm_campaign=product_share`;
    const shareText = `Explore "${product.title}" at LOOMERA: ${shareUrl}`;

    if (navigator.share) {
      navigator.share({
        title: product.title,
        text: shareText,
        url: shareUrl,
      }).catch(() => {});
    } else {
      window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`, "_blank");
    }
  };

  const isWishlisted = isInWishlist(product.title);

  useEffect(() => {
    fetch("/api/history/views", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId: product.id }),
    }).catch(() => {});
  }, [product.id]);

  const handleAddToCart = () => {
    addToCart(product, selectedColor, selectedSize, qty);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1400);
  };

  return (
    <main className="w-full bg-white py-8 sm:py-12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-gray-500 mb-6 font-geometric font-semibold"
        >
          <Link href="/" className="hover:text-black transition-colors focus-luxury">
            HOME
          </Link>
          <span>/</span>
          <Link
            href={`/collections/${product.categorySlug}`}
            className="hover:text-black transition-colors focus-luxury"
          >
            {product.category.toUpperCase()}
          </Link>
          <span>/</span>
          <span className="text-black font-bold truncate">{product.title.toUpperCase()}</span>
        </nav>

        {/* Product Layout Grid: Left Gallery (Col 7), Right Details (Col 5) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
          {/* Column 1: Multi-Angle Image Gallery & Interactive Zoom Frame */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div
              ref={imageFrameRef}
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
              onMouseMove={handleMouseMove}
              className="relative w-full aspect-[3/4] bg-[#E2E1DC] rounded-none overflow-hidden border border-[#D6D5D0] cursor-crosshair group select-none"
            >
              <div
                className="relative w-full h-full transition-transform duration-200 ease-out"
                style={{
                  transform: isZoomed ? "scale(1.75)" : "scale(1)",
                  transformOrigin: `${zoomCoords.x}% ${zoomCoords.y}%`,
                }}
              >
                <Image
                  src={activeImage}
                  alt={product.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover object-center"
                />
              </div>

              {/* Editorial Badge */}
              {product.badge && (
                <span className="absolute top-4 left-4 bg-[#051A6E] text-white text-xs uppercase px-3 py-1 font-geometric font-semibold tracking-[0.18em] rounded-none z-10">
                  {product.badge}
                </span>
              )}

              {/* Zoom Affordance Hint (Hidden during active zoom) */}
              <div
                className={`absolute bottom-3 right-3 bg-white/90 px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-[#111111] flex items-center gap-1.5 transition-opacity duration-200 pointer-events-none rounded-none z-10 ${
                  isZoomed ? "opacity-0" : "opacity-90 group-hover:opacity-100"
                }`}
              >
                <ZoomIn className="w-3.5 h-3.5 stroke-[1.5]" />
                <span className="hidden sm:inline">HOVER TO INSPECT WEAVE</span>
              </div>
            </div>

            {/* Gallery Thumbnail Selector Strip (Strict 0px Corners) */}
            <div
              className="grid grid-cols-3 gap-3"
              role="group"
              aria-label="Product photography perspectives"
            >
              {galleryImages.map((img) => {
                const isActive = activeImage === img.src;
                return (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => setActiveImage(img.src)}
                    aria-label={img.label}
                    className={`relative aspect-[4/3] bg-[#F4F3EF] border overflow-hidden rounded-none cursor-pointer transition-all duration-200 ${
                      isActive
                        ? "border-[#051A6E] ring-2 ring-[#051A6E] ring-offset-1"
                        : "border-[#D6D5D0] hover:border-black opacity-80 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="180px"
                      className="object-cover object-center"
                    />
                    <span className="absolute bottom-1 left-1 bg-[#0E0E0E]/90 text-white text-[9px] font-mono px-1.5 py-0.5 uppercase tracking-wider">
                      {img.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Micro Specifications with Sharp 0px Geometry */}
            <div className="grid grid-cols-2 gap-4 bg-[#F4F3EF] p-4 border border-[#D6D5D0] rounded-none">
              <div>
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#555555] block font-geometric font-semibold">
                  ORIGIN &bull; PROVENANCE
                </span>
                <span className="text-xs font-geometric font-bold text-[#111111] uppercase mt-0.5 block">
                  {product.origin}
                </span>
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#555555] block font-geometric font-semibold">
                  FABRIC WEIGHT
                </span>
                <span className="text-xs font-geometric font-bold text-[#111111] uppercase mt-0.5 block">
                  {product.weight}
                </span>
              </div>
            </div>
          </div>

          {/* Column 2: Purchasing Controls & Editorial Story */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="border-b border-[#D6D5D0] pb-6">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-geometric font-bold uppercase tracking-[0.18em] text-[#051A6E]">
                  {product.category}
                </span>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.title)}
                  className="flex items-center gap-1.5 text-xs text-[#111111] hover:text-[#D92D20] uppercase font-geometric font-semibold tracking-wider cursor-pointer focus-luxury p-1"
                >
                  <Heart
                    className={`w-4 h-4 transition-colors ${
                      isWishlisted ? "text-[#D92D20] fill-[#D92D20]" : "text-[#111111]"
                    }`}
                  />
                  <span>{isWishlisted ? "SAVED" : "SAVE TO WISHLIST"}</span>
                </button>
              </div>

              <h1 className="font-geometric text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight text-[#111111] mt-2">
                {product.title}
              </h1>

              {/* Price Block */}
              <div className="flex items-baseline gap-3 mt-3">
                <p className="font-inter text-2xl sm:text-3xl font-bold text-[#111111] tracking-tight">
                  {formatInr(product.price)}
                </p>
                {product.isOnSale && product.originalPrice && (
                  <>
                    <p className="font-inter text-lg text-[#555555] line-through font-normal">
                      {formatInr(product.originalPrice)}
                    </p>
                    <span className="bg-[#D92D20] text-white text-[11px] font-geometric font-semibold px-2 py-0.5 uppercase tracking-wider rounded-none">
                      SAVE {product.discountPercent}%
                    </span>
                  </>
                )}
              </div>

              <p className="font-inter text-xs sm:text-sm text-[#555555] mt-4 leading-relaxed font-normal">
                {product.desc}
              </p>
            </div>

            {/* Color Swatches */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center text-xs">
                <span className="uppercase font-geometric font-semibold tracking-wider text-[#111111]">
                  COLOUR:
                </span>
                <span className="font-geometric font-bold text-[#051A6E] uppercase">
                  {selectedColor}
                </span>
              </div>
              <div className="flex items-center gap-2 pt-1">
                {product.swatches.map((swatch) => (
                  <button
                    key={swatch.name}
                    type="button"
                    title={swatch.name}
                    aria-label={`Select tone ${swatch.name}`}
                    onClick={() => setSelectedColor(swatch.name)}
                    className={`w-8 h-8 rounded-full border transition-all cursor-pointer focus-luxury ${
                      selectedColor === swatch.name
                        ? "ring-2 ring-black ring-offset-2 scale-110 border-transparent"
                        : "border-[#D6D5D0] hover:scale-105"
                    }`}
                    style={{ backgroundColor: swatch.color }}
                  />
                ))}
              </div>
            </div>

            {/* Size Selector with Accessible Touch Target Chips */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center text-xs">
                <span className="uppercase font-geometric font-semibold tracking-wider text-[#111111]">
                  SELECT SIZE:
                </span>
                <button
                  type="button"
                  onClick={openSizeModal}
                  className="text-xs font-geometric font-semibold uppercase underline tracking-wider text-[#051A6E] hover:text-black cursor-pointer focus-luxury"
                >
                  SIZE GUIDE
                </button>
              </div>
              <div className="grid grid-cols-5 gap-2 pt-1">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedSize(s)}
                    className={`py-3 text-center text-xs font-mono font-semibold uppercase transition-colors border cursor-pointer rounded-none focus-luxury ${
                      selectedSize === s
                        ? "bg-[#0E0E0E] text-white border-[#0E0E0E]"
                        : "bg-white text-[#111111] border-[#D6D5D0] hover:border-black"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Stock Availability Indicator */}
            <div className="flex items-center gap-2 px-3.5 py-2.5 bg-[#F4F3EF] border border-[#D6D5D0] text-xs font-inter font-medium text-[#111111]">
              <span className="w-2 h-2 rounded-full bg-[#1E6B45] shrink-0" />
              <span>In stock and ready to dispatch. Limited artisanal run.</span>
            </div>

            {/* Quantity and Add to Bag */}
            <div className="flex flex-col gap-3">
              <div className="flex gap-3">
                {/* Quantity Stepper */}
                <div className="flex items-center border border-[#D6D5D0] h-12 bg-white">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-10 h-full flex items-center justify-center font-bold text-black hover:bg-gray-100 cursor-pointer"
                  >
                    -
                  </button>
                  <span className="w-10 text-center text-xs font-mono font-semibold text-black">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-10 h-full flex items-center justify-center font-bold text-black hover:bg-gray-100 cursor-pointer"
                  >
                    +
                  </button>
                </div>

                {/* Primary Add to Bag Button */}
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className={`flex-1 h-12 text-xs uppercase font-inter font-semibold tracking-[0.15em] transition-all flex items-center justify-center gap-2 cursor-pointer rounded-none focus-luxury ${
                    isAdded ? "bg-[#1E6B45] text-white" : "btn-primary"
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-4 h-4 stroke-[2.5]" />
                      <span>ADDED TO BAG</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
                      <span>ADD TO BAG</span>
                    </>
                  )}
                </button>
              </div>

              {/* Guarantees & Reassurance */}
              <div className="grid grid-cols-2 gap-3 py-3 px-4 bg-[#F4F3EF] border border-[#D6D5D0] text-xs font-inter text-[#111111]">
                <div className="flex items-center gap-2">
                  <RefreshCw className="w-3.5 h-3.5 text-[#051A6E] shrink-0" />
                  <span>15-Day Doorstep Returns</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#051A6E] shrink-0" />
                  <span>100% Certified Pure Flax</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-[#555555] pt-1">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-black shrink-0" />
                  <span>Complimentary shipping over {formatInr(SHIPPING_CONFIG.FREE_SHIPPING_THRESHOLD_INR)}</span>
                </div>

                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-1.5 uppercase font-geometric font-semibold text-black hover:text-[#051A6E] cursor-pointer focus-luxury"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share</span>
                </button>
              </div>
            </div>

            {/* Product Details & Fabric Care Accordion */}
            <div className="border-t border-[#D6D5D0] pt-6 flex flex-col gap-4">
              <div>
                <h4 className="font-geometric text-xs font-bold uppercase tracking-[0.16em] text-[#111111]">
                  TEXTILE DETAILS
                </h4>
                <p className="font-inter text-xs text-[#555555] mt-1.5 leading-relaxed">
                  {product.craftDetail ||
                    "Expertly tailored from long-staple flax yarns. Breathable weave with mother-of-pearl buttons."}
                </p>
              </div>

              <div>
                <h4 className="font-geometric text-xs font-bold uppercase tracking-[0.16em] text-[#111111]">
                  CARE INSTRUCTIONS
                </h4>
                <p className="font-inter text-xs text-[#555555] mt-1.5 leading-relaxed">
                  {product.fabricCare ||
                    "Machine wash cold delicate with mild liquid detergent. Line dry in shade. Warm iron while slightly damp."}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Integrated Fabric Inspector Component */}
        <div className="mt-16">
          <FabricInspector />
        </div>

        {/* Related Products Grid */}
        <div className="mt-16 pt-12 border-t border-[#D6D5D0]">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#D6D5D0]">
            <div>
              <span className="font-inter text-[11px] font-semibold uppercase tracking-[0.2em] text-[#051A6E]">
                YOU MIGHT ALSO LIKE
              </span>
              <h3 className="font-geometric text-2xl font-bold uppercase tracking-tight text-[#111111] mt-0.5">
                RELATED STYLES
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

export default function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />
      <ProductDetailContent product={product} relatedProducts={relatedProducts} />
      <Footer />
      <CartDrawer />
      <SearchModal />
      <SizeGuideModal />
      <ToastNotification />
      <AiAssistantWidget />
    </div>
  );
}
