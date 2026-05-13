"use client";

import { ChevronRight } from "lucide-react";
import { Toggle } from "./toggle";
import { cn } from "@/lib/utils";

interface SettingsGroupProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export function SettingsGroup({ title, children, className }: SettingsGroupProps) {
  return (
    <div className={cn("mb-5", className)}>
      {title && (
        <div
          className="font-display text-[14px] font-bold tracking-tight px-2 pb-2.5"
          style={{ color: "var(--color-text-secondary)" }}
        >
          {title}
        </div>
      )}
      <div
        className="rounded-[22px] overflow-hidden border"
        style={{
          background: "var(--color-surface)",
          borderColor: "var(--color-border)",
          boxShadow: "var(--shadow-xs)",
        }}
      >
        {children}
      </div>
    </div>
  );
}

interface SettingsRowProps {
  icon?: React.ReactNode;
  iconBg?: string;
  label: string;
  value?: string;
  toggle?: boolean;
  onToggle?: (on: boolean) => void;
  chevron?: boolean;
  isLast?: boolean;
  destructive?: boolean;
  onClick?: () => void;
}

export function SettingsRow({
  icon,
  iconBg,
  label,
  value,
  toggle,
  onToggle,
  chevron,
  isLast,
  destructive,
  onClick,
}: SettingsRowProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex items-center gap-3.5 w-full text-left transition-colors duration-100",
        "hover:bg-black/[0.02] active:bg-black/[0.04]",
        !isLast && "border-b"
      )}
      style={{
        padding: "14px 16px",
        borderColor: "var(--color-border)",
      }}
    >
      {icon && (
        <div
          className="flex items-center justify-center flex-shrink-0 rounded-full"
          style={{
            width: 36,
            height: 36,
            background: iconBg ?? "var(--color-surface-sunken)",
            color: "#fff",
            boxShadow: "inset 0 -2px 4px rgba(0,0,0,0.08)",
          }}
        >
          {icon}
        </div>
      )}
      <div className="flex-1 min-w-0">
        <div
          className="text-[15px] font-semibold"
          style={{
            color: destructive ? "var(--color-error)" : "var(--color-text-primary)",
          }}
        >
          {label}
        </div>
      </div>
      {value && (
        <span className="text-[13px] font-medium" style={{ color: "var(--color-text-secondary)" }}>
          {value}
        </span>
      )}
      {toggle !== undefined && <Toggle on={toggle} onChange={onToggle} />}
      {chevron && <ChevronRight size={16} color="var(--color-text-tertiary)" strokeWidth={2} />}
    </button>
  );
}
