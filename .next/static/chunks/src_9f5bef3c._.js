(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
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
"[project]/src/store/api/settingsApi.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "settingsApi",
    ()=>settingsApi,
    "useGetBigWinThresholdQuery",
    ()=>useGetBigWinThresholdQuery,
    "useGetDailyLoginBonusQuery",
    ()=>useGetDailyLoginBonusQuery,
    "useGetTelegramRegisterQuery",
    ()=>useGetTelegramRegisterQuery,
    "useSetBigWinThresholdMutation",
    ()=>useSetBigWinThresholdMutation,
    "useSetDailyLoginBonusMutation",
    ()=>useSetDailyLoginBonusMutation,
    "useSetTelegramRegisterMutation",
    ()=>useSetTelegramRegisterMutation
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/baseApi.ts [app-client] (ecmascript)");
;
const settingsApi = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["baseApi"].injectEndpoints({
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
            getBigWinThreshold: build.query({
                query: ()=>"/admin/settings/big-win-threshold",
                providesTags: [
                    "Settings"
                ]
            }),
            setBigWinThreshold: build.mutation({
                query: (body)=>({
                        url: "/admin/settings/big-win-threshold",
                        method: "PUT",
                        body
                    }),
                invalidatesTags: [
                    "Settings"
                ]
            })
        })
});
const { useGetTelegramRegisterQuery, useSetTelegramRegisterMutation, useGetDailyLoginBonusQuery, useSetDailyLoginBonusMutation, useGetBigWinThresholdQuery, useSetBigWinThresholdMutation } = settingsApi;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/(ops)/rate/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>RatePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/paymentsApi.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$settingsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/settingsApi.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function RatePage() {
    _s();
    const { data, isFetching, isError, error, refetch } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetAdminRateQuery"])();
    const [setRate, { isLoading: saving }] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSetAdminRateMutation"])();
    const { data: tgData, isFetching: tgFetching } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$settingsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetTelegramRegisterQuery"])();
    const [setTelegram, { isLoading: tgSaving }] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$settingsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSetTelegramRegisterMutation"])();
    const { data: dailyData } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$settingsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetDailyLoginBonusQuery"])();
    const [setDaily, { isLoading: dailySaving }] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$settingsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSetDailyLoginBonusMutation"])();
    const { data: bigWinData } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$settingsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetBigWinThresholdQuery"])();
    const [setBigWin, { isLoading: bigWinSaving }] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$settingsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSetBigWinThresholdMutation"])();
    var _data_mmkPerUsd;
    const current = (_data_mmkPerUsd = data === null || data === void 0 ? void 0 : data.mmkPerUsd) !== null && _data_mmkPerUsd !== void 0 ? _data_mmkPerUsd : "";
    const [value, setValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [formError, setFormError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [savedFlash, setSavedFlash] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [tgUrl, setTgUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [tgError, setTgError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [tgFlash, setTgFlash] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [dailyUsd, setDailyUsd] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [dailyError, setDailyError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [dailyFlash, setDailyFlash] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [bigWinMmk, setBigWinMmk] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [bigWinError, setBigWinError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [bigWinFlash, setBigWinFlash] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RatePage.useEffect": ()=>{
            if (current) setValue(current);
        }
    }["RatePage.useEffect"], [
        current
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RatePage.useEffect": ()=>{
            if (typeof (tgData === null || tgData === void 0 ? void 0 : tgData.telegramRegisterUrl) === "string") {
                setTgUrl(tgData.telegramRegisterUrl);
            }
        }
    }["RatePage.useEffect"], [
        tgData === null || tgData === void 0 ? void 0 : tgData.telegramRegisterUrl
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RatePage.useEffect": ()=>{
            if (typeof (dailyData === null || dailyData === void 0 ? void 0 : dailyData.pendingDailyLoginBonusUsd) === "string") {
                setDailyUsd(dailyData.pendingDailyLoginBonusUsd);
            } else if (typeof (dailyData === null || dailyData === void 0 ? void 0 : dailyData.dailyLoginBonusUsd) === "string") {
                setDailyUsd(dailyData.dailyLoginBonusUsd);
            }
        }
    }["RatePage.useEffect"], [
        dailyData === null || dailyData === void 0 ? void 0 : dailyData.dailyLoginBonusUsd,
        dailyData === null || dailyData === void 0 ? void 0 : dailyData.pendingDailyLoginBonusUsd
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RatePage.useEffect": ()=>{
            if (typeof (bigWinData === null || bigWinData === void 0 ? void 0 : bigWinData.bigWinThresholdMmk) === "string") {
                setBigWinMmk(bigWinData.bigWinThresholdMmk);
            }
        }
    }["RatePage.useEffect"], [
        bigWinData === null || bigWinData === void 0 ? void 0 : bigWinData.bigWinThresholdMmk
    ]);
    const previewUsd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "RatePage.useMemo[previewUsd]": ()=>{
            const rate = Number(value || current || 0);
            if (!rate || !Number.isFinite(rate) || rate <= 0) return null;
            return (45_000 / rate).toFixed(4);
        }
    }["RatePage.useMemo[previewUsd]"], [
        value,
        current
    ]);
    async function onSubmit(e) {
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
            setFormError(extractError(err));
        }
    }
    var _tgData_telegramRegisterUrl, _dailyData_dailyLoginBonusUsd, _dailyData_pendingDailyLoginBonusUsd, _bigWinData_bigWinThresholdMmk, _data_displayCurrency;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col gap-5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "font-[family-name:var(--font-cinzel)] text-[1.75rem] font-semibold tracking-[0.14em] text-[#e8c547]",
                        children: "RATE"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 102,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-2 h-px max-w-[140px] bg-gradient-to-r from-[#d4af37] via-[#d4af37]/70 to-transparent"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 105,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-2 text-sm text-[#9a9280]",
                        children: [
                            "MMK per 1 USD for display & new deposits/withdrawals",
                            isFetching ? " · refreshing…" : ""
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 106,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                lineNumber: 101,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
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
                        setTgError(extractError(err));
                    }
                },
                className: "rounded-xl border border-[#d4af37]/35 bg-[#0c0c0c] p-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[0.68rem] font-semibold tracking-[0.16em] text-[#8a8070]",
                        children: [
                            "TELEGRAM REGISTER",
                            tgFetching ? " · loading…" : ""
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 131,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-2 text-sm text-[#9a9280]",
                        children: "Login “Register Now” opens this channel / bot link (mobile + web)."
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 135,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "mt-4 block",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]",
                                children: "TELEGRAM URL"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 139,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                value: tgUrl,
                                onChange: (e)=>setTgUrl(e.target.value),
                                placeholder: "https://t.me/your_channel",
                                disabled: tgSaving,
                                className: "w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm text-[#f5efe0]"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 142,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 138,
                        columnNumber: 9
                    }, this),
                    tgError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-3 text-sm text-[#ff8f8f]",
                        children: tgError
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 151,
                        columnNumber: 11
                    }, this) : null,
                    tgFlash ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-3 text-sm text-[#7dffa3]",
                        children: "Telegram register URL saved."
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 154,
                        columnNumber: 11
                    }, this) : null,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "submit",
                        disabled: tgSaving || tgUrl.trim() === ((_tgData_telegramRegisterUrl = tgData === null || tgData === void 0 ? void 0 : tgData.telegramRegisterUrl) !== null && _tgData_telegramRegisterUrl !== void 0 ? _tgData_telegramRegisterUrl : ""),
                        className: "mt-4 rounded-md bg-[linear-gradient(180deg,#e0c56a_0%,#d4af37_55%,#b8922a_100%)] px-4 py-2.5 text-sm font-extrabold tracking-[0.1em] text-[#1a1205] disabled:opacity-60",
                        children: tgSaving ? "SAVING…" : "SAVE TELEGRAM URL"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 156,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                lineNumber: 112,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                onSubmit: async (e)=>{
                    e.preventDefault();
                    setDailyError(null);
                    setDailyFlash(false);
                    if (!/^\d+(\.\d{1,4})?$/.test(dailyUsd) || Number(dailyUsd) <= 0) {
                        setDailyError("Enter a positive USD amount (max 4 decimals).");
                        return;
                    }
                    try {
                        await setDaily({
                            dailyLoginBonusUsd: dailyUsd
                        }).unwrap();
                        setDailyFlash(true);
                    } catch (err) {
                        setDailyError(extractError(err));
                    }
                },
                className: "rounded-xl border border-[#d4af37]/35 bg-[#0c0c0c] p-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[0.68rem] font-semibold tracking-[0.16em] text-[#8a8070]",
                        children: "DAILY LOGIN BONUS"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 183,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-2 text-sm text-[#9a9280]",
                        children: [
                            "Edits apply from the ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[#e8c547]",
                                children: "next"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 187,
                                columnNumber: 32
                            }, this),
                            " ",
                            "Yangon calendar day. Today's claim amount stays unchanged."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 186,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-3 grid gap-2 rounded-lg border border-[#2a2418] bg-[#101010] px-3 py-3 text-sm sm:grid-cols-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[0.62rem] tracking-[0.12em] text-[#8a8070]",
                                        children: "ACTIVE TODAY"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                        lineNumber: 192,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-1 tabular-nums text-[#f5efe0]",
                                        children: [
                                            (_dailyData_dailyLoginBonusUsd = dailyData === null || dailyData === void 0 ? void 0 : dailyData.dailyLoginBonusUsd) !== null && _dailyData_dailyLoginBonusUsd !== void 0 ? _dailyData_dailyLoginBonusUsd : "—",
                                            " USD"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                        lineNumber: 195,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 191,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[0.62rem] tracking-[0.12em] text-[#8a8070]",
                                        children: "PENDING (NEXT DAY)"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                        lineNumber: 200,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-1 tabular-nums text-[#e8c547]",
                                        children: [
                                            (dailyData === null || dailyData === void 0 ? void 0 : dailyData.pendingDailyLoginBonusUsd) ? "".concat(dailyData.pendingDailyLoginBonusUsd, " USD") : "—",
                                            (dailyData === null || dailyData === void 0 ? void 0 : dailyData.pendingFrom) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "ml-2 text-[0.72rem] text-[#8a8070]",
                                                children: [
                                                    "from ",
                                                    dailyData.pendingFrom
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                                lineNumber: 208,
                                                columnNumber: 17
                                            }, this) : null
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                        lineNumber: 203,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 199,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 190,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "mt-4 block",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]",
                                children: "NEXT-DAY AMOUNT (USD)"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 216,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                value: dailyUsd,
                                onChange: (e)=>setDailyUsd(e.target.value.replace(/[^\d.]/g, "")),
                                inputMode: "decimal",
                                disabled: dailySaving,
                                className: "w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm tabular-nums text-[#f5efe0]"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 219,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 215,
                        columnNumber: 9
                    }, this),
                    dailyError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-3 text-sm text-[#ff8f8f]",
                        children: dailyError
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 228,
                        columnNumber: 11
                    }, this) : null,
                    dailyFlash ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-3 text-sm text-[#7dffa3]",
                        children: "Scheduled for next Yangon day."
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 231,
                        columnNumber: 11
                    }, this) : null,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "submit",
                        disabled: dailySaving || dailyUsd === ((_dailyData_pendingDailyLoginBonusUsd = dailyData === null || dailyData === void 0 ? void 0 : dailyData.pendingDailyLoginBonusUsd) !== null && _dailyData_pendingDailyLoginBonusUsd !== void 0 ? _dailyData_pendingDailyLoginBonusUsd : ""),
                        className: "mt-4 rounded-md bg-[linear-gradient(180deg,#e0c56a_0%,#d4af37_55%,#b8922a_100%)] px-4 py-2.5 text-sm font-extrabold tracking-[0.1em] text-[#1a1205] disabled:opacity-60",
                        children: dailySaving ? "SAVING…" : "SCHEDULE NEXT-DAY AMOUNT"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 235,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                lineNumber: 165,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                onSubmit: async (e)=>{
                    e.preventDefault();
                    setBigWinError(null);
                    setBigWinFlash(false);
                    if (!/^\d+(\.\d{1,2})?$/.test(bigWinMmk) || Number(bigWinMmk) <= 0) {
                        setBigWinError("Enter a positive MMK threshold.");
                        return;
                    }
                    try {
                        await setBigWin({
                            bigWinThresholdMmk: bigWinMmk
                        }).unwrap();
                        setBigWinFlash(true);
                    } catch (err) {
                        setBigWinError(extractError(err));
                    }
                },
                className: "rounded-xl border border-[#d4af37]/35 bg-[#0c0c0c] p-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[0.68rem] font-semibold tracking-[0.16em] text-[#8a8070]",
                        children: "BIG WIN THRESHOLD"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 265,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-2 text-sm text-[#9a9280]",
                        children: "Wins at/above this MMK amount appear on the public ticker and agent feed."
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 268,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "mt-4 block",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]",
                                children: "THRESHOLD (MMK)"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 272,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                value: bigWinMmk,
                                onChange: (e)=>setBigWinMmk(e.target.value.replace(/[^\d.]/g, "")),
                                inputMode: "decimal",
                                disabled: bigWinSaving,
                                className: "w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm tabular-nums text-[#f5efe0]"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 275,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 271,
                        columnNumber: 9
                    }, this),
                    bigWinError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-3 text-sm text-[#ff8f8f]",
                        children: bigWinError
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 284,
                        columnNumber: 11
                    }, this) : null,
                    bigWinFlash ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-3 text-sm text-[#7dffa3]",
                        children: "Big win threshold saved."
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 287,
                        columnNumber: 11
                    }, this) : null,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "submit",
                        disabled: bigWinSaving || bigWinMmk === ((_bigWinData_bigWinThresholdMmk = bigWinData === null || bigWinData === void 0 ? void 0 : bigWinData.bigWinThresholdMmk) !== null && _bigWinData_bigWinThresholdMmk !== void 0 ? _bigWinData_bigWinThresholdMmk : ""),
                        className: "mt-4 rounded-md bg-[linear-gradient(180deg,#e0c56a_0%,#d4af37_55%,#b8922a_100%)] px-4 py-2.5 text-sm font-extrabold tracking-[0.1em] text-[#1a1205] disabled:opacity-60",
                        children: bigWinSaving ? "SAVING…" : "SAVE BIG WIN"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 289,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                lineNumber: 247,
                columnNumber: 7
            }, this),
            isError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "rounded-xl border border-[#e74c3c]/40 bg-[rgba(120,30,30,0.2)] px-4 py-6 text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm text-[#ff8f8f]",
                        children: extractError(error)
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 303,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>refetch(),
                        className: "mt-3 rounded-md border border-[#d4af37]/50 px-3 py-1.5 text-xs font-semibold text-[#e8c547]",
                        children: "Retry"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 304,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                lineNumber: 302,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid gap-4 lg:grid-cols-[1.1fr_0.9fr]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-xl border border-[#d4af37]/35 bg-[#0c0c0c] p-5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[0.68rem] font-semibold tracking-[0.16em] text-[#8a8070]",
                                children: "CURRENT FX"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 315,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-3 font-[family-name:var(--font-cinzel)] text-2xl tracking-[0.08em] text-[#e8c547]",
                                children: [
                                    "1 USD =",
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "tabular-nums",
                                        children: current ? Number(current).toLocaleString("en-US", {
                                            maximumFractionDigits: 4
                                        }) : "—"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                        lineNumber: 320,
                                        columnNumber: 15
                                    }, this),
                                    " ",
                                    "MMK"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 318,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-2 text-sm text-[#9a9280]",
                                children: [
                                    "Wallet stays USD · display currency",
                                    " ",
                                    (_data_displayCurrency = data === null || data === void 0 ? void 0 : data.displayCurrency) !== null && _data_displayCurrency !== void 0 ? _data_displayCurrency : "MMK"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 329,
                                columnNumber: 13
                            }, this),
                            previewUsd ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-4 rounded-lg border border-[#2a2418] bg-[#101010] px-3 py-2.5 text-sm text-[#c5bba3]",
                                children: [
                                    "Example: 45,000 MMK ≈",
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-semibold text-[#f5efe0]",
                                        children: [
                                            previewUsd,
                                            " USD"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                        lineNumber: 337,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 335,
                                columnNumber: 15
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 314,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                        onSubmit: onSubmit,
                        className: "rounded-xl border border-[#d4af37]/35 bg-[#0c0c0c] p-5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[0.68rem] font-semibold tracking-[0.16em] text-[#8a8070]",
                                children: "UPDATE RATE"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 348,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "mt-4 block",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]",
                                        children: "MMK PER 1 USD"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                        lineNumber: 352,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        value: value,
                                        onChange: (e)=>setValue(e.target.value.replace(/[^\d.]/g, "")),
                                        inputMode: "decimal",
                                        disabled: saving || isFetching,
                                        className: "w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm tabular-nums text-[#f5efe0]"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                        lineNumber: 355,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 351,
                                columnNumber: 13
                            }, this),
                            formError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-3 rounded-md border border-[#e74c3c]/40 bg-[rgba(120,30,30,0.25)] px-3 py-2 text-sm text-[#ff8f8f]",
                                children: formError
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 367,
                                columnNumber: 15
                            }, this) : null,
                            savedFlash ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-3 rounded-md border border-[#2ecc71]/40 bg-[rgba(22,90,50,0.25)] px-3 py-2 text-sm text-[#7dffa3]",
                                children: "Rate saved. Admin screens update via live events."
                            }, void 0, false, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 372,
                                columnNumber: 15
                            }, this) : null,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-4 flex gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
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
                                        lineNumber: 378,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "submit",
                                        disabled: saving || value === current,
                                        className: "flex-1 rounded-md bg-[linear-gradient(180deg,#e0c56a_0%,#d4af37_55%,#b8922a_100%)] px-3 py-2.5 text-sm font-extrabold tracking-[0.1em] text-[#1a1205] disabled:opacity-60",
                                        children: saving ? "SAVING…" : "SAVE"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                        lineNumber: 390,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                                lineNumber: 377,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(ops)/rate/page.tsx",
                        lineNumber: 344,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(ops)/rate/page.tsx",
                lineNumber: 313,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/(ops)/rate/page.tsx",
        lineNumber: 100,
        columnNumber: 5
    }, this);
}
_s(RatePage, "P9cN7bL/j7zO1BSW2rCY322fS5s=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetAdminRateQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSetAdminRateMutation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$settingsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetTelegramRegisterQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$settingsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSetTelegramRegisterMutation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$settingsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetDailyLoginBonusQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$settingsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSetDailyLoginBonusMutation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$settingsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetBigWinThresholdQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$settingsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSetBigWinThresholdMutation"]
    ];
});
_c = RatePage;
function extractError(err) {
    if (err && typeof err === "object" && "data" in err) {
        const data = err.data;
        const message = data === null || data === void 0 ? void 0 : data.message;
        if (Array.isArray(message)) return message.join(", ");
        if (typeof message === "string" && message.trim()) return message;
    }
    if (err && typeof err === "object" && "status" in err) {
        const status = err.status;
        if (status === 401) return "Admin session expired. Please log in again.";
        if (status === "FETCH_ERROR") {
            return "Cannot reach API. Is the backend running?";
        }
    }
    return "Could not load or save rate.";
}
var _c;
__turbopack_context__.k.register(_c, "RatePage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_9f5bef3c._.js.map