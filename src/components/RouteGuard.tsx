"use client";

import NotFound from "@/app/not-found";
import { routes } from "@/resources";
import { usePathname } from "next/navigation";

interface RouteGuardProps {
  children: React.ReactNode;
}

function isRouteEnabled(pathname: string | null): boolean {
  if (!pathname) return true;
  const clean = pathname !== "/" ? pathname.replace(/\/+$/, "") : "/";

  if (clean in routes) {
    return routes[clean as keyof typeof routes];
  }

  const dynamicRoutes = ["/blog", "/work"] as const;
  for (const route of dynamicRoutes) {
    if (clean.startsWith(route) && routes[route]) {
      return true;
    }
  }

  return false;
}

const RouteGuard: React.FC<RouteGuardProps> = ({ children }) => {
  const pathname = usePathname();
  if (!isRouteEnabled(pathname)) {
    return <NotFound />;
  }
  return <>{children}</>;
};

export { RouteGuard };
