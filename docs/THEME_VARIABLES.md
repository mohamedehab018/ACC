# Shared page setup

Use the same theme and navigation files on each page. For pages inside `pages/`, add `../` before each path.

```html
<link rel="stylesheet" href="css/theme.css" />
<link rel="stylesheet" href="css/base.css" />
<link rel="stylesheet" href="css/your-page.css" />
<script src="js/theme.js"></script>
<script src="js/main.js" defer></script>
```

Load `theme.js` without `defer` so it applies the saved theme before the page renders. Keep `main.js` deferred.

## Theme colors

| Variable | Light | Dark | Use |
|---|---|---|---|
| `--bg-primary` | `#F7F7F7` | `#23262D` | Page and form backgrounds |
| `--bg-surface` | light grey tint | white tint | Inputs and secondary surfaces |
| `--text-primary` | `#1D1D1D` | `#FFFFFF` | Main text |
| `--text-heading` | `#2C2C2C` | `#FFFFFF` | Headings |
| `--text-secondary` | `#393C42` | `#ECECEC` | Supporting text |
| `--text-on-image` | `#FFFFFF` | `#FFFFFF` | Text over photos |
| `--accent-primary` | `#FFA600` | `#FFA600` | Highlights and active links |
| `--btn-primary-bg` | `#1D1D1D` | `#FFFFFF` | Solid buttons |
| `--btn-hero-bg` | `#FFFFFF` | `#FFC964` | Landing button |
| `--border-subtle` | dark hairline | light hairline | Dividers and fields |

Use these variables in page CSS so the theme toggle works consistently. Add new shared colors to `css/theme.css`.

## Page layout

The Figma landing frame is 1280 × 4888 px. The hero is 1280 × 785 px. Shared layout values are in `css/theme.css`.

The heading uses Playfair Display as a fallback for Roslindale. Body text uses Manrope; navigation uses EB Garamond.

## JavaScript hooks

Keep these attributes in the markup:

- `data-theme-toggle` on the theme button
- `data-navbar` on the header
- `data-nav-toggle` and `aria-controls="main-nav"` on the mobile menu button
- `id="main-nav"` and `data-nav-menu` on the navigation element
- `class="nav-link"` on navigation links
- `data-reveal` on elements that should appear as they enter view

The navbar snippet is in `snippets/navbar-snippet.html`. Use `.navbar--solid` on internal pages; the landing header stays transparent.
