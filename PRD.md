Perfect — thanks for confirming.
Below is the **final, locked, development-ready PRD** for **GGC — German Gold Center**, updated strictly according to your answers. This version can be handed **directly to developers** without further clarification.

---

# Product Requirements Document (PRD)

**Project:** GGC — German Gold Center
**Product Type:** Static Corporate Website
**Industry:** Gold & Precious Metal Testing Laboratory
**Language:** English Only
**Deployment:** Vercel
**Version:** 1.1 (Final)
**Status:** Approved for Development

---

## 1. Product Summary

**German Gold Center (GGC)** is a professional gold & silver testing laboratory focused on **precision, trust, and internationally aligned testing practices**.

The website serves as a **credibility and inquiry platform** for B2B clients.

> ❗ No e-commerce
> ❗ No CMS
> ❗ No certifications logos
> ❗ No client portal
> ❗ Static content only

---

## 2. Objectives

### Primary Objectives

* Establish institutional trust
* Clearly communicate testing services
* Enable direct contact and inquiries

### Secondary Objectives

* Professional brand presence
* International-standard positioning
* Long-term credibility

---

## 3. Target Audience

* Gold & silver refineries
* Jewelry manufacturers
* Bullion traders
* Institutional buyers
* Regulatory & compliance stakeholders

Audience profile: **Professional, technical, trust-driven (B2B)**

---

## 4. Success Metrics

* Contact form submissions
* Email & phone clicks
* Time on site
* Scroll depth
* Lighthouse performance ≥ 90 (mobile & desktop)

---

## 5. Website Structure

### Global Navigation

* Home
* About GGC
* Services
* Standards
* Mission & Vision
* Contact

---

## 6. Page Requirements

### 6.1 Home Page

**Hero Section**

* Full-width cinematic gold imagery
* Headline:
  **PURITY Defined. TRUST Earned.**
* Supporting text:

  * Gold & Silver Testing Laboratory
  * Fire Assay & XRF Analysis
* CTA:

  * Primary: **Contact Us**
  * Secondary (optional): **Our Services**

**Design Rules**

* One headline
* One main visual
* Max two CTAs
* No clutter

---

### 6.2 About GGC

**Purpose**
Explain who GGC is and why it is trustworthy.

**Content Focus**

* Laboratory expertise
* Professional team
* Precision & confidentiality
* International best practices (text-only)

Tone: factual, authoritative, restrained

---

### 6.3 Services

Services must be displayed as **clean cards or sections**.

**Included Services**

* Gold & Silver Testing
* Fire Assay
* XRF Metal Analysis
* Gold & Silver Melting

Each service includes:

* Service name
* 1–2 line description
* Supporting visual (optional)

---

### 6.4 Standards

**Purpose**
Reinforce technical credibility using **text-only standards references**.

**Standards Mentioned**

* ISO 11426 — Fire Assay
* ISO/IEC 17025 — Quality Management
* ISO 11596 — Sampling

❗ No certification logos
❗ No downloadable documents

---

### 6.5 Mission & Vision

**Layout**
Split section (2 columns on desktop).

**Vision**

* Industry leadership
* Innovation
* Trust-based partnerships

**Mission**

* Accuracy
* Ethics
* Confidentiality
* Client-focused service

---

### 6.6 Contact Page

**Contact Information**

* Address
* Phone number
* Email
* Business hours

**Contact Form**

* Name (required)
* Company
* Email (required)
* Phone
* Message (required)

**Form Behavior**

* Client-side validation
* Serverless form handling
* Email delivery
* Success / error feedback

---

## 7. Functional Requirements

### Required

* Fully responsive layout
* Static content pages
* SEO-friendly semantic HTML
* Contact form submission
* Click-to-call and click-to-email

### Optional

* WhatsApp contact link
* Subtle scroll animations

---

## 8. Non-Functional Requirements

* Page load < 3 seconds
* Image optimization & lazy loading
* High contrast readability
* WCAG AA color contrast
* Secure form handling
* No heavy animations

---

## 9. Design System

### 9.1 Typography

**Headlines (Serif – Authority)**

* Playfair Display
  *or*
* Cormorant Garamond

Usage:

* Hero headline
* Section headings

**Body Text (Sans-Serif – Clarity)**

* Montserrat
  *or*
* DM Sans

Usage:

* Paragraphs
* Navigation
* Forms

**Accent Styling**

* Uppercase labels
* Letter-spacing: +4% to +8%

---

### 9.2 Color Palette

| Role                   | Color      | Hex       |
| ---------------------- | ---------- | --------- |
| Primary Accent         | Rich Gold  | `#C9A227` |
| Secondary Accent       | Muted Gold | `#8B7021` |
| Dark Background        | Deep Black | `#0A0A0A` |
| Light Background       | Cream      | `#F5F3EE` |
| Primary Text (Dark BG) | Off-White  | `#F2F2F2` |
| Text (Light BG)        | Charcoal   | `#2B2B2B` |

Design intent: **Luxury × Scientific Precision**

---

## 10. Technology Stack (Final)

### Frontend

* **Next.js**
* **Tailwind CSS**
* **Framer Motion** (minimal use)

### Backend

* Serverless functions (contact form)
* Email service (Resend / SendGrid)

### Hosting & Deployment

* **Vercel**
* Automatic CI/CD via Git

---

## 11. User Flow (Stack Flow)

1. User lands on Home
2. Sees brand, credibility, clarity
3. Scrolls through Services & Standards
4. Confidence established
5. Clicks **Contact Us**
6. Submits inquiry

---

## 12. Final Constraints (Locked)

✔ English only
✔ Static content only
✔ No CMS
✔ No certifications logos
✔ No user accounts
✔ Vercel deployment

