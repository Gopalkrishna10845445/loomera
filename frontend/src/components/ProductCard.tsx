"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingBag, Check } from "lucide-react";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import { formatInr } from "@/lib/currency";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export default function ProductCard({ product, priority = false }: ProductCardProps) {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const isFavorited = isInWishlist(product.title);
  const [justAdded, setJustAdded] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizes[0] || "M"
  );
  const [selectedSwatch, setSelectedSwatch] = useState<string>(
    product.swatches[0]?.name || "Natural"
  );

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(
      product,
      selectedSwatch,
      selectedSize,
      1
    );
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  const handleSwatchClick = (e: React.MouseEvent, swatchName: string) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedSwatch(swatchName);
  };

  const handleSizeClick = (e: React.MouseEvent, size: string) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedSize(size);
  };

  return (
    <div
      className="product-card group flex flex-col justify-between bg-white border border-[#D6D5D0] hover:border-[#111111] transition-all duration-200 rounded-none overflow-hidden h-full select-none"
      data-testid={`product-card-${product.id}`}
    >
      <div>
        {/* Imagery Frame with 3:4 Aspect Ratio on Neutral Studio Backdrop */}
        <div className="relative w-full aspect-[3/4] bg-[#E2E1DC] overflow-hidden">
          <Link
            href={`/products/${product.id}`}
            className="relative block w-full h-full focus-luxury"
            aria-label={`View ${product.title} - ${formatInr(product.price)}`}
          >
            <Image
              src={product.image}
              alt={product.title}
              fill
              priority={priority}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
            />
          </Link>

          {/* Editorial Minimal Badge */}
          {product.badge && (
            <span className="absolute top-2.5 left-2.5 text-[10px] uppercase px-2.5 py-1 font-inter font-semibold tracking-[0.18em] rounded-none bg-[#0E0E0E] text-white">
              {product.badge}
            </span>
          )}

          {/* Wishlist Control: Circular Translucent Disk (Deliberate Exception) */}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product.title);
            }}
            aria-label={
              isFavorited
                ? `Remove ${product.title} from wishlist`
                : `Add ${product.title} to wishlist`
            }
            title={isFavorited ? "Saved in Wishlist" : "Save to Wishlist"}
            className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center text-[#111111] hover:text-[#D92D20] transition-colors cursor-pointer z-10 shadow-sm focus-luxury"
          >
            <Heart
              className={`w-3.5 h-3.5 transition-colors ${
                isFavorited ? "text-[#D92D20] fill-[#D92D20]" : "text-[#111111]"
              }`}
            />
          </button>

          {/* Quick Add Overlay Bar (Strict 0px Corners, 44px Height) */}
          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label={`Quick add ${product.title} in size ${selectedSize}`}
            className={`absolute bottom-0 inset-x-0 h-11 text-[11px] uppercase tracking-[0.16em] font-inter font-semibold transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer z-10 rounded-none ${
              justAdded
                ? "bg-[#1E6B45] text-white opacity-100 translate-y-0"
                : "bg-[#0E0E0E] text-white hover:bg-[#262626] opacity-95 sm:opacity-0 translate-y-0 sm:translate-y-full sm:group-hover:opacity-100 sm:group-hover:translate-y-0 focus:opacity-100 focus:translate-y-0"
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-4 h-4 stroke-[2]" />
                <span>ADDED TO BAG</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>QUICK ADD &bull; {selectedSize}</span>
              </>
            )}
          </button>
        </div>

        {/* Product Information */}
        <div className="p-4 flex flex-col gap-1.5 bg-white">
          {/* Micro-label Category */}
          <span className="font-inter text-[11px] uppercase tracking-[0.18em] text-[#555555] font-semibold line-clamp-1">
            {product.category}
          </span>

          {/* Product Title (13px medium) */}
          <Link
            href={`/products/${product.id}`}
            className="font-inter text-[13px] font-medium text-[#111111] hover:text-[#555555] transition-colors line-clamp-1 leading-snug tracking-[0.02em] focus-luxury"
          >
            {product.title}
          </Link>

          {/* Size Quick-Selection Chips with Touch-Optimized Hit Areas */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="flex items-center gap-1.5 pt-1.5 overflow-x-auto pb-0.5" role="group" aria-label="Available sizes">
              {product.sizes.slice(0, 5).map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={(e) => handleSizeClick(e, size)}
                  aria-label={`Select size ${size}`}
                  className={`min-w-[32px] h-[28px] px-2 text-[11px] font-mono uppercase tracking-wider border rounded-none cursor-pointer transition-colors flex items-center justify-center focus-luxury ${
                    selectedSize === size
                      ? "bg-[#0E0E0E] text-white border-[#0E0E0E]"
                      : "bg-[#F4F3EF] text-[#555555] border-[#D6D5D0] hover:border-[#111111] hover:text-[#111111]"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer: Price + Color Swatches */}
      <div className="px-4 pb-4 pt-2 border-t border-[#D6D5D0] flex items-center justify-between bg-white">
        <div className="flex items-baseline gap-2">
          <span className="font-inter text-[14px] font-semibold text-[#111111] tracking-tight">
            {formatInr(product.price)}
          </span>
          {product.isOnSale && product.originalPrice && (
            <span className="font-inter text-xs text-[#555555] line-through font-normal">
              {formatInr(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Interactive Color Swatch Dots */}
        <div
          className="flex items-center gap-1.5"
          role="group"
          aria-label="Available color swatches"
        >
          {product.swatches.map((swatch) => {
            const isSelected = selectedSwatch === swatch.name;
            return (
              <button
                key={swatch.name}
                type="button"
                onClick={(e) => handleSwatchClick(e, swatch.name)}
                title={`${swatch.name}${isSelected ? " (Selected)" : ""}`}
                aria-label={`Select ${swatch.name} color`}
                className={`w-3 h-3 rounded-full inline-block border transition-transform cursor-pointer ${
                  isSelected
                    ? "ring-1 ring-[#111111] ring-offset-1 scale-110 border-transparent"
                    : "border-[#D6D5D0] hover:scale-110"
                }`}
                style={{ backgroundColor: swatch.color }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
