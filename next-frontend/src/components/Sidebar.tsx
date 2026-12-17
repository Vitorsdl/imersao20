"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAction } from "@/app/login/logout.action";

const navItems = [
  { href: "/", label: "Início" },
  { href: "/new-route", label: "Nova rota" },
  { href: "/driver", label: "Iniciar rota" },
  { href: "/admin", label: "Admin" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 shrink-0 bg-primary border-r border-secondary/30 flex flex-col min-h-full">
      <div className="p-6 border-b border-secondary/30">
        <h1 className="text-main text-xl font-bold">Rotas</h1>
        <p className="text-secondary text-sm mt-1">Painel de entregas</p>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`block rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-main text-primary"
                  : "text-contrast hover:bg-default/80"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <form action={logoutAction} className="p-4 border-t border-secondary/30">
        <button
          type="submit"
          className="w-full rounded-lg border border-secondary/40 px-4 py-2 text-sm text-contrast hover:bg-default/80 transition-colors"
        >
          Sair
        </button>
      </form>
    </aside>
  );
}
