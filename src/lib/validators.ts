import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.email("Enter a valid email address."),
  phone: z.string().optional(),
  company: z.string().optional(),
  subject: z.string().min(3, "Subject is required."),
  message: z.string().min(10, "Tell us a little more."),
  source: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.email("Enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

export const registerSchema = loginSchema.extend({
  name: z.string().min(2, "Name must be at least 2 characters."),
  role: z.enum(["SELLER", "EMPLOYEE"]).default("SELLER"),
});

export const forgotPasswordSchema = z.object({
  email: z.email("Enter a valid email address."),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(12, "Reset token is required."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

export const productSchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  description: z.string().min(20),
  price: z.coerce.number().positive(),
  categoryId: z.string().optional(),
  inventory: z.coerce.number().int().min(0).default(0),
});

export const blogSchema = z.object({
  title: z.string().min(3),
  slug: z.string().min(3),
  excerpt: z.string().min(20),
  content: z.string().min(20),
  markdown: z.string().optional(),
  coverImage: z.string().url().optional(),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).default("DRAFT"),
});
