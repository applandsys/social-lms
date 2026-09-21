"use client";

import { ChevronDown } from "lucide-react";

export const PERIODS = [
  { value: "last-month", label: "Last Month" },
  { value: "this-month", label: "This Month" },
  { value: "last-7-days", label: "Last 7 Days" },
] as const;

export type Period = (typeof PERIODS)[number]["value"];

/**
 * The period picker on the Devices and Sources cards. A native select keeps it
 * keyboard-accessible; the chevron is drawn on top and the control itself is
 * transparent.
 */
export function PeriodSelect({
  value,
  onChange,
  ariaLabel,
}: {
  value: Period;
  onChange: (next: Period) => void;
  ariaLabel: string;
}) {
  return (
    <span className="relative inline-flex items-center">
      <select
        aria-label={ariaLabel}
        value={value}
        onChange={(event) => onChange(event.target.value as Period)}
        className="appearance-none rounded-lg bg-transparent py-1 pl-2 pr-6 text-xs font-medium text-muted outline-none transition-colors hover:text-ink-soft focus-visible:ring-2 focus-visible:ring-brand/40"
      >
        {PERIODS.map((period) => (
          <option key={period.value} value={period.value}>
            {period.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-1 h-3.5 w-3.5 text-muted"
        aria-hidden="true"
      />
    </span>
  );
}
