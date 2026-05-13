"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { VoiceCard } from "@/components/ui/voice-card";
import { FilterPills } from "@/components/ui/filter-pills";
import { EmptyState } from "@/components/ui/empty-state";

const INBOX_ITEMS = [
  {
    category: "task" as const,
    title: "Email Sarah about the Q3 launch deck",
    body: "She wants to review before Thursday standup. Include the new metrics slide.",
    time: "8:14 AM",
    tags: [{ label: "work", color: "cocoa" as const }],
    group: "Today",
  },
  {
    category: "idea" as const,
    title: "A garden app that listens to plants",
    body: "Soil sensors send notifications framed as the plant talking back. Cozy, slightly anxious copy.",
    time: "7:52 AM",
    tags: [
      { label: "side-project", color: "plum" as const },
      { label: "fun", color: "mustard" as const },
    ],
    group: "Today",
  },
  {
    category: "reminder" as const,
    title: "Call the dentist before noon",
    body: "",
    time: "7:30 AM",
    remind: "11:30 AM",
    tags: [],
    group: "Today",
  },
  {
    category: "task" as const,
    title: "Pick up dry cleaning on the way home",
    body: "",
    time: "9:00 AM",
    tags: [{ label: "home", color: "clay" as const }],
    group: "Yesterday",
  },
  {
    category: "idea" as const,
    title: "Podcast episode idea — ambient soundscapes for focus",
    body: "Interview sound designers who create focus music. Ask about their process.",
    time: "6:45 AM",
    tags: [{ label: "writing", color: "mustard" as const }],
    group: "Yesterday",
  },
];

const FILTERS = ["All", "Tasks", "Ideas", "Reminders", "Unreviewed"];

function GroupHeader({ label, count }: { label: string; count: number }) {
  return (
    <div className="flex items-baseline gap-2 pt-4 pb-2.5 px-1">
      <span
        className="font-display text-[18px] font-bold tracking-tight"
        style={{ color: "var(--color-text-primary)" }}
      >
        {label}
      </span>
      <span className="text-[12px] font-semibold" style={{ color: "var(--color-text-tertiary)" }}>
        {count}
      </span>
    </div>
  );
}

export default function InboxPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = INBOX_ITEMS.filter((it) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Tasks") return it.category === "task";
    if (activeFilter === "Ideas") return it.category === "idea";
    if (activeFilter === "Reminders") return it.category === "reminder";
    return true;
  });

  const groups = [...new Set(filtered.map((it) => it.group))];

  return (
    <div className="max-w-2xl mx-auto px-5 md:px-10">
      {/* Header */}
      <div className="flex items-center justify-between pt-14 md:pt-8 pb-2">
        <div>
          <h1 className="font-display text-[32px] font-bold tracking-tight">Inbox</h1>
          <p className="text-[14px] mt-0.5" style={{ color: "var(--color-text-secondary)" }}>
            {filtered.length} items
          </p>
        </div>
        <button
          className="flex items-center justify-center rounded-full border transition-colors hover:bg-black/[0.04]"
          style={{
            width: 40,
            height: 40,
            background: "var(--color-surface-raised)",
            borderColor: "var(--color-border)",
            boxShadow: "var(--shadow-xs)",
          }}
        >
          <SlidersHorizontal size={16} strokeWidth={2} style={{ color: "var(--color-text-secondary)" }} />
        </button>
      </div>

      {/* Filter pills */}
      <FilterPills
        items={FILTERS}
        active={activeFilter}
        onSelect={setActiveFilter}
        className="pb-2"
      />

      {/* Item list */}
      {filtered.length === 0 ? (
        <EmptyState
          icon="🎉"
          title="You're all caught up."
          subtitle="Tap the mic to capture something new."
        />
      ) : (
        <div className="pb-8">
          {groups.map((group) => {
            const items = filtered.filter((it) => it.group === group);
            return (
              <div key={group}>
                <GroupHeader label={group} count={items.length} />
                <div className="flex flex-col gap-3">
                  {items.map((item, i) => (
                    <VoiceCard key={i} {...item} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
