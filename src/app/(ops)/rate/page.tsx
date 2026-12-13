"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { DataTable, type DataColumn } from "@/components/table/DataTable";
import { extractApiError } from "@/lib/extractApiError";
import {
  useGetAdminRateQuery,
  useSetAdminRateMutation,
} from "@/store/api/paymentsApi";
import {
  useCreateBigWinThresholdMutation,
  useDeleteBigWinThresholdMutation,
  useGetBigWinThresholdsQuery,
  useGetDailyLoginBonusQuery,
  useGetFeePercentsQuery,
  useGetTelegramRegisterQuery,
  useSetDailyLoginBonusMutation,
  useSetFeePercentsMutation,
  useSetTelegramRegisterMutation,
  useUpdateBigWinThresholdMutation,
  type BigWinThresholdItem,
} from "@/store/api/settingsApi";

type TabId = "rate" | "daily" | "bigwin" | "fees";

const TABS: { id: TabId; label: string }[] = [
  { id: "rate", label: "RATE & TELEGRAM" },
  { id: "daily", label: "DAILY LOGIN" },
  { id: "bigwin", label: "BIG WIN" },
  { id: "fees", label: "FEES" },
];

export default function RatePage() {
  const [tab, setTab] = useState<TabId>("rate");

  const { data, isFetching, isError, error, refetch } = useGetAdminRateQuery();
  const [setRate, { isLoading: saving }] = useSetAdminRateMutation();

  const { data: tgData, isFetching: tgFetching } = useGetTelegramRegisterQuery();
  const [setTelegram, { isLoading: tgSaving }] =
    useSetTelegramRegisterMutation();

  const { data: dailyData } = useGetDailyLoginBonusQuery();
  const [setDaily, { isLoading: dailySaving }] =
    useSetDailyLoginBonusMutation();

  const {
    data: bigWinData,
    isLoading: bigWinLoading,
    isError: bigWinIsError,
    error: bigWinListError,
    refetch: refetchBigWin,
  } = useGetBigWinThresholdsQuery();
  const [createBigWin, { isLoading: bigWinCreating }] =
    useCreateBigWinThresholdMutation();
  const [updateBigWin, { isLoading: bigWinUpdating }] =
    useUpdateBigWinThresholdMutation();
  const [deleteBigWin, { isLoading: bigWinDeleting }] =
    useDeleteBigWinThresholdMutation();

  const current = data?.mmkPerUsd ?? "";
  const [value, setValue] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [savedFlash, setSavedFlash] = useState(false);

  const [tgUrl, setTgUrl] = useState("");
  const [tgError, setTgError] = useState<string | null>(null);
  const [tgFlash, setTgFlash] = useState(false);

  const [dailyMmk, setDailyMmk] = useState("");
  const [dailyError, setDailyError] = useState<string | null>(null);
  const [dailyFlash, setDailyFlash] = useState(false);

  const [bigWinMmk, setBigWinMmk] = useState("");
  const [bigWinLabel, setBigWinLabel] = useState("");
  const [bigWinError, setBigWinError] = useState<string | null>(null);
  const [bigWinFlash, setBigWinFlash] = useState(false);

  const { data: feeData, isFetching: feeFetching } = useGetFeePercentsQuery();
  const [setFees, { isLoading: feeSaving }] = useSetFeePercentsMutation();
  const [depositFee, setDepositFee] = useState("");
  const [winFee, setWinFee] = useState("");
  const [withdrawFee, setWithdrawFee] = useState("");
  const [feeError, setFeeError] = useState<string | null>(null);
  const [feeFlash, setFeeFlash] = useState(false);

  useEffect(() => {
    if (feeData?.depositFeePercent != null)
      setDepositFee(stripTrailingZeros(feeData.depositFeePercent));
    if (feeData?.winFeePercent != null)
      setWinFee(stripTrailingZeros(feeData.winFeePercent));
    if (feeData?.withdrawFeePercent != null)
      setWithdrawFee(stripTrailingZeros(feeData.withdrawFeePercent));
  }, [
    feeData?.depositFeePercent,
    feeData?.winFeePercent,
    feeData?.withdrawFeePercent,
  ]);

  useEffect(() => {
    if (current) setValue(current);
  }, [current]);

  useEffect(() => {
    if (typeof tgData?.telegramRegisterUrl === "string") {
      setTgUrl(tgData.telegramRegisterUrl);
    }
  }, [tgData?.telegramRegisterUrl]);

  useEffect(() => {
    if (typeof dailyData?.pendingDailyLoginBonusMmk === "string") {
      setDailyMmk(dailyData.pendingDailyLoginBonusMmk);
    } else if (typeof dailyData?.dailyLoginBonusMmk === "string") {
      setDailyMmk(dailyData.dailyLoginBonusMmk);
    }
  }, [dailyData?.dailyLoginBonusMmk, dailyData?.pendingDailyLoginBonusMmk]);

  const hasPendingDaily = Boolean(dailyData?.pendingDailyLoginBonusMmk);
  const dailyUnchanged = hasPendingDaily
    ? dailyMmk === (dailyData?.pendingDailyLoginBonusMmk ?? "")
    : dailyMmk === (dailyData?.dailyLoginBonusMmk ?? "");

  const bigWinRows = bigWinData?.items ?? [];
  const bigWinTotal = bigWinRows.length;

  const bigWinColumns = useMemo<DataColumn<BigWinThresholdItem>[]>(
    () => [
      {
        key: "amountMmk",
        header: "AMOUNT MMK",
        render: (row) => (
          <span className="text-sm tabular-nums text-[#f5efe0]">
            {Number(row.amountMmk).toLocaleString("en-US")}
          </span>
        ),
      },
      {
        key: "label",
        header: "LABEL",
        render: (row) => (
          <span className="text-sm text-[#c5bba3]">{row.label ?? "—"}</span>
        ),
      },
      {
        key: "status",
        header: "STATUS",
        render: (row) => (
          <span
            className={`inline-flex rounded-full border px-2.5 py-1 text-[0.68rem] font-semibold ${
              row.isActive
                ? "border-[#2ecc71]/40 text-[#7dffa3]"
                : "border-[#3a3220] text-[#8a8070]"
            }`}
          >
            {row.isActive ? "ACTIVE" : "OFF"}
          </span>
        ),
      },
      {
        key: "actions",
        header: "ACTIONS",
        align: "center",
        render: (row) => (
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              disabled={bigWinUpdating || bigWinDeleting}
              onClick={async () => {
                setBigWinError(null);
                try {
                  await updateBigWin({
                    id: row.id,
                    isActive: !row.isActive,
                  }).unwrap();
                } catch (err) {
                  setBigWinError(extractApiError(err));
                }
              }}
              className="rounded-md border border-[#3a3220] px-2.5 py-1.5 text-[0.68rem] font-semibold tracking-[0.1em] text-[#c5bba3] hover:text-[#e8c547] disabled:opacity-50"
            >
              {row.isActive ? "DISABLE" : "ENABLE"}
            </button>
            <button
              type="button"
              disabled={bigWinUpdating || bigWinDeleting}
              onClick={async () => {
                setBigWinError(null);
                try {
                  await deleteBigWin({ id: row.id }).unwrap();
                } catch (err) {
                  setBigWinError(extractApiError(err));
                }
              }}
              className="rounded-md border border-[#e74c3c]/35 px-2.5 py-1.5 text-[0.68rem] font-semibold tracking-[0.1em] text-[#ff8f8f] disabled:opacity-50"
            >
              DELETE
            </button>
          </div>
        ),
      },
    ],
    [bigWinUpdating, bigWinDeleting, updateBigWin, deleteBigWin],
  );

  const previewUsd = useMemo(() => {
    const rate = Number(value || current || 0);
    if (!rate || !Number.isFinite(rate) || rate <= 0) return null;
    return (45_000 / rate).toFixed(4);
  }, [value, current]);

  async function onSubmitRate(e: FormEvent) {
    e.preventDefault();
    setFormError(null);
    setSavedFlash(false);
    if (!/^\d+(\.\d{1,4})?$/.test(value) || Number(value) <= 0) {
      setFormError("Enter a positive MMK amount (max 4 decimals).");
      return;
    }
    try {
      await setRate({ mmkPerUsd: value }).unwrap();
      setSavedFlash(true);
    } catch (err) {
      setFormError(extractApiError(err));
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="font-[family-name:var(--font-cinzel)] text-[1.75rem] font-semibold tracking-[0.14em] text-[#e8c547]">
          SETTINGS
        </h2>
        <div className="mt-2 h-px max-w-[140px] bg-gradient-to-r from-[#d4af37] via-[#d4af37]/70 to-transparent" />
        <p className="mt-2 text-sm text-[#9a9280]">
          Rate, telegram, daily login, big-win &amp; platform fees
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`rounded-lg px-3 py-2 text-[0.7rem] font-semibold tracking-[0.12em] ${
              tab === t.id
                ? "bg-[#d4af37] text-[#1a1205]"
                : "border border-[#2a2418] text-[#c4b48a] hover:text-[#e8c547]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "rate" ? (
        <div className="flex flex-col gap-5">
          {isError ? (
            <div className="rounded-xl border border-[#e74c3c]/40 bg-[rgba(120,30,30,0.2)] px-4 py-6 text-center">
              <p className="text-sm text-[#ff8f8f]">
                {extractApiError(error, "Could not load rate.")}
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
            <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-xl border border-[#d4af37]/35 bg-[#0c0c0c] p-5">
                <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-[#8a8070]">
                  CURRENT FX
                  {isFetching ? " · refreshing…" : ""}
                </p>
                <p className="mt-3 font-[family-name:var(--font-cinzel)] text-2xl tracking-[0.08em] text-[#e8c547]">
                  1 USD ={" "}
                  <span className="tabular-nums">
                    {current
                      ? Number(current).toLocaleString("en-US", {
                          maximumFractionDigits: 4,
                        })
                      : "—"}
                  </span>{" "}
                  MMK
                </p>
                <p className="mt-2 text-sm text-[#9a9280]">
                  Wallet stays USD · display currency{" "}
                  {data?.displayCurrency ?? "MMK"}
                </p>
                {previewUsd ? (
                  <p className="mt-4 rounded-lg border border-[#2a2418] bg-[#101010] px-3 py-2.5 text-sm text-[#c5bba3]">
                    Example: 45,000 MMK ≈{" "}
                    <span className="font-semibold text-[#f5efe0]">
                      {previewUsd} USD
                    </span>
                  </p>
                ) : null}
              </div>

              <form
                onSubmit={onSubmitRate}
                className="rounded-xl border border-[#d4af37]/35 bg-[#0c0c0c] p-5"
              >
                <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-[#8a8070]">
                  UPDATE RATE
                </p>
                <label className="mt-4 block">
                  <span className="mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]">
                    MMK PER 1 USD
                  </span>
                  <input
                    value={value}
                    onChange={(e) =>
                      setValue(e.target.value.replace(/[^\d.]/g, ""))
                    }
                    inputMode="decimal"
                    disabled={saving || isFetching}
                    className="w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm tabular-nums text-[#f5efe0]"
                  />
                </label>
                {formError ? (
                  <p className="mt-3 rounded-md border border-[#e74c3c]/40 bg-[rgba(120,30,30,0.25)] px-3 py-2 text-sm text-[#ff8f8f]">
                    {formError}
                  </p>
                ) : null}
                {savedFlash ? (
                  <p className="mt-3 rounded-md border border-[#2ecc71]/40 bg-[rgba(22,90,50,0.25)] px-3 py-2 text-sm text-[#7dffa3]">
                    Rate saved.
                  </p>
                ) : null}
                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    disabled={saving || !current}
                    onClick={() => {
                      setValue(current);
                      setFormError(null);
                      setSavedFlash(false);
                    }}
                    className="flex-1 rounded-md border border-[#3a3220] px-3 py-2.5 text-sm text-[#c5bba3] disabled:opacity-50"
                  >
                    Reset
                  </button>
                  <button
                    type="submit"
                    disabled={saving || value === current}
                    className="flex-1 rounded-md bg-[linear-gradient(180deg,#e0c56a_0%,#d4af37_55%,#b8922a_100%)] px-3 py-2.5 text-sm font-extrabold tracking-[0.1em] text-[#1a1205] disabled:opacity-60"
                  >
                    {saving ? "SAVING…" : "SAVE"}
                  </button>
                </div>
              </form>
            </div>
          )}

          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setTgError(null);
              setTgFlash(false);
              const url = tgUrl.trim();
              if (!/^https:\/\/(t\.me|telegram\.me)\//i.test(url)) {
                setTgError(
                  "Use an https://t.me/… or https://telegram.me/… link.",
                );
                return;
              }
              try {
                await setTelegram({ telegramRegisterUrl: url }).unwrap();
                setTgFlash(true);
              } catch (err) {
                setTgError(extractApiError(err));
              }
            }}
            className="rounded-xl border border-[#d4af37]/35 bg-[#0c0c0c] p-5"
          >
            <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-[#8a8070]">
              TELEGRAM REGISTER
              {tgFetching ? " · loading…" : ""}
            </p>
            <p className="mt-2 text-sm text-[#9a9280]">
              Login “Register Now” opens this channel / bot link.
            </p>
            <label className="mt-4 block">
              <span className="mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]">
                TELEGRAM URL
              </span>
              <input
                value={tgUrl}
                onChange={(e) => setTgUrl(e.target.value)}
                placeholder="https://t.me/your_channel"
                disabled={tgSaving}
                className="w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm text-[#f5efe0]"
              />
            </label>
            {tgError ? (
              <p className="mt-3 text-sm text-[#ff8f8f]">{tgError}</p>
            ) : null}
            {tgFlash ? (
              <p className="mt-3 text-sm text-[#7dffa3]">
                Telegram register URL saved.
              </p>
            ) : null}
            <button
              type="submit"
              disabled={
                tgSaving ||
                tgUrl.trim() === (tgData?.telegramRegisterUrl ?? "")
              }
              className="mt-4 rounded-md bg-[linear-gradient(180deg,#e0c56a_0%,#d4af37_55%,#b8922a_100%)] px-4 py-2.5 text-sm font-extrabold tracking-[0.1em] text-[#1a1205] disabled:opacity-60"
            >
              {tgSaving ? "SAVING…" : "SAVE TELEGRAM URL"}
            </button>
          </form>
        </div>
      ) : null}

      {tab === "daily" ? (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            setDailyError(null);
            setDailyFlash(false);
            if (!/^\d+(\.\d{1,2})?$/.test(dailyMmk) || Number(dailyMmk) <= 0) {
              setDailyError("Enter a positive MMK amount.");
              return;
            }
            try {
              await setDaily({ dailyLoginBonusMmk: dailyMmk }).unwrap();
              setDailyFlash(true);
            } catch (err) {
              setDailyError(extractApiError(err));
            }
          }}
          className="max-w-xl rounded-xl border border-[#d4af37]/35 bg-[#0c0c0c] p-5"
        >
          <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-[#8a8070]">
            DAILY LOGIN BONUS
          </p>
          <p className="mt-2 text-sm text-[#9a9280]">
            Enter MMK. It applies from the next Yangon day — today stays the
            same until then.
          </p>

          <label className="mt-4 block">
            <span className="mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]">
              AMOUNT (MMK)
            </span>
            <input
              value={dailyMmk}
              onChange={(e) =>
                setDailyMmk(e.target.value.replace(/[^\d.]/g, ""))
              }
              inputMode="decimal"
              disabled={dailySaving}
              className="w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm tabular-nums text-[#f5efe0]"
            />
          </label>

          {hasPendingDaily ? (
            <div className="mt-4 space-y-1.5 rounded-lg border border-[#2a2418] bg-[#101010] px-3 py-3 text-sm">
              <p className="text-[#f5efe0]">
                Today:{" "}
                <span className="tabular-nums font-semibold">
                  {dailyData?.dailyLoginBonusMmk ?? "—"} MMK
                </span>
              </p>
              <p className="text-[#e8c547]">
                Next day:{" "}
                <span className="tabular-nums font-semibold">
                  {dailyData?.pendingDailyLoginBonusMmk} MMK
                </span>
              </p>
            </div>
          ) : (
            <p className="mt-3 text-sm text-[#9a9280]">
              Today:{" "}
              <span className="tabular-nums text-[#f5efe0]">
                {dailyData?.dailyLoginBonusMmk ?? "—"} MMK
              </span>
            </p>
          )}

          {dailyError ? (
            <p className="mt-3 text-sm text-[#ff8f8f]">{dailyError}</p>
          ) : null}
          {dailyFlash ? (
            <p className="mt-3 text-sm text-[#7dffa3]">
              Saved — next day will use the new amount.
            </p>
          ) : null}
          <button
            type="submit"
            disabled={dailySaving || dailyUnchanged}
            className="mt-4 rounded-md bg-[linear-gradient(180deg,#e0c56a_0%,#d4af37_55%,#b8922a_100%)] px-4 py-2.5 text-sm font-extrabold tracking-[0.1em] text-[#1a1205] disabled:opacity-60"
          >
            {dailySaving ? "SAVING…" : "SAVE"}
          </button>
        </form>
      ) : null}

      {tab === "bigwin" ? (
        <div className="flex flex-col gap-5">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setBigWinError(null);
              setBigWinFlash(false);
              if (
                !/^\d+(\.\d{1,2})?$/.test(bigWinMmk) ||
                Number(bigWinMmk) <= 0
              ) {
                setBigWinError("Enter a positive MMK amount.");
                return;
              }
              try {
                await createBigWin({
                  amountMmk: bigWinMmk,
                  label: bigWinLabel.trim() || undefined,
                }).unwrap();
                setBigWinMmk("");
                setBigWinLabel("");
                setBigWinFlash(true);
              } catch (err) {
                setBigWinError(extractApiError(err));
              }
            }}
            className="rounded-xl border border-[#d4af37]/35 bg-[#0c0c0c] p-5"
          >
            <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-[#8a8070]">
              ADD THRESHOLD
            </p>
            <p className="mt-2 text-sm text-[#9a9280]">
              Wins at/above the lowest active amount notify admin + related
              agent (and public ticker).
            </p>
            <p className="mt-2 text-sm text-[#e8c547]">
              Effective min:{" "}
              <span className="tabular-nums font-semibold">
                {bigWinData?.effectiveThresholdMmk
                  ? Number(bigWinData.effectiveThresholdMmk).toLocaleString(
                      "en-US",
                    )
                  : "—"}{" "}
                MMK
              </span>
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
              <label className="block">
                <span className="mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]">
                  AMOUNT (MMK)
                </span>
                <input
                  value={bigWinMmk}
                  onChange={(e) =>
                    setBigWinMmk(e.target.value.replace(/[^\d.]/g, ""))
                  }
                  inputMode="decimal"
                  placeholder="50000"
                  disabled={bigWinCreating}
                  className="w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm tabular-nums text-[#f5efe0]"
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]">
                  LABEL (OPTIONAL)
                </span>
                <input
                  value={bigWinLabel}
                  onChange={(e) => setBigWinLabel(e.target.value)}
                  placeholder="Mega"
                  disabled={bigWinCreating}
                  className="w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm text-[#f5efe0]"
                />
              </label>
              <div className="flex items-end">
                <button
                  type="submit"
                  disabled={bigWinCreating || !bigWinMmk}
                  className="w-full rounded-md bg-[linear-gradient(180deg,#e0c56a_0%,#d4af37_55%,#b8922a_100%)] px-4 py-2.5 text-sm font-extrabold tracking-[0.1em] text-[#1a1205] disabled:opacity-60 sm:w-auto"
                >
                  {bigWinCreating ? "ADDING…" : "ADD"}
                </button>
              </div>
            </div>
            {bigWinError ? (
              <p className="mt-3 text-sm text-[#ff8f8f]">{bigWinError}</p>
            ) : null}
            {bigWinFlash ? (
              <p className="mt-3 text-sm text-[#7dffa3]">Threshold added.</p>
            ) : null}
          </form>

          {bigWinIsError ? (
            <div className="rounded-xl border border-[#e74c3c]/40 bg-[rgba(120,30,30,0.2)] px-4 py-6 text-center">
              <p className="text-sm text-[#ff8f8f]">
                {extractApiError(
                  bigWinListError,
                  "Could not load big-win thresholds.",
                )}
              </p>
              <button
                type="button"
                onClick={() => refetchBigWin()}
                className="mt-3 rounded-md border border-[#d4af37]/50 px-3 py-1.5 text-xs font-semibold text-[#e8c547]"
              >
                Retry
              </button>
            </div>
          ) : (
            <DataTable
              columns={bigWinColumns}
              rows={bigWinRows}
              rowKey={(row) => row.id}
              loading={bigWinLoading && bigWinRows.length === 0}
              emptyText="No thresholds yet. Add one above."
              minWidthClass="min-w-[520px]"
              page={1}
              limit={Math.max(bigWinTotal, 10)}
              total={bigWinTotal}
              onPageChange={() => {}}
              onLimitChange={() => {}}
              showPagination={false}
              footerNote={`${bigWinTotal} thresholds (server list)`}
            />
          )}
          {bigWinError ? (
            <p className="text-sm text-[#ff8f8f]">{bigWinError}</p>
          ) : null}
        </div>
      ) : null}

      {tab === "fees" ? (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            setFeeError(null);
            setFeeFlash(false);
            try {
              await setFees({
                depositFeePercent: depositFee,
                winFeePercent: winFee,
                withdrawFeePercent: withdrawFee,
              }).unwrap();
              setFeeFlash(true);
            } catch (err) {
              setFeeError(extractApiError(err, "Could not save fees."));
            }
          }}
          className="max-w-lg rounded-xl border border-[#d4af37]/35 bg-[#0c0c0c] p-5"
        >
          <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-[#8a8070]">
            PLATFORM FEES {feeFetching ? "· refreshing…" : ""}
          </p>
          <p className="mt-2 text-sm text-[#9a9280]">
            Deposit / withdraw fee on approve · Win fee on net win (win − bet)
            only · all editable anytime
          </p>
          <label className="mt-4 block">
            <span className="mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]">
              DEPOSIT FEE %
            </span>
            <input
              value={depositFee}
              onChange={(e) =>
                setDepositFee(e.target.value.replace(/[^\d.]/g, ""))
              }
              inputMode="decimal"
              disabled={feeSaving}
              className="w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm tabular-nums text-[#f5efe0]"
            />
          </label>
          <label className="mt-4 block">
            <span className="mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]">
              WITHDRAW FEE %
            </span>
            <input
              value={withdrawFee}
              onChange={(e) =>
                setWithdrawFee(e.target.value.replace(/[^\d.]/g, ""))
              }
              inputMode="decimal"
              disabled={feeSaving}
              className="w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm tabular-nums text-[#f5efe0]"
            />
          </label>
          <label className="mt-4 block">
            <span className="mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]">
              WIN FEE % (NET WIN)
            </span>
            <input
              value={winFee}
              onChange={(e) => setWinFee(e.target.value.replace(/[^\d.]/g, ""))}
              inputMode="decimal"
              disabled={feeSaving}
              className="w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm tabular-nums text-[#f5efe0]"
            />
          </label>
          {feeError ? (
            <p className="mt-3 text-sm text-[#ff8f8f]">{feeError}</p>
          ) : null}
          {feeFlash ? (
            <p className="mt-3 text-sm text-[#7dffa3]">Fees saved.</p>
          ) : null}
          <button
            type="submit"
            disabled={feeSaving}
            className="mt-4 w-full rounded-md bg-[#d4af37] px-3 py-2.5 text-sm font-semibold text-[#1a1205] disabled:opacity-50"
          >
            {feeSaving ? "Saving…" : "Save fees"}
          </button>
        </form>
      ) : null}
    </div>
  );
}

function stripTrailingZeros(value: string) {
  if (!value) return value;
  const n = Number(value);
  if (!Number.isFinite(n)) return value;
  return String(n);
}
