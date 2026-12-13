import { baseApi } from "./baseApi";

export type SummaryPeriod = "day" | "week" | "month";

export type SummaryRow = {
  periodKey: string;
  label: string;
  startKey: string;
  endKey: string;
  totalBetUsd: string;
  totalWinUsd: string;
  agentResultUsd: string;
  playerNetUsd: string;
  totalWinFeeUsd: string;
  totalDepositUsd: string;
  totalDepositFeeUsd: string;
  totalFeeUsd: string;
  totalBetMmk: string;
  totalWinMmk: string;
  agentResultMmk: string;
  totalFeeMmk: string;
  betCount: number;
  winCount: number;
  depositCount: number;
};

export type SummariesResponse = {
  period: SummaryPeriod;
  page: number;
  limit: number;
  total: number;
  mmkPerUsd: string;
  timezone: string;
  items: SummaryRow[];
};

export const summariesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAdminSummaries: build.query<
      SummariesResponse,
      {
        period?: SummaryPeriod;
        date?: string;
        agentId?: number;
        masterId?: number;
        page?: number;
        limit?: number;
      }
    >({
      query: (params) => ({
        url: "/admin/summaries",
        params: {
          period: params.period ?? "day",
          date: params.date || undefined,
          agentId: params.agentId,
          masterId: params.masterId,
          page: params.page ?? 1,
          limit: params.limit ?? 20,
        },
      }),
      providesTags: ["Summaries"],
    }),
  }),
});

export const { useGetAdminSummariesQuery } = summariesApi;
