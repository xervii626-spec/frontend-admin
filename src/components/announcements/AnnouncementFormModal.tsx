"use client";

import { FormEvent, useMemo, useState } from "react";
import {
  useGetMasterAgentsQuery,
  useGetSubAgentsQuery,
} from "@/store/api/agentsApi";
import type { AnnouncementAudience } from "@/store/api/announcementsApi";
import { SearchableSelect } from "@/components/ui/SearchableSelect";

export type AnnouncementFormValues = {
  name: string;
  description: string;
  audienceType: AnnouncementAudience;
  targetAgentId?: number;
};

type Props = {
  busy?: boolean;
  onClose: () => void;
  onSubmit: (values: AnnouncementFormValues) => Promise<void>;
};

export function AnnouncementFormModal({ busy, onClose, onSubmit }: Props) {
  const { data: masters } = useGetMasterAgentsQuery();
  const { data: subs } = useGetSubAgentsQuery();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [audienceType, setAudienceType] =
    useState<AnnouncementAudience>("all");
  const [targetAgentId, setTargetAgentId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const masterOptions = useMemo(
    () =>
      (masters?.items ?? [])
        .filter((a) => a.isActive)
        .map((a) => ({
          value: String(a.id),
          label: a.displayName || a.username,
          meta: `@${a.username}`,
        })),
    [masters?.items],
  );

  const subOptions = useMemo(
    () =>
      (subs?.items ?? [])
        .filter((a) => a.isActive)
        .map((a) => ({
          value: String(a.id),
          label: a.displayName || a.username,
          meta: a.parentName
            ? `Master: ${a.parentName} · @${a.username}`
            : `@${a.username}`,
        })),
    [subs?.items],
  );

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    const n = name.trim();
    const d = description.trim();
    if (n.length < 2) {
      setError("Name must be at least 2 characters.");
      return;
    }
    if (d.length < 2) {
      setError("Description must be at least 2 characters.");
      return;
    }
    if (audienceType !== "all" && !targetAgentId) {
      setError(
        audienceType === "master"
          ? "Select a master agent."
          : "Select a sub agent.",
      );
      return;
    }

    try {
      await onSubmit({
        name: n,
        description: d,
        audienceType,
        targetAgentId:
          audienceType === "all" || !targetAgentId
            ? undefined
            : Number(targetAgentId),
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
        aria-labelledby="announce-form-title"
        className="w-full max-w-md rounded-xl border border-[#d4af37]/45 bg-[#0c0c0c] p-5 shadow-xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3
              id="announce-form-title"
              className="font-[family-name:var(--font-cinzel)] text-lg tracking-[0.12em] text-[#e8c547]"
            >
              CREATE ANNOUNCEMENT
            </h3>
            <p className="mt-1 text-sm text-[#9a9280]">
              Send to all players, one master tree, or one sub agent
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
              NAME
            </span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={busy}
              required
              minLength={2}
              maxLength={120}
              className="w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm text-[#f5efe0]"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]">
              DESCRIPTION
            </span>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={busy}
              required
              minLength={2}
              maxLength={1000}
              className="min-h-[96px] w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm text-[#f5efe0]"
            />
          </label>

          <div>
            <span className="mb-1.5 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]">
              AUDIENCE
            </span>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "all", label: "ALL" },
                  { id: "master", label: "MASTER AGENT" },
                  { id: "sub", label: "SUB AGENT" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  disabled={busy}
                  onClick={() => {
                    setAudienceType(opt.id);
                    setTargetAgentId(null);
                  }}
                  className={`rounded-lg px-3 py-2 text-[0.68rem] font-semibold tracking-[0.1em] ${
                    audienceType === opt.id
                      ? "bg-[#d4af37] text-[#1a1205]"
                      : "border border-[#2a2418] text-[#c4b48a] hover:text-[#e8c547]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {audienceType === "master" ? (
            <label className="block">
              <span className="mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]">
                MASTER AGENT
              </span>
              <SearchableSelect
                options={masterOptions}
                value={targetAgentId}
                onChange={setTargetAgentId}
                placeholder="Select master…"
                searchPlaceholder="Search master…"
                allLabel=""
                maxVisibleItems={5}
                disabled={busy}
              />
              <span className="mt-1 block text-[0.72rem] text-[#8a8070]">
                Players under this master + all sub agents
              </span>
            </label>
          ) : null}

          {audienceType === "sub" ? (
            <label className="block">
              <span className="mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]">
                SUB AGENT
              </span>
              <SearchableSelect
                options={subOptions}
                value={targetAgentId}
                onChange={setTargetAgentId}
                placeholder="Select sub…"
                searchPlaceholder="Search sub…"
                allLabel=""
                maxVisibleItems={5}
                disabled={busy}
              />
              <span className="mt-1 block text-[0.72rem] text-[#8a8070]">
                Only players owned by this sub agent
              </span>
            </label>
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
              {busy ? "SENDING…" : "SEND"}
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
  return "Could not send announcement.";
}
