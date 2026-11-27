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
"[project]/src/store/api/questsApi.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "questsApi",
    ()=>questsApi,
    "useActivateAdminQuestMutation",
    ()=>useActivateAdminQuestMutation,
    "useCreateAdminQuestMutation",
    ()=>useCreateAdminQuestMutation,
    "useDeactivateAdminQuestMutation",
    ()=>useDeactivateAdminQuestMutation,
    "useGetAdminQuestsQuery",
    ()=>useGetAdminQuestsQuery
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/baseApi.ts [app-client] (ecmascript)");
;
const questsApi = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["baseApi"].injectEndpoints({
    endpoints: (build)=>({
            getAdminQuests: build.query({
                query: ()=>"/admin/quests",
                providesTags: [
                    "Quests"
                ]
            }),
            createAdminQuest: build.mutation({
                query: (body)=>({
                        url: "/admin/quests",
                        method: "POST",
                        body
                    }),
                invalidatesTags: [
                    "Quests"
                ]
            }),
            activateAdminQuest: build.mutation({
                query: (id)=>({
                        url: "/admin/quests/".concat(id, "/activate"),
                        method: "PATCH"
                    }),
                invalidatesTags: [
                    "Quests"
                ]
            }),
            deactivateAdminQuest: build.mutation({
                query: (id)=>({
                        url: "/admin/quests/".concat(id, "/deactivate"),
                        method: "PATCH"
                    }),
                invalidatesTags: [
                    "Quests"
                ]
            })
        })
});
const { useGetAdminQuestsQuery, useCreateAdminQuestMutation, useActivateAdminQuestMutation, useDeactivateAdminQuestMutation } = questsApi;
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
"[project]/src/app/(ops)/quests/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>QuestsPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$table$2f$DataTable$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/table/DataTable.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$questsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/questsApi.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/paymentsApi.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
function QuestsPage() {
    _s();
    const { data, isFetching, refetch } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$questsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetAdminQuestsQuery"])();
    const { data: rateData } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetAdminRateQuery"])();
    const mmkPerUsd = Number((rateData === null || rateData === void 0 ? void 0 : rateData.mmkPerUsd) || 4500);
    const [createQuest, { isLoading: creating }] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$questsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCreateAdminQuestMutation"])();
    const [activate, { isLoading: activating }] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$questsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useActivateAdminQuestMutation"])();
    const [deactivate, { isLoading: deactivating }] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$questsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDeactivateAdminQuestMutation"])();
    const [title, setTitle] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [description, setDescription] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [goalType, setGoalType] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("bet_count");
    const [targetValue, setTargetValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("10");
    const [rewardUsd, setRewardUsd] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("1");
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [msg, setMsg] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    var _data_items;
    const quests = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$table$2f$DataTable$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useClientPage"])((_data_items = data === null || data === void 0 ? void 0 : data.items) !== null && _data_items !== void 0 ? _data_items : []);
    const columns = [
        {
            key: "title",
            header: "QUEST",
            render: (q)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-sm text-[#f5efe0]",
                    children: [
                        q.title,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "ml-2 text-[0.65rem] text-[#8a8070]",
                            children: [
                                "#",
                                q.id
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/(ops)/quests/page.tsx",
                            lineNumber: 41,
                            columnNumber: 11
                        }, this),
                        q.description ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-0.5 text-[0.72rem] text-[#8a8070]",
                            children: q.description
                        }, void 0, false, {
                            fileName: "[project]/src/app/(ops)/quests/page.tsx",
                            lineNumber: 43,
                            columnNumber: 13
                        }, this) : null
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/(ops)/quests/page.tsx",
                    lineNumber: 39,
                    columnNumber: 9
                }, this)
        },
        {
            key: "goalLabel",
            header: "GOAL",
            render: (q)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-sm text-[#c5bba3]",
                    children: [
                        q.goalLabel,
                        ": ",
                        q.targetValue
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/(ops)/quests/page.tsx",
                    lineNumber: 52,
                    columnNumber: 9
                }, this)
        },
        {
            key: "rewardUsd",
            header: "REWARD",
            render: (q)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-sm tabular-nums",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-[#f5efe0]",
                            children: [
                                q.rewardUsd,
                                " USD"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/(ops)/quests/page.tsx",
                            lineNumber: 62,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-[0.72rem] text-[#e8c547]",
                            children: [
                                "≈",
                                " ",
                                (Number(q.rewardUsd) * mmkPerUsd).toLocaleString("en-US", {
                                    maximumFractionDigits: 0
                                }),
                                " ",
                                "MMK"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/(ops)/quests/page.tsx",
                            lineNumber: 63,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/(ops)/quests/page.tsx",
                    lineNumber: 61,
                    columnNumber: 9
                }, this)
        },
        {
            key: "playerCount",
            header: "PLAYERS",
            render: (q)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-sm tabular-nums",
                    children: q.playerCount
                }, void 0, false, {
                    fileName: "[project]/src/app/(ops)/quests/page.tsx",
                    lineNumber: 76,
                    columnNumber: 22
                }, this)
        },
        {
            key: "isActive",
            header: "STATUS",
            render: (q)=>q.isActive ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-sm text-[#7dffa3]",
                    children: "Active"
                }, void 0, false, {
                    fileName: "[project]/src/app/(ops)/quests/page.tsx",
                    lineNumber: 83,
                    columnNumber: 11
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-sm text-[#ff8f8f]",
                    children: "Off"
                }, void 0, false, {
                    fileName: "[project]/src/app/(ops)/quests/page.tsx",
                    lineNumber: 85,
                    columnNumber: 11
                }, this)
        },
        {
            key: "action",
            header: "ACTION",
            align: "center",
            render: (q)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    disabled: activating || deactivating,
                    onClick: ()=>onToggle(q.id, q.isActive),
                    className: "rounded border px-2.5 py-1 text-[0.65rem] font-semibold ".concat(q.isActive ? "border-[#e74c3c]/40 text-[#ff8f8f]" : "border-[#2ecc71]/40 text-[#7dffa3]"),
                    children: q.isActive ? "DEACTIVATE" : "ACTIVATE"
                }, void 0, false, {
                    fileName: "[project]/src/app/(ops)/quests/page.tsx",
                    lineNumber: 93,
                    columnNumber: 9
                }, this)
        }
    ];
    async function onCreate(e) {
        e.preventDefault();
        setError(null);
        setMsg(null);
        try {
            await createQuest({
                title: title.trim(),
                description: description.trim() || undefined,
                goalType,
                targetValue,
                rewardUsd
            }).unwrap();
            setTitle("");
            setDescription("");
            setMsg("Quest created.");
        } catch (err) {
            setError(extractError(err));
        }
    }
    async function onToggle(id, isActive) {
        setError(null);
        try {
            if (isActive) await deactivate(id).unwrap();
            else await activate(id).unwrap();
        } catch (err) {
            setError(extractError(err));
        }
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col gap-5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap items-end justify-between gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "font-[family-name:var(--font-cinzel)] text-[1.5rem] font-semibold tracking-[0.14em] text-[#e8c547]",
                                children: "QUESTS"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/quests/page.tsx",
                                lineNumber: 143,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-1 text-sm text-[#9a9280]",
                                children: [
                                    "Dynamic play goals · rewards go to play-only bonusMoney",
                                    isFetching ? " · refreshing…" : ""
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(ops)/quests/page.tsx",
                                lineNumber: 146,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(ops)/quests/page.tsx",
                        lineNumber: 142,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>refetch(),
                        className: "rounded-md border border-[#d4af37]/35 px-3 py-2 text-[0.7rem] font-semibold tracking-[0.1em] text-[#e8c547]",
                        children: "REFRESH"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/quests/page.tsx",
                        lineNumber: 151,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(ops)/quests/page.tsx",
                lineNumber: 141,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                onSubmit: onCreate,
                className: "grid gap-3 rounded-xl border border-[#d4af37]/35 bg-[#0c0c0c] p-4 sm:grid-cols-2 lg:grid-cols-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        placeholder: "Title",
                        value: title,
                        onChange: (e)=>setTitle(e.target.value),
                        className: "rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2 text-sm text-[#f5efe0] lg:col-span-2",
                        required: true,
                        minLength: 3
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/quests/page.tsx",
                        lineNumber: 164,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        placeholder: "Description (optional)",
                        value: description,
                        onChange: (e)=>setDescription(e.target.value),
                        className: "rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2 text-sm text-[#f5efe0] lg:col-span-2"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/quests/page.tsx",
                        lineNumber: 172,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                        value: goalType,
                        onChange: (e)=>setGoalType(e.target.value),
                        className: "rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2 text-sm text-[#f5efe0]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "bet_count",
                                children: "Bet count"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/quests/page.tsx",
                                lineNumber: 185,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: "bet_amount_usd",
                                children: "Bet amount (USD)"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/quests/page.tsx",
                                lineNumber: 186,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(ops)/quests/page.tsx",
                        lineNumber: 178,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        placeholder: "Target",
                        value: targetValue,
                        onChange: (e)=>setTargetValue(e.target.value.replace(/[^\d.]/g, "")),
                        className: "rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2 text-sm tabular-nums text-[#f5efe0]",
                        required: true
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/quests/page.tsx",
                        lineNumber: 188,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        placeholder: "Reward USD (MMK shown in list)",
                        value: rewardUsd,
                        onChange: (e)=>setRewardUsd(e.target.value.replace(/[^\d.]/g, "")),
                        className: "rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2 text-sm tabular-nums text-[#f5efe0]",
                        required: true
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/quests/page.tsx",
                        lineNumber: 195,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "submit",
                        disabled: creating,
                        className: "rounded-md bg-[linear-gradient(180deg,#e0c56a_0%,#d4af37_55%,#b8922a_100%)] px-3 py-2 text-sm font-extrabold text-[#1a1205] disabled:opacity-50 sm:col-span-2 lg:col-span-1",
                        children: creating ? "…" : "CREATE"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/quests/page.tsx",
                        lineNumber: 202,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(ops)/quests/page.tsx",
                lineNumber: 160,
                columnNumber: 7
            }, this),
            error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-sm text-[#ff8f8f]",
                children: error
            }, void 0, false, {
                fileName: "[project]/src/app/(ops)/quests/page.tsx",
                lineNumber: 211,
                columnNumber: 16
            }, this) : null,
            msg ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-sm text-[#7dffa3]",
                children: msg
            }, void 0, false, {
                fileName: "[project]/src/app/(ops)/quests/page.tsx",
                lineNumber: 212,
                columnNumber: 14
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$table$2f$DataTable$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DataTable"], {
                columns: columns,
                rows: quests.rows,
                rowKey: (row)=>row.id,
                loading: isFetching && !data,
                loadingText: "Loading quests…",
                emptyText: "No quests yet.",
                minWidthClass: "min-w-[760px]",
                page: quests.page,
                limit: quests.limit,
                total: quests.total,
                onPageChange: quests.setPage,
                onLimitChange: quests.setLimit
            }, void 0, false, {
                fileName: "[project]/src/app/(ops)/quests/page.tsx",
                lineNumber: 214,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/(ops)/quests/page.tsx",
        lineNumber: 140,
        columnNumber: 5
    }, this);
}
_s(QuestsPage, "X/G93M7razSmhgDsbDVnnQ3Riz4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$questsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetAdminQuestsQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetAdminRateQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$questsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCreateAdminQuestMutation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$questsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useActivateAdminQuestMutation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$questsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDeactivateAdminQuestMutation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$table$2f$DataTable$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useClientPage"]
    ];
});
_c = QuestsPage;
function extractError(err) {
    if (err && typeof err === "object" && "data" in err) {
        const data = err.data;
        const message = data === null || data === void 0 ? void 0 : data.message;
        if (Array.isArray(message)) return message.join(", ");
        if (typeof message === "string") return message;
    }
    return "Request failed";
}
var _c;
__turbopack_context__.k.register(_c, "QuestsPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_9abac249._.js.map