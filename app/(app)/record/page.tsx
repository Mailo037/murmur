"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { X, Pause, Square, Trash2, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

type RecordState = "idle" | "recording" | "paused" | "processing";

const PROCESSING_MESSAGES = [
  "Listening to your words…",
  "Finding the tasks…",
  "Catching that idea…",
  "Organizing your thoughts…",
  "Filing it away…",
];

function Waveform({ recording }: { recording: boolean }) {
  const bars = 32;
  return (
    <div className="flex items-center justify-center gap-[3px]" style={{ height: 80 }}>
      {Array.from({ length: bars }).map((_, i) => (
        <div
          key={i}
          className="rounded-full"
          style={{
            width: 3,
            height: recording ? undefined : 4,
            minHeight: 4,
            maxHeight: 64,
            background: `linear-gradient(to top, var(--color-primary), var(--color-accent))`,
            opacity: recording ? 1 : 0.3,
            animation: recording
              ? `wave-bar ${0.4 + (i % 7) * 0.12}s ease-in-out infinite alternate ${i * 0.04}s`
              : "none",
            transform: recording ? undefined : "scaleY(0.3)",
            transformOrigin: "center",
            ...(recording
              ? { height: `${Math.max(4, Math.sin(i * 0.5) * 32 + 32)}px` }
              : {}),
          }}
        />
      ))}
    </div>
  );
}

function RecordButton({
  state,
  onPress,
}: {
  state: RecordState;
  onPress: () => void;
}) {
  const isRecording = state === "recording";
  const isProcessing = state === "processing";

  return (
    <div className="relative flex items-center justify-center">
      {/* Outer pulse rings */}
      {isRecording && (
        <>
          <div
            className="absolute rounded-full animate-pulse-fast"
            style={{
              width: 120,
              height: 120,
              background: "var(--color-primary)",
              opacity: 0.15,
            }}
          />
          <div
            className="absolute rounded-full animate-pulse-slow"
            style={{
              width: 104,
              height: 104,
              background: "var(--color-primary)",
              opacity: 0.2,
            }}
          />
        </>
      )}
      {!isRecording && !isProcessing && (
        <div
          className="absolute rounded-full animate-pulse-slow"
          style={{
            width: 104,
            height: 104,
            background: "var(--color-primary)",
            opacity: 0.2,
          }}
        />
      )}

      {/* Main button */}
      <button
        type="button"
        onClick={onPress}
        className="relative flex items-center justify-center rounded-full transition-all duration-100 active:scale-95"
        style={{
          width: 88,
          height: 88,
          background: isRecording
            ? "var(--color-error)"
            : isProcessing
            ? "var(--color-text-secondary)"
            : "var(--color-text-primary)",
          boxShadow: isRecording
            ? "0 0 32px rgba(208,75,58,0.45), 0 8px 24px rgba(0,0,0,0.25)"
            : "var(--shadow-glow-primary), 0 8px 24px rgba(45,27,14,0.32)",
          animation: isRecording ? "glow-breathe 2.5s ease-in-out infinite" : "none",
        }}
      >
        {isProcessing ? (
          <div
            className="w-6 h-6 rounded-full border-2 border-white border-t-transparent"
            style={{ animation: "spin-slow 0.8s linear infinite" }}
          />
        ) : isRecording ? (
          /* Stop square */
          <div
            className="rounded-sm bg-white"
            style={{ width: 24, height: 24 }}
          />
        ) : (
          /* Mic SVG */
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-inverse)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2a3 3 0 0 1 3 3v7a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3Z" />
            <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
            <line x1="12" y1="19" x2="12" y2="22" />
            <line x1="8" y1="22" x2="16" y2="22" />
          </svg>
        )}
      </button>
    </div>
  );
}

export default function RecordPage() {
  const router = useRouter();
  const [recordState, setRecordState] = useState<RecordState>("idle");
  const [elapsed, setElapsed] = useState(0);
  const [processingMsg, setProcessingMsg] = useState(PROCESSING_MESSAGES[0]);
  const [transcript, setTranscript] = useState("");
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const msgIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const DEMO_TRANSCRIPT =
    "Email Sarah about the Q3 launch deck before Thursday standup. Also remind me to call the dentist before noon. Oh and I had an idea — a garden app that listens to plants using soil sensors.";

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (msgIntervalRef.current) clearInterval(msgIntervalRef.current);
    };
  }, []);

  function handleRecordPress() {
    if (recordState === "idle" || recordState === "paused") {
      setRecordState("recording");
      setElapsed(0);
      setTranscript("");
      let charIdx = 0;
      intervalRef.current = setInterval(() => {
        setElapsed((e) => e + 1);
        if (charIdx < DEMO_TRANSCRIPT.length) {
          charIdx += Math.floor(Math.random() * 4) + 2;
          setTranscript(DEMO_TRANSCRIPT.slice(0, charIdx));
        }
      }, 1000);
    } else if (recordState === "recording") {
      if (intervalRef.current) clearInterval(intervalRef.current);
      setRecordState("processing");
      setTranscript(DEMO_TRANSCRIPT);
      let msgIdx = 0;
      msgIntervalRef.current = setInterval(() => {
        msgIdx = (msgIdx + 1) % PROCESSING_MESSAGES.length;
        setProcessingMsg(PROCESSING_MESSAGES[msgIdx]);
      }, 800);
      setTimeout(() => {
        if (msgIntervalRef.current) clearInterval(msgIntervalRef.current);
        router.push("/inbox");
      }, 3500);
    }
  }

  function handlePause() {
    if (recordState === "recording") {
      if (intervalRef.current) clearInterval(intervalRef.current);
      setRecordState("paused");
    } else if (recordState === "paused") {
      setRecordState("recording");
      intervalRef.current = setInterval(() => setElapsed((e) => e + 1), 1000);
    }
  }

  const minutes = Math.floor(elapsed / 60).toString().padStart(2, "0");
  const seconds = (elapsed % 60).toString().padStart(2, "0");

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col"
      style={{
        background: "radial-gradient(ellipse at center, #2A3020 0%, #1A1C14 60%, #111309 100%)",
        color: "#F0EEE5",
      }}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-5 pt-14 pb-4">
        <button
          type="button"
          onClick={() => router.back()}
          className="flex items-center justify-center w-9 h-9 rounded-full transition-colors hover:bg-white/10"
        >
          <ChevronDown size={22} color="#9C9880" strokeWidth={2} />
        </button>

        {/* Language badge */}
        <div
          className="flex items-center px-3 py-1 rounded-full text-[11px] font-bold"
          style={{
            background: "rgba(255,255,255,0.08)",
            color: "#9C9880",
            border: "1px solid rgba(255,255,255,0.12)",
          }}
        >
          EN-US
        </div>
      </div>

      {/* Processing bar */}
      {recordState === "processing" && (
        <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: "rgba(255,255,255,0.1)" }}>
          <div
            className="h-full animate-shimmer"
            style={{
              background: "linear-gradient(90deg, transparent, var(--color-primary), var(--color-accent), transparent)",
              backgroundSize: "200% 100%",
              width: "100%",
            }}
          />
        </div>
      )}

      {/* Waveform area */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 gap-6">
        <Waveform recording={recordState === "recording"} />

        {/* Processing status */}
        {recordState === "processing" && (
          <div
            className="text-[15px] font-semibold animate-fade-up"
            style={{ color: "rgba(240,238,229,0.7)" }}
          >
            {processingMsg}
          </div>
        )}

        {/* Transcript preview */}
        {transcript && (
          <div
            className="w-full max-w-sm rounded-[18px] p-4 animate-fade-up"
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <p
              className="text-[13px] leading-relaxed font-mono"
              style={{ color: "rgba(240,238,229,0.85)" }}
            >
              {transcript}
              {recordState === "recording" && (
                <span
                  className="inline-block w-0.5 h-3.5 ml-0.5 align-middle"
                  style={{
                    background: "var(--color-accent)",
                    animation: "pulse-fast 0.8s ease-in-out infinite",
                  }}
                />
              )}
            </p>
          </div>
        )}
      </div>

      {/* Timer */}
      <div className="text-center mb-4">
        <span
          className="font-mono text-[32px] font-semibold tracking-widest"
          style={{ color: recordState === "idle" ? "rgba(240,238,229,0.25)" : "rgba(240,238,229,0.9)" }}
        >
          {minutes}:{seconds}
        </span>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-10 pb-14">
        {/* Pause / idle */}
        <button
          type="button"
          onClick={handlePause}
          disabled={recordState === "idle" || recordState === "processing"}
          className={cn(
            "flex items-center justify-center rounded-full transition-all",
            "hover:bg-white/10 active:scale-95",
            (recordState === "idle" || recordState === "processing") && "opacity-30 cursor-not-allowed"
          )}
          style={{ width: 52, height: 52, border: "2px solid rgba(255,255,255,0.2)" }}
        >
          {recordState === "paused" ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
          ) : (
            <Pause size={18} color="rgba(240,238,229,0.8)" strokeWidth={2} />
          )}
        </button>

        {/* Main record button */}
        <RecordButton state={recordState} onPress={handleRecordPress} />

        {/* Discard */}
        <button
          type="button"
          onClick={() => router.back()}
          disabled={recordState === "processing"}
          className={cn(
            "flex items-center justify-center rounded-full transition-all",
            "hover:bg-white/10 active:scale-95",
            recordState === "processing" && "opacity-30 cursor-not-allowed"
          )}
          style={{ width: 52, height: 52, border: "2px solid rgba(255,255,255,0.2)" }}
        >
          <Trash2 size={18} color="rgba(240,238,229,0.8)" strokeWidth={2} />
        </button>
      </div>

      {/* Idle label */}
      {recordState === "idle" && (
        <p
          className="text-center pb-4 text-[13px] font-serif italic animate-fade-up"
          style={{ color: "rgba(240,238,229,0.4)" }}
        >
          Tap to start recording
        </p>
      )}
    </div>
  );
}
