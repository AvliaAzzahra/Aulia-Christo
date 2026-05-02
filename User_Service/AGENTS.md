# Kita Bisa - Next.js Project Instructions

This is a Next.js application using the pages router for file-based routing. The project is containerized with Docker for development.

## Development Setup
- Run the app with `docker-compose up` (includes hot reload on port 3000)
- Alternative: `npm run dev` (requires local Node.js)

## Build & Deploy
- Build: `npm run build`
- Start production: `npm start`

## Database
- Uses PostgreSQL via Neon (serverless)
- Connection via `DATABASE_URL` environment variable (loaded from `.env`)

## Key Files
- [pages/index.js](pages/index.js): Main home page (Indonesian UI)

## Conventions
- No TypeScript, ESLint, or testing framework configured
- Inline styles only (no CSS framework)
- API routes can be added under `pages/api/`

## Pitfalls
- `.env` file is committed to repo (consider using `.env.local` for secrets)
- No error handling or custom error pages implemented</content>
<parameter name="filePath">c:\Users\aulia\Pemrograman_Tugas_2\Kita_Bisa\AGENTS.md