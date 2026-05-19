"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema,
} from "@/lib/validators";

type AuthMode = "login" | "register" | "forgot" | "reset" | "verify";

const endpointByMode: Record<AuthMode, string> = {
  login: "/api/auth/sign-in/email",
  register: "/api/auth/sign-up/email",
  forgot: "/api/auth/forget-password",
  reset: "/api/auth/reset-password",
  verify: "/api/auth/send-verification-email",
};

export function AuthForm({ mode }: { mode: AuthMode }) {
  return (
    <Suspense fallback={<AuthFormShell title="Loading secure form..." />}>
      <AuthFormInner mode={mode} />
    </Suspense>
  );
}

function AuthFormShell({ title }: { title: string }) {
  return (
    <Card className="mx-auto w-full max-w-md p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
        Nova Secure Access
      </p>
      <h1 className="mt-2 font-serif text-3xl font-semibold">{title}</h1>
    </Card>
  );
}

function AuthFormInner({ mode }: { mode: AuthMode }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token") ?? "";
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      token,
    },
  });

  const title = {
    login: "Welcome back",
    register: "Create your workspace",
    forgot: "Reset password",
    reset: "Choose a new password",
    verify: "Verify email",
  }[mode];

  async function onSubmit(values: Record<string, string>) {
    setError(null);
    setPending(true);

    const schema = {
      login: loginSchema,
      register: registerSchema,
      forgot: forgotPasswordSchema,
      reset: resetPasswordSchema,
      verify: forgotPasswordSchema,
    }[mode];
    const parsed = schema.safeParse(values);

    if (!parsed.success) {
      setPending(false);
      setError(parsed.error.issues[0]?.message ?? "Check the form values.");
      return;
    }

    const body =
      mode === "register"
        ? {
            name: values.name,
            email: values.email,
            password: values.password,
            callbackURL: "/admin",
          }
        : mode === "forgot"
          ? { email: values.email, redirectTo: "/reset-password" }
          : mode === "reset"
            ? { token: values.token, newPassword: values.password }
            : mode === "verify"
              ? { email: values.email, callbackURL: "/login" }
              : { email: values.email, password: values.password, callbackURL: "/admin" };

    const response = await fetch(endpointByMode[mode], {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    setPending(false);

    if (!response.ok) {
      const payload = await response.json().catch(() => null);
      setError(payload?.message ?? payload?.error?.message ?? "Authentication failed.");
      return;
    }

    toast.success(
      mode === "login"
        ? "Signed in"
        : mode === "register"
          ? "Account created. Check your email to verify."
          : "Request completed.",
    );

    if (mode === "login") router.push("/admin");
    if (mode === "reset") router.push("/login");
  }

  return (
    <Card className="mx-auto w-full max-w-md p-6">
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
          Nova Secure Access
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold">{title}</h1>
      </div>
      <form className="grid gap-4" onSubmit={form.handleSubmit(onSubmit)}>
        {mode === "register" ? (
          <label className="grid gap-2 text-sm font-medium">
            Name
            <Input autoComplete="name" {...form.register("name")} />
          </label>
        ) : null}
        {mode !== "reset" ? (
          <label className="grid gap-2 text-sm font-medium">
            Email
            <Input autoComplete="email" type="email" {...form.register("email")} />
          </label>
        ) : null}
        {mode === "login" || mode === "register" || mode === "reset" ? (
          <label className="grid gap-2 text-sm font-medium">
            Password
            <Input
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              type="password"
              {...form.register("password")}
            />
          </label>
        ) : null}
        {mode === "reset" ? (
          <label className="grid gap-2 text-sm font-medium">
            Reset token
            <Input {...form.register("token")} />
          </label>
        ) : null}
        {error ? <p className="rounded-md bg-red-500/10 p-3 text-sm text-red-400">{error}</p> : null}
        <Button disabled={pending} type="submit">
          {pending ? "Working..." : title}
        </Button>
      </form>
      <div className="mt-6 flex flex-wrap gap-3 text-sm text-muted-foreground">
        {mode !== "login" ? <Link href="/login">Login</Link> : null}
        {mode !== "register" ? <Link href="/register">Register</Link> : null}
        {mode !== "forgot" ? <Link href="/forgot-password">Forgot password?</Link> : null}
      </div>
    </Card>
  );
}
