<div align="center">

# 🐝 Hornet — Plan Your Perfect Trip

**An AI-powered travel planning web application that crafts personalised itineraries, manages hotel bookings, tracks budgets, and keeps every leg of your journey in formation.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=flat-square&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React_19-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=flat-square&logo=supabase&logoColor=white)

[✨ Features](#-features) • [🗂️ Project Structure](#️-project-structure) • [🛠️ Tech Stack](#️-tech-stack) • [🚀 Getting Started](#-getting-started) • [📖 How to Use](#-how-to-use) • [🗺️ Workflow](#️-app-workflow) • [🎨 Design System](#-design-system)

</div>

---

## 📋 Table of Contents

- [About the Project](#-about-the-project)
- [Features](#-features)
- [Tech Stack](#️-tech-stack)
- [Project Structure](#️-project-structure)
- [Getting Started](#-getting-started)
- [App Workflow](#️-app-workflow)
- [How to Use](#-how-to-use)
- [Pages Reference](#-pages-reference)
- [Database Schema](#️-database-schema)
- [Design System](#-design-system)
- [Contributing](#-contributing)

---

## 🌍 About the Project

**Hornet** is a full-stack travel planning platform split into two layers:

| Layer | Description |
|---|---|
| **Landing Site** (`index.html` + `style.css` + `script.js`) | Public-facing marketing page with destination showcase, feature highlights, animated statistics, and newsletter signup |
| **Globe Trotter App** (`globe-trotter/`) | Authenticated web application for planning, managing, and viewing trips end-to-end |

The app enables travellers to plan complete multi-destination trips — including hotel bookings, day-by-day itineraries, and budget tracking — all stored securely in the cloud via **Supabase**.

> "Plan the whole trip. Not just the flight." — Hornet

---

## ✨ Features

### 🌐 Landing Page
- **Hero Section** with animated background blobs, destination search bar, and travel category tags
- **Destination Explorer** with category filters (Beach, Mountain, City, Culture) and live filter animations
- **Feature Showcase** — AI Itineraries, Smart Hotel Finder, Offline Maps, Travel Insurance, Budget Tracker, Group Trip Planner
- **3-Step "How It Works"** visual guide
- **Animated Statistics Band** — live counter animations for 2M+ trips, 150 countries, 98% satisfaction
- **Testimonials Grid** with featured reviews
- **Newsletter Signup** with success state
- **Sticky Navbar** with scroll-aware background and mobile hamburger menu
- **Scroll-to-Top** floating button

### 🔐 Authentication
- **Email + Password Login** via Supabase Auth
- **Account Registration** from the same screen (single-page auth toggle)
- **Auth Guard** on every protected page — unauthenticated users are redirected to login
- **Secure Session Management** using `@supabase/supabase-js`

### 📊 Dashboard
- **Personalised Welcome** greeting with user's first name
- **Live Trip Statistics** — Upcoming Trips, Completed Trips, Hotel Bookings count
- **Recent Trips Grid** (last 4 trips) with skeleton loading states
- **Quick Trip Actions** — View, Edit, Delete directly from the dashboard
- **Budget Overview** — total spend computed from hotel booking costs
- **Shimmer Skeleton Loaders** while data is fetching

### ✈️ My Trips
- **Full Trip Listing** with all user trips
- **Search** trips by name in real-time
- **Filter** by status: All, Upcoming, Completed, In Progress
- **Sort** by Date (Newest/Oldest) or Name (A–Z / Z–A)
- **Trip Cards** with cover images, destination count, hotel count, traveller count, and cost
- **Delete with Confirmation Modal** to prevent accidental deletions
- **Empty State** with call-to-action to plan first trip

### 🗺️ Plan New Trip / Edit Trip
- **Multi-step Trip Creation Form** with:
  - Traveller Details (name, email, mobile)
  - Trip Metadata (trip name, description, dates, number of travellers)
  - **Dynamic Destination Builder** — add/remove multiple destinations with city, country, arrival & departure dates
  - **Dynamic Hotel Builder** — add/remove multiple hotel bookings with name, city, check-in/out, reference, and cost
- **Edit Mode** — loads existing trip data and supports full update
- **URL Parameter Prefill** — navigating from Destinations page prefills the city field automatically
- **Form Validation** with inline error messages

### 📅 Day-by-Day Itinerary
- **Auto-generated Timeline** built from trip start/end dates and destination arrival/departure windows
- **Hotel Match per Day** — shows which hotel is active on each day
- **Trip Status Badge** — Upcoming / In Progress / Completed
- **Summary Banner** with trip name, date range, traveller, and status
- **Quick Links** to Edit Trip and back to Trip Detail

### 🗺️ Destination Information Hub
- **9 Handpicked Global Destinations** with rich detail pages:
  - New York City, Bali, Swiss Alps, Paris, Tokyo, Santorini, Machu Picchu, Maldives, Cape Town
- **Destination Highlights** with Material Icons
- **User Reviews** pulled from destination data
- **"Plan This Trip" button** — deep-links to the trip creation form with the city prefilled

### 👤 Profile & Settings
- **Profile Overview** — avatar initial, display name, email, member-since date
- **Travel Statistics** — Total Trips, Cities Visited, Hotels Booked, Total Spend
- **Edit Profile Form** — update full name, phone number, preferred currency
- **Change Password Form** — with confirmation validation and minimum length check
- **Danger Zone** — account deletion support information

### 🔔 Shared UX Components
- **Toast Notification System** — Success, Error, Info, Warning toasts with slide-in/out animations
- **Responsive Sidebar Navigation** with active state highlighting
- **Mobile Drawer** with overlay and smooth transform animations
- **User Avatar Pill** (initials-based) in the sidebar footer
- **404 Error Page** for invalid route access

---

## 🛠️ Tech Stack

### Landing Page (Static)

| Technology | Purpose |
|---|---|
| **HTML5** | Semantic page structure |
| **CSS3** | Custom animations, CSS variables (design tokens), grid & flexbox layouts |
| **Vanilla JavaScript** | Intersection Observer animations, destination filters, counter animations, mobile menu |
| **Google Fonts** | Inter & Sora typefaces |
| **Unsplash** | Destination imagery via CDN |

### Globe Trotter App (Web App)

| Technology | Version | Purpose |
|---|---|---|
| **Next.js** | 16.3.2 | App framework (App Router) |
| **React** | 19.2.8 | UI component library |
| **TypeScript** | ^5 | Type-safe development |
| **Tailwind CSS** | ^4 | Utility-first styling |
| **Supabase JS** | ^2.112.3 | Database, Auth, Real-time |
| **Supabase SSR** | ^0.12.4 | Server-side session management |
| **Zustand** | ^5.0.15 | Global state management |
| **Lucide React** | ^1.33.0 | Icon library |

### HTML App Pages (Vanilla Stack within `globe-trotter/`)

| Technology | Purpose |
|---|---|
| **HTML5** | Page structure for all 8 app pages |
| **Tailwind CSS CDN** | Rapid utility-class styling |
| **Supabase JS CDN** | Auth + DB queries in the browser |
| **Material Symbols Outlined** | Google icon set |
| **Google Fonts** | Inter, Anton, Space Grotesk, Space Mono |
| **Vanilla JavaScript (ES6+)** | Page logic, DOM manipulation, async/await |

---

## 🗂️ Project Structure

```
Odoo-Hornet-project/
│
├── index.html                  # 🌐 Public landing page (Hornet marketing site)
├── style.css                   # Landing page styles (CSS variables + animations)
├── script.js                   # Landing page interactions (filters, counters, etc.)
│
└── globe-trotter/              # 🚀 The main travel planning web application
    │
    ├── index.html              # 🔐 Login / Sign-up page (Auth)
    ├── dashboard.html          # 📊 User dashboard (stats + recent trips)
    ├── trips.html              # ✈️  All trips list (search, filter, sort)
    ├── create-trip.html        # ➕ Create new trip form
    ├── edit-trip.html          # ✏️  Edit existing trip form
    ├── view-trip.html          # 👁️  Full trip detail view
    ├── itinerary.html          # 📅 Day-by-day itinerary timeline
    ├── destination.html        # 🗺️  Destination information hub
    ├── profile.html            # 👤 User profile & settings
    ├── 404.html                # ❌ Not found error page
    │
    ├── js/
    │   ├── supabase.js         # Supabase client initialisation
    │   ├── auth.js             # Login / signup logic
    │   ├── utils.js            # Shared utilities (toast, auth guard, nav, skeleton)
    │   ├── dashboard.js        # Dashboard data loading & rendering
    │   ├── trips.js            # Trip listing, filtering, search, sort, delete
    │   ├── create-trip.js      # Trip creation & edit form logic
    │   ├── destination.js      # Destination hub data & rendering
    │   ├── itinerary.js        # Day-by-day itinerary builder
    │   └── profile.js          # Profile load, update, password change
    │
    ├── css/
    │   └── styles.css          # Shared app styles
    │
    ├── public/                 # Static assets
    ├── src/
    │   └── app/                # Next.js App Router (React pages)
    │
    ├── package.json            # Node dependencies
    ├── next.config.ts          # Next.js configuration
    ├── tsconfig.json           # TypeScript configuration
    ├── eslint.config.mjs       # ESLint configuration
    ├── postcss.config.mjs      # PostCSS / Tailwind pipeline
    ├── DESIGN.md               # Design system specification
    └── AGENTS.md               # AI agent guidance notes
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [npm](https://npmjs.com/) v9 or higher
- A [Supabase](https://supabase.com) account (free tier is sufficient)

### 1. Clone the Repository

```bash
git clone https://github.com/Kavy-Bodarya/Odoo-Hornet-project.git
cd Odoo-Hornet-project
```

### 2. Set Up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project.
2. Navigate to **Settings → API** in your project dashboard.
3. Copy your **Project URL** and **anon/public key**.

### 3. Configure Supabase Credentials

Open `globe-trotter/js/supabase.js` and replace the placeholder values:

```js
const SUPABASE_URL     = 'https://YOUR_PROJECT_ID.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR_ANON_KEY_HERE';
```

### 4. Create the Database Tables

Run the following SQL in your Supabase **SQL Editor**:

```sql
-- Trips table
CREATE TABLE trips (
  id              UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id         UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  trip_name       TEXT NOT NULL,
  description     TEXT,
  traveler_name   TEXT,
  traveler_email  TEXT,
  traveler_mobile TEXT,
  start_date      DATE,
  end_date        DATE,
  num_travelers   INTEGER DEFAULT 1,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Trip destinations (multi-city support)
CREATE TABLE trip_destinations (
  id             UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  trip_id        UUID REFERENCES trips(id) ON DELETE CASCADE,
  city_name      TEXT,
  country        TEXT,
  arrival_date   DATE,
  departure_date DATE,
  display_order  INTEGER DEFAULT 0
);

-- Hotel bookings
CREATE TABLE hotel_bookings (
  id                UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  trip_id           UUID REFERENCES trips(id) ON DELETE CASCADE,
  hotel_name        TEXT,
  city              TEXT,
  check_in_date     DATE,
  check_out_date    DATE,
  booking_reference TEXT,
  cost              NUMERIC(10, 2) DEFAULT 0
);

-- Enable Row Level Security
ALTER TABLE trips             ENABLE ROW LEVEL SECURITY;
ALTER TABLE trip_destinations ENABLE ROW LEVEL SECURITY;
ALTER TABLE hotel_bookings    ENABLE ROW LEVEL SECURITY;

-- RLS Policies (users can only access their own data)
CREATE POLICY "Users own their trips"
  ON trips FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users own their destinations"
  ON trip_destinations FOR ALL
  USING (trip_id IN (SELECT id FROM trips WHERE user_id = auth.uid()));

CREATE POLICY "Users own their hotels"
  ON hotel_bookings FOR ALL
  USING (trip_id IN (SELECT id FROM trips WHERE user_id = auth.uid()));
```

### 5. Run the Landing Page (Static)

Simply open `index.html` in your browser — no build step required.

```bash
# macOS / Linux
open index.html

# Windows
start index.html
```

### 6. Run the Globe Trotter App (HTML Pages)

Open `globe-trotter/index.html` directly in your browser. The HTML app uses CDN scripts and requires no build step.

### 7. Run the Next.js App (Optional)

```bash
cd globe-trotter
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

---

## 🗺️ App Workflow

```
┌──────────────────────────────────────────────────────────┐
│               Landing Page  (index.html)                 │
│    Hero • Destinations • Features • How It Works         │
└─────────────────────┬────────────────────────────────────┘
                      │  "Get Started" / "Log In"
                      ▼
┌──────────────────────────────────────────────────────────┐
│          Auth Page  (globe-trotter/index.html)           │
│       Email + Password  Login / Create Account           │
└─────────────────────┬────────────────────────────────────┘
                      │  Successful authentication
                      ▼
┌──────────────────────────────────────────────────────────┐
│                      Dashboard                           │
│        Stats • Recent Trips • Quick Actions              │
└──────┬─────────────────┬───────────────┬─────────────────┘
       │                 │               │
       ▼                 ▼               ▼
  ┌─────────┐     ┌──────────┐    ┌───────────────┐
  │ My Trips│     │Plan Trip │    │  Destinations │
  │  List   │     │ (Create) │    │     Hub       │
  └────┬────┘     └────┬─────┘    └──────┬────────┘
       │               │                 │
       │   ┌───────────┘       "Plan This Trip" →
       │   │                    prefills city field
       │   ▼
       │  Save to Supabase (trips + destinations + hotels)
       │
       ▼
  ┌────────────────────────┐
  │   View Trip Detail     │
  │ Destinations • Hotels  │
  │  Budget • Status       │
  └──────────┬─────────────┘
             │
             ├──────────────────────────────┐
             ▼                              ▼
  ┌────────────────────────┐    ┌────────────────────────┐
  │  Day-by-Day Itinerary  │    │       Edit Trip        │
  │  Timeline per day      │    │  Update fields, add /  │
  │  with hotel overlay    │    │  remove dests & hotels │
  └────────────────────────┘    └────────────────────────┘
```

---

## 📖 How to Use

### Step 1 — Visit the Landing Page

Browse featured destinations, explore features, and learn how Hornet works. Click **"Get Started"** or **"Log In"** in the top navbar.

### Step 2 — Create an Account

On the auth page, click **"Create account"**, enter your email and password, and submit. You will be automatically signed in and redirected to the dashboard.

### Step 3 — Explore Your Dashboard

After logging in you land on the **Dashboard**. You will see:
- Your **upcoming**, **completed**, and **in-progress** trip counts
- A grid of your **most recent 4 trips**
- A **total hotel spend** summary

### Step 4 — Plan a New Trip

Click **"Plan New Trip"** in the sidebar. Fill in:

1. **Traveller Details** — name, email, phone number
2. **Trip Info** — trip name, description, travel dates, number of travellers
3. **Destinations** — click **"+ Add Destination"** for each city (unlimited stops supported)
4. **Hotels** — click **"+ Add Hotel"** for each accommodation (with cost tracking)

Click **"Create Trip"** to save. You will be redirected to the trip detail page.

### Step 5 — View Trip Detail

The **View Trip** page shows all trip metadata, a destinations timeline, hotel cards with costs, and a total budget calculation. From here you can:
- Click **"View Itinerary"** for the day-by-day timeline
- Click **"Edit Trip"** to modify any detail

### Step 6 — Browse the Itinerary

The **Itinerary** page auto-generates a day-by-day timeline from your start and end dates. Each day shows:
- Which **destination** you are in (based on arrival/departure dates)
- Which **hotel** is active that night
- A **trip status badge** — Upcoming / In Progress / Completed

### Step 7 — Explore Destinations

The **Destinations Hub** features 9 handpicked global destinations. Each page includes:
- Rich **description & highlights** with icons
- **User reviews**
- A **"Plan This Trip"** button that takes you to the trip creation form with the city prefilled

### Step 8 — Manage All Trips

On the **My Trips** page:
- **Search** by trip name in real-time
- **Filter** by status — All / Upcoming / Completed / In Progress
- **Sort** by newest, oldest, or alphabetical order
- **Delete** a trip using the trash icon (a confirmation dialog prevents accidents)

### Step 9 — Update Your Profile

Click **"Profile"** in the sidebar to:
- View your **travel statistics** (trips, cities, hotels, total spend)
- **Update** your full name, phone, and preferred currency
- **Change your password** securely

---

## 📄 Pages Reference

| Page | URL | Auth Required | Description |
|---|---|:---:|---|
| Landing | `/index.html` | ❌ | Marketing & destination discovery |
| Login / Sign-up | `/globe-trotter/index.html` | ❌ | Authentication |
| Dashboard | `/globe-trotter/dashboard.html` | ✅ | Overview & recent trips |
| My Trips | `/globe-trotter/trips.html` | ✅ | Full trip list with search & filter |
| Plan Trip | `/globe-trotter/create-trip.html` | ✅ | Create a new trip |
| Edit Trip | `/globe-trotter/edit-trip.html?id=<id>` | ✅ | Edit existing trip |
| View Trip | `/globe-trotter/view-trip.html?id=<id>` | ✅ | Trip detail view |
| Itinerary | `/globe-trotter/itinerary.html?id=<id>` | ✅ | Day-by-day timeline |
| Destinations | `/globe-trotter/destination.html?dest=<slug>` | ✅ | Destination info hub |
| Profile | `/globe-trotter/profile.html` | ✅ | User settings |
| 404 | `/globe-trotter/404.html` | ❌ | Error page |

**Available destination slugs:** `new-york`, `bali`, `swiss-alps`, `paris`, `tokyo`, `santorini`, `machu-picchu`, `maldives`, `cape-town`

---

## 🗄️ Database Schema

```
auth.users  (Supabase managed)
    │
    └─── trips
    │        id            UUID  PK
    │        user_id       UUID  FK → auth.users
    │        trip_name     TEXT
    │        description   TEXT
    │        traveler_name TEXT
    │        traveler_email TEXT
    │        traveler_mobile TEXT
    │        start_date    DATE
    │        end_date      DATE
    │        num_travelers INTEGER
    │        created_at    TIMESTAMPTZ
    │
    ├─── trip_destinations
    │        id            UUID  PK
    │        trip_id       UUID  FK → trips
    │        city_name     TEXT
    │        country       TEXT
    │        arrival_date  DATE
    │        departure_date DATE
    │        display_order INTEGER
    │
    └─── hotel_bookings
             id                UUID  PK
             trip_id           UUID  FK → trips
             hotel_name        TEXT
             city              TEXT
             check_in_date     DATE
             check_out_date    DATE
             booking_reference TEXT
             cost              NUMERIC(10,2)
```

> All tables are protected with **Row Level Security (RLS)** — users can only read and write their own data.

---

## 🎨 Design System

Hornet uses two distinct visual languages.

### Landing Page — "Vibrant Explorer"

| Token | Value |
|---|---|
| Fonts | Inter (body), Sora (headings) |
| Primary accent | `#6366f1` → `#a855f7` gradient |
| Background | Dark navy / deep slate |
| Style | Blob animations, floating cards, gradient text |

### Globe Trotter App — "Modern Corporate Premium"

| Token | Value | Usage |
|---|---|---|
| `primary` | `#005E97` | Buttons, active nav, links |
| `primary-container` | `#0077BE` | Active nav background |
| `secondary` | `#A43C12` | Accent / alert actions |
| `tertiary` | `#006740` | Success states |
| `surface` | `#F8FAFB` | Page background |
| `on-surface` | `#191C1D` | Primary text |
| `outline` | `#707882` | Borders, dividers |
| `error` | `#BA1A1A` | Error / danger states |

### Auth Page — "Hornet Brand"

| Token | Value | Usage |
|---|---|---|
| `--ink` | `#16140F` | Dark panel background |
| `--paper` | `#E7E2D2` | Light auth panel background |
| `--amber` | `#E8A33D` | Brand accent colour |
| Fonts | Anton (display), Space Grotesk (body), Space Mono (labels) |
| Style | Animated SVG route map, split-panel layout, floating label inputs |

### Typography Scale

| Style | Size | Weight |
|---|---|---|
| Display LG | 48px (32px mobile) | 700 |
| Headline MD | 24px | 600 |
| Title LG | 20px | 600 |
| Body MD | 16px | 400 |
| Body SM | 14px | 400 |
| Label Caps | 12px uppercase | 700 |

---

## 🤝 Contributing

Contributions are welcome! Here is how to get started:

1. **Fork** the repository
2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Commit your changes**
   ```bash
   git commit -m "feat: add your feature"
   ```
4. **Push to your branch**
   ```bash
   git push origin feature/your-feature-name
   ```
5. **Open a Pull Request**

### Commit Convention

| Prefix | Use for |
|---|---|
| `feat:` | New features |
| `fix:` | Bug fixes |
| `style:` | CSS / styling changes |
| `refactor:` | Code restructuring |
| `docs:` | Documentation updates |
| `chore:` | Build, config, tooling |

---

## 📜 License

This project is part of the **Odoo Hornet Hackathon Project**. All rights reserved © 2026 Hornet Technologies.

---

<div align="center">

Made with ❤️ for explorers everywhere.

🐝 **Plan smarter. Travel better.**

</div>