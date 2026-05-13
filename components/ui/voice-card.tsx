"use client";

import { Bell } from "lucide-react";
import { TagChip } from "./tag-chip";
import { cn } from "@/lib/utils";
import type { ItemCategory, TagColor } from "@/types/database";

const CATEGORY_BADGE: Record<
  ItemCategory,
  { emoji: string; bg: string; fg: string; label: string }
> = {
  task:     { emoji: "✓",  bg: "#8FA968", fg: "#FFFFFF", label: "Task" },
  idea:     { emoji: "✨", bg: "#E8B647", fg: "#3D2817", label: "Idea" },
  reminder: { emoji: "⏰", bg: "#E8773C", fg: "#FFFFFF", label: "Reminder" },
  inbox:    { emoji: "·",  bg: "#C8966B", fg: "#FFFFFF", label: "Inbox" },
};

export interface VoiceCardProps {
  category?: ItemCategory;
  title: string;
  body?: string | null;
  time?: string;
  tags?: Array<{ label: string; color: TagColor }>;
  remind?: string | null;
  dim?: boolean;
  className?: string;
}

export function VoiceCard({
  category = "inbox",
  title,
  body,
  time,
  tags = [],
  remind,
  dim,
  className,
}: VoiceCardProps) {
  const cat = CATEGORY_BADGE[category];

  return (
    <div
      className={cn(
        "flex gap-3 rounded-[22px] border transition-all duration-150",
        "hover:shadow-md hover:-translate-y-0.5",
        dim && "opacity-55",
        className
      )}
      style={{
        background: "var(--color-surface)",
        borderColor: "var(--color-border)",
        padding: "16px 18px",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      {/* Category badge */}
      <div
        className="flex items-center justify-center flex-shrink-0 rounded-full text-base font-bold"
        style={{
          width: 36,
          height: 36,
          background: cat.bg,
          color: cat.fg,
          boxShadow:
            "inset 0 -2px 4px rgba(0,0,0,0.08), inset 0 1px 2px rgba(255,255,255,0.25)",
        }}
      >
        {cat.emoji}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1">
          <div
            className="font-display text-[16px] font-bold leading-snug line-clamp-2"
            style={{
              color: "var(--color-text-primary)",
              textDecoration: dim ? "line-through" : "none",
            }}
          >
            {title}
          </div>
          {time && (
            <span
              className="text-[11px] font-medium flex-shrink-0"
              style={{ color: "var(--color-text-tertiary)" }}
            >
              {time}
            </span>
          )}
        </div>

        {body && (
          <div
            className="text-sm leading-relaxed mb-2 line-clamp-2"
            style={{ color: "var(--color-text-secondary)" }}
          >
            {body}
          </div>
        )}

        {(tags.length > 0 || remind) && (
          <div className="flex items-center flex-wrap gap-1.5 mt-1">
            {tags.map((t, i) => (
              <TagChip key={i} color={t.color}>
                {t.label}
              </TagChip>
            ))}
            {remind && (
              <span
                className="inline-flex items-center gap-1 h-6 px-2.5 rounded-full text-[11px] font-semibold"
                style={{
                  background: "rgba(232,119,60,0.16)",
                  color: "#B85426",
                }}
              >
                <Bell size={11} strokeWidth={2.2} />
                {remind}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
