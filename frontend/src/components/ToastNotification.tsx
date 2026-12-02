"use client";

import React from "react";
import { CheckCircle, ShoppingBag, Heart, Info, AlertCircle, Trash2 } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { useCart } from "@/context/CartContext";

export default function ToastNotification() {
  const { toast } = useCart();
  const prefersReducedMotion = useReducedMotion();

  const renderIcon = () => {
    switch (toast.icon) {
      case "shopping_bag":
        return <ShoppingBag className="w-4 h-4 text-white stroke-[1.75] shrink-0" />;
      case "favorite":
      case "favorite_border":
        return <Heart className="w-4 h-4 text-[#D92D20] fill-[#D92D20] stroke-[1.75] shrink-0" />;
      case "delete_outline":
        return <Trash2 className="w-4 h-4 text-[#D92D20] stroke-[1.75] shrink-0" />;
      case "error":
      case "alert":
        return <AlertCircle className="w-4 h-4 text-[#D92D20] stroke-[1.75] shrink-0" />;
      case "info":
        return <Info className="w-4 h-4 text-[#A3A3A3] stroke-[1.75] shrink-0" />;
      default:
        return <CheckCircle className="w-4 h-4 text-emerald-400 stroke-[1.75] shrink-0" />;
    }
  };

  return (
    <AnimatePresence>
      {toast.isOpen && (
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 bg-[#0E0E0E] text-white px-5 py-3.5 shadow-2xl flex items-center gap-3 border border-[#2D2D2D] max-w-sm rounded-none"
        >
          {renderIcon()}
          <span className="font-inter text-xs sm:text-sm font-medium text-white leading-snug">
            {toast.message}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
