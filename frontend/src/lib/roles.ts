export type UserRole = "admin" | "support" | "sales";

export const roleConfig: Record<
  UserRole,
  { label: string; description: string; initials: string }
> = {
  admin: {
    label: "Admin",
    description: "Full access · AI + workflows",
    initials: "AD",
  },
  support: {
    label: "Support Agent",
    description: "Inbox, customers, knowledge base",
    initials: "SA",
  },
  sales: {
    label: "Sales Agent",
    description: "Inbox, leads, customer pipeline",
    initials: "SL",
  },
};

const accessByRole: Record<UserRole, string[]> = {
  admin: [
    "/dashboard",
    "/dashboard/inbox",
    "/dashboard/leads",
    "/dashboard/workflows",
    "/dashboard/customers",
    "/dashboard/knowledge",
    "/dashboard/integrations",
  ],
  support: [
    "/dashboard",
    "/dashboard/inbox",
    "/dashboard/customers",
    "/dashboard/knowledge",
  ],
  sales: [
    "/dashboard",
    "/dashboard/inbox",
    "/dashboard/leads",
    "/dashboard/customers",
  ],
};

export function canAccessRoute(href: string, role: UserRole): boolean {
  const allowed = accessByRole[role];
  return allowed.some(
    (path) => href === path || (path !== "/dashboard" && href.startsWith(path))
  );
}

export function filterNavByRole<T extends { href: string }>(items: T[], role: UserRole): T[] {
  return items.filter((item) => canAccessRoute(item.href, role));
}
