import type { AppDispatch, RootState } from "../store";
import { baseApi } from "./baseApi";

export type AdminPlayerWallet = {
  realBalance: string;
  bonusMoney: string;
  frozenMoney: string;
  bonusWin: string;
};

export type AdminPlayerItem = {
  id: number;
  username: string;
  nickname: string;
  currency: string;
  country: string | null;
  isBlocked: boolean;
  createdAt: string;
  agentId?: number | null;
  masterAgentId?: number | null;
  masterAgentName?: string | null;
  subAgentId?: number | null;
  subAgentName?: string | null;
  wallet: AdminPlayerWallet | null;
};

export type AdminPlayersListResponse = {
  page: number;
  limit: number;
  total: number;
  items: AdminPlayerItem[];
};

export type AdminPlayersListArgs =
  | {
      search?: string;
      blocked?: "true" | "false";
      masterAgentId?: number;
      page?: number;
      limit?: number;
    }
  | void;

export type AdjustBalanceResult = {
  playerId: number;
  direction: "credit" | "debit";
  amount: string;
  balance: {
    realBalance: string;
    bonusMoney: string;
    frozenMoney: string;
    bonusWin: string;
  };
  ledgerId: number;
};

export type CreatePlayerBody = {
  username: string;
  nickname: string;
  password: string;
  currency?: string;
  country?: string;
};

export type UpdatePlayerBody = {
  username?: string;
  nickname?: string;
  password?: string;
  country?: string | null;
};

export const playersApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAdminPlayers: build.query<AdminPlayersListResponse, AdminPlayersListArgs>({
      query: (params) => ({
        url: "/admin/players",
        params: {
          search: params?.search || undefined,
          blocked: params?.blocked,
          masterAgentId: params?.masterAgentId,
          page: params?.page ?? 1,
          limit: params?.limit ?? 50,
        },
      }),
      providesTags: ["Players"],
    }),
    createPlayer: build.mutation<AdminPlayerItem, CreatePlayerBody>({
      query: (body) => ({
        url: "/admin/players",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Players"],
    }),
    updatePlayer: build.mutation<
      AdminPlayerItem,
      { id: number; body: UpdatePlayerBody }
    >({
      query: ({ id, body }) => ({
        url: `/admin/players/${id}`,
        method: "PATCH",
        body,
      }),
    }),
    deletePlayer: build.mutation<{ ok: boolean; id: number }, { id: number }>({
      query: ({ id }) => ({
        url: `/admin/players/${id}`,
        method: "DELETE",
      }),
    }),
    blockPlayer: build.mutation<AdminPlayerItem, { id: number }>({
      query: ({ id }) => ({
        url: `/admin/players/${id}/block`,
        method: "PATCH",
      }),
    }),
    unblockPlayer: build.mutation<AdminPlayerItem, { id: number }>({
      query: ({ id }) => ({
        url: `/admin/players/${id}/unblock`,
        method: "PATCH",
      }),
    }),
    adjustPlayerBalance: build.mutation<
      AdjustBalanceResult,
      { id: number; direction: "credit" | "debit"; amount: string; note?: string }
    >({
      query: ({ id, ...body }) => ({
        url: `/admin/players/${id}/adjust-balance`,
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useGetAdminPlayersQuery,
  useCreatePlayerMutation,
  useUpdatePlayerMutation,
  useDeletePlayerMutation,
  useBlockPlayerMutation,
  useUnblockPlayerMutation,
  useAdjustPlayerBalanceMutation,
} = playersApi;

function playerListArgs(
  args: AdminPlayersListArgs,
): Exclude<AdminPlayersListArgs, void> | undefined {
  return args && typeof args === "object" ? args : undefined;
}

function patchPlayerLists(
  dispatch: AppDispatch,
  state: RootState,
  recipe: (
    draft: AdminPlayersListResponse,
    args: AdminPlayersListArgs,
  ) => void,
) {
  const entries = playersApi.util.selectInvalidatedBy(state, ["Players"]);
  return entries
    .filter((entry) => entry.endpointName === "getAdminPlayers")
    .map((entry) =>
      dispatch(
        playersApi.util.updateQueryData(
          "getAdminPlayers",
          entry.originalArgs as AdminPlayersListArgs,
          (draft) => recipe(draft, entry.originalArgs as AdminPlayersListArgs),
        ),
      ),
    );
}

export function setPlayerBlockedInCache(
  dispatch: AppDispatch,
  state: RootState,
  id: number,
  isBlocked: boolean,
) {
  return patchPlayerLists(dispatch, state, (draft, args) => {
    const blocked = playerListArgs(args)?.blocked;
    const idx = draft.items.findIndex((player) => player.id === id);
    const hide =
      (blocked === "false" && isBlocked) || (blocked === "true" && !isBlocked);
    if (idx >= 0 && hide) {
      draft.items.splice(idx, 1);
      draft.total = Math.max(0, draft.total - 1);
      return;
    }
    if (idx >= 0) draft.items[idx].isBlocked = isBlocked;
  });
}

export function removePlayerFromCache(
  dispatch: AppDispatch,
  state: RootState,
  id: number,
) {
  return patchPlayerLists(dispatch, state, (draft) => {
    const idx = draft.items.findIndex((player) => player.id === id);
    if (idx < 0) return;
    draft.items.splice(idx, 1);
    draft.total = Math.max(0, draft.total - 1);
  });
}

export function setPlayerBalanceInCache(
  dispatch: AppDispatch,
  state: RootState,
  id: number,
  balance: AdjustBalanceResult["balance"] | { realBalance: string },
) {
  return patchPlayerLists(dispatch, state, (draft) => {
    const row = draft.items.find((player) => player.id === id);
    if (!row) return;
    row.wallet = {
      realBalance: balance.realBalance,
      bonusMoney: "bonusMoney" in balance ? balance.bonusMoney : (row.wallet?.bonusMoney ?? "0"),
      frozenMoney:
        "frozenMoney" in balance ? balance.frozenMoney : (row.wallet?.frozenMoney ?? "0"),
      bonusWin: "bonusWin" in balance ? balance.bonusWin : (row.wallet?.bonusWin ?? "0"),
    };
  });
}

export function replacePlayerInCache(
  dispatch: AppDispatch,
  state: RootState,
  item: AdminPlayerItem,
) {
  return patchPlayerLists(dispatch, state, (draft) => {
    const idx = draft.items.findIndex((player) => player.id === item.id);
    if (idx >= 0) draft.items[idx] = item;
  });
}
