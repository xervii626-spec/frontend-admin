"use client";

import { useMemo, useState, type ReactNode } from "react";

export const PAGE_LIMITS = [10, 20, 50] as const;

export type DataColumn<T> = {
  key: string;
  header: ReactNode;
  align?: "left" | "center";
  className?: string;
  render: (row: T) => ReactNode;
};

type DataTableProps<T> = {
  columns: DataColumn<T>[];
  rows: T[];
  rowKey: (row: T) => string | number;
  loading?: boolean;
  loadingText?: string;
  emptyText?: string;
  errorText?: string | null;
  minWidthClass?: string;
  tone?: "gold" | "muted";
  framed?: boolean;
  fill?: boolean;
  page: number;
  limit: number;
  total: number;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
  footerNote?: ReactNode;
  banner?: ReactNode;
};

export function useClientPage<T>(rows: T[], initialLimit = 20) {
  const [page, setPage] = useState(1);
  const [limit, setLimitState] = useState(initialLimit);
  const total = rows.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const current = Math.min(page, totalPages);
  const start = (current - 1) * limit;
  const pageRows = useMemo(
    () => rows.slice(start, start + limit),
    [rows, start, limit],
  );

  function setLimit(next: number) {
    setLimitState(next);
    setPage(1);
  }

  return { page: current, setPage, limit, setLimit, total, rows: pageRows };
}

export function DataTable<T>({
  columns,
  rows,
  rowKey,
  loading = false,
  loadingText = "Loading…",
  emptyText = "Nothing to show.",
  errorText,
  minWidthClass = "min-w-[720px]",
  tone = "gold",
  framed = true,
  fill = false,
  page,
  limit,
  total,
  onPageChange,
  onLimitChange,
  footerNote,
  banner,
}: DataTableProps<T>) {
  const totalPages = Math.max(1, Math.ceil(total / limit) || 1);
  const colSpan = Math.max(columns.length, 1);
  const message = errorText
    ? errorText
    : loading
      ? loadingText
      : rows.length === 0
        ? emptyText
        : null;

  return (
    <div
      className={
        framed
          ? "overflow-hidden rounded-xl border border-[#d4af37]/35 bg-[#0c0c0c]"
          : fill
            ? "flex min-h-0 flex-1 flex-col"
            : ""
      }
    >
      {banner}
      <div className={fill ? "min-h-0 flex-1 overflow-auto" : "overflow-x-auto"}>
        <table
          className={`w-full border-collapse text-left ${minWidthClass}`}
        >
          <thead
            className={
              tone === "muted" ? "sticky top-0 z-10 bg-[#101010]" : undefined
            }
          >
            <tr
              className={
                tone === "gold"
                  ? "bg-[linear-gradient(180deg,#e0c56a_0%,#d4af37_55%,#b8922a_100%)] text-[#1a1204]"
                  : "text-[0.58rem] tracking-[0.14em] text-[#8a8070]"
              }
            >
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={`px-4 py-3 font-extrabold tracking-[0.14em] ${
                    tone === "muted"
                      ? "px-3 py-2.5 text-[0.58rem] font-semibold"
                      : "text-[0.68rem]"
                  } ${column.align === "center" ? "text-center" : "text-left"} ${
                    column.className ?? ""
                  }`}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {message ? (
              <tr>
                <td
                  colSpan={colSpan}
                  className={`px-4 py-10 text-center text-sm ${
                    errorText ? "text-[#ffb4b4]" : "text-[#8a8070]"
                  }`}
                >
                  {message}
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr
                  key={rowKey(row)}
                  className="border-t border-[#2a2418] text-[0.78rem] text-[#e8e0d0] transition hover:bg-white/[0.02]"
                >
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className={`px-4 py-3.5 ${
                        tone === "muted" ? "px-3 py-2.5" : ""
                      } ${column.align === "center" ? "text-center" : ""} ${
                        column.className ?? ""
                      }`}
                    >
                      {column.render(row)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-3 border-t border-[#2a2418] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 text-[0.72rem] text-[#8a8070]">{footerNote}</div>
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-[0.7rem] text-[#8a8070]">
            Page {Math.min(page, totalPages)} of {totalPages} · {total} total
          </p>
          <label className="inline-flex items-center gap-1.5 text-[0.68rem] text-[#c5bba3]">
            Rows
            <select
              value={limit}
              onChange={(event) => {
                onLimitChange(Number(event.target.value));
                onPageChange(1);
              }}
              className="rounded-md border border-[#3a3220] bg-[#161616] px-2 py-1 text-[0.7rem] text-[#f5efe0]"
            >
              {PAGE_LIMITS.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => onPageChange(Math.max(1, page - 1))}
            className="rounded-md border border-[#3a3220] bg-[#161616] px-3 py-1.5 text-[0.7rem] text-[#c5bba3] disabled:opacity-40"
          >
            Previous
          </button>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
            className="rounded-md border border-[#3a3220] bg-[#161616] px-3 py-1.5 text-[0.7rem] text-[#c5bba3] disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
