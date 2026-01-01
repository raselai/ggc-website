# Hero Section Animations Guide

## Overview

The Hero section features sophisticated, production-grade animations that create an unforgettable luxury × scientific precision experience. All animations are powered by Framer Motion with careful attention to timing, easing, and performance.

---

## 1. Title Animations

### Character-by-Character 3D Reveal ("PURITY" & "TRUST")

**Implementation**: `SplitText` component

```typescript
- Animation: 3D rotateX from -90deg to 0deg
- Stagger: 0.05s between each letter
- Duration: 0.6s per letter
- Transform origin: bottom
- Easing: [0.22, 1, 0.36, 1] (custom cubic-bezier)
```

**Effect**: Letters flip in from bottom like precision instruments clicking into place. Creates scientific, mechanical feel.

**Timing**:
- "PURITY" starts at 0.7s
- "TRUST" starts at 1.4s

### Gradient Sweep Animation ("Defined" & "Earned")

**Implementation**: `GradientSweepText` component

```typescript
- Animation: Background position sweep from -200% to 200%
- Gradient: transparent → gold → transparent
- Duration: 1.5s
- Effect: Text revealed by sweeping gold beam
```

**Effect**: Gold gradient sweeps across text like a precision laser measurement. Luxurious reveal that contrasts with the mechanical letter reveals above.

**Timing**:
- "Defined" starts at 1.1s
- "Earned" starts at 1.8s

---

## 2. Supporting Text Animations

### Blur-to-Focus Animation

**Used on**:
- Logo (0.2s delay)
- Navigation container (0.4s delay)
- Eyebrow "EST. 2024" (0.5s delay)
- Subheadline (2.1s delay)
- Technical panel (2.5s delay)

**Implementation**:
```typescript
initial: { opacity: 0, filter: "blur(10px)" }
animate: { opacity: 1, filter: "blur(0px)" }
```

**Effect**: Elements fade in while coming into focus, like adjusting a microscope. Reinforces scientific precision theme.

### Staggered Navigation Items

**Timing**: Each nav item delays 0.1s after previous (0.5s base + index * 0.1s)

**Animation**:
```typescript
initial: { opacity: 0, y: -10 }
animate: { opacity: 1, y: 0 }
duration: 0.5s
```

**Effect**: Cascade reveal creates visual flow left-to-right.

### Technical Specifications Slide-In

**Timing**: 2.7s, 2.8s, 2.9s (staggered 0.1s)

**Animation**:
```typescript
initial: { opacity: 0, x: -20 }
animate: { opacity: 1, x: 0 }
duration: 0.5s
```

**Effect**: Data slides in from left, like readout displays appearing on laboratory equipment.

### Pulsing Location Badge

**Animation**:
```typescript
animate: {
  boxShadow: [
    "0 0 0 0 rgba(201, 162, 39, 0.7)",
    "0 0 0 8px rgba(201, 162, 39, 0)"
  ]
}
duration: 2s (infinite loop)
```

**Effect**: Gold dot pulses like an active signal indicator. Adds subtle life to static content.

---

## 3. Button Hover Effects

### Primary Button ("Contact Us")

**Magnetic Effect**:
```typescript
- Uses useMotionValue and useSpring
- Tracks mouse position relative to button center
- Movement multiplier: 0.3 (30% of cursor offset)
- Spring config: damping: 20, stiffness: 300
```

**Hover Layers** (all trigger on hover):

1. **Sliding Dark Overlay**
   - Slides from left (-100% → 0%)
   - Duration: 0.3s
   - Creates depth and interactivity

2. **Glow Effect**
   - Absolute positioned blur layer (-inset-2)
   - Gold glow with blur-xl
   - Opacity: 0 → 1 on hover

3. **Shine Sweep**
   - Gradient sweep across button
   - Skewed -20deg for diagonal effect
   - Travels from -100% → 200%
   - Duration: 0.8s
   - Creates luxury "polished metal" effect

**Result**: Button feels magnetic, glows like heated gold, and has premium shine effect. Three-layer depth creates luxurious interaction.

### Secondary Button ("Our Services")

**Magnetic Effect**: Same spring physics as primary button

**Hover Layers**:

1. **Rotating Gradient Border**
   - Conic gradient (transparent → gold → transparent)
   - Rotates 360deg continuously when hovered
   - Duration: 2s linear (infinite loop)
   - Creates "scanning" or "charging" effect
   - Uses CSS mask for border-only appearance

2. **Fill Animation**
   - Gold gradient fills from left
   - ScaleX: 0 → 1
   - Duration: 0.4s
   - Subtle background tint on hover

**Result**: Button has animated "energy ring" border that rotates continuously, combined with subtle fill. Feels high-tech and interactive.

---

## 4. Animation Timing Sequence

**Complete page load choreography** (0s - 3.1s):

```
0.0s  - Background image loads
0.2s  - Logo fades in with blur
0.3s  - Large circle animates in
0.4s  - Navigation container appears
0.5s  - Medium circle + Navigation items start stagger
0.5s  - Eyebrow line + "EST. 2024" blur in
0.6s  - Diagonal slash accent
0.7s  - "PURITY" letters start flipping (6 letters × 0.05s = 0.3s total)
1.1s  - "Defined" gold sweep begins
1.4s  - "TRUST" letters start flipping
1.8s  - "Earned" gold sweep begins
2.1s  - Subheadline blur-to-focus
2.3s  - "Fire Assay" subtext fades
2.4s  - CTA buttons scale in
2.5s  - Technical panel blur-to-focus
2.6s  - Certification badge scales
2.7s  - First spec slides in (Accuracy)
2.8s  - Second spec slides in (Standards)
2.9s  - Third spec slides in (Recognition)
3.0s  - Location badge with pulsing dot
3.1s  - Scroll indicator appears
```

**Total sequence duration**: 3.1 seconds of orchestrated reveals

---

## 5. Performance Optimizations

✅ **GPU Acceleration**:
- All transforms use `translate3d`, `scale3d`, `rotateX`
- Opacity and transform trigger GPU compositing
- Blur filter optimized for modern browsers

✅ **Animation Efficiency**:
- CSS transforms instead of layout-triggering properties
- Framer Motion automatically optimizes with `will-change`
- No layout recalculation during animations

✅ **Conditional Rendering**:
- Hover effects only animate when `isHovered` state changes
- Infinite loops (gradient border) only run during hover
- Spring animations clean up automatically

✅ **Accessibility**:
- All text remains readable during animations
- Reduced motion support can be added via `prefers-reduced-motion`
- Focus states preserved on interactive elements

---

## 6. Distinctive Design Decisions

**What makes these animations unforgettable**:

1. **Dual animation styles on same headline**
   - 3D flip for main words (mechanical, precise)
   - Gradient sweep for accent words (luxury, refined)
   - Creates visual rhythm and hierarchy

2. **Magnetic buttons with multi-layer effects**
   - Not just hover states, but physics-based attraction
   - Three simultaneous effects create depth
   - Feels premium and interactive, not generic

3. **Blur-to-focus progression**
   - Reinforces scientific/laboratory theme
   - Different from standard fade-ins
   - Adds depth perception

4. **Rotating gradient border**
   - Uncommon in B2B sites
   - Creates "scanning" or "active" feel
   - Memorable interaction without being unprofessional

5. **3.1-second orchestrated sequence**
   - Every element has precise timing
   - Creates visual flow from top-left to bottom-right
   - No elements fight for attention

---

## 7. Browser Compatibility

**Tested in**:
- Chrome/Edge (Chromium) 90+
- Firefox 88+
- Safari 14+

**Fallbacks**:
- Gradient text falls back to solid gold
- 3D transforms degrade gracefully
- Magnetic effect uses standard hover if spring fails

---

## 8. Customization

**To adjust animation speed globally**, modify delays in components/Hero.tsx:

- Character stagger: Change `i * 0.05` to `i * 0.08` (slower) or `i * 0.03` (faster)
- Gradient sweep: Modify `duration: 1.5` in GradientSweepText
- Magnetic sensitivity: Adjust `deltaX * 0.3` multiplier in MagneticButton

**To reduce motion for accessibility**:
```typescript
const shouldReduceMotion = useReducedMotion();
// Pass to components and conditionally disable animations
```

---

## Result

A Hero section that feels like a **luxury watch website meets precision scientific instrument** - premium, interactive, memorable, and unmistakably high-end while maintaining B2B credibility.
