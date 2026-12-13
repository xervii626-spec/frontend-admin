"use client";

import { usePathname } from "next/navigation";
import { SdLogo } from "@/components/brand/SdLogo";
import { SidebarClock } from "@/components/layout/LocalClock";
import { useNavTransition } from "@/components/layout/NavTransition";

const NAV = [
  { href: "/dashboard", label: "DASHBOARD", icon: "grid" as const },
  { href: "/players", label: "PLAYERS", icon: "players" as const },
  { href: "/payments", label: "PAYMENTS", icon: "card" as const },
  { href: "/rate", label: "RATE", icon: "trend" as const },
  { href: "/big-wins", label: "BIG WINS", icon: "bigwins" as const },
  { href: "/agents", label: "AGENTS", icon: "agents" as const },
  { href: "/leaderboard", label: "LEADERBOARD", icon: "leaderboard" as const },
  { href: "/summaries", label: "SUMMARIES", icon: "trend" as const },
  { href: "/quests", label: "QUESTS", icon: "quests" as const },
  { href: "/announcements", label: "ANNOUNCE", icon: "announce" as const },
  { href: "/ads", label: "ADS", icon: "ads" as const },
  { href: "/faqs", label: "FAQS", icon: "faqs" as const },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const { navigate, pendingHref } = useNavTransition();

  return (
    <aside className="flex h-full w-[240px] shrink-0 flex-col border-r border-[#2a2418] bg-[#0a0a0a]">
      <div className="flex shrink-0 items-center gap-2.5 border-b border-[#2a2418] px-4 py-4">
        <SdLogo size={36} />
        <div className="min-w-0 leading-tight">
          <p className="font-[family-name:var(--font-cinzel)] text-[0.72rem] font-semibold tracking-[0.08em] text-[#e8c547]">
            SHWE DUNN
          </p>
          <p className="text-[0.58rem] font-semibold tracking-[0.18em] text-[#d4af37]/85">
            CASINO OPS
          </p>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <nav className="flex flex-col gap-1.5 px-3 py-4">
          {NAV.map((item) => {
            const active =
              (pendingHref ?? pathname) === item.href ||
              (pendingHref ?? pathname).startsWith(`${item.href}/`);
            return (
              <button
                key={item.href}
                type="button"
                onClick={() => navigate(item.href)}
                className={`group flex items-center gap-3.5 rounded-lg px-3 py-3 text-left text-[0.75rem] font-semibold tracking-[0.14em] transition ${
                  active
                    ? "border border-[#2ecc71]/45 bg-[linear-gradient(90deg,rgba(22,90,50,0.5)_0%,rgba(22,90,50,0.16)_100%)] text-[#7dffa3] shadow-[inset_3px_0_0_#2ecc71,0_0_20px_rgba(46,204,113,0.15)]"
                    : "border border-transparent text-[#c4b48a] hover:bg-white/[0.03] hover:text-[#e8c547]"
                }`}
              >
                <span
                  className={
                    active
                      ? "text-[#7dffa3] drop-shadow-[0_0_8px_rgba(46,204,113,0.65)]"
                      : "text-[#c4b48a] group-hover:text-[#e8c547]"
                  }
                >
                  <NavIcon name={item.icon} />
                </span>
                {item.label}
                {pendingHref === item.href ? (
                  <span
                    className="ml-auto size-2 shrink-0 animate-pulse rounded-full bg-current"
                    aria-hidden
                  />
                ) : null}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto shrink-0 px-3 pb-5 pt-2">
          <div className="space-y-4 rounded-xl border border-[#3a3220] bg-[#0f0f0f] px-3.5 py-4 shadow-[0_8px_24px_rgba(0,0,0,0.35)]">
            <div>
              <p className="text-[0.62rem] font-semibold tracking-[0.16em] text-[#9a9080]">
                CASINO CONTROL ROOM
              </p>
              <p className="mt-2 flex items-center gap-2 text-[0.88rem] font-semibold text-[#7dffa3]">
                <span className="sd-live-dot" aria-hidden />
                LIVE
              </p>
            </div>

            <div>
              <p className="text-[0.62rem] font-semibold tracking-[0.16em] text-[#9a9080]">
                SYSTEM STATUS
              </p>
              <p className="mt-2 text-[0.86rem] font-medium leading-snug text-[#7dffa3]">
                All Systems Operational
              </p>
            </div>

            <SidebarClock />
          </div>
        </div>
      </div>
    </aside>
  );
}

function NavIcon({ name }: { name: (typeof NAV)[number]["icon"] }) {
  const common = {
    width: 26,
    height: 26,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.65,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  if (name === "grid") {
    return (
      <svg {...common}>
        <rect x="3" y="3" width="7.5" height="7.5" rx="1.4" />
        <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.4" />
        <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.4" />
        <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.4" />
      </svg>
    );
  }

  if (name === "players") {
    return (
      <svg {...common}>
        <circle cx="9" cy="7.5" r="3.2" />
        <path d="M3.2 19.5c1.1-3.3 3.3-5 5.8-5s4.7 1.7 5.8 5" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M14.8 14.8c2.1.5 3.7 2 4.6 4.7" />
      </svg>
    );
  }

  if (name === "card") {
    return (
      <svg {...common}>
        <rect x="2" y="5" width="20" height="14" rx="2.2" />
        <path d="M2 10h20" />
        <path d="M6.5 15h4" />
        <path d="M15.5 15h2.5" />
      </svg>
    );
  }

  if (name === "agents") {
    return (
      <svg {...common}>
        <circle cx="12" cy="5.5" r="2.6" />
        <path d="M7 19.5c.8-3.2 2.6-4.8 5-4.8s4.2 1.6 5 4.8" />
        <circle cx="5.5" cy="9" r="2.1" />
        <path d="M2.2 18.5c.6-2.4 1.9-3.6 3.6-3.6" />
        <circle cx="18.5" cy="9" r="2.1" />
        <path d="M18.2 14.9c1.7 0 3 1.2 3.6 3.6" />
      </svg>
    );
  }

  if (name === "leaderboard") {
    return (
      <svg {...common}>
        <path d="M4 19.5V11h4v8.5" />
        <path d="M10 19.5V5.5h4v14" />
        <path d="M16 19.5v-5.5h4v5.5" />
      </svg>
    );
  }

  if (name === "bigwins") {
    return (
      <svg {...common}>
        <path d="M12 4.2 14 8.4l4.6.7-3.3 3.1.8 4.5L12 14.6 7.9 16.7l.8-4.5-3.3-3.1 4.6-.7L12 4.2Z" />
        <path d="M7 19.5h10" />
      </svg>
    );
  }

  if (name === "quests") {
    return (
      <svg {...common}>
        <path d="M12 3.5 14.2 9.2 20 10l-4.2 3.8L17 20l-5-2.8L7 20l1.2-6.2L4 10l5.8-.8L12 3.5Z" />
      </svg>
    );
  }

  if (name === "announce") {
    return (
      <svg {...common}>
        <path d="M3 10.5v3h3l6 4.5V6L6 10.5H3Z" />
        <path d="M16 9.2a3.2 3.2 0 0 1 0 5.6" />
        <path d="M18.2 7a5.6 5.6 0 0 1 0 10" />
      </svg>
    );
  }

  if (name === "faqs") {
    return (
      <svg {...common}>
        <path d="M8 7h8" />
        <path d="M8 12h8" />
        <path d="M8 17h5" />
        <rect x="4" y="3.5" width="16" height="17" rx="2.2" />
      </svg>
    );
  }

  if (name === "ads") {
    return (
      <svg {...common}>
        <rect x="3" y="6" width="18" height="12" rx="2" />
        <path d="M3 15.5 8 11l3 2.5 4-4.5 6 6" />
        <circle cx="8.2" cy="9.2" r="1.2" />
      </svg>
    );
  }

  // Rate — rising trend line with arrow (mockup)
  return (
    <svg {...common}>
      <path d="M3.5 16.5 9 11l3.5 3.5L20 7" />
      <path d="M14.5 7H20v5.5" />
    </svg>
  );
}
