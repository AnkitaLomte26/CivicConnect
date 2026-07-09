# CivicConnect

Frontend-only Proof of Concept for the Cisco Silver Flag CSR Hackathon — an AI-powered civic consultation platform for participative democracy.

CivicConnect lets citizens participate in local government consultations across web, voice, SMS, and IVR. Officials review AI-clustered consensus and publish auditable decision letters (Sabha Patra). All data and AI features are simulated for demonstration purposes.

## Features

- Citizen Dashboard
- Official Dashboard
- AI Consensus (Simulated)
- Consultation & Voting
- Sabha Patra (Decision Letter)
- Notifications
- Voice / SMS / IVR participation
- Analytics Dashboard
- QR + Audit Hash
- Responsive UI

## Tech Stack

- Next.js 16
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Framer Motion
- Recharts
- Lucide Icons

## Project Structure

| Directory | Purpose |
|-----------|---------|
| `app/` | Next.js App Router pages — landing, login, citizen portal, official console, and Cisco architecture |
| `components/` | Reusable UI — layout shells, feature components, and shadcn/ui primitives |
| `lib/` | Shared utilities — TypeScript types, session state, formatting helpers, and React context |
| `mock-data/` | Simulated JSON data — consultations, decisions, jurisdictions, notifications, and analytics |
| `public/` | Static assets — icons and placeholder images |

## Installation

```bash
pnpm install
```

## Run

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build

```bash
pnpm build
```

## Notes

- Frontend-only Proof of Concept
- Uses mock JSON data
- No backend or database
- AI features are simulated
- Built for Cisco Silver Flag CSR Hackathon

## Team

| Name | Role |
|------|------|
| Team Member 1 | _Role_ |
| Team Member 2 | _Role_ |
| Team Member 3 | _Role_ |
