"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import type { UserRole } from "@/lib/roles";
import { canAccessRoute } from "@/lib/roles";

const STORAGE_KEY = "opsai-demo-role";

type RoleContextValue = {
  role: UserRole;
  setRole: (role: UserRole) => void;
};

const RoleContext = createContext<RoleContextValue | null>(null);

export function RoleProvider({ children }: { children: React.ReactNode }) {
  const [role, setRoleState] = useState<UserRole>("admin");
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY) as UserRole | null;
    if (stored && ["admin", "support", "sales"].includes(stored)) {
      setRoleState(stored);
    }
  }, []);

  const setRole = useCallback(
    (next: UserRole) => {
      setRoleState(next);
      localStorage.setItem(STORAGE_KEY, next);
      if (!canAccessRoute(pathname, next)) {
        router.push("/dashboard");
      }
    },
    [pathname, router]
  );

  const value = useMemo(() => ({ role, setRole }), [role, setRole]);

  return <RoleContext.Provider value={value}>{children}</RoleContext.Provider>;
}

export function useRole() {
  const ctx = useContext(RoleContext);
  if (!ctx) {
    throw new Error("useRole must be used within RoleProvider");
  }
  return ctx;
}
