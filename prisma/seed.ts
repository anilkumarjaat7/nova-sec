import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { hashPassword } from "better-auth/crypto";

const adapter = new PrismaPg({
  connectionString:
    process.env.DATABASE_URL ||
    "postgresql://postgres:postgres@localhost:5432/nova?schema=public",
});
const prisma = new PrismaClient({ adapter });

const roles = [
  {
    name: "ADMIN",
    label: "Administrator",
    description: "Full access to users, employees, sellers, products, orders, CMS, settings, media, and analytics.",
    permissions: ["users.manage", "products.manage", "orders.manage", "blogs.manage", "settings.manage"],
  },
  {
    name: "EMPLOYEE",
    label: "Employee",
    description: "Assigned tasks, order updates, customer operations, limited analytics, and profile updates.",
    permissions: ["tasks.manage", "orders.update", "customers.manage", "analytics.limited"],
  },
  {
    name: "SELLER",
    label: "Seller",
    description: "Own product catalog, images, seller orders, sales analytics, and profile updates.",
    permissions: ["products.create", "products.own.update", "orders.own.manage", "analytics.own.view"],
  },
];

const seedUsers = [
  {
    id: "seed-admin",
    role: "ADMIN",
    name: process.env.ADMIN_NAME || "Ava Sterling",
    email: process.env.ADMIN_EMAIL || "admin@nova.test",
    password: process.env.ADMIN_PASSWORD || "Admin@12345",
  },
  {
    id: "seed-employee",
    role: "EMPLOYEE",
    name: process.env.EMPLOYEE_NAME || "Milan Shah",
    email: process.env.EMPLOYEE_EMAIL || "employee@nova.test",
    password: process.env.EMPLOYEE_PASSWORD || "Employee@12345",
  },
  {
    id: "seed-seller",
    role: "SELLER",
    name: process.env.SELLER_NAME || "Lina Hart",
    email: process.env.SELLER_EMAIL || "seller@nova.test",
    password: process.env.SELLER_PASSWORD || "Seller@12345",
    company: process.env.SELLER_COMPANY || "Hart Display Systems",
  },
];

async function upsertSeedUser(user: (typeof seedUsers)[number]) {
  if (user.password.length < 8) {
    throw new Error(`${user.role}_PASSWORD must be at least 8 characters.`);
  }

  const role = await prisma.role.findUniqueOrThrow({
    where: { name: user.role },
  });

  const existingById = await prisma.user.findUnique({
    where: { id: user.id },
  });

  const savedUser = existingById
    ? await prisma.user.update({
        where: { id: user.id },
        data: {
          name: user.name,
          email: user.email.toLowerCase(),
          emailVerified: true,
          role: user.role,
          company: "company" in user ? user.company : null,
        },
      })
    : await prisma.user.upsert({
        where: { email: user.email.toLowerCase() },
        create: {
          id: user.id,
          name: user.name,
          email: user.email.toLowerCase(),
          emailVerified: true,
          role: user.role,
          company: "company" in user ? user.company : undefined,
        },
        update: {
          name: user.name,
          emailVerified: true,
          role: user.role,
          company: "company" in user ? user.company : null,
        },
      });

  await prisma.userRole.deleteMany({
    where: {
      userId: savedUser.id,
      roleId: { not: role.id },
    },
  });

  await prisma.userRole.upsert({
    where: {
      userId_roleId: {
        userId: savedUser.id,
        roleId: role.id,
      },
    },
    create: {
      userId: savedUser.id,
      roleId: role.id,
    },
    update: {},
  });

  const password = await hashPassword(user.password);
  const credentialAccount = await prisma.account.findFirst({
    where: {
      userId: savedUser.id,
      providerId: "credential",
    },
  });

  if (credentialAccount) {
    await prisma.account.update({
      where: { id: credentialAccount.id },
      data: {
        accountId: savedUser.id,
        password,
      },
    });
  } else {
    await prisma.account.create({
      data: {
        id: `${savedUser.id}-credential`,
        accountId: savedUser.id,
        providerId: "credential",
        userId: savedUser.id,
        password,
      },
    });
  }

  return savedUser;
}

async function main() {
  for (const role of roles) {
    await prisma.role.upsert({
      where: { name: role.name },
      create: role,
      update: role,
    });
  }

  const [admin, , seller] = await Promise.all(seedUsers.map(upsertSeedUser));

  const category = await prisma.category.upsert({
    where: { slug: "premium-display" },
    create: {
      name: "Premium Display",
      slug: "premium-display",
      description: "Luxury display systems and reusable event assets.",
    },
    update: {},
  });

  await prisma.product.upsert({
    where: { slug: "monolith-reception-bar" },
    create: {
      name: "Monolith Reception Bar",
      slug: "monolith-reception-bar",
      description: "A modular stone-look reception counter with integrated storage and LED accenting.",
      short: "Premium modular reception counter.",
      price: 14800,
      status: "ACTIVE",
      inventory: 6,
      sku: "NV-MONO-001",
      sellerId: seller.id,
      categoryId: category.id,
    },
    update: { status: "ACTIVE", sellerId: seller.id, categoryId: category.id },
  });

  const blogCategory = await prisma.blogCategory.upsert({
    where: { slug: "strategy" },
    create: { name: "Strategy", slug: "strategy" },
    update: {},
  });

  await prisma.blog.upsert({
    where: { slug: "premium-exhibition-design-sales-lift" },
    create: {
      title: "How premium exhibition design creates measurable sales lift",
      slug: "premium-exhibition-design-sales-lift",
      excerpt: "A framework for connecting spatial design decisions to qualified meetings and pipeline quality.",
      content: "<p>Luxury exhibition design works when brand theater and commercial intent operate together.</p>",
      markdown: "Luxury exhibition design works when brand theater and commercial intent operate together.",
      status: "PUBLISHED",
      publishedAt: new Date(),
      authorId: admin.id,
      categoryId: blogCategory.id,
    },
    update: { status: "PUBLISHED" },
  });

  await prisma.settings.upsert({
    where: { key: "brand" },
    create: {
      key: "brand",
      group: "general",
      value: {
        name: "Nova Worldwide",
        supportEmail: "studio@nova-worldwide.com",
      },
    },
    update: {
      value: {
        name: "Nova Worldwide",
        supportEmail: "studio@nova-worldwide.com",
      },
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
