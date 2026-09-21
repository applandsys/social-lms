import { Clock } from "lucide-react";
import { Card, CardHeader } from "@/components/ui/card";
import type { RecentUser } from "@/lib/dashboard/types";

export function RecentUsers({ users }: { users: RecentUser[] }) {
  return (
    <Card className="flex h-full flex-col">
      <CardHeader title="Recent Users" />

      <ul className="flex-1 px-6 pb-4">
        {users.map((user, index) => (
          <li
            key={user.id}
            className={index === 0 ? "py-3" : "border-t border-line py-3"}
          >
            <div className="flex items-start gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={user.avatar}
                alt=""
                className="h-9 w-9 shrink-0 rounded-full border border-line bg-subtle"
              />

              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-block rounded-md bg-brand-soft px-2 py-0.5 text-[11px] font-medium text-brand-strong">
                    {user.accountType}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs text-muted">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {user.joinedAgo}
                  </span>
                </div>

                <p className="mt-1 truncate text-sm text-muted">
                  <span className="font-semibold text-ink">{user.name}</span> joined the platform
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
