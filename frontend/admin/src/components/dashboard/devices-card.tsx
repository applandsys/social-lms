"use client";

import { useState } from "react";
import { Card, CardHeader } from "@/components/ui/card";
import { PeriodSelect, type Period } from "@/components/ui/period-select";
import { BrowserGlyph } from "./browser-glyph";
import type { DeviceBreakdown } from "@/lib/dashboard/types";

const SEGMENT_COLORS = ["#6366f1", "#14b8a6", "#22c55e", "#f59340", "#f5b53f"];

const RADIUS = 76;
const STROKE = 18;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
/** The gauge is a 270° arc with the opening at the bottom. */
const SWEEP = CIRCUMFERENCE * 0.75;
const GAP = 4;

function Gauge({ devices }: { devices: DeviceBreakdown }) {
  let consumed = 0;

  return (
    <div className="relative mx-auto w-full max-w-[220px]">
      <svg viewBox="0 0 200 200" className="w-full" role="img" aria-label="Visits by browser">
        <g transform="rotate(135 100 100)">
          <circle
            cx="100"
            cy="100"
            r={RADIUS}
            fill="none"
            stroke="#f1f2f6"
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={`${SWEEP} ${CIRCUMFERENCE - SWEEP}`}
          />

          {devices.browsers.map((browser, index) => {
            const length = Math.max((SWEEP * browser.percent) / 100 - GAP, 1);
            const offset = -consumed;
            consumed += (SWEEP * browser.percent) / 100;

            return (
              <circle
                key={browser.kind}
                cx="100"
                cy="100"
                r={RADIUS}
                fill="none"
                stroke={SEGMENT_COLORS[index % SEGMENT_COLORS.length]}
                strokeWidth={STROKE}
                strokeLinecap="round"
                strokeDasharray={`${length} ${CIRCUMFERENCE - length}`}
                strokeDashoffset={offset}
              />
            );
          })}
        </g>
      </svg>

      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold tracking-tight text-ink">{devices.totalVisits}</span>
        <span className="text-xs text-muted">Total Visits</span>
      </div>
    </div>
  );
}

export function DevicesCard({ devices }: { devices: DeviceBreakdown }) {
  const [period, setPeriod] = useState<Period>("last-month");

  return (
    <Card className="flex h-full flex-col">
      <CardHeader
        title="Devices"
        action={
          <PeriodSelect value={period} onChange={setPeriod} ariaLabel="Devices period" />
        }
      />

      <div className="px-6 pb-2">
        <Gauge devices={devices} />
      </div>

      <ul className="flex-1 px-6 pb-6 pt-4">
        {devices.browsers.map((browser) => (
          <li key={browser.kind} className="flex items-center gap-3 py-2">
            <BrowserGlyph kind={browser.kind} className="h-[18px] w-[18px] shrink-0" />
            <span className="min-w-0 flex-1 truncate text-sm text-ink-soft">{browser.name}</span>
            <span className="text-sm font-semibold text-ink">{browser.visits}</span>
            <span className="w-12 text-right text-xs text-muted">{browser.percent}%</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
