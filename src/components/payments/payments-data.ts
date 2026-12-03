import type { AdminPaymentItem } from "@/store/api/paymentsApi";

export type PaymentType = "DEPOSIT" | "WITHDRAW";

export type PaymentRow = {
  id: number;
  player: string;
  type: PaymentType;
  status: string;
  amountMmk: number;
  amountUsd: number;
  method: string;
  /** Deposit slip / withdraw phone */
  reference: string;
  /** Withdraw account holder name (or deposit note) */
  accountName: string;
  requestedAt: string;
};

/** Amount text color by MMK size (display-only). */
export function amountMmkColorClass(amountMmk: number): string {
  if (amountMmk >= 500_000) return "text-[#ff6b5a]"; // red
  if (amountMmk >= 100_000) return "text-[#ff9f43]"; // orange
  if (amountMmk >= 50_000) return "text-[#e8c547]"; // golden
  return "text-[#7dffa3]"; // green
}

export function mapAdminPaymentToRow(item: AdminPaymentItem): PaymentRow {
  const isWithdraw = item.type === "withdraw";
  return {
    id: item.id,
    player: item.player?.username ?? `player#${item.playerId}`,
    type: isWithdraw ? "WITHDRAW" : "DEPOSIT",
    status: item.status,
    amountMmk: Number(item.amountMmk) || 0,
    amountUsd: Number(item.amountUsd) || 0,
    method: item.method?.trim() || "—",
    reference: item.reference?.trim() || "—",
    accountName: item.playerNote?.trim() || "—",
    requestedAt: formatRequestedAt(item.createdAt),
  };
}

function formatRequestedAt(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  const date = d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  const time = d.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
  return `${date} · ${time}`;
}
