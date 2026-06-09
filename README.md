# Jurni Shop Theme Builder

## Overview

A single-page shop theme builder inspired by the shadcn/ui Create experience. Users can configure colors, fonts, radius, and menu styling while seeing a live e-commerce preview update in real time.

## Tech Stack

- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Google Fonts API
- Vite

## How to Run Locally

```bash
npm install
cp .env.example .env
npm run dev
```

Add your Google Fonts API key:

```txt
VITE_GOOGLE_FONTS_API_KEY=your_key_here
```

The app includes fallback fonts if the key is missing or the request fails.

## Available Scripts

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

## Deploy to GitHub Pages

This repository includes a GitHub Actions workflow at `.github/workflows/deploy.yml`.
It builds the Vite app and publishes the generated `dist` directory to GitHub Pages.

To enable deployment:

1. Push this repository to GitHub.
2. In GitHub, open the repository settings.
3. Go to **Pages**.
4. Under **Build and deployment**, set **Source** to **GitHub Actions**.
5. Push to `master` or `main`, or manually run **Deploy to GitHub Pages** from the **Actions** tab.

After the workflow finishes, the published URL is shown in the workflow summary and in the
repository's **Settings > Pages** page.

## Shareable Theme URL

The theme is stored in URL query parameters. On initial page load, the app parses and validates those parameters. Invalid values fall back to defaults. On every theme change, the URL is updated with `history.replaceState`, so users can copy the current URL and reopen the exact same theme.

Query parameters were chosen over `localStorage` because they are transparent and shareable. Values are validated to avoid broken state from malformed URLs, and the app does not need a backend because the full theme state is encoded in the URL.

Example:

```txt
?base=slate&theme=rose&heading=Playfair%20Display&body=Inter&radius=medium&menu=dark&accent=pill
```

## Feature: Theme Export Panel

The added product feature is an **Export theme** panel. After a user finishes tuning the storefront theme, they can open the panel and copy the current theme as CSS variables or JSON.

### What user problem does it solve?

After users create a theme, they need a practical way to use it outside the builder. A shareable URL helps with review and collaboration, but it does not give a developer or designer anything they can directly apply in another project. Exportable tokens make the theme actionable: the user can copy the generated CSS variables into a storefront stylesheet, or copy the JSON shape for handoff, storage, or integration work.

### Why did I choose this over other ideas?

I chose this because it supports the main workflow directly: create, preview, share, and then apply the theme. Other ideas, like saved theme galleries, authentication, publishing, or full Tailwind config generation, would add a lot of scope without improving the core assignment as much. The export panel stays close to the user's immediate need and demonstrates how the builder could fit into a real design-to-development workflow.

### What tradeoffs did I make in the implementation?

I exported CSS variables and JSON instead of generating a complete Tailwind configuration or a full storefront theme package. That keeps the feature simple, reliable, and useful within the assignment timeframe. The tradeoff is that users still need to decide where to paste or consume the tokens, but the output is framework-friendly and easy to adapt.

Implementation notes:

- The export panel uses the same derived CSS variables as the live preview, so the copied CSS matches what the user sees.
- The JSON export preserves the typed theme configuration, including colors, fonts, radius, menu color, and menu accent.
- Copy feedback is handled locally with a small copied state rather than adding a notification system.

## Implementation Notes

The builder keeps theme state in a typed `ShopTheme` object. Theme maps live in `src/lib/theme-config.ts`, URL parsing and serialization live in `src/lib/theme-url.ts`, and Google Fonts loading lives in `src/lib/fonts.ts`.

The preview receives the active theme and applies derived CSS variables at the preview root, so colors, radius, menu styling, and typography update immediately without dynamic Tailwind class generation.
