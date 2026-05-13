"use client";

import { useState } from "react";
import { Plus, ArrowUpDown } from "lucide-react";
import { Segment } from "@/components/ui/segment";
import { TagChip } from "@/components/ui/tag-chip";
import { EmptyState } from "@/components/ui/empty-state";
import { cn } from "@/lib/utils";
import type { TagColor } from "@/types/database";

interface Task {
  id: string;
  title: string;
  dueDate?: string;
  overdue?: boolean;
  done?: boolean;
  tags: Array<{ label: string; color: TagColor }>;
  group: "Today" | "Upcoming" | "All";
}

const TASKS: Task[] = [
  {
    id: "1",
    title: "Email Sarah about the Q3 launch deck",
    dueDate: "Today · 3pm",
    overdue: false,
    done: false,
    tags: [{ label: "work", color: "cocoa" }],
    group: "Today",
  },
  {
    id: "2",
    title: "Pick up dry cleaning on the way home",
    dueDate: "Today · 6pm",
    done: false,
    tags: [{ label: "home", color: "clay" }],
    group: "Today",
  },
  {
    id: "3",
    title: "Call dentist to reschedule appointment",
    dueDate: "Yesterday",
    overdue: true,
    done: false,
    tags: [{ label: "health", color: "sage" }],
    group: "Today",
  },
  {
    id: "4",
    title: "Review new design mockups with team",
    dueDate: "Thu · 10am",
    done: false,
    tags: [{ label: "work", color: "cocoa" }],
    group: "Upcoming",
  },
  {
    id: "5",
    title: "Write blog post about voice interfaces",
    dueDate: "Fri",
    done: false,
    tags: [{ label: "writing", color: "mustard" }],
    group: "Upcoming",
  },
  {
    id: "6",
    title: "Buy birthday gift for mom",
    dueDate: "Completed · Mon",
    done: true,
    tags: [{ label: "home", color: "clay" }],
    group: "All",
  },
];

interface TaskRowProps {
  task: Task;
  onToggle: (id: string) => void;
}

function TaskRow({ task, onToggle }: TaskRowProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 px-4 py-3.5 rounded-[18px] border transition-all duration-200",
        "hover:shadow-sm",
        task.done && "opacity-55"
      )}
      style={{
        background: "var(--color-surface)",
        borderColor: "var(--color-border)",
        boxShadow: "var(--shadow-xs)",
      }}
    >
      {/* Checkbox */}
      <button
        type="button"
        onClick={() => onToggle(task.id)}
        className="flex-shrink-0 flex items-center justify-center rounded-full border-2 transition-all duration-200"
        style={{
          width: 24,
          height: 24,
          borderColor: task.done ? "var(--color-primary)" : "var(--color-border-strong)",
          background: task.done ? "var(--color-primary)" : "transparent",
        }}
      >
        {task.done && (
          <svg width="12" height="9" viewBox="0 0 12 9" fill="none">
            <path
              d="M1 4L4.5 7.5L11 1"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div
          className="text-[15px] font-semibold leading-snug"
          style={{
            color: "var(--color-text-primary)",
            textDecoration: task.done ? "line-through" : "none",
          }}
        >
          {task.title}
        </div>
        {(task.dueDate || task.tags.length > 0) && (
          <div className="flex items-center gap-2 mt-1.5 flex-wrap">
            {task.dueDate && (
              <span
                className="text-[11px] font-semibold px-2 py-0.5 rounded-full"
                style={{
                  background: task.overdue
                    ? "var(--color-error-subtle)"
                    : "var(--color-surface-sunken)",
                  color: task.overdue ? "var(--color-error)" : "var(--color-text-tertiary)",
                }}
              >
                {task.dueDate}
              </span>
            )}
            {task.tags.map((t, i) => (
              <TagChip key={i} color={t.color}>
                {t.label}
              </TagChip>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function TasksPage() {
  const [tab, setTab] = useState("Today");
  const [tasks, setTasks] = useState(TASKS);

  function toggleTask(id: string) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }

  const visibleTasks = tasks.filter((t) => {
    if (tab === "Today") return t.group === "Today" && !t.done;
    if (tab === "Upcoming") return t.group === "Upcoming";
    if (tab === "Completed") return t.done;
    return true; // All
  });

  return (
    <div className="max-w-2xl mx-auto px-5 md:px-10">
      {/* Header */}
      <div className="flex items-center justify-between pt-14 md:pt-8 pb-4">
        <h1 className="font-display text-[32px] font-bold tracking-tight">Tasks</h1>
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
          <ArrowUpDown size={16} strokeWidth={2} style={{ color: "var(--color-text-secondary)" }} />
        </button>
      </div>

      {/* Tabs */}
      <div className="mb-5">
        <Segment
          options={["Today", "Upcoming", "All", "Completed"]}
          active={tab}
          onChange={setTab}
        />
      </div>

      {/* Task list */}
      {visibleTasks.length === 0 ? (
        <EmptyState
          icon="✓"
          title={tab === "Completed" ? "No completed tasks yet." : "Nothing due today."}
          subtitle={
            tab === "Completed"
              ? "Complete a task and it'll show up here."
              : "Tap the mic to capture a new task."
          }
        />
      ) : (
        <div className="flex flex-col gap-2 pb-8">
          {visibleTasks.map((task) => (
            <TaskRow key={task.id} task={task} onToggle={toggleTask} />
          ))}
        </div>
      )}

      {/* FAB */}
      <button
        className="fixed bottom-24 right-6 md:bottom-8 flex items-center justify-center rounded-full shadow-lg transition-all hover:scale-105 active:scale-95"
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
