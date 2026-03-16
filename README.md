# 🏊 Turku Swimming School — Full Project

Production-level React + TypeScript + Tailwind CSS website matching the Figma design.

---

## ⚡ Quick Start (3 steps)

```bash
# 1. Install all dependencies
npm install

# 2. Start dev server → http://localhost:5173
npm run dev

# 3. Build for production
npm run build
```

---

## 📁 Project Structure

```
src/
├── assets/
│   ├── images/        ← Place local images here
│   └── icons/         ← Place SVG icons here
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx       ← Sticky nav, mobile menu
│   │   └── Footer.tsx       ← 4-col dark footer
│   │
│   ├── sections/
│   │   ├── Hero.tsx         ← Blue gradient + swimmer SVG
│   │   ├── Courses.tsx      ← 3-col course cards
│   │   ├── Pools.tsx        ← 2x2 pool grid + CTA
│   │   ├── MapSection.tsx   ← Dark section with SVG map
│   │   ├── About.tsx        ← Instructor card
│   │   ├── Testimonials.tsx ← Google review carousel
│   │   └── FAQ.tsx          ← Animated accordion
│   │
│   └── ui/
│       ├── Button.tsx       ← primary / outline / ghost
│       ├── Card.tsx         ← Animated entrance card
│       └── Container.tsx    ← Max-width wrapper
│
├── data/
│   ├── courses.ts           ← Course data array
│   ├── testimonials.ts      ← Reviews + FAQ items
│   └── pools.ts             ← Pool locations array
│
├── types/
│   └── index.ts             ← All shared TypeScript types
│
├── pages/
│   └── Home.tsx             ← Assembles all sections
│
├── App.tsx                  ← Router + Layout shell
├── main.tsx                 ← React entry point
└── index.css                ← Tailwind directives + fonts
```

---

## 📦 Dependencies Explained

| Package | Purpose |
|---|---|
| `react-router-dom` | Client-side routing |
| `framer-motion` | Page/section animations, carousel |
| `lucide-react` | Icon library (MapPin, ChevronDown…) |
| `swiper` | Ready for mobile touch carousels |
| `@headlessui/react` | Accessible dropdowns / dialogs |
| `tailwindcss` | Utility-first CSS |

---

## 🎨 Design Tokens (tailwind.config.js)

```js
colors: {
  swim: {
    blue:  "#1A9BD7",   // primary brand blue
    navy:  "#0F1B2D",   // dark sections
    amber: "#F5A623",   // CTA yellow
    light: "#E8F6FD",   // card backgrounds
  }
}
fontFamily: {
  playfair: ["Playfair Display", serif],  // headings
  "dm-sans": ["DM Sans", sans-serif],     // body
}
```

---

## 🚀 Production Build

```bash
npm run build   # → /dist folder, tree-shaken & minified
npm run preview # → preview production build locally
```

Vite splits vendor chunks automatically:
- `vendor` → react, react-dom
- `router` → react-router-dom
- `motion` → framer-motion

---

## 🔌 Adding Real Google Maps

Replace `MapSection.tsx` SVG map with:

```bash
npm install @react-google-maps/api
```

```tsx
import { GoogleMap, Marker, useLoadScript } from "@react-google-maps/api";

const { isLoaded } = useLoadScript({
  googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_KEY,
});
```

Add to `.env`:
```
VITE_GOOGLE_MAPS_KEY=your_key_here
```

---

## 📸 Replacing Unsplash Images

Put your own images in `src/assets/images/` and import them:

```tsx
import poolImg from "../../assets/images/pool-rettenberg.jpg";
```

---

## ✅ Checklist Before Launch

- [ ] Replace placeholder text with real content
- [ ] Add real Google Maps API key
- [ ] Replace Unsplash URLs with owned images
- [ ] Set up contact form backend (Formspree / EmailJS)
- [ ] Add cookie consent banner
- [ ] Run Lighthouse audit → aim for 95+ score
- [ ] Configure `og:image` meta tags for social sharing
