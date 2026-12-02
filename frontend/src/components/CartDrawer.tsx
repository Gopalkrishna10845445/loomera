"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { X, ShoppingBag, ArrowRight, Trash2, Plus, Minus, CheckCircle2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatInr } from "@/lib/currency";
import { motion, AnimatePresence } from "motion/react";

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    closeCart,
    updateQty,
    removeItem,
    totalItems,
    subtotal,
    freeShippingProgress,
    amountRemaining,
    isFreeShipping,
    showToast,
  } = useCart();

  const router = useRouter();

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isCartOpen) {
        closeCart();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCartOpen, closeCart]);

  const handleCheckout = () => {
    if (cart.length === 0) {
      showToast("Please add items to proceed", "alert");
      return;
    }
    closeCart();
    router.push("/checkout");
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Bag"
        >
          {/* Backdrop with Smooth Fade */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 bg-black/60"
            onClick={closeCart}
            aria-hidden="true"
          />

          {/* Slide-out Drawer Panel with Tactile Spring Physics */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 320 }}
            className="absolute top-0 right-0 h-full w-full max-w-md bg-white flex flex-col shadow-2xl border-l border-[#D6D5D0] rounded-none"
          >
            {/* Drawer Header */}
            <div className="p-4 sm:p-5 border-b border-[#D6D5D0] flex items-center justify-between bg-white">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#111111]" />
                <h2 className="text-sm font-geometric font-bold uppercase tracking-[0.16em] text-[#111111]">
                  SHOPPING BAG ({totalItems})
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                className="p-1.5 text-[#111111] hover:text-[#051A6E] transition-colors cursor-pointer focus-luxury"
                aria-label="Close Shopping Bag"
              >
                <X className="w-5 h-5 stroke-[1.5]" />
              </button>
            </div>

            {/* Free Shipping Progress Indicator */}
            <div className="px-5 py-3.5 bg-[#F4F3EF] border-b border-[#D6D5D0] text-xs font-geometric">
              {isFreeShipping ? (
                <div className="flex items-center gap-2 text-[#1E6B45] font-semibold uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4 stroke-[2]" />
                  <span>COMPLIMENTARY EXPRESS SHIPPING UNLOCKED</span>
                </div>
              ) : (
                <div>
                  <p className="text-[#555555] font-medium font-inter">
                    Add <strong className="text-[#111111] font-semibold">{formatInr(amountRemaining)}</strong> more for Complimentary Delivery
                  </p>
                  <div className="w-full bg-[#E2E1DC] h-1.5 mt-2 rounded-none overflow-hidden">
                    <div
                      className="bg-[#051A6E] h-full transition-all duration-300 ease-out"
                      style={{ width: `${freeShippingProgress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
              {cart.length === 0 ? (
                <div className="py-16 text-center flex flex-col items-center justify-center gap-3">
                  <div className="w-16 h-16 rounded-none bg-[#F4F3EF] flex items-center justify-center text-[#555555] mb-2 border border-[#D6D5D0]">
                    <ShoppingBag className="w-8 h-8 stroke-[1.5]" />
                  </div>
                  <p className="text-sm font-geometric font-bold uppercase tracking-[0.16em] text-[#111111]">
                    YOUR BAG IS CURRENTLY EMPTY
                  </p>
                  <p className="text-xs font-inter text-[#555555] max-w-xs leading-relaxed">
                    Explore our curated European flax linen shirts, pleated trousers, and artisanal handloom kurtas.
                  </p>
                  <button
                    type="button"
                    onClick={closeCart}
                    className="btn-primary mt-4 w-48 text-center focus-luxury"
                  >
                    START SHOPPING
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 p-3 border border-[#D6D5D0] bg-white rounded-none hover:border-[#111111] transition-colors"
                  >
                    {/* Product Thumbnail */}
                    <div className="relative w-20 h-24 bg-[#E2E1DC] flex-shrink-0 border border-[#D6D5D0] overflow-hidden rounded-none">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/products/${item.productId || item.id}`}
                            onClick={closeCart}
                            className="text-xs font-inter font-semibold text-[#111111] hover:text-[#051A6E] transition-colors line-clamp-1 uppercase tracking-tight"
                          >
                            {item.title}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            className="text-[#555555] hover:text-[#D92D20] transition-colors cursor-pointer p-0.5"
                            aria-label={`Remove ${item.title}`}
                          >
                            <Trash2 className="w-3.5 h-3.5 stroke-[1.5]" />
                          </button>
                        </div>

                        <div className="flex items-center gap-2 text-[11px] font-inter text-[#555555] mt-1">
                          <span>Colour: <strong className="text-[#111111] font-semibold">{item.color}</strong></span>
                          <span>&bull;</span>
                          <span>Size: <strong className="text-[#111111] font-semibold">{item.size}</strong></span>
                        </div>

                        <p className="text-xs font-inter font-semibold text-[#111111] mt-1">
                          {formatInr(item.price)}
                        </p>
                      </div>

                      {/* Quantity Stepper */}
                      <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#F4F3EF]">
                        <div className="flex items-center border border-[#D6D5D0] rounded-none">
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, -1)}
                            className="w-7 h-7 flex items-center justify-center hover:bg-[#F4F3EF] text-[#111111] cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-xs font-mono font-semibold text-[#111111]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, 1)}
                            className="w-7 h-7 flex items-center justify-center hover:bg-[#F4F3EF] text-[#111111] cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-xs font-inter font-semibold text-[#111111]">
                          {formatInr(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Drawer Footer */}
            {cart.length > 0 && (
              <div className="p-4 sm:p-5 border-t border-[#D6D5D0] bg-white space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-geometric font-semibold text-[#555555] uppercase tracking-[0.16em] text-xs">
                    SUBTOTAL
                  </span>
                  <span className="font-inter font-bold text-[#111111] text-base">
                    {formatInr(subtotal)}
                  </span>
                </div>

                <p className="text-[11px] font-inter text-[#555555] leading-tight">
                  Taxes and complimentary shipping calculated at checkout. Free 15-day doorstep returns.
                </p>

                <button
                  type="button"
                  onClick={handleCheckout}
                  className="btn-primary w-full h-12 text-xs uppercase tracking-[0.15em] flex items-center justify-center gap-2 cursor-pointer focus-luxury"
                >
                  <span>CHECKOUT NOW</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={closeCart}
                  className="w-full text-center text-xs font-geometric font-semibold uppercase tracking-wider text-[#555555] hover:text-[#111111] py-1 cursor-pointer focus-luxury"
                >
                  CONTINUE SHOPPING
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
