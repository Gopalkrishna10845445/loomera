"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Search,
  User,
  ShoppingBag,
  Menu,
  X,
  Heart,
  LogOut,
  Package,
  ArrowRight,
  ShieldAlert,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import AnnouncementBar from "./AnnouncementBar";
import { motion, AnimatePresence } from "motion/react";

export function LoomeraWordmark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`font-geometric font-bold tracking-[0.08em] text-[#111111] uppercase select-none ${className}`}
      style={{ fontSize: "24px", letterSpacing: "0.08em" }}
    >
      LOOMERA
    </span>
  );
}

export default function Header() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { openCart, openSearch, totalItems, wishlist } = useCart();

  const [editorialMenuOpen, setEditorialMenuOpen] = useState(false);
  const [accountDropdownOpen, setAccountDropdownOpen] = useState(false);
  const accountDropdownRef = useRef<HTMLDivElement>(null);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const menuCloseRef = useRef<HTMLButtonElement>(null);

  // Close account dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (accountDropdownRef.current && !accountDropdownRef.current.contains(target)) {
        setAccountDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Keyboard navigation & Escape key handling
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (editorialMenuOpen) {
          setEditorialMenuOpen(false);
          menuTriggerRef.current?.focus();
        }
        setAccountDropdownOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [editorialMenuOpen]);

  // Lock background scrolling when full-screen editorial menu is active
  useEffect(() => {
    if (editorialMenuOpen) {
      document.body.style.overflow = "hidden";
      menuCloseRef.current?.focus();
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [editorialMenuOpen]);

  // Close menus on route navigation
  useEffect(() => {
    const timer = setTimeout(() => {
      setEditorialMenuOpen(false);
      setAccountDropdownOpen(false);
    }, 0);
    return () => clearTimeout(timer);
  }, [pathname]);

  const leftNavLinks = [
    { label: "MEN", href: "/collections/men" },
    { label: "BOYS", href: "/collections/boys" },
    { label: "LINEN", href: "/collections/men" },
    { label: "HANDLOOM", href: "/collections/handloom" },
  ];

  const fullScreenLinks = [
    { label: "MEN", href: "/collections/men", category: "Tailored Linen & Casuals" },
    { label: "BOYS", href: "/collections/boys", category: "Young Gentlemen's Wardrobe" },
    { label: "LINEN COLLECTION", href: "/collections/men", category: "Pure European Flax Edits" },
    { label: "HANDLOOM COLLECTION", href: "/collections/handloom", category: "Heritage Bengal Weaves" },
    { label: "NEW ARRIVALS", href: "/collections/new-arrivals", category: "Season 2026 Drops" },
    { label: "ABOUT LOOMERA", href: "/guides/linen-care", category: "Philosophy & Textile Craft" },
  ];

  return (
    <>
      {/* BAND 1 — ANNOUNCEMENT BAR (32px, #0E0E0E) */}
      <AnnouncementBar />

      {/* BAND 2 — MAIN NAVIGATION (72px, Responsive 3-Column / Flex Grid) */}
      <header
        className="w-full bg-[#ECEBE6]/95 backdrop-blur-md sticky top-0 z-40 border-b border-[#D6D5D0] transition-colors"
        style={{ minHeight: "72px" }}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-[72px] flex lg:grid lg:grid-cols-3 items-center justify-between">
          {/* COLUMN 1: LEFT NAVIGATION & MENU TRIGGER */}
          <div className="flex items-center gap-4 lg:gap-6">
            {/* Mobile / Editorial Menu Trigger */}
            <button
              ref={menuTriggerRef}
              type="button"
              onClick={() => setEditorialMenuOpen(true)}
              aria-label="Open editorial navigation menu"
              aria-expanded={editorialMenuOpen}
              className="flex items-center gap-2 p-1.5 -ml-1 text-[#111111] hover:opacity-70 transition-opacity cursor-pointer focus-luxury"
            >
              <Menu className="w-5 h-5 stroke-[1.5]" />
              <span className="hidden xl:inline-block font-inter text-[11px] font-semibold uppercase tracking-[0.18em]">
                MENU
              </span>
            </button>

            {/* Desktop Quick Category Links */}
            <nav aria-label="Department navigation" className="hidden lg:flex items-center gap-6">
              {leftNavLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="font-inter text-[12px] font-semibold uppercase tracking-[0.15em] text-[#111111] hover:text-[#555555] transition-colors duration-150 focus-luxury relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#111111] hover:after:w-full after:transition-all after:duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* COLUMN 2: CENTER WORDMARK */}
          <div className="flex items-center justify-center text-center">
            <Link
              href="/"
              className="inline-block focus-luxury group py-1"
              aria-label="LOOMERA Storefront Home"
            >
              <LoomeraWordmark className="text-xl sm:text-2xl group-hover:opacity-80 transition-opacity" />
            </Link>
          </div>

          {/* COLUMN 3: RIGHT UTILITIES (Search, Account, Wishlist, Bag) */}
          <div className="flex items-center justify-end gap-1.5 sm:gap-4 text-[#111111]">
            {/* Search */}
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search catalog and fabrics"
              title="Search (Ctrl+K)"
              className="p-2 hover:opacity-60 transition-opacity cursor-pointer focus-luxury"
            >
              <Search className="w-4 h-4 stroke-[1.5]" style={{ width: "16px", height: "16px" }} />
            </button>

            {/* Account & Profile Dropdown */}
            <div className="relative" ref={accountDropdownRef}>
              <button
                type="button"
                onClick={() => setAccountDropdownOpen(!accountDropdownOpen)}
                aria-label="Customer account and authentication"
                aria-expanded={accountDropdownOpen}
                className="p-2 hover:opacity-60 transition-opacity cursor-pointer focus-luxury flex items-center gap-1"
              >
                <User className="w-4 h-4 stroke-[1.5]" style={{ width: "16px", height: "16px" }} />
                {user && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#111111] hidden sm:inline-block" />
                )}
              </button>

              <AnimatePresence>
                {accountDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute right-0 top-full mt-2 w-56 bg-[#0E0E0E] text-white border border-[#2D2D2D] shadow-2xl py-3 px-2 z-50 rounded-none"
                    role="menu"
                  >
                  {user ? (
                    <>
                      <div className="px-3 py-2 border-b border-[#222222] mb-2">
                        <p className="text-[10px] font-mono uppercase text-[#A3A3A3]">Signed In As</p>
                        <p className="text-xs font-semibold truncate text-white">{user.fullName || user.email}</p>
                      </div>
                      <Link
                        href="/account"
                        className="flex items-center gap-2 px-3 py-2 text-xs uppercase tracking-wider text-[#C8C8C8] hover:text-white hover:bg-[#1a1a1a] transition-colors"
                        role="menuitem"
                      >
                        <User className="w-3.5 h-3.5" />
                        <span>My Profile</span>
                      </Link>
                      <Link
                        href="/orders"
                        className="flex items-center gap-2 px-3 py-2 text-xs uppercase tracking-wider text-[#C8C8C8] hover:text-white hover:bg-[#1a1a1a] transition-colors"
                        role="menuitem"
                      >
                        <Package className="w-3.5 h-3.5" />
                        <span>My Orders</span>
                      </Link>
                      {user.role === "ADMIN" && (
                        <Link
                          href="/admin"
                          className="flex items-center gap-2 px-3 py-2 text-xs uppercase tracking-wider text-amber-400 hover:text-amber-300 hover:bg-[#1a1a1a] transition-colors"
                          role="menuitem"
                        >
                          <ShieldAlert className="w-3.5 h-3.5" />
                          <span>Admin Console</span>
                        </Link>
                      )}
                      <div className="border-t border-[#222222] my-1" />
                      <button
                        type="button"
                        onClick={() => {
                          logout();
                          setAccountDropdownOpen(false);
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs uppercase tracking-wider text-red-400 hover:text-red-300 hover:bg-[#1a1a1a] transition-colors text-left cursor-pointer"
                        role="menuitem"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Sign Out</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="px-3 py-2 border-b border-[#222222] mb-2">
                        <p className="text-[11px] font-medium text-white">Client Services</p>
                        <p className="text-[10px] text-[#A3A3A3] mt-0.5">Sign in to track orders &amp; bag</p>
                      </div>
                      <Link
                        href="/login"
                        className="block w-full py-2.5 px-3 bg-white text-[#0E0E0E] text-center text-xs font-semibold uppercase tracking-wider hover:bg-[#ECEBE6] transition-colors mb-2"
                        role="menuitem"
                      >
                        Sign In
                      </Link>
                      <Link
                        href="/register"
                        className="block w-full py-2 px-3 text-center text-xs font-medium uppercase tracking-wider text-[#C8C8C8] hover:text-white hover:bg-[#1a1a1a] transition-colors"
                        role="menuitem"
                      >
                        Create Account
                      </Link>
                    </>
                  )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Wishlist */}
            <Link
              href="/collections/men"
              aria-label={`Wishlist items (${wishlist.length})`}
              title="Saved Items"
              className="p-2 hover:opacity-60 transition-opacity cursor-pointer focus-luxury relative"
            >
              <Heart className="w-4 h-4 stroke-[1.5]" style={{ width: "16px", height: "16px" }} />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-0.5 min-w-[14px] h-[14px] px-1 bg-[#111111] text-white text-[9px] font-mono flex items-center justify-center leading-none">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Shopping Bag */}
            <button
              type="button"
              onClick={openCart}
              aria-label={`Shopping bag containing ${totalItems} items`}
              title="Shopping Bag"
              className="p-2 hover:opacity-60 transition-opacity cursor-pointer focus-luxury relative flex items-center gap-1.5"
            >
              <ShoppingBag className="w-4 h-4 stroke-[1.5]" style={{ width: "16px", height: "16px" }} />
              {totalItems > 0 && (
                <span className="min-w-[16px] h-[16px] px-1 bg-[#111111] text-white text-[10px] font-mono flex items-center justify-center leading-none">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* FULL-SCREEN EDITORIAL NAVIGATION EXPERIENCE */}
      <AnimatePresence>
        {editorialMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Full-screen editorial menu"
            className="fixed inset-0 z-50 bg-[#0E0E0E] text-white flex flex-col justify-between overflow-y-auto"
          >
            {/* Top Bar with Close Control */}
            <div className="max-w-[1440px] w-full mx-auto px-6 sm:px-10 py-6 flex items-center justify-between border-b border-[#222222]">
              <Link
                href="/"
                onClick={() => setEditorialMenuOpen(false)}
                className="font-geometric text-2xl font-bold tracking-[0.14em] text-white uppercase focus-luxury"
              >
                LOOMERA
              </Link>

              <button
                ref={menuCloseRef}
                type="button"
                onClick={() => setEditorialMenuOpen(false)}
                aria-label="Close navigation menu"
                className="flex items-center gap-2 p-2 text-white hover:text-[#C8C8C8] transition-colors cursor-pointer focus-luxury"
              >
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] hidden sm:inline-block">
                  CLOSE [ESC]
                </span>
                <X className="w-6 h-6 stroke-[1.5]" />
              </button>
            </div>

            {/* Center Category Links (Large Scale Editorial Typography) */}
            <div className="max-w-[1440px] w-full mx-auto px-6 sm:px-10 py-12 flex-1 flex flex-col justify-center">
              <nav aria-label="Editorial master directory" className="flex flex-col gap-4 sm:gap-6">
                {fullScreenLinks.map((item, idx) => (
                  <div
                    key={item.label}
                    className="group flex flex-col sm:flex-row sm:items-baseline justify-between py-2 border-b border-[#222222] hover:border-white transition-colors"
                  >
                    <Link
                      href={item.href}
                      onClick={() => setEditorialMenuOpen(false)}
                      className="font-geometric text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white group-hover:translate-x-2 transition-transform duration-200 focus-luxury flex items-center gap-4"
                    >
                      <span className="text-xs sm:text-sm font-mono text-[#555555] font-normal">
                        0{idx + 1}
                      </span>
                      <span>{item.label}</span>
                    </Link>

                    <span className="text-xs sm:text-sm font-mono uppercase text-[#A3A3A3] mt-1 sm:mt-0 tracking-[0.15em] flex items-center gap-2">
                      <span>{item.category}</span>
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    </span>
                  </div>
                ))}
              </nav>
            </div>

            {/* Bottom Bar: Editorial Footer Details */}
            <div className="max-w-[1440px] w-full mx-auto px-6 sm:px-10 py-6 border-t border-[#222222] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-[#A3A3A3]">
              <div className="flex items-center gap-6">
                <Link href="/orders" onClick={() => setEditorialMenuOpen(false)} className="hover:text-white transition-colors">
                  TRACK ORDER
                </Link>
                <Link href="/guides/linen-care" onClick={() => setEditorialMenuOpen(false)} className="hover:text-white transition-colors">
                  LINEN CARE
                </Link>
                <Link href="/checkout" onClick={() => setEditorialMenuOpen(false)} className="hover:text-white transition-colors">
                  CHECKOUT
                </Link>
              </div>
              <div>
                <span>HIGH-CONTRAST EDITORIAL MONOCHROME &bull; 2026</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
