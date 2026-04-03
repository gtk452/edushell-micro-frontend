# EduShell — Micro-Frontend Platform

A large-scale education platform with plugin-based micro-frontend architecture. Each feature is an independently deployed module, enabling parallel development across teams — inspired by work at Pearson.

## Tech Stack
- React 18 + Next.js 14
- Webpack Module Federation
- Styled Components
- TypeScript

## Architecture
```
shell-app/          ← Host application
├── courses-mfe/    ← Courses micro-frontend
├── profile-mfe/    ← Profile micro-frontend
└── dashboard-mfe/  ← Dashboard micro-frontend
```

## Features
- Plugin-based micro-frontend architecture
- Independent module deployment per team
- Shared component library via Module Federation
- Dynamic remote loading at runtime

## Getting Started
```bash
npm install
npm run dev
```

## Scripts
| Command | Description |
|---------|-------------|
| `npm run dev` | Start all MFEs in parallel |
| `npm run build` | Production build |
| `npm run test` | Run unit tests |
