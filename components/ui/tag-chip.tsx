"use client";

import { cn } from "@/lib/utils";
import type { TagColor } from "@/types/database";

const TAG_PALETTE: Record<TagColor, { bg: string; fg: string }> = {
  sage:    { bg: "rgba(143,169,104,0.16)", fg: "#5C7A3F" },
  orange:  { bg: "rgba(232,119,60,0.16)",  fg: "#B85426" },
  mustard: { bg: "rgba(217,164,65,0.18)",  fg: "#8C6320" },
  clay:    { bg: "rgba(196,107,79,0.16)",  fg: "#984A32" },
  rose:    { bg: "rgba(208,132,148,0.18)", fg: "#9C4F62" },
  cocoa:   { bg: "rgba(107,85,68,0.14)",   fg: "#5A4434" },
  sky:     { bg: "rgba(111,164,184,0.16)", fg: "#3F7691" },
  plum:    { bg: "rgba(156,107,143,0.16)", fg: "#6E4A66" },
};

interface TagChipProps {
  children: React.ReactNode;
  color?: TagColor;
  className?: string;
}

export function TagChip({ children, color = "sage", className }: TagChipProps) {
  const c = TAG_PALETTE[color] ?? TAG_PALETTE.sage;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 h-6 px-2.5 rounded-full text-[11px] font-semibold tracking-wide",
        className
      )}
      style={{ background: c.bg, color: c.fg }}
    >
      {children}
    </span>
  );
}

export { TAG_PALETTE };
