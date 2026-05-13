import { ChevronDown } from "lucide-react";
import { VoiceCard } from "@/components/ui/voice-card";
import { MurmurMark } from "@/components/ui/murmur-mark";
import { Avatar } from "@/components/ui/avatar";
import { getGreeting } from "@/lib/utils";

const RECENT_ITEMS = [
  {
    category: "task" as const,
    title: "Email Sarah about the Q3 launch deck",
    body: "She wants to review before Thursday standup. Include the new metrics slide.",
    time: "8:14 AM",
    tags: [{ label: "work", color: "cocoa" as const }],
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
  },
  {
    category: "reminder" as const,
    title: "Call the dentist before noon",
    body: "",
    time: "7:30 AM",
    remind: "11:30 AM",
    tags: [],
  },
  {
    category: "task" as const,
    title: "Pick up dry cleaning on the way home",
    body: "",
    time: "Yesterday",
    tags: [{ label: "home", color: "clay" as const }],
  },
];

const DAYS = [
  { wd: "Mon", d: 25 },
  { wd: "Tue", d: 26, active: true },
  { wd: "Wed", d: 27 },
  { wd: "Thu", d: 28 },
  { wd: "Fri", d: 29 },
  { wd: "Sat", d: 30 },
  { wd: "Sun", d: 31 },
];

const STAT_TINTS = {
  sage:    { bg: "rgba(143,169,104,0.16)", border: "rgba(143,169,104,0.32)", fg: "#5C7A3F" },
  mustard: { bg: "rgba(217,164,65,0.18)",  border: "rgba(217,164,65,0.32)",  fg: "#8C6320" },
  orange:  { bg: "rgba(232,119,60,0.16)",  border: "rgba(232,119,60,0.32)",  fg: "#B85426" },
};

function StatCard({
  emoji,
  count,
  label,
  tint,
}: {
  emoji: string;
  count: number;
  label: string;
  tint: keyof typeof STAT_TINTS;
}) {
  const c = STAT_TINTS[tint];
  return (
    <div
      className="flex-1 flex flex-col items-center justify-center gap-1 py-3 px-2 rounded-[18px] border min-w-0"
      style={{ background: c.bg, borderColor: c.border }}
    >
      <div
        className="flex items-center justify-center rounded-full text-base font-bold"
        style={{
          width: 32,
          height: 32,
          background: c.fg,
          color: "#fff",
          boxShadow: "inset 0 -1px 3px rgba(0,0,0,0.12)",
          fontSize: 14,
        }}
      >
        {emoji}
      </div>
      <div className="font-display text-xl font-extrabold" style={{ color: c.fg }}>
        {count}
      </div>
      <div className="text-[11px] font-semibold" style={{ color: c.fg, opacity: 0.8 }}>
        {label}
      </div>
    </div>
  );
}

export default function HomePage() {
  const greeting = getGreeting();

  return (
    <div className="max-w-2xl mx-auto">
      {/* Mobile header */}
      <div
        className="md:hidden flex items-center justify-between px-5 pt-14 pb-4"
      >
        <MurmurMark size={28} />
        <Avatar size={40} initials="A" />
      </div>

      <div className="px-5 md:px-10 md:pt-8">
        {/* Greeting */}
        <div className="mb-5">
          <h1 className="font-display text-[34px] leading-[1.08] tracking-tight" style={{ color: "var(--color-text-primary)" }}>
            {greeting},<br />Alex.
          </h1>
          <p className="text-[14px] mt-2" style={{ color: "var(--color-text-secondary)" }}>
            You captured{" "}
            <span className="font-bold" style={{ color: "var(--color-text-primary)" }}>
              4 thoughts
            </span>{" "}
            already today.
          </p>
        </div>

        {/* Date scroller */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide -mx-5 px-5 mb-1 pb-1">
          {DAYS.map((d) => (
            <div
              key={d.d}
              className="flex-shrink-0 flex flex-col items-center justify-center rounded-full"
              style={{
                minWidth: 50,
                height: 64,
                background: d.active ? "var(--color-surface-raised)" : "transparent",
                border: d.active
                  ? "2px solid var(--color-primary)"
                  : "1px solid transparent",
                boxShadow: d.active ? "var(--shadow-sm)" : "none",
                padding: "8px 4px",
              }}
            >
              <span
                className="text-[10px] font-semibold tracking-widest uppercase"
                style={{ color: "var(--color-text-tertiary)" }}
              >
                {d.wd}
              </span>
              <span
                className="font-display text-lg mt-0.5"
                style={{
                  color: d.active
                    ? "var(--color-text-primary)"
                    : "var(--color-text-secondary)",
                }}
              >
                {d.d}
              </span>
            </div>
          ))}
        </div>

        {/* Timeline label + sort */}
        <div className="flex items-center justify-between py-3.5">
          <div className="font-display text-[18px] tracking-tight font-bold">
            Timeline
          </div>
          <div
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[12px] font-semibold"
            style={{
              background: "var(--color-surface-raised)",
              borderColor: "var(--color-border)",
              color: "var(--color-text-secondary)",
            }}
          >
            Newest <ChevronDown size={12} strokeWidth={2.2} />
          </div>
        </div>

        {/* Stat pills */}
        <div className="flex gap-2 mb-5">
          <StatCard emoji="✓"  count={4} label="Tasks"    tint="sage" />
          <StatCard emoji="✨" count={2} label="Ideas"    tint="mustard" />
          <StatCard emoji="⏰" count={1} label="Reminder" tint="orange" />
        </div>

        {/* Recent items */}
        <div className="flex flex-col gap-3">
          {RECENT_ITEMS.map((item, i) => (
            <VoiceCard key={i} {...item} />
          ))}
        </div>

        {/* Footer tagline */}
        <div
          className="text-center py-8 text-[13px] font-serif italic"
          style={{ color: "var(--color-text-tertiary)" }}
        >
          &ldquo;Say it. murmur remembers.&rdquo;
        </div>
      </div>
    </div>
  );
}
