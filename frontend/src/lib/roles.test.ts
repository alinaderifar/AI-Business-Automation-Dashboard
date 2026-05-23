import { describe, expect, it } from "vitest";
import { canAccessRoute, filterNavByRole, roleConfig } from "./roles";

const navItems = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/inbox", label: "Inbox" },
  { href: "/dashboard/leads", label: "Leads" },
  { href: "/dashboard/workflows", label: "Workflows" },
  { href: "/dashboard/customers", label: "Customers" },
  { href: "/dashboard/knowledge", label: "Knowledge" },
  { href: "/dashboard/integrations", label: "Integrations" },
];

describe("roles", () => {
  it("defines config for all roles", () => {
    expect(roleConfig.admin.label).toBe("Admin");
    expect(roleConfig.support.initials).toBe("SA");
    expect(roleConfig.sales.initials).toBe("SL");
  });

  it("allows admin to access all dashboard routes", () => {
    navItems.forEach((item) => {
      expect(canAccessRoute(item.href, "admin")).toBe(true);
    });
  });

  it("restricts support from leads and workflows", () => {
    expect(canAccessRoute("/dashboard/inbox", "support")).toBe(true);
    expect(canAccessRoute("/dashboard/knowledge", "support")).toBe(true);
    expect(canAccessRoute("/dashboard/leads", "support")).toBe(false);
    expect(canAccessRoute("/dashboard/workflows", "support")).toBe(false);
  });

  it("restricts sales from workflows and knowledge", () => {
    expect(canAccessRoute("/dashboard/leads", "sales")).toBe(true);
    expect(canAccessRoute("/dashboard/workflows", "sales")).toBe(false);
    expect(canAccessRoute("/dashboard/knowledge", "sales")).toBe(false);
  });

  it("filters navigation items by role", () => {
    const supportNav = filterNavByRole(navItems, "support");
    expect(supportNav.map((i) => i.href)).not.toContain("/dashboard/leads");
    expect(supportNav.map((i) => i.href)).toContain("/dashboard/inbox");

    const salesNav = filterNavByRole(navItems, "sales");
    expect(salesNav.map((i) => i.href)).toContain("/dashboard/leads");
    expect(salesNav.map((i) => i.href)).not.toContain("/dashboard/workflows");
  });

  it("allows nested customer profile routes", () => {
    expect(canAccessRoute("/dashboard/customers/1", "sales")).toBe(true);
    expect(canAccessRoute("/dashboard/customers/1", "support")).toBe(true);
  });
});
