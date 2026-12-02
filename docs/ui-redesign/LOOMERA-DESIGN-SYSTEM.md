# LOOMERA DESIGN SYSTEM SPECIFICATION (VERSION 3.0)
**Theme:** ASOS-Inspired Editorial High-Contrast Minimalism  
**Target:** Luxury Men's & Boys' European Linen and Heritage Handloom E-Commerce  
**Governing Skill Frameworks:** `UI/UX Pro Max`, `Impeccable`, `Vercel Agent Skills`, `Next.js Fullstack Skills`  

---

## 1. Design Philosophy & Architectural Tenets

1. **Architectural Purity & Sharp Geometry:**  
   Strict `0px` border-radius across all buttons, product cards, image containers, dialogs, drawers, and form inputs. The single deliberate exception is the floating wishlist trigger disk (`rounded-full`), which provides immediate tactile distinction and high touch-target affordance.
2. **ASOS-Inspired Color Discipline:**  
   Anchored around deep heritage Navy (`#051A6E`), Studio Charcoal (`#2D2D2D`), High-Contrast Pitch Black (`#0E0E0E` / `#111111`), Pure White (`#FFFFFF`), Warm Alabaster Canvas (`#ECEBE6`), and Restrained Crimson (`#D92D20`) for sale and error states. No purple AI gradients, no cyan glows, and no oversaturated accents.
3. **Typography-First Composition:**  
   Dramatic scale contrast between geometric display wordmarks (`clamp(4rem, 18vw, 15rem)`), uppercase campaign headlines (`clamp(32px, 4vw, 48px)`), and disciplined micro-labels (11px, letter-spacing 0.18em).
4. **Natural Textile Centricity:**  
   Photography showcases pure European flax linen drape, natural wrinkles, and artisanal Bengal handloom slub weaves with neutral studio backdrops (`#E2E1DC` / `#F4F3EF`).
5. **Purposeful Motion & Deceleration:**  
   Spring physics (`stiffness: 300, damping: 30`) and exponential cubic-bezier deceleration (`cubic-bezier(0.16, 1, 0.3, 1)`). Absolutely no dated bounce easing, no infinite pulsing elements, and full compliance with `prefers-reduced-motion`.

---

## 2. Centralized Color Tokens

| Token Name | CSS Variable | Hex Code | Role in Storefront | Contrast Ratio |
| :--- | :--- | :--- | :--- | :--- |
| **Brand Navy** | `--color-brand-navy` | `#051A6E` | Brand primary accent, key department highlights, active states | 13.8:1 on #ECEBE6 (AAA) |
| **Studio Charcoal**| `--color-brand-charcoal` | `#2D2D2D` | Dark structural framing, borders, secondary dark backgrounds | 9.8:1 on #ECEBE6 (AAA) |
| **Pitch Black** | `--color-deep-black` | `#0E0E0E` | Announcement bar, dark category spotlight, primary buttons, footer | 18.9:1 on #FFFFFF (AAA) |
| **High-Contrast Ink** | `--color-primary-text` | `#111111` | Headings, titles, brand wordmark, authoritative text | 18.2:1 on #FFFFFF (AAA) |
| **Secondary Muted** | `--color-secondary-text` | `#555555` | Body copy, descriptions, secondary specifications | 4.6:1 on #ECEBE6 (AA) |
| **Pure White** | `--color-pure-white` | `#FFFFFF` | Inverse text, product card interiors, light overlays | 1.15:1 vs #ECEBE6 |
| **Primary Canvas** | `--canvas-primary` | `#ECEBE6` | Main page background, editorial hero canvas | 11.2:1 vs #111111 (AAA) |
| **Product Grid Stone**| `--product-grid-bg` | `#F4F3EF` | Product grid section background, card neutral container | 12.3:1 vs #111111 (AAA) |
| **Image Backdrop** | `--image-backdrop` | `#E2E1DC` | Fallback neutral image background, placeholder backdrop | 10.4:1 vs #111111 (AAA) |
| **Subtle Divider** | `--subtle-border` | `#D6D5D0` | 1px architectural divider lines, grid borders | 9.5:1 vs #111111 (AAA) |
| **Restrained Crimson**| `--color-error` | `#D92D20` | Sale badges, discount highlights, form error states | 4.9:1 on #FFFFFF (AA) |
| **Forest Green** | `--color-success` | `#1E6B45` | Added-to-bag confirmation, free shipping unlocked | 5.2:1 on #FFFFFF (AA) |
| **Warm Amber** | `--color-warning` | `#B54708` | Low stock indicators, small-batch batch markers | 4.6:1 on #FFFFFF (AA) |

---

## 3. Typography Scale & Stacks

### 3.1 Font Stacks
- **Display & Geometry:** `var(--font-geometric-stack)` — *Jost / Futura PT*, geometric sans-serif with sharp apexes and geometric proportions.
- **Body & Functional UI:** `var(--font-inter-stack)` — *Inter / Helvetica Neue*, high-legibility sans-serif with optimized micro-kerning.

### 3.2 Hierarchy Scale

| Token | Size | Weight | Letter Spacing | Line Height | Case |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Wordmark** | `clamp(4rem, 18vw, 15rem)` | 700 (Bold) | `-0.03em` | 0.85 | UPPERCASE |
| **Display Headline** | `clamp(32px, 4vw, 56px)` | 700 (Bold) | `-0.02em` | 1.05 | UPPERCASE |
| **Section Title** | `24px – 32px` | 700 (Bold) | `0.08em` | 1.15 | UPPERCASE |
| **Category Header** | `20px` | 700 (Bold) | `0.10em` | 1.20 | UPPERCASE |
| **Product Title** | `13px – 14px` | 500 (Medium) | `0.02em` | 1.35 | Title Case |
| **Price (Authoritative)**| `14px – 16px` | 600 (Semibold) | `-0.01em` | 1.20 | Normal |
| **Micro Eyebrow** | `11px` | 600 (Semibold) | `0.18em` | 1.20 | UPPERCASE |
| **Button Label** | `11px – 12px` | 600 (Semibold) | `0.15em` | 1.00 | UPPERCASE |
| **Body Copy** | `14px – 15px` | 400 (Regular) | `0.01em` | 1.60 | Normal |
| **Caption / Specs** | `11px – 12px` | 400 (Regular) | `0.02em` | 1.40 | Normal |

---

## 4. Spacing, Grid & Container Specifications

### 4.1 Spacing Scale
- `space-1`: 4px (micro margins)
- `space-2`: 8px (icon gap, chip padding)
- `space-3`: 12px (form input vertical padding)
- `space-4`: 16px (card padding, internal gutters)
- `space-6`: 24px (standard element spacing)
- `space-8`: 32px (section padding mobile)
- `space-12`: 48px (section gap tablet)
- `space-16`: 64px (section padding desktop)
- `space-20`: 80px (major campaign section padding)

### 4.2 Layout Grid & Breakpoints
- **Max Container Width:** `1440px` (centered with `mx-auto`)
- **Gutters:**
  - Mobile (360px – 640px): `px-4` (16px)
  - Tablet (641px – 1024px): `px-8` (32px)
  - Desktop (1025px+): `px-12` or `px-16` (48px–64px)
- **Columns:**
  - Product Catalog: 2 columns on mobile, 3 on tablet, 4 on desktop.
  - Category Spotlight: 1 column on mobile, 3 columns on tablet/desktop.
  - Product Detail Page: 7 columns (gallery) + 5 columns (details) on desktop.

---

## 5. Architectural Component Geometry

1. **Border Radius Rule:**
   - Buttons: `0px` (`rounded-none`)
   - Product Cards: `0px` (`rounded-none`)
   - Image Frames: `0px` (`rounded-none`)
   - Form Inputs: `0px` (`rounded-none`)
   - Modals & Drawers: `0px` (`rounded-none`)
   - Category Banners: `0px` (`rounded-none`)
   - **Tactile Exception:** Wishlist circular disk: `rounded-full` (32px × 32px, `bg-white/90`).
2. **Dividers & Borders:**
   - 1px solid `#D6D5D0` on light grounds.
   - 1px solid `#222222` or `#2D2D2D` on dark grounds.
   - Zero drop-shadows on flat cards; subtle elevated shadow (`shadow-2xl`) only on sliding drawers and floating dialogs.
3. **Aspect Ratios:**
   - Product Photography: `3:4` (`aspect-[3/4]`, 300px × 400px base ratio).
   - Category Spotlights: `100px × 130px` thumbnails on dark ground.
   - Campaign Banners: `16:9` mobile / `21:9` desktop.

---

## 6. Interactive Controls & Buttons

### 6.1 Primary Action (`.btn-primary`)
- Height: 46px
- Background: `#0E0E0E`
- Color: `#FFFFFF`
- Border: 1px solid `#0E0E0E`
- Hover: `#2D2D2D`
- Transition: 200ms cubic-bezier(0.16, 1, 0.3, 1)
- Typography: 11px uppercase semibold, tracking 0.15em

### 6.2 Secondary Action (`.btn-secondary`)
- Height: 46px
- Background: Transparent (or `#ECEBE6` canvas tint)
- Color: `#111111`
- Border: 1px solid `#111111`
- Hover: Background `#0E0E0E`, Color `#FFFFFF`
- Transition: 200ms cubic-bezier(0.16, 1, 0.3, 1)

### 6.3 White Editorial Button (`.btn-white`)
- Height: 46px
- Background: `#FFFFFF`
- Color: `#0E0E0E`
- Border: 1px solid `#FFFFFF`
- Hover: `#ECEBE6`

### 6.4 Brand Accent Button (`.btn-navy`)
- Height: 46px
- Background: `#051A6E`
- Color: `#FFFFFF`
- Border: 1px solid `#051A6E`
- Hover: `#041352`

---

## 7. Motion & Interaction Tokens

1. **Easing Curves:**
   - `--ease-luxury`: `cubic-bezier(0.16, 1, 0.3, 1)` (smooth exponential deceleration)
   - `--ease-spring`: `{ stiffness: 300, damping: 30, mass: 1 }` (tactile drawer physics)
2. **Durations:**
   - Micro-interactions (hover, color change): `150ms – 250ms`
   - Overlay reveals (drawers, modals): `300ms – 400ms`
   - Hero entrance reveals: `600ms – 800ms`
3. **Accessibility Constraint:**
   - Every Framer Motion component must verify `prefers-reduced-motion: reduce` and degrade to immediate opacity transitions without layout shift.
