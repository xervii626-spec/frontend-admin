"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  useGetAdminRateQuery,
  useSetAdminRateMutation,
} from "@/store/api/paymentsApi";
import {
  useGetBigWinThresholdQuery,
  useGetDailyLoginBonusQuery,
  useGetTelegramRegisterQuery,
  useSetBigWinThresholdMutation,
  useSetDailyLoginBonusMutation,
  useSetTelegramRegisterMutation,
} from "@/store/api/settingsApi";

export default function RatePage() {
  const { data, isFetching, isError, error, refetch } = useGetAdminRateQuery();
  const [setRate, { isLoading: saving }] = useSetAdminRateMutation();

  const { data: tgData, isFetching: tgFetching } = useGetTelegramRegisterQuery();
  const [setTelegram, { isLoading: tgSaving }] =
    useSetTelegramRegisterMutation();

  const { data: dailyData } = useGetDailyLoginBonusQuery();
  const [setDaily, { isLoading: dailySaving }] =
    useSetDailyLoginBonusMutation();

  const { data: bigWinData } = useGetBigWinThresholdQuery();
  const [setBigWin, { isLoading: bigWinSaving }] =
    useSetBigWinThresholdMutation();

  const current = data?.mmkPerUsd ?? "";
  const [value, setValue] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [savedFlash, setSavedFlash] = useState(false);

  const [tgUrl, setTgUrl] = useState("");
  const [tgError, setTgError] = useState<string | null>(null);
  const [tgFlash, setTgFlash] = useState(false);

  const [dailyUsd, setDailyUsd] = useState("");
  const [dailyError, setDailyError] = useState<string | null>(null);
  const [dailyFlash, setDailyFlash] = useState(false);

  const [bigWinMmk, setBigWinMmk] = useState("");
  const [bigWinError, setBigWinError] = useState<string | null>(null);
  const [bigWinFlash, setBigWinFlash] = useState(false);

  useEffect(() => {
    if (current) setValue(current);
  }, [current]);

  useEffect(() => {
    if (typeof tgData?.telegramRegisterUrl === "string") {
      setTgUrl(tgData.telegramRegisterUrl);
    }
  }, [tgData?.telegramRegisterUrl]);

  useEffect(() => {
    if (typeof dailyData?.pendingDailyLoginBonusUsd === "string") {
      setDailyUsd(dailyData.pendingDailyLoginBonusUsd);
    } else if (typeof dailyData?.dailyLoginBonusUsd === "string") {
      setDailyUsd(dailyData.dailyLoginBonusUsd);
    }
  }, [
    dailyData?.dailyLoginBonusUsd,
    dailyData?.pendingDailyLoginBonusUsd,
  ]);

  useEffect(() => {
    if (typeof bigWinData?.bigWinThresholdMmk === "string") {
      setBigWinMmk(bigWinData.bigWinThresholdMmk);
    }
  }, [bigWinData?.bigWinThresholdMmk]);

  const previewUsd = useMemo(() => {
    const rate = Number(value || current || 0);
    if (!rate || !Number.isFinite(rate) || rate <= 0) return null;
    return (45_000 / rate).toFixed(4);
  }, [value, current]);

  async function onSubmit(e: FormEvent) {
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
      setFormError(extractError(err));
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="font-[family-name:var(--font-cinzel)] text-[1.75rem] font-semibold tracking-[0.14em] text-[#e8c547]">
          RATE
        </h2>
        <div className="mt-2 h-px max-w-[140px] bg-gradient-to-r from-[#d4af37] via-[#d4af37]/70 to-transparent" />
        <p className="mt-2 text-sm text-[#9a9280]">
          MMK per 1 USD for display &amp; new deposits/withdrawals
          {isFetching ? " · refreshing…" : ""}
        </p>
      </div>

      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setTgError(null);
          setTgFlash(false);
          const url = tgUrl.trim();
          if (!/^https:\/\/(t\.me|telegram\.me)\//i.test(url)) {
            setTgError("Use an https://t.me/… or https://telegram.me/… link.");
            return;
          }
          try {
            await setTelegram({ telegramRegisterUrl: url }).unwrap();
            setTgFlash(true);
          } catch (err) {
            setTgError(extractError(err));
          }
        }}
        className="rounded-xl border border-[#d4af37]/35 bg-[#0c0c0c] p-5"
      >
        <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-[#8a8070]">
          TELEGRAM REGISTER
          {tgFetching ? " · loading…" : ""}
        </p>
        <p className="mt-2 text-sm text-[#9a9280]">
          Login “Register Now” opens this channel / bot link (mobile + web).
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
          <p className="mt-3 text-sm text-[#7dffa3]">Telegram register URL saved.</p>
        ) : null}
        <button
          type="submit"
          disabled={tgSaving || tgUrl.trim() === (tgData?.telegramRegisterUrl ?? "")}
          className="mt-4 rounded-md bg-[linear-gradient(180deg,#e0c56a_0%,#d4af37_55%,#b8922a_100%)] px-4 py-2.5 text-sm font-extrabold tracking-[0.1em] text-[#1a1205] disabled:opacity-60"
        >
          {tgSaving ? "SAVING…" : "SAVE TELEGRAM URL"}
        </button>
      </form>

      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setDailyError(null);
          setDailyFlash(false);
          if (!/^\d+(\.\d{1,4})?$/.test(dailyUsd) || Number(dailyUsd) <= 0) {
            setDailyError("Enter a positive USD amount (max 4 decimals).");
            return;
          }
          try {
            await setDaily({ dailyLoginBonusUsd: dailyUsd }).unwrap();
            setDailyFlash(true);
          } catch (err) {
            setDailyError(extractError(err));
          }
        }}
        className="rounded-xl border border-[#d4af37]/35 bg-[#0c0c0c] p-5"
      >
        <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-[#8a8070]">
          DAILY LOGIN BONUS
        </p>
        <p className="mt-2 text-sm text-[#9a9280]">
          Edits apply from the <span className="text-[#e8c547]">next</span>{" "}
          Yangon calendar day. Today&apos;s claim amount stays unchanged.
        </p>
        <div className="mt-3 grid gap-2 rounded-lg border border-[#2a2418] bg-[#101010] px-3 py-3 text-sm sm:grid-cols-2">
          <div>
            <p className="text-[0.62rem] tracking-[0.12em] text-[#8a8070]">
              ACTIVE TODAY
            </p>
            <p className="mt-1 tabular-nums text-[#f5efe0]">
              {dailyData?.dailyLoginBonusUsd ?? "—"} USD
            </p>
          </div>
          <div>
            <p className="text-[0.62rem] tracking-[0.12em] text-[#8a8070]">
              PENDING (NEXT DAY)
            </p>
            <p className="mt-1 tabular-nums text-[#e8c547]">
              {dailyData?.pendingDailyLoginBonusUsd
                ? `${dailyData.pendingDailyLoginBonusUsd} USD`
                : "—"}
              {dailyData?.pendingFrom ? (
                <span className="ml-2 text-[0.72rem] text-[#8a8070]">
                  from {dailyData.pendingFrom}
                </span>
              ) : null}
            </p>
          </div>
        </div>
        <label className="mt-4 block">
          <span className="mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]">
            NEXT-DAY AMOUNT (USD)
          </span>
          <input
            value={dailyUsd}
            onChange={(e) => setDailyUsd(e.target.value.replace(/[^\d.]/g, ""))}
            inputMode="decimal"
            disabled={dailySaving}
            className="w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm tabular-nums text-[#f5efe0]"
          />
        </label>
        {dailyError ? (
          <p className="mt-3 text-sm text-[#ff8f8f]">{dailyError}</p>
        ) : null}
        {dailyFlash ? (
          <p className="mt-3 text-sm text-[#7dffa3]">
            Scheduled for next Yangon day.
          </p>
        ) : null}
        <button
          type="submit"
          disabled={
            dailySaving ||
            dailyUsd === (dailyData?.pendingDailyLoginBonusUsd ?? "")
          }
          className="mt-4 rounded-md bg-[linear-gradient(180deg,#e0c56a_0%,#d4af37_55%,#b8922a_100%)] px-4 py-2.5 text-sm font-extrabold tracking-[0.1em] text-[#1a1205] disabled:opacity-60"
        >
          {dailySaving ? "SAVING…" : "SCHEDULE NEXT-DAY AMOUNT"}
        </button>
      </form>

      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setBigWinError(null);
          setBigWinFlash(false);
          if (!/^\d+(\.\d{1,2})?$/.test(bigWinMmk) || Number(bigWinMmk) <= 0) {
            setBigWinError("Enter a positive MMK threshold.");
            return;
          }
          try {
            await setBigWin({ bigWinThresholdMmk: bigWinMmk }).unwrap();
            setBigWinFlash(true);
          } catch (err) {
            setBigWinError(extractError(err));
          }
        }}
        className="rounded-xl border border-[#d4af37]/35 bg-[#0c0c0c] p-5"
      >
        <p className="text-[0.68rem] font-semibold tracking-[0.16em] text-[#8a8070]">
          BIG WIN THRESHOLD
        </p>
        <p className="mt-2 text-sm text-[#9a9280]">
          Wins at/above this MMK amount appear on the public ticker and agent feed.
        </p>
        <label className="mt-4 block">
          <span className="mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]">
            THRESHOLD (MMK)
          </span>
          <input
            value={bigWinMmk}
            onChange={(e) => setBigWinMmk(e.target.value.replace(/[^\d.]/g, ""))}
            inputMode="decimal"
            disabled={bigWinSaving}
            className="w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm tabular-nums text-[#f5efe0]"
          />
        </label>
        {bigWinError ? (
          <p className="mt-3 text-sm text-[#ff8f8f]">{bigWinError}</p>
        ) : null}
        {bigWinFlash ? (
          <p className="mt-3 text-sm text-[#7dffa3]">Big win threshold saved.</p>
        ) : null}
        <button
          type="submit"
          disabled={
            bigWinSaving ||
            bigWinMmk === (bigWinData?.bigWinThresholdMmk ?? "")
          }
          className="mt-4 rounded-md bg-[linear-gradient(180deg,#e0c56a_0%,#d4af37_55%,#b8922a_100%)] px-4 py-2.5 text-sm font-extrabold tracking-[0.1em] text-[#1a1205] disabled:opacity-60"
        >
          {bigWinSaving ? "SAVING…" : "SAVE BIG WIN"}
        </button>
      </form>

      {isError ? (
        <div className="rounded-xl border border-[#e74c3c]/40 bg-[rgba(120,30,30,0.2)] px-4 py-6 text-center">
          <p className="text-sm text-[#ff8f8f]">{extractError(error)}</p>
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
            onSubmit={onSubmit}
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
                Rate saved. Admin screens update via live events.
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
    </div>
  );
}

function extractError(err: unknown): string {
  if (err && typeof err === "object" && "data" in err) {
    const data = (err as { data?: { message?: unknown } }).data;
    const message = data?.message;
    if (Array.isArray(message)) return message.join(", ");
    if (typeof message === "string" && message.trim()) return message;
  }
  if (err && typeof err === "object" && "status" in err) {
    const status = (err as { status?: number | string }).status;
    if (status === 401) return "Admin session expired. Please log in again.";
    if (status === "FETCH_ERROR") {
      return "Cannot reach API. Is the backend running?";
    }
  }
  return "Could not load or save rate.";
}
