import type { AppDispatch, RootState } from "../store";
import { baseApi } from "./baseApi";

export type AdminRateResponse = {
  mmkPerUsd: string;
  walletCurrency: string;
  displayCurrency: string;
};

export type AdminPaymentPlayer = {
  id: number;
  username: string;
  nickname: string;
};

export type AdminPaymentItem = {
  id: number;
  playerId: number;
  type: "deposit" | "withdraw" | string;
  status: "pending" | "approved" | "rejected" | "cancelled" | string;
  amountMmk: string;
  amountUsd: string;
  rateUsed: string;
  method: string | null;
  reference: string | null;
  playerNote: string | null;
  adminNote: string | null;
  createdAt: string;
  reviewedAt: string | null;
  player?: AdminPaymentPlayer;
};

export type AdminPaymentListResponse = {
  page: number;
  limit: number;
  total: number;
  items: AdminPaymentItem[];
};

export type AdminPaymentListArgs =
  | { status?: string; type?: string; page?: number; limit?: number }
  | void;

export type AdminPaymentApproveResult = {
  payment: AdminPaymentItem;
  balance: { realBalance: string };
  ledgerId: number;
};

export const paymentsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getAdminRate: build.query<AdminRateResponse, void>({
      query: () => "/admin/payments/rate",
      providesTags: ["Rate"],
    }),
    setAdminRate: build.mutation<
      { key: string; mmkPerUsd: string },
      { mmkPerUsd: string }
    >({
      query: (body) => ({
        url: "/admin/payments/rate",
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Rate"],
    }),
    getAdminPayments: build.query<AdminPaymentListResponse, AdminPaymentListArgs>({
      query: (params) => ({
        url: "/admin/payments",
        params: {
          page: params?.page ?? 1,
          limit: params?.limit ?? 50,
          // omit status => all; pass "pending" | "approved" | ... to filter
          ...(params?.status ? { status: params.status } : {}),
          ...(params?.type ? { type: params.type } : {}),
        },
      }),
      providesTags: ["Payments"],
    }),
    approvePayment: build.mutation<
      AdminPaymentApproveResult,
      { id: number; adminNote?: string }
    >({
      query: ({ id, adminNote }) => ({
        url: `/admin/payments/${id}/approve`,
        method: "POST",
        body: adminNote ? { adminNote } : {},
      }),
    }),
    rejectPayment: build.mutation<
      AdminPaymentItem,
      { id: number; adminNote?: string }
    >({
      query: ({ id, adminNote }) => ({
        url: `/admin/payments/${id}/reject`,
        method: "POST",
        body: adminNote ? { adminNote } : {},
      }),
    }),
  }),
});

export const {
  useGetAdminRateQuery,
  useSetAdminRateMutation,
  useGetAdminPaymentsQuery,
  useApprovePaymentMutation,
  useRejectPaymentMutation,
} = paymentsApi;

function listArgs(args: AdminPaymentListArgs): Exclude<AdminPaymentListArgs, void> | undefined {
  return args && typeof args === "object" ? args : undefined;
}

/** Update every cached payment page in place so Approve/Reject does not reload the table. */
export function applyPaymentStatusInCache(
  dispatch: AppDispatch,
  state: RootState,
  id: number,
  status: string,
  payment?: AdminPaymentItem,
) {
  const entries = paymentsApi.util.selectInvalidatedBy(state, ["Payments"]);
  return entries
    .filter((entry) => entry.endpointName === "getAdminPayments")
    .map((entry) =>
      dispatch(
        paymentsApi.util.updateQueryData(
          "getAdminPayments",
          entry.originalArgs as AdminPaymentListArgs,
          (draft) => {
            const params = listArgs(entry.originalArgs as AdminPaymentListArgs);
            const filter = params?.status;
            const belongs = !filter || filter === status;
            const idx = draft.items.findIndex((item) => item.id === id);
            if (idx >= 0) {
              if (!belongs) {
                draft.items.splice(idx, 1);
                draft.total = Math.max(0, draft.total - 1);
                return;
              }
              if (payment) draft.items[idx] = payment;
              else draft.items[idx].status = status;
              return;
            }
            if (!payment || !belongs) return;
            if (draft.items.some((item) => item.id === payment.id)) return;
            draft.items.unshift(payment);
            draft.total += 1;
            const limit = params?.limit ?? draft.limit;
            if (draft.items.length > limit) draft.items.pop();
          },
        ),
      ),
    );
}
