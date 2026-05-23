"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/contexts/auth-context";
import { canAccessRoute } from "@/lib/roles";

export function RouteGuard({ children }: { children: React.ReactNode }) {
  const { role } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!canAccessRoute(pathname, role)) {
      router.replace("/dashboard");
    }
  }, [pathname, role, router]);

  return <>{children}</>;
}
