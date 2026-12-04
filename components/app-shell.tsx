import Link from "next/link";
import type { ReactNode } from "react";
import type { CurrentAppUser } from "@/lib/auth/types";

// Only sections backed by live data are listed. Overview,
// Labs, Reviews and Admin still run on mock data or
// placeholders, so they stay out of the nav until they are wired up.
const navigation = [
  ["Training", "/training"],
  ["Study Center", "/study"],
  ["Certifications", "/certifications"],
  ["Fieldbook", "/reference"],
] as const;
const accountNavigation = [["Settings", "/settings"]] as const;

// People shows other learners' progress, so it is limited to the roles allowed to see it.
const managerNavigation = [["People", "/people"], ["Instructor", "/instructor"]] as const;
const adminNavigation = [["Reports", "/reports"]] as const;

function initialsFor(displayName: string | undefined) {
  if (!displayName) return "?";
  const parts = displayName.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1]?.[0] ?? "" : "";
  return (first + last).toUpperCase() || "?";
}

export function AppShell({ children, currentUser }: { children: ReactNode; currentUser: CurrentAppUser | null }) {
  // Signed-out visitors only ever see the bare page (the login screen): no sidebar, no nav.
  if (!currentUser) return <>{children}</>;
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[16rem_1fr]">
      <aside className="border-b border-slate-800 bg-slate-950 px-5 py-5 text-white lg:min-h-screen lg:border-b-0 lg:border-r">
        <Link className="block" href="/training">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">CIVIX</span>
          <span className="block text-lg font-semibold">Academy Console</span>
        </Link>
        <nav aria-label="Primary navigation" className="mt-6 flex gap-2 overflow-x-auto pb-1 lg:grid">
          {[
            ...navigation,
            ...(currentUser.roles.some((role) => role === "admin" || role === "zone_manager") ? managerNavigation : []),
            ...(currentUser.roles.includes("admin") ? adminNavigation : []),
            ...accountNavigation,
          ].map(([label, href]) => (
            <Link className="whitespace-nowrap rounded-md px-3 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white" href={href} key={href}>
              {label}
            </Link>
          ))}
        </nav>
      </aside>
      <div>
        <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
          <span className="text-sm text-slate-500">Resona Team Training Platform</span>
          <Link aria-label="Account" className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 text-xs font-semibold text-slate-600" href="/account">
            {initialsFor(currentUser?.display_name)}
          </Link>
        </header>
        <main className="mx-auto max-w-7xl p-6 lg:p-10">{children}</main>
      </div>
    </div>
  );
}
