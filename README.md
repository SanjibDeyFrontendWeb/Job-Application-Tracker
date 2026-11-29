# Job Application Tracker

A React app to manage a job hunt: save remote openings, record every application and follow it from **Saved → Applied → Interview → Offer / Rejected**. Milestone 3 project, Option B.

All personal data stays in the browser (localStorage). There is no backend.

**Live link:** _to be added after the Vercel deployment_

## Features

- Public home page with searchable remote jobs
- Fake login (name only) with protected routes
- Add, edit and delete applications, with confirm-before-delete
- Change status straight from the card
- Dashboard stages and status badges link to the filtered list (`/applications?status=Offer`)
- Search by company, filter by status, sort by applied date
- Detail page with a dated notes timeline
- Dashboard: counts per status, upcoming interviews, response rate
- Explore Jobs: live [Remotive](https://remotive.com) listings with "Save to tracker", loading skeletons and error retry
- Dark mode, empty states, mobile and desktop layouts

## Screenshots

| Home | Dashboard |
|---|---|
| ![Home page](docs/screenshots/home.jpg) | ![Dashboard](docs/screenshots/dashboard.jpg) |

| Applications | Application detail |
|---|---|
| ![Applications](docs/screenshots/applications.jpg) | ![Detail with timeline](docs/screenshots/detail.jpg) |

![Explore Jobs](docs/screenshots/explore.jpg)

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
               ├─ Navbar ─ Button
               └─ <Outlet />
                  ├─ Home ─ Card, SearchInput, JobList
                  ├─ Login ─ Card, FormInput, Button
                  └─ ProtectedRoute
                     ├─ Dashboard ─ PageHeader, StatBox, Card, Badge, EmptyState
                     ├─ Applications
                     │  ├─ FilterBar ─ SearchInput
                     │  ├─ ApplicationCard ─ Card, CompanyAvatar, Badge, StatusSelect, Button
                     │  ├─ EmptyState
                     │  └─ ConfirmDialog ─ Modal
                     ├─ ApplicationEditor ─ ApplicationForm ─ FormInput, Button
                     ├─ ApplicationDetail ─ Badge, StatusSelect, NotesTimeline, ConfirmDialog
                     └─ ExploreJobs ─ SearchInput, FormInput, JobList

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
- `useJobs`: loading, error and retry for the listings, with a 6-hour cache and request cancelling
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

- Job data comes from the Remotive API and links back to Remotive. Remotive asks for only a few requests a day, so results are cached for 6 hours.
- Data is per browser. Clearing site data removes it.
