# OrbitMeet

OrbitMeet is a meeting-focused CRM dashboard demo for tracking client problems, meeting notes, reports, and follow-up tasks.

**Live demo:** [orbitmeet-five.vercel.app](https://orbitmeet-five.vercel.app/)

## Features

- CRM dashboard with sample client leads, problems, meetings, and tasks
- Meeting schedule and meeting selection
- Add and categorize meeting notes, update meeting goals, and simulate transcript notes
- Generate a structured one-touch meeting report from meeting notes
- Turn report action items or client problems into tasks
- Browse report archives, task lists, problem details, notifications, and profile controls
- Responsive interface styled with Tailwind CSS

## Technology

- **React 18** for the user interface and component state
- **Vite 6** for local development and production builds
- **Tailwind CSS 4** with the Vite plugin for styling
- **Lucide React** for icons
- **JavaScript (ES modules)** for app logic and sample data
- **Vercel** for the live deployment

## Data storage and database

This version does **not** have a server-side database or backend API.

- Sample meetings, leads, and tasks are defined in `src/data/crmData.js`.
- The app keeps meeting notes, task changes, generated reports, and other workspace state in React memory. Those changes are not currently persisted between page reloads.
- Demo user/profile records are saved in the browser's `localStorage` under `orbitmeet_registered_users`. This storage is local to that browser and is not shared across devices or users.
- Login and signup are client-side demo flows, not production authentication. Do not enter real passwords or sensitive customer information.

To support real multi-user data, the project would need a backend database and API, plus secure authentication and authorization. No database provider or schema is configured in this repository yet.

## How the app works

1. The dashboard loads its example CRM data from `src/data/crmData.js`.
2. A user enters through the demo login or signup screen.
3. Users can select a meeting, add categorized notes, edit the goal, or simulate notes from the sample transcript queue.
4. The one-touch report generator in `src/utils/summarizer.js` organizes notes into findings, decisions, metrics, and action items. It is local JavaScript logic; it does not call an AI service.
5. Action items can be added to the task list, and task status changes update the dashboard during the current session.
6. Navigating among dashboard sections displays meetings, leads/problems, tasks, the report archive, and schedule views.

## Run locally

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Vite prints a local URL (usually `http://localhost:5173`) in the terminal.

## Build and preview

Create a production build:

```bash
npm run build
```

The generated static site is written to `dist/`. To preview the build locally:

```bash
npm run preview
```

## Project structure

```text
src/
  components/   UI sections, panels, and modals
  data/         Initial sample CRM data
  utils/        Local report-generation logic
  App.jsx       Main app state and workflow coordination
  index.css     Global styles
  main.jsx      React entry point
```

## Deployment

The app is deployed on Vercel from the GitHub `main` branch. The Vite build command is `npm run build`, and the output directory is `dist`. No environment variables are currently required.
