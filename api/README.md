# DBI API

## Setup
```bash
cp .env.example .env
npm install
npx prisma generate
npx prisma db push
npm start
```

## Endpoints
- `GET /health`
- `GET /leads`
- `POST /leads`
