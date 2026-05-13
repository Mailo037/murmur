"use client";

import { cn } from "@/lib/utils";

interface FilterPillsProps {
  items: string[];
  active?: string;
  onSelect?: (item: string) => void;
  className?: string;
}

export function FilterPills({ items, active, onSelect, className }: FilterPillsProps) {
  const ac = active ?? items[0];
  return (
    <div
      className={cn(
        "flex gap-2 overflow-x-auto scrollbar-hide",
        className
      )}
    >
      {items.map((it) => {
        const isActive = ac === it;
        return (
          <button
            key={it}
            type="button"
            onClick={() => onSelect?.(it)}
            className="px-4 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap transition-all duration-150 flex-shrink-0"
            style={{
              background: isActive
                ? "var(--color-text-primary)"
                : "var(--color-surface-raised)",
              color: isActive
                ? "var(--color-text-inverse)"
                : "var(--color-text-secondary)",
              border: `1px solid ${isActive ? "var(--color-text-primary)" : "var(--color-border)"}`,
              boxShadow: isActive ? "0 2px 6px rgba(45,27,14,0.18)" : "none",
            }}
          >
            {it}
          </button>
        );
      })}
    </div>
  );
}
