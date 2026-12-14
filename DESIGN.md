---
name: "Rana Stores Commerce System"
description: "An editorial, color-blocked retail design system for Rana Stores, blending trustworthy Indian electronics commerce with crisp architectural grids and festive warmth."
---

## Overview

Rana Stores is an Indian electronics and home appliances storefront built for clarity, trust, and seasonal excitement. Rather than relying on cramped marketplace clutter or noisy gradients, the system pairs warm paper grounds and crisp white product surfaces with confident, flat color blocks for Indian festival offers, bank discounts, and category spotlights. The personality is **dependable, energetic, and transparent**—giving urban Indian households fast spec comparisons (star ratings, wattage, inverter tech), clear ₹ pricing, and effortless checkout without visual fatigue.

## Colors

The palette pairs a deep, trustworthy **Electronics Navy** primary with a warm **Festive Saffron** secondary for Indian festival offers and primary calls to action, supported by **Cooling Teal** for energy-efficiency and verified delivery cues. Neutral surfaces use clean off-white and pure white product tiles with near-black ink so product photography and ratings stay legible.

- **Primary (`#002046` / `#1B365D`)**: Anchors the storefront header, navigation trust strip, and technical specification headers.
- **Secondary (`#A33E00` / `#FD6C1A`)**: Drives Indian festival offer banners, "Buy Now" / "Add to Cart" actions, and limited-time deal highlights.
- **Tertiary (`#002522` / `#003D38`)**: Signals 5-star energy savings, free installation, and verified stock availability.
- **Festive & Status Tokens**: `festival-gold` (`#FFB703`) and `festival-marigold` (`#FB8500`) power seasonal Diwali/Festive Dhamaka blocks with near-black ink (`#1A1B1E`) for crisp readability; `success` (`#15803D`) and `warning` (`#B45309`) carry order and stock states only.

```yaml
colors:
  festival-gold: "#FFB703"
  on-festival-gold: "#1A1B1E"
  festival-marigold: "#FB8500"
  on-festival-marigold: "#1A1B1E"
  success: "#15803D"
  on-success: "#FFFFFF"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  light:
    primary: "#002046"
    on-primary: "#FFFFFF"
    primary-container: "#1B365D"
    on-primary-container: "#FFFFFF"
    secondary: "#A33E00"
    on-secondary: "#FFFFFF"
    secondary-container: "#FD6C1A"
    on-secondary-container: "#1A1B1E"
    tertiary: "#002522"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#003D38"
    on-tertiary-container: "#FFFFFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FAF9FD"
    on-background: "#1A1B1E"
    surface: "#FAF9FD"
    surface-dim: "#DAD9DD"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F4F3F7"
    surface-container: "#EFEDF1"
    surface-container-high: "#E9E7EB"
    surface-container-highest: "#E3E2E6"
    on-surface: "#1A1B1E"
    surface-variant: "#E0E2EC"
    on-surface-variant: "#44474E"
    outline: "#74777F"
    outline-variant: "#C4C6CF"
    inverse-surface: "#2F3033"
    inverse-on-surface: "#F1F0F4"
    inverse-primary: "#AEC7F7"
  dark:
    primary: "#AEC7F7"
    on-primary: "#143057"
    primary-container: "#1B365D"
    on-primary-container: "#D6E3FF"
    secondary: "#FFB596"
    on-secondary: "#581E00"
    secondary-container: "#F26411"
    on-secondary-container: "#1A1B1E"
    tertiary: "#80D5CB"
    on-tertiary: "#003733"
    tertiary-container: "#003D38"
    on-tertiary-container: "#9CF2E8"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#121316"
    on-background: "#E3E2E6"
    surface: "#121316"
    surface-dim: "#121316"
    surface-bright: "#38393C"
    surface-container-lowest: "#0D0E11"
    surface-container-low: "#1A1B1E"
    surface-container: "#1E2022"
    surface-container-high: "#292A2D"
    surface-container-highest: "#343538"
    on-surface: "#E3E2E6"
    surface-variant: "#44474E"
    on-surface-variant: "#C4C6CF"
    outline: "#8E9099"
    outline-variant: "#44474E"
    inverse-surface: "#E3E2E6"
    inverse-on-surface: "#2F3033"
    inverse-primary: "#465F88"
```

## Typography

A three-font system balances bold retail impact with effortless catalog scanning:
- **Archivo** (`headline`): Strong, wide-stance grotesque for festival hero headlines, section titles, and product names.
- **Hanken Grotesk** (`body`): Clean, open-counter neo-grotesque for product descriptions, customer reviews, navigation links, and form labels.
- **Source Code Pro** (`mono`): Crisp monospace with tabular alignment for ₹ prices, EMI breakdowns, deal countdown timers, and wattage/tonnage specs.

```yaml
typography:
  display-lg:
    fontFamily: "Archivo"
    fontSize: 44px
    fontWeight: 800
    lineHeight: 48px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Archivo"
    fontSize: 30px
    fontWeight: 800
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Archivo"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Archivo"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Archivo"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Archivo"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: -0.15px
  title-md:
    fontFamily: "Hanken Grotesk"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Hanken Grotesk"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Hanken Grotesk"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Hanken Grotesk"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Hanken Grotesk"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 18px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Hanken Grotesk"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Hanken Grotesk"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.4px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
```

## Layout & Spacing

The storefront uses a **12-column responsive grid** capped at `1360px` on desktop with `24px` page margins and `16px`–`24px` gutters. Storefront sections alternate between full-bleed color-blocked promotional bands and structured 4-to-5 column product grids. Product Detail pages use a 50/50 split-screen (pinned left gallery, scrolling right purchase & review column) on desktop, stacking cleanly to single column on mobile. A strict `4px`/`8px` spatial grid governs all internal padding and section rhythm.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Depth is achieved through **flat tonal layering and crisp 1px hairline borders** (`outline-variant`) rather than drop shadows or glassmorphism. Promotional mosaic blocks sit flush edge-to-edge with zero shadows, while interactive product cards and checkout panels rest on `surface-container-lowest` (`#FFFFFF`) framed by a 1px border that darkens slightly on hover. Never use `backdrop-blur` or heavy ambient shadows.

## Shapes

Sharp, architectural geometry gives the storefront a modern, human-crafted Figma precision. Mosaic promo banners use square `0px` corners; product cards, inputs, and primary buttons use tight `2px`–`4px` corners; and compact status pills use `9999px` only for small filter/rating chips.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 4px
  md: 6px
  lg: 8px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp and immediate. Hovering a product tile or clicking a carousel arrow responds within `120ms` using `color` and `transform` only—no layout-shifting animations, no floating parallax, and no looping decorative pulses.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  carousel-slide:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  drawer-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice**: Helpful, direct, and grounded in real Indian retail specifics. Highlight exact wattage, star ratings, warranty years, and ₹ savings rather than vague marketing fluff.
- **Capitalisation**: Sentence case for product descriptions, reviews, and body copy; Title Case for category names and product titles; crisp uppercase (`label-sm`) reserved for festival offer eyebrows and bank discount tags.
- **Button & action labels**: Action-oriented verbs (`Add to Cart`, `Buy Now`, `Check Delivery`, `Apply Festive Coupon`, `Proceed to Checkout`).
- **Numbers & currency**: Always format Indian Rupees with the `₹` symbol and Indian comma grouping (`₹34,990`, `₹2,499`) using `tabular-nums`. Include MRP strikethrough and exact `% off` savings.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

