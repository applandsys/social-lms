"use client";

import { Info } from "lucide-react";
import { useDashboard } from "@/lib/dashboard/use-dashboard";
import { CompactCard, HeadlineCard } from "@/components/dashboard/stat-cards";
import { RegistrationsChart } from "@/components/dashboard/registrations-chart";
import { ContentActivityChart } from "@/components/dashboard/content-activity-chart";
import { LatestProducts } from "@/components/dashboard/latest-products";
import { RecentUsers } from "@/components/dashboard/recent-users";
import { DevicesCard } from "@/components/dashboard/devices-card";
import { SourcesCard } from "@/components/dashboard/sources-card";
import { SupportTickets } from "@/components/dashboard/support-tickets";

export default function DashboardPage() {
  const { data, usingSampleData } = useDashboard();

  return (
    <div className="space-y-5">
      {usingSampleData && (
        <p className="flex items-start gap-2 rounded-card border border-amber/30 bg-amber-soft px-4 py-3 text-xs text-ink-soft">
          <Info className="mt-px h-4 w-4 shrink-0 text-amber" aria-hidden="true" />
          <span>
            Showing placeholder figures — <code className="font-mono">GET /api/admin/dashboard</code>{" "}
            is not available yet.
          </span>
        </p>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {data.headline.map((stat) => (
          <HeadlineCard key={stat.key} stat={stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {data.counters.map((stat) => (
          <CompactCard key={stat.key} stat={stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {data.totals.map((stat) => (
          <CompactCard key={stat.key} stat={stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <RegistrationsChart data={data.registrations} />
        <ContentActivityChart data={data.contentActivity} />
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <LatestProducts products={data.products} />
        <RecentUsers users={data.recentUsers} />
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        <DevicesCard devices={data.devices} />
        <SourcesCard sources={data.sources} />
        <SupportTickets tickets={data.tickets} />
      </div>
    </div>
  );
}
