"use client";

import { useGetDashboardSummaryQuery } from "@/store/api/dashboardApi";
import { useGetAdminRateQuery } from "@/store/api/paymentsApi";
import { useNavTransition } from "@/components/layout/NavTransition";

export function DashboardStats() {
  const { navigate } = useNavTransition();
  const { data: summary, isLoading } = useGetDashboardSummaryQuery();
  const { data: rateData } = useGetAdminRateQuery();

  const rateSource = rateData?.mmkPerUsd ?? summary?.mmkPerUsd;
  const rate = rateSource
    ? Number(rateSource).toLocaleString("en-US", { maximumFractionDigits: 2 })
    : "—";

  return (
    <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
      <StatChip
        label="LIVE USERS"
        value={isLoading && !summary ? "…" : summary ? String(summary.liveUsers) : "—"}
        hint="Active logins"
      />
      <button
        type="button"
        className="block w-full text-left"
        onClick={() => navigate("/payments")}
      >
        <StatChip
          label="PENDING DEPOSIT"
          value={
            isLoading && !summary ? "…" : summary ? String(summary.pendingDeposits) : "—"
          }
          hint="Awaiting review"
          accent="gold"
        />
      </button>
      <button
        type="button"
        className="block w-full text-left"
        onClick={() => navigate("/payments")}
      >
        <StatChip
          label="PENDING WITHDRAW"
          value={
            isLoading && !summary
              ? "…"
              : summary
                ? String(summary.pendingWithdrawals)
                : "—"
          }
          hint="Awaiting review"
          accent="gold"
        />
      </button>
      <button
        type="button"
        className="block w-full text-left"
        onClick={() => navigate("/rate")}
      >
        <StatChip
          label="RATE"
          value={rate === "—" ? "—" : `1 USD = ${rate} MMK`}
          hint="FX setting"
        />
      </button>
    </div>
  );
}

function StatChip({
  label,
  value,
  hint,
  accent,
}: {
  label: string;
  value: string;
  hint: string;
  accent?: "gold";
}) {
  return (
    <div className="rounded-lg border border-[#2f291c] bg-[#101010] px-3 py-2.5 transition hover:border-[#d4af37]/35">
      <p className="text-[0.55rem] font-semibold tracking-[0.14em] text-[#8a8070]">
        {label}
      </p>
      <p
        className={`mt-1 truncate font-[family-name:var(--font-cinzel)] text-[1.05rem] font-semibold tabular-nums ${
          accent === "gold" ? "text-[#e8c547]" : "text-[#f5efe0]"
        }`}
      >
        {value}
      </p>
      <p className="mt-0.5 text-[0.62rem] text-[#5c5344]">{hint}</p>
    </div>
  );
}
