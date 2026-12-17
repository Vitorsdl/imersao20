"use client";

import { usePathname } from "next/navigation";
import { Sidebar } from "./Sidebar";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (pathname.startsWith("/login")) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-full w-full">
      <Sidebar />
      <main className="flex flex-1 flex-col min-h-full overflow-hidden">
        {children}
      </main>
    </div>
  );
}
