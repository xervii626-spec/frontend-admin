"use client";

import { FormEvent, useState } from "react";
import type { AdminFaqItem } from "@/store/api/faqsApi";

export type FaqFormValues = {
  question: string;
  answer: string;
};

type Props = {
  mode?: "create" | "edit";
  faq?: AdminFaqItem | null;
  busy?: boolean;
  onClose: () => void;
  onSubmit: (values: FaqFormValues) => Promise<void>;
};

export function FaqFormModal({
  mode = "create",
  faq = null,
  busy,
  onClose,
  onSubmit,
}: Props) {
  const [question, setQuestion] = useState(faq?.question ?? "");
  const [answer, setAnswer] = useState(faq?.answer ?? "");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    const q = question.trim();
    const a = answer.trim();
    if (q.length < 2) {
      setError("Question must be at least 2 characters.");
      return;
    }
    if (a.length < 2) {
      setError("Answer must be at least 2 characters.");
      return;
    }

    try {
      await onSubmit({ question: q, answer: a });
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
        aria-labelledby="faq-form-title"
        className="w-full max-w-md rounded-xl border border-[#d4af37]/45 bg-[#0c0c0c] p-5 shadow-xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3
              id="faq-form-title"
              className="font-[family-name:var(--font-cinzel)] text-lg tracking-[0.12em] text-[#e8c547]"
            >
              {mode === "edit" ? "EDIT FAQ" : "CREATE FAQ"}
            </h3>
            <p className="mt-1 text-sm text-[#9a9280]">
              Shown as a chat chip for players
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
              QUESTION
            </span>
            <input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              disabled={busy}
              required
              minLength={2}
              maxLength={255}
              className="w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm text-[#f5efe0]"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]">
              ANSWER
            </span>
            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              disabled={busy}
              required
              minLength={2}
              maxLength={2000}
              className="min-h-[120px] w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm text-[#f5efe0]"
            />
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
              {busy ? "SAVING…" : mode === "edit" ? "SAVE" : "CREATE"}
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
  return "Could not save FAQ.";
}
