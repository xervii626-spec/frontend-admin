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
var _s = __turbopack_context__.k.signature();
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
    let { columns, rows, rowKey, loading = false, loadingText = "Loading…", emptyText = "Nothing to show.", errorText, minWidthClass = "min-w-[720px]", tone = "gold", framed = true, fill = false, page, limit, total, onPageChange, onLimitChange, footerNote, banner } = param;
    const totalPages = Math.max(1, Math.ceil(total / limit) || 1);
    const colSpan = Math.max(columns.length, 1);
    const message = errorText ? errorText : loading ? loadingText : rows.length === 0 ? emptyText : null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: framed ? "overflow-hidden rounded-xl border border-[#d4af37]/35 bg-[#0c0c0c]" : fill ? "flex min-h-0 flex-1 flex-col" : "",
        children: [
            banner,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: fill ? "min-h-0 flex-1 overflow-auto" : "overflow-x-auto",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                    className: "w-full border-collapse text-left ".concat(minWidthClass),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                            className: tone === "muted" ? "sticky top-0 z-10 bg-[#101010]" : undefined,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                className: tone === "gold" ? "bg-[linear-gradient(180deg,#e0c56a_0%,#d4af37_55%,#b8922a_100%)] text-[#1a1204]" : "text-[0.58rem] tracking-[0.14em] text-[#8a8070]",
                                children: columns.map((column)=>{
                                    var _column_className;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        className: "px-4 py-3 font-extrabold tracking-[0.14em] ".concat(tone === "muted" ? "px-3 py-2.5 text-[0.58rem] font-semibold" : "text-[0.68rem]", " ").concat(column.align === "center" ? "text-center" : "text-left", " ").concat((_column_className = column.className) !== null && _column_className !== void 0 ? _column_className : ""),
                                        children: column.header
                                    }, column.key, false, {
                                        fileName: "[project]/src/components/table/DataTable.tsx",
                                        lineNumber: 114,
                                        columnNumber: 17
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/src/components/table/DataTable.tsx",
                                lineNumber: 106,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/table/DataTable.tsx",
                            lineNumber: 101,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                            children: message ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    colSpan: colSpan,
                                    className: "px-4 py-10 text-center text-sm ".concat(errorText ? "text-[#ffb4b4]" : "text-[#8a8070]"),
                                    children: message
                                }, void 0, false, {
                                    fileName: "[project]/src/components/table/DataTable.tsx",
                                    lineNumber: 132,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/table/DataTable.tsx",
                                lineNumber: 131,
                                columnNumber: 15
                            }, this) : rows.map((row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                    className: "border-t border-[#2a2418] text-[0.78rem] text-[#e8e0d0] transition hover:bg-white/[0.02]",
                                    children: columns.map((column)=>{
                                        var _column_className;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            className: "px-4 py-3.5 ".concat(tone === "muted" ? "px-3 py-2.5" : "", " ").concat(column.align === "center" ? "text-center" : "", " ").concat((_column_className = column.className) !== null && _column_className !== void 0 ? _column_className : ""),
                                            children: column.render(row)
                                        }, column.key, false, {
                                            fileName: "[project]/src/components/table/DataTable.tsx",
                                            lineNumber: 148,
                                            columnNumber: 21
                                        }, this);
                                    })
                                }, rowKey(row), false, {
                                    fileName: "[project]/src/components/table/DataTable.tsx",
                                    lineNumber: 143,
                                    columnNumber: 17
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/table/DataTable.tsx",
                            lineNumber: 129,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/table/DataTable.tsx",
                    lineNumber: 98,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/table/DataTable.tsx",
                lineNumber: 97,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col gap-3 border-t border-[#2a2418] px-4 py-3 sm:flex-row sm:items-center sm:justify-between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "min-w-0 text-[0.72rem] text-[#8a8070]",
                        children: footerNote
                    }, void 0, false, {
                        fileName: "[project]/src/components/table/DataTable.tsx",
                        lineNumber: 167,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[0.7rem] text-[#8a8070]",
                                children: [
                                    "Page ",
                                    Math.min(page, totalPages),
                                    " of ",
                                    totalPages,
                                    " · ",
                                    total,
                                    " total"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/table/DataTable.tsx",
                                lineNumber: 169,
                                columnNumber: 11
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
                                                lineNumber: 183,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/table/DataTable.tsx",
                                        lineNumber: 174,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/table/DataTable.tsx",
                                lineNumber: 172,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                disabled: page <= 1,
                                onClick: ()=>onPageChange(Math.max(1, page - 1)),
                                className: "rounded-md border border-[#3a3220] bg-[#161616] px-3 py-1.5 text-[0.7rem] text-[#c5bba3] disabled:opacity-40",
                                children: "Previous"
                            }, void 0, false, {
                                fileName: "[project]/src/components/table/DataTable.tsx",
                                lineNumber: 189,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                disabled: page >= totalPages,
                                onClick: ()=>onPageChange(page + 1),
                                className: "rounded-md border border-[#3a3220] bg-[#161616] px-3 py-1.5 text-[0.7rem] text-[#c5bba3] disabled:opacity-40",
                                children: "Next"
                            }, void 0, false, {
                                fileName: "[project]/src/components/table/DataTable.tsx",
                                lineNumber: 197,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/table/DataTable.tsx",
                        lineNumber: 168,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/table/DataTable.tsx",
                lineNumber: 166,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/table/DataTable.tsx",
        lineNumber: 87,
        columnNumber: 5
    }, this);
}
_c = DataTable;
var _c;
__turbopack_context__.k.register(_c, "DataTable");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/payments/PaymentsTable.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PaymentsTable",
    ()=>PaymentsTable
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$table$2f$DataTable$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/table/DataTable.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function formatMmk(n) {
    return n.toLocaleString("en-US");
}
function formatUsd(n) {
    return n.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}
function PaymentsTable(param) {
    let { payments, loading, actionId, error, page, limit, total, onPageChange, onLimitChange, onRefresh, onApprove, onReject } = param;
    _s();
    const [selected, setSelected] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const allIds = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "PaymentsTable.useMemo[allIds]": ()=>payments.map({
                "PaymentsTable.useMemo[allIds]": (p)=>p.id
            }["PaymentsTable.useMemo[allIds]"])
    }["PaymentsTable.useMemo[allIds]"], [
        payments
    ]);
    const allSelected = payments.length > 0 && selected.length === payments.length;
    function toggleAll() {
        setSelected(allSelected ? [] : allIds);
    }
    function toggleOne(id) {
        setSelected((prev)=>prev.includes(id) ? prev.filter((x)=>x !== id) : [
                ...prev,
                id
            ]);
    }
    const columns = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "PaymentsTable.useMemo[columns]": ()=>[
                {
                    key: "select",
                    header: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "checkbox",
                        checked: allSelected,
                        onChange: toggleAll,
                        "aria-label": "Select all payments",
                        className: "size-3.5 accent-[#1a1204]"
                    }, void 0, false, {
                        fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                        lineNumber: 68,
                        columnNumber: 11
                    }, this),
                    className: "w-12",
                    render: {
                        "PaymentsTable.useMemo[columns]": (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "checkbox",
                                checked: selected.includes(p.id),
                                onChange: {
                                    "PaymentsTable.useMemo[columns]": ()=>toggleOne(p.id)
                                }["PaymentsTable.useMemo[columns]"],
                                "aria-label": "Select ".concat(p.player),
                                className: "size-3.5 accent-[#d4af37]"
                            }, void 0, false, {
                                fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                                lineNumber: 78,
                                columnNumber: 11
                            }, this)
                    }["PaymentsTable.useMemo[columns]"]
                },
                {
                    key: "player",
                    header: "PLAYER",
                    render: {
                        "PaymentsTable.useMemo[columns]": (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm font-semibold text-[#f5efe0]",
                                        children: p.player
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                                        lineNumber: 92,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "mt-1 inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[0.58rem] font-semibold ".concat(p.tier === "VIP" ? "border-[#d4af37]/50 bg-[rgba(120,90,20,0.35)] text-[#e8c547]" : "border-[#2ecc71]/30 bg-[rgba(22,90,50,0.25)] text-[#9ad9b0]"),
                                        children: [
                                            p.tier === "VIP" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CrownIcon, {}, void 0, false, {
                                                fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                                                lineNumber: 100,
                                                columnNumber: 35
                                            }, this) : null,
                                            p.tier
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                                        lineNumber: 93,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true)
                    }["PaymentsTable.useMemo[columns]"]
                },
                {
                    key: "type",
                    header: "TYPE",
                    render: {
                        "PaymentsTable.useMemo[columns]": (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "inline-flex items-center gap-1 text-[0.78rem] font-bold tracking-wide ".concat(p.type === "DEPOSIT" ? "text-[#7dffa3]" : "text-[#ff8f8f]"),
                                children: [
                                    p.type === "DEPOSIT" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(UpIcon, {}, void 0, false, {
                                        fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                                        lineNumber: 115,
                                        columnNumber: 37
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DownIcon, {}, void 0, false, {
                                        fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                                        lineNumber: 115,
                                        columnNumber: 50
                                    }, this),
                                    p.type === "WITHDRAW" ? "CASHOUT" : p.type
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                                lineNumber: 110,
                                columnNumber: 11
                            }, this)
                    }["PaymentsTable.useMemo[columns]"]
                },
                {
                    key: "status",
                    header: "STATUS",
                    render: {
                        "PaymentsTable.useMemo[columns]": (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[0.72rem] font-semibold uppercase tracking-wide text-[#c5bba3]",
                                children: p.status
                            }, void 0, false, {
                                fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                                lineNumber: 124,
                                columnNumber: 11
                            }, this)
                    }["PaymentsTable.useMemo[columns]"]
                },
                {
                    key: "amountMmk",
                    header: "AMOUNT MMK",
                    render: {
                        "PaymentsTable.useMemo[columns]": (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm font-semibold tabular-nums text-[#f5efe0]",
                                        children: formatMmk(p.amountMmk)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                                        lineNumber: 134,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[0.62rem] text-[#8a8070]",
                                        children: "MMK"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                                        lineNumber: 137,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true)
                    }["PaymentsTable.useMemo[columns]"]
                },
                {
                    key: "amountUsd",
                    header: "AMOUNT USD",
                    render: {
                        "PaymentsTable.useMemo[columns]": (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm font-semibold tabular-nums text-[#f5efe0]",
                                        children: formatUsd(p.amountUsd)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                                        lineNumber: 146,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[0.62rem] text-[#8a8070]",
                                        children: "USD"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                                        lineNumber: 149,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true)
                    }["PaymentsTable.useMemo[columns]"]
                },
                {
                    key: "method",
                    header: "METHOD",
                    render: {
                        "PaymentsTable.useMemo[columns]": (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "inline-flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MethodBadge, {
                                        method: p.method
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                                        lineNumber: 158,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-sm text-[#e8e0d0]",
                                        children: p.method
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                                        lineNumber: 159,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                                lineNumber: 157,
                                columnNumber: 11
                            }, this)
                    }["PaymentsTable.useMemo[columns]"]
                },
                {
                    key: "reference",
                    header: "PAYOUT / REF",
                    render: {
                        "PaymentsTable.useMemo[columns]": (p)=>p.type === "WITHDRAW" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-0.5 text-[0.78rem] text-[#c5bba3]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[#8a8070]",
                                                children: "Name:"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                                                lineNumber: 170,
                                                columnNumber: 17
                                            }, this),
                                            " ",
                                            p.accountName
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                                        lineNumber: 169,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "font-mono",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[#8a8070]",
                                                children: "Phone:"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                                                lineNumber: 173,
                                                columnNumber: 17
                                            }, this),
                                            " ",
                                            p.reference
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                                        lineNumber: 172,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                                lineNumber: 168,
                                columnNumber: 13
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "font-mono text-[0.78rem] text-[#c5bba3]",
                                children: p.reference
                            }, void 0, false, {
                                fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                                lineNumber: 177,
                                columnNumber: 13
                            }, this)
                    }["PaymentsTable.useMemo[columns]"]
                },
                {
                    key: "requestedAt",
                    header: "REQUESTED AT",
                    className: "whitespace-nowrap",
                    render: {
                        "PaymentsTable.useMemo[columns]": (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[0.78rem] text-[#a89a78]",
                                children: p.requestedAt
                            }, void 0, false, {
                                fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                                lineNumber: 185,
                                columnNumber: 11
                            }, this)
                    }["PaymentsTable.useMemo[columns]"]
                },
                {
                    key: "actions",
                    header: "ACTIONS",
                    align: "center",
                    render: {
                        "PaymentsTable.useMemo[columns]": (p)=>{
                            const busy = actionId === p.id;
                            if (p.status !== "pending") {
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-center text-[0.72rem] uppercase tracking-wide text-[#8a8070]",
                                    children: p.status
                                }, void 0, false, {
                                    fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                                    lineNumber: 196,
                                    columnNumber: 15
                                }, this);
                            }
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        disabled: busy,
                                        onClick: {
                                            "PaymentsTable.useMemo[columns]": ()=>onApprove === null || onApprove === void 0 ? void 0 : onApprove(p.id)
                                        }["PaymentsTable.useMemo[columns]"],
                                        className: "sd-gold-btn inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[0.65rem] font-extrabold tracking-[0.12em] text-[#1a1204] disabled:cursor-not-allowed disabled:opacity-50",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CheckIcon, {}, void 0, false, {
                                                fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                                                lineNumber: 209,
                                                columnNumber: 17
                                            }, this),
                                            busy ? "…" : "APPROVE"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                                        lineNumber: 203,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        disabled: busy,
                                        onClick: {
                                            "PaymentsTable.useMemo[columns]": ()=>onReject === null || onReject === void 0 ? void 0 : onReject(p.id)
                                        }["PaymentsTable.useMemo[columns]"],
                                        className: "inline-flex items-center gap-1.5 rounded-md border border-[#e74c3c]/45 bg-[rgba(90,20,20,0.55)] px-3 py-1.5 text-[0.65rem] font-extrabold tracking-[0.12em] text-[#ffb0b0] transition hover:border-[#e74c3c]/80 hover:bg-[rgba(120,30,30,0.65)] disabled:cursor-not-allowed disabled:opacity-50",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(XIcon, {}, void 0, false, {
                                                fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                                                lineNumber: 218,
                                                columnNumber: 17
                                            }, this),
                                            "REJECT"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                                        lineNumber: 212,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                                lineNumber: 202,
                                columnNumber: 13
                            }, this);
                        }
                    }["PaymentsTable.useMemo[columns]"]
                }
            ]
    }["PaymentsTable.useMemo[columns]"], [
        actionId,
        allIds,
        allSelected,
        onApprove,
        onReject,
        selected
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$table$2f$DataTable$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DataTable"], {
        columns: columns,
        rows: payments,
        rowKey: (payment)=>payment.id,
        loading: loading,
        loadingText: "Loading payments…",
        emptyText: "No payment requests in this list.",
        minWidthClass: "min-w-[1180px]",
        page: page,
        limit: limit,
        total: total,
        onPageChange: onPageChange,
        onLimitChange: onLimitChange,
        banner: error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "border-b border-[#e74c3c]/35 bg-[rgba(120,30,30,0.25)] px-4 py-2.5 text-[0.82rem] text-[#ff8f8f]",
            children: error
        }, void 0, false, {
            fileName: "[project]/src/components/payments/PaymentsTable.tsx",
            lineNumber: 245,
            columnNumber: 11
        }, void 0) : null,
        footerNote: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-wrap items-center gap-3",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "flex items-start gap-2 leading-relaxed",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ChipIcon, {}, void 0, false, {
                            fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                            lineNumber: 253,
                            columnNumber: 13
                        }, void 0),
                        "For cashout (withdraw), pay to the Name + Phone shown, then Approve."
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                    lineNumber: 252,
                    columnNumber: 11
                }, void 0),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    onClick: onRefresh,
                    className: "inline-flex items-center gap-1.5 rounded-md border border-[#d4af37]/45 bg-[#121212] px-3 py-1.5 text-[0.68rem] font-semibold tracking-[0.12em] text-[#e8c547] transition hover:border-[#d4af37]/75",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RefreshIcon, {}, void 0, false, {
                            fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                            lineNumber: 261,
                            columnNumber: 13
                        }, void 0),
                        "REFRESH"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                    lineNumber: 256,
                    columnNumber: 11
                }, void 0)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/payments/PaymentsTable.tsx",
            lineNumber: 251,
            columnNumber: 9
        }, void 0)
    }, void 0, false, {
        fileName: "[project]/src/components/payments/PaymentsTable.tsx",
        lineNumber: 230,
        columnNumber: 5
    }, this);
}
_s(PaymentsTable, "/slZZfWdSxnlOd5fEV/GU496N2w=");
_c = PaymentsTable;
function MethodBadge(param) {
    let { method } = param;
    const m = method.toLowerCase();
    if (m.includes("kbz")) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#00a651] text-[0.5rem] font-black text-white",
            children: "KBZ"
        }, void 0, false, {
            fileName: "[project]/src/components/payments/PaymentsTable.tsx",
            lineNumber: 274,
            columnNumber: 7
        }, this);
    }
    if (m.includes("wave")) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-[0.65rem] font-black text-[#1e88e5]",
            children: "W"
        }, void 0, false, {
            fileName: "[project]/src/components/payments/PaymentsTable.tsx",
            lineNumber: 281,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#d4af37]/45 bg-[#1a160c] text-[0.55rem] font-black text-[#e8c547]",
        children: "PAY"
    }, void 0, false, {
        fileName: "[project]/src/components/payments/PaymentsTable.tsx",
        lineNumber: 287,
        columnNumber: 5
    }, this);
}
_c1 = MethodBadge;
function CrownIcon() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "10",
        height: "9",
        viewBox: "0 0 24 24",
        fill: "currentColor",
        "aria-hidden": true,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M3 18.2h18V20H3v-1.8Zm1-3.4 2.7-7.2L9.8 12l2.2-7 2.2 7 3.1-4.4 2.7 7.2H4Z"
        }, void 0, false, {
            fileName: "[project]/src/components/payments/PaymentsTable.tsx",
            lineNumber: 296,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/payments/PaymentsTable.tsx",
        lineNumber: 295,
        columnNumber: 5
    }, this);
}
_c2 = CrownIcon;
function UpIcon() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "12",
        height: "12",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2.2",
        "aria-hidden": true,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M12 19V5"
            }, void 0, false, {
                fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                lineNumber: 304,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "m6 11 6-6 6 6"
            }, void 0, false, {
                fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                lineNumber: 305,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/payments/PaymentsTable.tsx",
        lineNumber: 303,
        columnNumber: 5
    }, this);
}
_c3 = UpIcon;
function DownIcon() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "12",
        height: "12",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2.2",
        "aria-hidden": true,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M12 5v14"
            }, void 0, false, {
                fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                lineNumber: 313,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "m18 13-6 6-6-6"
            }, void 0, false, {
                fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                lineNumber: 314,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/payments/PaymentsTable.tsx",
        lineNumber: 312,
        columnNumber: 5
    }, this);
}
_c4 = DownIcon;
function CheckIcon() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "12",
        height: "12",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2.4",
        "aria-hidden": true,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "m5 12 5 5L20 7"
        }, void 0, false, {
            fileName: "[project]/src/components/payments/PaymentsTable.tsx",
            lineNumber: 322,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/payments/PaymentsTable.tsx",
        lineNumber: 321,
        columnNumber: 5
    }, this);
}
_c5 = CheckIcon;
function XIcon() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "11",
        height: "11",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2.4",
        "aria-hidden": true,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M6 6l12 12M18 6 6 18"
        }, void 0, false, {
            fileName: "[project]/src/components/payments/PaymentsTable.tsx",
            lineNumber: 330,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/payments/PaymentsTable.tsx",
        lineNumber: 329,
        columnNumber: 5
    }, this);
}
_c6 = XIcon;
function RefreshIcon() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "13",
        height: "13",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        "aria-hidden": true,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M21 12a9 9 0 1 1-2.6-6.3"
            }, void 0, false, {
                fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                lineNumber: 338,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M21 4v6h-6"
            }, void 0, false, {
                fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                lineNumber: 339,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/payments/PaymentsTable.tsx",
        lineNumber: 337,
        columnNumber: 5
    }, this);
}
_c7 = RefreshIcon;
function ChipIcon() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "16",
        height: "16",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "#d4af37",
        strokeWidth: "1.6",
        className: "mt-0.5 shrink-0",
        "aria-hidden": true,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "12",
                cy: "12",
                r: "8.5"
            }, void 0, false, {
                fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                lineNumber: 356,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "12",
                cy: "12",
                r: "4"
            }, void 0, false, {
                fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                lineNumber: 357,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M12 3.5v2M12 18.5v2M3.5 12h2M18.5 12h2"
            }, void 0, false, {
                fileName: "[project]/src/components/payments/PaymentsTable.tsx",
                lineNumber: 358,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/payments/PaymentsTable.tsx",
        lineNumber: 346,
        columnNumber: 5
    }, this);
}
_c8 = ChipIcon;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8;
__turbopack_context__.k.register(_c, "PaymentsTable");
__turbopack_context__.k.register(_c1, "MethodBadge");
__turbopack_context__.k.register(_c2, "CrownIcon");
__turbopack_context__.k.register(_c3, "UpIcon");
__turbopack_context__.k.register(_c4, "DownIcon");
__turbopack_context__.k.register(_c5, "CheckIcon");
__turbopack_context__.k.register(_c6, "XIcon");
__turbopack_context__.k.register(_c7, "RefreshIcon");
__turbopack_context__.k.register(_c8, "ChipIcon");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/payments/payments-data.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "mapAdminPaymentToRow",
    ()=>mapAdminPaymentToRow
]);
function mapAdminPaymentToRow(item) {
    var _item_player, _item_method, _item_reference, _item_playerNote;
    const isWithdraw = item.type === "withdraw";
    var _item_player_username;
    return {
        id: item.id,
        player: (_item_player_username = (_item_player = item.player) === null || _item_player === void 0 ? void 0 : _item_player.username) !== null && _item_player_username !== void 0 ? _item_player_username : "player#".concat(item.playerId),
        tier: "REGULAR",
        type: isWithdraw ? "WITHDRAW" : "DEPOSIT",
        status: item.status,
        amountMmk: Number(item.amountMmk) || 0,
        amountUsd: Number(item.amountUsd) || 0,
        method: ((_item_method = item.method) === null || _item_method === void 0 ? void 0 : _item_method.trim()) || "—",
        reference: ((_item_reference = item.reference) === null || _item_reference === void 0 ? void 0 : _item_reference.trim()) || "—",
        accountName: ((_item_playerNote = item.playerNote) === null || _item_playerNote === void 0 ? void 0 : _item_playerNote.trim()) || "—",
        requestedAt: formatRequestedAt(item.createdAt)
    };
}
function formatRequestedAt(iso) {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "—";
    const date = d.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
    const time = d.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    });
    return "".concat(date, " · ").concat(time);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/store/api/playersApi.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "playersApi",
    ()=>playersApi,
    "removePlayerFromCache",
    ()=>removePlayerFromCache,
    "replacePlayerInCache",
    ()=>replacePlayerInCache,
    "setPlayerBalanceInCache",
    ()=>setPlayerBalanceInCache,
    "setPlayerBlockedInCache",
    ()=>setPlayerBlockedInCache,
    "useAdjustPlayerBalanceMutation",
    ()=>useAdjustPlayerBalanceMutation,
    "useBlockPlayerMutation",
    ()=>useBlockPlayerMutation,
    "useCreatePlayerMutation",
    ()=>useCreatePlayerMutation,
    "useDeletePlayerMutation",
    ()=>useDeletePlayerMutation,
    "useGetAdminPlayersQuery",
    ()=>useGetAdminPlayersQuery,
    "useUnblockPlayerMutation",
    ()=>useUnblockPlayerMutation,
    "useUpdatePlayerMutation",
    ()=>useUpdatePlayerMutation
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/baseApi.ts [app-client] (ecmascript)");
;
const playersApi = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["baseApi"].injectEndpoints({
    endpoints: (build)=>({
            getAdminPlayers: build.query({
                query: (params)=>{
                    var _params_page, _params_limit;
                    return {
                        url: "/admin/players",
                        params: {
                            search: (params === null || params === void 0 ? void 0 : params.search) || undefined,
                            blocked: params === null || params === void 0 ? void 0 : params.blocked,
                            page: (_params_page = params === null || params === void 0 ? void 0 : params.page) !== null && _params_page !== void 0 ? _params_page : 1,
                            limit: (_params_limit = params === null || params === void 0 ? void 0 : params.limit) !== null && _params_limit !== void 0 ? _params_limit : 50
                        }
                    };
                },
                providesTags: [
                    "Players"
                ]
            }),
            createPlayer: build.mutation({
                query: (body)=>({
                        url: "/admin/players",
                        method: "POST",
                        body
                    }),
                invalidatesTags: [
                    "Players"
                ]
            }),
            updatePlayer: build.mutation({
                query: (param)=>{
                    let { id, body } = param;
                    return {
                        url: "/admin/players/".concat(id),
                        method: "PATCH",
                        body
                    };
                }
            }),
            deletePlayer: build.mutation({
                query: (param)=>{
                    let { id } = param;
                    return {
                        url: "/admin/players/".concat(id),
                        method: "DELETE"
                    };
                }
            }),
            blockPlayer: build.mutation({
                query: (param)=>{
                    let { id } = param;
                    return {
                        url: "/admin/players/".concat(id, "/block"),
                        method: "PATCH"
                    };
                }
            }),
            unblockPlayer: build.mutation({
                query: (param)=>{
                    let { id } = param;
                    return {
                        url: "/admin/players/".concat(id, "/unblock"),
                        method: "PATCH"
                    };
                }
            }),
            adjustPlayerBalance: build.mutation({
                query: (param)=>{
                    let { id, ...body } = param;
                    return {
                        url: "/admin/players/".concat(id, "/adjust-balance"),
                        method: "POST",
                        body
                    };
                }
            })
        })
});
const { useGetAdminPlayersQuery, useCreatePlayerMutation, useUpdatePlayerMutation, useDeletePlayerMutation, useBlockPlayerMutation, useUnblockPlayerMutation, useAdjustPlayerBalanceMutation } = playersApi;
function playerListArgs(args) {
    return args && typeof args === "object" ? args : undefined;
}
function patchPlayerLists(dispatch, state, recipe) {
    const entries = playersApi.util.selectInvalidatedBy(state, [
        "Players"
    ]);
    return entries.filter((entry)=>entry.endpointName === "getAdminPlayers").map((entry)=>dispatch(playersApi.util.updateQueryData("getAdminPlayers", entry.originalArgs, (draft)=>recipe(draft, entry.originalArgs))));
}
function setPlayerBlockedInCache(dispatch, state, id, isBlocked) {
    return patchPlayerLists(dispatch, state, (draft, args)=>{
        var _playerListArgs;
        const blocked = (_playerListArgs = playerListArgs(args)) === null || _playerListArgs === void 0 ? void 0 : _playerListArgs.blocked;
        const idx = draft.items.findIndex((player)=>player.id === id);
        const hide = blocked === "false" && isBlocked || blocked === "true" && !isBlocked;
        if (idx >= 0 && hide) {
            draft.items.splice(idx, 1);
            draft.total = Math.max(0, draft.total - 1);
            return;
        }
        if (idx >= 0) draft.items[idx].isBlocked = isBlocked;
    });
}
function removePlayerFromCache(dispatch, state, id) {
    return patchPlayerLists(dispatch, state, (draft)=>{
        const idx = draft.items.findIndex((player)=>player.id === id);
        if (idx < 0) return;
        draft.items.splice(idx, 1);
        draft.total = Math.max(0, draft.total - 1);
    });
}
function setPlayerBalanceInCache(dispatch, state, id, balance) {
    return patchPlayerLists(dispatch, state, (draft)=>{
        var _row_wallet, _row_wallet1, _row_wallet2;
        const row = draft.items.find((player)=>player.id === id);
        if (!row) return;
        var _row_wallet_bonusMoney, _row_wallet_frozenMoney, _row_wallet_bonusWin;
        row.wallet = {
            realBalance: balance.realBalance,
            bonusMoney: "bonusMoney" in balance ? balance.bonusMoney : (_row_wallet_bonusMoney = (_row_wallet = row.wallet) === null || _row_wallet === void 0 ? void 0 : _row_wallet.bonusMoney) !== null && _row_wallet_bonusMoney !== void 0 ? _row_wallet_bonusMoney : "0",
            frozenMoney: "frozenMoney" in balance ? balance.frozenMoney : (_row_wallet_frozenMoney = (_row_wallet1 = row.wallet) === null || _row_wallet1 === void 0 ? void 0 : _row_wallet1.frozenMoney) !== null && _row_wallet_frozenMoney !== void 0 ? _row_wallet_frozenMoney : "0",
            bonusWin: "bonusWin" in balance ? balance.bonusWin : (_row_wallet_bonusWin = (_row_wallet2 = row.wallet) === null || _row_wallet2 === void 0 ? void 0 : _row_wallet2.bonusWin) !== null && _row_wallet_bonusWin !== void 0 ? _row_wallet_bonusWin : "0"
        };
    });
}
function replacePlayerInCache(dispatch, state, item) {
    return patchPlayerLists(dispatch, state, (draft)=>{
        const idx = draft.items.findIndex((player)=>player.id === item.id);
        if (idx >= 0) draft.items[idx] = item;
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/store/api/paymentsApi.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/baseApi.ts [app-client] (ecmascript)");
;
const paymentsApi = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["baseApi"].injectEndpoints({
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
                query: (params)=>{
                    var _params_page, _params_limit;
                    return {
                        url: "/admin/payments",
                        params: {
                            page: (_params_page = params === null || params === void 0 ? void 0 : params.page) !== null && _params_page !== void 0 ? _params_page : 1,
                            limit: (_params_limit = params === null || params === void 0 ? void 0 : params.limit) !== null && _params_limit !== void 0 ? _params_limit : 50,
                            // omit status => all; pass "pending" | "approved" | ... to filter
                            ...(params === null || params === void 0 ? void 0 : params.status) ? {
                                status: params.status
                            } : {},
                            ...(params === null || params === void 0 ? void 0 : params.type) ? {
                                type: params.type
                            } : {}
                        }
                    };
                },
                providesTags: [
                    "Payments"
                ]
            }),
            approvePayment: build.mutation({
                query: (param)=>{
                    let { id, adminNote } = param;
                    return {
                        url: "/admin/payments/".concat(id, "/approve"),
                        method: "POST",
                        body: adminNote ? {
                            adminNote
                        } : {}
                    };
                }
            }),
            rejectPayment: build.mutation({
                query: (param)=>{
                    let { id, adminNote } = param;
                    return {
                        url: "/admin/payments/".concat(id, "/reject"),
                        method: "POST",
                        body: adminNote ? {
                            adminNote
                        } : {}
                    };
                }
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
            const filter = params === null || params === void 0 ? void 0 : params.status;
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
            var _params_limit;
            const limit = (_params_limit = params === null || params === void 0 ? void 0 : params.limit) !== null && _params_limit !== void 0 ? _params_limit : draft.limit;
            if (draft.items.length > limit) draft.items.pop();
        })));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/(ops)/payments/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PaymentsPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$LocalClock$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/layout/LocalClock.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$payments$2f$PaymentsTable$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/payments/PaymentsTable.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$payments$2f$payments$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/payments/payments-data.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$playersApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/playersApi.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/paymentsApi.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/hooks.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
function PaymentsPage() {
    _s();
    const dispatch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppDispatch"])();
    const store = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppStore"])();
    const [statusTab, setStatusTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("pending");
    const [page, setPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const [limit, setLimit] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(20);
    const [actionId, setActionId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [actionError, setActionError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const { data: rateData, isLoading: rateLoading } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetAdminRateQuery"])();
    const { data: paymentsData, isFetching: paymentsFetching, refetch } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetAdminPaymentsQuery"])({
        status: statusTab === "all" ? undefined : statusTab,
        page,
        limit
    });
    const [approvePayment] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useApprovePaymentMutation"])();
    const [rejectPayment] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRejectPaymentMutation"])();
    const payments = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "PaymentsPage.useMemo[payments]": ()=>{
            var _paymentsData_items;
            return ((_paymentsData_items = paymentsData === null || paymentsData === void 0 ? void 0 : paymentsData.items) !== null && _paymentsData_items !== void 0 ? _paymentsData_items : []).map(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$payments$2f$payments$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mapAdminPaymentToRow"]);
        }
    }["PaymentsPage.useMemo[payments]"], [
        paymentsData
    ]);
    var _rateData_mmkPerUsd;
    const rate = Number((_rateData_mmkPerUsd = rateData === null || rateData === void 0 ? void 0 : rateData.mmkPerUsd) !== null && _rateData_mmkPerUsd !== void 0 ? _rateData_mmkPerUsd : 0);
    const onApprove = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "PaymentsPage.useCallback[onApprove]": async (id)=>{
            setActionError(null);
            setActionId(id);
            const patches = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["applyPaymentStatusInCache"])(dispatch, store.getState(), id, "approved");
            try {
                var _result_balance;
                const result = await approvePayment({
                    id
                }).unwrap();
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["applyPaymentStatusInCache"])(dispatch, store.getState(), id, "approved", result.payment);
                if ((_result_balance = result.balance) === null || _result_balance === void 0 ? void 0 : _result_balance.realBalance) {
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$playersApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setPlayerBalanceInCache"])(dispatch, store.getState(), result.payment.playerId, result.balance);
                }
            } catch (err) {
                patches.forEach({
                    "PaymentsPage.useCallback[onApprove]": (patch)=>patch.undo()
                }["PaymentsPage.useCallback[onApprove]"]);
                setActionError(extractApiError(err, "Approve failed."));
            } finally{
                setActionId(null);
            }
        }
    }["PaymentsPage.useCallback[onApprove]"], [
        approvePayment,
        dispatch,
        store
    ]);
    const onReject = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "PaymentsPage.useCallback[onReject]": async (id)=>{
            setActionError(null);
            setActionId(id);
            const patches = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["applyPaymentStatusInCache"])(dispatch, store.getState(), id, "rejected");
            try {
                const payment = await rejectPayment({
                    id
                }).unwrap();
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["applyPaymentStatusInCache"])(dispatch, store.getState(), id, "rejected", payment);
            } catch (err) {
                patches.forEach({
                    "PaymentsPage.useCallback[onReject]": (patch)=>patch.undo()
                }["PaymentsPage.useCallback[onReject]"]);
                setActionError(extractApiError(err, "Reject failed."));
            } finally{
                setActionId(null);
            }
        }
    }["PaymentsPage.useCallback[onReject]"], [
        dispatch,
        rejectPayment,
        store
    ]);
    var _paymentsData_total;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col gap-5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "font-[family-name:var(--font-cinzel)] text-[1.75rem] font-semibold tracking-[0.12em] text-[#e8c547]",
                                children: "CASHIER DESK"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/payments/page.tsx",
                                lineNumber: 119,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-2 mb-2 flex max-w-[220px] items-center gap-2 text-[#d4af37]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "h-px flex-1 bg-gradient-to-r from-[#d4af37] to-[#d4af37]/30"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(ops)/payments/page.tsx",
                                        lineNumber: 123,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[0.45rem]",
                                        children: "◆"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(ops)/payments/page.tsx",
                                        lineNumber: 124,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "h-px flex-1 bg-gradient-to-l from-[#d4af37] to-[#d4af37]/30"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(ops)/payments/page.tsx",
                                        lineNumber: 125,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(ops)/payments/page.tsx",
                                lineNumber: 122,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[0.72rem] font-semibold tracking-[0.2em] text-[#8a8070]",
                                children: "DEPOSIT & CASHOUT REQUESTS"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/payments/page.tsx",
                                lineNumber: 127,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(ops)/payments/page.tsx",
                        lineNumber: 118,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col items-start gap-2 sm:items-end",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$LocalClock$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PaymentsClock"], {}, void 0, false, {
                                fileName: "[project]/src/app/(ops)/payments/page.tsx",
                                lineNumber: 133,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "inline-flex items-center rounded-full border border-[#d4af37]/50 bg-[rgba(120,90,20,0.25)] px-3 py-1.5 text-[0.72rem] font-semibold tracking-wide text-[#e8c547]",
                                children: [
                                    "1 USD =",
                                    " ",
                                    rateLoading ? "…" : (rate || 0).toLocaleString("en-US"),
                                    " ",
                                    "MMK"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(ops)/payments/page.tsx",
                                lineNumber: 134,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(ops)/payments/page.tsx",
                        lineNumber: 132,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(ops)/payments/page.tsx",
                lineNumber: 117,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap gap-2",
                children: [
                    [
                        "pending",
                        "Pending"
                    ],
                    [
                        "approved",
                        "Approved"
                    ],
                    [
                        "all",
                        "All"
                    ]
                ].map((param)=>{
                    let [key, label] = param;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>{
                            setStatusTab(key);
                            setPage(1);
                        },
                        className: "rounded-full border px-3.5 py-1.5 text-[0.72rem] font-semibold tracking-[0.12em] transition ".concat(statusTab === key ? "border-[#d4af37] bg-[rgba(120,90,20,0.35)] text-[#e8c547]" : "border-[#3a3220] bg-[#121212] text-[#c5bba3] hover:border-[#d4af37]/45"),
                        children: label
                    }, key, false, {
                        fileName: "[project]/src/app/(ops)/payments/page.tsx",
                        lineNumber: 150,
                        columnNumber: 11
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/app/(ops)/payments/page.tsx",
                lineNumber: 142,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$payments$2f$PaymentsTable$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PaymentsTable"], {
                payments: payments,
                loading: paymentsFetching && !paymentsData,
                actionId: actionId,
                error: actionError,
                page: page,
                limit: limit,
                total: (_paymentsData_total = paymentsData === null || paymentsData === void 0 ? void 0 : paymentsData.total) !== null && _paymentsData_total !== void 0 ? _paymentsData_total : 0,
                onPageChange: setPage,
                onLimitChange: setLimit,
                onRefresh: ()=>{
                    setActionError(null);
                    void refetch();
                },
                onApprove: onApprove,
                onReject: onReject
            }, void 0, false, {
                fileName: "[project]/src/app/(ops)/payments/page.tsx",
                lineNumber: 168,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/(ops)/payments/page.tsx",
        lineNumber: 116,
        columnNumber: 5
    }, this);
}
_s(PaymentsPage, "kDaFnN2aighxDoRsGdcbYQ9qwyw=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppDispatch"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetAdminRateQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetAdminPaymentsQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useApprovePaymentMutation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRejectPaymentMutation"]
    ];
});
_c = PaymentsPage;
function extractApiError(err, fallback) {
    if (err && typeof err === "object" && "data" in err) {
        const data = err.data;
        const message = data === null || data === void 0 ? void 0 : data.message;
        if (Array.isArray(message)) return message.join(", ");
        if (typeof message === "string" && message.trim()) return message;
    }
    return fallback;
}
var _c;
__turbopack_context__.k.register(_c, "PaymentsPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_543e600d._.js.map