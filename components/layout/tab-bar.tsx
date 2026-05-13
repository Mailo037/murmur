"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Inbox, Mic, Grid3X3, SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

const TAB_ITEMS = [
  { id: "home",     href: "/home",     icon: Home,             label: "Home" },
  { id: "inbox",    href: "/inbox",    icon: Inbox,            label: "Inbox", badge: 3 },
  { id: "record",   href: "/record",   icon: Mic,              label: "Record", center: true },
  { id: "coll",     href: "/tasks",    icon: Grid3X3,          label: "Collections" },
  { id: "settings", href: "/settings", icon: SlidersHorizontal, label: "Settings" },
];

export function TabBar() {
  const pathname = usePathname();

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 px-4 pb-5 pt-1"
      style={{ background: "transparent" }}
    >
      {/* Grab handle hint */}
      <div
        className="mx-auto mb-2 rounded-full opacity-40"
        style={{
          width: 38,
          height: 4,
          background: "var(--color-border-strong)",
        }}
      />

      {/* Pill container */}
      <div
        className="relative rounded-[22px] border"
        style={{
          background: "var(--color-surface-raised)",
          borderColor: "var(--color-border)",
          boxShadow:
            "0 -4px 14px rgba(61,40,23,0.05), 0 4px 14px rgba(61,40,23,0.07)",
          height: 52,
        }}
      >
        <div
          className="grid h-full"
          style={{
            gridTemplateColumns: "repeat(5, 1fr)",
            alignItems: "center",
            padding: "0 6px",
          }}
        >
          {TAB_ITEMS.map((it) => {
            if (it.center) {
              return (
                <Link
                  key={it.id}
                  href={it.href}
                  className="flex justify-center"
                  style={{ marginTop: -16 }}
                >
                  {/* Pulse ring */}
                  <div className="relative">
                    <div
                      className="absolute inset-0 rounded-full animate-pulse-slow"
                      style={{
                        background: "var(--color-primary)",
                        opacity: 0.35,
                      }}
                    />
                    <div
                      className="relative flex items-center justify-center rounded-full"
                      style={{
                        width: 48,
                        height: 48,
                        background: "var(--color-text-primary)",
                        color: "var(--color-surface-raised)",
                        boxShadow:
                          "0 6px 18px rgba(45,27,14,0.32), inset 0 -3px 7px rgba(0,0,0,0.25), inset 0 2px 4px rgba(255,255,255,0.08)",
                      }}
                    >
                      <Mic size={20} color="var(--color-surface-raised)" strokeWidth={2.2} />
                    </div>
                  </div>
                </Link>
              );
            }

            const isActive = pathname.startsWith(it.href);
            return (
              <Link
                key={it.id}
                href={it.href}
                className="flex flex-col items-center gap-0.5 relative"
                style={{
                  color: isActive
                    ? "var(--color-text-primary)"
                    : "var(--color-text-tertiary)",
                }}
              >
                <div className="relative">
                  <it.icon
                    size={18}
                    strokeWidth={isActive ? 2.4 : 1.8}
                  />
                  {it.badge && (
                    <div
                      className="absolute -top-0.5 -right-1.5 flex items-center justify-center text-white font-bold rounded-full border-[1.5px]"
                      style={{
                        minWidth: 13,
                        height: 13,
                        padding: "0 3px",
                        fontSize: 8,
                        background: "var(--color-accent)",
                        borderColor: "var(--color-surface-raised)",
                      }}
                    >
                      {it.badge}
                    </div>
                  )}
                </div>
                <span
                  className={cn(
                    "text-[9px] font-semibold tracking-wide",
                    isActive && "font-bold"
                  )}
                >
                  {it.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
