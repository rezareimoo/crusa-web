# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- `npm run dev` - Start development server with Turbopack (runs on [http://localhost:3000](http://localhost:3000))
- `npm run build` - Build the application for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint for code quality checks
- **IMPORTANT**: Never run the npm run dev command, the user will handle this

## Architecture

This is a Next.js 15.3.3 application using the App Router architecture with TypeScript and Tailwind CSS v4.

### Project Structure

- `src/app/` - Next.js App Router pages and layouts
- `src/app/layout.tsx` - Root layout with Geist font configuration
- `src/app/page.tsx` - Home page component
- `src/app/globals.css` - Global styles with Tailwind CSS
- `public/` - Static assets and images

### Key Technologies

- **Next.js 15.3.3** with App Router
- **React 19** 
- **TypeScript** with strict mode enabled
- **Tailwind CSS v4** for styling
- **Geist fonts** (sans and mono) from next/font/google
- **ESLint** with Next.js TypeScript configuration

### TypeScript Configuration

- Path alias `@/`* maps to `./src/`*
- Strict mode enabled with incremental compilation
- Next.js plugin included for optimal integration

## Project Details

This is the Computer Recyclers USA website recreation based on a provided screenshot.

### Assets

- `public/logo.png` - Main Computer Recyclers USA logo
- `public/bg1.png` - Hero section background image (building exterior)
- `public/r2-logo.png` - R2 certification logo for footer section
- `public/screenshot.png` - Original design reference

### Current Implementation

- **Smart Header**: Sticky header with smart shrinking animation on scroll, logo with certification badges (R2 v3, ISO 14001:2015, ISO 9001:2015, ISO 45001:2018)
- **Navigation**: Responsive navigation with smooth hover animations and underline effects, "SCHEDULE FREE PICKUP" CTA button
- **Hero Section**: Full-height hero with background image overlay, modern typography with gradient text effects, dual CTA buttons
- **Services Section**: Four-column grid showcasing actual services (Onsite Data Destruction, Free IT Equipment Pickup, Responsible Recycling, IT Equipment Leasing)
- **About Section**: Two-column layout with company highlights and certification showcase
- **Contact Section**: Dark-themed contact section with multiple contact methods and prominent CTA

### Interactive Features

- **Smart Header Animation**: Header and logo shrink smoothly when scrolling down (triggered after 100px scroll)
- **Smooth Scrolling**: Anchor navigation with smooth scroll behavior
- **Hover Effects**: Scale transforms, color transitions, and shadow effects on interactive elements
- **Responsive Certifications**: Certification badges adapt size and spacing based on scroll state

### Design Notes

- Modern professional design optimized for corporate clients
- Brand colors come from the logo (`public/logo2.png`): forest `#106838` and lime `#8BC441`. All tokens live in `src/app/globals.css` (`:root` + `@theme inline`); `tailwind.config.js` is not loaded by Tailwind v4.
  - `primary-green` / `brand-forest` `#106838` (hover `primary-green-dark` / `brand-forest-dark` `#0B4F2A`): buttons, links, H1 accent words, icons, focus ring.
  - `brand-lime` `#8BC441` (hover `brand-lime-dark` `#7CB236`): accent only. `brand-leaf` `#569A42`: decorative only (particles).
  - Surfaces: `surface-page` `#F6F7F2` (alternating sections), `surface-raised` white (cards), `surface-tint` `#E9F4DC` (icon tiles, soft panels), `surface-deep` `#0B2E1C` (contact section, footer, feature bands).
  - Text: `ink` `#14231A` (headings), `ink-muted` `#4B5B51` (body), `ink-subtle` `#5F6F64` (captions, minimum for any text), `ink-inverse-muted` `#A8C3B0` (secondary text on `surface-deep`). Borders: `line` `#DCE3D6`.
  - **Tailwind's `gray-*` scale is intentionally retinted** to sage-green neutrals in `globals.css` (same lightness steps as stock gray). `gray-*` classes are fine to use; they will not look blue-slate.
- Color usage rules:
  - On light surfaces, primary actions are forest with white text. On `surface-deep`, primary actions are lime with `text-surface-deep` text (7.08:1).
  - Lime is never text on white or light surfaces (2.09:1).
  - No large saturated green blocks. Big bands use `surface-deep` or `surface-tint`; solid forest is for buttons and small elements. Icon tiles and check bullets are `bg-surface-tint` with a `text-primary-green` icon.
  - All text must reach at least 4.5:1 contrast (3:1 for text 24px+ or 19px+ bold). No `text-gray-400` on light backgrounds; `text-xs` uses `text-gray-600` or darker.
  - Don't wrap whole paragraphs in `<strong>`; use it only for an inline phrase.
  - Use Tailwind v4 opacity syntax (`bg-black/75`), not v3 `bg-opacity-*` (it produces no CSS in v4).
- Custom CSS animations (fade-in, slide-up, pulse-gentle)
- Logo background handling with mix-blend-multiply for transparency
- Responsive design with mobile-first approach using Tailwind CSS v4
- Geist font family for modern typography