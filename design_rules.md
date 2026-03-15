# CineVault Design Rules: Black & Red Theme

This document outlines the core design principles and Tailwind CSS guidelines for the new Black and Red gradient aesthetic. All future UI implementations and refactoring should adhere to these rules.

## 1. Core Colors

- **Primary Accent:** Vibrant Red (`#e50914` or `bg-primary`, `text-primary`). Used for main calls to action, active states, and emphasis.
- **Background Base:** Deep Black (`#000000` or `bg-black`). Used as the primary solid background color instead of dark slate.
- **Background Secondary:** Dark Crimson Red (`bg-red-950`). Used to build gradients or create subtle depth.
- **Text Primary:** White or very light gray (`text-slate-50`, `text-white`).
- **Text Secondary:** Muted light gray (`text-slate-300`, `text-slate-400`).

## 2. Gradients & Backgrounds

- **Global Background:** The application body should have a cohesive gradient: `bg-gradient-to-br from-black via-red-950/30 to-black`.
- **Card Backgrounds:** Replace legacy `bg-slate-900` or `bg-slate-800` solid colors with slightly transparent black/red overlays (e.g., `bg-black/40`, `bg-red-950/20`) with backdrop blur for a glassmorphic effect where appropriate.
- **Hover States:** Instead of slate hover states, use subtle red hints (e.g., `hover:bg-red-900/30`).

## 3. Glassmorphism & Borders

- **Navbar/Overlays:** Use glassmorphism for floating elements or fixed navbars: `bg-black/80 backdrop-blur-md` or similar.
- **Borders:** Replace slate borders (`border-slate-800`) with subtle dark red borders (`border-red-900/30` or `border-red-900/50`) to separate sections smoothly without jarring lines.

## 4. Typography

- **Font Family:** Modern high-contrast sans-serif (Inter, Outfit).
- **Headings:** Bold, white text, optionally with drop shadows for legibility over images.

## 5. UI Components

- **Posters & Images:** Use high-resolution images with rounded corners (`rounded-lg` or `rounded-xl`) and subtle outer darkness/fade to blend into the black background.
- **Buttons:**
  - Primary: `bg-primary hover:bg-primary/90 text-white`
  - Secondary/Glass: `bg-black/60 backdrop-blur border border-red-900/50 hover:bg-red-950/40 text-white`

## 6. Prohibited Styles (Do Not Use)

- **Do NOT** use solid gray/slate backgrounds for major sections that block the global gradient (`bg-slate-950`, `bg-slate-900`).
- **Do NOT** use generic contrasting colors (blue, green) unless explicitly needed for specific badges (like success indicators), keeping the overall palette tightly constrained to black, red, and white.
