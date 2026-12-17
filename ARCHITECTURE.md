# Clean Architecture Guide

TradeCrest Frontend separates **configuration**, **data**, **services**, **hooks**, **shared UI**, and **domain features** so that:
1. Anyone reading the code can immediately find where things live.
2. Changes to one feature (or swapping static data for a MongoDB/Node.js backend) do not break existing pages or components.

## Folder Structure

```text
src/
├── config/          # Runtime flags, navigation links, and Thodupuzha academy info
├── data/            # Static data providers (courses, roadmap, campus highlights, FAQs)
├── services/        # Repository/API abstraction layer (switches static <-> REST API)
├── hooks/           # Reusable React state/data hooks (e.g., useCourses)
├── components/
│   ├── common/      # Pure UI primitives (Badge, SectionHeader, PageBanner, InfoBanner)
│   └── layout/      # App shell (Navbar, Footer, MainLayout)
├── features/        # Self-contained domain modules
│   ├── home/        # HeroSection, PillarsSection, LearningRoadmapSection, FaqSection
│   ├── courses/     # CourseCard, CourseFilterBar, CourseDetailModal, CoursesCatalog
│   ├── about/       # CampusSection
│   └── contact/     # LocationContactSection
├── pages/           # Thin route-level page composition
├── routes/          # AppRouter (central route table)
└── styles/          # Design tokens (tokens.css) and global base rules (global.css)
```

## How to Make Common Changes Safely

- **Update address, email, phone, or nav links:** Edit `src/config/academyInfo.js`.
- **Add, edit, or reorder basic courses:** Edit `src/data/coursesData.js`.
- **Change brand colors or spacing:** Edit CSS custom properties in `src/styles/tokens.css`.
- **Add a new page or feature:** Create a folder inside `src/features/<feature-name>/`, compose a page in `src/pages/`, and register it in `src/routes/AppRouter.jsx`.

## Connecting the Future Node.js + MongoDB Backend

All data reads and form submissions go through `src/services/` (`courseService.js` and `academyService.js`):

1. Copy `.env.example` to `.env`.
2. Set `VITE_DATA_SOURCE=api` and `VITE_API_BASE_URL=https://your-api-domain/api/v1`.
3. Ensure your Express/MongoDB endpoints return:
   - `GET /courses` — array matching the shape in `src/data/coursesData.js`
   - `GET /courses/:slug` — single course document
   - `POST /inquiries` — accepts `{ fullName, phone, interestedCourse, message }`

Because UI components only consume hooks/services, **zero UI components need to be rewritten** when transitioning from static mode to live MongoDB data.
