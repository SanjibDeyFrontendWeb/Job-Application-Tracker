# Job Application Tracker

A React app to manage a job hunt: save remote openings, record every application and follow it from **Saved → Applied → Interview → Offer / Rejected**. Milestone 3 project, Option B.

All personal data stays in the browser (localStorage). There is no backend.

**Live link:** [hunt-jobs-app.vercel.app](https://hunt-jobs-app.vercel.app)  
**Code guide:** [hunt-jobs-app.vercel.app/guide](https://hunt-jobs-app.vercel.app/guide) explains every source file (plain HTML in `public/guide`).

## Features

- Public home page: full-screen photo slider with job search and live job counts, categories, latest openings, how it works, features and FAQ, with scroll and hover effects
- Fake login (name only) with protected routes
- Add, edit and delete applications, with confirm-before-delete
- Change status straight from the card
- Dashboard stages and status badges link to the filtered list (`/applications?status=Offer`)
- Search by company, filter by status, sort by applied date
- Detail page with a dated notes timeline
- Dashboard: counts per status, upcoming interviews, response rate
- Explore Jobs: 300+ live remote listings from [Jobicy](https://jobicy.com), [Remote OK](https://remoteok.com) and [Remotive](https://remotive.com), with "Save", loading skeletons and error retry
- Job filters: search, job role, type, experience, region, date posted, salary listed and sorting
- Category row with counts (including Information Technology), and a job role tag on each card
- Applications shown as a card grid
- Dark mode, empty states, mobile and desktop layouts

## Screenshots

![Home page](docs/screenshots/home.jpg)

![Home page sections](docs/screenshots/home-sections.jpg)

![Explore Jobs with filters](docs/screenshots/explore.jpg)

![Dashboard](docs/screenshots/dashboard.jpg)

![Applications](docs/screenshots/applications.jpg)

![Footer](docs/screenshots/footer.jpg)

## Tech stack

React 19, Vite, React Router, Context API, Tailwind CSS, Instrument Sans (self-hosted). No state library and no component library: the UI components are hand-built.

## Routes

| Route | Page | Access |
|---|---|---|
| `/` | Home | Public |
| `/login` | Login | Public |
| `/dashboard` | Dashboard | Protected |
| `/applications` | Applications | Protected |
| `/applications/new` | Add application | Protected |
| `/applications/:id` | Application detail (dynamic) | Protected |
| `/applications/:id/edit` | Edit application | Protected |
| `/explore` | Explore Jobs | Protected |

## Component tree

```
BrowserRouter
└─ ThemeProvider
   └─ AuthProvider
      └─ ApplicationsProvider
         └─ App
            └─ Layout
               ├─ Navbar ─ Logo, Button
               ├─ Footer ─ Logo
               └─ <Outlet />
                  ├─ Home ─ HeroSlider (HeroStats ─ CountUp), Categories, JobList, HowItWorks, Features, Faq, CallToAction (Reveal, Card)
                  ├─ Login ─ LoginPanel (Reveal), FormInput, Button
                  └─ ProtectedRoute
                     ├─ Dashboard ─ PageHeader, StatBox, Card, Badge, EmptyState
                     ├─ Applications
                     │  ├─ FilterBar ─ SearchInput
                     │  ├─ ApplicationCard ─ Card, CompanyAvatar, Badge, StatusSelect, Button
                     │  ├─ EmptyState
                     │  └─ ConfirmDialog ─ Modal
                     ├─ ApplicationEditor ─ ApplicationForm ─ FormInput, Button
                     ├─ ApplicationDetail ─ Badge, StatusSelect, NotesTimeline, ConfirmDialog
                     └─ ExploreJobs ─ JobFilters (SearchInput, FormInput), CategoryChips, JobList

JobList ─ JobCard (CompanyAvatar), SaveJobButton, Skeleton, EmptyState
```

## State: what lives where and why

| State | Where | Why |
|---|---|---|
| Applications | `ApplicationsProvider` (Context) | Dashboard, list, detail, editor and Explore all need it |
| Logged-in name | `AuthProvider` (Context) | The navbar and protected routes need it |
| Theme | `ThemeProvider` (Context) | Used by the layout, saved between visits |
| Search and sort | `Applications` page | **Lifted up:** `FilterBar` changes them, the list reads them |
| Status filter | The URL (`?status=`) | The dashboard and badges can link straight to a filtered list |
| Form inputs | `ApplicationForm`, `NotesTimeline`, `Login` | Nobody else needs half-typed text |
| Delete dialog | `Applications`, `ApplicationDetail` | Only that page uses it |

### Custom hooks

- `useLocalStorage`: `useState` that survives a refresh
- `useJobs`: loading, error and retry for the three job feeds, with a 6-hour cache and request cancelling
- `useApplications`, `useAuth`, `useTheme`: safe access to each context

### Response rate

Applications at Interview, Offer or Rejected, divided by all applications except Saved ones.

## Run locally

```
npm install
npm run dev
```

Other commands: `npm run build`, `npm run lint`.

## Notes

- Job data comes from the free feeds of Jobicy, Remote OK and Remotive. Each card links back to its source, as their terms ask. Results are cached for 6 hours.
- Category, job role, experience and region are worked out from each listing's text, so a few may be grouped wrongly.
- Photos are from [Unsplash](https://unsplash.com/license).
- Data is per browser. Clearing site data removes it.
