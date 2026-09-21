"use client";

import { useState } from "react";
import { Globe, Link2 } from "lucide-react";
import { Card, CardHeader } from "@/components/ui/card";
import { PeriodSelect, type Period } from "@/components/ui/period-select";
import type { TrafficSource } from "@/lib/dashboard/types";

export function SourcesCard({ sources }: { sources: TrafficSource[] }) {
  const [period, setPeriod] = useState<Period>("last-month");

  return (
    <Card className="flex h-full flex-col">
      <CardHeader
        title="Sources"
        action={<PeriodSelect value={period} onChange={setPeriod} ariaLabel="Sources period" />}
      />

      <div className="flex-1 px-6 pb-6">
        <table className="w-full text-left">
          <thead>
            <tr className="text-xs text-muted">
              <th scope="col" className="pb-3 font-medium">
                Source
              </th>
              <th scope="col" className="pb-3 text-right font-medium">
                Clicks
              </th>
              <th scope="col" className="pb-3 text-right font-medium">
                %
              </th>
            </tr>
          </thead>

          <tbody>
            {sources.map((source) => {
              const Icon = source.name === "Google.com" ? Globe : Link2;

              return (
                <tr key={source.id}>
                  <td className="py-3">
                    <div className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                      <span className="truncate text-sm text-ink-soft">{source.name}</span>
                    </div>
                  </td>
                  <td className="py-3 text-right text-sm font-semibold text-ink">
                    {source.clicks}
                  </td>
                  <td className="py-3 text-right text-xs text-muted">{source.percent}%</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
