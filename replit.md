# NoDelivery

## Overview
NoDelivery is a React-based web app designed to help users break the food delivery habit, save money, and build streaks. It features onboarding, craving timers, check-ins, stats tracking, and settings.

## Tech Stack
- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS (via CDN), Google Fonts (Inter)
- **Icons**: lucide-react
- **Storage**: Browser localStorage (via storageService.ts)

## Project Structure
- `index.html` - HTML entry point
- `index.tsx` - React root render
- `App.tsx` - Main app component
- `components/` - UI components (Onboarding, CravingTimer, CheckInModal, StatsView, SettingsView, PaywallModal, Button)
- `services/storageService.ts` - localStorage persistence layer
- `types.ts` - TypeScript type definitions
- `vite.config.ts` - Vite configuration (port 5000, allowedHosts enabled)

## Running
- Development: `npm run dev` (port 5000)
- Build: `npm run build` (outputs to `dist/`)
- Deployment: Static site deployment from `dist/`

## Data Model (v3)
- `UserState`: Main state with settings, streak, logs, dayHistory, lastMilestone, trialStartDate
- `DayRecord`: Per-day tracking (date, checkedIn, deliveryFree, moneySaved, moneySpent, failReason)
- `StreakRecord`: Archived completed streaks (startDate, endDate, length)
- `CravingLog`: Individual craving events with date field for daily counting
- Storage key: `nodelivery_state_v3` with automatic migration from v2
- Day history updates are idempotent per date (find-and-replace, never duplicate push)

## Key UX Flows
- **Craving intervention**: 5-stage (intro -> countdown with progress ring -> decision -> success celebration with confetti -> failure with reason logging)
- **Daily check-in**: 3-stage (ask -> success celebration with stats -> failure detail with reason + money input)
- **Milestones**: Automatic celebrations at Day 7, 30, 60, 100
- **Free tier**: 3 craving delays/day, dedicated paywall when exceeded
- **Stats**: Real calendar with check-in dots, last 7 days savings chart, craving stats

## Components
- `CravingTimer.tsx` - 5-stage craving intervention flow
- `CheckInModal.tsx` - 3-stage daily check-in flow
- `MilestoneModal.tsx` - Milestone celebration modal
- `CravingLimitPaywall.tsx` - Free tier craving limit paywall
- `StatsView.tsx` - Stats tab with real calendar and chart data
- `SettingsView.tsx` - Editable settings with modal editing
- `PaywallModal.tsx` - General Pro upgrade paywall
- `Onboarding.tsx` - 3-step onboarding flow
- `Button.tsx` - Reusable button component

## Recent Changes
- 2026-02-16: Initial Replit setup - configured Vite for port 5000, enabled allowedHosts, removed importmap from index.html (Vite handles module resolution), configured static deployment.
- 2026-02-16: Upgraded data model to v3 with day history, streak history, trial tracking, v2->v3 migration
- 2026-02-16: Rewrote craving flow (5-stage), check-in flow (3-stage), added milestone celebrations
- 2026-02-16: Added free tier craving limit (3/day) with paywall, real Stats tab data, editable Settings
- 2026-02-16: Fixed state mutation bugs - idempotent day history updates, proper money tracking on craving failures
