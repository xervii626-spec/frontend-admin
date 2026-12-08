import { baseApi } from "./baseApi";

export type LeaderboardMetric = "win" | "bet" | "net" | "biggest";
export type LeaderboardPeriod = "day" | "week" | "all" | "custom";

export type LeaderboardRow = {
  rank: number;
  playerId?: number;
  displayName: string;
  username?: string;
  valueUsd: string;
  valueMmk: string;
};

export type LeaderboardResponse = {
  metric: LeaderboardMetric;
  period: LeaderboardPeriod;
  periodKey: string;
  startDate?: string | null;
  endDate?: string | null;
  timezone: string;
  mmkPerUsd: string;
  items: LeaderboardRow[];
};

export const leaderboardApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAdminLeaderboard: build.query<
      LeaderboardResponse,
      {
        metric?: LeaderboardMetric;
        period?: Exclude<LeaderboardPeriod, "custom">;
        startDate?: string;
        endDate?: string;
        limit?: number;
      }
    >({
      query: ({
        metric = "win",
        period = "day",
        startDate,
        endDate,
        limit = 50,
      }) => ({
        url: "/admin/leaderboard",
        params: startDate
          ? {
              metric,
              startDate,
              ...(endDate ? { endDate } : {}),
              limit,
            }
          : { metric, period, limit },
      }),
      providesTags: ["Leaderboard"],
    }),
  }),
});

export const { useGetAdminLeaderboardQuery } = leaderboardApi;
