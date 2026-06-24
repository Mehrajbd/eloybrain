# EloyBrain — AI Learning Platform
**Frontend by NexroLab for EloyLab** · June 2026

> "One Phase a Day. One Step Closer to Mastery."

---

## Quick Start

```bash
# 1. Install dependencies
cd eloybrain
npm install

# 2. Run dev server
npm run dev

# 3. Open in browser
http://localhost:3000
```

---

## Tech Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Icons | Lucide React |
| Utilities | clsx + tailwind-merge |

---

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # SSR: Landing page
│   ├── auth/
│   │   ├── login/          # CSR: Login form
│   │   ├── signup/         # CSR: Signup form
│   │   └── forgot-password/ # CSR: OTP password reset
│   ├── onboarding/         # CSR: 4-step onboarding
│   ├── dashboard/          # SSR: Main dashboard
│   ├── learn/[day]/        # SSR: Day-wise lesson
│   ├── quiz/[day]/         # CSR: Interactive quiz
│   ├── progress/           # SSR: Progress tracking
│   ├── certificate/        # SSR: Certificate page
│   ├── profile/            # CSR: Profile & settings
│   └── admin/              # SSR: Admin panel + subpages
│
├── components/
│   ├── ui/                 # Reusable primitives
│   │   ├── Button.tsx      # variant: primary/secondary/ghost/outline/danger/success
│   │   ├── Card.tsx        # variant: dark/glass/glow/bordered/flat
│   │   ├── Input.tsx       # with label, error, hint, password toggle
│   │   ├── Badge.tsx       # variant: blue/green/amber/red/purple/gray/cyan
│   │   ├── ProgressBar.tsx # animated fill, multiple sizes/colors
│   │   └── Modal.tsx       # backdrop blur, spring animation
│   │
│   ├── layout/
│   │   ├── Navbar.tsx      # Scroll-aware, mobile menu, animated
│   │   ├── Footer.tsx      # Multi-column with social links
│   │   ├── DashboardLayout.tsx  # Sidebar + top bar layout
│   │   └── AdminLayout.tsx      # Admin sidebar layout
│   │
│   ├── landing/            # All landing page sections
│   │   ├── Hero.tsx        # Full-height hero with mock dashboard preview
│   │   ├── Stats.tsx       # 4-stat bar
│   │   ├── Features.tsx    # 6-feature grid
│   │   ├── HowItWorks.tsx  # 4-step process
│   │   ├── LearningTracks.tsx # Program cards
│   │   ├── Testimonials.tsx   # 5 testimonials
│   │   └── CTA.tsx         # Conversion section
│   │
│   ├── dashboard/
│   │   ├── TodayCard.tsx   # Current day lesson + progress CTA
│   │   ├── DayTimeline.tsx # 30-day horizontal scrollable tracker
│   │   ├── StreakCounter.tsx # Animated streak bar
│   │   └── ActivityFeed.tsx # Recent lesson/quiz events
│   │
│   ├── quiz/
│   │   ├── QuizQuestion.tsx  # MCQ + True/False with reveal
│   │   └── QuizResult.tsx    # Score + pass/fail + CTA
│   │
│   └── certificate/
│       └── Certificate.tsx   # Printable certificate card
│
├── lib/
│   ├── utils.ts            # cn(), formatDate(), timeAgo(), etc.
│   ├── constants.ts        # Nav links, goals, levels, stats
│   └── mockData.ts         # All mock data (users, programs, lessons, quizzes)
│
└── types/
    └── index.ts            # All TypeScript interfaces
```

---

## SSR vs CSR Decision Map

| Page | Rendering | Reason |
|---|---|---|
| `/` (Landing) | **SSR** | SEO, static marketing content |
| `/auth/login` | **CSR** | Interactive form, no SEO needed |
| `/auth/signup` | **CSR** | Interactive form with validation |
| `/auth/forgot-password` | **CSR** | Multi-step OTP flow |
| `/onboarding` | **CSR** | 4-step interactive wizard |
| `/dashboard` | **SSR** | Initial data fetch for fast FCP |
| `/learn/[day]` | **SSR** | Lesson content is pre-renderable |
| `/quiz/[day]` | **CSR** | Interactive question state machine |
| `/progress` | **SSR** | Read-only progress data |
| `/certificate` | **SSR** | Static certificate display |
| `/profile` | **CSR** | Live form updates + toggles |
| `/admin` | **SSR** | Analytics data rendered server-side |

---

## Backend Integration Notes

All data is currently mocked in `src/lib/mockData.ts`. To connect a real backend:

1. **Authentication**: Replace mock with `next-auth` + JWT session
2. **Database**: Add Prisma schema + PostgreSQL connection
3. **API Routes**: Add `src/app/api/` handlers for each module
4. **Protected Routes**: Add `middleware.ts` at root for route protection
5. **Real Data Fetching**: Replace mock imports in server components with `prisma.xxx.findUnique()`

---

## Design System

**Colors**: Dark navy (`#060D1A`) base · Blue (`#2563EB`) primary · Cyan accent · Emerald success · Amber streaks

**Animations**: Framer Motion `fadeInUp` + `stagger` patterns · Spring transitions · Scroll-triggered reveals

**Typography**: Inter (Google Fonts) · Bold headings · Gradient text utility

---

Built by **NexroLab** · For **EloyLab** · v1.0 MVP
