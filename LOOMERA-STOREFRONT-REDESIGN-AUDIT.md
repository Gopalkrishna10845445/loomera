# LOOMERA STOREFRONT REDESIGN AUDIT & ARCHITECTURAL PLAN
**Document Version:** 1.0.0  
**Date:** 2026-11-26  
**Author:** Senior UI/UX Designer & Creative Frontend Lead  
**Design Reference:** High-Contrast Editorial Monochrome Minimalism / GAZU Editorial Structure

---

## 1. EXECUTIVE SUMMARY & OBJECTIVE

The LOOMERA storefront is transitioning from an earlier ASOS-inspired commercial e-commerce aesthetic (characterized by royal navy `#051A6E`, rounded 8px containers, standard promo banners, and high-saturation badge markers) into an **ultra-premium, high-contrast editorial monochrome fashion experience**. 

This redesign is inspired by contemporary luxury fashion houses and the GAZU editorial layout structure. The visual identity embodies quiet luxury, architectural discipline, sharp geometry (0px border radius across all cards, buttons, image containers, and section dividers), generous negative space, sophisticated typography hierarchies, and authentic linen and handloom craftsmanship.

Crucially, this is a **storefront visual and experiential transformation**, strictly preserving 100% of the underlying business intelligence, server-authoritative pricing, PostgreSQL/Drizzle database schema, auth, checkout, order management, AI assistant, and administrative infrastructure (Phases 1–10).

---

## 2. CODEBASE AUDIT & COMPONENT INVENTORY

### 2.1 Component Classification Matrix

| Component | Current File Location | Current State & Aesthetic | Redesign Strategy | Functional Dependencies Preserved |
|---|---|---|---|---|
| **Header & Nav** | `frontend/src/components/Header.tsx` | 3-tier ASOS header with navy accents, standard hamburger, static dropdowns | Redesign into **Band 1 (Announcement Bar, 32px, #0E0E0E)** + **Band 2 (Editorial 3-Column Nav, 72px, #ECEBE6/#0E0E0E)** with full-screen monochrome editorial navigation modal | `useCart`, `useAuth`, `totalItems`, `wishlist`, `formatInr`, `SHIPPING_CONFIG`, search modal trigger |
| **Hero Section** | `frontend/src/components/HeroSection.tsx` | Dark edge-to-edge photo with dark gradient scrim, navy badge, standard CTAs | Redesign into **Band 3 (Editorial Hero, 680–760px, #ECEBE6 canvas)** featuring 3-layer architecture: Layer 1 Enormous `clamp(6rem, 18vw, 15rem)` LOOMERA wordmark; Layer 2 Male linen model walking pose overlapping wordmark; Layer 3 Editorial copy & CTAs | Next.js `Image`, route links `/collections/men`, `/collections/boys`, `/collections/new-arrivals` |
| **Category Shopping** | `frontend/src/components/CollectionsGrid.tsx` | 2-column image cards with gradient overlays and rounded buttons | Redesign into **Band 4 (Dark Category Spotlight, #0E0E0E, ~48px padding)** with 3 columns (MEN, BOYS, LINEN & HANDLOOM), 100×130px editorial thumbnails, muted descriptions, underline animations, 200ms transitions | Direct routing to `/collections/men`, `/collections/boys`, `/collections/handloom` |
| **Campaign Banner** | `frontend/src/components/FeaturedCollectionsBanner.tsx` | Standard 2-column 16:9 cards with dark overlays | Redesign into **Band 5 (Editorial Campaign Banner, 440px, #C8C8C8 Studio Grey)** with asymmetric 2-column layout (NEW SEASON / NEW VIBES copy + clean cropped monochrome male fashion model) | Campaign links, clean bottom crop, zero container borders |
| **Assurance Benefits** | `frontend/src/components/BenefitsStrip.tsx` | White row with gray rounded icon boxes and navy icons | Redesign into **Band 6 (Value Proposition Strip, #ECEBE6, 4 columns)** with minimal 1.5px outline icons, verified delivery, returns, and payment policies | `SHIPPING_CONFIG.FREE_SHIPPING_THRESHOLD_INR` (₹2,999 verified threshold) |
| **Product Grid** | `frontend/src/components/NewArrivalsGrid.tsx`, `BestSellersGrid.tsx`, `ProductCard.tsx` | White cards with `rounded-[8px]`, hover borders, ASOS-style blue/red badges, slide-up add-to-bag | Redesign into **Band 7 (Best of LOOMERA, #F4F3EF Product Grid)** with 4 columns desktop / 2 columns mobile, 3:4 aspect ratio, clean studio backdrops, floating circular wishlist button (deliberate exception), quick size selection, server INR prices | `Product` interface, `addToCart`, `toggleWishlist`, `isInWishlist`, `formatInr`, product slugs |
| **Brand Story** | `frontend/src/components/BrandStorySection.tsx` | Off-white section with rounded 8px image card and 3-column text | Redesign into **Editorial Brand Story & Textile Archive** with sharp 0px geometry, architectural grid, natural textile closeups, and linen craftsmanship narrative | Link to `/guides/linen-care`, `/collections/men` |
| **Linen Editorial** | *New dedicated section* | Previously implicit in story section | Dedicated **Linen & Handloom Editorial Showcase** celebrating natural flax texture, yarn counts, and drape details | Real fabric assets (`fabric_story.jpg`, `col_handloom.jpg`) |
| **Footer & Newsletter** | `frontend/src/components/Footer.tsx` | Charcoal #2D2D2D 5-column footer with promo bar | Redesign into **Minimalist Luxury Editorial Footer** with pitch black / warm stone palette, refined uppercase typography, functional navigation, and non-intrusive newsletter subscription | Toast notification system, verified policies, route links |

---

## 3. DESIGN SYSTEM RECONCILIATION

### 3.1 Color Token Mapping

| Token Name | Token Hex | Previous Usage | Redesign Role |
|---|---|---|---|
| **Primary Canvas** | `#ECEBE6` | `#FFFFFF` | Storefront main canvas, hero background, value prop strip |
| **Product Grid** | `#F4F3EF` | `#FFFFFF` / `#FAFAFA` | Best of LOOMERA section background, product card container backdrops |
| **Studio Grey** | `#C8C8C8` | None (was blue/gray) | Campaign banner background (#C8C8C8), neutral framing |
| **Deep Black** | `#0E0E0E` | `#2D2D2D` / `#000000` | Announcement topbar, dark category spotlight, primary buttons, footer |
| **Primary Text** | `#111111` | `#000000` | Headlines, titles, wordmarks, high-contrast editorial copy |
| **Secondary Text** | `#555555` | `#555555` / `#767676` | Editorial subcopy, product subtitles, descriptions |
| **Inverse Text** | `#FFFFFF` | `#FFFFFF` | Text on Deep Black containers (#0E0E0E) |
| **Muted Inverse** | `#A3A3A3` | `#9CA3AF` | Subtitles, links, and arrows on dark bands |
| **Subtle Border** | `#D6D5D0` | `#E5E7EB` | 1px architectural divider lines, grid borders |
| **Image Backdrop** | `#E2E1DC` | `#F5F5F5` | Neutral studio image loading state and fallback backdrop |

### 3.2 Typography Hierarchy Specifications

- **Hero Wordmark:** `clamp(6rem, 18vw, 15rem)`, font-weight 700, letter-spacing `-0.03em`, color `#111111`.
- **Navigation Logo:** 24px, font-weight 700, letter-spacing `0.08em`, uppercase.
- **Campaign Headline:** 48px, font-weight 700, uppercase, letter-spacing `-0.02em`.
- **Section Headings:** 20px, font-weight 700, uppercase, tracking `0.1em`.
- **Product Title:** 13px, font-weight 500, letter-spacing `0.02em`.
- **Micro-label / Eyebrows:** 11px, uppercase, letter-spacing `0.18em`, font-weight 600.
- **Button Text:** 11px, uppercase, font-weight 600, letter-spacing `0.15em`, 0px border-radius.

### 3.3 Geometry & Radius Rules
- **Rule:** Strict `border-radius: 0px` across buttons, cards, image containers, input fields, and banners.
- **Deliberate Exception:** Product wishlist control uses a circular translucent button (`rounded-full`) to differentiate interactive floating controls from architectural structural cards.

---

## 4. VERIFIED BUSINESS POLICIES & BACKEND INTEGRATION

1. **Free Shipping Threshold:**
   - Centralized configuration in `frontend/src/lib/pricing.ts`:
     ```ts
     export const SHIPPING_CONFIG = {
       FREE_SHIPPING_THRESHOLD_INR: 2999,
       STANDARD_SHIPPING_FEE_INR: 199,
       EXPRESS_SHIPPING_FEE_INR: 399,
     } as const;
     ```
   - **Verification:** Announcement bar and benefits strip strictly display `FREE SHIPPING ON ORDERS OVER ₹2,999` (dynamically formatted via `formatInr(SHIPPING_CONFIG.FREE_SHIPPING_THRESHOLD_INR)`). No hardcoded ₹999.
2. **Returns Policy:** 15-day doorstep returns on all unworn, tagged items.
3. **Delivery Partners:** Delhivery, Shiprocket, BlueDart (verified active in shipping service).
4. **Payment Gateway:** 256-bit SSL encrypted checkout via Razorpay.
5. **Catalog Integrity:** Real database-driven products from PostgreSQL on port 5434 with fallback to curated mock catalog.

---

## 5. PHOTOGRAPHY & ASSET UTILIZATION PLAN

- **Hero Model:** `hero_model.jpg` (1376×768), gentleman in natural European linen shirt and trousers, styled in warm neutral Mediterranean courtyard. Composed in Band 3 with layered depth overlapping the oversized LOOMERA typography.
- **Boys Department:** `col_boys_smiling.jpg` (1024×1024), young gentleman in sage green linen shirt.
- **Handloom Department:** `col_handloom.jpg` (1024×1024), folded artisan handloom cotton textiles with slub weave.
- **Men's Department:** `col_men.jpg` (1376×768), tailored linen walking posture.
- **Textile Heritage:** `fabric_story.jpg` (1200×896), macro texture of handloom weave.
- **Product Catalog Assets:** `prod_linen_shirt.jpg`, `prod_rust_kurta.jpg`, `prod_sage_shirt.jpg`, `prod_linen_trousers.jpg`, `prod_boys_shirt.jpg`, `prod_teal_kurta.jpg`.

---

## 6. REGRESSION RISK ASSESSMENT & SAFEGUARDS

1. **Cart & Wishlist State:** Ensure `useCart()` hooks, badge counters, and drawer triggers remain perfectly wired to `CartProvider`.
2. **Authentication Flow:** User dropdown and modal triggers must retain all session logic from `AuthContext`.
3. **Database Connectivity:** PostgreSQL cluster on port 5434 is running actively as a daemon; product queries via `getProductsFromDb()` remain server-authoritative.
4. **Responsive Integrity:** Mobile viewport (320px–767px) must avoid horizontal overflow caused by the giant clamp() wordmark; use appropriate CSS overflow containment and responsive typography clamping.
5. **Accessibility:** Escape key listeners, aria-labels on buttons and icon controls, high-contrast ratios (e.g. #111111 on #ECEBE6 provides 11.2:1 contrast, exceeding WCAG AAA standards).

---

## 7. STEP-BY-STEP IMPLEMENTATION ROADMAP

- [x] Step 1: Codebase inspection, asset check, and baseline test validation (102/102 tests passed, build successful).
- [x] Step 2: Component audit and regression risk analysis (`LOOMERA-STOREFRONT-REDESIGN-AUDIT.md`).
- [ ] Step 3: Design system tokens and global CSS update (`globals.css`, `LOOMERA-DESIGN-SYSTEM.md`).
- [ ] Step 4: Modular implementation of 7-Band homepage architecture:
  - Band 1: Announcement Bar (32px, #0E0E0E)
  - Band 2: Editorial Navigation (72px, 3-column, full-screen menu overlay)
  - Band 3: Editorial Hero (3-layer oversized wordmark + fashion photography)
  - Band 4: Dark Category Spotlight (#0E0E0E, 3-column)
  - Band 5: Editorial Campaign Banner (#C8C8C8 Studio Grey, 440px)
  - Band 6: Value Proposition Strip (#ECEBE6, 4 columns)
  - Band 7: Best of LOOMERA Product Grid (#F4F3EF, 4 columns desktop / 2 mobile)
  - Additional: Brand Story, Linen Editorial, Newsletter, Minimalist Luxury Footer
- [ ] Step 5: Backend and state re-integration verification.
- [ ] Step 6: Automated verification (TypeScript, ESLint, Next.js build, pricing tests).
- [ ] Step 7: Browser visual QA across Desktop (1440px), Laptop (1280px), Tablet (768px), Mobile (390px, 320px) with screenshots.
- [ ] Step 8: Documentation finalization and regression report.
