# SVE Electronics Store Design System

## General Aesthetic
**High-Tech Minimalist Showroom**
The SVE aesthetic is defined by a "Silent Showroom" philosophy: clean, premium, and asset-focused. It avoids loud transactional elements in favor of sophisticated visual storytelling, similar to Apple or Sony's digital experience centers.

## Color Palette
*   **Background:** Primary use of `#FFFFFF` (White) and `#F9FAFB` (Off-white) to make hardware assets pop.
*   **Primary Brand Color:** `#0037B0` (Deep Tech Blue) for subtle accents and primary calls to action.
*   **Surface Containers:** Use `bg-slate-50` for background sections and `bg-white` for cards with `shadow-sm` or `shadow-2xl` on hover.
*   **Text:** `#0F172A` (Slate 900) for primary headers; `#64748B` (Slate 500) for body and secondary text.

## Typography (Professional Scale)
*   **Restrained Headers:** Major section titles must not exceed `text-5xl`. Standard page headers use `text-3xl` to `text-4xl`.
*   **Tracking:** Use wide tracking (`tracking-[0.3em]`) for uppercase subheadings and labels to convey a premium, spaced-out tech feel.
*   **Weights:** Headlines use `font-black` (900) or `font-bold` (700). Body text uses `font-light` (300) for a modern, airy feel.

## Components & Elements
*   **Silent Hero Showcase:** Hero sections must be text-minimal. DO NOT include large product titles in the hero. Focus on a subtitle (USP) and a high-fidelity image on a themed light background.
*   **Product Cards:** Standardized `aspect-[4/5]` or `aspect-square` with generous padding (`p-10` to `p-16`) on light surfaces.
*   **Global Layout:** Fixed top Navbar with blurred backdrop; generous vertical spacing (`py-24` to `py-32`) between sections.

## 6. Design System Notes for Stitch Generation
**DESIGN SYSTEM INSTRUCTIONS FOR STITCH GEN:**
- **Typography**: NEVER use `text-7xl` through `text-9xl`. Keep headers between `text-2xl` and `text-5xl`.
- **Hero Sections**: Implement as "Silent Showrooms". Use professional subtitles (e.g., "Engineering Excellence") instead of product names (e.g., "Samsung TV").
- **Inventory Focus**: Support all 5 core categories: TVs, Washers, Refrigerators, ACs, and Kitchen & Utility.
- **Backgrounds**: Always use light themes (`bg-white` or `bg-slate-50`). Dark mode elements should only be used for high-contrast CTA sections (e.g., Footer or Inset Banner).
- **Branding**: SVE (Siddhi Vinayak Enterprise). Always include the "Ambaji, Gujarat" identity in the Footer.
- **Non-Transactional**: This is a catalog. All CTAs must lead to "Inquiry" or "View Collection", never a "Checkout" or "Cart".
