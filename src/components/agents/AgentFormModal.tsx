"use client";

import { FormEvent, useState } from "react";
import type { MasterAgentItem } from "@/store/api/agentsApi";

export type AgentFormValues = {
  username?: string;
  displayName: string;
  phone: string;
  password?: string;
  /** Create only — starting float credit in MMK */
  initialBalanceMmk?: string;
};

type Props = {
  mode: "create" | "edit";
  agent?: MasterAgentItem | null;
  busy?: boolean;
  onClose: () => void;
  onSubmit: (values: AgentFormValues) => Promise<void>;
};

export function AgentFormModal({
  mode,
  agent,
  busy,
  onClose,
  onSubmit,
}: Props) {
  const [username, setUsername] = useState(agent?.username ?? "");
  const [displayName, setDisplayName] = useState(agent?.displayName ?? "");
  const [phone, setPhone] = useState(agent?.phone ?? "");
  const [password, setPassword] = useState("");
  const [initialBalanceMmk, setInitialBalanceMmk] = useState("0");
  const [error, setError] = useState<string | null>(null);

  const title = mode === "create" ? "CREATE MASTER AGENT" : "EDIT MASTER AGENT";

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    const name = displayName.trim();
    if (name.length < 3) {
      setError("Display name must be at least 3 characters.");
      return;
    }

    const phoneDigits = phone.replace(/\D/g, "");
    if (phoneDigits.length < 6) {
      setError("Enter a valid phone number (at least 6 digits).");
      return;
    }

    if (mode === "create") {
      const user = username.trim();
      if (user.length < 3) {
        setError("Username must be at least 3 characters.");
        return;
      }
      if (password.length < 6) {
        setError("Password must be at least 6 characters.");
        return;
      }
    } else if (password && password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (mode === "create") {
      if (!/^\d+(\.\d{1,2})?$/.test(initialBalanceMmk.trim())) {
        setError("Initial balance must be a valid MMK amount (e.g. 500000).");
        return;
      }
    }

    try {
      await onSubmit({
        username: mode === "create" ? username.trim() : undefined,
        displayName: name,
        phone: phone.trim(),
        password: password || undefined,
        initialBalanceMmk:
          mode === "create" ? initialBalanceMmk.trim() : undefined,
      });
      onClose();
    } catch (err) {
      setError(extractError(err, mode));
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="agent-form-title"
        className="w-full max-w-md rounded-xl border border-[#d4af37]/45 bg-[#0c0c0c] p-5 shadow-xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3
              id="agent-form-title"
              className="font-[family-name:var(--font-cinzel)] text-lg tracking-[0.12em] text-[#e8c547]"
            >
              {title}
            </h3>
            {mode === "edit" && agent ? (
              <p className="mt-1 text-sm text-[#9a9280]">
                {agent.username} · ID {agent.id}
              </p>
            ) : (
              <p className="mt-1 text-sm text-[#9a9280]">
                Can create players · deposit & withdraw for downline
              </p>
            )}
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
          {mode === "create" ? (
            <label className="block">
              <span className="mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]">
                USERNAME
              </span>
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm text-[#f5efe0]"
                disabled={busy}
                autoComplete="off"
              />
            </label>
          ) : null}

          <label className="block">
            <span className="mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]">
              DISPLAY NAME
            </span>
            <input
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm text-[#f5efe0]"
              disabled={busy}
              autoComplete="off"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]">
              PHONE NUMBER
            </span>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="09xxxxxxxxx"
              className="w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm text-[#f5efe0] placeholder:text-[#6b6560]"
              disabled={busy}
              autoComplete="tel"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]">
              {mode === "create" ? "PASSWORD" : "PASSWORD (OPTIONAL)"}
            </span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={mode === "edit" ? "Leave blank to keep" : undefined}
              className="w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm text-[#f5efe0] placeholder:text-[#6b6560]"
              disabled={busy}
              autoComplete="new-password"
            />
          </label>

          {mode === "create" ? (
            <label className="block">
              <span className="mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]">
                INITIAL BALANCE (MMK)
              </span>
              <input
                value={initialBalanceMmk}
                onChange={(e) =>
                  setInitialBalanceMmk(e.target.value.replace(/[^\d.]/g, ""))
                }
                placeholder="e.g. 500000"
                className="w-full rounded-md border border-[#d4af37]/45 bg-[#101010] px-3 py-2.5 text-sm text-[#f5efe0] placeholder:text-[#6b6560]"
                disabled={busy}
                inputMode="decimal"
              />
              <p className="mt-1 text-[0.7rem] text-[#8a8070]">
                Float the master uses to fund sub-agents. Adjust later from the
                table. Use 0 if none yet.
              </p>
            </label>
          ) : agent ? (
            <p className="rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2 text-sm text-[#c5bba3]">
              Current float:{" "}
              <span className="font-semibold text-[#e8c547]">
                {Number(agent.balanceMmk || 0).toLocaleString("en-US", {
                  maximumFractionDigits: 2,
                })}{" "}
                MMK
              </span>
              {" · "}use Adjust on the table to change.
            </p>
          ) : null}

          {error ? (
            <p className="rounded-md border border-[#e74c3c]/40 bg-[rgba(120,30,30,0.25)] px-3 py-2 text-sm text-[#ff8f8f]">
              {error}
            </p>
          ) : null}

          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-md border border-[#3a3220] px-3 py-2.5 text-sm text-[#c5bba3]"
              disabled={busy}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={busy}
              className="flex-1 rounded-md bg-[linear-gradient(180deg,#e0c56a_0%,#d4af37_55%,#b8922a_100%)] px-3 py-2.5 text-sm font-extrabold tracking-[0.1em] text-[#1a1205] disabled:opacity-60"
            >
              {busy ? "SAVING…" : mode === "create" ? "CREATE" : "SAVE"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function extractError(err: unknown, mode: "create" | "edit"): string {
  if (err && typeof err === "object" && "data" in err) {
    const data = (err as { data?: { message?: unknown } }).data;
    const message = data?.message;
    if (Array.isArray(message)) return message.join(", ");
    if (typeof message === "string" && message.trim()) return message;
  }
  return mode === "create"
    ? "Could not create master agent."
    : "Could not update master agent.";
}
