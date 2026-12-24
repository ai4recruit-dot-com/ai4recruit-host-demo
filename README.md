# ai4recruit-host-demo

A lightweight React + Vite demo landing page for testing Vercel hosting.

## Requirements
- Node.js 18 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Deploy to Vercel
1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Vercel should detect Vite automatically.
4. Use `npm run build` as the build command and `dist` as the output directory.

`vercel.json` includes a rewrite for client-side routes.
