"use client";

interface MiniWaveformProps {
  bars?: number;
  played?: number;
  animated?: boolean;
}

function seeded(i: number): number {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

export function MiniWaveform({ bars = 24, played = 0, animated = false }: MiniWaveformProps) {
  const heights = Array.from({ length: bars }, (_, i) => 4 + Math.round(seeded(i) * 24));

  return (
    <div className="flex items-center gap-0.5" style={{ height: 32 }}>
      {heights.map((h, i) => (
        <div
          key={i}
          style={{
            width: 3,
            height: h,
            borderRadius: 9999,
            background: i < played ? "var(--color-primary)" : "var(--color-text-tertiary)",
            opacity: i < played ? 1 : 0.4,
            transformOrigin: "center",
            animation: animated
              ? `wave-bar ${0.6 + (i % 5) * 0.15}s ease-in-out infinite ${i * 0.03}s`
              : "none",
          }}
        />
      ))}
    </div>
  );
}
