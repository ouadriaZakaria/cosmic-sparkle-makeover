import { createFileRoute } from "@tanstack/react-router";
import { Car, ClipboardList, TrendingUp, Users, FileText, ArrowUpRight } from "lucide-react";
import { AppShell } from "@/components/app-shell";

export const Route = createFileRoute("/")({
  component: DashboardPage,
});

type Stat = {
  label: string;
  value: string;
  sub?: string;
  icon: typeof Car;
};

const stats: Stat[] = [
  { label: "Véhicules disponibles", value: "5", sub: "0 loué · 1 maintenance", icon: Car },
  { label: "Réservations actives", value: "0", sub: "—", icon: ClipboardList },
  { label: "Revenus du mois", value: "42 000 DA", sub: "—", icon: TrendingUp },
  { label: "Total clients", value: "4", sub: "—", icon: Users },
];

const revenueData = [
  { month: "Fév", value: 8000 },
  { month: "Mar", value: 15000 },
  { month: "Avr", value: 22000 },
  { month: "Mai", value: 12000 },
  { month: "Jun", value: 92000 },
  { month: "Jul", value: 28000 },
];

const fleetState = [
  { label: "Disponible", count: "5/6", pct: 83, color: "bg-success" },
  { label: "Loué", count: "0/6", pct: 0, color: "bg-primary" },
  { label: "Maintenance", count: "1/6", pct: 17, color: "bg-warning" },
];

function DashboardPage() {
  const max = Math.max(...revenueData.map((d) => d.value));

  return (
    <AppShell>
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">Bonjour, DDDDDDDDDDDDD</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-foreground">
            Tableau de bord
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Aperçu de votre agence aujourd'hui
          </p>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
        >
          <FileText className="h-4 w-4" strokeWidth={2} />
          Nouvelle réservation
        </button>
      </div>

      {/* Stat cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className="rounded-2xl border border-border bg-card p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)]"
            >
              <div className="flex items-start justify-between">
                <span className="text-sm text-muted-foreground">{s.label}</span>
                <Icon className="h-5 w-5 text-muted-foreground" strokeWidth={1.75} />
              </div>
              <div className="mt-4 text-3xl font-bold tracking-tight text-foreground">
                {s.value}
              </div>
              <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                <span>{s.sub}</span>
                <ArrowUpRight className="h-4 w-4 text-primary" strokeWidth={2} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Revenue + fleet state */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)] lg:col-span-2">
          <div className="mb-1 text-base font-semibold">Revenus 6 derniers mois</div>
          <div className="mb-6 text-sm text-muted-foreground">132 000 DA</div>
          <div className="flex h-64 items-end gap-4">
            {revenueData.map((d) => {
              const h = Math.max(4, (d.value / max) * 100);
              return (
                <div key={d.month} className="flex flex-1 flex-col items-center gap-2">
                  <div className="flex w-full flex-1 items-end">
                    <div
                      className="w-full rounded-t-md bg-primary transition-all"
                      style={{ height: `${h}%` }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground">{d.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
          <div className="mb-6 text-base font-semibold">État du parc</div>
          <div className="space-y-5">
            {fleetState.map((f) => (
              <div key={f.label}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="text-foreground">{f.label}</span>
                  <span className="text-muted-foreground">{f.count}</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className={`h-full rounded-full ${f.color}`}
                    style={{ width: `${f.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <button
            type="button"
            className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            Voir tout
            <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>
      </div>
    </AppShell>
  );
}
