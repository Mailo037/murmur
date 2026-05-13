"use client";

interface SegmentProps {
  options: string[];
  active?: string;
  onChange?: (option: string) => void;
}

export function Segment({ options, active, onChange }: SegmentProps) {
  const ac = active ?? options[0];
  return (
    <div
      className="flex p-1 rounded-full border"
      style={{
        background: "var(--color-surface-sunken)",
        borderColor: "var(--color-border)",
      }}
    >
      {options.map((o) => {
        const isActive = o === ac;
        return (
          <button
            key={o}
            type="button"
            onClick={() => onChange?.(o)}
            className="flex-1 text-center rounded-full text-[13px] font-bold transition-all duration-150"
            style={{
              padding: "8px 10px",
              color: isActive ? "var(--color-text-inverse)" : "var(--color-text-secondary)",
              background: isActive ? "var(--color-text-primary)" : "transparent",
              boxShadow: isActive ? "0 2px 6px rgba(45,27,14,0.18)" : "none",
              fontFamily: "'Sora', var(--font-display), sans-serif",
              letterSpacing: -0.1,
            }}
          >
            {o}
          </button>
        );
      })}
    </div>
  );
}
