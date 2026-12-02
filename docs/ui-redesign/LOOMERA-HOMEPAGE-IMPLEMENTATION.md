# LOOMERA HOMEPAGE REDESIGN IMPLEMENTATION
**Document Version:** 1.0.0  
**Date:** 2026-11-26  
**Aesthetic:** High-Contrast Editorial Monochrome Minimalism / GAZU Architecture  
**Brand Positioning:** Luxury Men's & Boys' European Flax Linen & Indian Handloom E-Commerce

---

## 1. HOMEPAGE ARCHITECTURAL STRUCTURE

The redesigned LOOMERA homepage is engineered as an intentional editorial fashion publication with high visual discipline, sharp 0px geometry, and authentic textile storytelling. It executes the authoritative seven-band structure followed by complementary craftsmanship sections:

```mermaid
graph TD
  A["BAND 1: Announcement Bar (32px, #0E0E0E)"] --> B["BAND 2: Main Navigation (72px, 3-Col Grid)"]
  B --> C["BAND 3: Editorial Hero (680–760px, #ECEBE6 Canvas, 3 Layers)"]
  C --> D["BAND 4: Dark Category Spotlight (#0E0E0E, 3 Columns)"]
  D --> E["BAND 5: Editorial Campaign Banner (440px, #C8C8C8 Studio Grey)"]
  E --> F["BAND 6: Value Proposition Strip (#ECEBE6, 4 Columns)"]
  F --> G["BAND 7: Best of LOOMERA (#F4F3EF Product Grid)"]
  G --> H["Curated Editions (Featured Collections)"]
  H --> I["Linen & Handloom Material Focus"]
  I --> J["Textile Archive & Brand Story"]
  J --> K["Minimalist Luxury Footer with Newsletter (#0E0E0E)"]
```

---

## 2. SECTION-BY-SECTION DETAILED SPECIFICATIONS

### BAND 1 — ANNOUNCEMENT BAR
- **File:** `frontend/src/components/AnnouncementBar.tsx`
- **Height:** 32px (strict `h-8`).
- **Background:** `#0E0E0E` (Deep Pitch Black).
- **Text:** `#FFFFFF` with muted `#A3A3A3` utility links.
- **Left Content:** Verified complimentary shipping message sourced directly from backend configuration:
  `COMPLIMENTARY SHIPPING OVER ₹2,999` (using `formatInr(SHIPPING_CONFIG.FREE_SHIPPING_THRESHOLD_INR)`). No hardcoded ₹999.
- **Right Content:** Functional utility links (`Track Order` -> `/orders`, `Help & Linen Care` -> `/guides/linen-care`).

### BAND 2 — MAIN NAVIGATION & EDITORIAL MENU
- **File:** `frontend/src/components/Header.tsx`
- **Height:** 72px (`h-[72px]`).
- **Layout:** Strict 3-column CSS grid (`grid-cols-3`):
  - **Left Column:** Desktop quick links (`MEN`, `BOYS`, `LINEN`, `HANDLOOM`) with 11px uppercase semibold typography, letter-spacing 0.15em, and animated underline hover effect + mobile menu button.
  - **Center Column:** LOOMERA wordmark (24px, bold, letter-spacing 0.08em).
  - **Right Column:** Minimalist 1.5px outline utility controls (Search, Account with authenticated dropdown, Wishlist counter, Shopping Bag counter).
- **Full-Screen Editorial Navigation Experience:**
  - Full-screen monochrome overlay (`#0E0E0E` background, white text).
  - Displays large category links (MEN, BOYS, LINEN COLLECTION, HANDLOOM COLLECTION, NEW ARRIVALS, ABOUT LOOMERA).
  - Numbered editorial items (01, 02, 03...) with category descriptions.
  - Visible close button (`[ESC]`), background scroll locking (`document.body.style.overflow = "hidden"`), keyboard trap & focus restoration.

### BAND 3 — EDITORIAL HERO
- **File:** `frontend/src/components/HeroEditorial.tsx`
- **Height:** Desktop clamp(680px, 85vh, 760px).
- **Background:** `#ECEBE6` (Primary Canvas / Warm Alabaster).
- **3-Layer Architectural Composition:**
  - **Layer 1 (Background Typography):** Enormous LOOMERA wordmark rendered with `font-size: clamp(6rem, 18.5vw, 15rem)`, weight 700, letter-spacing `-0.03em`, color `#111111`, dominating ~92% of the viewport width.
  - **Layer 2 (Fashion Photography):** Real full-body male model wearing European flax linen shirt and trousers (`/assets/reference/hero_model.jpg`), positioned naturally in the center, overlapping the giant wordmark letters with soft floor contact shadow and subtle mask gradient.
  - **Layer 3 (Editorial Copy & Direct CTAs):**
    - Top-left: Architectural rule line + "FASHION THAT MOVES WITH YOU" in 36px bold uppercase.
    - Bottom-left: High-contrast functional action buttons ("SHOP NOW" -> `/collections/men`, "EXPLORE NEW IN" -> `/collections/new-arrivals`).
    - Bottom-right: "NEW COLLECTION 2026" with "SPRING / SUMMER EDIT" micro-label.

### BAND 4 — DARK CATEGORY SPOTLIGHT
- **File:** `frontend/src/components/DarkCategorySpotlight.tsx`
- **Background:** `#0E0E0E` (Deep Pitch Black).
- **Padding:** 48px–64px (`py-12 sm:py-16 px-6 sm:px-10 lg:px-16`).
- **Layout:** 3-column grid for `MEN`, `BOYS`, `LINEN & HANDLOOM`.
- **Card Design:**
  - 100px × 130px editorial image thumbnail (`col_men.jpg`, `col_boys_smiling.jpg`, `col_handloom.jpg`).
  - White uppercase title (20px bold).
  - Muted description (`#A3A3A3`, 12px).
  - "EXPLORE" text with animated underline on hover.
  - Entire card is an accessible clickable `Link`.

### BAND 5 — EDITORIAL CAMPAIGN BANNER
- **File:** `frontend/src/components/CampaignBanner.tsx`
- **Height:** 440px minimum height.
- **Background:** `#C8C8C8` (Studio Grey).
- **Layout:** Asymmetric 2-column grid:
  - Left (5 cols): Eyebrow "NEW SEASON", Headline "NEW VIBES" (56px bold), subcopy "Discover everything new and now", CTA "EXPLORE COLLECTION".
  - Right (7 cols): Monochrome male fashion photography cropped cleanly at the bottom without harsh container borders.

### BAND 6 — VALUE PROPOSITION STRIP
- **File:** `frontend/src/components/ValuePropositionStrip.tsx`
- **Background:** `#ECEBE6` (Warm Alabaster).
- **Layout:** 4-column responsive grid (1 col mobile, 2 cols tablet, 4 cols desktop).
- **Verified Policies:**
  1. FAST DELIVERY — Complimentary express on orders over ₹2,999.
  2. EASY RETURNS — Within 15 days. Hassle-free doorstep pickup.
  3. QUALITY ASSURED — Pure European flax linen & heritage handloom cottons.
  4. SECURE PAYMENT — 256-bit encrypted checkout powered by Razorpay.

### BAND 7 — BEST OF LOOMERA
- **File:** `frontend/src/components/BestOfLoomera.tsx` & `frontend/src/components/ProductCard.tsx`
- **Background:** `#F4F3EF` (Product Grid Neutral).
- **Padding:** 56px 48px (`py-14 sm:py-18 px-6 sm:px-10 lg:px-12`).
- **Header:** "BEST OF LOOMERA" left, "VIEW ALL" right with animated arrow.
- **Grid:** 4 columns on desktop (1440px+), 3 on tablet/laptop, 2 on mobile (320px–767px).
- **Card Specifications:**
  - 3:4 aspect ratio image container on `#E2E1DC` backdrop.
  - Strict 0px border-radius (`rounded-none`).
  - Floating circular wishlist button (`w-8 h-8 rounded-full bg-white/90`) as a deliberate exception.
  - Micro-label category (11px uppercase tracking 0.18em).
  - Product title (13px medium, tracking 0.02em).
  - Quick size selector pills (38, 40, 42, S, M, L).
  - 44px quick add-to-bag bar with hover reveal and instant feedback.
  - Authoritative INR formatted price (`formatInr(product.price)`).

### ADDITIONAL SECTIONS
- **Featured Collections (`FeaturedCollectionsBanner.tsx`):** Curated editions with sharp 0px geometry and 21:9 landscape cards.
- **Linen & Handloom Material Focus (`LinenEditorialSection.tsx`):** 100% European flax, micro-porous breathability, and shuttle-loom textures with macro photography.
- **Brand Story & Heritage (`BrandStorySection.tsx`):** Identity narrative, 3 pillars (Pure Flax, Heritage Handloom, Timeless Tailoring), and linen care guide link.
- **Minimalist Luxury Footer (`Footer.tsx`):** Deep black `#0E0E0E` 5-column directory, newsletter subscription with toast feedback, and verified policies.
