# Experience Section - "Experience Precision You Can Trust"

## Overview

A full-screen section following the screenshot design that explains GGC's methodology, standards, and expertise through detailed text blocks and professional branding.

---

## Layout Structure

### Grid System
- **Desktop**: 2-column layout (50/50 split)
- **Mobile**: Single column, stacked layout
- **Spacing**: Generous padding for readability

### Left Column - Content
1. **Main Headline**
   - "Experience Precision You Can Trust"
   - Large serif typography (4xl to 6xl)
   - Off-white color

2. **First Description Block (Gold Background)**
   - Information about German Gold Center
   - ISO 11426:2021 standard
   - Fire Assay (cupellation) method
   - Dark text on gold/yellow background
   - Rounded corners with padding

3. **Second Description Block (Gold Background)**
   - ISO/IEC 17025 quality management
   - Team credentials and commitment
   - Accreditation information
   - Same gold background styling

4. **Quote Box**
   - "Accurate gold testing begins with expertise, integrity, and commitment."
   - Italic serif font
   - Border with dark background
   - Centered text

5. **Decorative Accent Line**
   - Horizontal gold gradient
   - Fades to transparent

### Right Column - Branding
1. **GGC Logo**
   - Large display (400px width responsive)
   - Centered

2. **Company Name**
   - "German Gold Center"
   - "Gold and Silver Testing Laboratory" subtitle
   - Serif typography

3. **Support Message Box**
   - "Your Trust and Support Help Us Grow"
   - "Help Us Grow" highlighted in gold
   - Dark background with backdrop blur
   - Uppercase monospace font

4. **Key Features Grid (2x2)**
   - ISO 11426:2021
   - Fire Assay Method
   - ISO/IEC 17025
   - Certified Chemists
   - Each with checkmark icon in gold circle
   - Staggered animation (0.1s delay each)

5. **Decorative Circles**
   - Subtle geometric accents around logo

---

## Animations

### Scroll-Triggered Animations (whileInView):

**Left Column:**
1. **Headline** (0.2s delay) - fade up
2. **First Gold Block** (0.3s delay) - slide from left
3. **Second Gold Block** (0.4s delay) - slide from left
4. **Quote Box** (0.5s delay) - fade up
5. **Accent Line** (0.6s delay) - scale X

**Right Column:**
1. **Logo + Name** (0.3s delay) - scale from 0.9
2. **Support Message** (0.6s delay) - fade up
3. **Feature Grid Items** (0.8s + 0.1s stagger each) - scale up individually

---

## Design Elements

### Background
- Placeholder for laboratory background image
- Dark gradient overlay (90% to 70%)
- Grain texture for editorial quality
- Ready for custom background image

### Color Palette
- **Gold Background Blocks** - `bg-gold/90` (#C9A227 at 90% opacity)
- **Dark Text** - Used on gold backgrounds for contrast
- **Off-white Text** - Primary text color on dark backgrounds
- **Gold Accents** - Borders, icons, highlights

### Typography
- **Serif** (Playfair Display) - Headlines, quote
- **Sans-serif** (Montserrat) - Body text in description blocks
- **Monospace** (IBM Plex Mono) - Support message, feature labels

### Card Styles
- **Gold Blocks**: Rounded corners, generous padding (p-6 to p-8)
- **Quote Box**: Border with dark semi-transparent background
- **Support Message**: Dark background with strong backdrop blur
- **Feature Cards**: Small rounded boxes with icon + text

---

## Content Breakdown

### Description Block 1
- Company introduction: German Gold Center
- Primary standard: ISO 11426:2021
- Testing method: Fire Assay (cupellation)
- Purpose: Most precise technique for gold purity

### Description Block 2
- Quality system: ISO/IEC 17025-aligned
- Key attributes: Technical competence, traceability, accuracy
- Team: Certified chemists and quality professionals
- Commitment: High-quality results, advancing toward accreditation

### Key Features (Icons)
- ✓ ISO 11426:2021
- ✓ Fire Assay Method
- ✓ ISO/IEC 17025
- ✓ Certified Chemists

---

## File Structure

```
components/
  └── ExperienceSection.tsx    # Main component

app/
  └── page.tsx                 # Updated to include ExperienceSection
```

---

## Usage

Renders after TrustSection on home page:

```tsx
<main className="min-h-screen bg-dark">
  <Hero />
  <TrustSection />
  <ExperienceSection />  {/* New section */}
</main>
```

---

## Adding Background Image

To add the background image later:

1. Save image as `public/EXPERIENCE_SECTION-bg.png` (or .jpg)

2. Update line 13-14 in `ExperienceSection.tsx`:
```tsx
<div className="absolute inset-0 z-0">
  <Image
    src="/EXPERIENCE_SECTION-bg.png"
    alt="Laboratory equipment"
    fill
    className="object-cover opacity-30"
    quality={90}
  />
  <div className="absolute inset-0 bg-gradient-to-br from-dark/90 via-dark/80 to-dark/70" />
```

---

## Mobile Optimizations

- Gold blocks use smaller padding on mobile (p-6 vs p-8)
- Text sizes reduce (text-sm to text-base on mobile)
- Logo scales down proportionally
- Feature grid maintains 2x2 layout
- All spacing reduces for mobile screens

---

## Responsive Breakpoints

- **Mobile** (< 768px): Single column, compact spacing
- **Tablet** (768px - 1024px): Larger text, more padding
- **Desktop** (> 1024px): Full 2-column layout, maximum sizes

---

## Key Differences from Screenshot Reference

✅ **Adapted for GGC branding** (changed from "Goldridge")
✅ **Added feature grid** for quick credential display
✅ **Maintained gold background blocks** for important information
✅ **Kept quote styling** with border and dark background
✅ **Support message** prominently displayed

---

## Performance

✅ **Scroll animations** only trigger when in viewport
✅ **Single animation pass** with `viewport={{ once: true }}`
✅ **GPU-accelerated transforms** for smooth motion
✅ **Optimized images** with Next.js Image component

---

## Customization

### To edit content:
- Line 42-52: Main headline
- Line 58-66: First description block
- Line 73-81: Second description block
- Line 88-94: Quote text
- Line 121-125: Support message
- Line 135-142: Feature list

### To adjust animation timing:
Modify delay values in transition props throughout the component.

---

## Browser Compatibility

Works in all modern browsers with support for:
- CSS Grid
- Backdrop filter (glass-morphism effects)
- Framer Motion animations

---

## Result

A professional, detailed section that:
- Explains testing methodology and standards
- Builds credibility through specific certifications
- Maintains visual hierarchy with gold-highlighted content
- Provides clear company branding
- Encourages trust and support
- Animates smoothly on scroll
