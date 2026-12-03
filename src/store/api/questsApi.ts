import { baseApi } from "./baseApi";

export type QuestGoalType = "bet" | "win" | "deposit" | "login";

export type AdminQuestItem = {
  id: number;
  title: string;
  description: string | null;
  goalType: QuestGoalType | string;
  goalLabel: string;
  targetValue: string;
  targetDisplay?: string;
  rewardUsd: string;
  rewardMmk: string;
  isActive: boolean;
  createdAt: string;
  playerCount: number;
};

export type AdminQuestsListArgs = {
  active?: "true" | "false";
  page?: number;
  limit?: number;
} | void;

export type AdminQuestsListResponse = {
  page: number;
  limit: number;
  total: number;
  items: AdminQuestItem[];
};

export const questsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAdminQuests: build.query<AdminQuestsListResponse, AdminQuestsListArgs>({
      query: (params) => ({
        url: "/admin/quests",
        params: {
          page: params?.page ?? 1,
          limit: params?.limit ?? 20,
          active: params?.active,
        },
      }),
      providesTags: ["Quests"],
    }),
    createAdminQuest: build.mutation<
      AdminQuestItem,
      {
        title: string;
        description?: string;
        goalType: QuestGoalType;
        targetValue: string;
        rewardMmk: string;
      }
    >({
      query: (body) => ({
        url: "/admin/quests",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Quests"],
    }),
    activateAdminQuest: build.mutation<AdminQuestItem, number>({
      query: (id) => ({
        url: `/admin/quests/${id}/activate`,
        method: "PATCH",
      }),
      invalidatesTags: ["Quests"],
    }),
    deactivateAdminQuest: build.mutation<AdminQuestItem, number>({
      query: (id) => ({
        url: `/admin/quests/${id}/deactivate`,
        method: "PATCH",
      }),
      invalidatesTags: ["Quests"],
    }),
    deleteAdminQuest: build.mutation<{ ok: boolean; id: number }, number>({
      query: (id) => ({
        url: `/admin/quests/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Quests"],
    }),
  }),
});

export const {
  useGetAdminQuestsQuery,
  useCreateAdminQuestMutation,
  useActivateAdminQuestMutation,
  useDeactivateAdminQuestMutation,
  useDeleteAdminQuestMutation,
} = questsApi;
