"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { baseApi, resolveApiBase } from "@/store/api/baseApi";
import type { BigWinToast } from "@/components/ui/BigWinToastHost";

type AdminSsePayload = {
  type?: "activity" | "payment" | "rate" | "big_win" | string;
  action?: string;
  at?: string;
  payload?: {
    id: number;
    playerId: number;
    username: string;
    nickname: string;
    amountMmk: string;
    thresholdMmk: string;
    agentId?: number | null;
    gameId?: number | null;
  };
};

/**
 * Admin-only SSE via short ticket (access JWT never in EventSource URL).
 */
export function useAdminRealtime() {
  const dispatch = useAppDispatch();
  const token = useAppSelector((s) => s.auth.accessToken);
  const esRef = useRef<EventSource | null>(null);
  const lastInvalidateAt = useRef({ activity: 0, payment: 0 });
  const [bigWinToasts, setBigWinToasts] = useState<BigWinToast[]>([]);

  const dismissBigWin = useCallback((id: number) => {
    setBigWinToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  useEffect(() => {
    if (!token) {
      esRef.current?.close();
      esRef.current = null;
      return;
    }

    let cancelled = false;
    let es: EventSource | null = null;
    let renewTimer: ReturnType<typeof setTimeout> | null = null;

    async function connect() {
      try {
        const base = resolveApiBase();
        const res = await fetch(`${base}/admin/events/ticket`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });
        if (!res.ok) return;
        const body = (await res.json()) as { ticket?: string; expiresAt?: string };
        if (!body.ticket || cancelled) return;

        es = new EventSource(
          `${base}/admin/events?ticket=${encodeURIComponent(body.ticket)}`,
        );
        esRef.current = es;

        es.onmessage = (msg) => {
          let payload: AdminSsePayload = {};
          try {
            payload = JSON.parse(msg.data) as AdminSsePayload;
          } catch {
            return;
          }
          const now = Date.now();
          if (payload.type === "activity") {
            if (now - lastInvalidateAt.current.activity < 10_000) return;
            lastInvalidateAt.current.activity = now;
            dispatch(baseApi.util.invalidateTags(["Activity"]));
            return;
          }
          if (payload.type === "payment") {
            if (now - lastInvalidateAt.current.payment < 3_000) return;
            lastInvalidateAt.current.payment = now;
            dispatch(baseApi.util.invalidateTags(["Payments"]));
            return;
          }
          if (payload.type === "rate") {
            dispatch(baseApi.util.invalidateTags(["Rate"]));
            return;
          }
          if (payload.type === "big_win" && payload.payload) {
            const p = payload.payload;
            dispatch(baseApi.util.invalidateTags(["BigWins"]));
            setBigWinToasts((prev) => {
              if (prev.some((t) => t.id === p.id)) return prev;
              return [
                {
                  id: p.id,
                  username: p.username,
                  nickname: p.nickname,
                  amountMmk: p.amountMmk,
                  thresholdMmk: p.thresholdMmk,
                },
                ...prev,
              ].slice(0, 5);
            });
          }
        };

        renewTimer = setTimeout(() => {
          es?.close();
          if (!cancelled) void connect();
        }, 50_000);
      } catch {
        // ignore; will retry on next token/effect
      }
    }

    void connect();

    return () => {
      cancelled = true;
      if (renewTimer) clearTimeout(renewTimer);
      es?.close();
      if (esRef.current === es) esRef.current = null;
    };
  }, [token, dispatch]);

  return { bigWinToasts, dismissBigWin };
}
