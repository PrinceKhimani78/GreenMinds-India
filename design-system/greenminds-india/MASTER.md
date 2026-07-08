# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Greenminds India
**Generated:** 2026-07-06 20:53:32
**Category:** Sustainable Energy / Climate Tech

---

## Global Rules

### Color Palette

| Role | Hex | CSS Variable |
|------|-----|--------------|
| Primary | `#064E3B` | `--color-primary` |
| On Primary | `#FFFFFF` | `--color-on-primary` |
| Secondary | `#047857` | `--color-secondary` |
| Accent/CTA | `#D97706` | `--color-accent` |
| Background | `#F2F8F5` | `--color-background` |
| Foreground | `#061D15` | `--color-foreground` |
| Muted | `#E2ECE7` | `--color-muted` |
| Border | `#C2DFD4` | `--color-border` |
| Destructive | `#DC2626` | `--color-destructive` |
| Ring | `#047857` | `--color-ring` |

**Color Notes:** Organic biophilic forest green and soft orange accents on a crisp white/light mint background.

### Typography

- **Heading Font:** Outfit
- **Body Font:** Inter
- **Mood:** Clean, organic, professional, trustworthy, sustainability-focused, elegant
- **Google Fonts:** [Outfit + Inter](https://fonts.google.com/share?selection.family=Inter:wght@400;500;600|Outfit:wght@600;700;800)

**CSS Import:**
```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Outfit:wght@600;700;800&display=swap');
```

### Spacing Variables

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` / `0.25rem` | Tight gaps |
| `--space-sm` | `8px` / `0.5rem` | Icon gaps, inline spacing |
| `--space-md` | `16px` / `1rem` | Standard padding |
| `--space-lg` | `24px` / `1.5rem` | Section padding |
| `--space-xl` | `32px` / `2rem` | Large gaps |
| `--space-2xl` | `48px` / `3rem` | Section margins |
| `--space-3xl` | `64px` / `4rem` | Hero padding |

### Shadow Depths

| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` | Subtle lift |
| `--shadow-md` | `0 4px 6px rgba(0,0,0,0.1)` | Cards, buttons |
| `--shadow-lg` | `0 10px 15px rgba(0,0,0,0.1)` | Modals, dropdowns |
| `--shadow-xl` | `0 20px 25px rgba(0,0,0,0.15)` | Hero images, featured cards |

---

### Buttons

```css
/* Primary Button */
.btn-primary {
  background: var(--color-accent);
  color: white;
  padding: 12px 24px;
  border-radius: 9999px; /* Pill-shaped for organic flow */
  font-weight: 600;
  transition: transform 160ms ease-out, background-color 200ms ease;
  cursor: pointer;
}

.btn-primary:hover {
  background: #c26a05; /* Slightly darker orange */
}

.btn-primary:active {
  transform: scale(0.97); /* Emil Kowalski's active press standard */
}

/* Secondary Button */
.btn-secondary {
  background: transparent;
  color: var(--color-primary);
  border: 2px solid var(--color-primary);
  padding: 10px 24px;
  border-radius: 9999px;
  font-weight: 600;
  transition: transform 160ms ease-out, background-color 200ms ease, color 200ms ease;
  cursor: pointer;
}

.btn-secondary:hover {
  background: var(--color-primary);
  color: white;
}

.btn-secondary:active {
  transform: scale(0.97);
}
```

### Cards

```css
.card {
  background: #FFFFFF;
  border: 1px solid var(--color-border);
  border-radius: 16px; /* Smooth rounded corners */
  padding: 24px;
  box-shadow: 0 4px 20px rgba(6, 78, 59, 0.04);
  transition: transform 200ms cubic-bezier(0.23, 1, 0.32, 1), box-shadow 200ms cubic-bezier(0.23, 1, 0.32, 1);
  cursor: pointer;
}

.card:hover {
  box-shadow: 0 10px 30px rgba(6, 78, 59, 0.08);
  transform: translateY(-2px);
}

.card:active {
  transform: scale(0.98);
}
```

### Inputs

```css
.input {
  padding: 12px 16px;
  border: 1px solid var(--color-border);
  border-radius: 12px;
  font-size: 16px;
  transition: border-color 200ms ease, box-shadow 200ms ease;
  background: #FFFFFF;
  color: var(--color-foreground);
}

.input:focus {
  border-color: var(--color-primary);
  outline: none;
  box-shadow: 0 0 0 3px rgba(6, 78, 59, 0.15);
}
```

### Modals

```css
.modal-overlay {
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
}

.modal {
  background: white;
  border-radius: 16px;
  padding: 32px;
  box-shadow: var(--shadow-xl);
  max-width: 500px;
  width: 90%;
}
```

---

## Style Guidelines

**Style:** Organic Biophilic

**Keywords:** Nature, organic shapes, green, sustainable, rounded, flowing, wellness, earthy, natural textures

**Best For:** Wellness apps, sustainability brands, eco products, health apps, meditation, organic food brands

**Key Effects:** Rounded corners (16-24px), organic curves (border-radius variations), natural shadows, flowing SVG shapes

### Page Pattern

**Pattern Name:** Data + Trust

- **CTA Placement:** Above fold
- **Section Order:** Hero > Features > CTA

---

## Anti-Patterns (Do NOT Use)

- ❌ Greenwashing
- ❌ No real data

### Additional Forbidden Patterns

- ❌ **Emojis as icons** — Use SVG icons (Heroicons, Lucide, Simple Icons)
- ❌ **Missing cursor:pointer** — All clickable elements must have cursor:pointer
- ❌ **Layout-shifting hovers** — Avoid scale transforms that shift layout
- ❌ **Low contrast text** — Maintain 4.5:1 minimum contrast ratio
- ❌ **Instant state changes** — Always use transitions (150-300ms)
- ❌ **Invisible focus states** — Focus states must be visible for a11y

---

## Pre-Delivery Checklist

Before delivering any UI code, verify:

- [ ] No emojis used as icons (use SVG instead)
- [ ] All icons from consistent icon set (Heroicons/Lucide)
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth transitions (150-300ms)
- [ ] Light mode: text contrast 4.5:1 minimum
- [ ] Focus states visible for keyboard navigation
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] No content hidden behind fixed navbars
- [ ] No horizontal scroll on mobile
