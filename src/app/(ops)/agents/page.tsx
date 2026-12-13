"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AgentsToolbar,
  type AgentStatusFilter,
} from "@/components/agents/AgentsToolbar";
import { AgentsTable } from "@/components/agents/AgentsTable";
import {
  AgentFormModal,
  type AgentFormValues,
} from "@/components/agents/AgentFormModal";
import { AdjustMasterBalanceModal } from "@/components/agents/AdjustMasterBalanceModal";
import {
  DataTable,
  type DataColumn,
} from "@/components/table/DataTable";
import { useServerInfiniteList } from "@/hooks/useServerInfiniteList";
import { extractApiError } from "@/lib/extractApiError";
import {
  useActivateMasterAgentMutation,
  useApproveMasterBalanceRequestMutation,
  useAdjustMasterAgentBalanceMutation,
  useCreateMasterAgentMutation,
  useDeactivateMasterAgentMutation,
  useGetMasterAgentsQuery,
  useGetMasterBalanceRequestsQuery,
  useRejectMasterBalanceRequestMutation,
  useUpdateMasterAgentMutation,
  type MasterAgentItem,
  type MasterBalanceRequestItem,
} from "@/store/api/agentsApi";

export default function AgentsPage() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<AgentStatusFilter>("all");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [formMode, setFormMode] = useState<"create" | "edit" | null>(null);
  const [editTarget, setEditTarget] = useState<MasterAgentItem | null>(null);
  const [adjustTarget, setAdjustTarget] = useState<MasterAgentItem | null>(
    null,
  );
  const [reqStatus, setReqStatus] = useState<
    "pending" | "approved" | "rejected" | "all"
  >("pending");
  const [reqPage, setReqPage] = useState(1);
  const successTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const id = window.setTimeout(() => setDebouncedQuery(query.trim()), 300);
    return () => window.clearTimeout(id);
  }, [query]);

  useEffect(() => {
    return () => {
      if (successTimer.current) clearTimeout(successTimer.current);
    };
  }, []);

  const activeParam =
    statusFilter === "Active"
      ? ("true" as const)
      : statusFilter === "Blocked"
        ? ("false" as const)
        : undefined;

  const filterKey = `${debouncedQuery}|${statusFilter}|${limit}`;
  const { data, isFetching, isLoading, isError, error, refetch } =
    useGetMasterAgentsQuery({
      search: debouncedQuery || undefined,
      active: activeParam,
      page,
      limit,
    });

  const {
    data: reqData,
    isLoading: reqLoading,
    isFetching: reqFetching,
    refetch: refetchReqs,
  } = useGetMasterBalanceRequestsQuery({
    status: reqStatus === "all" ? undefined : reqStatus,
    page: reqPage,
    limit: 20,
  });

  const [createMaster, { isLoading: creating }] = useCreateMasterAgentMutation();
  const [updateMaster, { isLoading: updating }] = useUpdateMasterAgentMutation();
  const [adjustBalance, { isLoading: adjusting }] =
    useAdjustMasterAgentBalanceMutation();
  const [approveReq, { isLoading: approving }] =
    useApproveMasterBalanceRequestMutation();
  const [rejectReq, { isLoading: rejecting }] =
    useRejectMasterBalanceRequestMutation();
  const [activate] = useActivateMasterAgentMutation();
  const [deactivate] = useDeactivateMasterAgentMutation();

  const pageItems = useMemo(() => data?.items ?? [], [data]);
  const { rows: agents, total, hasMore, loadMore, setRows } =
    useServerInfiniteList({
      pageItems,
      total: data?.total,
      page,
      setPage,
      filterKey,
      isFetching,
    });

  function showSuccess(message: string) {
    if (successTimer.current) clearTimeout(successTimer.current);
    setSuccessMsg(message);
    successTimer.current = setTimeout(() => {
      setSuccessMsg(null);
      successTimer.current = null;
    }, 3000);
  }

  const onEdit = useCallback((agent: MasterAgentItem) => {
    setEditTarget(agent);
    setFormMode("edit");
  }, []);

  const onAdjust = useCallback((agent: MasterAgentItem) => {
    setAdjustTarget(agent);
  }, []);

  const onToggle = useCallback(
    async (id: number, isActive: boolean) => {
      setActionError(null);
      setSuccessMsg(null);
      setBusyId(id);
      const nextActive = !isActive;
      const hide =
        (statusFilter === "Active" && !nextActive) ||
        (statusFilter === "Blocked" && nextActive);
      setRows((prev) => {
        if (hide) return prev.filter((a) => a.id !== id);
        return prev.map((a) =>
          a.id === id ? { ...a, isActive: nextActive } : a,
        );
      });
      try {
        if (isActive) await deactivate(id).unwrap();
        else await activate(id).unwrap();
      } catch (err) {
        setActionError(extractApiError(err));
        void refetch();
        setPage(1);
      } finally {
        setBusyId(null);
      }
    },
    [activate, deactivate, refetch, setRows, statusFilter],
  );

  async function onFormSubmit(values: AgentFormValues) {
    setActionError(null);
    setSuccessMsg(null);
    if (formMode === "create") {
      await createMaster({
        username: values.username!,
        displayName: values.displayName,
        phone: values.phone,
        password: values.password!,
        initialBalanceMmk: values.initialBalanceMmk ?? "0",
      }).unwrap();
      showSuccess("Master agent created.");
      setPage(1);
      void refetch();
      return;
    }
    if (formMode === "edit" && editTarget) {
      const updated = await updateMaster({
        id: editTarget.id,
        body: {
          username: values.username,
          displayName: values.displayName,
          phone: values.phone,
          password: values.password,
        },
      }).unwrap();
      setRows((prev) =>
        prev.map((a) =>
          a.id === editTarget.id
            ? {
                ...a,
                username: updated.username ?? values.username ?? a.username,
                displayName: updated.displayName ?? values.displayName,
                phone: updated.phone ?? values.phone,
                balanceMmk: updated.balanceMmk ?? a.balanceMmk,
              }
            : a,
        ),
      );
      showSuccess("Master agent updated.");
    }
  }

  const reqColumns = useMemo<DataColumn<MasterBalanceRequestItem>[]>(
    () => [
      {
        key: "master",
        header: "MASTER",
        render: (row) => (
          <div>
            <p className="text-sm font-semibold text-[#f5efe0]">
              {row.master?.username ?? `Master #${row.masterId}`}
            </p>
            <p className="text-[0.7rem] text-[#9a9280]">
              Float now: {formatMmk(row.master?.balanceMmk)} MMK
            </p>
          </div>
        ),
      },
      {
        key: "amount",
        header: "AMOUNT",
        render: (row) => (
          <span className="text-sm font-semibold tabular-nums text-[#e8c547]">
            {formatMmk(row.amountMmk)} MMK
          </span>
        ),
      },
      {
        key: "note",
        header: "NOTE",
        render: (row) => (
          <span className="text-sm text-[#c5bba3]">{row.note || "—"}</span>
        ),
      },
      {
        key: "created",
        header: "CREATED",
        render: (row) => (
          <span className="text-sm tabular-nums text-[#c5bba3]">
            {formatWhen(row.createdAt)}
          </span>
        ),
      },
      {
        key: "status",
        header: "STATUS",
        render: (row) => <StatusPill status={row.status} />,
      },
      {
        key: "actions",
        header: "ACTIONS",
        align: "center",
        render: (row) =>
          row.status === "pending" ? (
            <div className="flex flex-wrap justify-center gap-1.5">
              <button
                type="button"
                disabled={approving || rejecting}
                onClick={async () => {
                  setActionError(null);
                  try {
                    await approveReq({ id: row.id }).unwrap();
                    showSuccess("Balance request approved.");
                    void refetch();
                  } catch (e) {
                    setActionError(
                      extractApiError(e, "Could not approve request."),
                    );
                  }
                }}
                className="h-8 rounded-md border border-[#2ecc71]/45 px-2.5 text-[0.72rem] font-bold text-[#7dffa3] hover:bg-[rgba(22,90,50,0.3)] disabled:opacity-50"
              >
                Approve
              </button>
              <button
                type="button"
                disabled={approving || rejecting}
                onClick={async () => {
                  setActionError(null);
                  try {
                    await rejectReq({ id: row.id }).unwrap();
                    showSuccess("Balance request rejected.");
                  } catch (e) {
                    setActionError(
                      extractApiError(e, "Could not reject request."),
                    );
                  }
                }}
                className="h-8 rounded-md border border-[#e74c3c]/45 px-2.5 text-[0.72rem] font-bold text-[#ff8f8f] hover:bg-[rgba(120,30,30,0.3)] disabled:opacity-50"
              >
                Reject
              </button>
            </div>
          ) : (
            <span className="text-xs text-[#8a8070]">—</span>
          ),
      },
    ],
    [approveReq, approving, refetch, rejectReq, rejecting],
  );

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="font-[family-name:var(--font-cinzel)] text-[1.75rem] font-semibold tracking-[0.14em] text-[#e8c547]">
          MASTER AGENTS
        </h2>
        <div className="mt-2 h-px max-w-[140px] bg-gradient-to-r from-[#d4af37] via-[#d4af37]/70 to-transparent" />
        <p className="mt-2 text-sm text-[#9a9280]">
          Fund master float · masters fund their sub-agents from it
          {typeof data?.total === "number" ? ` · ${data.total} total` : ""}
          {isFetching ? " · refreshing…" : ""}
        </p>
      </div>

      <AgentsToolbar
        query={query}
        onQueryChange={setQuery}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        onCreate={() => {
          setEditTarget(null);
          setFormMode("create");
        }}
      />

      {successMsg ? (
        <p className="rounded-lg border border-[#2ecc71]/40 bg-[rgba(22,90,50,0.25)] px-3 py-2 text-sm text-[#7dffa3]">
          {successMsg}
        </p>
      ) : null}

      {actionError ? (
        <p className="rounded-lg border border-[#e74c3c]/40 bg-[rgba(120,30,30,0.25)] px-3 py-2 text-sm text-[#ff8f8f]">
          {actionError}
        </p>
      ) : null}

      {isError && agents.length === 0 ? (
        <div className="rounded-xl border border-[#e74c3c]/40 bg-[rgba(120,30,30,0.2)] px-4 py-6 text-center">
          <p className="text-sm text-[#ff8f8f]">
            {extractApiError(error, "Could not load agents.")}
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
        <AgentsTable
          agents={agents}
          loading={isLoading && agents.length === 0}
          loadingMore={isFetching && page > 1}
          busyId={busyId}
          page={page}
          limit={limit}
          total={total}
          hasMore={hasMore}
          onPageChange={setPage}
          onLimitChange={(next) => {
            setLimit(next);
            setPage(1);
          }}
          onLoadMore={loadMore}
          onEdit={onEdit}
          onAdjustBalance={onAdjust}
          onToggleActive={onToggle}
        />
      )}

      <div className="mt-4">
        <h3 className="font-[family-name:var(--font-cinzel)] text-lg tracking-[0.12em] text-[#e8c547]">
          MASTER BALANCE REQUESTS
        </h3>
        <p className="mt-1 text-sm text-[#9a9280]">
          Masters request more float · approve to credit their balance
          {reqFetching ? " · refreshing…" : ""}
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          {(["pending", "approved", "rejected", "all"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setReqStatus(s);
                setReqPage(1);
              }}
              className={`rounded-full border px-3 py-1.5 text-[0.72rem] font-semibold tracking-[0.1em] ${
                reqStatus === s
                  ? "border-[#d4af37]/70 bg-[rgba(120,90,20,0.35)] text-[#e8c547]"
                  : "border-[#3a3220] text-[#9a9280] hover:border-[#d4af37]/40"
              }`}
            >
              {s.toUpperCase()}
            </button>
          ))}
          <button
            type="button"
            onClick={() => refetchReqs()}
            className="rounded-full border border-[#3a3220] px-3 py-1.5 text-[0.72rem] font-semibold tracking-[0.1em] text-[#9a9280] hover:border-[#d4af37]/40"
          >
            REFRESH
          </button>
        </div>

        <div className="mt-3">
          <DataTable
            columns={reqColumns}
            rows={reqData?.items ?? []}
            rowKey={(row) => row.id}
            loading={reqLoading && !reqData}
            loadingText="Loading requests…"
            emptyText="No master balance requests."
            minWidthClass="min-w-[720px]"
            page={reqPage}
            limit={20}
            total={reqData?.total ?? 0}
            onPageChange={setReqPage}
            onLimitChange={() => undefined}
          />
        </div>
      </div>

      {formMode ? (
        <AgentFormModal
          key={`${formMode}-${editTarget?.id ?? "new"}`}
          mode={formMode}
          agent={editTarget}
          busy={creating || updating}
          onClose={() => {
            setFormMode(null);
            setEditTarget(null);
          }}
          onSubmit={onFormSubmit}
        />
      ) : null}

      {adjustTarget ? (
        <AdjustMasterBalanceModal
          key={adjustTarget.id}
          agent={{
            id: adjustTarget.id,
            username: adjustTarget.username,
            balanceMmk: adjustTarget.balanceMmk ?? "0",
          }}
          busy={adjusting}
          onClose={() => setAdjustTarget(null)}
          onSubmit={async (input) => {
            setActionError(null);
            const result = await adjustBalance({
              id: adjustTarget.id,
              ...input,
            }).unwrap();
            setRows((prev) =>
              prev.map((a) =>
                a.id === adjustTarget.id
                  ? { ...a, balanceMmk: result.balanceMmk }
                  : a,
              ),
            );
            showSuccess("Master balance updated.");
          }}
        />
      ) : null}
    </div>
  );
}

function StatusPill({ status }: { status: string }) {
  const map: Record<string, string> = {
    pending:
      "border-[#d4af37]/45 bg-[rgba(120,90,20,0.35)] text-[#e8c547]",
    approved:
      "border-[#2ecc71]/40 bg-[rgba(22,90,50,0.4)] text-[#7dffa3]",
    rejected:
      "border-[#e74c3c]/45 bg-[rgba(120,30,30,0.4)] text-[#ff8f8f]",
  };
  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-1 text-[0.68rem] font-semibold capitalize ${
        map[status] ?? "border-[#3a3220] text-[#c5bba3]"
      }`}
    >
      {status}
    </span>
  );
}

function formatMmk(value?: string | null) {
  if (value == null || value === "") return "—";
  const n = Number(value);
  if (!Number.isFinite(n)) return value;
  return n.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}

function formatWhen(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
