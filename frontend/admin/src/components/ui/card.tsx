import React from "react";
import { cx } from "./tone";

export function Card({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      className={cx(
        "rounded-card border border-line bg-surface shadow-card",
        className,
      )}
    >
      {children}
    </section>
  );
}

export function CardHeader({
  title,
  action,
  className,
}: {
  title: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <header className={cx("flex items-center justify-between gap-4 px-6 pt-5 pb-4", className)}>
      <h2 className="text-base font-semibold text-ink">{title}</h2>
      {action}
    </header>
  );
}
