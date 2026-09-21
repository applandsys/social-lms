"use client";

import { cx } from "./tone";

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
}

/**
 * The pill toggle used on the chart cards — inactive options read as plain
 * text, the selected one gains a soft brand chip.
 */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
}: {
  options: ReadonlyArray<SegmentedOption<T>>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
}) {
  return (
    <div role="tablist" aria-label={ariaLabel} className="flex items-center gap-1">
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(option.value)}
            className={cx(
              "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
              selected
                ? "bg-brand-soft text-brand-strong"
                : "text-muted hover:text-ink-soft",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
