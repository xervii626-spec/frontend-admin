"use client";

import { useMemo, useState } from "react";
import { DataTable, type DataColumn } from "@/components/table/DataTable";
import {
  AnnouncementFormModal,
  type AnnouncementFormValues,
} from "@/components/announcements/AnnouncementFormModal";
import { useServerInfiniteList } from "@/hooks/useServerInfiniteList";
import { extractApiError } from "@/lib/extractApiError";
import {
  useCreateAdminAnnouncementMutation,
  useGetAdminAnnouncementsQuery,
  type AdminAnnouncementItem,
  type AnnouncementAudience,
} from "@/store/api/announcementsApi";

type AudienceFilter = "any" | AnnouncementAudience;

const FILTERS: { id: AudienceFilter; label: string }[] = [
  { id: "any", label: "ALL" },
  { id: "all", label: "TO ALL PLAYERS" },
  { id: "master", label: "MASTER" },
  { id: "sub", label: "SUB" },
];

export default function AnnouncementsPage() {
  const [audienceFilter, setAudienceFilter] = useState<AudienceFilter>("any");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [openCreate, setOpenCreate] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  const filterKey = `${audienceFilter}|${limit}`;
  const { data, isLoading, isFetching, isError, error: listError, refetch } =
    useGetAdminAnnouncementsQuery({
      audienceType: audienceFilter,
      page,
      limit,
    });
  const [createAnnouncement, { isLoading: creating }] =
    useCreateAdminAnnouncementMutation();

  const pageItems = useMemo(() => data?.items ?? [], [data]);
  const { rows: announcements, total, hasMore, loadMore } =
    useServerInfiniteList({
      pageItems,
      total: data?.total,
      page,
      setPage,
      filterKey,
      isFetching,
    });

  const columns: DataColumn<AdminAnnouncementItem>[] = [
    {
      key: "name",
      header: "NAME",
      render: (row) => (
        <>
          <p className="text-sm font-medium text-[#f5efe0]">{row.name}</p>
          <p className="mt-0.5 max-w-md truncate text-[0.75rem] text-[#8a8070]">
            {row.description}
          </p>
          {row.lastError ? (
            <p className="mt-1 text-[0.72rem] text-[#ff8f8f]">{row.lastError}</p>
          ) : null}
        </>
      ),
    },
    {
      key: "audienceType",
      header: "AUDIENCE",
      render: (row) => (
        <div className="text-sm text-[#e8e0d0]">
          <p>{audienceLabel(row.audienceType)}</p>
          {row.targetAgentName ? (
            <p className="mt-0.5 text-[0.72rem] text-[#8a8070]">
              {row.targetAgentName}
            </p>
          ) : null}
        </div>
      ),
    },
    {
      key: "status",
      header: "STATUS",
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: "deliveredCount",
      header: "DELIVERED",
      render: (row) => (
        <span className="text-sm tabular-nums text-[#f5efe0]">
          {row.deliveredCount}
          <span className="text-[#8a8070]"> / {row.totalTargets || "—"}</span>
        </span>
      ),
    },
    {
      key: "createdAt",
      header: "CREATED",
      render: (row) => (
        <span className="text-sm text-[#c5bba3]">
          {new Date(row.createdAt).toLocaleString("en-GB")}
        </span>
      ),
    },
  ];

  async function onCreate(values: AnnouncementFormValues) {
    setError(null);
    setMsg(null);
    try {
      await createAnnouncement(values).unwrap();
      setMsg("Announcement queued for delivery.");
      setPage(1);
      void refetch();
    } catch (err) {
      setError(extractApiError(err, "Could not create announcement."));
      throw err;
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-[family-name:var(--font-cinzel)] text-[1.5rem] font-semibold tracking-[0.14em] text-[#e8c547]">
            ANNOUNCEMENTS
          </h2>
          <p className="mt-1 text-sm text-[#9a9280]">
            Broadcast to all players, a master tree, or a sub agent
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
            CREATE
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setAudienceFilter(f.id)}
            className={`rounded-lg px-3 py-2 text-[0.7rem] font-semibold tracking-[0.12em] ${
              audienceFilter === f.id
                ? "bg-[#d4af37] text-[#1a1205]"
                : "border border-[#2a2418] text-[#c4b48a] hover:text-[#e8c547]"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {error ? <p className="text-sm text-[#ff8f8f]">{error}</p> : null}
      {msg ? <p className="text-sm text-[#7dffa3]">{msg}</p> : null}

      {isError && announcements.length === 0 ? (
        <div className="rounded-xl border border-[#e74c3c]/40 bg-[rgba(120,30,30,0.2)] px-4 py-6 text-center">
          <p className="text-sm text-[#ff8f8f]">
            {extractApiError(listError, "Could not load announcements.")}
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
          rows={announcements}
          rowKey={(row) => row.id}
          loading={isLoading && announcements.length === 0}
          loadingMore={isFetching && page > 1}
          loadingText="Loading announcements…"
          emptyText="No announcements yet."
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
        <AnnouncementFormModal
          busy={creating}
          onClose={() => setOpenCreate(false)}
          onSubmit={onCreate}
        />
      ) : null}
    </div>
  );
}

function audienceLabel(type: string) {
  if (type === "master") return "Master tree";
  if (type === "sub") return "Sub agent";
  return "All players";
}

function StatusBadge({ status }: { status: string }) {
  const tone =
    status === "done"
      ? "border-[#2ecc71]/40 text-[#7dffa3]"
      : status === "failed"
        ? "border-[#e74c3c]/40 text-[#ff8f8f]"
        : status === "sending"
          ? "border-[#d4af37]/45 text-[#e8c547]"
          : "border-[#8a8070]/40 text-[#c4b48a]";
  return (
    <span
      className={`rounded-full border px-2 py-0.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] ${tone}`}
    >
      {status}
    </span>
  );
}
