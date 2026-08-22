# GlobeTrotter – Project Folder Structure, Routing & Navigation Documentation

## 1. Project Architecture

GlobeTrotter will be built using **Next.js with the App Router**, with a feature-oriented structure around the 12 screens shown in the Excalidraw wireframes and the functional requirements in the project specification.

The application should follow this high-level architecture:

**Next.js → UI/Components → Server Actions/API → Prisma → PostgreSQL**

The application will have three major route areas:

1. **Authentication**
   - Login
   - Registration

2. **User Application**
   - Dashboard
   - Create Trip
   - My Trips
   - Itinerary Builder
   - Profile
   - Search
   - Itinerary/Budget
   - Community
   - Calendar

3. **Admin**
   - Admin Analytics Dashboard

The specification requires users to create multi-city trips, manage stops and activities, calculate budgets, visualize itineraries, search destinations/activities, and share trips.

---

# 2. Recommended Root Folder Structure

```text
globetrotter/
│
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   │   └── page.tsx
│   │   │
│   │   └── register/
│   │       └── page.tsx
│   │
│   ├── (dashboard)/
│   │   ├── layout.tsx
│   │   │
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   │
│   │   ├── trips/
│   │   │   ├── page.tsx
│   │   │   │
│   │   │   ├── new/
│   │   │   │   └── page.tsx
│   │   │   │
│   │   │   └── [tripId]/
│   │   │       ├── page.tsx
│   │   │       ├── builder/
│   │   │       │   └── page.tsx
│   │   │       │
│   │   │       ├── itinerary/
│   │   │       │   └── page.tsx
│   │   │       │
│   │   │       └── calendar/
│   │   │           └── page.tsx
│   │   │
│   │   ├── search/
│   │   │   └── page.tsx
│   │   │
│   │   ├── profile/
│   │   │   └── page.tsx
│   │   │
│   │   └── community/
│   │       └── page.tsx
│   │
│   ├── admin/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   ├── shared/
│   │   └── [shareId]/
│   │       └── page.tsx
│   │
│   ├── api/
│   │   ├── auth/
│   │   │   └── [...nextauth]/
│   │   │       └── route.ts
│   │   │
│   │   ├── trips/
│   │   │   ├── route.ts
│   │   │   └── [tripId]/
│   │   │       └── route.ts
│   │   │
│   │   ├── destinations/
│   │   │   └── route.ts
│   │   │
│   │   ├── activities/
│   │   │   └── route.ts
│   │   │
│   │   └── community/
│   │       └── route.ts
│   │
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   └── not-found.tsx
│
├── components/
│   ├── ui/
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── dialog.tsx
│   │   ├── dropdown-menu.tsx
│   │   ├── card.tsx
│   │   ├── calendar.tsx
│   │   └── ...
│   │
│   ├── layout/
│   │   ├── navbar.tsx
│   │   ├── sidebar.tsx
│   │   ├── mobile-nav.tsx
│   │   └── page-header.tsx
│   │
│   ├── auth/
│   │   ├── login-form.tsx
│   │   ├── register-form.tsx
│   │   └── auth-card.tsx
│   │
│   ├── dashboard/
│   │   ├── hero-banner.tsx
│   │   ├── popular-destinations.tsx
│   │   ├── recent-trips.tsx
│   │   └── plan-trip-button.tsx
│   │
│   ├── trips/
│   │   ├── trip-card.tsx
│   │   ├── trip-list.tsx
│   │   ├── trip-form.tsx
│   │   ├── trip-section.tsx
│   │   ├── itinerary-builder.tsx
│   │   ├── itinerary-day.tsx
│   │   ├── activity-item.tsx
│   │   ├── budget-summary.tsx
│   │   └── trip-calendar.tsx
│   │
│   ├── search/
│   │   ├── search-bar.tsx
│   │   ├── search-filters.tsx
│   │   ├── destination-result.tsx
│   │   ├── activity-result.tsx
│   │   └── search-results.tsx
│   │
│   ├── profile/
│   │   ├── profile-header.tsx
│   │   ├── profile-form.tsx
│   │   └── preferred-trips.tsx
│   │
│   ├── community/
│   │   ├── community-feed.tsx
│   │   ├── community-post.tsx
│   │   └── share-trip-dialog.tsx
│   │
│   └── admin/
│       ├── admin-sidebar.tsx
│       ├── analytics-card.tsx
│       ├── users-chart.tsx
│       ├── trips-chart.tsx
│       └── activity-chart.tsx
│
├── actions/
│   ├── auth.actions.ts
│   ├── trip.actions.ts
│   ├── itinerary.actions.ts
│   ├── activity.actions.ts
│   ├── destination.actions.ts
│   ├── profile.actions.ts
│   └── community.actions.ts
│
├── lib/
│   ├── auth.ts
│   ├── db.ts
│   ├── validations/
│   │   ├── auth.schema.ts
│   │   ├── trip.schema.ts
│   │   ├── itinerary.schema.ts
│   │   └── profile.schema.ts
│   │
│   ├── utils.ts
│   ├── constants.ts
│   └── permissions.ts
│
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
│
├── types/
│   ├── auth.ts
│   ├── trip.ts
│   ├── itinerary.ts
│   ├── destination.ts
│   ├── activity.ts
│   └── user.ts
│
├── public/
│   ├── images/
│   ├── icons/
│   └── logos/
│
├── hooks/
│   ├── use-auth.ts
│   ├── use-trip.ts
│   ├── use-search.ts
│   └── use-debounce.ts
│
├── middleware.ts
│
├── .env
├── .env.example
├── .gitignore
├── next.config.ts
├── package.json
├── tsconfig.json
├── eslint.config.mjs
└── README.md
```

---

# 3. Route Structure

The final URL structure should be kept simple and predictable.

| Screen | Route | Purpose |
|---|---|---|
| Screen 1 – Login | `/login` | User authentication |
| Screen 2 – Registration | `/register` | Create account |
| Screen 3 – Main Landing/Dashboard | `/dashboard` | User home |
| Screen 4 – Create New Trip | `/trips/new` | Create trip |
| Screen 5 – Build Itinerary | `/trips/[tripId]/builder` | Build trip sections |
| Screen 6 – User Trip Listing | `/trips` | View user's trips |
| Screen 7 – User Profile | `/profile` | Manage profile |
| Screen 8 – Activity/City Search | `/search` | Search destinations and activities |
| Screen 9 – Itinerary + Budget | `/trips/[tripId]/itinerary` | View complete itinerary and expenses |
| Screen 10 – Community | `/community` | Browse shared trips |
| Screen 11 – Calendar | `/trips/[tripId]/calendar` | Calendar/timeline view |
| Screen 12 – Admin Panel | `/admin` | Admin analytics |

This route structure intentionally uses `[tripId]` so that all screens belonging to one trip operate on the same trip resource.

---

# 4. Screen-by-Screen Navigation

## Screen 1 – Login

**Route:**

```text
/login
```

### Navigation

```text
Login
 ├── Login successful → /dashboard
 └── Register → /register
```

The login screen handles username/email and password authentication, consistent with the authentication requirements.

---

# 5. Screen 2 – Registration

**Route:**

```text
/register
```

### Navigation

```text
Register
 ├── Successful registration → /dashboard
 └── Existing account → /login
```

Registration stores the user's basic profile information.

---

# 6. Screen 3 – Main Landing / Dashboard

**Route:**

```text
/dashboard
```

This is the primary authenticated landing page.

### Main navigation

```text
Dashboard
 ├── Plan a Trip → /trips/new
 ├── My Trips → /trips
 ├── Search → /search
 ├── Profile → /profile
 ├── Community → /community
 └── Logout → /login
```

The dashboard should contain the elements shown in the wireframe:

- Banner
- Search
- Top/recommended destinations
- Previous/recent trips
- Plan a Trip action

This corresponds to the specification's dashboard requirement for recent trips, recommended destinations and quick actions.

---

# 7. Screen 4 – Create New Trip

**Route:**

```text
/trips/new
```

### Navigation

```text
Dashboard
   │
   └── Plan a Trip
          ↓
     Create Trip
          │
          └── Save
                ↓
       /trips/[tripId]/builder
```

The page should collect:

- Trip name
- Start date
- End date
- Initial destination/places
- Description
- Optional cover image

The specification explicitly requires trip name, travel dates, description and optional cover photo.

---

# 8. Screen 5 – Build Itinerary

**Route:**

```text
/trips/[tripId]/builder
```

This is one of the most important pages in the application.

### Example

```text
/trips/abc123/builder
```

### Navigation

```text
Create Trip
     ↓
Itinerary Builder
     │
     ├── Add Section
     ├── Add City
     ├── Add Activity
     ├── Edit Dates
     ├── Edit Budget
     └── Save
           ↓
     Itinerary View
```

The `[tripId]` identifies which trip is being edited.

The wireframe's sections should map to database entities such as:

```text
Trip
 └── TripSection / Stop
       ├── Destination
       ├── Date Range
       ├── Budget
       └── Activities
```

This matches the requirement to add cities, dates and activities and construct the full day-wise plan.

---

# 9. Screen 6 – User Trip Listing

**Route:**

```text
/trips
```

### Navigation

```text
Dashboard
    ↓
My Trips
    │
    ├── Ongoing
    ├── Upcoming
    └── Completed
```

Each trip card should provide:

```text
Trip Card
 ├── View → /trips/[tripId]/itinerary
 ├── Edit → /trips/[tripId]/builder
 ├── Calendar → /trips/[tripId]/calendar
 └── Delete
```

This directly corresponds to the wireframe and the specification's My Trips requirement.

---

# 10. Screen 7 – User Profile

**Route:**

```text
/profile
```

### Navigation

```text
Profile
 ├── Edit Profile
 ├── Preferred Trips
 ├── Account Settings
 └── Logout
```

Profile information should include:

- Profile image
- Name
- Email
- Preferences
- Saved/preferred destinations

The specification also identifies language preference and account/data controls.

---

# 11. Screen 8 – Activity / City Search

**Route:**

```text
/search
```

Use query parameters rather than creating separate pages for every search type.

### Examples

```text
/search?type=city
/search?type=activity
/search?type=city&country=France
/search?type=activity&category=food
```

### Navigation

```text
Search
 │
 ├── City Search
 │     └── Add to Trip
 │
 └── Activity Search
       └── Add to Trip
```

Search should support:

- Search term
- Filters
- Sorting
- Destination information
- Activity information
- Cost
- Duration
- Add to trip

The specification explicitly calls for city and activity discovery with filtering by region/type/cost/duration.

---

# 12. Screen 9 – Itinerary View + Budget

**Route:**

```text
/trips/[tripId]/itinerary
```

This is the read/view mode of the trip.

### Navigation

```text
Trip
 │
 ├── Builder
 │     └── /trips/[tripId]/builder
 │
 ├── Itinerary
 │     └── /trips/[tripId]/itinerary
 │
 └── Calendar
       └── /trips/[tripId]/calendar
```

The itinerary page contains:

```text
Trip
 ├── Day 1
 │    ├── Activity
 │    ├── Activity
 │    └── Expense
 │
 ├── Day 2
 │    ├── Activity
 │    └── Expense
 │
 └── Budget Summary
      ├── Transport
      ├── Accommodation
      ├── Activities
      ├── Meals
      └── Total
```

The project specification specifically requires budget breakdowns and average daily cost/over-budget visibility.

---

# 13. Screen 10 – Community

**Route:**

```text
/community
```

The Community screen is separate from the user's private trips.

### Navigation

```text
Community
 │
 ├── Browse shared trips
 ├── Search
 ├── Filter
 ├── Sort
 └── Open shared trip
          ↓
    /shared/[shareId]
```

A shared trip should use a dedicated public URL rather than exposing the user's private `/trips/[tripId]` route.

Example:

```text
/shared/8f92ka
```

This follows the requirement for public/shareable itineraries with a read-only view and copy-trip functionality.

---

# 14. Screen 11 – Calendar View

**Route:**

```text
/trips/[tripId]/calendar
```

The calendar belongs to a specific trip.

### Navigation

```text
My Trips
   ↓
Select Trip
   ↓
Calendar
   │
   ├── Previous Month
   ├── Next Month
   └── Select Day
          ↓
      Day Activities
```

It should provide the calendar/timeline visualization described in the project specification, including expandable days and activity reordering where required.

---

# 15. Screen 12 – Admin Panel

**Route:**

```text
/admin
```

This route must be protected separately from normal authenticated users.

### Navigation

```text
Admin
 │
 ├── User Statistics
 ├── Popular Cities
 ├── Popular Activities
 ├── Trip Statistics
 └── User Engagement
```

The wireframe shows analytics such as:

- Number of users
- Popular cities
- Popular activities
- User trends
- Platform usage

The PDF describes this admin/analytics dashboard as optional.

Therefore, **Admin should be implemented after the core user flow is complete.**

---

# 16. Recommended Application Navigation

The authenticated application's primary navigation should be:

```text
                         ┌──────────────┐
                         │   Dashboard  │
                         └──────┬───────┘
                                │
        ┌───────────────┬───────┼────────┬───────────────┐
        ↓               ↓       ↓        ↓               ↓
     My Trips         Search  Profile Community       Logout
        │
        ↓
    Select Trip
        │
   ┌────┼───────────────┐
   ↓    ↓               ↓
Builder Itinerary    Calendar
   │       │             │
   └───────┴─────────────┘
           │
           ↓
       Trip Data
```

---

# 17. Route Groups

Next.js route groups should be used so that URLs remain clean.

### Authentication

```text
app/
└── (auth)/
    ├── login/
    └── register/
```

The `(auth)` folder does **not** appear in the URL.

Therefore:

```text
app/(auth)/login/page.tsx
```

becomes:

```text
/login
```

### User Application

```text
app/
└── (dashboard)/
    ├── dashboard/
    ├── trips/
    ├── search/
    ├── profile/
    └── community/
```

Again, `(dashboard)` does not appear in the URL.

---

# 18. Layout Strategy

There should be three primary layouts.

## Root Layout

```text
app/layout.tsx
```

Responsible for:

- Global CSS
- Fonts
- Providers
- Theme
- Toast/notification system

## Dashboard Layout

```text
app/(dashboard)/layout.tsx
```

Responsible for:

- Navbar
- Sidebar/navigation
- Authenticated user context
- Common dashboard structure

## Admin Layout

```text
app/admin/layout.tsx
```

Responsible for:

- Admin navigation
- Admin-specific layout
- Admin authorization

This avoids duplicating navigation code across the 12 screens.

---

# 19. Component Architecture

The project should **not** put every component directly inside `components/`.

Instead:

```text
components/
├── ui/
├── layout/
├── auth/
├── dashboard/
├── trips/
├── search/
├── profile/
├── community/
└── admin/
```

### Example

The itinerary builder should be composed from smaller components:

```text
ItineraryBuilder
│
├── TripHeader
├── SectionList
│   ├── TripSection
│   │   ├── DateRange
│   │   ├── BudgetInput
│   │   └── ActivityList
│   │       └── ActivityItem
│   │
│   └── AddSectionButton
│
└── SaveTripButton
```

This will make the drag-and-drop and editing functionality much easier to maintain.

---

# 20. Server Actions

Business operations should be kept inside:

```text
actions/
```

For example:

```text
actions/
├── auth.actions.ts
├── trip.actions.ts
├── itinerary.actions.ts
├── activity.actions.ts
├── destination.actions.ts
├── profile.actions.ts
└── community.actions.ts
```

Example responsibilities:

```text
trip.actions.ts
 ├── createTrip()
 ├── updateTrip()
 ├── deleteTrip()
 └── getUserTrips()

itinerary.actions.ts
 ├── addSection()
 ├── updateSection()
 ├── deleteSection()
 ├── reorderSections()
 ├── addActivity()
 └── removeActivity()

community.actions.ts
 ├── publishTrip()
 ├── unpublishTrip()
 └── copyTrip()
```

This keeps database/business logic away from UI components.

---

# 21. Database Structure

The PostgreSQL database should be centered around the following entities:

```text
User
 │
 ├── Trips
 │    │
 │    ├── Trip Sections / Stops
 │    │      │
 │    │      └── Activities
 │    │
 │    └── Expenses
 │
 ├── Profile
 └── Saved Destinations


Destination
 │
 ├── Trip Sections
 └── Activities


Activity
 │
 └── Destination


Trip
 │
 └── Public Share
```

A likely Prisma structure:

```text
prisma/
└── schema.prisma
```

with models conceptually covering:

```text
User
Trip
TripSection
Destination
Activity
TripActivity
Expense
SavedDestination
SharedTrip
```

The exact schema should be finalized before implementing the database layer because the PDF requires relational storage of users, itineraries, stops, activities and expenses.

---

# 22. Authentication & Authorization

Use:

```text
middleware.ts
lib/auth.ts
lib/permissions.ts
```

The access model should be:

```text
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

A normal user attempting to access:

```text
/admin
```

must be rejected.

Likewise, a user should only be able to edit:

```text
/trips/[tripId]/builder
```

if that trip belongs to them.

---

# 23. API Structure

Since this is a Next.js application, **a separate Express backend is unnecessary**.

API routes should only be created where they provide a clear benefit.

```text
app/api/
├── auth/
├── trips/
├── destinations/
├── activities/
└── community/
```

Most internal mutations can use **Server Actions**, while API Route Handlers can be used for endpoints that need a conventional HTTP interface.

This keeps the architecture smaller:

```text
Frontend
    ↓
Server Actions / Route Handlers
    ↓
Prisma
    ↓
PostgreSQL
```

---

# 24. File Responsibility Rules

To keep the project maintainable, the team should follow these rules:

### `app/`

Only pages, layouts, route handlers and route-level files.

### `components/`

Reusable UI and feature components.

### `actions/`

Server-side application operations.

### `lib/`

Shared infrastructure, database, authentication, validation and utilities.

### `prisma/`

Database schema and seed data.

### `types/`

Shared TypeScript types.

### `hooks/`

Reusable client-side React hooks.

### `public/`

Static assets only.

---

# 25. Final Recommended Structure

For the actual implementation, the team should work toward this structure:

```text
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

## 26. Implementation Priority

The team should **not build all 12 screens independently**. They should build them according to the application's data/navigation flow:

```text
PHASE 1
Login
   ↓
Registration
   ↓
Dashboard

PHASE 2
Dashboard
   ↓
Create Trip
   ↓
Itinerary Builder

PHASE 3
My Trips
   ↓
Itinerary View
   ↓
Calendar

PHASE 4
City/Activity Search
   ↓
Add to Trip
   ↓
Itinerary Builder

PHASE 5
Profile
   ↓
Community
   ↓
Public Shared Trip

PHASE 6
Admin Dashboard
```

This order is optimal because the **Trip** is the central domain object. Once authentication and the trip creation/builder flow are working, the itinerary, budget, calendar, search, sharing and community features can all build on the same underlying data model.

### Final Architecture Decision

The project should **not** use a separate Express backend, separate frontend repository, Redux unless genuinely required, MongoDB, or microservices.

The recommended architecture is:

```text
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

This is the cleanest and most maintainable structure for the GlobeTrotter requirements and the 12-screen UI shown in the provided Excalidraw designs.