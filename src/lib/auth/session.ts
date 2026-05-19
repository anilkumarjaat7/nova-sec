import "server-only";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { auth } from "@/lib/auth/auth";
import { normalizeRole, roleHome } from "@/lib/auth/permissions";
import type { AppRole } from "@/types";

export const getSession = cache(async () => {
  return auth.api.getSession({
    headers: await headers(),
  });
});

export async function requireSession() {
  const session = await getSession();

  if (!session?.user) {
    redirect("/login");
  }

  return session;
}

export async function requireRole(allowed: AppRole[]) {
  const session = await requireSession();
  const role = normalizeRole(session.user.role);

  if (!allowed.includes(role)) {
    redirect(roleHome[role]);
  }

  return { ...session, role };
}
