import { baseApi } from "./baseApi";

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
    getBigWinThreshold: build.query<{ bigWinThresholdMmk: string }, void>({
      query: () => "/admin/settings/big-win-threshold",
      providesTags: ["Settings"],
    }),
    setBigWinThreshold: build.mutation<
      { key: string; bigWinThresholdMmk: string },
      { bigWinThresholdMmk: string }
    >({
      query: (body) => ({
        url: "/admin/settings/big-win-threshold",
        method: "PUT",
        body,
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
  useGetBigWinThresholdQuery,
  useSetBigWinThresholdMutation,
} = settingsApi;
