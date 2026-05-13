"use client";

import { useState } from "react";
import { Bell, Plus, Calendar, AlarmCheck } from "lucide-react";
import { Toggle } from "@/components/ui/toggle";
import { EmptyState } from "@/components/ui/empty-state";
import { cn } from "@/lib/utils";

interface Reminder {
  id: string;
  title: string;
  dateLabel: string;
  time?: string;
  repeat?: string;
  enabled: boolean;
  urgent?: boolean;
  group: string;
}

const REMINDERS_DATA: Reminder[] = [
  {
    id: "0",
    title: "Call the dentist",
    dateLabel: "Today",
    time: "11:30 AM",
    enabled: true,
    urgent: true,
    group: "Urgent",
  },
  {
    id: "1",
    title: "Pick up dry cleaning",
    dateLabel: "Today",
    time: "6:00 PM",
    enabled: true,
    group: "Today",
  },
  {
    id: "2",
    title: "Call mom",
    dateLabel: "Tomorrow",
    time: "7:00 PM",
    enabled: true,
    group: "Tomorrow",
  },
  {
    id: "3",
    title: "Team standup",
    dateLabel: "Thu",
    time: "10:00 AM",
    repeat: "Every week",
    enabled: true,
    group: "This Week",
  },
  {
    id: "4",
    title: "Pay rent",
    dateLabel: "Jun 1",
    repeat: "Every month",
    enabled: false,
    group: "Later",
  },
  {
    id: "5",
    title: "Renew domain subscription",
    dateLabel: "Jun 15",
    enabled: true,
    group: "Later",
  },
];

interface ReminderRowProps {
  reminder: Reminder;
  onToggle: (id: string) => void;
}

function ReminderRow({ reminder, onToggle }: ReminderRowProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-3.5 px-4 py-3.5 rounded-[18px] border transition-all",
        "hover:shadow-sm",
        reminder.urgent && "border-[var(--color-warning)]"
      )}
      style={{
        background: reminder.urgent
          ? "var(--color-warning-subtle)"
          : "var(--color-surface)",
        borderColor: reminder.urgent ? "var(--color-warning)" : "var(--color-border)",
        boxShadow: "var(--shadow-xs)",
      }}
    >
      <div
        className="flex items-center justify-center rounded-full flex-shrink-0"
        style={{
          width: 36,
          height: 36,
          background: reminder.urgent
            ? "var(--color-warning)"
            : "var(--color-surface-sunken)",
          color: reminder.urgent ? "#fff" : "var(--color-text-tertiary)",
        }}
      >
        <Bell size={16} strokeWidth={2.2} />
      </div>

      <div className="flex-1 min-w-0">
        <div
          className="text-[15px] font-semibold"
          style={{
            color: "var(--color-text-primary)",
            opacity: reminder.enabled ? 1 : 0.6,
          }}
        >
          {reminder.title}
        </div>
        <div className="flex items-center gap-2 mt-0.5">
          <span
            className="text-[12px] font-semibold"
            style={{
              color: reminder.urgent ? "var(--color-warning)" : "var(--color-text-tertiary)",
            }}
          >
            {reminder.dateLabel}
            {reminder.time && ` · ${reminder.time}`}
          </span>
          {reminder.repeat && (
            <span
              className="text-[11px] px-2 py-0.5 rounded-full font-semibold"
              style={{
                background: "var(--color-primary-subtle)",
                color: "var(--color-primary)",
              }}
            >
              {reminder.repeat}
            </span>
          )}
        </div>
      </div>

      <Toggle on={reminder.enabled} onChange={() => onToggle(reminder.id)} />
    </div>
  );
}

export default function RemindersPage() {
  const [reminders, setReminders] = useState(REMINDERS_DATA);

  function toggleReminder(id: string) {
    setReminders((prev) =>
      prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r))
    );
  }

  const groups = [...new Set(reminders.map((r) => r.group))];

  return (
    <div className="max-w-2xl mx-auto px-5 md:px-10">
      {/* Header */}
      <div className="flex items-center justify-between pt-14 md:pt-8 pb-5">
        <h1 className="font-display text-[32px] font-bold tracking-tight">Reminders</h1>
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
          <Calendar size={16} strokeWidth={2} style={{ color: "var(--color-text-secondary)" }} />
        </button>
      </div>

      {/* Groups */}
      <div className="flex flex-col pb-8 gap-4">
        {groups.map((group) => {
          const items = reminders.filter((r) => r.group === group);
          return (
            <div key={group}>
              <div
                className="flex items-center gap-2 px-1 mb-2.5"
              >
                {group === "Urgent" && (
                  <AlarmCheck size={14} color="var(--color-warning)" strokeWidth={2.2} />
                )}
                <span
                  className="font-display text-[16px] font-bold tracking-tight"
                  style={{
                    color: group === "Urgent" ? "var(--color-warning)" : "var(--color-text-secondary)",
                    fontSize: group === "Urgent" ? 16 : 14,
                    textTransform: group === "Urgent" ? "none" : "uppercase",
                    letterSpacing: group === "Urgent" ? -0.2 : 0.6,
                  }}
                >
                  {group}
                </span>
              </div>
              <div className="flex flex-col gap-2">
                {items.map((reminder) => (
                  <ReminderRow
                    key={reminder.id}
                    reminder={reminder}
                    onToggle={toggleReminder}
                  />
                ))}
              </div>
            </div>
          );
        })}

        {reminders.length === 0 && (
          <EmptyState
            icon="🔔"
            title="No reminders yet."
            subtitle={'Say "remind me to..." while recording and murmur will schedule it.'}
          />
        )}
      </div>

      {/* FAB */}
      <button
        className="fixed bottom-24 right-6 md:bottom-8 flex items-center justify-center rounded-full transition-all hover:scale-105 active:scale-95"
        style={{
          width: 52,
          height: 52,
          background: "var(--color-text-primary)",
          color: "var(--color-text-inverse)",
          boxShadow: "0 6px 20px rgba(45,27,14,0.28)",
        }}
      >
        <Plus size={22} strokeWidth={2.5} />
      </button>
    </div>
  );
}
