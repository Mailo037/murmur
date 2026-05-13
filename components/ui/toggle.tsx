"use client";

import { cn } from "@/lib/utils";

interface ToggleProps {
  on?: boolean;
  onChange?: (on: boolean) => void;
  className?: string;
}

export function Toggle({ on = false, onChange, className }: ToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onChange?.(!on)}
      className={cn("relative flex-shrink-0 transition-colors duration-200", className)}
      style={{
        width: 46,
        height: 28,
        borderRadius: 9999,
        background: on ? "var(--color-primary)" : "var(--color-surface-sunken)",
        border: `1px solid ${on ? "var(--color-primary)" : "var(--color-border)"}`,
      }}
    >
      <span
        className="absolute transition-all duration-200"
        style={{
          top: 2,
          left: on ? 20 : 2,
          width: 22,
          height: 22,
          borderRadius: "50%",
          background: "#fff",
          boxShadow: "0 2px 6px rgba(0,0,0,0.15), inset 0 -1px 2px rgba(0,0,0,0.05)",
        }}
      />
    </button>
  );
}
