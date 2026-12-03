# Team Theme & Global JS Guide

Use this reference across **all pages** (Landing Page + the 3+ additional pages) so Light & Dark mode, fonts, and global navigation work consistently everywhere.

> **Golden Rule:** Never hardcode `#hex`, `rgb()`, `rgba()`, or `hsl()` colors in your page CSS or HTML. Always use `var(--...)` from `css/theme.css`.

---

## 1. Required `<head>` Setup (Copy into Every HTML Page)

Load the stylesheets and scripts in this **exact order** (notice `theme.js` has **no `defer`** so the theme applies before first paint with zero flicker):

```html
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Page Title</title>

  <!-- Global Theme & Base Styles -->
  <link rel="stylesheet" href="css/theme.css" />
  <link rel="stylesheet" href="css/base.css" />
  <!-- Your page-specific CSS goes after base.css -->
  <link rel="stylesheet" href="css/your-page.css" />

  <!-- Theme Engine (runs synchronously to prevent Light/Dark flash) -->
  <script src="js/theme.js"></script>
  <!-- Global Interactions (menu, active nav, smooth scroll, reveal) -->
  <script src="js/main.js" defer></script>
</head>
```

---

## 2. CSS Variables Reference (`css/theme.css`)

### Backgrounds & Surfaces
| Variable | Light (`:root`) | Dark (`[data-theme="dark"]`) | Where to Use |
| :--- | :--- | :--- | :--- |
| `--bg-primary` | `#F7F7F7` | `#23262D` | Main page background (`body`) |
| `--bg-surface` | `rgba(120, 120, 120, 0.09)` | `rgba(255, 255, 255, 0.09)` | FAQ items, subtle inputs, secondary boxes |
| `--bg-card` | `rgba(29, 29, 29, 0.03)` | `rgba(255, 255, 255, 0.24)` | Testimonial cards, feature/listing cards |
| `--bg-cta-banner` | `rgba(29, 29, 29, 0.10)` | `rgba(255, 255, 255, 0.10)` | Call-to-action banner container |
| `--bg-surface-dark` | `#393C42` | `#393C42` | Dark amenity/highlight blocks |
| `--bg-navbar-scrolled` | `rgba(247, 247, 247, 0.94)` | `rgba(35, 38, 45, 0.94)` | Sticky navbar background when scrolled |
| `--bg-footer-top` | `#FFFFFF` | `#FFFFFF` | Top section of footer |
| `--bg-footer-bottom` | `#23262D` | `#23262D` | Copyright bar at bottom of footer |

### Text Colors
| Variable | Light (`:root`) | Dark (`[data-theme="dark"]`) | Where to Use |
| :--- | :--- | :--- | :--- |
| `--text-primary` | `#1D1D1D` | `#FFFFFF` | Main body copy, titles, primary labels |
| `--text-heading` | `#2C2C2C` | `#FFFFFF` | Section headings & stat numbers |
| `--text-secondary` | `#393C42` | `#ECECEC` | Supporting paragraphs & card descriptions |
| `--text-body-soft` | `#1D1D1D` | `#F5F5F5` | About-us / long-form narrative text |
| `--text-muted` | `#B6B6B6` | `#B6B6B6` | FAQ answers, helper text |
| `--text-caption` | `#9E9D9D` | `#9E9D9D` | Captions & metadata |
| `--text-placeholder` | `rgba(29, 29, 29, 0.56)` | `rgba(255, 255, 255, 0.56)` | Form input placeholders |
| `--text-on-image` | `#FFFFFF` | `#FFFFFF` | Hero text & text over photos |
| `--text-footer` | `#393C42` | `#393C42` | Footer links & logo on `--bg-footer-top` |
| `--text-footer-muted` | `#CFCFCF` | `#CFCFCF` | Footer copyright text on `--bg-footer-bottom` |

### Brand Accents, Buttons & Status
| Variable | Light (`:root`) | Dark (`[data-theme="dark"]`) | Where to Use |
| :--- | :--- | :--- | :--- |
| `--accent-primary` | `#FFA600` | `#FFA600` | Section eyebrow labels, active nav links |
| `--accent-icon` | `#FEA500` | `#FEA500` | Stars, badges, accent icons |
| `--accent-gold` | `#FFC964` | `#FFC964` | Experience badge border (`35 Years`) |
| `--btn-primary-bg` | `#1D1D1D` | `#FFFFFF` | Primary solid CTA button background |
| `--btn-primary-text` | `#FFFFFF` | `#000000` | Primary solid CTA button text |
| `--btn-primary-hover` | `#393C42` | `#ECECEC` | Primary button hover state |
| `--btn-hero-bg` | `#FFFFFF` | `#FFFFFF` | Hero `Book Now` button background |
| `--btn-hero-text` | `#23262D` | `#23262D` | Hero `Book Now` button text |
| `--color-success` | `#34A853` | `#34A853` | Form success alerts (extra pages) |
| `--color-warning` | `#FBBC05` | `#FBBC05` | Warning badges (extra pages) |
| `--color-error` | `#EA4335` | `#EA4335` | Validation errors (extra pages) |
| `--color-info` | `#4285F4` | `#4285F4` | Info states (extra pages) |

### Borders, Overlays & Shadows
| Variable | Light (`:root`) | Dark (`[data-theme="dark"]`) | Where to Use |
| :--- | :--- | :--- | :--- |
| `--border-color` | `#1D1D1D` | `#EAEAEA` | Card outlines, button borders |
| `--border-subtle` | `rgba(29, 29, 29, 0.12)` | `rgba(255, 255, 255, 0.14)` | Hairline dividers |
| `--border-navbar` | `rgba(255, 255, 255, 0.14)` | `rgba(255, 255, 255, 0.14)` | Hero navbar bottom line |
| `--border-avatar` | `#1D1D1D` | `#F0F0F0` | Testimonial avatar ring |
| `--border-focus` | `#FFA600` | `#FFA600` | Keyboard `:focus-visible` outline |
| `--dot-active` | `#1D1D1D` | `#FFFFFF` | Active carousel indicator |
| `--dot-inactive` | `rgba(29, 29, 29, 0.21)` | `rgba(255, 255, 255, 0.21)` | Inactive carousel dots |
| `--overlay-hero` | Linear black fade | Linear black fade | Hero background gradient overlay |
| `--overlay-hero-radial` | Radial vignette | Radial vignette | Hero text-backing scrim |
| `--overlay-image-light` | `rgba(0, 0, 0, 0.20)` | `rgba(0, 0, 0, 0.20)` | Subtle photo overlay |
| `--overlay-image-medium` | `rgba(0, 0, 0, 0.38)` | `rgba(0, 0, 0, 0.38)` | Medium photo overlay |
| `--overlay-image-strong` | `rgba(0, 0, 0, 0.58)` | `rgba(0, 0, 0, 0.58)` | Dark photo overlay |
| `--shadow-card` | `0 8px 8px rgba(0, 0, 0, 0.08)` | `0 8px 8px rgba(0, 0, 0, 0.08)` | Card elevation |
| `--shadow-navbar` | `0 4px 16px rgba(0, 0, 0, 0.08)` | `0 4px 16px rgba(0, 0, 0, 0.35)` | Scrolled navbar shadow |

### Typography, Layout & Radii
- **Fonts:** `--font-heading` (`'Roslindale', 'Playfair Display', Georgia, serif`), `--font-body` (`'Manrope'`), `--font-eyebrow` (`'Raleway'`), `--font-nav` (`'EB Garamond'`), `--font-logo` (`'Playfair Display SC'`), `--font-stat-label` (`'Old Standard TT'`).
  - *Note:* Figma uses commercial `Roslindale Deck Narrow Bold` for display headings; `Playfair Display` (weight 700) is loaded from Google Fonts as the matching serif fallback.
- **Figma Landing Frame Dimensions:** `--page-width: 1280px`, `--page-height: 4888px`, `--container-max: 1140px`, `--container-padding: 24px`, `--hero-height: 785px`, `--footer-height: 276px`, `--navbar-height: 84px`.
- **Radii:** `--radius-xs: 1px`, `--radius-sm: 6px`, `--radius-md: 10px`, `--radius-lg: 22px`, `--radius-pill: 9999px`.

---

## 3. Required HTML Hooks for Global JS

Add these classes / `data-*` attributes to your markup so `theme.js` and `main.js` work automatically:

- **Theme toggle button:** `<button type="button" data-theme-toggle aria-pressed="false">` (optional child `<span data-theme-label>Dark Mode</span>` updates automatically).
- **Navbar wrapper:** `<header data-navbar>` (gets `.is-scrolled` automatically on scroll).
- **Mobile hamburger button:** `<button type="button" data-nav-toggle aria-expanded="false" aria-controls="main-nav">`.
- **Nav menu container:** `<nav id="main-nav" data-nav-menu>` (gets `.is-open` on mobile toggle).
- **Nav links:** `<a href="about.html" class="nav-link">` (gets `.active` automatically for current page or `#section` scroll-spy).
- **Scroll reveal elements:** `<section data-reveal>` or `<div data-reveal data-reveal-delay="120">` (gets `.is-visible` once scrolled into view).

---

## 4. Team Color Audit Command

Before merging your branch, run this PowerShell command from the project root to verify **zero hardcoded colors** exist outside `css/theme.css`:

```powershell
Get-ChildItem -Recurse -Include *.css,*.html |
  Where-Object { $_.Name -ne 'theme.css' } |
  Select-String -Pattern '#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\('
```
