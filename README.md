# Nova Worldwide

Production-ready luxury business website and role-based dashboard built with Next.js App Router, TypeScript, Tailwind CSS v4, Prisma ORM, PostgreSQL, Better Auth, Cloudinary, Radix UI patterns, Recharts, React Hook Form, Zod, and TipTap.

## Local Development

```bash
npm install --legacy-peer-deps
cp .env.example .env
npm run prisma:generate
npm run dev
```

Open `http://localhost:3000`.

## Database

```bash
npm run prisma:migrate
npm run seed
```

The Prisma schema includes Better Auth tables plus users, roles, products, categories, orders, blogs, contact messages, testimonials, FAQs, media, notifications, employee tasks, seller analytics, settings, and activity logs.

## Verification

```bash
npm run lint
npm run build
```

See `DEPLOYMENT.md` for production setup.
