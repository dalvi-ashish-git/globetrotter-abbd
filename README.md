<div align="center">

# 🌍 GlobeTrotter

**Empowering Personalized Travel Planning**

Plan multi-city adventures, discover cities & activities, track budgets,
and share your itineraries with the world.

`Next.js 15` · `TypeScript` · `Prisma` · `PostgreSQL (Neon)` · `Tailwind CSS` · `Auth.js`

</div>

---

## 📖 About

GlobeTrotter is a full-stack travel planning platform built around one idea:
**a trip should be as easy to design as it is to take.** Users can register,
build multi-city itineraries stop by stop, attach activities and expenses,
visualize their journey on a calendar, and publish trips to a community —
all backed by a fully relational PostgreSQL data model.

## ✨ Feature Matrix

| # | Screen | Route | Status |
|---|--------|-------|:------:|
| 1 | Login | `/login` | ✅ |
| 2 | Register | `/register` | ✅ |
| 3 | Dashboard | `/dashboard` | 🚧 UI ready |
| 4 | Create Trip | `/trips/new` | 🚧 UI ready |
| 5 | My Trips | `/trips` | 🚧 UI ready |
| 6 | Itinerary Builder | `/trips/[tripId]/builder` | 🚧 UI ready |
| 7 | Itinerary + Budget | `/trips/[tripId]/itinerary` | 🚧 UI ready |
| 8 | Search | `/search` | 🚧 UI ready |
| 9 | Community | `/community` | 🚧 UI ready |
| 10 | Calendar | `/calendar` | 🚧 UI ready |
| 11 | Profile | `/profile` | 🚧 UI ready |
| 12 | Shared Trip | `/shared/[shareId]` | 🚧 UI ready |
| 13 | Admin Analytics | `/admin` | 🔒 ADMIN only |

> ✅ **Fully wired** — end-to-end auth (register → login → session → logout),
> route protection via middleware, role-based admin access, live database.
> 🚧 **UI ready** — screens render with placeholder data; business logic lands next phase.

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────┐
│                  Next.js App Router             │
│   Server Components · Client Components         │
│   Server Actions     · Route Handlers           │
├─────────────────────────────────────────────────┤
│        Auth.js (JWT sessions) · Zod             │
├─────────────────────────────────────────────────┤
│                    Prisma ORM                   │
├─────────────────────────────────────────────────┤
│          PostgreSQL (Neon, pooled)              │
└─────────────────────────────────────────────────┘
```

**Access model**

```
Public            → /login · /register · /shared/[shareId]
Authenticated     → /dashboard · /trips · /search · /profile · /community
ADMIN role only   → /admin
```

Route protection is enforced in **two layers**: edge middleware
(`middleware.ts`, JWT check) *and* server-side guards
(`lib/permissions.ts`) inside layouts.

## 🗄️ Database

The Prisma schema (`prisma/schema.prisma`) is **complete** — 26 models covering
every screen of the product:

| Domain | Models |
|--------|--------|
| Identity & auth | `User`, `Account`, `Session`, `VerificationToken`, `PasswordResetToken` |
| Trips | `Trip`, `TripSection`, `TripActivity`, `TripExpense`, `TripCollaborator` |
| Discovery | `Destination`, `ActivityCatalog`, `DestinationActivity` |
| Sharing & community | `TripShare`, `CommunityPost`, `CommunityComment`, `CommunityLike` |
| Personalization | `UserPreference`, `UserSavedDestination`, `SavedSearch` |
| Platform ops | `Notification`, `NotificationPreference`, `NotificationDeliveryLog`, `SearchQueryLog`, `SearchClickLog`, `AnalyticsEvent`, `DailyMetricSnapshot`, `AuditLog` |

Highlights:

- Enum-driven state machines (`TripStatus`, `ExpenseCategory`, …)
- Composite unique keys (`@@unique([tripId, userId])`) and strategic indexes
- Pooled + direct connection split for Neon (`DATABASE_URL` / `DIRECT_URL`)
- One reproducible initial migration in `prisma/migrations/`

## 🚀 Getting Started

```bash
# 1 · Install dependencies
npm install

# 2 · Configure environment
cp .env.example .env        # then fill in the values (see below)

# 3 · Generate Prisma client
npx prisma generate

# 4 · Apply migrations to your database
npx prisma migrate deploy

# 5 · Seed an admin account + demo destinations/activities
npm run prisma:seed

# 6 · Start developing
npm run dev                 # → http://localhost:3000
```

### Seeded accounts

| Role  | Email                  | Password       |
|-------|------------------------|----------------|
| ADMIN | admin@globetrotter.app | `ChangeMe123!` |

> ⚠️ Change this password before going to production.

## 🔐 Environment Variables

| Variable | Purpose |
|----------|---------|
| `DATABASE_URL` | **Pooled** Postgres connection string used at runtime (Neon/Supabase pooler URL) |
| `DIRECT_URL` | **Non-pooled** connection string used by Prisma migrations (same as above if no pooler) |
| `NEXTAUTH_SECRET` | Secret that signs session JWTs — generate with `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"` |
| `NEXTAUTH_URL` | Canonical app URL (`http://localhost:3000` locally, your domain in production) |

> `.env` is gitignored on purpose — never commit real credentials.

## ☁️ Deployment

Ready for Vercel (or any Node.js host):

1. **Database** — provision Neon/Supabase PostgreSQL.
2. **Env vars** — set `DATABASE_URL`, `DIRECT_URL`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL` in your host's dashboard.
3. **Migrate** — `npx prisma migrate deploy` against the production DB.
4. **Build** — `npm run build` runs `prisma generate && next build`; serve with `npm start`.
5. **Seed (optional)** — `npm run prisma:seed`, then rotate the admin password.

## 🧰 Tech Stack

| Layer | Tools |
|-------|-------|
| Framework | Next.js 15 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS, shadcn-style UI primitives, lucide-react icons |
| Forms & validation | React Hook Form + Zod |
| Data layer | Prisma ORM 6 · PostgreSQL (Neon) |
| Auth | Auth.js (NextAuth v4) credentials provider, bcrypt hashing |
| Quality | ESLint, TypeScript strict mode |

## 📁 Project Layout

```
app/
 ├─ (auth)/          → login · register (+ shared top-bar layout)
 ├─ (dashboard)/     → authenticated app shell (sidebar + sign-out)
 ├─ admin/           → role-guarded analytics area
 ├─ api/             → auth, register, trips, destinations, activities, community
 └─ shared/[shareId] → public read-only trip view
components/          → ui · layout · auth · dashboard · trips · search · profile · community · admin
actions/             → server actions (auth, trips, itinerary, community, …)
lib/                 → db client · auth config · permissions · constants · zod schemas
prisma/              → schema.prisma · seed.ts · migrations/
hooks/ · types/      → client hooks and shared types
middleware.ts        → edge route protection
```

## 🗺️ Roadmap

1. ~~Phase 1 — Auth flow (register → login → dashboard → logout)~~ ✅
2. Phase 2 — Live trip CRUD + itinerary builder on real data
3. Phase 3 — Budget tracking, calendar & itinerary views
4. Phase 4 — Destination/activity search wired to catalog tables
5. Phase 5 — Community publishing + public share links
6. Phase 6 — Admin analytics from `AnalyticsEvent` / `DailyMetricSnapshot`

---

<div align="center">
Built with ❤️ by the GlobeTrotter team
</div>