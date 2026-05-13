"use client";

import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { SettingsGroup, SettingsRow } from "@/components/ui/settings-group";
import { Segment } from "@/components/ui/segment";

export default function SettingsPage() {
  const [theme, setTheme] = useState("System");
  const [autoSumm, setAutoSumm] = useState(true);
  const [autoPunct, setAutoPunct] = useState(true);
  const [reminderNotif, setReminderNotif] = useState(true);
  const [weeklySum, setWeeklySum] = useState(false);
  const [cloudSync, setCloudSync] = useState(true);
  const [autoBackup, setAutoBackup] = useState(false);

  return (
    <div className="max-w-xl mx-auto px-5 md:px-10 pb-12">
      <h1 className="font-display text-[32px] font-bold tracking-tight pt-14 md:pt-8 pb-6">
        Settings
      </h1>

      {/* Account card */}
      <div
        className="flex items-center gap-4 p-5 rounded-[22px] border mb-6"
        style={{
          background: "var(--color-surface)",
          borderColor: "var(--color-border)",
          boxShadow: "var(--shadow-sm)",
        }}
      >
        <Avatar size={56} initials="AM" />
        <div className="flex-1 min-w-0">
          <div className="font-display text-[18px] font-bold">Alex Morgan</div>
          <div className="text-[13px] mt-0.5" style={{ color: "var(--color-text-secondary)" }}>
            help@staging.next-aether.cloud
          </div>
          <div className="mt-2">
            <span
              className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold"
              style={{
                background: "rgba(232,119,60,0.16)",
                color: "#B85426",
              }}
            >
              ✦ Pro
            </span>
          </div>
        </div>
      </div>

      {/* Appearance */}
      <SettingsGroup title="Appearance">
        <div className="p-4">
          <div className="text-[13px] font-semibold mb-2.5" style={{ color: "var(--color-text-secondary)" }}>
            Theme
          </div>
          <Segment
            options={["Light", "Dark", "System"]}
            active={theme}
            onChange={setTheme}
          />
        </div>
        <SettingsRow label="App Language" value="English (US)" chevron />
        <SettingsRow label="App Icon" value="Default" chevron isLast />
      </SettingsGroup>

      {/* Voice & AI */}
      <SettingsGroup title="Voice & AI">
        <SettingsRow label="Voice Language" value="English (US)" chevron />
        <SettingsRow
          label="Auto-punctuation"
          toggle={autoPunct}
          onToggle={() => setAutoPunct((v) => !v)}
        />
        <SettingsRow
          label="AI Summarization"
          toggle={autoSumm}
          onToggle={() => setAutoSumm((v) => !v)}
        />
        <SettingsRow label="Processing Quality" value="Standard" chevron isLast />
      </SettingsGroup>

      {/* Notifications */}
      <SettingsGroup title="Notifications">
        <SettingsRow
          label="Reminder Notifications"
          toggle={reminderNotif}
          onToggle={() => setReminderNotif((v) => !v)}
        />
        <SettingsRow
          label="Weekly Summary"
          toggle={weeklySum}
          onToggle={() => setWeeklySum((v) => !v)}
          isLast
        />
      </SettingsGroup>

      {/* Storage & Sync */}
      <SettingsGroup title="Storage & Sync">
        <SettingsRow
          label="Cloud Sync"
          toggle={cloudSync}
          onToggle={() => setCloudSync((v) => !v)}
        />
        <SettingsRow
          label="Auto-backup Audio"
          toggle={autoBackup}
          onToggle={() => setAutoBackup((v) => !v)}
        />
        <SettingsRow label="Storage Used" value="128 MB" />
        <SettingsRow label="Clear Cache" isLast />
      </SettingsGroup>

      {/* Privacy */}
      <SettingsGroup title="Privacy">
        <SettingsRow label="Audio Storage Policy" chevron />
        <SettingsRow label="Data Export" chevron />
        <SettingsRow label="Delete All Data" destructive isLast />
      </SettingsGroup>

      {/* About */}
      <SettingsGroup title="About">
        <SettingsRow label="Version" value="1.0.0 (MVP)" />
        <SettingsRow label="Terms of Service" chevron />
        <SettingsRow label="Privacy Policy" chevron />
        <SettingsRow label="Send Feedback" chevron isLast />
      </SettingsGroup>

      {/* Footer */}
      <div className="text-center pt-4 pb-2">
        <a
          href="https://staging.next-aether.cloud"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[13px] font-serif italic hover:opacity-75 transition-opacity"
          style={{ color: "var(--color-text-tertiary)" }}
        >
          murmur is built with care by Next Aether Cloud
          <ExternalLink size={11} strokeWidth={2} />
        </a>
      </div>
    </div>
  );
}
