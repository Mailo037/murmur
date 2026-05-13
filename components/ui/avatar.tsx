"use client";

import { cn } from "@/lib/utils";

interface AvatarProps {
  size?: number;
  initials?: string;
  className?: string;
}

export function Avatar({ size = 40, initials = "A", className }: AvatarProps) {
  return (
    <div
      className={cn("flex items-center justify-center rounded-full flex-shrink-0", className)}
      style={{
        width: size,
        height: size,
        background: "linear-gradient(135deg, #E8B647, #E8773C)",
        color: "#FFFFFF",
        fontWeight: 700,
        fontSize: size * 0.42,
        fontFamily: "var(--font-display), 'Sora', sans-serif",
        boxShadow:
          "inset 0 -2px 4px rgba(0,0,0,0.15), inset 0 1px 2px rgba(255,255,255,0.25)",
      }}
    >
      {initials}
    </div>
  );
}
