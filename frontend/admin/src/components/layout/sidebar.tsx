"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  Award,
  Building2,
  FileText,
  Flag,
  LayoutGrid,
  MonitorDot,
  Newspaper,
  ShieldCheck,
  ShoppingCart,
  Tag,
  Ticket,
  UserX,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { cx } from "@/components/ui/tone";

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

interface NavSection {
  heading: string;
  items: NavItem[];
}

const SECTIONS: NavSection[] = [
  {
    heading: "General",
    items: [
      { label: "Dashboard", href: "/dashboard", icon: LayoutGrid },
      { label: "Activity", href: "/dashboard/activity", icon: Activity },
      { label: "Visitor Tracing", href: "/dashboard/visitors", icon: MonitorDot },
      { label: "Tickets", href: "/dashboard/tickets", icon: Ticket },
    ],
  },
  {
    heading: "Management",
    items: [
      { label: "All Users", href: "/dashboard/users", icon: Users },
      { label: "Inactive Vault", href: "/dashboard/inactive", icon: UserX },
      { label: "KYC Verification", href: "/dashboard/kyc", icon: ShieldCheck },
      { label: "Business Verification", href: "/dashboard/business", icon: Building2 },
      { label: "Profile Badges", href: "/dashboard/badges", icon: Award },
      { label: "Blogs", href: "/dashboard/blogs", icon: Newspaper },
      { label: "Posts", href: "/dashboard/posts", icon: FileText },
      { label: "Post Reports", href: "/dashboard/post-reports", icon: Flag },
    ],
  },
  {
    // Not in the reference design, but these pages already exist in this repo
    // and would otherwise be unreachable from the sidebar.
    heading: "Catalog",
    items: [
      { label: "Marketplace Approvals", href: "/dashboard/marketplace/pending", icon: ShoppingCart },
      { label: "Marketplace Categories", href: "/dashboard/categories/marketplace", icon: Tag },
      { label: "Page Categories", href: "/dashboard/categories/pages", icon: Tag },
      { label: "Group Categories", href: "/dashboard/categories/groups", icon: Tag },
    ],
  },
];

export function Sidebar({
  open,
  onClose,
  user,
}: {
  open: boolean;
  onClose: () => void;
  user: { name: string; role: string; initials: string };
}) {
  const pathname = usePathname();

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-ink/40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={cx(
          "fixed inset-y-0 left-0 z-50 flex w-[220px] flex-col border-r border-line bg-surface",
          "transition-transform duration-300 lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-16 shrink-0 items-center justify-between px-5">
          <Link href="/dashboard" className="flex items-center gap-2" aria-label="InfluX admin home">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-strong text-sm font-bold text-white">
              iX
            </span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-muted hover:bg-subtle lg:hidden"
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="thin-scroll flex-1 overflow-y-auto pb-4">
          {SECTIONS.map((section) => (
            <div key={section.heading} className="mb-2">
              <p className="px-5 pb-2 pt-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                {section.heading}
              </p>

              <ul>
                {section.items.map((item) => {
                  const active =
                    pathname === item.href ||
                    (item.href !== "/dashboard" && pathname.startsWith(`${item.href}/`));

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cx(
                          "relative flex items-center gap-3 px-5 py-2.5 text-sm transition-colors",
                          active
                            ? "bg-flame-soft font-medium text-flame"
                            : "text-ink-soft hover:bg-subtle",
                        )}
                      >
                        <item.icon
                          className={cx("h-[18px] w-[18px] shrink-0", active ? "text-flame" : "text-muted")}
                        />
                        <span className="truncate">{item.label}</span>
                        {active && (
                          <span className="absolute inset-y-0 right-0 w-[3px] rounded-l bg-flame" />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="shrink-0 border-t border-line px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-flame text-xs font-semibold text-white">
              {user.initials}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-ink">{user.name}</p>
              <p className="truncate text-xs text-muted">{user.role}</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
