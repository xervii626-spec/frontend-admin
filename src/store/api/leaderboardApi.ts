import { baseApi } from "./baseApi";

export type LeaderboardMetric = "win" | "bet" | "net" | "biggest";
export type LeaderboardPeriod = "day" | "week" | "all";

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
        period?: LeaderboardPeriod;
        limit?: number;
      }
    >({
      query: ({ metric = "win", period = "day", limit = 50 }) => ({
        url: "/admin/leaderboard",
        params: { metric, period, limit },
      }),
      providesTags: ["Leaderboard"],
    }),
  }),
});

export const { useGetAdminLeaderboardQuery } = leaderboardApi;
