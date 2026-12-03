"use client";

import { useCallback, useMemo, useState } from "react";
import { PaymentsTable } from "@/components/payments/PaymentsTable";
import { mapAdminPaymentToRow } from "@/components/payments/payments-data";
import { useServerInfiniteList } from "@/hooks/useServerInfiniteList";
import { extractApiError } from "@/lib/extractApiError";
import { setPlayerBalanceInCache } from "@/store/api/playersApi";
import {
  applyPaymentStatusInCache,
  useApprovePaymentMutation,
  useGetAdminPaymentsQuery,
  useGetAdminRateQuery,
  useRejectPaymentMutation,
} from "@/store/api/paymentsApi";
import { useAppDispatch, useAppStore } from "@/store/hooks";

type StatusTab = "all" | "pending" | "approved";

export default function PaymentsPage() {
  const dispatch = useAppDispatch();
  const store = useAppStore();
  const [statusTab, setStatusTab] = useState<StatusTab>("all");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [actionId, setActionId] = useState<number | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const { data: rateData, isLoading: rateLoading } = useGetAdminRateQuery();
  const filterKey = `${statusTab}|${limit}`;
  const {
    data: paymentsData,
    isFetching: paymentsFetching,
    isLoading: paymentsLoading,
    isError,
    error,
    refetch,
  } = useGetAdminPaymentsQuery({
    status: statusTab === "all" ? undefined : statusTab,
    page,
    limit,
  });

  const [approvePayment] = useApprovePaymentMutation();
  const [rejectPayment] = useRejectPaymentMutation();

  const pageItems = useMemo(
    () => (paymentsData?.items ?? []).map(mapAdminPaymentToRow),
    [paymentsData],
  );

  const { rows: payments, total, hasMore, loadMore, setRows } =
    useServerInfiniteList({
      pageItems,
      total: paymentsData?.total,
      page,
      setPage,
      filterKey,
      isFetching: paymentsFetching,
    });

  const rate = Number(rateData?.mmkPerUsd ?? 0);

  const onApprove = useCallback(
    async (id: number) => {
      setActionError(null);
      setActionId(id);
      const patches = applyPaymentStatusInCache(
        dispatch,
        store.getState(),
        id,
        "approved",
      );
      if (statusTab === "pending") {
        setRows((prev) => prev.filter((p) => p.id !== id));
      } else {
        setRows((prev) =>
          prev.map((p) => (p.id === id ? { ...p, status: "approved" } : p)),
        );
      }
      try {
        const result = await approvePayment({ id }).unwrap();
        applyPaymentStatusInCache(
          dispatch,
          store.getState(),
          id,
          "approved",
          result.payment,
        );
        if (result.balance?.realBalance) {
          setPlayerBalanceInCache(
            dispatch,
            store.getState(),
            result.payment.playerId,
            result.balance,
          );
        }
      } catch (err) {
        patches.forEach((patch) => patch.undo());
        setActionError(extractApiError(err, "Approve failed."));
        void refetch();
        setPage(1);
      } finally {
        setActionId(null);
      }
    },
    [approvePayment, dispatch, refetch, setRows, statusTab, store],
  );

  const onReject = useCallback(
    async (id: number) => {
      setActionError(null);
      setActionId(id);
      const patches = applyPaymentStatusInCache(
        dispatch,
        store.getState(),
        id,
        "rejected",
      );
      if (statusTab === "pending" || statusTab === "approved") {
        setRows((prev) => prev.filter((p) => p.id !== id));
      } else {
        setRows((prev) =>
          prev.map((p) => (p.id === id ? { ...p, status: "rejected" } : p)),
        );
      }
      try {
        const payment = await rejectPayment({ id }).unwrap();
        applyPaymentStatusInCache(
          dispatch,
          store.getState(),
          id,
          "rejected",
          payment,
        );
      } catch (err) {
        patches.forEach((patch) => patch.undo());
        setActionError(extractApiError(err, "Reject failed."));
        void refetch();
        setPage(1);
      } finally {
        setActionId(null);
      }
    },
    [dispatch, refetch, rejectPayment, setRows, statusTab, store],
  );

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="font-[family-name:var(--font-cinzel)] text-[1.75rem] font-semibold tracking-[0.12em] text-[#e8c547]">
            CASHIER DESK
          </h2>
          <div className="mt-2 mb-2 flex max-w-[220px] items-center gap-2 text-[#d4af37]">
            <span className="h-px flex-1 bg-gradient-to-r from-[#d4af37] to-[#d4af37]/30" />
            <span className="text-[0.45rem]">◆</span>
            <span className="h-px flex-1 bg-gradient-to-l from-[#d4af37] to-[#d4af37]/30" />
          </div>
          <p className="text-[0.72rem] font-semibold tracking-[0.2em] text-[#8a8070]">
            DEPOSIT &amp; CASHOUT REQUESTS
            {typeof paymentsData?.total === "number"
              ? ` · ${paymentsData.total} total`
              : ""}
          </p>
        </div>

        <span className="inline-flex items-center rounded-full border border-[#d4af37]/50 bg-[rgba(120,90,20,0.25)] px-3 py-1.5 text-[0.72rem] font-semibold tracking-wide text-[#e8c547]">
          1 USD ={" "}
          {rateLoading ? "…" : (rate || 0).toLocaleString("en-US")} MMK
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          [
            ["all", "All"],
            ["pending", "Pending"],
            ["approved", "Approved"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setStatusTab(key)}
            className={`rounded-full border px-3.5 py-1.5 text-[0.72rem] font-semibold tracking-[0.12em] transition ${
              statusTab === key
                ? "border-[#d4af37] bg-[rgba(120,90,20,0.35)] text-[#e8c547]"
                : "border-[#3a3220] bg-[#121212] text-[#c5bba3] hover:border-[#d4af37]/45"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {isError && payments.length === 0 ? (
        <div className="rounded-xl border border-[#e74c3c]/40 bg-[rgba(120,30,30,0.2)] px-4 py-6 text-center">
          <p className="text-sm text-[#ff8f8f]">
            {extractApiError(error, "Could not load payments.")}
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="mt-3 rounded-md border border-[#d4af37]/50 px-3 py-1.5 text-xs font-semibold text-[#e8c547]"
          >
            Retry
          </button>
        </div>
      ) : (
        <PaymentsTable
          payments={payments}
          loading={paymentsLoading && payments.length === 0}
          loadingMore={paymentsFetching && page > 1}
          actionId={actionId}
          error={actionError}
          page={page}
          limit={limit}
          total={total}
          hasMore={hasMore}
          onPageChange={setPage}
          onLimitChange={(next) => {
            setLimit(next);
            setPage(1);
          }}
          onLoadMore={loadMore}
          onRefresh={() => {
            setActionError(null);
            setPage(1);
            void refetch();
          }}
          onApprove={onApprove}
          onReject={onReject}
        />
      )}
    </div>
  );
}
