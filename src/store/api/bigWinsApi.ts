import { baseApi } from "./baseApi";

export type AdminBigWinItem = {
  id: number;
  playerId: number;
  username: string;
  nickname: string;
  amountUsd: string;
  amountMmk: string;
  rateUsed: string;
  gameId: number | null;
  gameName?: string | null;
  gameLabel?: string | null;
  agentId: number | null;
  agentUsername?: string | null;
  agentDisplayName?: string | null;
  agentRole?: string | null;
  createdAt: string;
};

export type AdminBigWinsListArgs = {
  page?: number;
  limit?: number;
} | void;

export type AdminBigWinsListResponse = {
  page: number;
  limit: number;
  total: number;
  items: AdminBigWinItem[];
};

export const bigWinsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAdminBigWins: build.query<AdminBigWinsListResponse, AdminBigWinsListArgs>({
      query: (params) => ({
        url: "/admin/big-wins",
        params: {
          page: params?.page ?? 1,
          limit: params?.limit ?? 20,
        },
      }),
      providesTags: ["BigWins"],
    }),
  }),
});

export const { useGetAdminBigWinsQuery } = bigWinsApi;
