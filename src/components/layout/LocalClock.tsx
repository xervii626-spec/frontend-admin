"use client";

import { useEffect, useState } from "react";

function useYangonNow() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return now;
}

function formatYangon(now: Date) {
  const dateLabel = now
    .toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      timeZone: "Asia/Yangon",
    })
    .toUpperCase();
  const timeLabel = now.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZone: "Asia/Yangon",
  });
  return { dateLabel, timeLabel };
}

export function SidebarClock() {
  const now = useYangonNow();
  const { dateLabel, timeLabel } = formatYangon(now);
  return (
    <div>
      <p className="text-[0.62rem] font-semibold tracking-[0.16em] text-[#9a9080]">
        LOCAL TIME
      </p>
      <p className="mt-2 text-[1.05rem] font-semibold tracking-wide text-[#f5efe0]">
        {dateLabel}
      </p>
      <p className="mt-0.5 text-[0.95rem] font-medium text-[#e8c547]">
        {timeLabel} <span className="text-[0.72rem] text-[#8a8070]">MYT</span>
      </p>
    </div>
  );
}

export function PaymentsClock() {
  const now = useYangonNow();
  const { dateLabel, timeLabel } = formatYangon(now);
  return (
    <p className="text-[0.85rem] font-medium tabular-nums text-[#e8e0d0]">
      {timeLabel} <span className="text-[#8a8070]">|</span> {dateLabel}
    </p>
  );
}
