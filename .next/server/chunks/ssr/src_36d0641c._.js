module.exports = [
"[project]/src/components/table/DataTable.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DataTable",
    ()=>DataTable,
    "PAGE_LIMITS",
    ()=>PAGE_LIMITS,
    "useClientPage",
    ()=>useClientPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
const PAGE_LIMITS = [
    10,
    20,
    50
];
function useClientPage(rows, initialLimit = 20) {
    const [page, setPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(1);
    const [limit, setLimitState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialLimit);
    const total = rows.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const current = Math.min(page, totalPages);
    const start = (current - 1) * limit;
    const pageRows = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>rows.slice(start, start + limit), [
        rows,
        start,
        limit
    ]);
    function setLimit(next) {
        setLimitState(next);
        setPage(1);
    }
    return {
        page: current,
        setPage,
        limit,
        setLimit,
        total,
        rows: pageRows
    };
}
function DataTable({ columns, rows, rowKey, loading = false, loadingText = "Loading…", emptyText = "Nothing to show.", errorText, minWidthClass = "min-w-[720px]", tone = "gold", framed = true, fill = false, page, limit, total, onPageChange, onLimitChange, footerNote, banner, showPagination = true, infinite = false, hasMore = false, loadingMore = false, onLoadMore, scrollMaxClass = "max-h-[min(70vh,640px)]" }) {
    const totalPages = Math.max(1, Math.ceil(total / limit) || 1);
    const currentPage = Math.min(Math.max(page, 1), totalPages);
    const visibleRows = infinite ? rows.slice(0, Math.min(rows.length, currentPage * limit)) : rows;
    const hasBufferedNext = infinite && visibleRows.length < rows.length;
    const canGoPrev = currentPage > 1;
    const canGoNext = infinite ? hasBufferedNext || hasMore : currentPage < totalPages;
    const colSpan = Math.max(columns.length, 1);
    const showEmpty = !loading && visibleRows.length === 0;
    const message = errorText ? errorText : loading && rows.length === 0 ? loadingText : showEmpty ? emptyText : null;
    const scrollRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const onScroll = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((event)=>{
        if (!infinite || !onLoadMore || !hasMore || loadingMore || loading) return;
        const el = event.currentTarget;
        if (el.scrollTop + el.clientHeight >= el.scrollHeight - 120) {
            onLoadMore();
        }
    }, [
        hasMore,
        infinite,
        loading,
        loadingMore,
        onLoadMore
    ]);
    const footerLeft = footerNote ?? (infinite ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        children: [
            "Showing ",
            visibleRows.length,
            " of ",
            total,
            " total",
            loadingMore ? " · loading…" : hasMore ? " · scroll for more" : ""
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/table/DataTable.tsx",
        lineNumber: 133,
        columnNumber: 7
    }, this) : null);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: framed ? "overflow-hidden rounded-xl border border-[#d4af37]/35 bg-[#0c0c0c]" : fill ? "flex min-h-0 flex-1 flex-col" : "",
        children: [
            banner,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: scrollRef,
                onScroll: infinite ? onScroll : undefined,
                className: fill ? "min-h-0 flex-1 overflow-auto" : infinite ? `overflow-auto ${scrollMaxClass}` : "overflow-x-auto",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                    className: `w-full border-collapse text-left ${minWidthClass}`,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                            className: tone === "muted" || infinite ? "sticky top-0 z-10 bg-[#101010]" : undefined,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                className: tone === "gold" ? "bg-[linear-gradient(180deg,#e0c56a_0%,#d4af37_55%,#b8922a_100%)] text-[#1a1204]" : "text-[0.58rem] tracking-[0.14em] text-[#8a8070]",
                                children: columns.map((column)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        className: `px-4 py-3 font-extrabold tracking-[0.14em] ${tone === "muted" ? "px-3 py-2.5 text-[0.58rem] font-semibold" : "text-[0.68rem]"} ${column.align === "center" ? "text-center" : "text-left"} ${column.className ?? ""}`,
                                        children: column.header
                                    }, column.key, false, {
                                        fileName: "[project]/src/components/table/DataTable.tsx",
                                        lineNumber: 179,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/table/DataTable.tsx",
                                lineNumber: 171,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/table/DataTable.tsx",
                            lineNumber: 164,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                            children: [
                                message ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                        colSpan: colSpan,
                                        className: `px-4 py-10 text-center text-sm ${errorText ? "text-[#ffb4b4]" : "text-[#8a8070]"}`,
                                        children: message
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/table/DataTable.tsx",
                                        lineNumber: 197,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/table/DataTable.tsx",
                                    lineNumber: 196,
                                    columnNumber: 15
                                }, this) : visibleRows.map((row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                        className: "border-t border-[#2a2418] text-[0.78rem] text-[#e8e0d0] transition hover:bg-white/[0.02]",
                                        children: columns.map((column)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                className: `px-4 py-3.5 ${tone === "muted" ? "px-3 py-2.5" : ""} ${column.align === "center" ? "text-center" : ""} ${column.className ?? ""}`,
                                                children: column.render(row)
                                            }, column.key, false, {
                                                fileName: "[project]/src/components/table/DataTable.tsx",
                                                lineNumber: 213,
                                                columnNumber: 21
                                            }, this))
                                    }, rowKey(row), false, {
                                        fileName: "[project]/src/components/table/DataTable.tsx",
                                        lineNumber: 208,
                                        columnNumber: 17
                                    }, this)),
                                infinite && loadingMore && rows.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                        colSpan: colSpan,
                                        className: "px-4 py-3 text-center text-[0.72rem] text-[#8a8070]",
                                        children: "Loading more…"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/table/DataTable.tsx",
                                        lineNumber: 229,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/table/DataTable.tsx",
                                    lineNumber: 228,
                                    columnNumber: 15
                                }, this) : null
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/table/DataTable.tsx",
                            lineNumber: 194,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/table/DataTable.tsx",
                    lineNumber: 161,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/table/DataTable.tsx",
                lineNumber: 150,
                columnNumber: 7
            }, this),
            showPagination || footerLeft ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col gap-3 border-t border-[#2a2418] px-4 py-3 sm:flex-row sm:items-center sm:justify-between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "min-w-0 text-[0.72rem] text-[#8a8070]",
                        children: footerLeft
                    }, void 0, false, {
                        fileName: "[project]/src/components/table/DataTable.tsx",
                        lineNumber: 243,
                        columnNumber: 11
                    }, this),
                    showPagination ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[0.7rem] text-[#8a8070]",
                                children: [
                                    "Page ",
                                    currentPage,
                                    " of ",
                                    totalPages,
                                    " · ",
                                    total,
                                    " total"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/table/DataTable.tsx",
                                lineNumber: 248,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "inline-flex items-center gap-1.5 text-[0.68rem] text-[#c5bba3]",
                                children: [
                                    "Rows",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                        value: limit,
                                        onChange: (event)=>{
                                            onLimitChange(Number(event.target.value));
                                            onPageChange(1);
                                        },
                                        className: "rounded-md border border-[#3a3220] bg-[#161616] px-2 py-1 text-[0.7rem] text-[#f5efe0]",
                                        children: PAGE_LIMITS.map((size)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: size,
                                                children: size
                                            }, size, false, {
                                                fileName: "[project]/src/components/table/DataTable.tsx",
                                                lineNumber: 262,
                                                columnNumber: 21
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/table/DataTable.tsx",
                                        lineNumber: 253,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/table/DataTable.tsx",
                                lineNumber: 251,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                disabled: !canGoPrev,
                                onClick: ()=>onPageChange(Math.max(1, currentPage - 1)),
                                className: "rounded-md border border-[#3a3220] bg-[#161616] px-3 py-1.5 text-[0.7rem] text-[#c5bba3] disabled:opacity-40",
                                children: "Previous"
                            }, void 0, false, {
                                fileName: "[project]/src/components/table/DataTable.tsx",
                                lineNumber: 268,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                disabled: !canGoNext || loading,
                                onClick: ()=>{
                                    if (!infinite) {
                                        onPageChange(currentPage + 1);
                                        return;
                                    }
                                    if (hasBufferedNext) {
                                        onPageChange(currentPage + 1);
                                        return;
                                    }
                                    if (hasMore && !loadingMore) {
                                        onLoadMore?.();
                                    }
                                },
                                className: "rounded-md border border-[#3a3220] bg-[#161616] px-3 py-1.5 text-[0.7rem] text-[#c5bba3] disabled:opacity-40",
                                children: infinite && loadingMore ? "Loading…" : "Next"
                            }, void 0, false, {
                                fileName: "[project]/src/components/table/DataTable.tsx",
                                lineNumber: 276,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/table/DataTable.tsx",
                        lineNumber: 247,
                        columnNumber: 13
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/table/DataTable.tsx",
                lineNumber: 242,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/table/DataTable.tsx",
        lineNumber: 140,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/lib/extractApiError.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Normalize RTK Query / fetch errors into a short user-facing string. */ __turbopack_context__.s([
    "extractApiError",
    ()=>extractApiError
]);
function extractApiError(err, fallback = "Request failed") {
    if (err && typeof err === "object" && "data" in err) {
        const data = err.data;
        const message = data?.message;
        if (Array.isArray(message)) return message.join(", ");
        if (typeof message === "string" && message.trim()) return message;
    }
    if (err && typeof err === "object" && "status" in err) {
        const status = err.status;
        if (status === 401) return "Session expired. Please log in again.";
        if (status === "FETCH_ERROR") {
            return "Cannot reach API. Is the backend running?";
        }
    }
    return fallback;
}
}),
"[project]/src/store/api/paymentsApi.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "applyPaymentStatusInCache",
    ()=>applyPaymentStatusInCache,
    "paymentsApi",
    ()=>paymentsApi,
    "useApprovePaymentMutation",
    ()=>useApprovePaymentMutation,
    "useGetAdminPaymentsQuery",
    ()=>useGetAdminPaymentsQuery,
    "useGetAdminRateQuery",
    ()=>useGetAdminRateQuery,
    "useRejectPaymentMutation",
    ()=>useRejectPaymentMutation,
    "useSetAdminRateMutation",
    ()=>useSetAdminRateMutation
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/baseApi.ts [app-ssr] (ecmascript)");
;
const paymentsApi = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["baseApi"].injectEndpoints({
    endpoints: (build)=>({
            getAdminRate: build.query({
                query: ()=>"/admin/payments/rate",
                providesTags: [
                    "Rate"
                ]
            }),
            setAdminRate: build.mutation({
                query: (body)=>({
                        url: "/admin/payments/rate",
                        method: "PUT",
                        body
                    }),
                invalidatesTags: [
                    "Rate"
                ]
            }),
            getAdminPayments: build.query({
                query: (params)=>({
                        url: "/admin/payments",
                        params: {
                            page: params?.page ?? 1,
                            limit: params?.limit ?? 50,
                            // omit status => all; pass "pending" | "approved" | ... to filter
                            ...params?.status ? {
                                status: params.status
                            } : {},
                            ...params?.type ? {
                                type: params.type
                            } : {}
                        }
                    }),
                providesTags: [
                    "Payments"
                ]
            }),
            approvePayment: build.mutation({
                query: ({ id, adminNote })=>({
                        url: `/admin/payments/${id}/approve`,
                        method: "POST",
                        body: adminNote ? {
                            adminNote
                        } : {}
                    })
            }),
            rejectPayment: build.mutation({
                query: ({ id, adminNote })=>({
                        url: `/admin/payments/${id}/reject`,
                        method: "POST",
                        body: adminNote ? {
                            adminNote
                        } : {}
                    })
            })
        })
});
const { useGetAdminRateQuery, useSetAdminRateMutation, useGetAdminPaymentsQuery, useApprovePaymentMutation, useRejectPaymentMutation } = paymentsApi;
function listArgs(args) {
    return args && typeof args === "object" ? args : undefined;
}
function applyPaymentStatusInCache(dispatch, state, id, status, payment) {
    const entries = paymentsApi.util.selectInvalidatedBy(state, [
        "Payments"
    ]);
    return entries.filter((entry)=>entry.endpointName === "getAdminPayments").map((entry)=>dispatch(paymentsApi.util.updateQueryData("getAdminPayments", entry.originalArgs, (draft)=>{
            const params = listArgs(entry.originalArgs);
            const filter = params?.status;
            const belongs = !filter || filter === status;
            const idx = draft.items.findIndex((item)=>item.id === id);
            if (idx >= 0) {
                if (!belongs) {
                    draft.items.splice(idx, 1);
                    draft.total = Math.max(0, draft.total - 1);
                    return;
                }
                if (payment) draft.items[idx] = payment;
                else draft.items[idx].status = status;
                return;
            }
            if (!payment || !belongs) return;
            if (draft.items.some((item)=>item.id === payment.id)) return;
            draft.items.unshift(payment);
            draft.total += 1;
            const limit = params?.limit ?? draft.limit;
            if (draft.items.length > limit) draft.items.pop();
        })));
}
}),
"[project]/src/store/api/settingsApi.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "settingsApi",
    ()=>settingsApi,
    "useCreateBigWinThresholdMutation",
    ()=>useCreateBigWinThresholdMutation,
    "useDeleteBigWinThresholdMutation",
    ()=>useDeleteBigWinThresholdMutation,
    "useGetBigWinThresholdsQuery",
    ()=>useGetBigWinThresholdsQuery,
    "useGetDailyLoginBonusQuery",
    ()=>useGetDailyLoginBonusQuery,
    "useGetFeePercentsQuery",
    ()=>useGetFeePercentsQuery,
    "useGetTelegramRegisterQuery",
    ()=>useGetTelegramRegisterQuery,
    "useSetDailyLoginBonusMutation",
    ()=>useSetDailyLoginBonusMutation,
    "useSetFeePercentsMutation",
    ()=>useSetFeePercentsMutation,
    "useSetTelegramRegisterMutation",
    ()=>useSetTelegramRegisterMutation,
    "useUpdateBigWinThresholdMutation",
    ()=>useUpdateBigWinThresholdMutation
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/baseApi.ts [app-ssr] (ecmascript)");
;
const settingsApi = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["baseApi"].injectEndpoints({
    endpoints: (build)=>({
            getTelegramRegister: build.query({
                query: ()=>"/admin/settings/telegram-register",
                providesTags: [
                    "Settings"
                ]
            }),
            setTelegramRegister: build.mutation({
                query: (body)=>({
                        url: "/admin/settings/telegram-register",
                        method: "PUT",
                        body
                    }),
                invalidatesTags: [
                    "Settings"
                ]
            }),
            getDailyLoginBonus: build.query({
                query: ()=>"/admin/settings/daily-login-bonus",
                providesTags: [
                    "Settings"
                ]
            }),
            setDailyLoginBonus: build.mutation({
                query: (body)=>({
                        url: "/admin/settings/daily-login-bonus",
                        method: "PUT",
                        body
                    }),
                invalidatesTags: [
                    "Settings"
                ]
            }),
            getBigWinThresholds: build.query({
                query: ()=>"/admin/settings/big-win-thresholds",
                providesTags: [
                    "Settings"
                ]
            }),
            createBigWinThreshold: build.mutation({
                query: (body)=>({
                        url: "/admin/settings/big-win-thresholds",
                        method: "POST",
                        body
                    }),
                invalidatesTags: [
                    "Settings"
                ]
            }),
            updateBigWinThreshold: build.mutation({
                query: ({ id, ...body })=>({
                        url: `/admin/settings/big-win-thresholds/${id}`,
                        method: "PUT",
                        body
                    }),
                invalidatesTags: [
                    "Settings"
                ]
            }),
            deleteBigWinThreshold: build.mutation({
                query: ({ id })=>({
                        url: `/admin/settings/big-win-thresholds/${id}`,
                        method: "DELETE"
                    }),
                invalidatesTags: [
                    "Settings"
                ]
            }),
            getFeePercents: build.query({
                query: ()=>"/admin/settings/fees",
                providesTags: [
                    "Settings"
                ]
            }),
            setFeePercents: build.mutation({
                query: (body)=>({
                        url: "/admin/settings/fees",
                        method: "PUT",
                        body
                    }),
                invalidatesTags: [
                    "Settings"
                ]
            })
        })
});
const { useGetTelegramRegisterQuery, useSetTelegramRegisterMutation, useGetDailyLoginBonusQuery, useSetDailyLoginBonusMutation, useGetBigWinThresholdsQuery, useCreateBigWinThresholdMutation, useUpdateBigWinThresholdMutation, useDeleteBigWinThresholdMutation, useGetFeePercentsQuery, useSetFeePercentsMutation } = settingsApi;
}),
"[project]/src/app/(ops)/rate/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>RatePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$table$2f$DataTable$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/table/DataTable.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$extractApiError$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/extractApiError.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/paymentsApi.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$settingsApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/settingsApi.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
const TABS = [
    {
        id: "rate",
        label: "RATE & TELEGRAM"
    },
    {
        id: "daily",
        label: "DAILY LOGIN"
    },
    {
        id: "bigwin",
        label: "BIG WIN"
    },
    {
        id: "fees",
        label: "FEES"
    }
];
function RatePage() {
    const [tab, setTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("rate");
    const { data, isFetching, isError, error, refetch } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useGetAdminRateQuery"])();
    const [setRate, { isLoading: saving }] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSetAdminRateMutation"])();
    const { data: tgData, isFetching: tgFetching } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$settingsApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useGetTelegramRegisterQuery"])();
    const [setTelegram, { isLoading: tgSaving }] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$settingsApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSetTelegramRegisterMutation"])();
    const { data: dailyData } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$settingsApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useGetDailyLoginBonusQuery"])();
    const [setDaily, { isLoading: dailySaving }] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$settingsApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSetDailyLoginBonusMutation"])();
    const { data: bigWinData, isLoading: bigWinLoading, isError: bigWinIsError, error: bigWinListError, refetch: refetchBigWin } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$settingsApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useGetBigWinThresholdsQuery"])();
    const [createBigWin, { isLoading: bigWinCreating }] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$settingsApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCreateBigWinThresholdMutation"])();
    const [updateBigWin, { isLoading: bigWinUpdating }] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$settingsApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useUpdateBigWinThresholdMutation"])();
    const [deleteBigWin, { isLoading: bigWinDeleting }] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$settingsApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useDeleteBigWinThresholdMutation"])();
    const current = data?.mmkPerUsd ?? "";
    const [value, setValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [formError, setFormError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [savedFlash, setSavedFlash] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [tgUrl, setTgUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [tgError, setTgError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [tgFlash, setTgFlash] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [dailyMmk, setDailyMmk] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [dailyError, setDailyError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [dailyFlash, setDailyFlash] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [bigWinMmk, setBigWinMmk] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [bigWinLabel, setBigWinLabel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [bigWinError, setBigWinError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [bigWinFlash, setBigWinFlash] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const { data: feeData, isFetching: feeFetching } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$settingsApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useGetFeePercentsQuery"])();
    const [setFees, { isLoading: feeSaving }] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$settingsApi$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSetFeePercentsMutation"])();
    const [depositFee, setDepositFee] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [winFee, setWinFee] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [withdrawFee, setWithdrawFee] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [feeError, setFeeError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [feeFlash, setFeeFlash] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (feeData?.depositFeePercent != null) setDepositFee(stripTrailingZeros(feeData.depositFeePercent));
        if (feeData?.winFeePercent != null) setWinFee(stripTrailingZeros(feeData.winFeePercent));
        if (feeData?.withdrawFeePercent != null) setWithdrawFee(stripTrailingZeros(feeData.withdrawFeePercent));
    }, [
        feeData?.depositFeePercent,
        feeData?.winFeePercent,
        feeData?.withdrawFeePercent
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (current) setValue(current);
    }, [
        current
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (typeof tgData?.telegramRegisterUrl === "string") {
            setTgUrl(tgData.telegramRegisterUrl);
        }
    }, [
        tgData?.telegramRegisterUrl
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (typeof dailyData?.pendingDailyLoginBonusMmk === "string") {
            setDailyMmk(dailyData.pendingDailyLoginBonusMmk);
        } else if (typeof dailyData?.dailyLoginBonusMmk === "string") {
            setDailyMmk(dailyData.dailyLoginBonusMmk);
        }
    }, [
        dailyData?.dailyLoginBonusMmk,
        dailyData?.pendingDailyLoginBonusMmk
    ]);
    const hasPendingDaily = Boolean(dailyData?.pendingDailyLoginBonusMmk);
    const dailyUnchanged = hasPendingDaily ? dailyMmk === (dailyData?.pendingDailyLoginBonusMmk ?? "") : dailyMmk === (dailyData?.dailyLoginBonusMmk ?? "");
    const bigWinRows = bigWinData?.items ?? [];
    const bigWinTotal = bigWinRows.length;
    const bigWinColumns = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>[
            {
                key: "amountMmk",
                header: "AMOUNT MMK",
                render: (row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-sm tabular-nums text-[#f5efe0]",
                        children: Number(row.amountMmk).toLocaleString("en-US")
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 132,
                        columnNumber: 11
                    }, this)
            },
            {
                key: "label",
                header: "LABEL",
                render: (row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-sm text-[#c5bba3]",
                        children: row.label ?? "—"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 141,
                        columnNumber: 11
                    }, this)
            },
            {
                key: "status",
                header: "STATUS",
                render: (row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: `inline-flex rounded-full border px-2.5 py-1 text-[0.68rem] font-semibold ${row.isActive ? "border-[#2ecc71]/40 text-[#7dffa3]" : "border-[#3a3220] text-[#8a8070]"}`,
                        children: row.isActive ? "ACTIVE" : "OFF"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 148,
                        columnNumber: 11
                    }, this)
            },
            {
                key: "actions",
                header: "ACTIONS",
                align: "center",
                render: (row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap items-center justify-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                disabled: bigWinUpdating || bigWinDeleting,
                                onClick: async ()=>{
                                    setBigWinError(null);
                                    try {
                                        await updateBigWin({
                                            id: row.id,
                                            isActive: !row.isActive
                                        }).unwrap();
                                    } catch (err) {
                                        setBigWinError((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$extractApiError$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["extractApiError"])(err));
                                    }
                                },
                                className: "rounded-md border border-[#3a3220] px-2.5 py-1.5 text-[0.68rem] font-semibold tracking-[0.1em] text-[#c5bba3] hover:text-[#e8c547] disabled:opacity-50",
                                children: row.isActive ? "DISABLE" : "ENABLE"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 165,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                disabled: bigWinUpdating || bigWinDeleting,
                                onClick: async ()=>{
                                    setBigWinError(null);
                                    try {
                                        await deleteBigWin({
                                            id: row.id
                                        }).unwrap();
                                    } catch (err) {
                                        setBigWinError((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$extractApiError$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["extractApiError"])(err));
                                    }
                                },
                                className: "rounded-md border border-[#e74c3c]/35 px-2.5 py-1.5 text-[0.68rem] font-semibold tracking-[0.1em] text-[#ff8f8f] disabled:opacity-50",
                                children: "DELETE"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 183,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 164,
                        columnNumber: 11
                    }, this)
            }
        ], [
        bigWinUpdating,
        bigWinDeleting,
        updateBigWin,
        deleteBigWin
    ]);
    const previewUsd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const rate = Number(value || current || 0);
        if (!rate || !Number.isFinite(rate) || rate <= 0) return null;
        return (45_000 / rate).toFixed(4);
    }, [
        value,
        current
    ]);
    async function onSubmitRate(e) {
        e.preventDefault();
        setFormError(null);
        setSavedFlash(false);
        if (!/^\d+(\.\d{1,4})?$/.test(value) || Number(value) <= 0) {
            setFormError("Enter a positive MMK amount (max 4 decimals).");
            return;
        }
        try {
            await setRate({
                mmkPerUsd: value
            }).unwrap();
            setSavedFlash(true);
        } catch (err) {
            setFormError((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$extractApiError$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["extractApiError"])(err));
        }
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col gap-5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "font-[family-name:var(--font-cinzel)] text-[1.75rem] font-semibold tracking-[0.14em] text-[#e8c547]",
                        children: "SETTINGS"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 230,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-2 h-px max-w-[140px] bg-gradient-to-r from-[#d4af37] via-[#d4af37]/70 to-transparent"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 233,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-2 text-sm text-[#9a9280]",
                        children: "Rate, telegram, daily login, big-win & platform fees"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 234,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                lineNumber: 229,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap gap-2",
                children: TABS.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>setTab(t.id),
                        className: `rounded-lg px-3 py-2 text-[0.7rem] font-semibold tracking-[0.12em] ${tab === t.id ? "bg-[#d4af37] text-[#1a1205]" : "border border-[#2a2418] text-[#c4b48a] hover:text-[#e8c547]"}`,
                        children: t.label
                    }, t.id, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 241,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                lineNumber: 239,
                columnNumber: 7
            }, this),
            tab === "rate" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col gap-5",
                children: [
                    isError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-xl border border-[#e74c3c]/40 bg-[rgba(120,30,30,0.2)] px-4 py-6 text-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm text-[#ff8f8f]",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$extractApiError$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["extractApiError"])(error, "Could not load rate.")
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 260,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>refetch(),
                                className: "mt-3 rounded-md border border-[#d4af37]/50 px-3 py-1.5 text-xs font-semibold text-[#e8c547]",
                                children: "Retry"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 263,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 259,
                        columnNumber: 13
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid gap-4 lg:grid-cols-[1.1fr_0.9fr]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "rounded-xl border border-[#d4af37]/35 bg-[#0c0c0c] p-5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[0.68rem] font-semibold tracking-[0.16em] text-[#8a8070]",
                                        children: [
                                            "CURRENT FX",
                                            isFetching ? " · refreshing…" : ""
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                        lineNumber: 274,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-3 font-[family-name:var(--font-cinzel)] text-2xl tracking-[0.08em] text-[#e8c547]",
                                        children: [
                                            "1 USD =",
                                            " ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "tabular-nums",
                                                children: current ? Number(current).toLocaleString("en-US", {
                                                    maximumFractionDigits: 4
                                                }) : "—"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                                lineNumber: 280,
                                                columnNumber: 19
                                            }, this),
                                            " ",
                                            "MMK"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                        lineNumber: 278,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-2 text-sm text-[#9a9280]",
                                        children: [
                                            "Wallet stays USD · display currency",
                                            " ",
                                            data?.displayCurrency ?? "MMK"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                        lineNumber: 289,
                                        columnNumber: 17
                                    }, this),
                                    previewUsd ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-4 rounded-lg border border-[#2a2418] bg-[#101010] px-3 py-2.5 text-sm text-[#c5bba3]",
                                        children: [
                                            "Example: 45,000 MMK ≈",
                                            " ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-semibold text-[#f5efe0]",
                                                children: [
                                                    previewUsd,
                                                    " USD"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                                lineNumber: 296,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                        lineNumber: 294,
                                        columnNumber: 19
                                    }, this) : null
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 273,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                onSubmit: onSubmitRate,
                                className: "rounded-xl border border-[#d4af37]/35 bg-[#0c0c0c] p-5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[0.68rem] font-semibold tracking-[0.16em] text-[#8a8070]",
                                        children: "UPDATE RATE"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                        lineNumber: 307,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "mt-4 block",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]",
                                                children: "MMK PER 1 USD"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                                lineNumber: 311,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                value: value,
                                                onChange: (e)=>setValue(e.target.value.replace(/[^\d.]/g, "")),
                                                inputMode: "decimal",
                                                disabled: saving || isFetching,
                                                className: "w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm tabular-nums text-[#f5efe0]"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                                lineNumber: 314,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                        lineNumber: 310,
                                        columnNumber: 17
                                    }, this),
                                    formError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-3 rounded-md border border-[#e74c3c]/40 bg-[rgba(120,30,30,0.25)] px-3 py-2 text-sm text-[#ff8f8f]",
                                        children: formError
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                        lineNumber: 325,
                                        columnNumber: 19
                                    }, this) : null,
                                    savedFlash ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-3 rounded-md border border-[#2ecc71]/40 bg-[rgba(22,90,50,0.25)] px-3 py-2 text-sm text-[#7dffa3]",
                                        children: "Rate saved."
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                        lineNumber: 330,
                                        columnNumber: 19
                                    }, this) : null,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-4 flex gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                disabled: saving || !current,
                                                onClick: ()=>{
                                                    setValue(current);
                                                    setFormError(null);
                                                    setSavedFlash(false);
                                                },
                                                className: "flex-1 rounded-md border border-[#3a3220] px-3 py-2.5 text-sm text-[#c5bba3] disabled:opacity-50",
                                                children: "Reset"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                                lineNumber: 335,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "submit",
                                                disabled: saving || value === current,
                                                className: "flex-1 rounded-md bg-[linear-gradient(180deg,#e0c56a_0%,#d4af37_55%,#b8922a_100%)] px-3 py-2.5 text-sm font-extrabold tracking-[0.1em] text-[#1a1205] disabled:opacity-60",
                                                children: saving ? "SAVING…" : "SAVE"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                                lineNumber: 347,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                        lineNumber: 334,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 303,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 272,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                        onSubmit: async (e)=>{
                            e.preventDefault();
                            setTgError(null);
                            setTgFlash(false);
                            const url = tgUrl.trim();
                            if (!/^https:\/\/(t\.me|telegram\.me)\//i.test(url)) {
                                setTgError("Use an https://t.me/… or https://telegram.me/… link.");
                                return;
                            }
                            try {
                                await setTelegram({
                                    telegramRegisterUrl: url
                                }).unwrap();
                                setTgFlash(true);
                            } catch (err) {
                                setTgError((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$extractApiError$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["extractApiError"])(err));
                            }
                        },
                        className: "rounded-xl border border-[#d4af37]/35 bg-[#0c0c0c] p-5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[0.68rem] font-semibold tracking-[0.16em] text-[#8a8070]",
                                children: [
                                    "TELEGRAM REGISTER",
                                    tgFetching ? " · loading…" : ""
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 380,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-2 text-sm text-[#9a9280]",
                                children: "Login “Register Now” opens this channel / bot link."
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 384,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "mt-4 block",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]",
                                        children: "TELEGRAM URL"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                        lineNumber: 388,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        value: tgUrl,
                                        onChange: (e)=>setTgUrl(e.target.value),
                                        placeholder: "https://t.me/your_channel",
                                        disabled: tgSaving,
                                        className: "w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm text-[#f5efe0]"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                        lineNumber: 391,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 387,
                                columnNumber: 13
                            }, this),
                            tgError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-3 text-sm text-[#ff8f8f]",
                                children: tgError
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 400,
                                columnNumber: 15
                            }, this) : null,
                            tgFlash ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-3 text-sm text-[#7dffa3]",
                                children: "Telegram register URL saved."
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 403,
                                columnNumber: 15
                            }, this) : null,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "submit",
                                disabled: tgSaving || tgUrl.trim() === (tgData?.telegramRegisterUrl ?? ""),
                                className: "mt-4 rounded-md bg-[linear-gradient(180deg,#e0c56a_0%,#d4af37_55%,#b8922a_100%)] px-4 py-2.5 text-sm font-extrabold tracking-[0.1em] text-[#1a1205] disabled:opacity-60",
                                children: tgSaving ? "SAVING…" : "SAVE TELEGRAM URL"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 407,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 359,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                lineNumber: 257,
                columnNumber: 9
            }, this) : null,
            tab === "daily" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                onSubmit: async (e)=>{
                    e.preventDefault();
                    setDailyError(null);
                    setDailyFlash(false);
                    if (!/^\d+(\.\d{1,2})?$/.test(dailyMmk) || Number(dailyMmk) <= 0) {
                        setDailyError("Enter a positive MMK amount.");
                        return;
                    }
                    try {
                        await setDaily({
                            dailyLoginBonusMmk: dailyMmk
                        }).unwrap();
                        setDailyFlash(true);
                    } catch (err) {
                        setDailyError((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$extractApiError$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["extractApiError"])(err));
                    }
                },
                className: "max-w-xl rounded-xl border border-[#d4af37]/35 bg-[#0c0c0c] p-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[0.68rem] font-semibold tracking-[0.16em] text-[#8a8070]",
                        children: "DAILY LOGIN BONUS"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 440,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-2 text-sm text-[#9a9280]",
                        children: "Enter MMK. It applies from the next Yangon day — today stays the same until then."
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 443,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "mt-4 block",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]",
                                children: "AMOUNT (MMK)"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 449,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                value: dailyMmk,
                                onChange: (e)=>setDailyMmk(e.target.value.replace(/[^\d.]/g, "")),
                                inputMode: "decimal",
                                disabled: dailySaving,
                                className: "w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm tabular-nums text-[#f5efe0]"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 452,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 448,
                        columnNumber: 11
                    }, this),
                    hasPendingDaily ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-4 space-y-1.5 rounded-lg border border-[#2a2418] bg-[#101010] px-3 py-3 text-sm",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[#f5efe0]",
                                children: [
                                    "Today:",
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "tabular-nums font-semibold",
                                        children: [
                                            dailyData?.dailyLoginBonusMmk ?? "—",
                                            " MMK"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                        lineNumber: 467,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 465,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[#e8c547]",
                                children: [
                                    "Next day:",
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "tabular-nums font-semibold",
                                        children: [
                                            dailyData?.pendingDailyLoginBonusMmk,
                                            " MMK"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                        lineNumber: 473,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 471,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 464,
                        columnNumber: 13
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-3 text-sm text-[#9a9280]",
                        children: [
                            "Today:",
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "tabular-nums text-[#f5efe0]",
                                children: [
                                    dailyData?.dailyLoginBonusMmk ?? "—",
                                    " MMK"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 481,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 479,
                        columnNumber: 13
                    }, this),
                    dailyError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-3 text-sm text-[#ff8f8f]",
                        children: dailyError
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 488,
                        columnNumber: 13
                    }, this) : null,
                    dailyFlash ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-3 text-sm text-[#7dffa3]",
                        children: "Saved — next day will use the new amount."
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 491,
                        columnNumber: 13
                    }, this) : null,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "submit",
                        disabled: dailySaving || dailyUnchanged,
                        className: "mt-4 rounded-md bg-[linear-gradient(180deg,#e0c56a_0%,#d4af37_55%,#b8922a_100%)] px-4 py-2.5 text-sm font-extrabold tracking-[0.1em] text-[#1a1205] disabled:opacity-60",
                        children: dailySaving ? "SAVING…" : "SAVE"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 495,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                lineNumber: 422,
                columnNumber: 9
            }, this) : null,
            tab === "bigwin" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col gap-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                        onSubmit: async (e)=>{
                            e.preventDefault();
                            setBigWinError(null);
                            setBigWinFlash(false);
                            if (!/^\d+(\.\d{1,2})?$/.test(bigWinMmk) || Number(bigWinMmk) <= 0) {
                                setBigWinError("Enter a positive MMK amount.");
                                return;
                            }
                            try {
                                await createBigWin({
                                    amountMmk: bigWinMmk,
                                    label: bigWinLabel.trim() || undefined
                                }).unwrap();
                                setBigWinMmk("");
                                setBigWinLabel("");
                                setBigWinFlash(true);
                            } catch (err) {
                                setBigWinError((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$extractApiError$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["extractApiError"])(err));
                            }
                        },
                        className: "rounded-xl border border-[#d4af37]/35 bg-[#0c0c0c] p-5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[0.68rem] font-semibold tracking-[0.16em] text-[#8a8070]",
                                children: "ADD THRESHOLD"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 533,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-2 text-sm text-[#9a9280]",
                                children: "Wins at/above the lowest active amount notify admin + related agent (and public ticker)."
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 536,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-2 text-sm text-[#e8c547]",
                                children: [
                                    "Effective min:",
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "tabular-nums font-semibold",
                                        children: [
                                            bigWinData?.effectiveThresholdMmk ? Number(bigWinData.effectiveThresholdMmk).toLocaleString("en-US") : "—",
                                            " ",
                                            "MMK"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                        lineNumber: 542,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 540,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-4 grid gap-3 sm:grid-cols-[1fr_1fr_auto]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "block",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]",
                                                children: "AMOUNT (MMK)"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                                lineNumber: 553,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                value: bigWinMmk,
                                                onChange: (e)=>setBigWinMmk(e.target.value.replace(/[^\d.]/g, "")),
                                                inputMode: "decimal",
                                                placeholder: "50000",
                                                disabled: bigWinCreating,
                                                className: "w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm tabular-nums text-[#f5efe0]"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                                lineNumber: 556,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                        lineNumber: 552,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "block",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]",
                                                children: "LABEL (OPTIONAL)"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                                lineNumber: 568,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                value: bigWinLabel,
                                                onChange: (e)=>setBigWinLabel(e.target.value),
                                                placeholder: "Mega",
                                                disabled: bigWinCreating,
                                                className: "w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm text-[#f5efe0]"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                                lineNumber: 571,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                        lineNumber: 567,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-end",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "submit",
                                            disabled: bigWinCreating || !bigWinMmk,
                                            className: "w-full rounded-md bg-[linear-gradient(180deg,#e0c56a_0%,#d4af37_55%,#b8922a_100%)] px-4 py-2.5 text-sm font-extrabold tracking-[0.1em] text-[#1a1205] disabled:opacity-60 sm:w-auto",
                                            children: bigWinCreating ? "ADDING…" : "ADD"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                            lineNumber: 580,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                        lineNumber: 579,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 551,
                                columnNumber: 13
                            }, this),
                            bigWinError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-3 text-sm text-[#ff8f8f]",
                                children: bigWinError
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 590,
                                columnNumber: 15
                            }, this) : null,
                            bigWinFlash ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-3 text-sm text-[#7dffa3]",
                                children: "Threshold added."
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 593,
                                columnNumber: 15
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 507,
                        columnNumber: 11
                    }, this),
                    bigWinIsError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-xl border border-[#e74c3c]/40 bg-[rgba(120,30,30,0.2)] px-4 py-6 text-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm text-[#ff8f8f]",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$extractApiError$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["extractApiError"])(bigWinListError, "Could not load big-win thresholds.")
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 599,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>refetchBigWin(),
                                className: "mt-3 rounded-md border border-[#d4af37]/50 px-3 py-1.5 text-xs font-semibold text-[#e8c547]",
                                children: "Retry"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 605,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 598,
                        columnNumber: 13
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$table$2f$DataTable$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DataTable"], {
                        columns: bigWinColumns,
                        rows: bigWinRows,
                        rowKey: (row)=>row.id,
                        loading: bigWinLoading && bigWinRows.length === 0,
                        emptyText: "No thresholds yet. Add one above.",
                        minWidthClass: "min-w-[520px]",
                        page: 1,
                        limit: Math.max(bigWinTotal, 10),
                        total: bigWinTotal,
                        onPageChange: ()=>{},
                        onLimitChange: ()=>{},
                        showPagination: false,
                        footerNote: `${bigWinTotal} thresholds (server list)`
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 614,
                        columnNumber: 13
                    }, this),
                    bigWinError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm text-[#ff8f8f]",
                        children: bigWinError
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 631,
                        columnNumber: 13
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                lineNumber: 506,
                columnNumber: 9
            }, this) : null,
            tab === "fees" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                onSubmit: async (e)=>{
                    e.preventDefault();
                    setFeeError(null);
                    setFeeFlash(false);
                    try {
                        await setFees({
                            depositFeePercent: depositFee,
                            winFeePercent: winFee,
                            withdrawFeePercent: withdrawFee
                        }).unwrap();
                        setFeeFlash(true);
                    } catch (err) {
                        setFeeError((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$extractApiError$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["extractApiError"])(err, "Could not save fees."));
                    }
                },
                className: "max-w-lg rounded-xl border border-[#d4af37]/35 bg-[#0c0c0c] p-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[0.68rem] font-semibold tracking-[0.16em] text-[#8a8070]",
                        children: [
                            "PLATFORM FEES ",
                            feeFetching ? "· refreshing…" : ""
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 655,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-2 text-sm text-[#9a9280]",
                        children: "Deposit / withdraw fee on approve · Win fee on net win (win − bet) only · all editable anytime"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 658,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "mt-4 block",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]",
                                children: "DEPOSIT FEE %"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 663,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                value: depositFee,
                                onChange: (e)=>setDepositFee(e.target.value.replace(/[^\d.]/g, "")),
                                inputMode: "decimal",
                                disabled: feeSaving,
                                className: "w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm tabular-nums text-[#f5efe0]"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 666,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 662,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "mt-4 block",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]",
                                children: "WITHDRAW FEE %"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 677,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                value: withdrawFee,
                                onChange: (e)=>setWithdrawFee(e.target.value.replace(/[^\d.]/g, "")),
                                inputMode: "decimal",
                                disabled: feeSaving,
                                className: "w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm tabular-nums text-[#f5efe0]"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 680,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 676,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "mt-4 block",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]",
                                children: "WIN FEE % (NET WIN)"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 691,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                value: winFee,
                                onChange: (e)=>setWinFee(e.target.value.replace(/[^\d.]/g, "")),
                                inputMode: "decimal",
                                disabled: feeSaving,
                                className: "w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm tabular-nums text-[#f5efe0]"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 694,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 690,
                        columnNumber: 11
                    }, this),
                    feeError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-3 text-sm text-[#ff8f8f]",
                        children: feeError
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 703,
                        columnNumber: 13
                    }, this) : null,
                    feeFlash ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-3 text-sm text-[#7dffa3]",
                        children: "Fees saved."
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 706,
                        columnNumber: 13
                    }, this) : null,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "submit",
                        disabled: feeSaving,
                        className: "mt-4 w-full rounded-md bg-[#d4af37] px-3 py-2.5 text-sm font-semibold text-[#1a1205] disabled:opacity-50",
                        children: feeSaving ? "Saving…" : "Save fees"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 708,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                lineNumber: 637,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/(ops)/rate/page.tsx",
        lineNumber: 228,
        columnNumber: 5
    }, this);
}
function stripTrailingZeros(value) {
    if (!value) return value;
    const n = Number(value);
    if (!Number.isFinite(n)) return value;
    return String(n);
}
}),
];

//# sourceMappingURL=src_36d0641c._.js.map