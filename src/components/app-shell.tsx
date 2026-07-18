import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
  LayoutGrid,
  Car,
  Users,
  ClipboardList,
  CreditCard,
  Bell,
  Settings,
} from "lucide-react";

type NavItem = {
  to: string;
  label: string;
  icon: typeof LayoutGrid;
  badge?: number;
};

const fleetNav: NavItem[] = [
  { to: "/", label: "Tableau de bord", icon: LayoutGrid },
  { to: "/vehicules", label: "Véhicules", icon: Car },
  { to: "/clients", label: "Clients", icon: Users },
  { to: "/reservations", label: "Réservations", icon: ClipboardList },
  { to: "/paiements", label: "Paiements", icon: CreditCard },
  { to: "/notifications", label: "Notifications", icon: Bell, badge: 3 },
];

const systemNav: NavItem[] = [
  { to: "/parametres", label: "Paramètres", icon: Settings },
];

function NavGroup({ title, items, currentPath }: { title: string; items: NavItem[]; currentPath: string }) {
  return (
    <div className="mb-6">
      <div className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        {title}
      </div>
      <nav className="flex flex-col gap-1">
        {items.map((item) => {
          const Icon = item.icon;
          const active = currentPath === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/60"
              }`}
            >
              <Icon className="h-5 w-5 shrink-0" strokeWidth={1.75} />
              <span className="flex-1">{item.label}</span>
              {item.badge ? (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-destructive px-1.5 text-[11px] font-semibold text-destructive-foreground">
                  {item.badge}
                </span>
              ) : null}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-card px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-lg font-bold text-primary-foreground shadow-sm">
            D
          </div>
          <span className="text-lg font-semibold tracking-tight">DIMO Auto</span>
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            className="relative rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" strokeWidth={1.75} />
            <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-destructive px-1 text-[11px] font-semibold text-destructive-foreground">
              3
            </span>
          </button>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-sm font-semibold text-accent-foreground ring-1 ring-border transition-colors hover:bg-accent/80"
            aria-label="Profil"
          >
            DD
          </button>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-64 shrink-0 border-r border-sidebar-border bg-sidebar px-4 py-6 md:block">
          <NavGroup title="Flotte" items={fleetNav} currentPath={pathname} />
          <NavGroup title="Système" items={systemNav} currentPath={pathname} />
        </aside>

        {/* Main content */}
        <main className="flex-1 px-6 py-8 md:px-10">{children}</main>
      </div>
    </div>
  );
}
