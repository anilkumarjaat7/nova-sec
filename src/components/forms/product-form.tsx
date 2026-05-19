"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { productSchema } from "@/lib/validators";
import { slugify } from "@/lib/utils";

export function ProductForm() {
  const [error, setError] = useState<string | null>(null);
  const form = useForm({
    defaultValues: {
      name: "",
      slug: "",
      description: "",
      price: "0",
      inventory: "0",
    },
  });

  async function onSubmit(values: Record<string, string>) {
    const parsed = productSchema.safeParse({
      ...values,
      slug: values.slug || slugify(values.name),
    });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check product fields.");
      return;
    }

    const response = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data),
    });

    if (!response.ok) {
      setError("Could not save product.");
      return;
    }

    toast.success("Product saved as draft.");
    form.reset();
  }

  return (
    <form className="grid gap-4" onSubmit={form.handleSubmit(onSubmit)}>
      <label className="grid gap-2 text-sm font-medium">
        Product name
        <Input {...form.register("name")} />
      </label>
      <label className="grid gap-2 text-sm font-medium">
        Slug
        <Input placeholder="auto-generated if empty" {...form.register("slug")} />
      </label>
      <label className="grid gap-2 text-sm font-medium">
        Description
        <Textarea {...form.register("description")} />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">
          Price
          <Input type="number" step="0.01" {...form.register("price")} />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Inventory
          <Input type="number" {...form.register("inventory")} />
        </label>
      </div>
      {error ? <p className="rounded-md bg-red-500/10 p-3 text-sm text-red-400">{error}</p> : null}
      <Button type="submit">Save Product</Button>
    </form>
  );
}
