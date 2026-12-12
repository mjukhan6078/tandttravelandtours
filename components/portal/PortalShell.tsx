"use client";

import {
  ExternalLink,
  Inbox,
  LayoutDashboard,
  LogOut,
  Users,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { COLLECTIONS } from "@/lib/portal/schema";
import { COLLECTION_ICONS } from "./icons";
import { portalPost } from "./ui";

function NavLink({
  href,
  icon: Icon,
  children,
}: {
  href: string;
  icon: LucideIcon;
  children: React.ReactNode;
}) {
  const path = usePathname();
  const active = href === "/portal" ? path === href : path.startsWith(href);
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2 text-sm whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-teal ${
        active
          ? "bg-white/15 font-semibold text-white"
          : "text-white/75 hover:bg-white/10 hover:text-white"
      }`}
    >
      <Icon
        className={`size-4 shrink-0 ${active ? "text-teal" : ""}`}
        aria-hidden
      />
      {children}
    </Link>
  );
}

export default function PortalShell({
  agent,
  children,
}: {
  agent: { name: string; role: string };
  children: React.ReactNode;
}) {
  async function signOut() {
    await portalPost("logout", {});
    window.location.assign("/portal/login");
  }

  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <aside className="flex flex-col bg-navy text-white lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:shrink-0">
        <div className="flex items-center justify-between gap-3 px-4 pt-4 lg:px-5 lg:pt-6">
          <Link
            href="/portal"
            className="inline-flex rounded-lg bg-white px-2.5 py-1.5 focus-visible:outline-2 focus-visible:outline-teal"
          >
            <Image
              src="/images/logo.png"
              alt="T&T agent portal"
              width={758}
              height={329}
              className="h-8 w-auto"
            />
          </Link>
          <button
            onClick={signOut}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-white/80 hover:bg-white/10 hover:text-white lg:hidden"
          >
            <LogOut className="size-4" aria-hidden />
            Sign out
          </button>
        </div>

        <nav
          aria-label="Portal"
          className="no-scrollbar flex gap-1 overflow-x-auto px-3 py-3 lg:mt-4 lg:flex-1 lg:flex-col lg:overflow-y-auto lg:py-0"
        >
          <NavLink href="/portal" icon={LayoutDashboard}>
            Overview
          </NavLink>
          <NavLink href="/portal/inquiries" icon={Inbox}>
            Website queries
          </NavLink>
          <p className="hidden px-3 pt-5 pb-1.5 text-xs font-semibold text-white/50 lg:block">
            Services
          </p>
          {COLLECTIONS.map((c) => (
            <NavLink
              key={c.key}
              href={`/portal/services/${c.key}`}
              icon={COLLECTION_ICONS[c.key]}
            >
              {c.label}
            </NavLink>
          ))}
          <p className="hidden px-3 pt-5 pb-1.5 text-xs font-semibold text-white/50 lg:block">
            Office
          </p>
          <NavLink href="/portal/team" icon={Users}>
            Team and password
          </NavLink>
        </nav>

        <div className="hidden border-t border-white/10 p-3 lg:block">
          <p className="truncate px-3 pt-1 text-sm font-semibold">
            {agent.name}
          </p>
          <p className="px-3 pb-2 text-xs text-white/60">
            {agent.role === "owner" ? "Owner" : "Agent"}
          </p>
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-white/75 hover:bg-white/10 hover:text-white"
          >
            <ExternalLink className="size-4" aria-hidden />
            Open the website
          </a>
          <button
            onClick={signOut}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-white/75 hover:bg-white/10 hover:text-white"
          >
            <LogOut className="size-4" aria-hidden />
            Sign out
          </button>
        </div>
      </aside>

      <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-9">
        <div className="mx-auto max-w-4xl">{children}</div>
      </main>
    </div>
  );
}
