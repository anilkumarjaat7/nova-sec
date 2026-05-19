import { defaultAc } from "better-auth/plugins/admin/access";
import type { AppRole } from "@/types";

export const appRoles: AppRole[] = ["ADMIN", "EMPLOYEE", "SELLER"];

export const betterAuthRoles = {
  ADMIN: defaultAc.newRole({
    user: ["create", "list", "set-role", "ban", "impersonate", "delete", "set-password", "get", "update"],
    session: ["list", "revoke", "delete"],
  }),
  EMPLOYEE: defaultAc.newRole({
    user: ["list", "get", "update"],
    session: [],
  }),
  SELLER: defaultAc.newRole({
    user: ["get"],
    session: [],
  }),
};

export const rolePermissions: Record<AppRole, string[]> = {
  ADMIN: [
    "users.manage",
    "employees.manage",
    "sellers.manage",
    "products.manage",
    "orders.manage",
    "blogs.manage",
    "settings.manage",
    "analytics.view",
    "media.manage",
    "contacts.manage",
  ],
  EMPLOYEE: [
    "tasks.manage",
    "orders.update",
    "customers.manage",
    "analytics.limited",
    "profile.update",
  ],
  SELLER: [
    "products.create",
    "products.own.update",
    "media.own.upload",
    "orders.own.manage",
    "analytics.own.view",
    "profile.update",
  ],
};

export const roleHome: Record<AppRole, string> = {
  ADMIN: "/admin",
  EMPLOYEE: "/employee",
  SELLER: "/seller",
};

export function normalizeRole(role?: string | null): AppRole {
  if (role === "ADMIN" || role === "EMPLOYEE" || role === "SELLER") {
    return role;
  }

  return "SELLER";
}

export function can(role: AppRole, permission: string) {
  return rolePermissions[role].includes(permission);
}
