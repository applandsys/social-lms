import { Card, CardHeader } from "@/components/ui/card";
import { cx, toneChip } from "@/components/ui/tone";
import type { SupportTicket, TicketStatus } from "@/lib/dashboard/types";

const STATUS_STYLE: Record<TicketStatus, string> = {
  pending: "bg-amber-soft text-amber",
  resolved: "bg-grass-soft text-grass",
  open: "bg-sky-soft text-sky",
};

const STATUS_LABEL: Record<TicketStatus, string> = {
  pending: "Pending",
  resolved: "Resolved",
  open: "Open",
};

export function SupportTickets({ tickets }: { tickets: SupportTicket[] }) {
  return (
    <Card className="flex h-full flex-col">
      <CardHeader title="Support Tickets" />

      <ul className="flex-1 px-6 pb-6">
        {tickets.map((ticket) => (
          <li key={ticket.id} className="flex items-start gap-3 py-3">
            <span
              className={cx(
                "grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-semibold",
                toneChip[ticket.tone],
              )}
              aria-hidden="true"
            >
              {ticket.initials}
            </span>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="truncate text-sm font-semibold text-ink">{ticket.name}</span>
                <span
                  className={cx(
                    "rounded-md px-2 py-0.5 text-[11px] font-medium",
                    STATUS_STYLE[ticket.status],
                  )}
                >
                  {STATUS_LABEL[ticket.status]}
                </span>
              </div>

              <p className="mt-0.5 text-xs text-ink-soft">{ticket.message}</p>
              <p className="mt-1 text-[11px] text-muted">{ticket.time}</p>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
