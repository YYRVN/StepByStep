# Step by Step

**A community-powered accessibility map for Sarajevo.**

Step by Step helps anyone who uses a wheelchair, walker, or stroller — or who simply wants to avoid stairs — find out *before they go* whether a place is reachable. Check ramps, elevators, step-free entrances, accessible restrooms and parking, and trust the data because the community verifies it.

> **CS412 — Web Application Development · Group 54 · Final project (Fall 2026)**
> Built for Sarajevo's hills, historic streets, and everyone who navigates them.

## Why this matters

Sarajevo is a hilly city of older buildings, cobbled streets and lots of steps. For a wheelchair user, *"Is there a ramp?"* is not a small question — it decides whether the trip happens at all. Accessibility info is usually scattered and unreliable. Step by Step gathers it in one place and makes it trustworthy through community verification.

## Features

- **Browse & search** — filter locations by category, district and accessibility feature.
- **Interactive map** — Leaflet markers, color-coded by category.
- **Location details** — description, accessibility features, verification status.
- **Add a place** — a guided, validated form; your submission joins the map.
- **Community verification** — a place becomes *verified* once it collects enough confirmations from real visitors.
- **Reviews, saved places & requests** — your contributions and bookmarks persist in the browser.
- **Accessible by design** — semantic markup, keyboard navigation, clear labels and good contrast.

## Tech stack

| Layer | Choice |
| --- | --- |
| UI | React 19 |
| Build | Vite 6 |
| Styling | Tailwind CSS v4 |
| Map | Leaflet 1.9 |
| Routing | React Router 7 |
| Data | Seed JSON + `localStorage` (no backend) |

There is **no backend**. Seed data ships in `public/data/locations.json`, and everything a visitor adds is stored in the browser's `localStorage`, so the app is fully static and trivial to run.

## Getting started

Needs Node.js 18+ and npm.

```bash
npm install     # install dependencies
npm run dev     # dev server → http://localhost:5173
npm run build   # production build
npm run preview # preview the build
```

## How the data works

- **Seed data:** `public/data/locations.json` holds 24 surveyed Sarajevo locations. Entries with `source: "surveyed"` start **verified**; `source: "community"` start **unverified**.
- **Verification:** a location shows as *verified* when it has been surveyed **or** collects at least **2 confirmations** from users (`VERIFY_THRESHOLD = 2`). This is the crowd-sourced trust mechanism.
- **User data** lives in `localStorage` under:
  - `stepbystep.userLocations.v1` — places added by users
  - `stepbystep.saved.v1` — bookmarked places
  - `stepbystep.reviews.v1` — reviews
  - `stepbystep.requests.v1` — accessibility requests
  - `stepbystep.confirmations.v1` — confirmations used for verification

## Categories & features

- **Categories (9):** Cultural, Parks & Nature, Transport, Education, Healthcare, Shopping, Food & Drink, Government, Other.
- **Accessibility features (5):** Step-free entrance, Wheelchair ramp, Elevator, Accessible restroom, Accessible parking.

## Project structure

```text
StepByStep/
├── public/data/locations.json        # 24 seed locations
├── src/
│   ├── components/                   # Navbar, MapView, LocationCard, badges, Footer
│   ├── context/LocationContext.jsx   # state, data loading, localStorage
│   ├── pages/                        # Home, Browse, Add, LocationDetail, Profile, NotFound
│   ├── utils/                        # categories.js, validation.js
│   ├── App.jsx                       # routes
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Team

**CS412 · Group 54**

| Member | Focus |
| --- | --- |
| Dejan Sučić | Data · Map · Verification |
| Ozan Yavuz Kuyucak | Forms · Validation · Accessibility |
| Isa Tahlović | Browse · Filter · Search · Demo |

---

*Made for CS412 Web Application Development, Fall 2026.*