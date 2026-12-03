"use client";

import { useMemo } from "react";
import { DataTable, type DataColumn } from "@/components/table/DataTable";
import type { PlayerRow, PlayerStatus } from "./players-data";

type PlayersTableProps = {
  players: PlayerRow[];
  mmkPerUsd?: number;
  loading?: boolean;
  loadingMore?: boolean;
  busyId?: number | null;
  page: number;
  limit: number;
  total: number;
  hasMore?: boolean;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
  onLoadMore?: () => void;
  onToggleBlock?: (id: number, currentlyBlocked: boolean) => void;
  onAdjust?: (player: PlayerRow) => void;
  onEdit?: (player: PlayerRow) => void;
  onDelete?: (player: PlayerRow) => void;
};

const STATUS_CLASS: Record<PlayerStatus, string> = {
  Active:
    "border-[#2ecc71]/40 bg-[rgba(22,90,50,0.4)] text-[#7dffa3]",
  Blocked:
    "border-[#e74c3c]/45 bg-[rgba(120,30,30,0.4)] text-[#ff8f8f]",
};

function formatMmk(usd: number, rate: number) {
  return (usd * rate).toLocaleString("en-US", {
    maximumFractionDigits: 0,
  });
}

export function PlayersTable({
  players,
  mmkPerUsd = 4500,
  loading,
  loadingMore,
  busyId,
  page,
  limit,
  total,
  hasMore = false,
  onPageChange,
  onLimitChange,
  onLoadMore,
  onToggleBlock,
  onAdjust,
  onEdit,
  onDelete,
}: PlayersTableProps) {
  const columns = useMemo<DataColumn<PlayerRow>[]>(
    () => [
      {
        key: "username",
        header: "USER",
        render: (p) => (
          <p className="truncate text-sm font-semibold text-[#f5efe0]">
            {p.username}
          </p>
        ),
      },
      {
        key: "masterAgentName",
        header: "MASTER AGENT",
        render: (p) => (
          <span className="text-sm text-[#e8e0d0]">
            {p.masterAgentName ?? "—"}
          </span>
        ),
      },
      {
        key: "subAgentName",
        header: "SUB AGENT",
        render: (p) => (
          <span className="text-sm text-[#e8e0d0]">
            {p.subAgentName ?? "—"}
          </span>
        ),
      },
      {
        key: "registered",
        header: "CREATED",
        render: (p) => (
          <span className="text-sm tabular-nums text-[#c5bba3]">
            {p.registered}
          </span>
        ),
      },
      {
        key: "balance",
        header: "BALANCE",
        render: (p) => (
          <p className="text-sm font-semibold tabular-nums text-[#e8c547]">
            {formatMmk(p.balanceUsd, mmkPerUsd)}{" "}
            <span className="text-[0.65rem] font-normal text-[#8a8070]">
              MMK
            </span>
          </p>
        ),
      },
      {
        key: "status",
        header: "STATUS",
        render: (p) => (
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.68rem] font-semibold ${STATUS_CLASS[p.status]}`}
          >
            <span
              className={`size-1.5 rounded-full ${
                p.status === "Active" ? "bg-[#2ecc71]" : "bg-[#e74c3c]"
              }`}
              aria-hidden
            />
            {p.status}
          </span>
        ),
      },
      {
        key: "actions",
        header: "ACTIONS",
        align: "center",
        render: (p) => (
          <div className="flex items-center justify-center gap-1.5">
            <button
              type="button"
              aria-label="Edit player"
              title="Edit player"
              disabled={busyId === p.id}
              onClick={() => onEdit?.(p)}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#d4af37]/45 px-2.5 text-[0.72rem] font-bold text-[#e8c547] transition hover:border-[#d4af37]/70 hover:bg-[rgba(120,90,20,0.25)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <EditIcon />
              Edit
            </button>
            <ActionBtn
              label="Adjust balance"
              disabled={busyId === p.id}
              onClick={() => onAdjust?.(p)}
            >
              <AdjustIcon />
            </ActionBtn>
            <ActionBtn
              label={p.isBlocked ? "Unblock player" : "Block player"}
              danger={!p.isBlocked}
              disabled={busyId === p.id}
              onClick={() => onToggleBlock?.(p.id, p.isBlocked)}
            >
              <BlockIcon />
            </ActionBtn>
            <ActionBtn
              label="Delete player"
              danger
              disabled={busyId === p.id}
              onClick={() => onDelete?.(p)}
            >
              <DeleteIcon />
            </ActionBtn>
          </div>
        ),
      },
    ],
    [busyId, mmkPerUsd, onAdjust, onDelete, onEdit, onToggleBlock],
  );

  return (
    <DataTable
      columns={columns}
      rows={players}
      rowKey={(player) => player.id}
      loading={loading}
      loadingMore={loadingMore}
      loadingText="Loading players…"
      emptyText="No players match your filters."
      minWidthClass="min-w-[760px]"
      page={page}
      limit={limit}
      total={total}
      onPageChange={onPageChange}
      onLimitChange={onLimitChange}
      infinite
      hasMore={hasMore}
      onLoadMore={onLoadMore}
    />
  );
}

function ActionBtn({
  children,
  label,
  danger = false,
  disabled,
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  danger?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex size-8 items-center justify-center rounded-md border transition disabled:cursor-not-allowed disabled:opacity-50 ${
        danger
          ? "border-[#e74c3c]/35 text-[#ff8f8f] hover:border-[#e74c3c]/7 hover:bg-[rgba(120,30,30,0.25)]"
          : "border-[#d4af37]/35 text-[#e8c547] hover:border-[#d4af37]/7 hover:bg-[rgba(120,90,20,0.25)]"
      }`}
    >
      {children}
    </button>
  );
}

function AdjustIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function EditIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z" />
    </svg>
  );
}

function DeleteIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
      <path d="M3 6h18" />
      <path d="M8 6V4h8v2" />
      <path d="M19 6l-1 14H6L5 6" />
      <path d="M10 11v6M14 11v6" />
    </svg>
  );
}

function BlockIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
      <circle cx="10" cy="8" r="3" />
      <path d="M3.5 19c1.1-3.2 3.2-4.8 6.5-4.8 1.2 0 2.3.2 3.2.7" />
      <circle cx="18" cy="16.5" r="3.2" />
      <path d="M16.2 16.5h3.6" />
    </svg>
  );
}
