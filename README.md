# Next React Virtual Demo - Email App — Dark Mode

A Next.js email list application with dark mode toggle functionality.

## Prerequisites
- Node.js 18+ (LTS recommended)
- npm 9+

## Install
```bash
cd output/web-app
npm install
```

## Run (Development)
```bash
npm run dev
# Open http://localhost:3000
```

## Build & Start (Production)
```bash
npm run build
npm start
```

## Type Check
```bash
npx tsc --noEmit
```

## Backend / DB
This app is entirely self-contained. There is no backend server or database. All 100 mock emails are generated in-memory at build/request time. No environment variables required.

## Features
- Dark mode toggle with localStorage persistence
- System preference detection on first visit
- Global SEO optimization with proper meta tags, Open Graph, and Twitter Cards
- Accessible navigation with skip links, ARIA labels, and keyboard support
- Consistent header with responsive navigation and email count indicator
- Semantic HTML5 structure with proper heading hierarchy
- Mobile-first responsive design with Material UI
