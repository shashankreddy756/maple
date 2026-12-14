# Maple Landscapes: Website Redesign

React 18 + Vite + Tailwind CSS, with Framer Motion, GSAP ScrollTrigger, Lenis, Embla, React Hook Form + Zod and Zustand.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
npm run preview  # preview the build
```

Requires Node 18+.

## Customize (search for `TODO`)

| What | Where |
| --- | --- |
| Phone, WhatsApp number, email, address, Instagram, map | `src/data/site.js` |
| Contact form delivery | Validated enquiries open prefilled email or WhatsApp messages in the visitor's chosen app |
| Images (local placeholder photos and testimonial portraits) | `src/assets/`; `IMG` in `src/data/site.js`. Replace with real project photos |
| Services, projects, testimonials, FAQs, quiz, gifts | `src/data/content.js` |
| Estimator prices (indicative ₹/sq ft) | `PRICING` in `src/data/content.js` |
| Brand colors and fonts | `tailwind.config.js` + CSS variables in `src/index.css` |
| Hero stats (8 yrs / 250 projects / 200 clients) | `src/components/sections/Hero.jsx` and `About.jsx`. Placeholder numbers, update to real ones |
| SEO, Open Graph image, LocalBusiness JSON-LD | `index.html` (use a real 1200×630 brand image and real phone) |
| Analytics | `track()` in `src/lib/utils.js` (Plausible/GA4 hook) |

## What is included

Preloader, Lenis smooth scroll, scroll progress bar, custom cursor, glass navbar (hides on scroll down, sliding active pill), split-text hero with parallax and floating leaves, count-up stats, marquee, 3D tilt service cards with a pinned horizontal-scroll showcase on desktop (swipe carousel on mobile) and a slide-over detail panel, filterable masonry gallery with lightbox, before/after slider, Why Choose Us, self-drawing process timeline with a growing plant, plant finder quiz, budget estimator, corporate gifting with card preview, About with scroll-linked word reveal, testimonials carousel, Instagram-style grid, FAQ accordion, validated contact form with falling-leaf success effect, footer with progress-ring back-to-top, floating WhatsApp button, Ctrl/Cmd+K jump menu, dark mode, error boundary.

## Performance and accessibility checklist

- **Reduced motion:** Lenis, magnetic buttons, tilt, cursor, pinned scroll and parallax disable themselves under `prefers-reduced-motion`; CSS animations are shortened globally.
- **Touch devices:** the custom cursor, tilt and magnetic effects are off. The native cursor is never hidden.
- **Mobile:** the pinned horizontal services section becomes a swipe carousel below 1024px.
- **Bundle:** below-the-fold sections are lazy-loaded; GSAP and Framer Motion are split into their own chunks.
- **Images:** stored locally in `src/assets/` and bundled with the build; lazy-loaded with width/height set to avoid layout shift (swap to WebP/AVIF when using real photos).
- **Keyboard:** focus rings, skip link, accessible accordion, slider and dialogs (Esc closes), arrow keys in gallery.

## Not included (add later if wanted)

Hindi/Marathi translations, PWA/offline support, a WebGL 3D hero (a lightweight CSS floating-leaf effect is used instead for performance), Lottie icons and multi-page routing/404. The single-page layout uses smooth-scroll anchors.
