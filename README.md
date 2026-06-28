# MTSG Website

A modern, split-entry website for MTSG Air Conditioning.

- **Gateway** (`/`) — visitors choose **Commercial** or **Residential**
- **Commercial** (`/commercial`) — corporate HVAC & mechanical services
- **Residential** (`/residential`) — home air-conditioning installation, maintenance & repairs

## Quick start

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Build

```bash
npm run build
```

Static files are output to `dist/`. The app uses **React + TypeScript + Vite + Tailwind CSS + shadcn/ui** components.

## Notes

- The gateway is intentional: it lets MTSG present two distinct brands to two different audiences from a single codebase.
- In production, each branch can be deployed to its own domain or subdomain (e.g. `commercial.mtsg.com.au` and `mtsg.com.au`).
