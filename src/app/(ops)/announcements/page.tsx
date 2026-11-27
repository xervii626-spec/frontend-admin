"use client";

import { FormEvent, useState } from "react";
import { DataTable, useClientPage, type DataColumn } from "@/components/table/DataTable";
import {
  useCreateAdminAnnouncementMutation,
  useGetAdminAnnouncementsQuery,
  type AdminAnnouncementItem,
} from "@/store/api/announcementsApi";

export default function AnnouncementsPage() {
  const { data, isLoading, refetch } = useGetAdminAnnouncementsQuery();
  const [createAnnouncement, { isLoading: creating }] =
    useCreateAdminAnnouncementMutation();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const announcements = useClientPage(data?.items ?? []);

  const columns: DataColumn<AdminAnnouncementItem>[] = [
    {
      key: "id",
      header: "ID",
      render: (row) => (
        <span className="text-sm tabular-nums text-[#c4b48a]">#{row.id}</span>
      ),
    },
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

  async function onCreate(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setMsg(null);
    try {
      await createAnnouncement({
        name: name.trim(),
        description: description.trim(),
      }).unwrap();
      setName("");
      setDescription("");
      setMsg("Announcement queued — batch worker is delivering to all players.");
    } catch (err) {
      setError(extractError(err));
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
            Broadcast name + description to all players via batch job
            {isLoading ? " · loading…" : ""}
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
        className="grid gap-3 rounded-xl border border-[#d4af37]/35 bg-[#0c0c0c] p-4 sm:grid-cols-2"
      >
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2 text-sm text-[#f5efe0]"
          required
          minLength={2}
          maxLength={120}
        />
        <button
          type="submit"
          disabled={creating}
          className="rounded-md bg-[linear-gradient(180deg,#e0c56a_0%,#d4af37_55%,#b8922a_100%)] px-4 py-2 text-sm font-extrabold tracking-[0.12em] text-[#1a1205] disabled:opacity-50 sm:justify-self-end"
        >
          {creating ? "SENDING…" : "SEND TO ALL"}
        </button>
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="min-h-[96px] rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2 text-sm text-[#f5efe0] sm:col-span-2"
          required
          minLength={2}
          maxLength={1000}
        />
        {error ? (
          <p className="text-sm text-[#ff8f8f] sm:col-span-2">{error}</p>
        ) : null}
        {msg ? (
          <p className="text-sm text-[#7dffa3] sm:col-span-2">{msg}</p>
        ) : null}
      </form>

      <DataTable
        columns={columns}
        rows={announcements.rows}
        rowKey={(row) => row.id}
        loading={isLoading && !data}
        loadingText="Loading announcements…"
        emptyText="No announcements yet."
        page={announcements.page}
        limit={announcements.limit}
        total={announcements.total}
        onPageChange={announcements.setPage}
        onLimitChange={announcements.setLimit}
      />
    </div>
  );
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

function extractError(err: unknown): string {
  if (err && typeof err === "object" && "data" in err) {
    const msg = (err as { data?: { message?: string | string[] } }).data
      ?.message;
    if (Array.isArray(msg)) return msg.join(", ");
    if (typeof msg === "string") return msg;
  }
  return "Could not send announcement";
}
