# Jaiswal Travels — Car Rental & Travel Service Website

A responsive, animated car rental and travel website for **Jaiswal Travels**, serving Newtown, Kolkata and nearby areas.

> **Travel Safe... Travel Happy...**  
> **Your Journey, Our Responsibility.**

## Features

- **Brand-First Design**: Deep navy (`#06245B` / `#031638`), royal blue (`#1458B8`), red (`#E5252A`), and golden yellow (`#FFC928`) aesthetic with clean solid-colour hero layout and smooth Framer Motion animations.
- **Vehicle Fleet Showcase**: Category filters and exact per-kilometre pricing for:
  - **Force Traveller** — 17 Seater (`₹50 / Km`)
  - **Scorpio-N** — 7 Seater (`₹27 / Km`)
  - **Innova Crysta** — 7 Seater (`₹25 / Km`)
  - **Hyundai Aura** — 5 Seater (`₹20 / Km`)
  - **Swift Dzire** — 5 Seater (`₹18 / Km`)
- **Uber-Style Map Pin Picker**: Interactive **Leaflet** + OpenStreetMap modal to search, GPS-locate, or drag-and-pin exact **Pickup** and **Drop** locations, with reverse-geocoded addresses and Google Maps pin links included in WhatsApp booking inquiries.
- **WhatsApp Booking Flow**: Form validation, vehicle/service pre-selection, capacity hints, and click-to-chat inquiry handoff to **`8081219950`**.
- **Services, Gallery & Contact**: Wedding & Functions, Family & Group Travel, Tour & Holiday Trips, Airport Pickup & Drop, Local & Outstation, asymmetric travel gallery with lightbox, clickable phone numbers (`8081219950`, `8420565497`), Newtown Kolkata map, and floating **Call Now** / **WhatsApp** buttons.

## Tech Stack

- React 19 + Vite 6
- Tailwind CSS v4
- Framer Motion
- Lucide React
- Leaflet + OpenStreetMap / Nominatim

## Getting Started

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Build production bundle into dist/
npm run preview  # Preview production build locally
```

## Configuration

Update business details, contact numbers, vehicle specifications, rates, services, and gallery items in `src/data/business.js`.
