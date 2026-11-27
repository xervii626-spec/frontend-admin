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

  useEffect(() => {
    const id = window.setTimeout(() => {
      setDebouncedQuery(query.trim());
      setPage(1);
    }, 300);
    return () => window.clearTimeout(id);
  }, [query]);

  const blockedParam =
    statusFilter === "Blocked"
      ? ("true" as const)
      : statusFilter === "Active"
        ? ("false" as const)
        : undefined;

  const listArgs = {
    search: debouncedQuery || undefined,
    blocked: blockedParam,
    masterAgentId: masterAgentId ?? undefined,
    page,
    limit,
  };
  const { data, isFetching, isError, error, refetch } = useGetAdminPlayersQuery(
    listArgs,
    { refetchOnMountOrArgChange: true },
  );
  const { data: agentsData, isLoading: agentsLoading } = useGetMasterAgentsQuery();
  const { data: rateData } = useGetAdminRateQuery();
  const mmkPerUsd = Number(rateData?.mmkPerUsd || 4500);

  const [blockPlayer] = useBlockPlayerMutation();
  const [unblockPlayer] = useUnblockPlayerMutation();
  const [adjustBalance, { isLoading: adjusting }] =
    useAdjustPlayerBalanceMutation();
  const [createPlayer, { isLoading: creating }] = useCreatePlayerMutation();
  const [updatePlayer, { isLoading: updating }] = useUpdatePlayerMutation();
  const [deletePlayer] = useDeletePlayerMutation();
  const [actionError, setActionError] = useState<string | null>(null);

  // While filter/search is fetching, clear rows so cached previous filter
  // does not stay on screen.
  const players = useMemo(
    () => (isFetching ? [] : (data?.items ?? []).map(mapAdminPlayerToRow)),
    [data, isFetching],
  );
  const total = data?.total ?? 0;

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
      try {
        if (currentlyBlocked) {
          await unblockPlayer({ id }).unwrap();
        } else {
          await blockPlayer({ id }).unwrap();
        }
      } catch (err) {
        patches.forEach((patch) => patch.undo());
        setActionError(extractError(err));
      } finally {
        setBusyId(null);
      }
    },
    [blockPlayer, dispatch, store, unblockPlayer],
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
      return;
    }
    if (formMode === "edit" && editTarget) {
      const updated = await updatePlayer({
        id: editTarget.id,
        body: {
          nickname: values.nickname,
          password: values.password,
          country: values.country ?? null,
        },
      }).unwrap();
      replacePlayerInCache(dispatch, store.getState(), updated);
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
      const patches = removePlayerFromCache(dispatch, store.getState(), player.id);
      try {
        await deletePlayer({ id: player.id }).unwrap();
      } catch (err) {
        patches.forEach((patch) => patch.undo());
        setActionError(extractError(err));
      } finally {
        setBusyId(null);
      }
    },
    [deletePlayer, dispatch, store],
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
        onStatusFilterChange={(next) => {
          setStatusFilter(next);
          setPage(1);
        }}
        masterAgents={agentsData?.items ?? []}
        masterAgentId={masterAgentId}
        onMasterAgentChange={(next) => {
          setMasterAgentId(next);
          setPage(1);
        }}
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

      {isError ? (
        <div className="rounded-xl border border-[#e74c3c]/40 bg-[rgba(120,30,30,0.2)] px-4 py-6 text-center">
          <p className="text-sm text-[#ff8f8f]">{extractError(error)}</p>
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
          loading={isFetching}
          busyId={busyId}
          page={page}
          limit={limit}
          total={total}
          onPageChange={setPage}
          onLimitChange={(next) => {
            setLimit(next);
            setPage(1);
          }}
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

function extractError(err: unknown): string {
  if (err && typeof err === "object" && "data" in err) {
    const data = (err as { data?: { message?: unknown } }).data;
    const message = data?.message;
    if (Array.isArray(message)) return message.join(", ");
    if (typeof message === "string" && message.trim()) return message;
  }
  if (err && typeof err === "object" && "status" in err) {
    const status = (err as { status?: number | string }).status;
    if (status === 401) return "Admin session expired. Please log in again.";
    if (status === "FETCH_ERROR") {
      return "Cannot reach API. Is the backend running?";
    }
  }
  return "Could not load players.";
}
