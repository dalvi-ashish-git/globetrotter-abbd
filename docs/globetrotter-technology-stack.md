**GlobeTrotter – Proposed Technology Stack**

Based on the project requirements, including multi-city itinerary planning, authentication, relational travel data, activity/city search, budgeting, calendars, sharing, and responsive UI, the following stack is recommended.

### 1. Frontend
- **Next.js (App Router)** – Primary framework
- **TypeScript** – Type-safe development
- **Tailwind CSS** – Responsive and consistent UI styling
- **shadcn/ui** – Reusable UI components
- **React Hook Form + Zod** – Form handling and validation
- **TanStack Query** – Server-state/data fetching and caching
- **dnd-kit** – Drag-and-drop itinerary/activity reordering

### 2. Backend
- **Next.js API Routes / Server Actions** – Backend APIs and server-side logic
- **Prisma ORM** – Database access and type-safe queries
- **PostgreSQL** – Primary relational database

PostgreSQL is particularly suitable because the specification explicitly requires a relational database for users, itineraries, stops, activities, and expenses.

### 3. Authentication
- **Auth.js (NextAuth)** – User authentication and session management
- **bcrypt** – Password hashing where email/password authentication is implemented

This covers signup, login, forgot-password, and protected user trip data.

### 4. Travel & Maps
- **Google Maps Platform** – Maps, places, city/location search and geographic data
- **Google Places API** – Destination and activity discovery
- **Geocoding API** – Convert locations into coordinates when required

### 5. File & Image Storage
- **Cloudinary** – Trip cover photos and user profile images

The specification includes optional trip cover uploads and profile photos.

### 6. Charts & Itinerary Visualization
- **Recharts** – Budget charts and cost breakdowns
- **FullCalendar** – Calendar-based itinerary visualization

These support the required budget breakdowns, charts, calendar, and timeline functionality.

### 7. Deployment & Infrastructure
- **Vercel** – Next.js application hosting and deployment
- **Neon / Supabase PostgreSQL** – Managed PostgreSQL database
- **Cloudinary** – Image storage/CDN

### 8. Development & Code Quality
- **Git + GitHub** – Version control and collaboration
- **ESLint** – Code quality
- **Prettier** – Consistent formatting
- **Postman / Bruno** – API testing

### Recommended Final Stack

**Next.js + TypeScript + Tailwind CSS + shadcn/ui + PostgreSQL + Prisma + Auth.js + TanStack Query + Google Maps/Places API + Cloudinary + Recharts + FullCalendar + Vercel + GitHub**

This keeps the architecture relatively lean while covering the core requirements: authentication, trip management, itinerary building, city/activity discovery, budgeting, calendar visualization, image uploads, and public trip sharing.

**Note:** For a hackathon/MVP, we should avoid adding a separate backend such as Node.js/Express, Redux, MongoDB, or microservices. Next.js can handle the application and backend layer, while PostgreSQL + Prisma provides the required relational data model.