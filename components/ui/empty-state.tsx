"use client";

import { cn } from "@/lib/utils";

interface EmptyStateProps {
  icon?: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({ icon, title, subtitle, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center px-8 py-16 gap-3",
        className
      )}
    >
      {icon && (
        <div className="text-5xl mb-2 opacity-70">{icon}</div>
      )}
      <h3
        className="font-display text-xl font-bold"
        style={{ color: "var(--color-text-primary)" }}
      >
        {title}
      </h3>
      {subtitle && (
        <p className="text-sm max-w-xs" style={{ color: "var(--color-text-secondary)" }}>
          {subtitle}
        </p>
      )}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
