import {
  ArrowDown,
  ArrowUp,
  Activity,
  BadgeDollarSign,
  FileText,
  Layers,
  Lock,
  Megaphone,
  Receipt,
  ShieldCheck,
  ShoppingCart,
  Store,
  Tag,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { CompactStat, Delta, HeadlineStat } from "@/lib/dashboard/types";
import { cardTint, cx, toneChip } from "@/components/ui/tone";

/** Icons are chosen per stat key so the data payload stays free of components. */
const ICONS: Record<string, LucideIcon> = {
  "total-users": Layers,
  "active-users": Users,
  "total-posts": FileText,
  revenue: BadgeDollarSign,
  products: ShoppingCart,
  blogs: Lock,
  groups: Tag,
  ads: Megaphone,
  deposited: Lock,
  transactions: Activity,
  "pending-kyc": ShieldCheck,
  "pending-biz": Store,
};

const iconFor = (key: string): LucideIcon => ICONS[key] ?? Receipt;

function DeltaBadge({ delta }: { delta: Delta }) {
  const rising = delta.direction === "up";
  const Arrow = rising ? ArrowUp : ArrowDown;

  return (
    <span
      className={cx(
        "inline-flex items-center gap-0.5 text-xs font-semibold",
        rising ? "text-grass" : "text-rose",
      )}
    >
      <Arrow className="h-3 w-3" aria-hidden="true" />
      {delta.percent}%
      <span className="sr-only">{rising ? "increase" : "decrease"}</span>
    </span>
  );
}

export function HeadlineCard({ stat }: { stat: HeadlineStat }) {
  const Icon = iconFor(stat.key);

  return (
    <article
      className={cx(
        "rounded-card border border-line p-5 shadow-card",
        cardTint[stat.tint ?? "none"],
      )}
    >
      <div className="flex items-start gap-3">
        <span className={cx("grid h-10 w-10 shrink-0 place-items-center rounded-xl", toneChip[stat.tone])}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-ink">{stat.label}</h3>
          <p className="truncate text-xs text-muted">{stat.caption}</p>
        </div>
      </div>

      <div className="mt-4 flex items-baseline gap-2">
        <span className="text-2xl font-bold tracking-tight text-ink">{stat.value}</span>
        {stat.live ? (
          <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-grass">
            <ArrowUp className="h-3 w-3" aria-hidden="true" />
            Live
          </span>
        ) : (
          stat.delta && <DeltaBadge delta={stat.delta} />
        )}
      </div>
    </article>
  );
}

export function CompactCard({ stat }: { stat: CompactStat }) {
  const Icon = iconFor(stat.key);

  return (
    <article className="rounded-card border border-line bg-surface p-4 shadow-card">
      <div className="flex items-center gap-3">
        <span className={cx("grid h-9 w-9 shrink-0 place-items-center rounded-xl", toneChip[stat.tone])}>
          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
        </span>

        <div className="min-w-0">
          <h3 className="truncate text-xs text-muted">{stat.label}</h3>
          <p className="flex flex-wrap items-baseline gap-1.5">
            <span className="text-lg font-bold tracking-tight text-ink">{stat.value}</span>
            {stat.delta && <DeltaBadge delta={stat.delta} />}
            {stat.deltaCaption && <span className="text-xs text-muted">{stat.deltaCaption}</span>}
          </p>
        </div>
      </div>
    </article>
  );
}
