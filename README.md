# GlobeTrotter

**Empowering Personalized Travel Planning**

GlobeTrotter is a personalized, intelligent, and collaborative platform for planning multi-city travel. It lets users design itineraries, manage stops and activities, estimate budgets, visualize timelines, and share trip plans with a community.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Folder Structure](#folder-structure)
- [Route Structure](#route-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Implementation Roadmap](#implementation-roadmap)

---

## Overview

GlobeTrotter aims to simplify the complexity of planning multi-city travel by providing:

- Multi-city itinerary creation with dates, activities, and budgets
- City and activity discovery through search
- Automatic cost breakdowns and visual budget summaries
- Calendar/timeline visualization of trips
- Public/shareable trip itineraries
- A relational data model for users, trips, stops, activities, and expenses

## Features

| # | Screen | Purpose |
|---|--------|---------|
| 1 | Login / Signup | Authenticate users to manage personal travel plans |
| 2 | Dashboard / Home | Central hub for recent trips, recommendations, and quick actions |
| 3 | Create Trip | Start a new trip with name, dates, description, cover photo |
| 4 | My Trips | List and manage existing trips |
| 5 | Itinerary Builder | Add cities, dates, and activities to construct a day-wise plan |
| 6 | Itinerary View | Review the full trip plan (timeline or grouped by city) |
| 7 | City Search | Discover and add cities to a trip |
| 8 | Activity Search | Discover and add activities, filterable by type/cost/duration |
| 9 | Budget & Cost Breakdown | View estimated total cost and category breakdowns |
| 10 | Calendar / Timeline | Calendar-based visualization with drag-to-reorder |
| 11 | Shared/Public Itinerary | Public, read-only, shareable version of a trip |
| 12 | Profile / Settings | Manage account info, preferences, saved destinations |
| 13 | Admin / Analytics (optional) | Track platform usage, popular cities/activities, user trends |

## Tech Stack

**Frontend**
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui
- React Hook Form + Zod
- TanStack Query
- dnd-kit (drag-and-drop reordering)

**Backend**
- Next.js API Routes / Server Actions
- Prisma ORM
- PostgreSQL

**Authentication**
- Auth.js (NextAuth)
- bcrypt

**Travel & Maps**
- Google Maps Platform
- Google Places API
- Geocoding API

**File & Image Storage**
- Cloudinary

**Charts & Visualization**
- Recharts
- FullCalendar

**Deployment & Infrastructure**
- Vercel
- Neon / Supabase PostgreSQL
- Cloudinary

**Development & Code Quality**
- Git + GitHub
- ESLint
- Prettier
- Postman / Bruno

> **Note:** This is a lean, hackathon/MVP-friendly stack. No separate Express backend, Redux, MongoDB, or microservices — Next.js handles the full application and backend layer, with PostgreSQL + Prisma as the relational data layer.

## Architecture

```
Next.js App Router
 │
 ├── Server Components
 ├── Client Components
 ├── Server Actions
 └── Route Handlers
 │
 ↓
 Prisma
 │
 ↓
 PostgreSQL
```

The application has three major route areas: **Authentication**, **User Application**, and **Admin**.

## Folder Structure

```
globetrotter/
│
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   └── register/
│   │
│   ├── (dashboard)/
│   │   ├── layout.tsx
│   │   ├── dashboard/
│   │   ├── trips/
│   │   │   ├── page.tsx
│   │   │   ├── new/
│   │   │   └── [tripId]/
│   │   │       ├── page.tsx
│   │   │       ├── builder/
│   │   │       ├── itinerary/
│   │   │       └── calendar/
│   │   ├── search/
│   │   ├── profile/
│   │   └── community/
│   │
│   ├── shared/
│   │   └── [shareId]/
│   │
│   ├── admin/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   ├── api/
│   │   ├── auth/
│   │   ├── trips/
│   │   ├── destinations/
│   │   ├── activities/
│   │   └── community/
│   │
│   ├── layout.tsx
│   └── globals.css
│
├── components/
│   ├── ui/
│   ├── layout/
│   ├── auth/
│   ├── dashboard/
│   ├── trips/
│   ├── search/
│   ├── profile/
│   ├── community/
│   └── admin/
│
├── actions/
├── lib/
│   ├── validations/
│   ├── auth.ts
│   ├── db.ts
│   ├── permissions.ts
│   └── utils.ts
│
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
│
├── types/
├── hooks/
├── public/
├── middleware.ts
│
├── .env
├── .env.example
├── package.json
├── tsconfig.json
├── next.config.ts
├── eslint.config.mjs
└── README.md
```

## Route Structure

| Screen | Route | Purpose |
|--------|-------|---------|
| Login | `/login` | User authentication |
| Registration | `/register` | Create account |
| Dashboard | `/dashboard` | User home |
| Create Trip | `/trips/new` | Create trip |
| Itinerary Builder | `/trips/[tripId]/builder` | Build trip sections |
| Trip Listing | `/trips` | View user's trips |
| Profile | `/profile` | Manage profile |
| Search | `/search` | Search destinations and activities |
| Itinerary + Budget | `/trips/[tripId]/itinerary` | View complete itinerary and expenses |
| Community | `/community` | Browse shared trips |
| Calendar | `/trips/[tripId]/calendar` | Calendar/timeline view |
| Admin Panel | `/admin` | Admin analytics |
| Shared Trip | `/shared/[shareId]` | Public read-only itinerary view |

### Access Model

```
Public
 ├── /login
 ├── /register
 ├── /community
 └── /shared/[shareId]

Authenticated User
 ├── /dashboard
 ├── /trips
 ├── /search
 ├── /profile
 └── /community

Admin
 └── /admin
```

## Getting Started

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env

# Generate Prisma client & run migrations
npx prisma generate
npx prisma migrate dev

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Environment Variables

Create a `.env` file based on `.env.example` with the following:

```env
DATABASE_URL=
NEXTAUTH_SECRET=
NEXTAUTH_URL=
GOOGLE_MAPS_API_KEY=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

## Implementation Roadmap

1. **Phase 1** — Login → Registration → Dashboard
2. **Phase 2** — Dashboard → Create Trip → Itinerary Builder
3. **Phase 3** — My Trips → Itinerary View → Calendar
4. **Phase 4** — City/Activity Search → Add to Trip → Itinerary Builder
5. **Phase 5** — Profile → Community → Public Shared Trip
6. **Phase 6** — Admin Dashboard (optional)

The Trip is the central domain object — once authentication and trip creation/builder flow are working, itinerary, budget, calendar, search, sharing, and community features all build on the same underlying data model.
