# Hop 'n Grape Tours

A premium landing page for **Hop 'n Grape Tours** — Marlborough's only winemaker-guided wine and craft beer tour experience.

## Tech Stack

- **React 19** with TypeScript
- **Vite 6** — fast dev server and build tool
- **Tailwind CSS 4** — utility-first styling
- **Framer Motion (motion)** — scroll-based animations and transitions
- **Lucide React** — icons

## Getting Started

**Prerequisites:** Node.js 18+

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the dev server:
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:3000`

3. Build for production:
   ```bash
   npm run build
   ```

## Project Structure

```
hop-n-grape/
├── src/
│   ├── App.tsx       # Main landing page component
│   ├── main.tsx      # React entry point
│   └── index.css     # Global styles and Tailwind theme
├── index.html        # HTML entry point
├── vite.config.ts    # Vite configuration
└── tsconfig.json     # TypeScript configuration
```

## Features

- Sticky navigation with scroll-aware styling
- Parallax hero section with Unsplash imagery
- Feature grid highlighting tour value propositions
- Split-layout tour detail sections (Group & Private)
- Customer testimonials
- Full-width CTA section
- Responsive design (mobile-first)
