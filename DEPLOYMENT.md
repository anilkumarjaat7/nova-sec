# Deployment Guide

## 1. Configure Environment

Copy `.env.example` to `.env` locally and set production values in your host:

- `DATABASE_URL`
- `BETTER_AUTH_SECRET`
- `BETTER_AUTH_URL`
- `NEXT_PUBLIC_APP_URL`
- SMTP variables
- Cloudinary variables

## 2. Database

Run Prisma generation and migrations:

```bash
npm run prisma:generate
npm run prisma:deploy
```

For local development:

```bash
npm run prisma:migrate
npm run seed
```

## 3. Build

```bash
npm run build
npm run start
```

## 4. Production Notes

- Use PostgreSQL with SSL enabled.
- Rotate `BETTER_AUTH_SECRET` with a high-entropy value.
- Keep dashboard routes protected by `src/proxy.ts` and server-side `requireRole` checks.
- Configure Cloudinary upload folders per environment.
- Put SMTP credentials in the deployment platform secret store.
- Run `npm audit` during release hardening and review dependency advisories before launch.
