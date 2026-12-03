# VERDÉA — Skin & Nature

**Rooted in nature. Made for you.**  
*Everyday rituals. Naturally considered.*

**Production Destination:** `https://verdea.fortpixel.com/`  
**Designed & Developed by:** [FortPixel](https://fortpixel.com/)  
**Classification:** Self-Initiated Portfolio Concept Project

---

## Overview

VERDÉA — Skin & Nature is a luxury botanical skincare e-commerce concept designed and engineered to demonstrate FortPixel's premium e-commerce capabilities. The experience pairs editorial typography, a calm botanical colour system, and custom packaging silhouettes with a complete client-side shopping experience.

> **Concept Project Disclosure:** VERDÉA is a fictional skincare e-commerce concept. No real products are sold, no payment card information is collected, and no actual orders are placed.

---

## Colour Palette

| Token | Hex | Usage |
| :--- | :--- | :--- |
| Deep Forest | `#23351F` | Primary dark surfaces, headings, primary CTAs |
| Botanical Olive | `#4B5939` | Accents, editorial labels, secondary surfaces |
| Natural Moss | `#788863` | Subtle botanical accents |
| Soft Sage | `#C3CDB5` | Secondary surfaces, product packaging |
| Warm Cream | `#F4F3E9` | Primary background |
| Natural Ink | `#222820` | Body typography |
| Pure White | `#FFFFFF` | Highlights |

---

## Technology Stack

- **Framework:** Next.js 16.5.0 (App Router, `output: "export"`)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **State Management:** Zustand (with `localStorage` persistence for Cart & Wishlist)
- **Forms & Validation:** React Hook Form + Zod
- **Icons:** Lucide React
- **Animations:** Motion (`motion/react`)

---

## Product Collection (USD)

1. **Pure Botanical Cleanser** — `$24` · `120 ml` (Soft sage green tube)
2. **Daily Glow Serum** — `$38` · `30 ml` (Deep olive glass dropper bottle)
3. **Cloud Hydration Cream** — `$32` · `50 ml` (Frosted sage jar with warm ivory lid)
4. **Daily Sun Veil** — `$29` · `50 ml` (Warm ivory tube — packaging/product concept only)
5. **Night Renewal Oil** — `$42` · `30 ml` (Dark forest glass dropper bottle)
6. **The Daily Ritual Set** — `$89` · `3-Piece Set` (Sage & ivory presentation box)

---

## Local Development

```bash
npm install
npm run dev
```

## Production Static Build & Cloudflare Deployment

The application is configured for static export (`output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`).

```bash
npm run build
```

All 44 static routes are generated into `./out`. Deploy `./out` to **Cloudflare Pages** or **Cloudflare Workers Static Assets** (`assets: "./out"`).
