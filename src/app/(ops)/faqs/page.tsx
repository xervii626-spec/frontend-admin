"use client";

import { FormEvent, useState } from "react";
import { DataTable, useClientPage, type DataColumn } from "@/components/table/DataTable";
import {
  useActivateAdminFaqMutation,
  useCreateAdminFaqMutation,
  useDeactivateAdminFaqMutation,
  useGetAdminFaqsQuery,
  type AdminFaqItem,
} from "@/store/api/faqsApi";

export default function FaqsPage() {
  const { data, isFetching, refetch } = useGetAdminFaqsQuery();
  const [createFaq, { isLoading: creating }] = useCreateAdminFaqMutation();
  const [activate, { isLoading: activating }] = useActivateAdminFaqMutation();
  const [deactivate, { isLoading: deactivating }] =
    useDeactivateAdminFaqMutation();

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const faqs = useClientPage(data?.items ?? []);

  const columns: DataColumn<AdminFaqItem>[] = [
    {
      key: "id",
      header: "ID",
      render: (row) => (
        <span className="text-sm tabular-nums text-[#c4b48a]">#{row.id}</span>
      ),
    },
    {
      key: "question",
      header: "QUESTION / ANSWER",
      render: (row) => (
        <>
          <p className="text-sm font-medium text-[#f5efe0]">{row.question}</p>
          <p className="mt-0.5 max-w-xl text-[0.78rem] text-[#8a8070]">{row.answer}</p>
        </>
      ),
    },
    {
      key: "isActive",
      header: "STATUS",
      render: (row) => (
        <span
          className={`rounded-full border px-2 py-0.5 text-[0.68rem] font-semibold ${
            row.isActive
              ? "border-[#2ecc71]/40 text-[#7dffa3]"
              : "border-[#8a8070]/40 text-[#8a8070]"
          }`}
        >
          {row.isActive ? "ACTIVE" : "OFF"}
        </span>
      ),
    },
    {
      key: "action",
      header: "ACTION",
      render: (row) => (
        <button
          type="button"
          disabled={activating || deactivating}
          onClick={() => onToggle(row.id, row.isActive)}
          className="rounded-md border border-[#d4af37]/35 px-3 py-1.5 text-[0.68rem] font-semibold tracking-[0.1em] text-[#e8c547] disabled:opacity-50"
        >
          {row.isActive ? "DEACTIVATE" : "ACTIVATE"}
        </button>
      ),
    },
  ];

  async function onCreate(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setMsg(null);
    try {
      await createFaq({
        question: question.trim(),
        answer: answer.trim(),
      }).unwrap();
      setQuestion("");
      setAnswer("");
      setMsg("FAQ created — it will appear in player chat chips.");
    } catch (err) {
      setError(extractError(err));
    }
  }

  async function onToggle(id: number, isActive: boolean) {
    setError(null);
    try {
      if (isActive) await deactivate(id).unwrap();
      else await activate(id).unwrap();
    } catch (err) {
      setError(extractError(err));
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-[family-name:var(--font-cinzel)] text-[1.5rem] font-semibold tracking-[0.14em] text-[#e8c547]">
            FAQS
          </h2>
          <p className="mt-1 text-sm text-[#9a9280]">
            Chat bot choices · players pick a question (no free text yet)
            {isFetching ? " · refreshing…" : ""}
          </p>
        </div>
        <button
          type="button"
          onClick={() => refetch()}
          className="rounded-md border border-[#d4af37]/35 px-3 py-2 text-[0.7rem] font-semibold tracking-[0.1em] text-[#e8c547]"
        >
          REFRESH
        </button>
      </div>

      <form
        onSubmit={onCreate}
        className="grid gap-3 rounded-xl border border-[#d4af37]/35 bg-[#0c0c0c] p-4"
      >
        <input
          placeholder="Question (shown as chat chip)"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2 text-sm text-[#f5efe0]"
          required
          minLength={2}
          maxLength={255}
        />
        <textarea
          placeholder="Answer"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          className="min-h-[96px] rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2 text-sm text-[#f5efe0]"
          required
          minLength={2}
          maxLength={2000}
        />
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={creating}
            className="rounded-md bg-[linear-gradient(180deg,#e0c56a_0%,#d4af37_55%,#b8922a_100%)] px-4 py-2 text-sm font-extrabold tracking-[0.12em] text-[#1a1205] disabled:opacity-50"
          >
            {creating ? "SAVING…" : "ADD FAQ"}
          </button>
          {error ? <p className="text-sm text-[#ff8f8f]">{error}</p> : null}
          {msg ? <p className="text-sm text-[#7dffa3]">{msg}</p> : null}
        </div>
      </form>

      <DataTable
        columns={columns}
        rows={faqs.rows}
        rowKey={(row) => row.id}
        loading={isFetching && !data}
        loadingText="Loading FAQs…"
        emptyText="No FAQs yet."
        page={faqs.page}
        limit={faqs.limit}
        total={faqs.total}
        onPageChange={faqs.setPage}
        onLimitChange={faqs.setLimit}
      />
    </div>
  );
}

function extractError(err: unknown): string {
  if (err && typeof err === "object" && "data" in err) {
    const msg = (err as { data?: { message?: string | string[] } }).data
      ?.message;
    if (Array.isArray(msg)) return msg.join(", ");
    if (typeof msg === "string") return msg;
  }
  return "Could not save FAQ";
}
