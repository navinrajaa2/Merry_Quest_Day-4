# Sprouts and Lands — Official Promotional Website

> *"A little sprout. A world of wonder."*

**Live Site:** [codite-merry-quest.vercel.app](https://codite-merry-quest.vercel.app/)

An interactive, handcrafted pixel-art promotional website for **Sprouts and Lands**, a cozy single-player adventure developed by **Mosslight Studio**.

---

## Game Overview

- **Title:** Sprouts and Lands
- **Developer:** Mosslight Studio
- **Genre:** Cozy Pixel-Art Adventure
- **Release Date:** 24 February 2027 at 3:30 PM IST (`Asia/Kolkata`)
- **Platforms:** Steam & Epic Games Store
- **Price:** Free
- **Mode:** Single Player

---

## Features Implemented

- **Responsive Navigation (`Navbar.jsx`)**: Sticky navigation bar with official logo, section links, Collection Book counter badge, Pre-book CTA, and mobile drawer menu.
- **Layered Hero (`Hero.jsx`)**: Full-bleed promotional artwork (`Frame 1.png`) with subtle pointer parallax, drifting pixel clouds, floating leaves, fireflies, hover-reactive pixel flowers (`PixelFlora.jsx`), and primary CTAs.
- **Editorial About & Feature Spreads (`About.jsx`, `Features.jsx`)**: Storybook-style overview pairing official promotional and environment illustrations.
- **Interactive Companion Showcase (`Characters.jsx`)**: Switch between all five companions (**Lily / Pink**, **Bob / Light Blue**, **Bat / Black**, **Honey / Yellow**, **Twinkle / Rainbow**), toggle **Front**, **Side**, and **Walking** official sprite poses, trigger character-specific reactions and speech bubbles, and persist companion preferences in `localStorage`.
- **Interactive Overworld Map & Collectibles (`Worlds.jsx`, `CollectionBook.jsx`)**: Explore all four official environments on a connected pixel-art trail with discovery badges, clickable landmark hotspots, 8 hidden website collectibles, and a Meadow Collection Book modal.
- **The Little Garden (`LittleGarden.jsx`)**: A 5-stage virtual growing experience (*Empty Soil → Planted Seed → Small Sprout → Growing Plant → Magical Flower*) with animated water droplets, sequence validation, reset support, and `localStorage` persistence.
- **Illustrated Storybook (`Storybook.jsx`)**: Five-scene two-page storybook spread pairing official artwork and companion cameos with button and keyboard navigation.
- **Gameplay Gallery & Lightbox (`Gallery.jsx`)**: Four portrait mobile gameplay screenshots (`756×1344`) with an accessible lightbox (`Escape`, `ArrowLeft`, `ArrowRight`, fullscreen toggle).
- **Simulated Pre-Booking & Lookup (`BookingForm.jsx`, `BookingLookup.jsx`, `BookingTicket.jsx`)**: Client-side validation, duplicate-submission guard, `crypto.randomUUID()` generation of `SAL-2027-XXXXXX` booking IDs, copy-to-clipboard button, notched pixel-art digital ticket, `localStorage` persistence, and booking ID lookup.
- **Release Countdown (`Countdown.jsx`)**: Live timezone-aware countdown anchored to `2027-02-24T15:30:00+05:30` (`Asia/Kolkata`) alongside the official 8-item release specification board.

---

## Tech Stack

- **React 18** (`react`, `react-dom`)
- **Vite 6** (`vite`, `@vitejs/plugin-react`)
- **Lucide React** (`lucide-react`)
- **Vanilla CSS** (`src/styles/global.css`) with local `@font-face` fonts (`Minecraft.ttf`, `DMSerifText-Regular.ttf`, `DMSerifText-Italic.ttf`)
- **Browser `localStorage`** for client-side persistence (no backend or external APIs)

---

## Project Structure

```text
├── public/
│   └── fonts/                  # Minecraft & DM Serif Text (.ttf)
├── src/
│   ├── assets/
│   │   ├── characters/         # Sliced front, side, and walk sprites (5 companions)
│   │   ├── environments/       # Official environment illustrations (01–04)
│   │   ├── gameplay/           # Official gameplay screenshots (01–04)
│   │   ├── logo/               # Official GAME_LOGO.png
│   │   └── promo/              # Promotional frames (1–4)
│   ├── components/             # Modular React UI sections & modals
│   ├── data/                   # Separated content modules (characters, worlds, etc.)
│   ├── hooks/                  # Scroll reveal hook (useScrollReveal.js)
│   ├── styles/                 # Design tokens, animations, and responsive CSS
│   ├── utils/                  # bookingStorage.js & worldProgressStorage.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## Getting Started

### Prerequisites
- **Node.js** (v18+ recommended) and **npm**

### Install & Run

```bash
npm install
npm run dev
```

*(On Windows PowerShell if `npm.ps1` script execution is restricted, use `npm.cmd` instead of `npm`.)*

### Build & Preview Production Bundle

```bash
npm run build
npm run preview
```

---

## Notes

- Pre-booking, The Little Garden, Hidden Collectibles, and companion preferences are frontend-only browser experiences stored in `localStorage`.
- Respects `prefers-reduced-motion` accessibility preferences across animations and parallax effects.
