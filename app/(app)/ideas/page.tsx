"use client";

import { useState } from "react";
import { Search, LayoutGrid, List, Star } from "lucide-react";
import { TagChip } from "@/components/ui/tag-chip";
import { EmptyState } from "@/components/ui/empty-state";
import { cn } from "@/lib/utils";
import type { TagColor } from "@/types/database";

interface Idea {
  id: string;
  title: string;
  body: string;
  time: string;
  tags: Array<{ label: string; color: TagColor }>;
  pinned?: boolean;
  tint?: string;
}

const IDEAS: Idea[] = [
  {
    id: "1",
    title: "A garden app that listens to plants",
    body: "Soil sensors send notifications framed as the plant talking back. Cozy, slightly anxious copy.",
    time: "Today",
    tags: [{ label: "side-project", color: "plum" }, { label: "fun", color: "mustard" }],
    pinned: true,
    tint: "rgba(156,107,143,0.08)",
  },
  {
    id: "2",
    title: "Podcast episode idea — ambient soundscapes for focus",
    body: "Interview sound designers who create focus music. Ask about their process and tools.",
    time: "Yesterday",
    tags: [{ label: "writing", color: "mustard" }],
    tint: "rgba(217,164,65,0.08)",
  },
  {
    id: "3",
    title: "Local-first note taking with CRDT sync",
    body: "No server dependency for core features. Sync via peer-to-peer when online.",
    time: "Mon",
    tags: [{ label: "side-project", color: "plum" }],
    tint: "rgba(111,164,184,0.10)",
  },
  {
    id: "4",
    title: "Coffee subscription model with roaster rotation",
    body: "Partner with 12 independent roasters. Monthly surprise bag with tasting notes.",
    time: "Sun",
    tags: [{ label: "fun", color: "mustard" }, { label: "work", color: "cocoa" }],
    tint: "rgba(196,107,79,0.08)",
  },
  {
    id: "5",
    title: "Voice-first journaling ritual",
    body: "5-minute morning voice journal, AI extracts themes and mood over time.",
    time: "Sat",
    tags: [{ label: "health", color: "sage" }],
    tint: "rgba(143,169,104,0.10)",
  },
  {
    id: "6",
    title: "Hyperlocal weather app with personality",
    body: "Weather for your exact block, delivered with charm. 'Bring a light jacket, just in case.'",
    time: "Fri",
    tags: [{ label: "fun", color: "mustard" }],
    tint: "rgba(111,164,184,0.08)",
  },
];

interface IdeaCardProps {
  idea: Idea;
  layout: "grid" | "list";
}

function IdeaCard({ idea, layout }: IdeaCardProps) {
  const [starred, setStarred] = useState(idea.pinned ?? false);

  if (layout === "list") {
    return (
      <div
        className="flex gap-3 rounded-[22px] border p-4 transition-all hover:shadow-md hover:-translate-y-0.5"
        style={{
          background: idea.tint
            ? `color-mix(in srgb, var(--color-surface) 85%, ${idea.tint})`
            : "var(--color-surface)",
          borderColor: "var(--color-border)",
          boxShadow: "var(--shadow-sm)",
        }}
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <div className="font-display text-[16px] font-bold leading-snug" style={{ color: "var(--color-text-primary)" }}>
              {idea.title}
            </div>
            <button onClick={() => setStarred((s) => !s)} className="flex-shrink-0">
              <Star
                size={15}
                strokeWidth={2}
                fill={starred ? "var(--color-warning)" : "none"}
                color={starred ? "var(--color-warning)" : "var(--color-text-tertiary)"}
              />
            </button>
          </div>
          <p className="text-[13px] leading-relaxed mb-2 line-clamp-2" style={{ color: "var(--color-text-secondary)" }}>
            {idea.body}
          </p>
          <div className="flex items-center gap-1.5 flex-wrap">
            {idea.tags.map((t, i) => <TagChip key={i} color={t.color}>{t.label}</TagChip>)}
            <span className="text-[11px] ml-auto" style={{ color: "var(--color-text-tertiary)" }}>{idea.time}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="rounded-[22px] border p-4 transition-all hover:shadow-md hover:-translate-y-0.5"
      style={{
        background: idea.tint
          ? `color-mix(in srgb, var(--color-surface) 85%, ${idea.tint})`
          : "var(--color-surface)",
        borderColor: "var(--color-border)",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      <div className="flex items-start justify-between gap-1 mb-2">
        <div className="font-display text-[15px] font-bold leading-snug flex-1" style={{ color: "var(--color-text-primary)" }}>
          {idea.title}
        </div>
        <button onClick={() => setStarred((s) => !s)} className="flex-shrink-0 mt-0.5">
          <Star
            size={14}
            strokeWidth={2}
            fill={starred ? "var(--color-warning)" : "none"}
            color={starred ? "var(--color-warning)" : "var(--color-text-tertiary)"}
          />
        </button>
      </div>
      <p className="text-[13px] leading-relaxed mb-3 line-clamp-3" style={{ color: "var(--color-text-secondary)" }}>
        {idea.body}
      </p>
      <div className="flex items-center justify-between gap-1 flex-wrap">
        <div className="flex gap-1 flex-wrap">
          {idea.tags.map((t, i) => <TagChip key={i} color={t.color}>{t.label}</TagChip>)}
        </div>
        <span className="text-[11px]" style={{ color: "var(--color-text-tertiary)" }}>{idea.time}</span>
      </div>
    </div>
  );
}

export default function IdeasPage() {
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [search, setSearch] = useState("");

  const filtered = IDEAS.filter(
    (idea) =>
      idea.title.toLowerCase().includes(search.toLowerCase()) ||
      idea.body.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-3xl mx-auto px-5 md:px-10">
      {/* Header */}
      <div className="flex items-center justify-between pt-14 md:pt-8 pb-4">
        <h1 className="font-display text-[32px] font-bold tracking-tight">Ideas</h1>
        <button
          type="button"
          onClick={() => setLayout((l) => (l === "grid" ? "list" : "grid"))}
          className="flex items-center justify-center rounded-full border transition-colors hover:bg-black/[0.04]"
          style={{
            width: 40,
            height: 40,
            background: "var(--color-surface-raised)",
            borderColor: "var(--color-border)",
            boxShadow: "var(--shadow-xs)",
          }}
        >
          {layout === "grid" ? (
            <List size={16} strokeWidth={2} style={{ color: "var(--color-text-secondary)" }} />
          ) : (
            <LayoutGrid size={16} strokeWidth={2} style={{ color: "var(--color-text-secondary)" }} />
          )}
        </button>
      </div>

      {/* Search */}
      <div
        className="flex items-center gap-2.5 px-4 rounded-[14px] border mb-5"
        style={{
          height: 44,
          background: "var(--color-surface-sunken)",
          borderColor: "var(--color-border)",
        }}
      >
        <Search size={15} color="var(--color-text-tertiary)" strokeWidth={2} />
        <input
          type="text"
          placeholder="Search your ideas…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 bg-transparent text-[14px] outline-none placeholder:text-[var(--color-text-tertiary)]"
          style={{ color: "var(--color-text-primary)" }}
        />
      </div>

      {/* Ideas grid/list */}
      {filtered.length === 0 ? (
        <EmptyState
          icon="💡"
          title="Your best ideas are still inside your head."
          subtitle="Let them out — tap the mic."
        />
      ) : layout === "grid" ? (
        <div className="columns-2 gap-3 pb-8">
          {filtered.map((idea) => (
            <div key={idea.id} className="break-inside-avoid mb-3">
              <IdeaCard idea={idea} layout="grid" />
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-3 pb-8">
          {filtered.map((idea) => (
            <IdeaCard key={idea.id} idea={idea} layout="list" />
          ))}
        </div>
      )}
    </div>
  );
}
