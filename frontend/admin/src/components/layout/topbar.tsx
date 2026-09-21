"use client";

import { useState } from "react";
import { ChevronDown, LogOut, Menu, UserCog } from "lucide-react";
import { cx } from "@/components/ui/tone";

export function Topbar({
  user,
  onOpenNav,
  onSignOut,
}: {
  user: { name: string; role: string; email?: string; initials: string };
  onOpenNav: () => void;
  onSignOut: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-line bg-surface px-4 sm:px-6">
      <button
        type="button"
        onClick={onOpenNav}
        className="rounded-lg p-2 text-ink-soft hover:bg-subtle lg:hidden"
        aria-label="Open navigation"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="ml-auto flex items-center gap-3">
        <button
          type="button"
          className="flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-xs font-medium text-ink-soft transition-colors hover:bg-subtle"
        >
          <span className="text-[10px] font-semibold text-muted">US</span>
          <span>EN</span>
          <ChevronDown className="h-3.5 w-3.5 text-muted" />
        </button>

        <span className="h-6 w-px bg-line-strong" aria-hidden="true" />

        <div className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            className="flex items-center gap-2.5 rounded-xl p-1 transition-colors hover:bg-subtle"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-xs font-semibold text-white">
              {user.initials}
            </span>
            <span className="hidden text-left sm:block">
              <span className="block text-sm font-semibold leading-tight text-ink">{user.name}</span>
              <span className="block text-xs leading-tight text-muted">{user.role}</span>
            </span>
            <ChevronDown
              className={cx(
                "h-4 w-4 text-muted transition-transform",
                menuOpen && "rotate-180",
              )}
            />
          </button>

          {menuOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)} aria-hidden="true" />
              <div className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-xl border border-line bg-surface py-1 shadow-pop">
                <div className="border-b border-line px-4 py-3">
                  <p className="truncate text-sm font-semibold text-ink">{user.name}</p>
                  {user.email && <p className="truncate text-xs text-muted">{user.email}</p>}
                </div>
                <button
                  type="button"
                  className="flex w-full items-center gap-2 px-4 py-2 text-sm text-ink-soft hover:bg-subtle"
                >
                  <UserCog className="h-4 w-4 text-muted" />
                  Profile settings
                </button>
                <button
                  type="button"
                  onClick={onSignOut}
                  className="flex w-full items-center gap-2 px-4 py-2 text-sm text-rose hover:bg-rose-soft"
                >
                  <LogOut className="h-4 w-4" />
                  Sign out
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
