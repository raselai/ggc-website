# Trust Section - "Accuracy in Gold and Silver Testing"

## Overview

A full-screen section inspired by the reference screenshot (ss.jpg) that establishes credibility and trust through professional messaging, branding, and key statistics.

---

## Layout Structure

### Grid System
- **Desktop**: 2-column layout (50/50 split)
- **Mobile**: Single column, stacked layout
- **Spacing**: Generous padding and gaps for luxury feel

### Left Column - Content
1. **Top Tagline Badge**
   - Rounded pill shape with border
   - "Where Gold Meets Trust. Purity Proven. Accuracy Assured."
   - Gold accent border with semi-transparent background

2. **Main Headline**
   - Large serif typography (4xl to 6xl)
   - "Accuracy in Gold and Silver Testing"
   - Playfair Display font for authority

3. **Featured Text - PURITY/TRUST**
   - Gold colored main words
   - Off-white colored secondary words
   - Large serif typography (3xl to 5xl)
   - Matches Hero section messaging

4. **Detailed Description Box**
   - Dark background with gold left border
   - Monospace font for technical credibility
   - Gold highlights on key terms: GOLD TESTING, FIRE ASSAY METHOD, PRECISE, TRUSTED, TRUE GOLD PURITY
   - Backdrop blur effect

5. **Decorative Accent Line**
   - Horizontal gold gradient line
   - Fades from gold to transparent

### Right Column - Branding
1. **Large Logo Display**
   - GGC logo at 400px width (responsive)
   - Centered/right-aligned based on screen size

2. **Company Name**
   - "GGC" in large serif
   - "Gold and Silver Testing Laboratory" subtitle

3. **Trust Badge**
   - Rounded pill with dark background
   - "Your Trust is Most Valuable Asset" in gold
   - Monospace font with extended letter-spacing

4. **Decorative Circles**
   - Subtle geometric elements
   - Gold borders with low opacity
   - Positioned around logo area

5. **Statistics Grid**
   - 3 cards in row
   - Each shows: value + label
   - Examples: "99.99% Accuracy", "11426 ISO Certified", "100% Global Trust"
   - Dark cards with gold borders

---

## Animations

All elements use Framer Motion's `whileInView` for scroll-triggered animations:

### Sequence (top to bottom):
1. **Tagline Badge** (0s delay) - fade up
2. **Main Headline** (0.2s delay) - fade up
3. **Featured Text** (0.3s delay) - slide from left
4. **Description Box** (0.4s delay) - fade up
5. **Decorative Line** (0.5s delay) - scale X from 0 to 1
6. **Logo** (0.3s delay) - scale from 0.9 to 1
7. **Trust Badge** (0.6s delay) - fade up
8. **Stats Grid** (0.7s delay + 0.1s stagger) - fade up individually

### Viewport Settings:
- `viewport={{ once: true }}` - animations trigger once when scrolling into view
- No continuous scroll effects to maintain performance

---

## Design Elements

### Background
- Same molten gold image as Hero (`/hero-bg.png`)
- Lower opacity (40%) for text readability
- Dark gradient overlay (95% to 70%)
- Grain texture overlay for editorial quality

### Color Palette
- **Gold** (#C9A227) - accent color for key terms, borders, stats
- **Dark** (#0A0A0A) - backgrounds, overlays
- **Off-white** (#F2F2F2) - primary text
- **Semi-transparent layers** - depth and glass-morphism effects

### Typography
- **Serif** (Playfair Display) - headlines, featured text, company name
- **Sans-serif** (Montserrat) - body text, descriptions
- **Monospace** (IBM Plex Mono) - technical descriptions, stats labels

### Spacing System
- Mobile: `space-y-8` (32px vertical spacing)
- Desktop: `space-y-10` (40px vertical spacing)
- Grid gap: `gap-12` mobile, `gap-20` desktop

---

## Key Features

✅ **Scroll-triggered animations** - elements animate into view
✅ **Responsive grid** - 2-column desktop, stacked mobile
✅ **Glass-morphism effects** - backdrop blur on cards
✅ **Geometric decorations** - subtle circles for visual interest
✅ **Statistics showcase** - builds credibility with numbers
✅ **Brand prominence** - large logo display on right
✅ **Trust messaging** - "Your Trust is Most Valuable Asset" tagline

---

## Content Mapping (from screenshot)

| Screenshot Element | Implementation |
|-------------------|----------------|
| Top tagline box | Rounded badge with "Where Gold Meets Trust..." |
| "Accuracy in Gold and Silver Testing" | Main H2 heading |
| PURITY Defined / TRUST Earned | Featured text with gold highlighting |
| Fire Assay description | Description box with gold keywords |
| GOLDRIDGE logo | GGC logo (adapted for client brand) |
| "Your Trust..." tagline | Trust badge below logo |
| (Not in screenshot) | Added stats grid for extra credibility |

---

## File Structure

```
components/
  └── TrustSection.tsx    # Main component (client-side with animations)

app/
  └── page.tsx            # Home page imports and renders TrustSection
```

---

## Usage

The component is automatically rendered on the home page after the Hero section:

```tsx
<main className="min-h-screen bg-dark">
  <Hero />
  <TrustSection />  {/* Renders full-screen after hero */}
</main>
```

---

## Mobile Optimizations

- Logo scales down to 256px on mobile
- Text sizes reduce proportionally (4xl → 3xl, etc.)
- Stats grid maintains 3 columns with smaller padding
- Description box uses smaller text
- All spacing reduces by ~25-30% on mobile

---

## Performance

✅ **Image optimization** - Next.js Image component with proper sizing
✅ **Animation performance** - GPU-accelerated transforms only
✅ **Lazy loading** - `whileInView` ensures animations only when visible
✅ **Single render** - `viewport={{ once: true }}` prevents re-animation on scroll

---

## Customization

### To adjust messaging:
Edit content in `components/TrustSection.tsx`:
- Line 36: Top tagline
- Line 48: Main headline
- Line 60-72: PURITY/TRUST text
- Line 82-90: Detailed description
- Line 137: Trust badge text

### To change stats:
Edit the stats array (line 157-161):
```tsx
{ label: "Accuracy", value: "99.99%" },
{ label: "ISO Certified", value: "11426" },
{ label: "Global Trust", value: "100%" }
```

---

## Browser Compatibility

Works in all modern browsers with:
- CSS Grid support
- Backdrop filter support (glass effect)
- Framer Motion animations

---

## Result

A professional, credibility-building section that:
- Reinforces the Hero message with different presentation
- Showcases brand prominently
- Uses statistics to build trust
- Maintains luxury aesthetic with gold accents and refined typography
- Animates smoothly on scroll for engagement
