"use client";

import { useMemo, useState } from "react";
import { DataTable, type DataColumn } from "@/components/table/DataTable";
import {
  FaqFormModal,
  type FaqFormValues,
} from "@/components/faqs/FaqFormModal";
import { useServerInfiniteList } from "@/hooks/useServerInfiniteList";
import { extractApiError } from "@/lib/extractApiError";
import {
  useActivateAdminFaqMutation,
  useCreateAdminFaqMutation,
  useDeactivateAdminFaqMutation,
  useDeleteAdminFaqMutation,
  useGetAdminFaqsQuery,
  useUpdateAdminFaqMutation,
  type AdminFaqItem,
} from "@/store/api/faqsApi";

export default function FaqsPage() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [formMode, setFormMode] = useState<"create" | "edit" | null>(null);
  const [editTarget, setEditTarget] = useState<AdminFaqItem | null>(null);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  const filterKey = String(limit);
  const { data, isFetching, isLoading, isError, error: listError, refetch } =
    useGetAdminFaqsQuery({ page, limit });
  const [createFaq, { isLoading: creating }] = useCreateAdminFaqMutation();
  const [updateFaq, { isLoading: updating }] = useUpdateAdminFaqMutation();
  const [activate, { isLoading: activating }] = useActivateAdminFaqMutation();
  const [deactivate, { isLoading: deactivating }] =
    useDeactivateAdminFaqMutation();
  const [removeFaq, { isLoading: removing }] = useDeleteAdminFaqMutation();

  const pageItems = useMemo(() => data?.items ?? [], [data]);
  const { rows: faqs, total, hasMore, loadMore, setRows } =
    useServerInfiniteList({
      pageItems,
      total: data?.total,
      page,
      setPage,
      filterKey,
      isFetching,
    });

  const actionBusy = activating || deactivating || removing;

  const columns: DataColumn<AdminFaqItem>[] = [
    {
      key: "question",
      header: "QUESTION / ANSWER",
      render: (row) => (
        <>
          <p className="text-sm font-medium text-[#f5efe0]">{row.question}</p>
          <p className="mt-0.5 max-w-xl text-[0.78rem] text-[#8a8070]">
            {row.answer}
          </p>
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
      align: "center",
      render: (row) => (
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          <button
            type="button"
            disabled={busyId === row.id || actionBusy}
            onClick={() => {
              setError(null);
              setEditTarget(row);
              setFormMode("edit");
            }}
            className="rounded-md border border-[#d4af37]/35 px-2.5 py-1 text-[0.65rem] font-semibold tracking-[0.1em] text-[#e8c547] disabled:opacity-50"
          >
            EDIT
          </button>
          <button
            type="button"
            disabled={busyId === row.id || actionBusy}
            onClick={() => onToggle(row.id, row.isActive)}
            className={`rounded-md border px-2.5 py-1 text-[0.65rem] font-semibold tracking-[0.1em] disabled:opacity-50 ${
              row.isActive
                ? "border-[#e74c3c]/40 text-[#ff8f8f]"
                : "border-[#2ecc71]/40 text-[#7dffa3]"
            }`}
          >
            {row.isActive ? "DEACTIVATE" : "ACTIVATE"}
          </button>
          <button
            type="button"
            disabled={busyId === row.id || actionBusy}
            onClick={() => onDelete(row)}
            className="rounded-md border border-[#e74c3c]/40 px-2.5 py-1 text-[0.65rem] font-semibold tracking-[0.1em] text-[#ff8f8f] disabled:opacity-50"
          >
            DELETE
          </button>
        </div>
      ),
    },
  ];

  async function onFormSubmit(values: FaqFormValues) {
    setError(null);
    setMsg(null);
    if (formMode === "create") {
      await createFaq(values).unwrap();
      setMsg("FAQ created — it will appear in player chat chips.");
      setPage(1);
      void refetch();
      return;
    }
    if (formMode === "edit" && editTarget) {
      const updated = await updateFaq({
        id: editTarget.id,
        body: values,
      }).unwrap();
      setRows((prev) =>
        prev.map((row) => (row.id === updated.id ? updated : row)),
      );
      setMsg("FAQ updated.");
    }
  }

  async function onToggle(id: number, isActive: boolean) {
    setError(null);
    setBusyId(id);
    setRows((prev) =>
      prev.map((row) =>
        row.id === id ? { ...row, isActive: !isActive } : row,
      ),
    );
    try {
      if (isActive) await deactivate(id).unwrap();
      else await activate(id).unwrap();
      setMsg(isActive ? "FAQ deactivated." : "FAQ activated.");
    } catch (err) {
      setError(extractApiError(err, "Could not update FAQ"));
      void refetch();
      setPage(1);
    } finally {
      setBusyId(null);
    }
  }

  async function onDelete(row: AdminFaqItem) {
    const ok = window.confirm(`Delete FAQ "${row.question}"?`);
    if (!ok) return;
    setError(null);
    setMsg(null);
    setBusyId(row.id);
    setRows((prev) => prev.filter((item) => item.id !== row.id));
    try {
      await removeFaq(row.id).unwrap();
      setMsg("FAQ deleted.");
    } catch (err) {
      setError(extractApiError(err, "Could not delete FAQ"));
      void refetch();
      setPage(1);
    } finally {
      setBusyId(null);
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
            {typeof data?.total === "number" ? ` · ${data.total} total` : ""}
            {isFetching ? " · refreshing…" : ""}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setPage(1);
              void refetch();
            }}
            className="rounded-md border border-[#d4af37]/35 px-3 py-2 text-[0.7rem] font-semibold tracking-[0.1em] text-[#e8c547]"
          >
            REFRESH
          </button>
          <button
            type="button"
            onClick={() => {
              setError(null);
              setEditTarget(null);
              setFormMode("create");
            }}
            className="rounded-md bg-[linear-gradient(180deg,#e0c56a_0%,#d4af37_55%,#b8922a_100%)] px-3 py-2 text-[0.7rem] font-extrabold tracking-[0.1em] text-[#1a1205]"
          >
            CREATE FAQ
          </button>
        </div>
      </div>

      {error ? <p className="text-sm text-[#ff8f8f]">{error}</p> : null}
      {msg ? <p className="text-sm text-[#7dffa3]">{msg}</p> : null}

      {isError && faqs.length === 0 ? (
        <div className="rounded-xl border border-[#e74c3c]/40 bg-[rgba(120,30,30,0.2)] px-4 py-6 text-center">
          <p className="text-sm text-[#ff8f8f]">
            {extractApiError(listError, "Could not load FAQs.")}
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="mt-3 rounded-md border border-[#d4af37]/50 px-3 py-1.5 text-xs font-semibold text-[#e8c547]"
          >
            Retry
          </button>
        </div>
      ) : (
        <DataTable
          columns={columns}
          rows={faqs}
          rowKey={(row) => row.id}
          loading={isLoading && faqs.length === 0}
          loadingMore={isFetching && page > 1}
          loadingText="Loading FAQs…"
          emptyText="No FAQs yet."
          page={page}
          limit={limit}
          total={total}
          onPageChange={setPage}
          onLimitChange={(next) => {
            setLimit(next);
            setPage(1);
          }}
          infinite
          hasMore={hasMore}
          onLoadMore={loadMore}
        />
      )}

      {formMode ? (
        <FaqFormModal
          key={`${formMode}-${editTarget?.id ?? "new"}`}
          mode={formMode}
          faq={editTarget}
          busy={creating || updating}
          onClose={() => {
            setFormMode(null);
            setEditTarget(null);
          }}
          onSubmit={onFormSubmit}
        />
      ) : null}
    </div>
  );
}
