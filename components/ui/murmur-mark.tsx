"use client";

interface MurmurMarkProps {
  size?: number;
  withWord?: boolean;
}

export function MurmurMark({ size = 26, withWord = true }: MurmurMarkProps) {
  return (
    <div className="flex items-center gap-2.5">
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
        {/* 3 concentric arcs — soundwave/echo as the "m" */}
        <path
          d="M6 16 a10 10 0 0 1 20 0"
          stroke="var(--color-primary)"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        <path
          d="M10 16 a6 6 0 0 1 12 0"
          stroke="var(--color-primary)"
          strokeWidth="3.2"
          strokeLinecap="round"
          opacity={0.7}
        />
        <circle cx="16" cy="16" r="2.6" fill="var(--color-text-primary)" />
      </svg>
      {withWord && (
        <span
          className="font-display"
          style={{ fontSize: Math.round(size * 0.78), letterSpacing: -0.6 }}
        >
          murmur
        </span>
      )}
    </div>
  );
}
