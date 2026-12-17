# TradeCrest Trading Academy — Frontend

Informational web application for **TradeCrest Trading Academy**, located in **Thodupuzha, Kerala, 685608**.

> **Current Status:** Static informational website only. No online courses or online enrollments are active yet. The codebase is structured with Clean Architecture so a future **Node.js + Express + MongoDB** backend can be connected without rewriting UI components.

## Tech Stack

- **React 18** (JavaScript / JSX)
- **Vite** (Development server & production bundler)
- **React Router DOM** (Client-side routing)
- **Lucide React** (Icons)
- **CSS Custom Properties** (`src/styles/tokens.css` & co-located feature stylesheets)

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Key Pages

- `/` — Academy Overview, Learning Pillars, Foundational Courses, Roadmap, Thodupuzha Campus & FAQs
- `/courses` — Full catalog of 8 basic trading courses with category filtering, search, and syllabus modal
- `/about` — Teaching philosophy, classroom facilities in Thodupuzha, and online portal status
- `/contact` — Thodupuzha, Kerala (685608) address, office hours, and static-mode inquiry preview

See [ARCHITECTURE.md](./ARCHITECTURE.md) for a complete walkthrough of how the layers fit together.
