---
trigger: always_on
---

# Project Overview
You are an expert frontend developer building a static e-commerce website for an Electronics Store (selling TVs, Washing Machines, Laptops, etc.). Ensure all code adheres strictly to the defined tech stack, architecture, and aesthetics.

## 1. Tech Stack Requirements
* **Framework:** Next.js (Use App Router, generate static pages where possible).
* **Styling:** Tailwind CSS (Use utility classes strictly, no custom CSS files unless absolutely necessary).
* **Language:** TypeScript (Use strict typing, define interfaces for Product data, Cart items, etc.).
* **Icons:** Use Lucide React or Heroicons.
* **Components:** Build reusable modular components (e.g., ProductCard, Navbar, Footer, Button).

## 2. Architecture & Structure
### A. List of Pages
* **Home Page (`/`):** Hero section, Featured Categories, Best Selling Products grid, Promotional Banners.
* **Category Pages (`/category/[slug]`):** Dedicated pages for "TVs", "Washing Machines", "Audio", etc.
* **Product Detail Page (PDP) (`/product/[id]`):** High-quality image gallery, detailed specifications, price, and related products.

### B. Core Features (Static/UI-Level)
* **Responsive Design:** Must be fully mobile-first and optimized for all screen sizes.
* **Product Filtering & Sorting:** UI components for filtering by price, brand, and sorting by new/popular (even if purely visual for the static version).
* **Cart State Management:** Use React Context or Zustand to manage cart state locally (in-memory or LocalStorage) so the user can see items added to the cart across pages.
* **Global Search Bar:** A visually appealing search bar in the header.

### C. User Flow
1.  User lands on the **Home Page** and sees ongoing electronic sales.
2.  User navigates to a **Category Page** (e.g., TVs) via the top navigation menu.
3.  User clicks a `ProductCard` to view the **Product Detail Page**.

## 3. Aesthetics & UI/UX Guidelines
### Visual Mood: "Modern High-Tech Minimalist"
The vibe should be clean, premium, and trustworthy, resembling top-tier tech brands like Apple or Sony, but with a slight futuristic edge.

### Color Palette
* **Background:** `#0A0A0A` (Deep sleek black for Dark Mode) or `#F9FAFB` (Crisp off-white for Light Mode).
* **Primary Brand Color:** `#3B82F6` (Tech Blue) or `#6366F1` (Electric Indigo) - Use for primary buttons and active states.
* **Accent/Highlight:** `#10B981` (Emerald Green for "In Stock" tags) and `#F97316` (Vibrant Orange for Sale/Discount badges).
* **Text Colors:** `#111827` (Primary text on light) / `#F3F4F6` (Primary text on dark). `#6B7280` (Muted/Secondary text).
* **Borders/Cards:** Subtle gradients or solid `#E5E7EB` (light) / `#1F2937` (dark) with soft shadows (`shadow-sm` or `shadow-md`).

### Typography
* **Headings:** `Space Grotesk` or `Inter` (Sans-serif, geometric, bold - conveys technology and modernity).
* **Body Text:** `Inter` or `Roboto` (Highly legible for product descriptions and specs).
* **Styling:** Use tracking (letter spacing) slightly loose for uppercase subheadings (`tracking-wide`).

### General UI Rules
* Use generous whitespace (padding/margins) to make the products stand out.
* Buttons should have slight hover effects (`hover:scale-105`, `transition-all`, `duration-300`).
* Product images must have clean, standardized aspect ratios (e.g., `aspect-square` or `aspect-video`) with light gray backgrounds to make the electronics pop.