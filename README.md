# GGC - German Gold Center

A professional corporate website for German Gold Center, a gold and silver testing laboratory focused on precision, trust, and internationally aligned testing practices.

## Tech Stack

- **Framework:** Next.js 16.1.1 (App Router with Turbopack)
- **Styling:** Tailwind CSS v4 (CSS-based configuration)
- **Animations:** Framer Motion
- **Language:** TypeScript
- **Deployment:** Vercel

## Design System

### Typography

- **Headlines (Serif):** Playfair Display
- **Body Text (Sans-serif):** Montserrat

### Color Palette

| Role | Color | Hex |
|------|-------|-----|
| Primary Accent | Rich Gold | `#C9A227` |
| Secondary Accent | Muted Gold | `#8B7021` |
| Dark Background | Deep Black | `#0A0A0A` |
| Light Background | Cream | `#F5F3EE` |
| Primary Text (Dark BG) | Off-White | `#F2F2F2` |
| Text (Light BG) | Charcoal | `#2B2B2B` |

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
GGC/
├── app/
│   ├── layout.tsx       # Root layout with fonts
│   ├── page.tsx         # Home page
│   └── globals.css      # Global styles with Tailwind v4 theme config
├── components/
│   └── Hero.tsx         # Hero section component
├── public/
│   ├── logo.png         # GGC logo
│   └── hero-bg.png      # Hero background image
├── postcss.config.mjs   # PostCSS with @tailwindcss/postcss
├── next.config.ts       # Next.js configuration
└── package.json
```

**Note:** Tailwind CSS v4 uses CSS-based configuration via the `@theme` directive in `globals.css` instead of a JavaScript config file.

## Assets

- **Logo** (`public/logo.png`) - Professional GGC logo with interlocking circles in gold and black
- **Hero Background** (`public/hero-bg.png`) - Laboratory gold sample vials background

## Features

### Hero Section

- Full-width cinematic background
- Smooth animations with Framer Motion
- Responsive navigation
- Clear headline: "PURITY Defined. TRUST Earned."
- Primary CTA: "Contact Us"
- Supporting information about services
- Scroll indicator

## Deployment

This project is configured for deployment on Vercel:

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Import the project in Vercel
3. Vercel will automatically detect Next.js and configure the build settings
4. Deploy!

## Development Notes

- The hero section follows the PRD requirements exactly
- All colors and typography are defined in `app/globals.css` using Tailwind v4's `@theme` directive
- Animations are subtle and professional using Framer Motion
- The design emphasizes luxury and scientific precision
- No CMS, no e-commerce - static content only
- Uses Next.js 16 with Turbopack for faster development builds

## Next Steps

1. Add remaining pages (About, Services, Standards, Mission & Vision, Contact)
2. Implement contact form with serverless function
3. Add SEO meta tags
4. Optimize images
5. Ensure WCAG AA accessibility compliance
