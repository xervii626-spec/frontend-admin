"use client";

import { FormEvent, useState } from "react";
import type { QuestGoalType } from "@/store/api/questsApi";

export type QuestFormValues = {
  title: string;
  description?: string;
  goalType: QuestGoalType;
  targetValue: string;
  rewardMmk: string;
};

type Props = {
  busy?: boolean;
  onClose: () => void;
  onSubmit: (values: QuestFormValues) => Promise<void>;
};

const GOAL_OPTIONS: { value: QuestGoalType; label: string }[] = [
  { value: "bet", label: "Bet MMK" },
  { value: "win", label: "Win MMK" },
  { value: "deposit", label: "Deposit MMK" },
  { value: "login", label: "Login streak (days)" },
];

export function QuestFormModal({ busy, onClose, onSubmit }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [goalType, setGoalType] = useState<QuestGoalType>("bet");
  const [targetValue, setTargetValue] = useState("1000");
  const [rewardMmk, setRewardMmk] = useState("10");
  const [error, setError] = useState<string | null>(null);

  const targetLabel =
    goalType === "login" ? "TARGET DAYS" : "TARGET AMOUNT (MMK)";
  const targetHint =
    goalType === "login"
      ? "How many consecutive login days to finish"
      : "How much MMK the player must reach for this goal";

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    const t = title.trim();
    if (t.length < 3) {
      setError("Title must be at least 3 characters.");
      return;
    }
    if (!/^\d+(\.\d{1,2})?$/.test(targetValue) || Number(targetValue) <= 0) {
      setError("Enter a positive target.");
      return;
    }
    if (!/^\d+(\.\d{1,2})?$/.test(rewardMmk) || Number(rewardMmk) <= 0) {
      setError("Enter a positive reward MMK.");
      return;
    }

    try {
      await onSubmit({
        title: t,
        description: description.trim() || undefined,
        goalType,
        targetValue,
        rewardMmk,
      });
      onClose();
    } catch (err) {
      setError(extractError(err));
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quest-form-title"
        className="w-full max-w-md rounded-xl border border-[#d4af37]/45 bg-[#0c0c0c] p-5 shadow-xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3
              id="quest-form-title"
              className="font-[family-name:var(--font-cinzel)] text-lg tracking-[0.12em] text-[#e8c547]"
            >
              CREATE QUEST
            </h3>
            <p className="mt-1 text-sm text-[#9a9280]">
              Daily once · play-only MMK reward
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-[#9a9280] hover:text-[#e8c547]"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          <label className="block">
            <span className="mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]">
              TITLE
            </span>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={busy}
              required
              minLength={3}
              className="w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm text-[#f5efe0]"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]">
              DESCRIPTION (OPTIONAL)
            </span>
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={busy}
              className="w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm text-[#f5efe0]"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]">
              TYPE
            </span>
            <select
              value={goalType}
              onChange={(e) => {
                const next = e.target.value as QuestGoalType;
                setGoalType(next);
                if (next === "login") setTargetValue("7");
                else setTargetValue("1000");
              }}
              disabled={busy}
              className="w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm text-[#f5efe0]"
            >
              {GOAL_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]">
              {targetLabel}
            </span>
            <input
              value={targetValue}
              onChange={(e) =>
                setTargetValue(e.target.value.replace(/[^\d.]/g, ""))
              }
              inputMode="decimal"
              disabled={busy}
              required
              className="w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm tabular-nums text-[#f5efe0]"
            />
            <span className="mt-1 block text-[0.72rem] text-[#8a8070]">
              {targetHint}
            </span>
          </label>

          <label className="block">
            <span className="mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]">
              REWARD (MMK)
            </span>
            <input
              value={rewardMmk}
              onChange={(e) =>
                setRewardMmk(e.target.value.replace(/[^\d.]/g, ""))
              }
              inputMode="decimal"
              disabled={busy}
              required
              className="w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm tabular-nums text-[#f5efe0]"
            />
            <span className="mt-1 block text-[0.72rem] text-[#8a8070]">
              Bonus MMK given when the quest is completed (play only, not
              withdrawable)
            </span>
          </label>

          {error ? (
            <p className="rounded-md border border-[#e74c3c]/40 bg-[rgba(120,30,30,0.25)] px-3 py-2 text-sm text-[#ff8f8f]">
              {error}
            </p>
          ) : null}

          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              disabled={busy}
              className="flex-1 rounded-md border border-[#3a3220] px-3 py-2.5 text-sm text-[#c5bba3] disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={busy}
              className="flex-1 rounded-md bg-[linear-gradient(180deg,#e0c56a_0%,#d4af37_55%,#b8922a_100%)] px-3 py-2.5 text-sm font-extrabold tracking-[0.1em] text-[#1a1205] disabled:opacity-60"
            >
              {busy ? "CREATING…" : "CREATE"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function extractError(err: unknown): string {
  if (err && typeof err === "object" && "data" in err) {
    const data = (err as { data?: { message?: unknown } }).data;
    const message = data?.message;
    if (Array.isArray(message)) return message.join(", ");
    if (typeof message === "string" && message.trim()) return message;
  }
  return "Could not create quest.";
}
