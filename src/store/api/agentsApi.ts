import { baseApi } from "./baseApi";

export type MasterAgentItem = {
  id: number;
  username: string;
  displayName: string;
  phone: string | null;
  role: string;
  isActive: boolean;
  createdAt: string;
  balanceMmk: string;
  subAgentCount: number;
  directPlayerCount: number;
};

export type SubAgentItem = {
  id: number;
  username: string;
  displayName: string;
  role: string;
  isActive: boolean;
  parentId: number | null;
  parentName: string | null;
  playerCount: number;
};

export type MasterBalanceRequestItem = {
  id: number;
  masterId: number;
  amountMmk: string;
  status: string;
  note: string | null;
  reviewerNote: string | null;
  reviewedAt: string | null;
  createdAt: string;
  master: {
    id: number;
    username: string | null;
    displayName: string | null;
    balanceMmk: string | null;
  } | null;
};

export type MasterAgentsListArgs = {
  search?: string;
  active?: "true" | "false";
  page?: number;
  limit?: number;
} | void;

export type MasterAgentsListResponse = {
  page: number;
  limit: number;
  total: number;
  items: MasterAgentItem[];
};

export const agentsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getMasterAgents: build.query<MasterAgentsListResponse, MasterAgentsListArgs>({
      query: (params) => ({
        url: "/admin/agents",
        params: {
          search: params?.search || undefined,
          active: params?.active,
          page: params?.page ?? 1,
          limit: params?.limit ?? 100,
        },
      }),
      providesTags: ["Agents"],
    }),
    getSubAgents: build.query<{ items: SubAgentItem[] }, void>({
      query: () => "/admin/agents/subs",
      providesTags: ["Agents"],
    }),
    createMasterAgent: build.mutation<
      MasterAgentItem,
      {
        username: string;
        displayName: string;
        phone: string;
        password: string;
        initialBalanceMmk?: string;
      }
    >({
      query: (body) => ({
        url: "/admin/agents",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Agents"],
    }),
    updateMasterAgent: build.mutation<
      MasterAgentItem,
      {
        id: number;
        body: {
          username?: string;
          displayName?: string;
          phone?: string;
          password?: string;
        };
      }
    >({
      query: ({ id, body }) => ({
        url: `/admin/agents/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Agents"],
    }),
    adjustMasterAgentBalance: build.mutation<
      { id: number; balanceMmk: string },
      {
        id: number;
        direction: "credit" | "debit";
        amountMmk: string;
        note?: string;
      }
    >({
      query: ({ id, ...body }) => ({
        url: `/admin/agents/${id}/adjust-balance`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["Agents", "AgentBalanceRequests"],
    }),
    getMasterBalanceRequests: build.query<
      {
        page: number;
        limit: number;
        total: number;
        items: MasterBalanceRequestItem[];
      },
      { status?: string; page?: number; limit?: number } | void
    >({
      query: (params) => ({
        url: "/admin/agents/balance-requests",
        params: {
          status: params?.status || undefined,
          page: params?.page ?? 1,
          limit: params?.limit ?? 20,
        },
      }),
      providesTags: ["AgentBalanceRequests"],
    }),
    approveMasterBalanceRequest: build.mutation<
      MasterBalanceRequestItem,
      { id: number; note?: string }
    >({
      query: ({ id, note }) => ({
        url: `/admin/agents/balance-requests/${id}/approve`,
        method: "POST",
        body: { note },
      }),
      invalidatesTags: ["AgentBalanceRequests", "Agents"],
    }),
    rejectMasterBalanceRequest: build.mutation<
      MasterBalanceRequestItem,
      { id: number; note?: string }
    >({
      query: ({ id, note }) => ({
        url: `/admin/agents/balance-requests/${id}/reject`,
        method: "POST",
        body: { note },
      }),
      invalidatesTags: ["AgentBalanceRequests"],
    }),
    activateMasterAgent: build.mutation<{ id: number; isActive: boolean }, number>({
      query: (id) => ({
        url: `/admin/agents/${id}/activate`,
        method: "PATCH",
      }),
      invalidatesTags: ["Agents"],
    }),
    deactivateMasterAgent: build.mutation<{ id: number; isActive: boolean }, number>({
      query: (id) => ({
        url: `/admin/agents/${id}/deactivate`,
        method: "PATCH",
      }),
      invalidatesTags: ["Agents"],
    }),
  }),
});

export const {
  useGetMasterAgentsQuery,
  useGetSubAgentsQuery,
  useCreateMasterAgentMutation,
  useUpdateMasterAgentMutation,
  useAdjustMasterAgentBalanceMutation,
  useGetMasterBalanceRequestsQuery,
  useApproveMasterBalanceRequestMutation,
  useRejectMasterBalanceRequestMutation,
  useActivateMasterAgentMutation,
  useDeactivateMasterAgentMutation,
} = agentsApi;
