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

## Recent Changes
- 2026-02-16: Initial Replit setup - configured Vite for port 5000, enabled allowedHosts, removed importmap from index.html (Vite handles module resolution), configured static deployment.
