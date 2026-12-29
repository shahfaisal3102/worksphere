# WorkSphere

WorkSphere is a project-management web application and reusable UI component
workspace built with Next.js, React, TypeScript, Mantine, and Tailwind CSS.

The repository currently presents the core project, task, team, dashboard, and
account-management interface. It includes interactive UI examples and
prototype flows, while live data persistence, authentication, and API
integration are not yet implemented.

## Table of Contents

- [Project Overview](#project-overview)
- [Implemented Features](#implemented-features)
- [Technology Stack](#technology-stack)
- [Application Routes](#application-routes)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Configuration](#configuration)
- [Current Development Status](#current-development-status)
- [Deployment](#deployment)
- [Contributing](#contributing)

## Project Overview

WorkSphere is designed around common project-management workflows:

- monitoring workspace statistics;
- browsing and managing projects;
- viewing project details;
- tracking task statuses;
- reviewing team members;
- creating and deleting project records through UI flows;
- reusing a consistent set of application components.

The interface is primarily built from Mantine components, with Tailwind CSS
utility classes available for layout and styling. Feature components are
organized separately from generic UI primitives so they can be reused or
extended as backend functionality is added.

## Implemented Features

### Dashboard

- summary cards for total projects, active tasks, team members, and overdue
  tasks;
- responsive card layout using Mantine's `SimpleGrid`;
- icon-backed statistics using Tabler Icons.

### Projects

- project search and pagination UI;
- project creation modal and form examples;
- project cards with status, due date, description, and member avatars;
- project table and action menu examples;
- project description, schedule, and member forms;
- project details tabs;
- delete confirmation/action UI;
- loading and empty-state examples;
- view-switching controls.

### Tasks

- task status tracker with Pending, In Progress, and Completed states;
- previous-status display;
- task table, checklist, and pagination components.

### Teams

- team member presentation component;
- reusable avatar and badge components for identifying members and statuses.

### Authentication and Account UI

- route placeholders for login and settings;
- reusable form controls and user-interface primitives for future account
  flows.

### Shared UI

The `src/components` directory contains reusable controls, including:

- buttons, inputs, textareas, selects, and multi-select controls;
- cards, badges, avatars, tables, pagination, tooltips, and modals;
- confirmation dialogs;
- date-picker integration;
- loading indicators;
- empty states;
- form field and form action helpers.

## Technology Stack

| Area | Technology |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org/) App Router |
| UI library | [React 19](https://react.dev/) |
| Language | [TypeScript](https://www.typescript-lang.org/) |
| Component library | [Mantine 9](https://mantine.dev/) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com/) and CSS |
| Icons | [Tabler Icons](https://tabler.io/icons) |
| Forms | React Hook Form and Zod |
| State/data utilities | Zustand, TanStack React Query, Mantine Hooks |
| Date handling | Day.js and Mantine Dates |
| Charts | Recharts |
| Drag and drop | dnd-kit |
| Data access (prepared dependency) | Prisma |
| Testing | Vitest |
| Linting | ESLint 9 with Next.js rules |

## Application Routes

| Route | Purpose |
| --- | --- |
| `/` | Main component and feature showcase |
| `/dashboard` | Dashboard route |
| `/projects` | Projects management interface |
| `/projects/[projectId]` | Individual project-details route |
| `/tasks` | Task status tracking interface |
| `/login` | Login route |
| `/settings` | Settings route |

The page files under `src/app` use the Next.js App Router convention. Some
routes are currently placeholders or host examples of components rather than
complete end-to-end application screens.

## Project Structure

```text
worksphere/
|-- public/                     # Static assets
|-- src/
|   |-- app/                    # App Router layouts, routes, and global styles
|   |   |-- dashboard/
|   |   |-- login/
|   |   |-- projects/
|   |   |   `-- [projectId]/
|   |   |-- settings/
|   |   |-- tasks/
|   |   |-- layout.tsx
|   |   |-- page.tsx
|   |   `-- globals.css
|   |-- components/
|   |   |-- data-display/       # Cards, tables, pagination, and empty states
|   |   |-- forms/              # Shared form controls and actions
|   |   |-- layout/             # Layout components such as the sidebar
|   |   `-- ui/                 # Reusable low-level application controls
|   |-- features/
|   |   |-- dashboard/          # Dashboard-specific components
|   |   |-- projects/           # Project management components
|   |   |-- tasks/              # Task management components
|   |   `-- teams/              # Team components
|   |-- hooks/                  # Shared React hooks
|   |-- lib/                    # Theme, utilities, validation, auth, and data helpers
|   |-- providers/              # Global application providers
|   `-- types/                  # Shared TypeScript types
|-- eslint.config.mjs
|-- next.config.ts
|-- package.json
|-- package-lock.json
`-- tsconfig.json
```

The `@/*` TypeScript alias maps to `src/*`, as configured in `tsconfig.json`.
For example, `@/components/ui/app-button` resolves to
`src/components/ui/app-button`.

## Getting Started

### Prerequisites

- Node.js 20 or newer is recommended for the installed Next.js version.
- npm (included with Node.js), or an alternative package manager of your choice.

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/shahfaisal3102/worksphere.git
   cd worksphere
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

The development server supports automatic refresh as source files change.

### Production Build

Create an optimized production build:

```bash
npm run build
```

Start the production server after building:

```bash
npm start
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Next.js development server |
| `npm run build` | Creates an optimized production build |
| `npm start` | Starts the production server |
| `npm run lint` | Runs ESLint across the project |
| `npm test` | Runs Vitest tests once |
| `npm run test:watch` | Runs Vitest in watch mode |

Before submitting changes, it is useful to run:

```bash
npm run lint
npm test
npm run build
```

No project-specific test suite is currently present, so `npm test` may report
that no tests were discovered until tests are added.

## Configuration

### Mantine

`src/providers/app-providers.tsx` wraps the application in `MantineProvider`.
The global theme is defined in `src/lib/theme.ts` and configures:

- blue as the primary color;
- Inter as the application and heading font;
- medium-radius controls;
- shared spacing values.

The application also uses Mantine's notification system.

### Tailwind CSS

Tailwind CSS is imported from `src/app/globals.css`. The project combines
Tailwind utilities with Mantine components and custom CSS variables.

### Next.js

`next.config.ts` enables the React Compiler and provides a Tailwind CSS
Turbopack rule.

### Environment Variables

The current UI does not require a mandatory environment variable to run.
Environment variables may become necessary when authentication, database
access, external APIs, or deployment services are connected. Document and
validate any newly introduced variables rather than committing secrets.

### Database and Authentication

Prisma is included as a dependency, but the repository does not currently
contain a Prisma schema or a configured database workflow. Authentication
pages and feature folders are present, but real sign-in, authorization,
session handling, and protected routes are not implemented.

## Current Development Status

This repository is a frontend/UI foundation rather than a complete production
project-management service. Several components use static or local example
data, and form submissions may simulate behavior with alerts or timers.

Expected integration work includes:

- adding real API routes or server actions;
- defining Prisma models and database migrations;
- implementing authentication and authorization;
- persisting projects, tasks, teams, and members;
- replacing static dashboard numbers and example records;
- adding loading, error, success, and empty states connected to real data;
- implementing route protection;
- expanding automated tests;
- adding end-to-end user flows.

## Deployment

The application can be deployed on any platform that supports a Next.js
Node.js server or the platform's supported Next.js build adapter.

For Vercel, import the repository and use the default Next.js build settings:

- Build command: `npm run build`
- Output: managed by Next.js
- Install command: `npm install`

If environment variables or a database are added later, configure those values
in the deployment platform and keep secrets out of the repository.

## Contributing

1. Create a focused branch.
2. Follow the existing feature/component organization.
3. Prefer the shared components in `src/components` over duplicate controls.
4. Use strict TypeScript and the existing `@/*` import alias.
5. Run linting, tests, and a production build before opening a pull request.

## License

No license has been specified in the repository. Add a license file and update
this section if the project is intended for distribution or reuse.
