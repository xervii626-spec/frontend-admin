"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";

export type SearchableSelectOption = {
  value: string;
  label: string;
  meta?: string;
};

type SearchableSelectProps = {
  options: SearchableSelectOption[];
  value: string | null;
  onChange: (value: string | null) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  allLabel?: string;
  disabled?: boolean;
  className?: string;
  /** Visible rows before overflow-y scroll (default 8). */
  maxVisibleItems?: number;
};

export function SearchableSelect({
  options,
  value,
  onChange,
  placeholder = "Select…",
  searchPlaceholder = "Search…",
  emptyText = "No matches",
  allLabel = "All",
  disabled = false,
  className = "",
  maxVisibleItems = 8,
}: SearchableSelectProps) {
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const selected = useMemo(
    () => options.find((option) => option.value === value) ?? null,
    [options, value],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((option) => {
      const hay = `${option.label} ${option.meta ?? ""} ${option.value}`.toLowerCase();
      return hay.includes(q);
    });
  }, [options, query]);

  useEffect(() => {
    if (!open) return;
    function onDoc(e: MouseEvent) {
      if (!rootRef.current?.contains(e.target as Node)) {
        setOpen(false);
        setQuery("");
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        setQuery("");
      }
    }
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [open]);

  return (
    <div ref={rootRef} className={`relative min-w-[220px] ${className}`}>
      <button
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => {
          if (disabled) return;
          setOpen((v) => !v);
        }}
        className="flex h-[42px] w-full items-center justify-between gap-2 rounded-lg border border-[#3a3220] bg-[#101010] px-3 text-left text-sm text-[#f5efe0] transition hover:border-[#d4af37]/45 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <span className="min-w-0 truncate">
          {selected ? (
            <>
              <span className="font-medium">{selected.label}</span>
              {selected.meta ? (
                <span className="ml-2 text-[0.72rem] text-[#8a8070]">
                  {selected.meta}
                </span>
              ) : null}
            </>
          ) : (
            <span className="text-[#8a8070]">{placeholder}</span>
          )}
        </span>
        <ChevronIcon open={open} />
      </button>

      {open ? (
        <div className="absolute left-0 right-0 z-40 mt-1 overflow-hidden rounded-lg border border-[#3a3220] bg-[#121212] shadow-[0_16px_40px_rgba(0,0,0,0.55)]">
          <div className="border-b border-[#2a2418] p-2">
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full rounded-md border border-[#3a3220] bg-[#0c0c0c] px-3 py-2 text-sm text-[#f5efe0] placeholder:text-[#8a8070] outline-none focus:border-[#d4af37]/55"
            />
          </div>
          <ul
            id={listId}
            role="listbox"
            className="overflow-y-auto overscroll-contain py-1"
            style={{
              maxHeight: `${Math.max(1, maxVisibleItems) * 2.75}rem`,
            }}
          >
            {allLabel ? (
              <li>
                <button
                  type="button"
                  role="option"
                  aria-selected={value == null}
                  onClick={() => {
                    onChange(null);
                    setOpen(false);
                    setQuery("");
                  }}
                  className={`flex w-full px-3 py-2 text-left text-sm transition hover:bg-white/[0.04] ${
                    value == null ? "text-[#e8c547]" : "text-[#c5bba3]"
                  }`}
                >
                  {allLabel}
                </button>
              </li>
            ) : null}
            {filtered.length === 0 ? (
              <li className="px-3 py-3 text-sm text-[#8a8070]">{emptyText}</li>
            ) : (
              filtered.map((option) => {
                const active = option.value === value;
                return (
                  <li key={option.value}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={active}
                      onClick={() => {
                        onChange(option.value);
                        setOpen(false);
                        setQuery("");
                      }}
                      className={`flex w-full flex-col px-3 py-2 text-left transition hover:bg-white/[0.04] ${
                        active ? "bg-white/[0.03]" : ""
                      }`}
                    >
                      <span
                        className={`truncate text-sm ${
                          active ? "text-[#e8c547]" : "text-[#f5efe0]"
                        }`}
                      >
                        {option.label}
                      </span>
                      {option.meta ? (
                        <span className="truncate text-[0.68rem] text-[#8a8070]">
                          {option.meta}
                        </span>
                      ) : null}
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#8a8070"
      strokeWidth="2"
      className={`shrink-0 transition ${open ? "rotate-180" : ""}`}
      aria-hidden
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}
