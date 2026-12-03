import { baseApi } from "./baseApi";

export type MasterAgentItem = {
  id: number;
  username: string;
  displayName: string;
  phone: string | null;
  role: string;
  isActive: boolean;
  createdAt: string;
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
      { username: string; displayName: string; phone: string; password: string }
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
        body: { displayName?: string; phone?: string; password?: string };
      }
    >({
      query: ({ id, body }) => ({
        url: `/admin/agents/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["Agents"],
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
  useActivateMasterAgentMutation,
  useDeactivateMasterAgentMutation,
} = agentsApi;
