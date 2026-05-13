"use client";

import { Search, Mic } from "lucide-react";
import Link from "next/link";

export function Topbar() {
  return (
    <header
      className="flex-shrink-0 flex items-center gap-4 px-7 border-b"
      style={{
        height: 60,
        background: "var(--color-background)",
        borderColor: "var(--color-border)",
      }}
    >
      {/* Search bar */}
      <div
        className="flex-1 max-w-xl flex items-center gap-2.5 px-4 rounded-full border"
        style={{
          height: 38,
          background: "var(--color-surface-sunken)",
          borderColor: "var(--color-border)",
        }}
      >
        <Search size={14} color="var(--color-text-tertiary)" strokeWidth={2} />
        <input
          type="text"
          placeholder="Search your thoughts…"
          className="flex-1 bg-transparent text-[13px] outline-none placeholder:text-[var(--color-text-tertiary)]"
          style={{ color: "var(--color-text-primary)" }}
        />
        <span
          className="text-[11px] font-semibold px-1.5 py-0.5 rounded border"
          style={{
            color: "var(--color-text-tertiary)",
            borderColor: "var(--color-border)",
            background: "var(--color-surface)",
          }}
        >
          ⌘K
        </span>
      </div>

      {/* Quick capture */}
      <Link
        href="/record"
        className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[13px] font-bold transition-all hover:opacity-90 active:scale-95"
        style={{
          background: "var(--color-text-primary)",
          color: "var(--color-text-inverse)",
          boxShadow: "0 2px 8px rgba(45,27,14,0.2)",
        }}
      >
        <Mic size={13} strokeWidth={2.2} />
        Capture
      </Link>
    </header>
  );
}
