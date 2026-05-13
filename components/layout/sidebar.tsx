"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Inbox,
  CheckSquare,
  Lightbulb,
  Bell,
  SlidersHorizontal,
  Mic,
} from "lucide-react";
import { MurmurMark } from "@/components/ui/murmur-mark";
import { Avatar } from "@/components/ui/avatar";
import { TAG_PALETTE } from "@/components/ui/tag-chip";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: "home",      href: "/home",      icon: Home,        label: "Home" },
  { id: "inbox",     href: "/inbox",     icon: Inbox,       label: "Inbox",     badge: 3 },
  { id: "tasks",     href: "/tasks",     icon: CheckSquare, label: "Tasks",     count: 7 },
  { id: "ideas",     href: "/ideas",     icon: Lightbulb,   label: "Ideas",     count: 24 },
  { id: "reminders", href: "/reminders", icon: Bell,        label: "Reminders", count: 5 },
];

const TAGS = [
  { label: "work",         color: "cocoa"   as const, n: 12 },
  { label: "side-project", color: "plum"    as const, n: 6 },
  { label: "home",         color: "clay"    as const, n: 4 },
  { label: "health",       color: "sage"    as const, n: 3 },
  { label: "writing",      color: "mustard" as const, n: 2 },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="hidden md:flex flex-col h-full"
      style={{
        width: 220,
        background: "var(--color-surface-sunken)",
        borderRight: "1px solid var(--color-border)",
        padding: "24px 16px 16px",
        flexShrink: 0,
      }}
    >
      {/* Logo */}
      <div className="px-2 pb-6">
        <MurmurMark size={26} />
      </div>

      {/* Nav items */}
      <nav className="flex flex-col gap-0.5">
        {NAV_ITEMS.map((it) => {
          const isActive = pathname.startsWith(it.href);
          return (
            <Link
              key={it.id}
              href={it.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-[10px] text-[13.5px] font-semibold transition-all duration-100",
                "hover:bg-black/[0.03]"
              )}
              style={{
                background: isActive ? "var(--color-surface-raised)" : "transparent",
                color: isActive ? "var(--color-text-primary)" : "var(--color-text-secondary)",
                border: `1px solid ${isActive ? "var(--color-border)" : "transparent"}`,
                boxShadow: isActive ? "var(--shadow-xs)" : "none",
                fontWeight: isActive ? 700 : 600,
              }}
            >
              <it.icon size={16} strokeWidth={isActive ? 2.2 : 1.8} />
              <span className="flex-1">{it.label}</span>
              {it.badge != null && (
                <span
                  className="flex items-center justify-center text-[10px] font-extrabold text-white rounded-full min-w-[18px] h-[18px] px-1.5"
                  style={{ background: "var(--color-accent)" }}
                >
                  {it.badge}
                </span>
              )}
              {it.count != null && (
                <span className="text-[11px] font-semibold" style={{ color: "var(--color-text-tertiary)" }}>
                  {it.count}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Record button */}
      <Link
        href="/record"
        className="mt-4 flex items-center justify-center gap-2 rounded-[14px] py-2.5 text-[13.5px] font-bold transition-all duration-150 hover:opacity-90 active:scale-95"
        style={{
          background: "var(--color-text-primary)",
          color: "var(--color-text-inverse)",
          boxShadow: "0 4px 14px rgba(45,27,14,0.25)",
        }}
      >
        <Mic size={15} strokeWidth={2.2} />
        Capture
      </Link>

      {/* Tags */}
      <div
        className="mt-6 px-3 pb-2 text-[10px] font-bold tracking-widest uppercase"
        style={{ color: "var(--color-text-tertiary)" }}
      >
        Tags
      </div>
      <div className="flex flex-col gap-0.5">
        {TAGS.map((tag) => (
          <button
            key={tag.label}
            type="button"
            className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-[13px] font-medium text-left transition-colors hover:bg-black/[0.03]"
            style={{ color: "var(--color-text-secondary)" }}
          >
            <span
              className="w-2 h-2 rounded-[2px] flex-shrink-0"
              style={{
                background: TAG_PALETTE[tag.color]?.fg ?? "var(--color-primary)",
                opacity: 0.85,
              }}
            />
            <span className="flex-1">{tag.label}</span>
            <span className="text-[11px]" style={{ color: "var(--color-text-tertiary)" }}>
              {tag.n}
            </span>
          </button>
        ))}
      </div>

      <div className="flex-1" />

      {/* Profile */}
      <div
        className="flex items-center gap-2.5 p-2.5 rounded-xl border"
        style={{
          background: "var(--color-surface)",
          borderColor: "var(--color-border)",
          boxShadow: "var(--shadow-xs)",
        }}
      >
        <Avatar size={32} initials="A" />
        <div className="flex-1 min-w-0">
          <div className="text-[12.5px] font-bold truncate" style={{ color: "var(--color-text-primary)" }}>
            Alex Morgan
          </div>
          <div className="text-[10.5px] font-semibold" style={{ color: "var(--color-text-tertiary)" }}>
            Pro · synced
          </div>
        </div>
        <Link href="/settings">
          <SlidersHorizontal size={14} color="var(--color-text-tertiary)" strokeWidth={2} />
        </Link>
      </div>
    </aside>
  );
}
