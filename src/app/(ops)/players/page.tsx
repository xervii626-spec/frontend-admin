"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  PlayersToolbar,
  type StatusFilter,
} from "@/components/players/PlayersToolbar";
import { PlayersTable } from "@/components/players/PlayersTable";
import { AdjustBalanceModal } from "@/components/players/AdjustBalanceModal";
import {
  PlayerFormModal,
  type PlayerFormValues,
} from "@/components/players/PlayerFormModal";
import {
  mapAdminPlayerToRow,
  type PlayerRow,
} from "@/components/players/players-data";
import { useServerInfiniteList } from "@/hooks/useServerInfiniteList";
import { extractApiError } from "@/lib/extractApiError";
import {
  removePlayerFromCache,
  replacePlayerInCache,
  setPlayerBalanceInCache,
  setPlayerBlockedInCache,
  useAdjustPlayerBalanceMutation,
  useBlockPlayerMutation,
  useCreatePlayerMutation,
  useDeletePlayerMutation,
  useGetAdminPlayersQuery,
  useUnblockPlayerMutation,
  useUpdatePlayerMutation,
} from "@/store/api/playersApi";
import { useGetMasterAgentsQuery } from "@/store/api/agentsApi";
import { useGetAdminRateQuery } from "@/store/api/paymentsApi";
import { useAppDispatch, useAppStore } from "@/store/hooks";

export default function PlayersPage() {
  const dispatch = useAppDispatch();
  const store = useAppStore();
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [masterAgentId, setMasterAgentId] = useState<number | null>(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [adjustTarget, setAdjustTarget] = useState<PlayerRow | null>(null);
  const [formMode, setFormMode] = useState<"create" | "edit" | null>(null);
  const [editTarget, setEditTarget] = useState<PlayerRow | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setDebouncedQuery(query.trim());
    }, 300);
    return () => window.clearTimeout(id);
  }, [query]);

  const blockedParam =
    statusFilter === "Blocked"
      ? ("true" as const)
      : statusFilter === "Active"
        ? ("false" as const)
        : undefined;

  const filterKey = `${debouncedQuery}|${statusFilter}|${masterAgentId ?? ""}|${limit}`;

  const listArgs = {
    search: debouncedQuery || undefined,
    blocked: blockedParam,
    masterAgentId: masterAgentId ?? undefined,
    page,
    limit,
  };
  const { data, isFetching, isLoading, isError, error, refetch } =
    useGetAdminPlayersQuery(listArgs, { refetchOnMountOrArgChange: true });
  const { data: agentsData, isLoading: agentsLoading } =
    useGetMasterAgentsQuery();
  const { data: rateData } = useGetAdminRateQuery();
  const mmkPerUsd = Number(rateData?.mmkPerUsd || 4500);

  const [blockPlayer] = useBlockPlayerMutation();
  const [unblockPlayer] = useUnblockPlayerMutation();
  const [adjustBalance, { isLoading: adjusting }] =
    useAdjustPlayerBalanceMutation();
  const [createPlayer, { isLoading: creating }] = useCreatePlayerMutation();
  const [updatePlayer, { isLoading: updating }] = useUpdatePlayerMutation();
  const [deletePlayer] = useDeletePlayerMutation();

  const pageItems = useMemo(
    () => (data?.items ?? []).map(mapAdminPlayerToRow),
    [data],
  );

  const { rows: players, total, hasMore, loadMore, setRows } =
    useServerInfiniteList({
      pageItems,
      total: data?.total,
      page,
      setPage,
      filterKey,
      isFetching,
    });

  const onToggleBlock = useCallback(
    async (id: number, currentlyBlocked: boolean) => {
      setActionError(null);
      setBusyId(id);
      const nextBlocked = !currentlyBlocked;
      const patches = setPlayerBlockedInCache(
        dispatch,
        store.getState(),
        id,
        nextBlocked,
      );
      setRows((prev) => {
        const hide =
          (statusFilter === "Active" && nextBlocked) ||
          (statusFilter === "Blocked" && !nextBlocked);
        if (hide) return prev.filter((p) => p.id !== id);
        return prev.map((p) =>
          p.id === id
            ? {
                ...p,
                isBlocked: nextBlocked,
                status: nextBlocked ? ("Blocked" as const) : ("Active" as const),
              }
            : p,
        );
      });
      try {
        if (currentlyBlocked) {
          await unblockPlayer({ id }).unwrap();
        } else {
          await blockPlayer({ id }).unwrap();
        }
      } catch (err) {
        patches.forEach((patch) => patch.undo());
        setActionError(extractApiError(err, "Could not update player."));
        void refetch();
        setPage(1);
      } finally {
        setBusyId(null);
      }
    },
    [
      blockPlayer,
      dispatch,
      refetch,
      setRows,
      statusFilter,
      store,
      unblockPlayer,
    ],
  );

  const onAdjust = useCallback((player: PlayerRow) => {
    setAdjustTarget(player);
  }, []);

  const onEdit = useCallback((player: PlayerRow) => {
    setEditTarget(player);
    setFormMode("edit");
  }, []);

  async function onAdjustSubmit(input: {
    direction: "credit" | "debit";
    amount: string;
    note?: string;
  }) {
    if (!adjustTarget) return;
    setActionError(null);
    try {
      const result = await adjustBalance({
        id: adjustTarget.id,
        direction: input.direction,
        amount: input.amount,
        note: input.note,
      }).unwrap();
      setPlayerBalanceInCache(
        dispatch,
        store.getState(),
        adjustTarget.id,
        result.balance,
      );
      const nextUsd = Number(result.balance.realBalance);
      setRows((prev) =>
        prev.map((p) =>
          p.id === adjustTarget.id
            ? { ...p, balanceUsd: Number.isFinite(nextUsd) ? nextUsd : p.balanceUsd }
            : p,
        ),
      );
    } catch (err) {
      setActionError(extractApiError(err, "Adjust balance failed."));
      throw err;
    }
  }

  async function onFormSubmit(values: PlayerFormValues) {
    setActionError(null);
    if (formMode === "create") {
      await createPlayer({
        username: values.username!,
        nickname: values.nickname,
        password: values.password!,
        country: values.country,
      }).unwrap();
      setPage(1);
      void refetch();
      return;
    }
    if (formMode === "edit" && editTarget) {
      const updated = await updatePlayer({
        id: editTarget.id,
        body: {
          username: values.username,
          nickname: values.nickname,
          password: values.password,
          country: values.country ?? null,
        },
      }).unwrap();
      replacePlayerInCache(dispatch, store.getState(), updated);
      const mapped = mapAdminPlayerToRow(updated);
      setRows((prev) =>
        prev.map((p) => (p.id === mapped.id ? mapped : p)),
      );
    }
  }

  const onDelete = useCallback(
    async (player: PlayerRow) => {
      const ok = window.confirm(
        `Delete player "${player.username}"?\nOnly allowed if they have no bet/win or payment history.`,
      );
      if (!ok) return;
      setActionError(null);
      setBusyId(player.id);
      const patches = removePlayerFromCache(
        dispatch,
        store.getState(),
        player.id,
      );
      setRows((prev) => prev.filter((p) => p.id !== player.id));
      try {
        await deletePlayer({ id: player.id }).unwrap();
      } catch (err) {
        patches.forEach((patch) => patch.undo());
        setActionError(extractApiError(err, "Could not delete player."));
        void refetch();
        setPage(1);
      } finally {
        setBusyId(null);
      }
    },
    [deletePlayer, dispatch, refetch, setRows, store],
  );

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="font-[family-name:var(--font-cinzel)] text-[1.75rem] font-semibold tracking-[0.14em] text-[#e8c547]">
          PLAYERS
        </h2>
        <div className="mt-2 h-px max-w-[140px] bg-gradient-to-r from-[#d4af37] via-[#d4af37]/70 to-transparent" />
        <p className="mt-2 text-sm text-[#9a9280]">
          Live list from API
          {typeof data?.total === "number" ? ` · ${data.total} total` : ""}
          {isFetching ? " · refreshing…" : ""}
        </p>
      </div>

      <PlayersToolbar
        query={query}
        onQueryChange={setQuery}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        masterAgents={agentsData?.items ?? []}
        masterAgentId={masterAgentId}
        onMasterAgentChange={setMasterAgentId}
        agentsLoading={agentsLoading}
        onCreate={() => {
          setEditTarget(null);
          setFormMode("create");
        }}
      />

      {actionError ? (
        <p className="rounded-lg border border-[#e74c3c]/40 bg-[rgba(120,30,30,0.25)] px-3 py-2 text-sm text-[#ff8f8f]">
          {actionError}
        </p>
      ) : null}

      {isError && players.length === 0 ? (
        <div className="rounded-xl border border-[#e74c3c]/40 bg-[rgba(120,30,30,0.2)] px-4 py-6 text-center">
          <p className="text-sm text-[#ff8f8f]">
            {extractApiError(error, "Could not load players.")}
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
        <PlayersTable
          players={players}
          mmkPerUsd={mmkPerUsd}
          loading={isLoading && players.length === 0}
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
          onToggleBlock={onToggleBlock}
          onAdjust={onAdjust}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      )}

      {adjustTarget ? (
        <AdjustBalanceModal
          player={adjustTarget}
          mmkPerUsd={mmkPerUsd}
          busy={adjusting}
          onClose={() => setAdjustTarget(null)}
          onSubmit={onAdjustSubmit}
        />
      ) : null}

      {formMode ? (
        <PlayerFormModal
          key={`${formMode}-${editTarget?.id ?? "new"}`}
          mode={formMode}
          player={editTarget}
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
