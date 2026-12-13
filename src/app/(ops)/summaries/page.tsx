"use client";

import { useEffect, useMemo, useState } from "react";
import { DataTable, type DataColumn } from "@/components/table/DataTable";
import {
  SearchableSelect,
  type SearchableSelectOption,
} from "@/components/ui/SearchableSelect";
import { extractApiError } from "@/lib/extractApiError";
import {
  useGetMasterAgentsQuery,
  useGetSubAgentsQuery,
} from "@/store/api/agentsApi";
import {
  useGetAdminSummariesQuery,
  type SummaryPeriod,
  type SummaryRow,
} from "@/store/api/summariesApi";

const PERIODS: { id: SummaryPeriod; label: string }[] = [
  { id: "day", label: "DAILY" },
  { id: "week", label: "WEEKLY" },
  { id: "month", label: "MONTHLY" },
];

/** Monday — used as min so step=7 only enables Mondays in the calendar. */
const WEEK_MIN_MONDAY = "2020-01-06";

function mondayOf(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const utc = Date.UTC(y, m - 1, d, 12);
  const day = new Date(utc).getUTCDay() || 7; // Mon=1 … Sun=7
  const mon = new Date(utc - (day - 1) * 86_400_000);
  const yy = mon.getUTCFullYear();
  const mm = String(mon.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(mon.getUTCDate()).padStart(2, "0");
  return `${yy}-${mm}-${dd}`;
}

function isMonday(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d, 12)).getUTCDay() === 1;
}

export default function AdminSummariesPage() {
  const [period, setPeriod] = useState<SummaryPeriod>("day");
  const [date, setDate] = useState("");
  const [appliedDate, setAppliedDate] = useState<string | undefined>();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [dateError, setDateError] = useState<string | null>(null);
  const [masterId, setMasterId] = useState<number | null>(null);
  const [subId, setSubId] = useState<number | null>(null);

  const { data: mastersData, isFetching: mastersLoading } =
    useGetMasterAgentsQuery({ page: 1, limit: 200 });
  const { data: subsData, isFetching: subsLoading } = useGetSubAgentsQuery();

  const masters = mastersData?.items ?? [];
  const allSubs = subsData?.items ?? [];

  const filteredSubs = useMemo(() => {
    if (masterId == null) return allSubs;
    return allSubs.filter((s) => s.parentId === masterId);
  }, [allSubs, masterId]);

  const masterOptions = useMemo<SearchableSelectOption[]>(
    () =>
      masters.map((a) => ({
        value: String(a.id),
        label: a.displayName || a.username,
        meta: `@${a.username}${a.isActive ? "" : " · inactive"}`,
      })),
    [masters],
  );

  const subOptions = useMemo<SearchableSelectOption[]>(
    () =>
      filteredSubs.map((a) => ({
        value: String(a.id),
        label: a.displayName || a.username,
        meta: a.parentName
          ? `@${a.username} · ${a.parentName}`
          : `@${a.username}`,
      })),
    [filteredSubs],
  );

  const { data, isLoading, isFetching, isError, error, refetch } =
    useGetAdminSummariesQuery({
      period,
      date: appliedDate,
      agentId: subId ?? undefined,
      masterId: subId == null ? (masterId ?? undefined) : undefined,
      page: appliedDate ? 1 : page,
      limit: appliedDate ? 1 : limit,
    });

  useEffect(() => {
    setPage(1);
  }, [period, appliedDate, masterId, subId]);

  useEffect(() => {
    if (subId == null) return;
    if (!filteredSubs.some((s) => s.id === subId)) setSubId(null);
  }, [filteredSubs, subId]);

  const columns = useMemo<DataColumn<SummaryRow>[]>(
    () => [
      {
        key: "label",
        header: "PERIOD",
        render: (row) => (
          <span className="text-sm text-[#f5efe0]">{row.label}</span>
        ),
      },
      {
        key: "bet",
        header: "BET MMK",
        render: (row) => (
          <span className="tabular-nums text-sm">{fmt(row.totalBetMmk)}</span>
        ),
      },
      {
        key: "win",
        header: "WIN MMK",
        render: (row) => (
          <span className="tabular-nums text-sm">{fmt(row.totalWinMmk)}</span>
        ),
      },
      {
        key: "result",
        header: "AGENT RESULT",
        render: (row) => (
          <span
            className={`tabular-nums text-sm font-semibold ${
              Number(row.agentResultUsd) >= 0
                ? "text-[#7dffa3]"
                : "text-[#ff8f8f]"
            }`}
          >
            {fmt(row.agentResultMmk)}
          </span>
        ),
      },
      {
        key: "fees",
        header: "FEES MMK",
        render: (row) => (
          <span className="tabular-nums text-sm text-[#e8c547]">
            {fmt(row.totalFeeMmk)}
          </span>
        ),
      },
      {
        key: "counts",
        header: "BETS / WINS / DEP",
        render: (row) => (
          <span className="tabular-nums text-xs text-[#9a9280]">
            {row.betCount} / {row.winCount} / {row.depositCount}
          </span>
        ),
      },
    ],
    [],
  );

  function onDateChange(raw: string) {
    setDateError(null);
    if (!raw) {
      setDate("");
      return;
    }
    if (period === "week") {
      // Snap to that week's Monday (calendar should already be Mondays-only)
      setDate(mondayOf(raw));
      return;
    }
    if (period === "month") {
      // type=month → YYYY-MM
      setDate(raw.slice(0, 7));
      return;
    }
    setDate(raw);
  }

  function applyDate() {
    if (!date) return;
    if (period === "week") {
      const mon = mondayOf(date);
      if (!isMonday(mon)) {
        setDateError("Weekly: pick a Monday (week start)");
        return;
      }
      setDate(mon);
      setDateError(null);
      setAppliedDate(mon); // API returns that Mon→Sun week
      return;
    }
    if (period === "month") {
      const month = date.slice(0, 7);
      setDate(month);
      setDateError(null);
      setAppliedDate(`${month}-01`); // API returns that full month
      return;
    }
    setDateError(null);
    setAppliedDate(date);
  }

  function clearDate() {
    setDate("");
    setAppliedDate(undefined);
    setDateError(null);
  }

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="font-[family-name:var(--font-cinzel)] text-[1.5rem] font-semibold tracking-[0.14em] text-[#e8c547]">
          SUMMARIES
        </h2>
        <p className="mt-1 text-sm text-[#9a9280]">
          Win / lose + fees · Asia/Yangon · incomplete week/month up to today
          {isFetching ? " · refreshing…" : ""}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <SearchableSelect
          options={masterOptions}
          value={masterId != null ? String(masterId) : null}
          onChange={(next) => {
            setMasterId(next != null ? Number(next) : null);
            setSubId(null);
          }}
          placeholder={mastersLoading ? "Loading masters…" : "All masters"}
          searchPlaceholder="Search master agent…"
          allLabel="All masters"
          emptyText="No master matches"
          disabled={mastersLoading}
          className="w-full min-w-[200px] sm:w-[220px] sm:flex-none"
        />
        <SearchableSelect
          options={subOptions}
          value={subId != null ? String(subId) : null}
          onChange={(next) =>
            setSubId(next != null ? Number(next) : null)
          }
          placeholder={subsLoading ? "Loading subs…" : "All sub-agents"}
          searchPlaceholder="Search sub-agent…"
          allLabel="All sub-agents"
          emptyText="No sub-agent matches"
          disabled={subsLoading}
          className="w-full min-w-[200px] sm:w-[220px] sm:flex-none"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {PERIODS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              clearDate();
              setPeriod(p.id);
            }}
            className={`rounded-lg px-3 py-2 text-[0.7rem] font-semibold tracking-[0.12em] ${
              period === p.id && !appliedDate
                ? "bg-[#d4af37] text-[#1a1205]"
                : "border border-[#2a2418] text-[#c4b48a] hover:text-[#e8c547]"
            }`}
          >
            {p.label}
          </button>
        ))}

        <input
          type={period === "month" ? "month" : "date"}
          value={date}
          min={period === "week" ? WEEK_MIN_MONDAY : undefined}
          step={period === "week" ? 7 : undefined}
          onChange={(e) => onDateChange(e.target.value)}
          className="rounded-lg border border-[#2a2418] bg-[#0a100c] px-2.5 py-2 text-sm text-[#f5efe0] outline-none focus:border-[#d4af37]/50 [color-scheme:dark]"
          title={
            period === "week"
              ? "Mondays only — shows that week"
              : period === "month"
                ? "Pick a month — shows that month"
                : undefined
          }
        />
        <button
          type="button"
          disabled={!date}
          onClick={applyDate}
          className="rounded-lg border border-[#d4af37]/45 px-3 py-2 text-[0.7rem] font-semibold tracking-[0.12em] text-[#e8c547] hover:bg-[#d4af37]/15 disabled:opacity-40"
        >
          APPLY
        </button>
        {appliedDate ? (
          <button
            type="button"
            onClick={clearDate}
            className="rounded-lg border border-[#2a2418] px-3 py-2 text-[0.7rem] font-semibold tracking-[0.12em] text-[#c4b48a]"
          >
            CLEAR
          </button>
        ) : null}

        {period === "week" ? (
          <p className="w-full text-[0.72rem] text-[#9a9280]">
            Weekly: Mondays only · shows Mon→Sun for the chosen week
          </p>
        ) : null}
        {period === "month" ? (
          <p className="w-full text-[0.72rem] text-[#9a9280]">
            Monthly: pick a month · shows that full month
          </p>
        ) : null}

        {dateError ? (
          <p className="w-full text-sm text-[#ff8f8f]">{dateError}</p>
        ) : null}
      </div>

      <DataTable
        columns={columns}
        rows={data?.items ?? []}
        rowKey={(r) => r.periodKey}
        loading={isLoading && !data}
        errorText={
          isError ? extractApiError(error, "Could not load summaries.") : null
        }
        page={data?.page ?? page}
        limit={data?.limit ?? limit}
        total={data?.total ?? 0}
        onPageChange={setPage}
        onLimitChange={(n) => {
          setLimit(n);
          setPage(1);
        }}
        showPagination={!appliedDate}
        footerNote={
          <button
            type="button"
            onClick={() => refetch()}
            className="text-xs text-[#d4af37] hover:underline"
          >
            Refresh
          </button>
        }
      />
    </div>
  );
}

function fmt(v: string) {
  const n = Number(v);
  if (!Number.isFinite(n)) return v;
  return n.toLocaleString("en-US", { maximumFractionDigits: 2 });
}
