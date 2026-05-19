"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { contactSchema } from "@/lib/validators";

export function ContactForm() {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      subject: "New business brief",
      message: "",
    },
  });

  async function onSubmit(values: Record<string, string>) {
    setError(null);
    const parsed = contactSchema.safeParse(values);

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check the form values.");
      return;
    }

    setPending(true);
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data),
    });
    setPending(false);

    if (!response.ok) {
      setError("We could not send your message. Please try again.");
      return;
    }

    form.reset();
    toast.success("Brief received. The Nova team will follow up shortly.");
  }

  return (
    <form className="grid gap-4" onSubmit={form.handleSubmit(onSubmit)}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">
          Name
          <Input {...form.register("name")} />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Email
          <Input type="email" {...form.register("email")} />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">
          Phone
          <Input {...form.register("phone")} />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Company
          <Input {...form.register("company")} />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-medium">
        Subject
        <Input {...form.register("subject")} />
      </label>
      <label className="grid gap-2 text-sm font-medium">
        Message
        <Textarea {...form.register("message")} />
      </label>
      {error ? <p className="rounded-md bg-red-500/10 p-3 text-sm text-red-400">{error}</p> : null}
      <Button disabled={pending} type="submit">
        {pending ? "Sending..." : "Send Brief"}
      </Button>
    </form>
  );
}
