"use client";

import { useMemo } from "react";
import { DataTable, type DataColumn } from "@/components/table/DataTable";
import type { MasterAgentItem } from "@/store/api/agentsApi";

type AgentsTableProps = {
  agents: MasterAgentItem[];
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
  onEdit?: (agent: MasterAgentItem) => void;
  onAdjustBalance?: (agent: MasterAgentItem) => void;
  onToggleActive?: (id: number, isActive: boolean) => void;
};

export function AgentsTable({
  agents,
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
  onEdit,
  onAdjustBalance,
  onToggleActive,
}: AgentsTableProps) {
  const columns = useMemo<DataColumn<MasterAgentItem>[]>(
    () => [
      {
        key: "username",
        header: "USER",
        render: (row) => (
          <p className="truncate text-sm font-semibold text-[#f5efe0]">
            {row.username}
          </p>
        ),
      },
      {
        key: "displayName",
        header: "NAME",
        render: (row) => (
          <span className="text-sm text-[#c5bba3]">{row.displayName}</span>
        ),
      },
      {
        key: "phone",
        header: "PHONE",
        render: (row) => (
          <span className="text-sm tabular-nums text-[#c5bba3]">
            {row.phone || "—"}
          </span>
        ),
      },
      {
        key: "balanceMmk",
        header: "BALANCE",
        render: (row) => (
          <span className="text-sm font-semibold tabular-nums text-[#e8c547]">
            {formatMmk(row.balanceMmk)} MMK
          </span>
        ),
      },
      {
        key: "subAgentCount",
        header: "SUBS",
        render: (row) => (
          <span className="text-sm tabular-nums text-[#f5efe0]">
            {row.subAgentCount}
          </span>
        ),
      },
      {
        key: "directPlayerCount",
        header: "PLAYERS",
        render: (row) => (
          <span className="text-sm tabular-nums text-[#f5efe0]">
            {row.directPlayerCount}
          </span>
        ),
      },
      {
        key: "isActive",
        header: "STATUS",
        render: (row) =>
          row.isActive ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2ecc71]/40 bg-[rgba(22,90,50,0.4)] px-2.5 py-1 text-[0.68rem] font-semibold text-[#7dffa3]">
              <span className="size-1.5 rounded-full bg-[#2ecc71]" aria-hidden />
              Active
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e74c3c]/45 bg-[rgba(120,30,30,0.4)] px-2.5 py-1 text-[0.68rem] font-semibold text-[#ff8f8f]">
              <span className="size-1.5 rounded-full bg-[#e74c3c]" aria-hidden />
              Blocked
            </span>
          ),
      },
      {
        key: "actions",
        header: "ACTIONS",
        align: "center",
        render: (row) => (
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            <button
              type="button"
              aria-label="Edit agent"
              title="Edit agent"
              disabled={busyId === row.id}
              onClick={() => onEdit?.(row)}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#d4af37]/45 px-2.5 text-[0.72rem] font-bold text-[#e8c547] transition hover:border-[#d4af37]/70 hover:bg-[rgba(120,90,20,0.25)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <EditIcon />
              Edit
            </button>
            <button
              type="button"
              aria-label="Adjust balance"
              title="Adjust balance"
              disabled={busyId === row.id}
              onClick={() => onAdjustBalance?.(row)}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#d4af37]/45 px-2.5 text-[0.72rem] font-bold text-[#e8c547] transition hover:border-[#d4af37]/70 hover:bg-[rgba(120,90,20,0.25)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Balance
            </button>
            <ActionBtn
              label={row.isActive ? "Deactivate agent" : "Activate agent"}
              danger={row.isActive}
              disabled={busyId === row.id}
              onClick={() => onToggleActive?.(row.id, row.isActive)}
            >
              <BlockIcon />
            </ActionBtn>
          </div>
        ),
      },
    ],
    [busyId, onAdjustBalance, onEdit, onToggleActive],
  );

  return (
    <DataTable
      columns={columns}
      rows={agents}
      rowKey={(row) => row.id}
      loading={loading}
      loadingMore={loadingMore}
      loadingText="Loading agents…"
      emptyText="No master agents match your filters."
      minWidthClass="min-w-[720px]"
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

function formatMmk(value?: string | null) {
  if (value == null || value === "") return "0";
  const n = Number(value);
  if (!Number.isFinite(n)) return value;
  return n.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}

function EditIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z" />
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
