"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";

interface SessionUser {
  name: string;
  role: string;
  email?: string;
  initials: string;
}

const initialsOf = (name: string): string =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] ?? "")
    .join("")
    .toUpperCase() || "AD";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [navOpen, setNavOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const loadSession = async () => {
      const { data, error } = await authClient.getSession();

      if (error || !data?.session) {
        router.push("/");
        return;
      }

      const name = data.user.name || "Admin User";
      setUser({
        name,
        role: (data.user as { role?: string }).role || "Administrator",
        email: data.user.email,
        initials: initialsOf(name),
      });
    };

    void loadSession();
  }, [router]);

  const handleSignOut = async () => {
    await authClient.signOut();
    router.push("/");
  };

  if (!user) {
    return (
      <div className="grid min-h-screen place-items-center bg-canvas">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-canvas">
      <Sidebar
        open={navOpen}
        onClose={() => setNavOpen(false)}
        user={{ name: user.name, role: "Frontend Software Engineer", initials: user.initials }}
      />

      <div className="flex min-h-screen flex-col lg:pl-[220px]">
        <Topbar user={user} onOpenNav={() => setNavOpen(true)} onSignOut={handleSignOut} />

        <main className="flex-1 px-4 py-6 sm:px-6">{children}</main>

        <footer className="px-6 py-6 text-center text-xs text-muted">
          &copy; {new Date().getFullYear()} InfluX Admin Panel. All rights reserved.
        </footer>
      </div>
    </div>
  );
}
