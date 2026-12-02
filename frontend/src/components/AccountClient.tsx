"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import SearchModal from "@/components/SearchModal";
import SizeGuideModal from "@/components/SizeGuideModal";
import ToastNotification from "@/components/ToastNotification";
import AiAssistantWidget from "@/components/assistant/AiAssistantWidget";
import {
  LogOut,
  PackageOpen,
  Heart,
  Clock,
  Search,
  Bell,
  Trash2,
  Award,
  RotateCcw,
  HelpCircle,
  Sliders,
  Copy,
  Check,
  Gift,
} from "lucide-react";
import { formatInr } from "@/lib/currency";

interface AccountUser {
  id: string;
  email: string;
  fullName: string;
}

interface LoyaltyAccount {
  id: string;
  pointsBalance: number;
  lifetimePoints: number;
  tier: string;
  referralCode: string;
}

interface LoyaltyTransaction {
  id: string;
  points: number;
  type: string;
  reason: string;
  createdAt: string;
}

interface ReturnRecord {
  id: string;
  orderId: string;
  type: string;
  reason: string;
  status: string;
  refundAmountInr: number;
  createdAt: string;
}

interface SupportTicketRecord {
  id: string;
  category: string;
  subject: string;
  status: string;
  priority: string;
  createdAt: string;
  updatedAt: string;
  messages: Array<{
    id: string;
    senderRole: string;
    message: string;
    createdAt: string;
  }>;
}

function AccountContent({ user }: { user: AccountUser }) {
  const router = useRouter();
  const { logout } = useAuth();
  const { showToast, wishlist } = useCart();

  const [activeTab, setActiveTab] = useState<
    "overview" | "loyalty" | "returns" | "support" | "preferences"
  >("overview");

  // Profile preferences
  const [preferredSize, setPreferredSize] = useState("Men: Size M (40in) | Boys: Age 8 YRS");
  const [isEditing, setIsEditing] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // History & Subscriptions
  const [views, setViews] = useState<
    Array<{
      id: string;
      viewedAt: string;
      product: { id: string; title: string; price: number; image: string; category: string };
    }>
  >([]);
  const [searches, setSearches] = useState<Array<{ id: string; searchQuery: string; createdAt: string }>>([]);
  const [notifications, setNotifications] = useState<
    Array<{ id: string; productTitle: string; size: string; color: string; createdAt: string }>
  >([]);

  // Phase 8 Business Operations State
  const [loyaltyAccount, setLoyaltyAccount] = useState<LoyaltyAccount | null>(null);
  const [loyaltyTxns, setLoyaltyTxns] = useState<LoyaltyTransaction[]>([]);
  const [copiedReferral, setCopiedReferral] = useState(false);

  const [returnsList, setReturnsList] = useState<ReturnRecord[]>([]);
  const [ticketsList, setTicketsList] = useState<SupportTicketRecord[]>([]);

  const [prefs, setPrefs] = useState({
    emailOrderUpdates: true,
    emailPromotions: true,
    smsOrderUpdates: true,
    whatsappUpdates: false,
  });
  const [isSavingPrefs, setIsSavingPrefs] = useState(false);

  // New Ticket State
  const [newTicketSubject, setNewTicketSubject] = useState("");
  const [newTicketCategory, setNewTicketCategory] = useState("GENERAL");
  const [newTicketMessage, setNewTicketMessage] = useState("");
  const [isSubmittingTicket, setIsSubmittingTicket] = useState(false);
  const [showNewTicketForm, setShowNewTicketForm] = useState(false);

  useEffect(() => {
    let isSubscribed = true;

    async function loadAccountData() {
      try {
        const [vRes, sRes, nRes, lRes, rRes, tRes, pRes] = await Promise.allSettled([
          fetch("/api/history/views?limit=4"),
          fetch("/api/history/searches?limit=4"),
          fetch("/api/restock-notifications"),
          fetch("/api/loyalty"),
          fetch("/api/returns"),
          fetch("/api/support"),
          fetch("/api/notifications"),
        ]);

        if (!isSubscribed) return;

        if (vRes.status === "fulfilled" && vRes.value.ok) {
          const vData = await vRes.value.json();
          setViews(vData.history || []);
        }
        if (sRes.status === "fulfilled" && sRes.value.ok) {
          const sData = await sRes.value.json();
          setSearches(sData.searches || []);
        }
        if (nRes.status === "fulfilled" && nRes.value.ok) {
          const nData = await nRes.value.json();
          setNotifications(nData.notifications || []);
        }
        if (lRes.status === "fulfilled" && lRes.value.ok) {
          const lData = await lRes.value.json();
          if (lData.account) setLoyaltyAccount(lData.account);
          if (lData.transactions) setLoyaltyTxns(lData.transactions);
        }
        if (rRes.status === "fulfilled" && rRes.value.ok) {
          const rData = await rRes.value.json();
          if (rData.returns) setReturnsList(rData.returns);
        }
        if (tRes.status === "fulfilled" && tRes.value.ok) {
          const tData = await tRes.value.json();
          if (tData.tickets) setTicketsList(tData.tickets);
        }
        if (pRes.status === "fulfilled" && pRes.value.ok) {
          const pData = await pRes.value.json();
          if (pData.preferences) setPrefs(pData.preferences);
        }
      } catch {
        // Fallback for background initializations
      }
    }

    loadAccountData();
    return () => {
      isSubscribed = false;
    };
  }, []);

  const handleClearViews = async () => {
    try {
      await fetch("/api/history/views", { method: "DELETE" });
      setViews([]);
      showToast("Browsing history cleared", "check_circle");
    } catch {
      showToast("Failed to clear browsing history", "error");
    }
  };

  const handleClearSearches = async () => {
    try {
      await fetch("/api/history/searches", { method: "DELETE" });
      setSearches([]);
      showToast("Search history cleared", "check_circle");
    } catch {
      showToast("Failed to clear search history", "error");
    }
  };

  const handleCancelNotification = async (notificationId: string) => {
    try {
      const res = await fetch("/api/restock-notifications", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notificationId }),
      });
      if (res.ok) {
        setNotifications((prev) => prev.filter((n) => n.id !== notificationId));
        showToast("Restock alert cancelled", "check_circle");
      }
    } catch {
      showToast("Failed to cancel alert", "error");
    }
  };

  const handleCopyReferral = () => {
    if (loyaltyAccount?.referralCode) {
      navigator.clipboard.writeText(loyaltyAccount.referralCode);
      setCopiedReferral(true);
      showToast("Referral code copied to clipboard", "check_circle");
      setTimeout(() => setCopiedReferral(false), 2000);
    }
  };

  const handleSavePreferences = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingPrefs(true);
    try {
      const res = await fetch("/api/notifications", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ preferences: prefs }),
      });
      if (res.ok) {
        showToast("Notification preferences updated", "check_circle");
      } else {
        throw new Error();
      }
    } catch {
      showToast("Failed to update preferences", "error");
    } finally {
      setIsSavingPrefs(false);
    }
  };

  const handleCreateTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTicketSubject.trim() || !newTicketMessage.trim()) return;
    setIsSubmittingTicket(true);
    try {
      const res = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category: newTicketCategory,
          subject: newTicketSubject.trim(),
          message: newTicketMessage.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to submit ticket");

      setTicketsList([data.ticket, ...ticketsList]);
      setNewTicketSubject("");
      setNewTicketMessage("");
      setShowNewTicketForm(false);
      showToast("Concierge inquiry lodged successfully", "check_circle");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Inquiry submission failed";
      showToast(msg, "error");
    } finally {
      setIsSubmittingTicket(false);
    }
  };

  const initials =
    user.fullName
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((n) => n[0].toUpperCase())
      .join("") || "LM";

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsEditing(false);
    showToast("Tailoring preferences saved", "check_circle");
  };

  const handleLogout = async () => {
    setIsLoggingOut(true);
    await logout();
    router.push("/login");
    router.refresh();
  };

  return (
    <main className="w-full py-8 sm:py-12 bg-[#ECEBE6] flex-1">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 font-inter text-[10px] uppercase tracking-[0.16em] text-[#555555] mb-4">
          <Link href="/" className="hover:text-[#111111] transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#111111] font-semibold">Account</span>
        </div>

        {/* Member Header */}
        <div className="border-b border-[#D6D5D0] pb-6 mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-inter text-[11px] text-[#051A6E] uppercase tracking-[0.18em] font-semibold">
              Member Archive
            </span>
            <h1 className="font-geometric text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#111111] mt-1">
              ACCOUNT &bull; {user.fullName}
            </h1>
            <p className="font-inter text-xs sm:text-sm text-[#555555] mt-1">
              Bespoke sizing, order dispatches, returns, and loyalty privileges.
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="self-start md:self-auto flex items-center gap-2 px-4 py-2 bg-white border border-[#D6D5D0] rounded-none text-xs font-inter font-semibold uppercase tracking-[0.14em] text-[#111111] hover:text-[#D92D20] hover:border-[#D92D20] transition-colors cursor-pointer disabled:opacity-50"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{isLoggingOut ? "Ending Session..." : "Sign Out"}</span>
          </button>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-[#D6D5D0] mb-8">
          <button
            type="button"
            onClick={() => setActiveTab("overview")}
            className={`px-4 py-2 text-xs font-inter font-semibold uppercase tracking-[0.14em] rounded-none whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === "overview"
                ? "bg-[#0E0E0E] text-white"
                : "text-[#555555] hover:text-[#111111] hover:bg-white"
            }`}
          >
            Overview &amp; Sizing
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("loyalty")}
            className={`flex items-center gap-1.5 px-4 py-2 text-xs font-inter font-semibold uppercase tracking-[0.14em] rounded-none whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === "loyalty"
                ? "bg-[#0E0E0E] text-white"
                : "text-[#555555] hover:text-[#111111] hover:bg-white"
            }`}
          >
            <Award className="w-3.5 h-3.5 text-[#051A6E]" />
            <span>Atelier Privileges</span>
            {loyaltyAccount && (
              <span
                className={`ml-1 px-1.5 py-0.5 text-[10px] rounded-none font-mono ${
                  activeTab === "loyalty"
                    ? "bg-white/20 text-white"
                    : "bg-[#051A6E]/10 text-[#051A6E]"
                }`}
              >
                {loyaltyAccount.pointsBalance} pts
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("returns")}
            className={`flex items-center gap-1.5 px-4 py-2 text-xs font-inter font-semibold uppercase tracking-[0.14em] rounded-none whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === "returns"
                ? "bg-[#0E0E0E] text-white"
                : "text-[#555555] hover:text-[#111111] hover:bg-white"
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Returns &amp; Exchanges</span>
            {returnsList.length > 0 && (
              <span className="ml-1 px-1.5 py-0.5 bg-amber-100 text-amber-800 text-[10px] rounded-none font-mono">
                {returnsList.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("support")}
            className={`flex items-center gap-1.5 px-4 py-2 text-xs font-inter font-semibold uppercase tracking-[0.14em] rounded-none whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === "support"
                ? "bg-[#0E0E0E] text-white"
                : "text-[#555555] hover:text-[#111111] hover:bg-white"
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Concierge Support</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("preferences")}
            className={`flex items-center gap-1.5 px-4 py-2 text-xs font-inter font-semibold uppercase tracking-[0.14em] rounded-none whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === "preferences"
                ? "bg-[#0E0E0E] text-white"
                : "text-[#555555] hover:text-[#111111] hover:bg-white"
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Alert Preferences</span>
          </button>
        </div>

        {/* TAB 1: OVERVIEW & SIZING */}
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            {/* Column 1: Member Card & Details */}
            <div className="lg:col-span-5 flex flex-col gap-5 bg-white p-6 sm:p-8 border border-[#D6D5D0] rounded-none h-fit">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-none bg-[#051A6E] flex items-center justify-center font-geometric text-xl text-white font-bold">
                  {initials}
                </div>
                <div>
                  <h3 className="font-geometric text-lg font-bold uppercase tracking-tight text-[#111111]">
                    {user.fullName}
                  </h3>
                  <p className="font-inter text-[10px] uppercase tracking-[0.16em] text-[#051A6E] font-semibold">
                    Patron of Loomera &bull; Verified Member
                  </p>
                </div>
              </div>

              <form onSubmit={handleSave} className="flex flex-col gap-4 mt-2">
                <div>
                  <label className="font-inter text-[10px] uppercase tracking-[0.16em] text-[#555555] block mb-1.5 font-semibold">
                    Registered Email
                  </label>
                  <input
                    type="email"
                    value={user.email}
                    disabled
                    readOnly
                    className="w-full bg-[#F4F3EF] px-3 py-2.5 text-sm font-inter text-[#111111] border border-[#D6D5D0] opacity-85 focus-luxury rounded-none"
                  />
                </div>

                <div>
                  <label className="font-inter text-[10px] uppercase tracking-[0.16em] text-[#555555] block mb-1.5 font-semibold">
                    Preferred Tailoring Size
                  </label>
                  <input
                    type="text"
                    value={preferredSize}
                    disabled={!isEditing}
                    onChange={(e) => setPreferredSize(e.target.value)}
                    className="w-full bg-[#F4F3EF] px-3 py-2.5 text-sm font-inter text-[#111111] border border-[#D6D5D0] disabled:opacity-75 focus-luxury rounded-none"
                  />
                </div>

                <div className="pt-2">
                  {isEditing ? (
                    <button
                      type="submit"
                      className="btn-navy w-full focus-luxury"
                    >
                      Save Preferences
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setIsEditing(true)}
                      className="btn-primary w-full focus-luxury"
                    >
                      Edit Details
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Column 2: Wishlist & Recent Orders */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              {/* Wishlist summary */}
              <div className="bg-white p-6 sm:p-8 border border-[#D6D5D0] rounded-none" id="wishlist">
                <div className="flex items-center justify-between mb-4 border-b border-[#D6D5D0] pb-3">
                  <div className="flex items-center gap-2">
                    <Heart className="w-4 h-4 text-[#051A6E]" />
                    <h3 className="font-geometric text-sm uppercase tracking-[0.12em] text-[#111111] font-bold">
                      Saved Wishlist ({wishlist.length})
                    </h3>
                  </div>
                  <span className="font-inter text-[10px] text-[#051A6E] uppercase tracking-[0.16em] font-semibold">
                    Curated Archive
                  </span>
                </div>

                {wishlist.length === 0 ? (
                  <p className="font-inter text-xs sm:text-sm text-[#555555] py-6 text-center">
                    Your wishlist is empty. Tap the heart icon on any silhouette to save items.
                  </p>
                ) : (
                  <div className="flex flex-col gap-2">
                    {wishlist.map((itemTitle) => (
                      <div
                        key={itemTitle}
                        className="flex items-center justify-between p-3 bg-[#F4F3EF] border border-[#D6D5D0] rounded-none"
                      >
                        <span className="font-inter text-xs sm:text-sm text-[#111111] font-semibold">
                          {itemTitle}
                        </span>
                        <Link
                          href="/collections/men"
                          className="font-inter text-[11px] text-[#051A6E] uppercase tracking-wider hover:text-[#111111] transition-colors underline font-semibold"
                        >
                          Inspect
                        </Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Recent Orders Overview */}
              <div className="bg-white p-6 sm:p-8 border border-[#D6D5D0] rounded-none">
                <div className="flex items-center justify-between mb-4 border-b border-[#D6D5D0] pb-3">
                  <div className="flex items-center gap-2">
                    <PackageOpen className="w-4 h-4 text-[#051A6E]" />
                    <h3 className="font-geometric text-sm uppercase tracking-[0.12em] text-[#111111] font-bold">
                      Recent Dispatches
                    </h3>
                  </div>
                  <Link
                    href="/orders"
                    className="font-inter text-[10px] text-[#051A6E] uppercase tracking-wider hover:text-[#111111] underline font-semibold"
                  >
                    View All Orders &rarr;
                  </Link>
                </div>

                <div className="p-6 bg-[#F4F3EF] border border-[#D6D5D0] rounded-none text-center">
                  <p className="font-inter text-[#555555] text-xs sm:text-sm">
                    Track dispatches, live checkpoints, and lodge return manifests.
                  </p>
                  <Link
                    href="/orders"
                    className="inline-block mt-3 text-xs font-inter font-semibold uppercase tracking-[0.14em] text-[#051A6E] hover:text-[#111111] underline transition-colors"
                  >
                    Open Orders &amp; Logistics Manifest &rarr;
                  </Link>
                </div>
              </div>

              {/* Recently Examined Silhouettes */}
              <div className="bg-white p-6 sm:p-8 border border-[#D6D5D0] rounded-none">
                <div className="flex items-center justify-between mb-4 border-b border-[#D6D5D0] pb-3">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#051A6E]" />
                    <h3 className="font-geometric text-sm uppercase tracking-[0.12em] text-[#111111] font-bold">
                      Recently Examined ({views.length})
                    </h3>
                  </div>
                  {views.length > 0 && (
                    <button
                      type="button"
                      onClick={handleClearViews}
                      className="font-inter text-[10px] text-[#D92D20] hover:underline uppercase font-semibold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Clear History</span>
                    </button>
                  )}
                </div>

                {views.length === 0 ? (
                  <p className="font-inter text-[#555555] py-4 text-center text-xs">
                    No recently viewed silhouettes recorded. Garments you inspect will appear here.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {views.map((v) => (
                      <Link
                        key={v.id}
                        href={`/products/${v.product.id}`}
                        className="flex items-center gap-3 p-2.5 bg-[#F4F3EF] border border-[#D6D5D0] rounded-none hover:border-[#111111] transition-colors group"
                      >
                        <div className="w-12 h-12 bg-[#E2E1DC] rounded-none border border-[#D6D5D0] overflow-hidden relative shrink-0">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={v.product.image}
                            alt={v.product.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-inter text-xs font-semibold text-[#111111] truncate">
                            {v.product.title}
                          </h4>
                          <div className="text-[11px] font-inter font-semibold text-[#555555]">
                            {formatInr(v.product.price)}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Recent Searches */}
              <div className="bg-white p-6 sm:p-8 border border-[#D6D5D0] rounded-none">
                <div className="flex items-center justify-between mb-4 border-b border-[#D6D5D0] pb-3">
                  <div className="flex items-center gap-2">
                    <Search className="w-4 h-4 text-[#051A6E]" />
                    <h3 className="font-geometric text-sm uppercase tracking-[0.12em] text-[#111111] font-bold">
                      Recent Inquiries ({searches.length})
                    </h3>
                  </div>
                  {searches.length > 0 && (
                    <button
                      type="button"
                      onClick={handleClearSearches}
                      className="font-inter text-[10px] text-[#D92D20] hover:underline uppercase font-semibold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Clear Searches</span>
                    </button>
                  )}
                </div>

                {searches.length === 0 ? (
                  <p className="font-inter text-[#555555] py-4 text-center text-xs">
                    No previous searches saved. Inquiries through the search bar or AI assistant will be saved here.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {searches.map((s) => (
                      <span
                        key={s.id}
                        className="text-xs px-3 py-1.5 rounded-none bg-[#F4F3EF] border border-[#D6D5D0] text-[#111111] font-inter font-medium flex items-center gap-1.5"
                      >
                        <span>&ldquo;{s.searchQuery}&rdquo;</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Restock Notification Subscriptions */}
              <div className="bg-white p-6 sm:p-8 border border-[#D6D5D0] rounded-none">
                <div className="flex items-center justify-between mb-4 border-b border-[#D6D5D0] pb-3">
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4 text-[#051A6E]" />
                    <h3 className="font-geometric text-sm uppercase tracking-[0.12em] text-[#111111] font-bold">
                      Active Restock Subscriptions ({notifications.length})
                    </h3>
                  </div>
                  <span className="font-inter text-[10px] text-[#051A6E] uppercase tracking-[0.16em] font-semibold">
                    Atelier Logistics
                  </span>
                </div>

                {notifications.length === 0 ? (
                  <p className="font-inter text-[#555555] py-4 text-center text-xs">
                    No active restock alerts. When an out-of-stock piece is requested, alerts will appear here.
                  </p>
                ) : (
                  <div className="flex flex-col gap-2">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        className="flex items-center justify-between p-3 bg-[#F4F3EF] border border-[#D6D5D0] rounded-none"
                      >
                        <div>
                          <div className="font-inter text-xs font-semibold text-[#111111]">
                            {n.productTitle}
                          </div>
                          <div className="text-[11px] font-inter text-[#555555]">
                            Size {n.size} &bull; {n.color}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCancelNotification(n.id)}
                          className="text-[11px] text-[#D92D20] hover:underline font-medium cursor-pointer"
                        >
                          Cancel Alert
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ATELIER PRIVILEGES & LOYALTY */}
        {activeTab === "loyalty" && (
          <div className="space-y-8">
            {/* Top Tier & Points Card */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#0E0E0E] text-white p-6 rounded-none border border-[#2D2D2D] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-inter text-[10px] uppercase tracking-[0.18em] text-[#A3A3A3] font-semibold">
                      Membership Tier
                    </span>
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-geometric text-2xl font-bold uppercase tracking-tight">
                    {loyaltyAccount ? loyaltyAccount.tier.replace(/_/g, " ") : "SILVER PATRON"}
                  </h3>
                  <p className="text-xs text-[#A3A3A3] mt-1 font-inter">
                    Earn 1 reward point per ₹10 spent on tailored garments.
                  </p>
                </div>
                <div className="pt-6 border-t border-white/15 mt-6">
                  <span className="text-[10px] text-[#A3A3A3] uppercase tracking-wider">Tier Privilege Level</span>
                  <p className="text-sm font-semibold text-white mt-0.5">Complimentary Alteration Coverage</p>
                </div>
              </div>

              <div className="bg-white border border-[#D6D5D0] p-6 rounded-none flex flex-col justify-between">
                <div>
                  <span className="font-inter text-[10px] uppercase tracking-[0.18em] text-[#051A6E] font-semibold">
                    Available Balance
                  </span>
                  <div className="font-geometric text-3xl font-bold text-[#111111] mt-2">
                    {loyaltyAccount?.pointsBalance || 0}{" "}
                    <span className="text-sm font-inter font-normal text-[#555555]">PTS</span>
                  </div>
                  <p className="text-xs text-[#555555] mt-1 font-inter">
                    Redeemable during checkout for instant voucher credits.
                  </p>
                </div>
                <div className="pt-4 border-t border-[#D6D5D0] mt-4 text-xs text-[#555555]">
                  Lifetime Earned:{" "}
                  <strong className="text-[#111111]">{loyaltyAccount?.lifetimePoints || 0} pts</strong>
                </div>
              </div>

              {/* Referral Bonus Card */}
              <div className="bg-white border border-[#D6D5D0] p-6 rounded-none flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-[#051A6E] mb-2 font-semibold text-xs uppercase tracking-wider">
                    <Gift className="w-4 h-4" />
                    <span>Invite a Gentleman</span>
                  </div>
                  <h4 className="font-geometric text-sm font-bold uppercase tracking-wider text-[#111111]">
                    Earn 250 Privilege Points
                  </h4>
                  <p className="text-xs text-[#555555] mt-1 font-inter leading-relaxed">
                    Share your personal referral code. When a friend places their first commission, both receive
                    250 bonus points.
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-[#D6D5D0]">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-[#F4F3EF] border border-[#D6D5D0] px-3 py-2 rounded-none text-xs font-mono font-bold text-[#111111] tracking-widest text-center">
                      {loyaltyAccount?.referralCode || "LOOMERA-MEMBER"}
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyReferral}
                      className="px-3 py-2 bg-[#0E0E0E] hover:bg-[#262626] text-white rounded-none text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      {copiedReferral ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedReferral ? "Copied" : "Copy"}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Loyalty Transactions Ledger */}
            <div className="bg-white border border-[#D6D5D0] rounded-none p-6">
              <h3 className="font-geometric text-sm font-bold uppercase tracking-wider text-[#111111] border-b border-[#D6D5D0] pb-3 mb-4">
                Privilege Points Ledger
              </h3>

              {loyaltyTxns.length === 0 ? (
                <div className="text-center py-8 text-xs text-[#555555]">
                  No points activity recorded yet. Orders placed will automatically accrue points.
                </div>
              ) : (
                <div className="divide-y divide-[#D6D5D0] text-xs">
                  {loyaltyTxns.map((tx) => (
                    <div key={tx.id} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between">
                      <div>
                        <span className="font-semibold text-[#111111] uppercase">{tx.reason}</span>
                        <p className="text-[11px] text-[#555555]">
                          {new Date(tx.createdAt).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </p>
                      </div>
                      <span
                        className={`font-bold font-mono text-sm ${
                          tx.points >= 0 ? "text-[#1E6B45]" : "text-[#D92D20]"
                        }`}
                      >
                        {tx.points >= 0 ? `+${tx.points}` : tx.points} PTS
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: RETURNS & EXCHANGES */}
        {activeTab === "returns" && (
          <div className="space-y-6">
            <div className="bg-white border border-[#D6D5D0] rounded-none p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D6D5D0] pb-4 mb-4">
                <div>
                  <h3 className="font-geometric text-base font-bold uppercase tracking-tight text-[#111111]">
                    15-Day Bespoke Guarantee Manifests
                  </h3>
                  <p className="text-xs text-[#555555] mt-0.5 font-inter">
                    View active return and exchange requests. Pickups are scheduled directly to your door.
                  </p>
                </div>
                <Link
                  href="/orders"
                  className="btn-primary self-start"
                >
                  Initiate Return From Order &rarr;
                </Link>
              </div>

              {returnsList.length === 0 ? (
                <div className="text-center py-12 text-xs text-[#555555]">
                  <RotateCcw className="w-8 h-8 mx-auto mb-2 text-[#051A6E]/50" />
                  <p className="font-semibold text-[#111111]">No Return or Exchange Requests Lodged</p>
                  <p className="mt-1">
                    Delivered orders within 15 days of dispatch are eligible for complimentary size exchanges or full
                    refunds.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {returnsList.map((ret) => (
                    <div
                      key={ret.id}
                      className="p-4 bg-[#F4F3EF] border border-[#D6D5D0] rounded-none flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-xs uppercase text-[#111111]">{ret.type}</span>
                          <span className="text-xs text-[#555555]">&bull; {ret.reason}</span>
                        </div>
                        <p className="text-[11px] text-[#555555] mt-1">
                          Lodged on{" "}
                          {new Date(ret.createdAt).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </p>
                      </div>

                      <div className="flex items-center gap-4">
                        {ret.refundAmountInr > 0 && (
                          <div className="text-right">
                            <span className="text-[10px] text-[#555555] block uppercase">Refund Value</span>
                            <span className="text-xs font-bold text-[#111111]">
                              {formatInr(ret.refundAmountInr)}
                            </span>
                          </div>
                        )}
                        <span
                          className={`px-3 py-1 rounded-none text-[11px] font-bold uppercase tracking-wider ${
                            ret.status === "APPROVED" || ret.status === "REFUNDED"
                              ? "bg-[#1E6B45]/10 text-[#1E6B45]"
                              : ret.status === "REJECTED"
                              ? "bg-red-100 text-[#D92D20]"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {ret.status.replace(/_/g, " ")}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: CONCIERGE SUPPORT */}
        {activeTab === "support" && (
          <div className="space-y-6">
            <div className="bg-white border border-[#D6D5D0] rounded-none p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D6D5D0] pb-4 mb-4">
                <div>
                  <h3 className="font-geometric text-base font-bold uppercase tracking-tight text-[#111111]">
                    Concierge Support Inquiries
                  </h3>
                  <p className="text-xs text-[#555555] mt-0.5 font-inter">
                    Direct communication with the Loomera atelier team for sizing, shipping, and order assistance.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowNewTicketForm(!showNewTicketForm)}
                  className="btn-navy self-start"
                >
                  {showNewTicketForm ? "Cancel Inquiry" : "+ Lodge New Inquiry"}
                </button>
              </div>

              {/* New Ticket Form */}
              {showNewTicketForm && (
                <form
                  onSubmit={handleCreateTicket}
                  className="mb-6 p-4 bg-[#F4F3EF] border border-[#D6D5D0] rounded-none space-y-3"
                >
                  <h4 className="font-inter text-xs uppercase tracking-wider font-semibold text-[#111111]">
                    Lodge Atelier Inquiry
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] uppercase font-semibold text-[#555555] mb-1">
                        Category
                      </label>
                      <select
                        value={newTicketCategory}
                        onChange={(e) => setNewTicketCategory(e.target.value)}
                        className="w-full px-3 py-2 bg-white border border-[#D6D5D0] rounded-none text-xs text-[#111111] focus-luxury"
                      >
                        <option value="GENERAL">General Concierge</option>
                        <option value="ORDER_STATUS">Order Status &amp; Tracking</option>
                        <option value="DELIVERY_ISSUE">Courier &amp; Transit</option>
                        <option value="RETURN_REQUEST">Return / Exchange Assistance</option>
                        <option value="PRODUCT_QUESTION">Product Care &amp; Alteration</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-semibold text-[#555555] mb-1">
                        Subject
                      </label>
                      <input
                        type="text"
                        required
                        value={newTicketSubject}
                        onChange={(e) => setNewTicketSubject(e.target.value)}
                        placeholder="e.g. Sizing inquiry for Nehru Jacket"
                        className="w-full px-3 py-2 bg-white border border-[#D6D5D0] rounded-none text-xs text-[#111111] focus-luxury"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-semibold text-[#555555] mb-1">
                      Message
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={newTicketMessage}
                      onChange={(e) => setNewTicketMessage(e.target.value)}
                      placeholder="Describe your inquiry..."
                      className="w-full px-3 py-2 bg-white border border-[#D6D5D0] rounded-none text-xs text-[#111111] resize-none focus-luxury"
                    />
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={isSubmittingTicket}
                      className="btn-primary disabled:opacity-50"
                    >
                      {isSubmittingTicket ? "Submitting..." : "Dispatch Inquiry"}
                    </button>
                  </div>
                </form>
              )}

              {ticketsList.length === 0 ? (
                <div className="text-center py-12 text-xs text-[#555555]">
                  <HelpCircle className="w-8 h-8 mx-auto mb-2 text-[#051A6E]/50" />
                  <p className="font-semibold text-[#111111]">No Active Support Tickets</p>
                  <p className="mt-1">Need assistance? Lodge an inquiry above or chat with our AI Stylist.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {ticketsList.map((ticket) => (
                    <div key={ticket.id} className="p-4 bg-[#F4F3EF] border border-[#D6D5D0] rounded-none">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#D6D5D0] pb-2 mb-2">
                        <div>
                          <span className="font-inter text-[10px] uppercase tracking-wider text-[#051A6E] font-semibold">
                            {ticket.category.replace(/_/g, " ")}
                          </span>
                          <h4 className="font-geometric text-sm font-bold text-[#111111]">
                            {ticket.subject}
                          </h4>
                        </div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-2.5 py-0.5 rounded-none text-[10px] font-bold uppercase ${
                              ticket.status === "RESOLVED" || ticket.status === "CLOSED"
                                ? "bg-[#1E6B45]/10 text-[#1E6B45]"
                                : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {ticket.status.replace(/_/g, " ")}
                          </span>
                        </div>
                      </div>

                      {ticket.messages && ticket.messages.length > 0 && (
                        <div className="space-y-2 mt-2 pt-1">
                          {ticket.messages.slice(-2).map((m) => (
                            <div
                              key={m.id}
                              className={`p-2.5 rounded-none text-xs ${
                                m.senderRole === "ADMIN" || m.senderRole === "SUPPORT"
                                  ? "bg-[#051A6E]/5 border border-[#051A6E]/20 text-[#111111]"
                                  : "bg-white border border-[#D6D5D0] text-[#555555]"
                              }`}
                            >
                              <div className="flex items-center justify-between text-[10px] text-[#555555] mb-1">
                                <span className="font-bold uppercase">
                                  {m.senderRole === "CUSTOMER" ? "You" : "Atelier Concierge"}
                                </span>
                                <span>
                                  {new Date(m.createdAt).toLocaleDateString("en-IN", {
                                    day: "numeric",
                                    month: "short",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  })}
                                </span>
                              </div>
                              <p className="leading-relaxed">{m.message}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 5: ALERT PREFERENCES */}
        {activeTab === "preferences" && (
          <div className="max-w-2xl">
            <div className="bg-white border border-[#D6D5D0] rounded-none p-6">
              <h3 className="font-geometric text-base font-bold uppercase tracking-tight text-[#111111] border-b border-[#D6D5D0] pb-3 mb-4">
                Communication &amp; Notification Controls
              </h3>
              <p className="text-xs text-[#555555] mb-6 leading-relaxed font-inter">
                Configure your transmission preferences for order manifests, tracking updates, and seasonal
                curations. You retain complete sovereignty over your contact channels.
              </p>

              <form onSubmit={handleSavePreferences} className="space-y-5">
                <div className="space-y-4">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={prefs.emailOrderUpdates}
                      onChange={(e) => setPrefs({ ...prefs, emailOrderUpdates: e.target.checked })}
                      className="mt-0.5 accent-[#051A6E] rounded-none"
                    />
                    <div>
                      <span className="font-semibold text-xs text-[#111111] block">
                        Email Order Manifests &amp; Dispatch Updates
                      </span>
                      <span className="text-[11px] text-[#555555]">
                        Receive digital receipts, tracking links, and delivery confirmations (Recommended).
                      </span>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={prefs.smsOrderUpdates}
                      onChange={(e) => setPrefs({ ...prefs, smsOrderUpdates: e.target.checked })}
                      className="mt-0.5 accent-[#051A6E] rounded-none"
                    />
                    <div>
                      <span className="font-semibold text-xs text-[#111111] block">
                        SMS Express Delivery Checkpoints
                      </span>
                      <span className="text-[11px] text-[#555555]">
                        Receive instant SMS alerts when your bespoke parcel is out for doorstep delivery.
                      </span>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={prefs.whatsappUpdates}
                      onChange={(e) => setPrefs({ ...prefs, whatsappUpdates: e.target.checked })}
                      className="mt-0.5 accent-[#051A6E] rounded-none"
                    />
                    <div>
                      <span className="font-semibold text-xs text-[#111111] block">
                        WhatsApp Concierge Messaging
                      </span>
                      <span className="text-[11px] text-[#555555]">
                        Real-time courier tracking and interactive alterations assistance via WhatsApp.
                      </span>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={prefs.emailPromotions}
                      onChange={(e) => setPrefs({ ...prefs, emailPromotions: e.target.checked })}
                      className="mt-0.5 accent-[#051A6E] rounded-none"
                    />
                    <div>
                      <span className="font-semibold text-xs text-[#111111] block">
                        Seasonal Lookbooks &amp; Atelier Privilege Drops
                      </span>
                      <span className="text-[11px] text-[#555555]">
                        Curated editorial invitations and exclusive early access to handloom collections.
                      </span>
                    </div>
                  </label>
                </div>

                <div className="pt-4 border-t border-[#D6D5D0] flex items-center justify-end">
                  <button
                    type="submit"
                    disabled={isSavingPrefs}
                    className="btn-primary disabled:opacity-50"
                  >
                    {isSavingPrefs ? "Saving..." : "Save Preferences"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default function AccountClient({ user }: { user: AccountUser }) {
  return (
    <div className="flex flex-col min-h-screen bg-[#ECEBE6]">
      <Header />
      <AccountContent user={user} />
      <Footer />
      <CartDrawer />
      <SearchModal />
      <SizeGuideModal />
      <ToastNotification />
      <AiAssistantWidget />
    </div>
  );
}
