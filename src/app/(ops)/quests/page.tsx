"use client";

import { useMemo, useState } from "react";
import { DataTable, type DataColumn } from "@/components/table/DataTable";
import {
  QuestFormModal,
  type QuestFormValues,
} from "@/components/quests/QuestFormModal";
import { useServerInfiniteList } from "@/hooks/useServerInfiniteList";
import { extractApiError } from "@/lib/extractApiError";
import {
  useActivateAdminQuestMutation,
  useCreateAdminQuestMutation,
  useDeactivateAdminQuestMutation,
  useDeleteAdminQuestMutation,
  useGetAdminQuestsQuery,
  type AdminQuestItem,
} from "@/store/api/questsApi";

export default function QuestsPage() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [openCreate, setOpenCreate] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  const filterKey = String(limit);
  const { data, isFetching, isLoading, isError, error: listError, refetch } =
    useGetAdminQuestsQuery({ page, limit });
  const [createQuest, { isLoading: creating }] = useCreateAdminQuestMutation();
  const [activate, { isLoading: activating }] = useActivateAdminQuestMutation();
  const [deactivate, { isLoading: deactivating }] =
    useDeactivateAdminQuestMutation();
  const [removeQuest, { isLoading: removing }] = useDeleteAdminQuestMutation();

  const pageItems = useMemo(() => data?.items ?? [], [data]);
  const { rows: quests, total, hasMore, loadMore, setRows } =
    useServerInfiniteList({
      pageItems,
      total: data?.total,
      page,
      setPage,
      filterKey,
      isFetching,
    });

  const columns: DataColumn<AdminQuestItem>[] = [
    {
      key: "title",
      header: "QUEST",
      render: (q) => (
        <div className="text-sm text-[#f5efe0]">
          {q.title}
          {q.description ? (
            <p className="mt-0.5 text-[0.72rem] text-[#8a8070]">{q.description}</p>
          ) : null}
        </div>
      ),
    },
    {
      key: "goalLabel",
      header: "GOAL",
      render: (q) => (
        <span className="text-sm text-[#c5bba3]">
          {q.goalLabel}: {q.targetDisplay ?? q.targetValue}
          {q.goalType === "login" ? " days" : " MMK"}
        </span>
      ),
    },
    {
      key: "rewardMmk",
      header: "REWARD",
      render: (q) => (
        <span className="text-sm tabular-nums text-[#e8c547]">
          {Number(q.rewardMmk).toLocaleString("en-US", {
            maximumFractionDigits: 0,
          })}{" "}
          MMK
        </span>
      ),
    },
    {
      key: "playerCount",
      header: "PLAYERS",
      render: (q) => (
        <span className="text-sm tabular-nums">{q.playerCount}</span>
      ),
    },
    {
      key: "isActive",
      header: "STATUS",
      render: (q) =>
        q.isActive ? (
          <span className="text-sm text-[#7dffa3]">Active</span>
        ) : (
          <span className="text-sm text-[#ff8f8f]">Off</span>
        ),
    },
    {
      key: "action",
      header: "ACTION",
      align: "center",
      render: (q) => (
        <div className="flex items-center justify-center gap-1.5">
          <button
            type="button"
            disabled={activating || deactivating || removing}
            onClick={() => onToggle(q.id, q.isActive)}
            className={`rounded border px-2.5 py-1 text-[0.65rem] font-semibold ${
              q.isActive
                ? "border-[#e74c3c]/40 text-[#ff8f8f]"
                : "border-[#2ecc71]/40 text-[#7dffa3]"
            }`}
          >
            {q.isActive ? "OFF" : "ON"}
          </button>
          <button
            type="button"
            disabled={removing}
            onClick={() => onDelete(q)}
            className="rounded border border-[#e74c3c]/40 px-2.5 py-1 text-[0.65rem] font-semibold text-[#ff8f8f]"
          >
            DEL
          </button>
        </div>
      ),
    },
  ];

  async function onCreate(values: QuestFormValues) {
    setError(null);
    setMsg(null);
    try {
      await createQuest(values).unwrap();
      setMsg("Quest created.");
      setPage(1);
      void refetch();
    } catch (err) {
      setError(extractApiError(err, "Could not create quest."));
      throw err;
    }
  }

  async function onToggle(id: number, isActive: boolean) {
    setError(null);
    setRows((prev) =>
      prev.map((q) => (q.id === id ? { ...q, isActive: !isActive } : q)),
    );
    try {
      if (isActive) await deactivate(id).unwrap();
      else await activate(id).unwrap();
    } catch (err) {
      setError(extractApiError(err));
      void refetch();
      setPage(1);
    }
  }

  async function onDelete(q: AdminQuestItem) {
    const ok = window.confirm(`Delete quest "${q.title}"?`);
    if (!ok) return;
    setError(null);
    setRows((prev) => prev.filter((row) => row.id !== q.id));
    try {
      await removeQuest(q.id).unwrap();
      setMsg("Quest deleted.");
    } catch (err) {
      setError(extractApiError(err));
      void refetch();
      setPage(1);
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-[family-name:var(--font-cinzel)] text-[1.5rem] font-semibold tracking-[0.14em] text-[#e8c547]">
            QUESTS
          </h2>
          <p className="mt-1 text-sm text-[#9a9280]">
            Fixed types: bet · win · deposit · login · daily once · play-only
            MMK reward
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
              setOpenCreate(true);
            }}
            className="rounded-md bg-[linear-gradient(180deg,#e0c56a_0%,#d4af37_55%,#b8922a_100%)] px-3 py-2 text-[0.7rem] font-extrabold tracking-[0.1em] text-[#1a1205]"
          >
            CREATE QUEST
          </button>
        </div>
      </div>

      {error ? <p className="text-sm text-[#ff8f8f]">{error}</p> : null}
      {msg ? <p className="text-sm text-[#7dffa3]">{msg}</p> : null}

      {isError && quests.length === 0 ? (
        <div className="rounded-xl border border-[#e74c3c]/40 bg-[rgba(120,30,30,0.2)] px-4 py-6 text-center">
          <p className="text-sm text-[#ff8f8f]">
            {extractApiError(listError, "Could not load quests.")}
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
          rows={quests}
          rowKey={(row) => row.id}
          loading={isLoading && quests.length === 0}
          loadingMore={isFetching && page > 1}
          loadingText="Loading quests…"
          emptyText="No quests yet."
          minWidthClass="min-w-[760px]"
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

      {openCreate ? (
        <QuestFormModal
          busy={creating}
          onClose={() => setOpenCreate(false)}
          onSubmit={onCreate}
        />
      ) : null}
    </div>
  );
}
