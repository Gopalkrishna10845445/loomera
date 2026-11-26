# LOOMERA DESIGN SYSTEM SPECIFICATION
**Version:** 2.0.0 (High-Contrast Editorial Monochrome)  
**Aesthetic:** High-Contrast Editorial Monochrome Minimalism / GAZU Architecture  
**Target:** Luxury Men's & Boys' Linen and Handloom E-Commerce

---

## 1. DESIGN PHILOSOPHY

The LOOMERA visual language is built upon five foundational pillars:
1. **Architectural Purity & Sharp Geometry:** Strict 0px border-radius across all buttons, cards, image containers, input fields, and dividers. The single deliberate exception is floating wishlist buttons, which use a circular translucent disk for immediate interactive affordance.
2. **Editorial Monochromatic Contrast:** High-contrast juxtapositions between Pitch Black (`#0E0E0E`), Warm Alabaster Canvas (`#ECEBE6`), Studio Grey (`#C8C8C8`), and Stone Neutral (`#F4F3EF`).
3. **Typography-First Composition:** Dramatic scale contrast featuring the oversized LOOMERA hero wordmark (`clamp(6rem, 18vw, 15rem)`), uppercase campaign headlines (48px), and disciplined micro-labels (11px, tracking 0.18em).
4. **Natural Textile Focus:** The imagery celebrates pure European flax linen drape, natural rumple, and slub textures from Bengal handloom shuttle-weaves.
5. **Quiet Luxury:** No gratuitous animations, no neon gradients, no rounded-corner cards, and no generic e-commerce clutter.

---

## 2. CENTRALIZED COLOR SYSTEM

### 2.1 Core Palette Tokens

| Token Name | Hex Code | Role in Storefront | Contrast vs #111111 | Contrast vs #FFFFFF |
|---|---|---|---|---|
| **Primary Canvas** | `#ECEBE6` | Main page background, editorial hero, value proposition strip | 11.2:1 (AAA) | 1.15:1 |
| **Product Grid** | `#F4F3EF` | Product grid section background, card backdrop | 12.3:1 (AAA) | 1.09:1 |
| **Studio Grey** | `#C8C8C8` | Editorial campaign banner, architectural neutral framing | 8.2:1 (AAA) | 1.6:1 |
| **Deep Black** | `#0E0E0E` | Announcement bar, dark category spotlight, primary buttons, footer | 1.0:1 | 18.9:1 (AAA) |
| **Primary Text** | `#111111` | Headings, titles, brand wordmark, high-contrast text | — | 18.2:1 (AAA) |
| **Secondary Text** | `#555555` | Body copy, descriptions, secondary metadata | 4.6:1 (AA) | 7.5:1 (AAA) |
| **Inverse Text** | `#FFFFFF` | Text on Deep Black containers (#0E0E0E) | 18.2:1 (AAA) | — |
| **Muted Inverse** | `#A3A3A3` | Subtitles, arrows, and secondary links on dark containers | 6.1:1 (AAA) | 2.5:1 |
| **Subtle Border** | `#D6D5D0` | 1px architectural divider lines, grid borders | 9.5:1 (AAA) | 1.4:1 |
| **Image Backdrop** | `#E2E1DC` | Fallback neutral image background, placeholder | 10.4:1 (AAA) | 1.25:1 |

### 2.2 Semantic State Tokens
- **Error / Alert:** `#D92D20` (Subdued crimson, used sparingly for stock alerts & form errors).
- **Success / Confirmation:** `#1E6B45` (Forest green, used for added-to-bag confirmations).
- **Warning:** `#B54708` (Warm amber, low stock indicators).

---

## 3. TYPOGRAPHY SYSTEM

### 3.1 Font Stacks
- **Editorial Display & Geometry:** `var(--font-geometric-stack)` (Jost / Futura PT, geometric sans-serif with sharp apexes).
- **Editorial Body & Micro-labels:** `var(--font-inter-stack)` (Inter / Helvetica Neue, high legibility geometric sans-serif).

### 3.2 Hierarchy & Scale Specifications

| Element | Size / Clamp | Weight | Letter Spacing | Case | Line Height |
|---|---|---|---|---|---|
| **Hero Wordmark** | `clamp(6rem, 18vw, 15rem)` | 700 (Bold) | `-0.03em` | UPPERCASE | 0.85 |
| **Navigation Wordmark** | `24px` | 700 (Bold) | `0.08em` | UPPERCASE | 1.0 |
| **Campaign Headline** | `clamp(32px, 4vw, 48px)` | 700 (Bold) | `-0.02em` | UPPERCASE | 1.05 |
| **Section Headings** | `20px` | 700 (Bold) | `0.10em` | UPPERCASE | 1.2 |
| **Product Title** | `13px` | 500 (Medium) | `0.02em` | Normal / Title | 1.35 |
| **Micro-labels / Eyebrows** | `11px` | 600 (Semibold) | `0.18em` | UPPERCASE | 1.2 |
| **Button Text** | `11px` | 600 (Semibold) | `0.15em` | UPPERCASE | 1.0 |
| **Body Copy** | `14px / 15px` | 400 (Regular) | `0.01em` | Normal | 1.6 |
| **Price (Authoritative)** | `14px` | 600 (Semibold) | `0.02em` | Normal | 1.2 |

---

## 4. GEOMETRY & ARCHITECTURAL RULES

1. **Border Radius Rule:**
   - Buttons: `0px`
   - Product Cards: `0px`
   - Image Frames: `0px`
   - Banners: `0px`
   - Category Spotlights: `0px`
   - Input Fields: `0px`
   - Dialogs / Modals: `0px`
2. **Wishlist Circular Exception:**
   - Floating wishlist trigger: `rounded-full` (32px × 32px disk, `rgba(255, 255, 255, 0.9)`), providing quick touch targets and tactile distinction from static cards.
3. **Dividers:**
   - Subtle 1px solid `#D6D5D0` lines separating functional zones. No heavy drop-shadows or gradients.

---

## 5. BUTTON & INTERACTIVE CONTROLS

### 5.1 Primary Button (`.btn-primary`)
- Height: 46px
- Background: `#0E0E0E`
- Color: `#FFFFFF`
- Border: 1px solid `#0E0E0E`
- Hover: `#262626`
- Typography: 11px uppercase semibold, tracking 0.15em

### 5.2 Secondary Button (`.btn-secondary`)
- Height: 46px
- Background: Transparent
- Color: `#111111`
- Border: 1px solid `#111111`
- Hover: Background `#0E0E0E`, Color `#FFFFFF`
- Typography: 11px uppercase semibold, tracking 0.15em

### 5.3 White Accent Button (`.btn-white`)
- Height: 46px
- Background: `#FFFFFF`
- Color: `#0E0E0E`
- Border: 1px solid `#FFFFFF`
- Hover: Background `#ECEBE6`
- Typography: 11px uppercase semibold, tracking 0.15em
