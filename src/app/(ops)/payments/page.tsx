"use client";

import { useCallback, useMemo, useState } from "react";
import { PaymentsClock } from "@/components/layout/LocalClock";
import { PaymentsTable } from "@/components/payments/PaymentsTable";
import { mapAdminPaymentToRow } from "@/components/payments/payments-data";
import { setPlayerBalanceInCache } from "@/store/api/playersApi";
import {
  applyPaymentStatusInCache,
  useApprovePaymentMutation,
  useGetAdminPaymentsQuery,
  useGetAdminRateQuery,
  useRejectPaymentMutation,
} from "@/store/api/paymentsApi";
import { useAppDispatch, useAppStore } from "@/store/hooks";

type StatusTab = "pending" | "approved" | "all";

export default function PaymentsPage() {
  const dispatch = useAppDispatch();
  const store = useAppStore();
  const [statusTab, setStatusTab] = useState<StatusTab>("pending");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [actionId, setActionId] = useState<number | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const { data: rateData, isLoading: rateLoading } = useGetAdminRateQuery();
  const {
    data: paymentsData,
    isFetching: paymentsFetching,
    refetch,
  } = useGetAdminPaymentsQuery({
    status: statusTab === "all" ? undefined : statusTab,
    page,
    limit,
  });

  const [approvePayment] = useApprovePaymentMutation();
  const [rejectPayment] = useRejectPaymentMutation();

  const payments = useMemo(
    () => (paymentsData?.items ?? []).map(mapAdminPaymentToRow),
    [paymentsData],
  );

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
      } finally {
        setActionId(null);
      }
    },
    [approvePayment, dispatch, store],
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
      } finally {
        setActionId(null);
      }
    },
    [dispatch, rejectPayment, store],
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
          </p>
        </div>

        <div className="flex flex-col items-start gap-2 sm:items-end">
          <PaymentsClock />
          <span className="inline-flex items-center rounded-full border border-[#d4af37]/50 bg-[rgba(120,90,20,0.25)] px-3 py-1.5 text-[0.72rem] font-semibold tracking-wide text-[#e8c547]">
            1 USD ={" "}
            {rateLoading ? "…" : (rate || 0).toLocaleString("en-US")}{" "}
            MMK
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          [
            ["pending", "Pending"],
            ["approved", "Approved"],
            ["all", "All"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => {
              setStatusTab(key);
              setPage(1);
            }}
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

      <PaymentsTable
        payments={payments}
        loading={paymentsFetching && !paymentsData}
        actionId={actionId}
        error={actionError}
        page={page}
        limit={limit}
        total={paymentsData?.total ?? 0}
        onPageChange={setPage}
        onLimitChange={setLimit}
        onRefresh={() => {
          setActionError(null);
          void refetch();
        }}
        onApprove={onApprove}
        onReject={onReject}
      />
    </div>
  );
}

function extractApiError(err: unknown, fallback: string): string {
  if (err && typeof err === "object" && "data" in err) {
    const data = (err as { data?: { message?: unknown } }).data;
    const message = data?.message;
    if (Array.isArray(message)) return message.join(", ");
    if (typeof message === "string" && message.trim()) return message;
  }
  return fallback;
}
