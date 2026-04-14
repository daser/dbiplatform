# DBI Funnel Monorepo

This package contains the proper split structure:

- `web/` → Next.js frontend for Vercel
- `api/` → Express + Prisma backend for Railway

## Local development

### Start the API
```bash
cd api
cp .env.example .env
npm install
npx prisma generate
npx prisma db push
npm start
```

### Start the web app
```bash
cd web
cp .env.local.example .env.local
npm install
npm run dev
```

## Deployment

### Web → Vercel
Set:
```env
NEXT_PUBLIC_API_URL=https://your-api.up.railway.app
```

### API → Railway
Set:
```env
PORT=5000
DATABASE_URL=your_postgres_connection_string
FRONTEND_URL=https://your-vercel-domain.vercel.app
```
