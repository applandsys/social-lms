"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  AlertCircle,
  Award,
  Bell,
  ChevronDown,
  CreditCard,
  File,
  FileCheck2,
  FileText,
  Folder,
  Landmark,
  Languages,
  LayoutGrid,
  LayoutTemplate,
  Megaphone,
  MessageCircle,
  MessagesSquare,
  MonitorCog,
  MonitorPlay,
  Newspaper,
  RefreshCw,
  Settings,
  ShoppingBag,
  Star,
  Store,
  Ticket,
  ToggleLeft,
  UserX,
  Users,
  UsersRound,
  Wallet,
  X,
  type LucideIcon,
} from "lucide-react";
import { cx } from "@/components/ui/tone";

interface NavChild {
  label: string;
  href: string;
}

interface NavItem {
  label: string;
  icon: LucideIcon;
  /** Omitted on grouped items, which expand instead of navigating. */
  href?: string;
  children?: NavChild[];
}

interface NavSection {
  heading: string;
  items: NavItem[];
}

/**
 * Sections, order and labels mirror the InfluX admin sidebar. Its routes live
 * under `/admin`; this app's shell is mounted at `/dashboard`, so the paths are
 * rebased but otherwise identical.
 */
const SECTIONS: NavSection[] = [
  {
    heading: "General",
    items: [
      { label: "Dashboard", href: "/dashboard", icon: LayoutGrid },
      { label: "Activity", href: "/dashboard/activity", icon: Activity },
      { label: "Visitor Tracing", href: "/dashboard/visitor-logs", icon: MonitorCog },
      { label: "Tickets", href: "/dashboard/tickets", icon: Ticket },
    ],
  },
  {
    heading: "Management",
    items: [
      { label: "All Users", href: "/dashboard/users", icon: Users },
      { label: "Inactive Vault", href: "/dashboard/users/inactive-vault", icon: UserX },
      { label: "KYC Verification", href: "/dashboard/kyc", icon: FileCheck2 },
      { label: "Business Verification", href: "/dashboard/business-verification", icon: Store },
      { label: "Profile Badges", href: "/dashboard/badges", icon: Award },
      { label: "Blogs", href: "/dashboard/blogs", icon: Newspaper },
      { label: "Posts", href: "/dashboard/posts", icon: FileText },
      { label: "Post Reports", href: "/dashboard/post-reports", icon: AlertCircle },
      { label: "Campaigns", href: "/dashboard/campaigns", icon: Megaphone },
      { label: "Groups", href: "/dashboard/groups", icon: UsersRound },
      { label: "Ads Manage", href: "/dashboard/ads", icon: MonitorPlay },
      { label: "Custom Pages", href: "/dashboard/pages", icon: File },
      { label: "Community Forum", href: "/dashboard/forum", icon: MessagesSquare },
      { label: "Micro-Threads", href: "/dashboard/threads", icon: MessageCircle },
    ],
  },
  {
    heading: "Catalog",
    items: [
      {
        label: "Categories",
        icon: Folder,
        children: [
          { label: "Page", href: "/dashboard/categories/pages" },
          { label: "Group", href: "/dashboard/categories/groups" },
          { label: "Marketplace", href: "/dashboard/categories/marketplace" },
        ],
      },
      { label: "Products", href: "/dashboard/products", icon: ShoppingBag },
      { label: "Seller Reviews", href: "/dashboard/seller-reviews", icon: Star },
    ],
  },
  {
    heading: "Finance",
    items: [
      { label: "Transactions", href: "/dashboard/transactions", icon: CreditCard },
      { label: "Wallet Logs", href: "/dashboard/wallet-logs", icon: Wallet },
      { label: "Offline Payments", href: "/dashboard/offline-payments", icon: Landmark },
    ],
  },
  {
    heading: "System",
    items: [
      { label: "News Ticker", href: "/dashboard/settings/news-ticker", icon: Bell },
      { label: "Features Settings", href: "/dashboard/settings/features", icon: ToggleLeft },
      {
        label: "Landing UI Manager",
        href: "/dashboard/settings/landing-manager",
        icon: LayoutTemplate,
      },
      { label: "Languages", href: "/dashboard/languages", icon: Languages },
      { label: "Settings", href: "/dashboard/settings", icon: Settings },
      { label: "System Maintenance", href: "/dashboard/settings/system", icon: MonitorCog },
      { label: "Update", href: "/dashboard/updater", icon: RefreshCw },
    ],
  },
];

const ALL_HREFS = SECTIONS.flatMap((section) =>
  section.items.flatMap((item) => [
    ...(item.href ? [item.href] : []),
    ...(item.children?.map((child) => child.href) ?? []),
  ]),
);

/**
 * Several routes nest inside others (`/dashboard/users/inactive-vault` inside
 * `/dashboard/users`, the settings group inside `/dashboard/settings`), so the
 * longest matching href wins rather than every prefix lighting up.
 */
const resolveActiveHref = (pathname: string): string | undefined =>
  ALL_HREFS.filter((href) => pathname === href || pathname.startsWith(`${href}/`)).sort(
    (a, b) => b.length - a.length,
  )[0];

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
  const activeHref = resolveActiveHref(pathname);
  // Only holds groups the user has explicitly toggled; otherwise the group
  // follows whether one of its children is the current page.
  const [toggled, setToggled] = useState<Record<string, boolean>>({});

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
          <Link href="/dashboard" className="flex items-center gap-2" aria-label="Admin home">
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
                  if (item.children) {
                    const childActive = item.children.some((child) => child.href === activeHref);
                    const expanded = toggled[item.label] ?? childActive;
                    const panelId = `nav-group-${item.label.toLowerCase().replace(/\s+/g, "-")}`;

                    return (
                      <li key={item.label}>
                        <button
                          type="button"
                          aria-expanded={expanded}
                          aria-controls={panelId}
                          onClick={() =>
                            setToggled((prev) => ({ ...prev, [item.label]: !expanded }))
                          }
                          className={cx(
                            "flex w-full items-center gap-3 px-5 py-2.5 text-left text-sm transition-colors",
                            childActive
                              ? "font-medium text-flame"
                              : "text-ink-soft hover:bg-subtle",
                          )}
                        >
                          <item.icon
                            className={cx(
                              "h-[18px] w-[18px] shrink-0",
                              childActive ? "text-flame" : "text-muted",
                            )}
                          />
                          <span className="flex-1 truncate">{item.label}</span>
                          <ChevronDown
                            className={cx(
                              "h-4 w-4 shrink-0 transition-transform",
                              childActive ? "text-flame" : "text-muted",
                              expanded && "rotate-180",
                            )}
                            aria-hidden="true"
                          />
                        </button>

                        {expanded && (
                          <ul id={panelId}>
                            {item.children.map((child) => {
                              const active = child.href === activeHref;

                              return (
                                <li key={child.href}>
                                  <Link
                                    href={child.href}
                                    aria-current={active ? "page" : undefined}
                                    className={cx(
                                      "relative flex items-center gap-2.5 py-2 pl-[46px] pr-5 text-sm transition-colors",
                                      active
                                        ? "bg-flame-soft font-medium text-flame"
                                        : "text-ink-soft hover:bg-subtle",
                                    )}
                                  >
                                    <span
                                      className={cx(
                                        "h-1.5 w-1.5 shrink-0 rounded-full",
                                        active ? "bg-flame" : "bg-line-strong",
                                      )}
                                      aria-hidden="true"
                                    />
                                    <span className="truncate">{child.label}</span>
                                    {active && (
                                      <span className="absolute inset-y-0 right-0 w-[3px] rounded-l bg-flame" />
                                    )}
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        )}
                      </li>
                    );
                  }

                  const active = item.href === activeHref;

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href!}
                        aria-current={active ? "page" : undefined}
                        className={cx(
                          "relative flex items-center gap-3 px-5 py-2.5 text-sm transition-colors",
                          active
                            ? "bg-flame-soft font-medium text-flame"
                            : "text-ink-soft hover:bg-subtle",
                        )}
                      >
                        <item.icon
                          className={cx(
                            "h-[18px] w-[18px] shrink-0",
                            active ? "text-flame" : "text-muted",
                          )}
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
