import { baseApi } from "./baseApi";

export type BigWinThresholdItem = {
  id: number;
  amountMmk: string;
  label: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export const settingsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getTelegramRegister: build.query<{ telegramRegisterUrl: string }, void>({
      query: () => "/admin/settings/telegram-register",
      providesTags: ["Settings"],
    }),
    setTelegramRegister: build.mutation<
      { key: string; telegramRegisterUrl: string },
      { telegramRegisterUrl: string }
    >({
      query: (body) => ({
        url: "/admin/settings/telegram-register",
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Settings"],
    }),
    getDailyLoginBonus: build.query<
      {
        dailyLoginBonusUsd: string;
        pendingDailyLoginBonusUsd: string | null;
        pendingFrom: string | null;
        appliesNextYangonDay: boolean;
        timezone: string;
      },
      void
    >({
      query: () => "/admin/settings/daily-login-bonus",
      providesTags: ["Settings"],
    }),
    setDailyLoginBonus: build.mutation<
      {
        key: string;
        dailyLoginBonusUsd: string;
        pendingDailyLoginBonusUsd: string;
        pendingFrom: string;
        appliesNextYangonDay: boolean;
        timezone: string;
      },
      { dailyLoginBonusUsd: string }
    >({
      query: (body) => ({
        url: "/admin/settings/daily-login-bonus",
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Settings"],
    }),
    getBigWinThresholds: build.query<
      {
        effectiveThresholdMmk: string;
        items: BigWinThresholdItem[];
      },
      void
    >({
      query: () => "/admin/settings/big-win-thresholds",
      providesTags: ["Settings"],
    }),
    createBigWinThreshold: build.mutation<
      BigWinThresholdItem,
      { amountMmk: string; label?: string }
    >({
      query: (body) => ({
        url: "/admin/settings/big-win-thresholds",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Settings"],
    }),
    updateBigWinThreshold: build.mutation<
      BigWinThresholdItem,
      {
        id: number;
        amountMmk?: string;
        label?: string | null;
        isActive?: boolean;
      }
    >({
      query: ({ id, ...body }) => ({
        url: `/admin/settings/big-win-thresholds/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Settings"],
    }),
    deleteBigWinThreshold: build.mutation<{ ok: boolean }, { id: number }>({
      query: ({ id }) => ({
        url: `/admin/settings/big-win-thresholds/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Settings"],
    }),
  }),
});

export const {
  useGetTelegramRegisterQuery,
  useSetTelegramRegisterMutation,
  useGetDailyLoginBonusQuery,
  useSetDailyLoginBonusMutation,
  useGetBigWinThresholdsQuery,
  useCreateBigWinThresholdMutation,
  useUpdateBigWinThresholdMutation,
  useDeleteBigWinThresholdMutation,
} = settingsApi;
