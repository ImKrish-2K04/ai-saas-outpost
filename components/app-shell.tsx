"use client";

import { SiteHeader } from "@/components/site-header";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

export const AppShell = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();
  const isFullScreenRoute =
    pathname?.startsWith("/workspace/") || pathname?.startsWith("/shared/");

  if (isFullScreenRoute) {
    return <>{children}</>;
  }

  return (
    <>
      <SiteHeader />
      <div className="flex flex-col flex-1 pt-20">{children}</div>
    </>
  );
};
