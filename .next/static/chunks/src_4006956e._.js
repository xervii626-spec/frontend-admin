(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/table/DataTable.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DataTable",
    ()=>DataTable,
    "PAGE_LIMITS",
    ()=>PAGE_LIMITS,
    "useClientPage",
    ()=>useClientPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
const PAGE_LIMITS = [
    10,
    20,
    50
];
function useClientPage(rows) {
    let initialLimit = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 20;
    _s();
    const [page, setPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const [limit, setLimitState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialLimit);
    const total = rows.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const current = Math.min(page, totalPages);
    const start = (current - 1) * limit;
    const pageRows = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useClientPage.useMemo[pageRows]": ()=>rows.slice(start, start + limit)
    }["useClientPage.useMemo[pageRows]"], [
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
_s(useClientPage, "SVTx/A1jPdadyqypet/P/+0bs7A=");
function DataTable(param) {
    let { columns, rows, rowKey, loading = false, loadingText = "Loading…", emptyText = "Nothing to show.", errorText, minWidthClass = "min-w-[720px]", tone = "gold", framed = true, fill = false, page, limit, total, onPageChange, onLimitChange, footerNote, banner, showPagination = true, infinite = false, hasMore = false, loadingMore = false, onLoadMore, scrollMaxClass = "max-h-[min(70vh,640px)]" } = param;
    _s1();
    const totalPages = Math.max(1, Math.ceil(total / limit) || 1);
    const currentPage = Math.min(Math.max(page, 1), totalPages);
    const visibleRows = infinite ? rows.slice(0, Math.min(rows.length, currentPage * limit)) : rows;
    const hasBufferedNext = infinite && visibleRows.length < rows.length;
    const canGoPrev = currentPage > 1;
    const canGoNext = infinite ? hasBufferedNext || hasMore : currentPage < totalPages;
    const colSpan = Math.max(columns.length, 1);
    const showEmpty = !loading && visibleRows.length === 0;
    const message = errorText ? errorText : loading && rows.length === 0 ? loadingText : showEmpty ? emptyText : null;
    const scrollRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const onScroll = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "DataTable.useCallback[onScroll]": (event)=>{
            if (!infinite || !onLoadMore || !hasMore || loadingMore || loading) return;
            const el = event.currentTarget;
            if (el.scrollTop + el.clientHeight >= el.scrollHeight - 120) {
                onLoadMore();
            }
        }
    }["DataTable.useCallback[onScroll]"], [
        hasMore,
        infinite,
        loading,
        loadingMore,
        onLoadMore
    ]);
    const footerLeft = footerNote !== null && footerNote !== void 0 ? footerNote : infinite ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
    }, this) : null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: framed ? "overflow-hidden rounded-xl border border-[#d4af37]/35 bg-[#0c0c0c]" : fill ? "flex min-h-0 flex-1 flex-col" : "",
        children: [
            banner,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: scrollRef,
                onScroll: infinite ? onScroll : undefined,
                className: fill ? "min-h-0 flex-1 overflow-auto" : infinite ? "overflow-auto ".concat(scrollMaxClass) : "overflow-x-auto",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                    className: "w-full border-collapse text-left ".concat(minWidthClass),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                            className: tone === "muted" || infinite ? "sticky top-0 z-10 bg-[#101010]" : undefined,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                className: tone === "gold" ? "bg-[linear-gradient(180deg,#e0c56a_0%,#d4af37_55%,#b8922a_100%)] text-[#1a1204]" : "text-[0.58rem] tracking-[0.14em] text-[#8a8070]",
                                children: columns.map((column)=>{
                                    var _column_className;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        className: "px-4 py-3 font-extrabold tracking-[0.14em] ".concat(tone === "muted" ? "px-3 py-2.5 text-[0.58rem] font-semibold" : "text-[0.68rem]", " ").concat(column.align === "center" ? "text-center" : "text-left", " ").concat((_column_className = column.className) !== null && _column_className !== void 0 ? _column_className : ""),
                                        children: column.header
                                    }, column.key, false, {
                                        fileName: "[project]/src/components/table/DataTable.tsx",
                                        lineNumber: 179,
                                        columnNumber: 17
                                    }, this);
                                })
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
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                            children: [
                                message ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                        colSpan: colSpan,
                                        className: "px-4 py-10 text-center text-sm ".concat(errorText ? "text-[#ffb4b4]" : "text-[#8a8070]"),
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
                                }, this) : visibleRows.map((row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                        className: "border-t border-[#2a2418] text-[0.78rem] text-[#e8e0d0] transition hover:bg-white/[0.02]",
                                        children: columns.map((column)=>{
                                            var _column_className;
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                className: "px-4 py-3.5 ".concat(tone === "muted" ? "px-3 py-2.5" : "", " ").concat(column.align === "center" ? "text-center" : "", " ").concat((_column_className = column.className) !== null && _column_className !== void 0 ? _column_className : ""),
                                                children: column.render(row)
                                            }, column.key, false, {
                                                fileName: "[project]/src/components/table/DataTable.tsx",
                                                lineNumber: 213,
                                                columnNumber: 21
                                            }, this);
                                        })
                                    }, rowKey(row), false, {
                                        fileName: "[project]/src/components/table/DataTable.tsx",
                                        lineNumber: 208,
                                        columnNumber: 17
                                    }, this)),
                                infinite && loadingMore && rows.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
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
            showPagination || footerLeft ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col gap-3 border-t border-[#2a2418] px-4 py-3 sm:flex-row sm:items-center sm:justify-between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "min-w-0 text-[0.72rem] text-[#8a8070]",
                        children: footerLeft
                    }, void 0, false, {
                        fileName: "[project]/src/components/table/DataTable.tsx",
                        lineNumber: 243,
                        columnNumber: 11
                    }, this),
                    showPagination ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "inline-flex items-center gap-1.5 text-[0.68rem] text-[#c5bba3]",
                                children: [
                                    "Rows",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                        value: limit,
                                        onChange: (event)=>{
                                            onLimitChange(Number(event.target.value));
                                            onPageChange(1);
                                        },
                                        className: "rounded-md border border-[#3a3220] bg-[#161616] px-2 py-1 text-[0.7rem] text-[#f5efe0]",
                                        children: PAGE_LIMITS.map((size)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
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
                                        onLoadMore === null || onLoadMore === void 0 ? void 0 : onLoadMore();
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
_s1(DataTable, "VEQFerA/xTqwv/rkosNhATLAviQ=");
_c = DataTable;
var _c;
__turbopack_context__.k.register(_c, "DataTable");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/extractApiError.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Normalize RTK Query / fetch errors into a short user-facing string. */ __turbopack_context__.s([
    "extractApiError",
    ()=>extractApiError
]);
function extractApiError(err) {
    let fallback = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "Request failed";
    if (err && typeof err === "object" && "data" in err) {
        const data = err.data;
        const message = data === null || data === void 0 ? void 0 : data.message;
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/store/api/summariesApi.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "summariesApi",
    ()=>summariesApi,
    "useGetAdminSummariesQuery",
    ()=>useGetAdminSummariesQuery
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/baseApi.ts [app-client] (ecmascript)");
;
const summariesApi = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["baseApi"].injectEndpoints({
    endpoints: (build)=>({
            getAdminSummaries: build.query({
                query: (params)=>{
                    var _params_period, _params_page, _params_limit;
                    return {
                        url: "/admin/summaries",
                        params: {
                            period: (_params_period = params.period) !== null && _params_period !== void 0 ? _params_period : "day",
                            date: params.date || undefined,
                            agentId: params.agentId,
                            page: (_params_page = params.page) !== null && _params_page !== void 0 ? _params_page : 1,
                            limit: (_params_limit = params.limit) !== null && _params_limit !== void 0 ? _params_limit : 20
                        }
                    };
                },
                providesTags: [
                    "Summaries"
                ]
            })
        })
});
const { useGetAdminSummariesQuery } = summariesApi;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/(ops)/summaries/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AdminSummariesPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$table$2f$DataTable$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/table/DataTable.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$extractApiError$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/extractApiError.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$summariesApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/summariesApi.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const PERIODS = [
    {
        id: "day",
        label: "DAILY"
    },
    {
        id: "week",
        label: "WEEKLY"
    },
    {
        id: "month",
        label: "MONTHLY"
    }
];
function isMonday(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    const day = new Date(Date.UTC(y, m - 1, d, 12)).getUTCDay();
    return day === 1;
}
function AdminSummariesPage() {
    _s();
    const [period, setPeriod] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("day");
    const [date, setDate] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [appliedDate, setAppliedDate] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])();
    const [page, setPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const [limit, setLimit] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(20);
    const [dateError, setDateError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const { data, isLoading, isFetching, isError, error, refetch } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$summariesApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetAdminSummariesQuery"])({
        period,
        date: appliedDate,
        page: appliedDate ? 1 : page,
        limit: appliedDate ? 1 : limit
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdminSummariesPage.useEffect": ()=>{
            setPage(1);
        }
    }["AdminSummariesPage.useEffect"], [
        period,
        appliedDate
    ]);
    const columns = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "AdminSummariesPage.useMemo[columns]": ()=>[
                {
                    key: "label",
                    header: "PERIOD",
                    render: {
                        "AdminSummariesPage.useMemo[columns]": (row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-sm text-[#f5efe0]",
                                children: row.label
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/summaries/page.tsx",
                                lineNumber: 50,
                                columnNumber: 11
                            }, this)
                    }["AdminSummariesPage.useMemo[columns]"]
                },
                {
                    key: "bet",
                    header: "BET MMK",
                    render: {
                        "AdminSummariesPage.useMemo[columns]": (row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "tabular-nums text-sm",
                                children: fmt(row.totalBetMmk)
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/summaries/page.tsx",
                                lineNumber: 57,
                                columnNumber: 11
                            }, this)
                    }["AdminSummariesPage.useMemo[columns]"]
                },
                {
                    key: "win",
                    header: "WIN MMK",
                    render: {
                        "AdminSummariesPage.useMemo[columns]": (row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "tabular-nums text-sm",
                                children: fmt(row.totalWinMmk)
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/summaries/page.tsx",
                                lineNumber: 64,
                                columnNumber: 11
                            }, this)
                    }["AdminSummariesPage.useMemo[columns]"]
                },
                {
                    key: "result",
                    header: "AGENT RESULT",
                    render: {
                        "AdminSummariesPage.useMemo[columns]": (row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "tabular-nums text-sm font-semibold ".concat(Number(row.agentResultUsd) >= 0 ? "text-[#7dffa3]" : "text-[#ff8f8f]"),
                                children: fmt(row.agentResultMmk)
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/summaries/page.tsx",
                                lineNumber: 71,
                                columnNumber: 11
                            }, this)
                    }["AdminSummariesPage.useMemo[columns]"]
                },
                {
                    key: "fees",
                    header: "FEES MMK",
                    render: {
                        "AdminSummariesPage.useMemo[columns]": (row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "tabular-nums text-sm text-[#e8c547]",
                                children: fmt(row.totalFeeMmk)
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/summaries/page.tsx",
                                lineNumber: 84,
                                columnNumber: 11
                            }, this)
                    }["AdminSummariesPage.useMemo[columns]"]
                },
                {
                    key: "counts",
                    header: "BETS / WINS / DEP",
                    render: {
                        "AdminSummariesPage.useMemo[columns]": (row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "tabular-nums text-xs text-[#9a9280]",
                                children: [
                                    row.betCount,
                                    " / ",
                                    row.winCount,
                                    " / ",
                                    row.depositCount
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(ops)/summaries/page.tsx",
                                lineNumber: 93,
                                columnNumber: 11
                            }, this)
                    }["AdminSummariesPage.useMemo[columns]"]
                }
            ]
    }["AdminSummariesPage.useMemo[columns]"], []);
    function applyDate() {
        if (!date) return;
        if (period === "week" && !isMonday(date)) {
            setDateError("Weekly calendar: pick a Monday only");
            return;
        }
        if (period === "month" && !date.endsWith("-01")) {
            // normalize to month start
            setAppliedDate("".concat(date.slice(0, 7), "-01"));
            setDateError(null);
            return;
        }
        setDateError(null);
        setAppliedDate(date);
    }
    function clearDate() {
        setDate("");
        setAppliedDate(undefined);
        setDateError(null);
    }
    var _data_items, _data_page, _data_limit, _data_total;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col gap-5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "font-[family-name:var(--font-cinzel)] text-[1.5rem] font-semibold tracking-[0.14em] text-[#e8c547]",
                        children: "SUMMARIES"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/summaries/page.tsx",
                        lineNumber: 127,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-1 text-sm text-[#9a9280]",
                        children: [
                            "Win / lose + fees · Asia/Yangon · incomplete week/month up to today",
                            isFetching ? " · refreshing…" : ""
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(ops)/summaries/page.tsx",
                        lineNumber: 130,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(ops)/summaries/page.tsx",
                lineNumber: 126,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap items-center gap-2",
                children: [
                    PERIODS.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>{
                                clearDate();
                                setPeriod(p.id);
                            },
                            className: "rounded-lg px-3 py-2 text-[0.7rem] font-semibold tracking-[0.12em] ".concat(period === p.id && !appliedDate ? "bg-[#d4af37] text-[#1a1205]" : "border border-[#2a2418] text-[#c4b48a] hover:text-[#e8c547]"),
                            children: p.label
                        }, p.id, false, {
                            fileName: "[project]/src/app/(ops)/summaries/page.tsx",
                            lineNumber: 138,
                            columnNumber: 11
                        }, this)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "date",
                        value: date,
                        onChange: (e)=>setDate(e.target.value),
                        className: "rounded-lg border border-[#2a2418] bg-[#0a100c] px-2.5 py-2 text-sm text-[#f5efe0] outline-none focus:border-[#d4af37]/50 [color-scheme:dark]"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/summaries/page.tsx",
                        lineNumber: 155,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        disabled: !date,
                        onClick: applyDate,
                        className: "rounded-lg border border-[#d4af37]/45 px-3 py-2 text-[0.7rem] font-semibold tracking-[0.12em] text-[#e8c547] hover:bg-[#d4af37]/15 disabled:opacity-40",
                        children: "APPLY"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/summaries/page.tsx",
                        lineNumber: 161,
                        columnNumber: 9
                    }, this),
                    appliedDate ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: clearDate,
                        className: "rounded-lg border border-[#2a2418] px-3 py-2 text-[0.7rem] font-semibold tracking-[0.12em] text-[#c4b48a]",
                        children: "CLEAR"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/summaries/page.tsx",
                        lineNumber: 170,
                        columnNumber: 11
                    }, this) : null,
                    dateError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "w-full text-sm text-[#ff8f8f]",
                        children: dateError
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/summaries/page.tsx",
                        lineNumber: 180,
                        columnNumber: 11
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(ops)/summaries/page.tsx",
                lineNumber: 136,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$table$2f$DataTable$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DataTable"], {
                columns: columns,
                rows: (_data_items = data === null || data === void 0 ? void 0 : data.items) !== null && _data_items !== void 0 ? _data_items : [],
                rowKey: (r)=>r.periodKey,
                loading: isLoading && !data,
                errorText: isError ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$extractApiError$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["extractApiError"])(error, "Could not load summaries.") : null,
                page: (_data_page = data === null || data === void 0 ? void 0 : data.page) !== null && _data_page !== void 0 ? _data_page : page,
                limit: (_data_limit = data === null || data === void 0 ? void 0 : data.limit) !== null && _data_limit !== void 0 ? _data_limit : limit,
                total: (_data_total = data === null || data === void 0 ? void 0 : data.total) !== null && _data_total !== void 0 ? _data_total : 0,
                onPageChange: setPage,
                onLimitChange: (n)=>{
                    setLimit(n);
                    setPage(1);
                },
                showPagination: !appliedDate,
                footerNote: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    onClick: ()=>refetch(),
                    className: "text-xs text-[#d4af37] hover:underline",
                    children: "Refresh"
                }, void 0, false, {
                    fileName: "[project]/src/app/(ops)/summaries/page.tsx",
                    lineNumber: 202,
                    columnNumber: 11
                }, void 0)
            }, void 0, false, {
                fileName: "[project]/src/app/(ops)/summaries/page.tsx",
                lineNumber: 184,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/(ops)/summaries/page.tsx",
        lineNumber: 125,
        columnNumber: 5
    }, this);
}
_s(AdminSummariesPage, "WAnM7oOdX9hyrPGbpKQZVwMyBsI=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$summariesApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetAdminSummariesQuery"]
    ];
});
_c = AdminSummariesPage;
function fmt(v) {
    const n = Number(v);
    if (!Number.isFinite(n)) return v;
    return n.toLocaleString("en-US", {
        maximumFractionDigits: 2
    });
}
var _c;
__turbopack_context__.k.register(_c, "AdminSummariesPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_4006956e._.js.map