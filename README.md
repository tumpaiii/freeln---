# Clientcraft · Freelancing Workshop

React + Vite + TypeScript + Tailwind CSS only. This is the component-organized
export of the existing single-page, 10-section Clientcraft website.

## Run locally
Use Node.js 20.19+ or 22.12+.
```bash
npm ci
npm run dev
```
Production: `npm run build` and `npm run preview`.

## Structure
```text
src/
  components/
    ui/
      Accordion.tsx
      Badge.tsx
      Button.tsx
      Card.tsx
      Icons.tsx
      Input.tsx
      Modal.tsx
    Navbar.tsx
    Hero.tsx
    WhatYoullLearn.tsx
    WhoShouldAttend.tsx
    WorkshopAgenda.tsx
    Takeaways.tsx
    Facilitators.tsx
    Testimonials.tsx
    Pricing.tsx
    FAQ.tsx
    Footer.tsx
    ExampleModal.tsx
    ScrollController.tsx
  assets/
    images/
    videos/
    icons/
    fonts/
  App.tsx
  main.tsx
  index.css
index.html
package.json
package-lock.json
vite.config.ts
tsconfig.json
```

App.tsx assembles the existing sections and holds shared lesson/takeaway modal
state. The sections retain their own state and effects. ScrollController
coordinates the original cross-section scroll animations. The reusable native
UI primitives pass through class names/attributes and keep the existing DOM
and styling. Badge is available for future use but no new badge or demo
section is added. Icons are inline SVGs based on the licensed Lucide artwork.

All local photo/video assets are in src/assets and are imported as variables in
the appropriate components. Space Grotesk is bundled locally; the font and
icon licenses are included. No Next.js, Framer Motion, shadcn, router or icon
runtime package is required.

Existing sample speakers and illustrative testimonials are not verified
endorsements. Registration and newsletter remain the source project's original
placeholders. Replace them with real workshop details and services before launch.
