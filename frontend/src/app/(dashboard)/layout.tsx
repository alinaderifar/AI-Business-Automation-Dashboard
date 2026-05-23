import { RouteGuard } from "@/components/dashboard/route-guard";
import { Sidebar } from "@/components/dashboard/sidebar";
import { RoleProvider } from "@/contexts/role-context";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RoleProvider>
      <RouteGuard>
        <div className="flex h-screen overflow-hidden bg-zinc-950">
          <Sidebar />
          <div className="flex min-w-0 flex-1 flex-col overflow-hidden">{children}</div>
        </div>
      </RouteGuard>
    </RoleProvider>
  );
}
