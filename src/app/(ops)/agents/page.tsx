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
import { useServerInfiniteList } from "@/hooks/useServerInfiniteList";
import { extractApiError } from "@/lib/extractApiError";
import {
  useActivateMasterAgentMutation,
  useCreateMasterAgentMutation,
  useDeactivateMasterAgentMutation,
  useGetMasterAgentsQuery,
  useUpdateMasterAgentMutation,
  type MasterAgentItem,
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

  const [createMaster, { isLoading: creating }] = useCreateMasterAgentMutation();
  const [updateMaster, { isLoading: updating }] = useUpdateMasterAgentMutation();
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
                displayName: updated.displayName ?? values.displayName,
                phone: updated.phone ?? values.phone,
              }
            : a,
        ),
      );
      showSuccess("Master agent updated.");
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="font-[family-name:var(--font-cinzel)] text-[1.75rem] font-semibold tracking-[0.14em] text-[#e8c547]">
          MASTER AGENTS
        </h2>
        <div className="mt-2 h-px max-w-[140px] bg-gradient-to-r from-[#d4af37] via-[#d4af37]/70 to-transparent" />
        <p className="mt-2 text-sm text-[#9a9280]">
          Master agents create players and handle deposit / withdraw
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
          onToggleActive={onToggle}
        />
      )}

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
    </div>
  );
}
