# Deploying to Vercel

This project deploys to Vercel from the repository root.

## Vercel Settings

- Framework Preset: `Vite`
- Install Command: `npm install`
- Build Command: `npm run build`
- Output Directory: `dist`
- Root Directory: leave empty / repository root

## API

Vercel uses `api/chat.js` as the production serverless API route.

The frontend calls:

```txt
/api/chat
```

So no production API URL is required while frontend and API are deployed together on Vercel.

## Environment Variables

For this mock version, no production environment variables are required.

For local development, copy:

```bash
cp .env.example .env
```

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

## Local Commands

```bash
npm install
npm run dev
npm run server
```

Or run both:

```bash
npm run dev:all
```
