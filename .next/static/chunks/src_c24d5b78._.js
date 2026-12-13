(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/ui/SearchableSelect.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SearchableSelect",
    ()=>SearchableSelect
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function SearchableSelect(param) {
    let { options, value, onChange, placeholder = "Select…", searchPlaceholder = "Search…", emptyText = "No matches", allLabel = "All", disabled = false, className = "", maxVisibleItems = 8 } = param;
    _s();
    const listId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"])();
    const rootRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const inputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [query, setQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const selected = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "SearchableSelect.useMemo[selected]": ()=>{
            var _options_find;
            return (_options_find = options.find({
                "SearchableSelect.useMemo[selected]": (option)=>option.value === value
            }["SearchableSelect.useMemo[selected]"])) !== null && _options_find !== void 0 ? _options_find : null;
        }
    }["SearchableSelect.useMemo[selected]"], [
        options,
        value
    ]);
    const filtered = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "SearchableSelect.useMemo[filtered]": ()=>{
            const q = query.trim().toLowerCase();
            if (!q) return options;
            return options.filter({
                "SearchableSelect.useMemo[filtered]": (option)=>{
                    var _option_meta;
                    const hay = "".concat(option.label, " ").concat((_option_meta = option.meta) !== null && _option_meta !== void 0 ? _option_meta : "", " ").concat(option.value).toLowerCase();
                    return hay.includes(q);
                }
            }["SearchableSelect.useMemo[filtered]"]);
        }
    }["SearchableSelect.useMemo[filtered]"], [
        options,
        query
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SearchableSelect.useEffect": ()=>{
            if (!open) return;
            function onDoc(e) {
                var _rootRef_current;
                if (!((_rootRef_current = rootRef.current) === null || _rootRef_current === void 0 ? void 0 : _rootRef_current.contains(e.target))) {
                    setOpen(false);
                    setQuery("");
                }
            }
            function onKey(e) {
                if (e.key === "Escape") {
                    setOpen(false);
                    setQuery("");
                }
            }
            document.addEventListener("mousedown", onDoc);
            document.addEventListener("keydown", onKey);
            return ({
                "SearchableSelect.useEffect": ()=>{
                    document.removeEventListener("mousedown", onDoc);
                    document.removeEventListener("keydown", onKey);
                }
            })["SearchableSelect.useEffect"];
        }
    }["SearchableSelect.useEffect"], [
        open
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SearchableSelect.useEffect": ()=>{
            if (open) {
                window.setTimeout({
                    "SearchableSelect.useEffect": ()=>{
                        var _inputRef_current;
                        return (_inputRef_current = inputRef.current) === null || _inputRef_current === void 0 ? void 0 : _inputRef_current.focus();
                    }
                }["SearchableSelect.useEffect"], 0);
            }
        }
    }["SearchableSelect.useEffect"], [
        open
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: rootRef,
        className: "relative min-w-[220px] ".concat(className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                disabled: disabled,
                "aria-haspopup": "listbox",
                "aria-expanded": open,
                "aria-controls": listId,
                onClick: ()=>{
                    if (disabled) return;
                    setOpen((v)=>!v);
                },
                className: "flex h-[42px] w-full items-center justify-between gap-2 rounded-lg border border-[#3a3220] bg-[#101010] px-3 text-left text-sm text-[#f5efe0] transition hover:border-[#d4af37]/45 disabled:cursor-not-allowed disabled:opacity-50",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "min-w-0 truncate",
                        children: selected ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-medium",
                                    children: selected.label
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/SearchableSelect.tsx",
                                    lineNumber: 102,
                                    columnNumber: 15
                                }, this),
                                selected.meta ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "ml-2 text-[0.72rem] text-[#8a8070]",
                                    children: selected.meta
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/SearchableSelect.tsx",
                                    lineNumber: 104,
                                    columnNumber: 17
                                }, this) : null
                            ]
                        }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-[#8a8070]",
                            children: placeholder
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/SearchableSelect.tsx",
                            lineNumber: 110,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/SearchableSelect.tsx",
                        lineNumber: 99,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ChevronIcon, {
                        open: open
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/SearchableSelect.tsx",
                        lineNumber: 113,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/SearchableSelect.tsx",
                lineNumber: 87,
                columnNumber: 7
            }, this),
            open ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute left-0 right-0 z-40 mt-1 overflow-hidden rounded-lg border border-[#3a3220] bg-[#121212] shadow-[0_16px_40px_rgba(0,0,0,0.55)]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "border-b border-[#2a2418] p-2",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            ref: inputRef,
                            type: "search",
                            value: query,
                            onChange: (e)=>setQuery(e.target.value),
                            placeholder: searchPlaceholder,
                            className: "w-full rounded-md border border-[#3a3220] bg-[#0c0c0c] px-3 py-2 text-sm text-[#f5efe0] placeholder:text-[#8a8070] outline-none focus:border-[#d4af37]/55"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/SearchableSelect.tsx",
                            lineNumber: 119,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/SearchableSelect.tsx",
                        lineNumber: 118,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        id: listId,
                        role: "listbox",
                        className: "overflow-y-auto overscroll-contain py-1",
                        style: {
                            maxHeight: "".concat(Math.max(1, maxVisibleItems) * 2.75, "rem")
                        },
                        children: [
                            allLabel ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    role: "option",
                                    "aria-selected": value == null,
                                    onClick: ()=>{
                                        onChange(null);
                                        setOpen(false);
                                        setQuery("");
                                    },
                                    className: "flex w-full px-3 py-2 text-left text-sm transition hover:bg-white/[0.04] ".concat(value == null ? "text-[#e8c547]" : "text-[#c5bba3]"),
                                    children: allLabel
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/SearchableSelect.tsx",
                                    lineNumber: 138,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/SearchableSelect.tsx",
                                lineNumber: 137,
                                columnNumber: 15
                            }, this) : null,
                            filtered.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                className: "px-3 py-3 text-sm text-[#8a8070]",
                                children: emptyText
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/SearchableSelect.tsx",
                                lineNumber: 156,
                                columnNumber: 15
                            }, this) : filtered.map((option)=>{
                                const active = option.value === value;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        role: "option",
                                        "aria-selected": active,
                                        onClick: ()=>{
                                            onChange(option.value);
                                            setOpen(false);
                                            setQuery("");
                                        },
                                        className: "flex w-full flex-col px-3 py-2 text-left transition hover:bg-white/[0.04] ".concat(active ? "bg-white/[0.03]" : ""),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "truncate text-sm ".concat(active ? "text-[#e8c547]" : "text-[#f5efe0]"),
                                                children: option.label
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/SearchableSelect.tsx",
                                                lineNumber: 175,
                                                columnNumber: 23
                                            }, this),
                                            option.meta ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "truncate text-[0.68rem] text-[#8a8070]",
                                                children: option.meta
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/ui/SearchableSelect.tsx",
                                                lineNumber: 183,
                                                columnNumber: 25
                                            }, this) : null
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/ui/SearchableSelect.tsx",
                                        lineNumber: 162,
                                        columnNumber: 21
                                    }, this)
                                }, option.value, false, {
                                    fileName: "[project]/src/components/ui/SearchableSelect.tsx",
                                    lineNumber: 161,
                                    columnNumber: 19
                                }, this);
                            })
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/ui/SearchableSelect.tsx",
                        lineNumber: 128,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/SearchableSelect.tsx",
                lineNumber: 117,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/SearchableSelect.tsx",
        lineNumber: 86,
        columnNumber: 5
    }, this);
}
_s(SearchableSelect, "73dvhMbsv7Mk152hwB1PSa8eLFs=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"]
    ];
});
_c = SearchableSelect;
function ChevronIcon(param) {
    let { open } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "14",
        height: "14",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "#8a8070",
        strokeWidth: "2",
        className: "shrink-0 transition ".concat(open ? "rotate-180" : ""),
        "aria-hidden": true,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "m6 9 6 6 6-6"
        }, void 0, false, {
            fileName: "[project]/src/components/ui/SearchableSelect.tsx",
            lineNumber: 211,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/SearchableSelect.tsx",
        lineNumber: 201,
        columnNumber: 5
    }, this);
}
_c1 = ChevronIcon;
var _c, _c1;
__turbopack_context__.k.register(_c, "SearchableSelect");
__turbopack_context__.k.register(_c1, "ChevronIcon");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/players/PlayersToolbar.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PlayersToolbar",
    ()=>PlayersToolbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$SearchableSelect$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/SearchableSelect.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function PlayersToolbar(param) {
    let { query, onQueryChange, statusFilter, onStatusFilterChange, masterAgents, masterAgentId, onMasterAgentChange, agentsLoading, onCreate } = param;
    _s();
    const agentOptions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "PlayersToolbar.useMemo[agentOptions]": ()=>masterAgents.map({
                "PlayersToolbar.useMemo[agentOptions]": (agent)=>({
                        value: String(agent.id),
                        label: agent.displayName || agent.username,
                        meta: "@".concat(agent.username).concat(agent.isActive ? "" : " · blocked")
                    })
            }["PlayersToolbar.useMemo[agentOptions]"])
    }["PlayersToolbar.useMemo[agentOptions]"], [
        masterAgents
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative min-w-0 flex-1 basis-[220px]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#d4af37]",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SearchIcon, {}, void 0, false, {
                            fileName: "[project]/src/components/players/PlayersToolbar.tsx",
                            lineNumber: 49,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/players/PlayersToolbar.tsx",
                        lineNumber: 48,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "search",
                        value: query,
                        onChange: (e)=>onQueryChange(e.target.value),
                        placeholder: "Search users, nick or ID...",
                        className: "sd-input w-full rounded-lg border border-[#3a3220] bg-[#101010] py-2.5 pl-11 pr-3 text-sm text-[#f5efe0] placeholder:text-[#8a8070]"
                    }, void 0, false, {
                        fileName: "[project]/src/components/players/PlayersToolbar.tsx",
                        lineNumber: 51,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/players/PlayersToolbar.tsx",
                lineNumber: 47,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$SearchableSelect$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SearchableSelect"], {
                options: agentOptions,
                value: masterAgentId != null ? String(masterAgentId) : null,
                onChange: (next)=>onMasterAgentChange(next != null ? Number(next) : null),
                placeholder: agentsLoading ? "Loading agents…" : "All master agents",
                searchPlaceholder: "Search master agent…",
                allLabel: "All master agents",
                emptyText: "No master agent matches",
                disabled: agentsLoading,
                className: "w-full min-w-[200px] sm:w-[240px] sm:flex-none"
            }, void 0, false, {
                fileName: "[project]/src/components/players/PlayersToolbar.tsx",
                lineNumber: 60,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap items-center gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FilterChip, {
                        active: statusFilter === "Active",
                        onClick: ()=>onStatusFilterChange(statusFilter === "Active" ? "all" : "Active"),
                        tone: "green",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "size-1.5 rounded-full bg-[#2ecc71]",
                                "aria-hidden": true
                            }, void 0, false, {
                                fileName: "[project]/src/components/players/PlayersToolbar.tsx",
                                lineNumber: 82,
                                columnNumber: 11
                            }, this),
                            "ACTIVE"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/players/PlayersToolbar.tsx",
                        lineNumber: 75,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FilterChip, {
                        active: statusFilter === "Blocked",
                        onClick: ()=>onStatusFilterChange(statusFilter === "Blocked" ? "all" : "Blocked"),
                        tone: "red",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "size-1.5 rounded-full bg-[#e74c3c]",
                                "aria-hidden": true
                            }, void 0, false, {
                                fileName: "[project]/src/components/players/PlayersToolbar.tsx",
                                lineNumber: 94,
                                columnNumber: 11
                            }, this),
                            "BLOCKED"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/players/PlayersToolbar.tsx",
                        lineNumber: 85,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: onCreate,
                        className: "inline-flex items-center gap-1.5 rounded-lg border border-[#d4af37]/45 bg-[#121212] px-3 py-2 text-[0.72rem] font-semibold tracking-[0.12em] text-[#e8c547] transition hover:border-[#d4af37]/75",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PlusIcon, {}, void 0, false, {
                                fileName: "[project]/src/components/players/PlayersToolbar.tsx",
                                lineNumber: 103,
                                columnNumber: 11
                            }, this),
                            "CREATE"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/players/PlayersToolbar.tsx",
                        lineNumber: 98,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/players/PlayersToolbar.tsx",
                lineNumber: 74,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/players/PlayersToolbar.tsx",
        lineNumber: 46,
        columnNumber: 5
    }, this);
}
_s(PlayersToolbar, "PwuR7itY9GWl2yuSLS0FHbZ4AtU=");
_c = PlayersToolbar;
function FilterChip(param) {
    let { children, active, onClick, tone } = param;
    const activeClass = tone === "green" ? "border-[#2ecc71]/55 bg-[rgba(22,90,50,0.35)] text-[#7dffa3]" : "border-[#e74c3c]/55 bg-[rgba(120,30,30,0.35)] text-[#ff8f8f]";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        onClick: onClick,
        className: "inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-[0.68rem] font-semibold tracking-[0.12em] transition ".concat(active ? activeClass : "border-[#3a3220] bg-[#121212] text-[#c5bba3] hover:border-[#d4af37]/40"),
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/players/PlayersToolbar.tsx",
        lineNumber: 128,
        columnNumber: 5
    }, this);
}
_c1 = FilterChip;
function SearchIcon() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "16",
        height: "16",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        "aria-hidden": true,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "11",
                cy: "11",
                r: "6.5"
            }, void 0, false, {
                fileName: "[project]/src/components/players/PlayersToolbar.tsx",
                lineNumber: 145,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "m16.5 16.5 4 4"
            }, void 0, false, {
                fileName: "[project]/src/components/players/PlayersToolbar.tsx",
                lineNumber: 146,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/players/PlayersToolbar.tsx",
        lineNumber: 144,
        columnNumber: 5
    }, this);
}
_c2 = SearchIcon;
function PlusIcon() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "12",
        height: "12",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2.2",
        "aria-hidden": true,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M12 5v14M5 12h14"
        }, void 0, false, {
            fileName: "[project]/src/components/players/PlayersToolbar.tsx",
            lineNumber: 154,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/players/PlayersToolbar.tsx",
        lineNumber: 153,
        columnNumber: 5
    }, this);
}
_c3 = PlusIcon;
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "PlayersToolbar");
__turbopack_context__.k.register(_c1, "FilterChip");
__turbopack_context__.k.register(_c2, "SearchIcon");
__turbopack_context__.k.register(_c3, "PlusIcon");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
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
"[project]/src/components/players/PlayersTable.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PlayersTable",
    ()=>PlayersTable
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$table$2f$DataTable$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/table/DataTable.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const STATUS_CLASS = {
    Active: "border-[#2ecc71]/40 bg-[rgba(22,90,50,0.4)] text-[#7dffa3]",
    Blocked: "border-[#e74c3c]/45 bg-[rgba(120,30,30,0.4)] text-[#ff8f8f]"
};
function formatMmk(usd, rate) {
    return (usd * rate).toLocaleString("en-US", {
        maximumFractionDigits: 0
    });
}
function PlayersTable(param) {
    let { players, mmkPerUsd = 4500, loading, loadingMore, busyId, page, limit, total, hasMore = false, onPageChange, onLimitChange, onLoadMore, onToggleBlock, onAdjust, onEdit, onDelete } = param;
    _s();
    const columns = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "PlayersTable.useMemo[columns]": ()=>[
                {
                    key: "username",
                    header: "USER",
                    render: {
                        "PlayersTable.useMemo[columns]": (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "truncate text-sm font-semibold text-[#f5efe0]",
                                children: p.username
                            }, void 0, false, {
                                fileName: "[project]/src/components/players/PlayersTable.tsx",
                                lineNumber: 63,
                                columnNumber: 11
                            }, this)
                    }["PlayersTable.useMemo[columns]"]
                },
                {
                    key: "masterAgentName",
                    header: "MASTER AGENT",
                    render: {
                        "PlayersTable.useMemo[columns]": (p)=>{
                            var _p_masterAgentName;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-sm text-[#e8e0d0]",
                                children: (_p_masterAgentName = p.masterAgentName) !== null && _p_masterAgentName !== void 0 ? _p_masterAgentName : "—"
                            }, void 0, false, {
                                fileName: "[project]/src/components/players/PlayersTable.tsx",
                                lineNumber: 72,
                                columnNumber: 11
                            }, this);
                        }
                    }["PlayersTable.useMemo[columns]"]
                },
                {
                    key: "subAgentName",
                    header: "SUB AGENT",
                    render: {
                        "PlayersTable.useMemo[columns]": (p)=>{
                            var _p_subAgentName;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-sm text-[#e8e0d0]",
                                children: (_p_subAgentName = p.subAgentName) !== null && _p_subAgentName !== void 0 ? _p_subAgentName : "—"
                            }, void 0, false, {
                                fileName: "[project]/src/components/players/PlayersTable.tsx",
                                lineNumber: 81,
                                columnNumber: 11
                            }, this);
                        }
                    }["PlayersTable.useMemo[columns]"]
                },
                {
                    key: "registered",
                    header: "CREATED",
                    render: {
                        "PlayersTable.useMemo[columns]": (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-sm tabular-nums text-[#c5bba3]",
                                children: p.registered
                            }, void 0, false, {
                                fileName: "[project]/src/components/players/PlayersTable.tsx",
                                lineNumber: 90,
                                columnNumber: 11
                            }, this)
                    }["PlayersTable.useMemo[columns]"]
                },
                {
                    key: "balance",
                    header: "BALANCE",
                    render: {
                        "PlayersTable.useMemo[columns]": (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm font-semibold tabular-nums text-[#e8c547]",
                                children: [
                                    formatMmk(p.balanceUsd, mmkPerUsd),
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[0.65rem] font-normal text-[#8a8070]",
                                        children: "MMK"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/players/PlayersTable.tsx",
                                        lineNumber: 101,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/players/PlayersTable.tsx",
                                lineNumber: 99,
                                columnNumber: 11
                            }, this)
                    }["PlayersTable.useMemo[columns]"]
                },
                {
                    key: "status",
                    header: "STATUS",
                    render: {
                        "PlayersTable.useMemo[columns]": (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.68rem] font-semibold ".concat(STATUS_CLASS[p.status]),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "size-1.5 rounded-full ".concat(p.status === "Active" ? "bg-[#2ecc71]" : "bg-[#e74c3c]"),
                                        "aria-hidden": true
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/players/PlayersTable.tsx",
                                        lineNumber: 114,
                                        columnNumber: 13
                                    }, this),
                                    p.status
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/players/PlayersTable.tsx",
                                lineNumber: 111,
                                columnNumber: 11
                            }, this)
                    }["PlayersTable.useMemo[columns]"]
                },
                {
                    key: "actions",
                    header: "ACTIONS",
                    align: "center",
                    render: {
                        "PlayersTable.useMemo[columns]": (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-center gap-1.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        "aria-label": "Edit player",
                                        title: "Edit player",
                                        disabled: busyId === p.id,
                                        onClick: {
                                            "PlayersTable.useMemo[columns]": ()=>onEdit === null || onEdit === void 0 ? void 0 : onEdit(p)
                                        }["PlayersTable.useMemo[columns]"],
                                        className: "inline-flex h-8 items-center gap-1.5 rounded-md border border-[#d4af37]/45 px-2.5 text-[0.72rem] font-bold text-[#e8c547] transition hover:border-[#d4af37]/70 hover:bg-[rgba(120,90,20,0.25)] disabled:cursor-not-allowed disabled:opacity-50",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(EditIcon, {}, void 0, false, {
                                                fileName: "[project]/src/components/players/PlayersTable.tsx",
                                                lineNumber: 138,
                                                columnNumber: 15
                                            }, this),
                                            "Edit"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/players/PlayersTable.tsx",
                                        lineNumber: 130,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ActionBtn, {
                                        label: "Adjust balance",
                                        disabled: busyId === p.id,
                                        onClick: {
                                            "PlayersTable.useMemo[columns]": ()=>onAdjust === null || onAdjust === void 0 ? void 0 : onAdjust(p)
                                        }["PlayersTable.useMemo[columns]"],
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AdjustIcon, {}, void 0, false, {
                                            fileName: "[project]/src/components/players/PlayersTable.tsx",
                                            lineNumber: 146,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/players/PlayersTable.tsx",
                                        lineNumber: 141,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ActionBtn, {
                                        label: p.isBlocked ? "Unblock player" : "Block player",
                                        danger: !p.isBlocked,
                                        disabled: busyId === p.id,
                                        onClick: {
                                            "PlayersTable.useMemo[columns]": ()=>onToggleBlock === null || onToggleBlock === void 0 ? void 0 : onToggleBlock(p.id, p.isBlocked)
                                        }["PlayersTable.useMemo[columns]"],
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BlockIcon, {}, void 0, false, {
                                            fileName: "[project]/src/components/players/PlayersTable.tsx",
                                            lineNumber: 154,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/players/PlayersTable.tsx",
                                        lineNumber: 148,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ActionBtn, {
                                        label: "Delete player",
                                        danger: true,
                                        disabled: busyId === p.id,
                                        onClick: {
                                            "PlayersTable.useMemo[columns]": ()=>onDelete === null || onDelete === void 0 ? void 0 : onDelete(p)
                                        }["PlayersTable.useMemo[columns]"],
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DeleteIcon, {}, void 0, false, {
                                            fileName: "[project]/src/components/players/PlayersTable.tsx",
                                            lineNumber: 162,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/players/PlayersTable.tsx",
                                        lineNumber: 156,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/players/PlayersTable.tsx",
                                lineNumber: 129,
                                columnNumber: 11
                            }, this)
                    }["PlayersTable.useMemo[columns]"]
                }
            ]
    }["PlayersTable.useMemo[columns]"], [
        busyId,
        mmkPerUsd,
        onAdjust,
        onDelete,
        onEdit,
        onToggleBlock
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$table$2f$DataTable$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DataTable"], {
        columns: columns,
        rows: players,
        rowKey: (player)=>player.id,
        loading: loading,
        loadingMore: loadingMore,
        loadingText: "Loading players…",
        emptyText: "No players match your filters.",
        minWidthClass: "min-w-[760px]",
        page: page,
        limit: limit,
        total: total,
        onPageChange: onPageChange,
        onLimitChange: onLimitChange,
        infinite: true,
        hasMore: hasMore,
        onLoadMore: onLoadMore
    }, void 0, false, {
        fileName: "[project]/src/components/players/PlayersTable.tsx",
        lineNumber: 172,
        columnNumber: 5
    }, this);
}
_s(PlayersTable, "erkfbBpUuAY09jdvhSOqc0XsEHQ=");
_c = PlayersTable;
function ActionBtn(param) {
    let { children, label, danger = false, disabled, onClick } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        "aria-label": label,
        title: label,
        disabled: disabled,
        onClick: onClick,
        className: "inline-flex size-8 items-center justify-center rounded-md border transition disabled:cursor-not-allowed disabled:opacity-50 ".concat(danger ? "border-[#e74c3c]/35 text-[#ff8f8f] hover:border-[#e74c3c]/7 hover:bg-[rgba(120,30,30,0.25)]" : "border-[#d4af37]/35 text-[#e8c547] hover:border-[#d4af37]/7 hover:bg-[rgba(120,90,20,0.25)]"),
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/players/PlayersTable.tsx",
        lineNumber: 207,
        columnNumber: 5
    }, this);
}
_c1 = ActionBtn;
function AdjustIcon() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "14",
        height: "14",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.7",
        "aria-hidden": true,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M12 5v14M5 12h14"
        }, void 0, false, {
            fileName: "[project]/src/components/players/PlayersTable.tsx",
            lineNumber: 227,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/players/PlayersTable.tsx",
        lineNumber: 226,
        columnNumber: 5
    }, this);
}
_c2 = AdjustIcon;
function EditIcon() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "14",
        height: "14",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.7",
        "aria-hidden": true,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M12 20h9"
            }, void 0, false, {
                fileName: "[project]/src/components/players/PlayersTable.tsx",
                lineNumber: 235,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z"
            }, void 0, false, {
                fileName: "[project]/src/components/players/PlayersTable.tsx",
                lineNumber: 236,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/players/PlayersTable.tsx",
        lineNumber: 234,
        columnNumber: 5
    }, this);
}
_c3 = EditIcon;
function DeleteIcon() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "14",
        height: "14",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.7",
        "aria-hidden": true,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M3 6h18"
            }, void 0, false, {
                fileName: "[project]/src/components/players/PlayersTable.tsx",
                lineNumber: 244,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M8 6V4h8v2"
            }, void 0, false, {
                fileName: "[project]/src/components/players/PlayersTable.tsx",
                lineNumber: 245,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M19 6l-1 14H6L5 6"
            }, void 0, false, {
                fileName: "[project]/src/components/players/PlayersTable.tsx",
                lineNumber: 246,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M10 11v6M14 11v6"
            }, void 0, false, {
                fileName: "[project]/src/components/players/PlayersTable.tsx",
                lineNumber: 247,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/players/PlayersTable.tsx",
        lineNumber: 243,
        columnNumber: 5
    }, this);
}
_c4 = DeleteIcon;
function BlockIcon() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "15",
        height: "15",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.7",
        "aria-hidden": true,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "10",
                cy: "8",
                r: "3"
            }, void 0, false, {
                fileName: "[project]/src/components/players/PlayersTable.tsx",
                lineNumber: 255,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M3.5 19c1.1-3.2 3.2-4.8 6.5-4.8 1.2 0 2.3.2 3.2.7"
            }, void 0, false, {
                fileName: "[project]/src/components/players/PlayersTable.tsx",
                lineNumber: 256,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "18",
                cy: "16.5",
                r: "3.2"
            }, void 0, false, {
                fileName: "[project]/src/components/players/PlayersTable.tsx",
                lineNumber: 257,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M16.2 16.5h3.6"
            }, void 0, false, {
                fileName: "[project]/src/components/players/PlayersTable.tsx",
                lineNumber: 258,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/players/PlayersTable.tsx",
        lineNumber: 254,
        columnNumber: 5
    }, this);
}
_c5 = BlockIcon;
var _c, _c1, _c2, _c3, _c4, _c5;
__turbopack_context__.k.register(_c, "PlayersTable");
__turbopack_context__.k.register(_c1, "ActionBtn");
__turbopack_context__.k.register(_c2, "AdjustIcon");
__turbopack_context__.k.register(_c3, "EditIcon");
__turbopack_context__.k.register(_c4, "DeleteIcon");
__turbopack_context__.k.register(_c5, "BlockIcon");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/players/AdjustBalanceModal.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AdjustBalanceModal",
    ()=>AdjustBalanceModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function AdjustBalanceModal(param) {
    let { player, mmkPerUsd = 4500, busy, onClose, onSubmit } = param;
    _s();
    const [amountMmk, setAmountMmk] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [note, setNote] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const currentMmkExact = player.balanceUsd * mmkPerUsd;
    const currentMmk = Math.round(currentMmkExact);
    const parsed = /^-?\d+$/.test(amountMmk) ? Number(amountMmk) : NaN;
    const isValidAmount = Number.isFinite(parsed) && parsed !== 0;
    const exceedsBalance = isValidAmount && parsed < 0 && Math.abs(parsed) > currentMmkExact;
    const newBalanceMmk = isValidAmount ? currentMmk + parsed : null;
    const fmt = (n)=>n.toLocaleString("en-US", {
            maximumFractionDigits: 0
        });
    async function handleSubmit(e) {
        e.preventDefault();
        setError(null);
        if (!isValidAmount) {
            setError("Enter an MMK amount (use − for removing funds).");
            return;
        }
        if (exceedsBalance) {
            setError("Remove amount is more than the current balance.");
            return;
        }
        // Convert MMK → internal USD (max 4 decimals, as the API expects)
        const amountUsd = (Math.abs(parsed) / mmkPerUsd).toFixed(4);
        if (Number(amountUsd) <= 0) {
            setError("Amount is too small.");
            return;
        }
        try {
            await onSubmit({
                direction: parsed > 0 ? "credit" : "debit",
                amount: amountUsd,
                note: note.trim() || undefined
            });
            onClose();
        } catch (err) {
            setError(extractError(err));
        }
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "adjust-balance-title",
            className: "w-full max-w-md rounded-xl border border-[#d4af37]/45 bg-[#0c0c0c] p-5 shadow-xl",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-start justify-between gap-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    id: "adjust-balance-title",
                                    className: "font-[family-name:var(--font-cinzel)] text-lg tracking-[0.12em] text-[#e8c547]",
                                    children: "ADJUST BALANCE"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/players/AdjustBalanceModal.tsx",
                                    lineNumber: 84,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-1 text-sm text-[#9a9280]",
                                    children: [
                                        player.username,
                                        " · Current:",
                                        " ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "font-semibold text-[#e8c547]",
                                            children: [
                                                fmt(currentMmk),
                                                " MMK"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/players/AdjustBalanceModal.tsx",
                                            lineNumber: 92,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/players/AdjustBalanceModal.tsx",
                                    lineNumber: 90,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/players/AdjustBalanceModal.tsx",
                            lineNumber: 83,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: onClose,
                            className: "text-[#9a9280] hover:text-[#e8c547]",
                            "aria-label": "Close",
                            children: "✕"
                        }, void 0, false, {
                            fileName: "[project]/src/components/players/AdjustBalanceModal.tsx",
                            lineNumber: 97,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/players/AdjustBalanceModal.tsx",
                    lineNumber: 82,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                    onSubmit: handleSubmit,
                    className: "mt-4 space-y-3.5",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            className: "block",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]",
                                    children: "ADJUST AMOUNT (MMK)"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/players/AdjustBalanceModal.tsx",
                                    lineNumber: 109,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    value: amountMmk,
                                    onChange: (e)=>{
                                        const v = e.target.value.replace(/[^\d-]/g, "");
                                        // Keep a single optional leading minus
                                        const cleaned = v.startsWith("-") ? "-" + v.slice(1).replace(/-/g, "") : v.replace(/-/g, "");
                                        setAmountMmk(cleaned);
                                    },
                                    inputMode: "text",
                                    placeholder: "e.g. 50000 or -20000",
                                    className: "w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm text-[#f5efe0] placeholder:text-[#6b6560]",
                                    disabled: busy
                                }, void 0, false, {
                                    fileName: "[project]/src/components/players/AdjustBalanceModal.tsx",
                                    lineNumber: 112,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-1.5 text-[0.75rem] text-[#9a9280]",
                                    children: "Positive adds funds · negative removes funds"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/players/AdjustBalanceModal.tsx",
                                    lineNumber: 127,
                                    columnNumber: 13
                                }, this),
                                isValidAmount && newBalanceMmk !== null ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-1.5 text-[0.8rem] font-semibold ".concat(exceedsBalance ? "text-[#ff8f8f]" : parsed > 0 ? "text-[#7dffa3]" : "text-[#ff8f8f]"),
                                    children: [
                                        parsed > 0 ? "+" : "−",
                                        fmt(Math.abs(parsed)),
                                        " MMK → New balance ≈",
                                        " ",
                                        fmt(newBalanceMmk),
                                        " MMK",
                                        exceedsBalance ? " (exceeds balance)" : ""
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/players/AdjustBalanceModal.tsx",
                                    lineNumber: 131,
                                    columnNumber: 15
                                }, this) : null
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/players/AdjustBalanceModal.tsx",
                            lineNumber: 108,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            className: "block",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]",
                                    children: "NOTE (OPTIONAL)"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/players/AdjustBalanceModal.tsx",
                                    lineNumber: 149,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    value: note,
                                    onChange: (e)=>setNote(e.target.value),
                                    placeholder: "Reason for adjustment",
                                    className: "w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm text-[#f5efe0] placeholder:text-[#6b6560]",
                                    disabled: busy
                                }, void 0, false, {
                                    fileName: "[project]/src/components/players/AdjustBalanceModal.tsx",
                                    lineNumber: 152,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/players/AdjustBalanceModal.tsx",
                            lineNumber: 148,
                            columnNumber: 11
                        }, this),
                        error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "rounded-md border border-[#e74c3c]/40 bg-[rgba(120,30,30,0.25)] px-3 py-2 text-sm text-[#ff8f8f]",
                            children: error
                        }, void 0, false, {
                            fileName: "[project]/src/components/players/AdjustBalanceModal.tsx",
                            lineNumber: 162,
                            columnNumber: 13
                        }, this) : null,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-2 pt-1",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: onClose,
                                    className: "flex-1 rounded-md border border-[#3a3220] px-3 py-2.5 text-sm text-[#c5bba3]",
                                    disabled: busy,
                                    children: "Cancel"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/players/AdjustBalanceModal.tsx",
                                    lineNumber: 168,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "submit",
                                    disabled: busy,
                                    className: "flex-1 rounded-md bg-[linear-gradient(180deg,#e0c56a_0%,#d4af37_55%,#b8922a_100%)] px-3 py-2.5 text-sm font-extrabold tracking-[0.1em] text-[#1a1205] disabled:opacity-60",
                                    children: busy ? "SAVING…" : "ADJUST BALANCE"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/players/AdjustBalanceModal.tsx",
                                    lineNumber: 176,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/players/AdjustBalanceModal.tsx",
                            lineNumber: 167,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/players/AdjustBalanceModal.tsx",
                    lineNumber: 107,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/players/AdjustBalanceModal.tsx",
            lineNumber: 76,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/players/AdjustBalanceModal.tsx",
        lineNumber: 75,
        columnNumber: 5
    }, this);
}
_s(AdjustBalanceModal, "dSWttOUMIe5O3xFvI5mxisDq9vI=");
_c = AdjustBalanceModal;
function extractError(err) {
    if (err && typeof err === "object" && "data" in err) {
        const data = err.data;
        const message = data === null || data === void 0 ? void 0 : data.message;
        if (Array.isArray(message)) return message.join(", ");
        if (typeof message === "string" && message.trim()) return message;
    }
    return "Could not adjust balance.";
}
var _c;
__turbopack_context__.k.register(_c, "AdjustBalanceModal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/players/PlayerFormModal.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PlayerFormModal",
    ()=>PlayerFormModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function PlayerFormModal(param) {
    let { mode, player, busy, onClose, onSubmit } = param;
    _s();
    var _player_username;
    const [username, setUsername] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])((_player_username = player === null || player === void 0 ? void 0 : player.username) !== null && _player_username !== void 0 ? _player_username : "");
    var _player_nick;
    const [nickname, setNickname] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])((_player_nick = player === null || player === void 0 ? void 0 : player.nick) !== null && _player_nick !== void 0 ? _player_nick : "");
    const [password, setPassword] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    var _player_country;
    const [country, setCountry] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])((_player_country = player === null || player === void 0 ? void 0 : player.country) !== null && _player_country !== void 0 ? _player_country : "");
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const title = mode === "create" ? "CREATE PLAYER" : "EDIT PLAYER";
    async function handleSubmit(e) {
        e.preventDefault();
        setError(null);
        const nick = nickname.trim();
        if (nick.length < 3) {
            setError("Nickname must be at least 3 characters.");
            return;
        }
        if (mode === "create") {
            const user = username.trim();
            if (user.length < 3) {
                setError("Username must be at least 3 characters.");
                return;
            }
            if (password.length < 6) {
                setError("Password must be at least 6 characters.");
                return;
            }
        } else if (password && password.length < 6) {
            setError("Password must be at least 6 characters.");
            return;
        }
        const countryCode = country.trim().toUpperCase();
        if (countryCode && countryCode.length !== 2) {
            setError("Country must be a 2-letter code (e.g. MM).");
            return;
        }
        try {
            await onSubmit({
                username: mode === "create" ? username.trim() : undefined,
                nickname: nick,
                password: password || undefined,
                country: countryCode || undefined
            });
            onClose();
        } catch (err) {
            setError(extractError(err, mode));
        }
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "player-form-title",
            className: "w-full max-w-md rounded-xl border border-[#d4af37]/45 bg-[#0c0c0c] p-5 shadow-xl",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-start justify-between gap-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    id: "player-form-title",
                                    className: "font-[family-name:var(--font-cinzel)] text-lg tracking-[0.12em] text-[#e8c547]",
                                    children: title
                                }, void 0, false, {
                                    fileName: "[project]/src/components/players/PlayerFormModal.tsx",
                                    lineNumber: 90,
                                    columnNumber: 13
                                }, this),
                                mode === "edit" && player ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-1 text-sm text-[#9a9280]",
                                    children: [
                                        player.username,
                                        " · ID ",
                                        player.id
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/players/PlayerFormModal.tsx",
                                    lineNumber: 97,
                                    columnNumber: 15
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-1 text-sm text-[#9a9280]",
                                    children: "New account with $0.00 wallet"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/players/PlayerFormModal.tsx",
                                    lineNumber: 101,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/players/PlayerFormModal.tsx",
                            lineNumber: 89,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: onClose,
                            className: "text-[#9a9280] hover:text-[#e8c547]",
                            "aria-label": "Close",
                            children: "✕"
                        }, void 0, false, {
                            fileName: "[project]/src/components/players/PlayerFormModal.tsx",
                            lineNumber: 106,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/players/PlayerFormModal.tsx",
                    lineNumber: 88,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                    onSubmit: handleSubmit,
                    className: "mt-4 space-y-3.5",
                    children: [
                        mode === "create" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            className: "block",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]",
                                    children: "USERNAME"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/players/PlayerFormModal.tsx",
                                    lineNumber: 119,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    value: username,
                                    onChange: (e)=>setUsername(e.target.value),
                                    className: "w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm text-[#f5efe0]",
                                    disabled: busy,
                                    autoComplete: "off"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/players/PlayerFormModal.tsx",
                                    lineNumber: 122,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/players/PlayerFormModal.tsx",
                            lineNumber: 118,
                            columnNumber: 13
                        }, this) : null,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            className: "block",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]",
                                    children: "NICKNAME"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/players/PlayerFormModal.tsx",
                                    lineNumber: 133,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    value: nickname,
                                    onChange: (e)=>setNickname(e.target.value),
                                    className: "w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm text-[#f5efe0]",
                                    disabled: busy,
                                    autoComplete: "off"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/players/PlayerFormModal.tsx",
                                    lineNumber: 136,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/players/PlayerFormModal.tsx",
                            lineNumber: 132,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            className: "block",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]",
                                    children: mode === "create" ? "PASSWORD" : "PASSWORD (OPTIONAL)"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/players/PlayerFormModal.tsx",
                                    lineNumber: 146,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    type: "password",
                                    value: password,
                                    onChange: (e)=>setPassword(e.target.value),
                                    placeholder: mode === "edit" ? "Leave blank to keep" : undefined,
                                    className: "w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm text-[#f5efe0] placeholder:text-[#6b6560]",
                                    disabled: busy,
                                    autoComplete: "new-password"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/players/PlayerFormModal.tsx",
                                    lineNumber: 149,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/players/PlayerFormModal.tsx",
                            lineNumber: 145,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            className: "block",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "mb-1 block text-[0.7rem] font-semibold tracking-[0.12em] text-[#d4af37]",
                                    children: "COUNTRY (OPTIONAL)"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/players/PlayerFormModal.tsx",
                                    lineNumber: 161,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    value: country,
                                    onChange: (e)=>setCountry(e.target.value.replace(/[^a-zA-Z]/g, "").slice(0, 2)),
                                    placeholder: "MM",
                                    className: "w-full rounded-md border border-[#3a3220] bg-[#101010] px-3 py-2.5 text-sm uppercase text-[#f5efe0] placeholder:text-[#6b6560]",
                                    disabled: busy,
                                    maxLength: 2
                                }, void 0, false, {
                                    fileName: "[project]/src/components/players/PlayerFormModal.tsx",
                                    lineNumber: 164,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/players/PlayerFormModal.tsx",
                            lineNumber: 160,
                            columnNumber: 11
                        }, this),
                        error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "rounded-md border border-[#e74c3c]/40 bg-[rgba(120,30,30,0.25)] px-3 py-2 text-sm text-[#ff8f8f]",
                            children: error
                        }, void 0, false, {
                            fileName: "[project]/src/components/players/PlayerFormModal.tsx",
                            lineNumber: 177,
                            columnNumber: 13
                        }, this) : null,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-2 pt-1",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: onClose,
                                    className: "flex-1 rounded-md border border-[#3a3220] px-3 py-2.5 text-sm text-[#c5bba3]",
                                    disabled: busy,
                                    children: "Cancel"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/players/PlayerFormModal.tsx",
                                    lineNumber: 183,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "submit",
                                    disabled: busy,
                                    className: "flex-1 rounded-md bg-[linear-gradient(180deg,#e0c56a_0%,#d4af37_55%,#b8922a_100%)] px-3 py-2.5 text-sm font-extrabold tracking-[0.1em] text-[#1a1205] disabled:opacity-60",
                                    children: busy ? "SAVING…" : mode === "create" ? "CREATE" : "SAVE"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/players/PlayerFormModal.tsx",
                                    lineNumber: 191,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/players/PlayerFormModal.tsx",
                            lineNumber: 182,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/players/PlayerFormModal.tsx",
                    lineNumber: 116,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/players/PlayerFormModal.tsx",
            lineNumber: 82,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/players/PlayerFormModal.tsx",
        lineNumber: 81,
        columnNumber: 5
    }, this);
}
_s(PlayerFormModal, "/rw1R+kb6gyPJmU0laIDifnHkDQ=");
_c = PlayerFormModal;
function extractError(err, mode) {
    if (err && typeof err === "object" && "data" in err) {
        const data = err.data;
        const message = data === null || data === void 0 ? void 0 : data.message;
        if (Array.isArray(message)) return message.join(", ");
        if (typeof message === "string" && message.trim()) return message;
    }
    return mode === "create" ? "Could not create player." : "Could not update player.";
}
var _c;
__turbopack_context__.k.register(_c, "PlayerFormModal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/players/players-data.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "mapAdminPlayerToRow",
    ()=>mapAdminPlayerToRow
]);
function mapAdminPlayerToRow(p) {
    var _p_wallet;
    var _p_wallet_realBalance;
    const balanceUsd = Number((_p_wallet_realBalance = (_p_wallet = p.wallet) === null || _p_wallet === void 0 ? void 0 : _p_wallet.realBalance) !== null && _p_wallet_realBalance !== void 0 ? _p_wallet_realBalance : 0);
    const initials = (p.username || p.nickname || "?").replace(/[^a-zA-Z0-9]/g, "").slice(0, 2).toUpperCase() || "?";
    var _p_masterAgentName, _p_subAgentName;
    return {
        id: p.id,
        username: p.username,
        nick: p.nickname,
        country: p.country,
        registered: formatRegistered(p.createdAt),
        balanceUsd: Number.isFinite(balanceUsd) ? balanceUsd : 0,
        status: p.isBlocked ? "Blocked" : "Active",
        initials,
        isBlocked: p.isBlocked,
        masterAgentName: (_p_masterAgentName = p.masterAgentName) !== null && _p_masterAgentName !== void 0 ? _p_masterAgentName : null,
        subAgentName: (_p_subAgentName = p.subAgentName) !== null && _p_subAgentName !== void 0 ? _p_subAgentName : null
    };
}
function formatRegistered(iso) {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "—";
    return d.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/hooks/useServerInfiniteList.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useServerInfiniteList",
    ()=>useServerInfiniteList
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
function useServerInfiniteList(options) {
    _s();
    const { pageItems, total = 0, page, setPage, filterKey, isFetching } = options;
    const [rows, setRows] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const filterRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(filterKey);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useServerInfiniteList.useEffect": ()=>{
            if (filterRef.current === filterKey) return;
            filterRef.current = filterKey;
            setRows([]);
            setPage(1);
        }
    }["useServerInfiniteList.useEffect"], [
        filterKey,
        setPage
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useServerInfiniteList.useEffect": ()=>{
            if (!pageItems) return;
            setRows({
                "useServerInfiniteList.useEffect": (prev)=>{
                    if (page === 1) return pageItems;
                    const seen = new Set(prev.map({
                        "useServerInfiniteList.useEffect": (r)=>r.id
                    }["useServerInfiniteList.useEffect"]));
                    return [
                        ...prev,
                        ...pageItems.filter({
                            "useServerInfiniteList.useEffect": (r)=>!seen.has(r.id)
                        }["useServerInfiniteList.useEffect"])
                    ];
                }
            }["useServerInfiniteList.useEffect"]);
        }
    }["useServerInfiniteList.useEffect"], [
        pageItems,
        page
    ]);
    const hasMore = rows.length < total;
    const loadMore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useServerInfiniteList.useCallback[loadMore]": ()=>{
            if (isFetching || !hasMore) return;
            setPage({
                "useServerInfiniteList.useCallback[loadMore]": (p)=>p + 1
            }["useServerInfiniteList.useCallback[loadMore]"]);
        }
    }["useServerInfiniteList.useCallback[loadMore]"], [
        hasMore,
        isFetching,
        setPage
    ]);
    const replaceRow = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useServerInfiniteList.useCallback[replaceRow]": (id, next)=>{
            setRows({
                "useServerInfiniteList.useCallback[replaceRow]": (prev)=>{
                    if (next == null) return prev.filter({
                        "useServerInfiniteList.useCallback[replaceRow]": (r)=>r.id !== id
                    }["useServerInfiniteList.useCallback[replaceRow]"]);
                    const idx = prev.findIndex({
                        "useServerInfiniteList.useCallback[replaceRow].idx": (r)=>r.id === id
                    }["useServerInfiniteList.useCallback[replaceRow].idx"]);
                    if (idx < 0) return prev;
                    const copy = prev.slice();
                    copy[idx] = next;
                    return copy;
                }
            }["useServerInfiniteList.useCallback[replaceRow]"]);
        }
    }["useServerInfiniteList.useCallback[replaceRow]"], []);
    return {
        rows,
        total,
        hasMore,
        loadMore,
        replaceRow,
        setRows
    };
}
_s(useServerInfiniteList, "T90Jdi2R/ynryZO8WT/IpZCT7Uw=");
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
                            masterAgentId: params === null || params === void 0 ? void 0 : params.masterAgentId,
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
"[project]/src/store/api/agentsApi.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "agentsApi",
    ()=>agentsApi,
    "useActivateMasterAgentMutation",
    ()=>useActivateMasterAgentMutation,
    "useAdjustMasterAgentBalanceMutation",
    ()=>useAdjustMasterAgentBalanceMutation,
    "useApproveMasterBalanceRequestMutation",
    ()=>useApproveMasterBalanceRequestMutation,
    "useCreateMasterAgentMutation",
    ()=>useCreateMasterAgentMutation,
    "useDeactivateMasterAgentMutation",
    ()=>useDeactivateMasterAgentMutation,
    "useGetMasterAgentsQuery",
    ()=>useGetMasterAgentsQuery,
    "useGetMasterBalanceRequestsQuery",
    ()=>useGetMasterBalanceRequestsQuery,
    "useGetSubAgentsQuery",
    ()=>useGetSubAgentsQuery,
    "useRejectMasterBalanceRequestMutation",
    ()=>useRejectMasterBalanceRequestMutation,
    "useUpdateMasterAgentMutation",
    ()=>useUpdateMasterAgentMutation
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/baseApi.ts [app-client] (ecmascript)");
;
const agentsApi = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$baseApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["baseApi"].injectEndpoints({
    endpoints: (build)=>({
            getMasterAgents: build.query({
                query: (params)=>{
                    var _params_page, _params_limit;
                    return {
                        url: "/admin/agents",
                        params: {
                            search: (params === null || params === void 0 ? void 0 : params.search) || undefined,
                            active: params === null || params === void 0 ? void 0 : params.active,
                            page: (_params_page = params === null || params === void 0 ? void 0 : params.page) !== null && _params_page !== void 0 ? _params_page : 1,
                            limit: (_params_limit = params === null || params === void 0 ? void 0 : params.limit) !== null && _params_limit !== void 0 ? _params_limit : 100
                        }
                    };
                },
                providesTags: [
                    "Agents"
                ]
            }),
            getSubAgents: build.query({
                query: ()=>"/admin/agents/subs",
                providesTags: [
                    "Agents"
                ]
            }),
            createMasterAgent: build.mutation({
                query: (body)=>({
                        url: "/admin/agents",
                        method: "POST",
                        body
                    }),
                invalidatesTags: [
                    "Agents"
                ]
            }),
            updateMasterAgent: build.mutation({
                query: (param)=>{
                    let { id, body } = param;
                    return {
                        url: "/admin/agents/".concat(id),
                        method: "PATCH",
                        body
                    };
                },
                invalidatesTags: [
                    "Agents"
                ]
            }),
            adjustMasterAgentBalance: build.mutation({
                query: (param)=>{
                    let { id, ...body } = param;
                    return {
                        url: "/admin/agents/".concat(id, "/adjust-balance"),
                        method: "POST",
                        body
                    };
                },
                invalidatesTags: [
                    "Agents",
                    "AgentBalanceRequests"
                ]
            }),
            getMasterBalanceRequests: build.query({
                query: (params)=>{
                    var _params_page, _params_limit;
                    return {
                        url: "/admin/agents/balance-requests",
                        params: {
                            status: (params === null || params === void 0 ? void 0 : params.status) || undefined,
                            page: (_params_page = params === null || params === void 0 ? void 0 : params.page) !== null && _params_page !== void 0 ? _params_page : 1,
                            limit: (_params_limit = params === null || params === void 0 ? void 0 : params.limit) !== null && _params_limit !== void 0 ? _params_limit : 20
                        }
                    };
                },
                providesTags: [
                    "AgentBalanceRequests"
                ]
            }),
            approveMasterBalanceRequest: build.mutation({
                query: (param)=>{
                    let { id, note } = param;
                    return {
                        url: "/admin/agents/balance-requests/".concat(id, "/approve"),
                        method: "POST",
                        body: {
                            note
                        }
                    };
                },
                invalidatesTags: [
                    "AgentBalanceRequests",
                    "Agents"
                ]
            }),
            rejectMasterBalanceRequest: build.mutation({
                query: (param)=>{
                    let { id, note } = param;
                    return {
                        url: "/admin/agents/balance-requests/".concat(id, "/reject"),
                        method: "POST",
                        body: {
                            note
                        }
                    };
                },
                invalidatesTags: [
                    "AgentBalanceRequests"
                ]
            }),
            activateMasterAgent: build.mutation({
                query: (id)=>({
                        url: "/admin/agents/".concat(id, "/activate"),
                        method: "PATCH"
                    }),
                invalidatesTags: [
                    "Agents"
                ]
            }),
            deactivateMasterAgent: build.mutation({
                query: (id)=>({
                        url: "/admin/agents/".concat(id, "/deactivate"),
                        method: "PATCH"
                    }),
                invalidatesTags: [
                    "Agents"
                ]
            })
        })
});
const { useGetMasterAgentsQuery, useGetSubAgentsQuery, useCreateMasterAgentMutation, useUpdateMasterAgentMutation, useAdjustMasterAgentBalanceMutation, useGetMasterBalanceRequestsQuery, useApproveMasterBalanceRequestMutation, useRejectMasterBalanceRequestMutation, useActivateMasterAgentMutation, useDeactivateMasterAgentMutation } = agentsApi;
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
"[project]/src/app/(ops)/players/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PlayersPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$players$2f$PlayersToolbar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/players/PlayersToolbar.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$players$2f$PlayersTable$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/players/PlayersTable.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$players$2f$AdjustBalanceModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/players/AdjustBalanceModal.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$players$2f$PlayerFormModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/players/PlayerFormModal.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$players$2f$players$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/players/players-data.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useServerInfiniteList$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/hooks/useServerInfiniteList.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$extractApiError$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/extractApiError.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$playersApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/playersApi.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$agentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/store/api/agentsApi.ts [app-client] (ecmascript)");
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
;
;
;
;
;
function PlayersPage() {
    _s();
    const dispatch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppDispatch"])();
    const store = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppStore"])();
    const [query, setQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [debouncedQuery, setDebouncedQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [statusFilter, setStatusFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("all");
    const [masterAgentId, setMasterAgentId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [page, setPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const [limit, setLimit] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(20);
    const [busyId, setBusyId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [adjustTarget, setAdjustTarget] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [formMode, setFormMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [editTarget, setEditTarget] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [actionError, setActionError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PlayersPage.useEffect": ()=>{
            const id = window.setTimeout({
                "PlayersPage.useEffect.id": ()=>{
                    setDebouncedQuery(query.trim());
                }
            }["PlayersPage.useEffect.id"], 300);
            return ({
                "PlayersPage.useEffect": ()=>window.clearTimeout(id)
            })["PlayersPage.useEffect"];
        }
    }["PlayersPage.useEffect"], [
        query
    ]);
    const blockedParam = statusFilter === "Blocked" ? "true" : statusFilter === "Active" ? "false" : undefined;
    const filterKey = "".concat(debouncedQuery, "|").concat(statusFilter, "|").concat(masterAgentId !== null && masterAgentId !== void 0 ? masterAgentId : "", "|").concat(limit);
    const listArgs = {
        search: debouncedQuery || undefined,
        blocked: blockedParam,
        masterAgentId: masterAgentId !== null && masterAgentId !== void 0 ? masterAgentId : undefined,
        page,
        limit
    };
    const { data, isFetching, isLoading, isError, error, refetch } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$playersApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetAdminPlayersQuery"])(listArgs, {
        refetchOnMountOrArgChange: true
    });
    const { data: agentsData, isLoading: agentsLoading } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$agentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetMasterAgentsQuery"])();
    const { data: rateData } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetAdminRateQuery"])();
    const mmkPerUsd = Number((rateData === null || rateData === void 0 ? void 0 : rateData.mmkPerUsd) || 4500);
    const [blockPlayer] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$playersApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBlockPlayerMutation"])();
    const [unblockPlayer] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$playersApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUnblockPlayerMutation"])();
    const [adjustBalance, { isLoading: adjusting }] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$playersApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAdjustPlayerBalanceMutation"])();
    const [createPlayer, { isLoading: creating }] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$playersApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCreatePlayerMutation"])();
    const [updatePlayer, { isLoading: updating }] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$playersApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUpdatePlayerMutation"])();
    const [deletePlayer] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$playersApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDeletePlayerMutation"])();
    const pageItems = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "PlayersPage.useMemo[pageItems]": ()=>{
            var _data_items;
            return ((_data_items = data === null || data === void 0 ? void 0 : data.items) !== null && _data_items !== void 0 ? _data_items : []).map(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$players$2f$players$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mapAdminPlayerToRow"]);
        }
    }["PlayersPage.useMemo[pageItems]"], [
        data
    ]);
    const { rows: players, total, hasMore, loadMore, setRows } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useServerInfiniteList$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useServerInfiniteList"])({
        pageItems,
        total: data === null || data === void 0 ? void 0 : data.total,
        page,
        setPage,
        filterKey,
        isFetching
    });
    const onToggleBlock = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "PlayersPage.useCallback[onToggleBlock]": async (id, currentlyBlocked)=>{
            setActionError(null);
            setBusyId(id);
            const nextBlocked = !currentlyBlocked;
            const patches = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$playersApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setPlayerBlockedInCache"])(dispatch, store.getState(), id, nextBlocked);
            setRows({
                "PlayersPage.useCallback[onToggleBlock]": (prev)=>{
                    const hide = statusFilter === "Active" && nextBlocked || statusFilter === "Blocked" && !nextBlocked;
                    if (hide) return prev.filter({
                        "PlayersPage.useCallback[onToggleBlock]": (p)=>p.id !== id
                    }["PlayersPage.useCallback[onToggleBlock]"]);
                    return prev.map({
                        "PlayersPage.useCallback[onToggleBlock]": (p)=>p.id === id ? {
                                ...p,
                                isBlocked: nextBlocked,
                                status: nextBlocked ? "Blocked" : "Active"
                            } : p
                    }["PlayersPage.useCallback[onToggleBlock]"]);
                }
            }["PlayersPage.useCallback[onToggleBlock]"]);
            try {
                if (currentlyBlocked) {
                    await unblockPlayer({
                        id
                    }).unwrap();
                } else {
                    await blockPlayer({
                        id
                    }).unwrap();
                }
            } catch (err) {
                patches.forEach({
                    "PlayersPage.useCallback[onToggleBlock]": (patch)=>patch.undo()
                }["PlayersPage.useCallback[onToggleBlock]"]);
                setActionError((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$extractApiError$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["extractApiError"])(err, "Could not update player."));
                void refetch();
                setPage(1);
            } finally{
                setBusyId(null);
            }
        }
    }["PlayersPage.useCallback[onToggleBlock]"], [
        blockPlayer,
        dispatch,
        refetch,
        setRows,
        statusFilter,
        store,
        unblockPlayer
    ]);
    const onAdjust = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "PlayersPage.useCallback[onAdjust]": (player)=>{
            setAdjustTarget(player);
        }
    }["PlayersPage.useCallback[onAdjust]"], []);
    const onEdit = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "PlayersPage.useCallback[onEdit]": (player)=>{
            setEditTarget(player);
            setFormMode("edit");
        }
    }["PlayersPage.useCallback[onEdit]"], []);
    async function onAdjustSubmit(input) {
        if (!adjustTarget) return;
        setActionError(null);
        try {
            const result = await adjustBalance({
                id: adjustTarget.id,
                direction: input.direction,
                amount: input.amount,
                note: input.note
            }).unwrap();
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$playersApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setPlayerBalanceInCache"])(dispatch, store.getState(), adjustTarget.id, result.balance);
            const nextUsd = Number(result.balance.realBalance);
            setRows((prev)=>prev.map((p)=>p.id === adjustTarget.id ? {
                        ...p,
                        balanceUsd: Number.isFinite(nextUsd) ? nextUsd : p.balanceUsd
                    } : p));
        } catch (err) {
            setActionError((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$extractApiError$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["extractApiError"])(err, "Adjust balance failed."));
            throw err;
        }
    }
    async function onFormSubmit(values) {
        setActionError(null);
        if (formMode === "create") {
            await createPlayer({
                username: values.username,
                nickname: values.nickname,
                password: values.password,
                country: values.country
            }).unwrap();
            setPage(1);
            void refetch();
            return;
        }
        if (formMode === "edit" && editTarget) {
            var _values_country;
            const updated = await updatePlayer({
                id: editTarget.id,
                body: {
                    nickname: values.nickname,
                    password: values.password,
                    country: (_values_country = values.country) !== null && _values_country !== void 0 ? _values_country : null
                }
            }).unwrap();
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$playersApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["replacePlayerInCache"])(dispatch, store.getState(), updated);
            const mapped = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$players$2f$players$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mapAdminPlayerToRow"])(updated);
            setRows((prev)=>prev.map((p)=>p.id === mapped.id ? mapped : p));
        }
    }
    const onDelete = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "PlayersPage.useCallback[onDelete]": async (player)=>{
            const ok = window.confirm('Delete player "'.concat(player.username, '"?\nOnly allowed if they have no bet/win or payment history.'));
            if (!ok) return;
            setActionError(null);
            setBusyId(player.id);
            const patches = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$playersApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["removePlayerFromCache"])(dispatch, store.getState(), player.id);
            setRows({
                "PlayersPage.useCallback[onDelete]": (prev)=>prev.filter({
                        "PlayersPage.useCallback[onDelete]": (p)=>p.id !== player.id
                    }["PlayersPage.useCallback[onDelete]"])
            }["PlayersPage.useCallback[onDelete]"]);
            try {
                await deletePlayer({
                    id: player.id
                }).unwrap();
            } catch (err) {
                patches.forEach({
                    "PlayersPage.useCallback[onDelete]": (patch)=>patch.undo()
                }["PlayersPage.useCallback[onDelete]"]);
                setActionError((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$extractApiError$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["extractApiError"])(err, "Could not delete player."));
                void refetch();
                setPage(1);
            } finally{
                setBusyId(null);
            }
        }
    }["PlayersPage.useCallback[onDelete]"], [
        deletePlayer,
        dispatch,
        refetch,
        setRows,
        store
    ]);
    var _agentsData_items, _editTarget_id;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col gap-5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "font-[family-name:var(--font-cinzel)] text-[1.75rem] font-semibold tracking-[0.14em] text-[#e8c547]",
                        children: "PLAYERS"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/players/page.tsx",
                        lineNumber: 261,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-2 h-px max-w-[140px] bg-gradient-to-r from-[#d4af37] via-[#d4af37]/70 to-transparent"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/players/page.tsx",
                        lineNumber: 264,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-2 text-sm text-[#9a9280]",
                        children: [
                            "Live list from API",
                            typeof (data === null || data === void 0 ? void 0 : data.total) === "number" ? " · ".concat(data.total, " total") : "",
                            isFetching ? " · refreshing…" : ""
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(ops)/players/page.tsx",
                        lineNumber: 265,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(ops)/players/page.tsx",
                lineNumber: 260,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$players$2f$PlayersToolbar$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PlayersToolbar"], {
                query: query,
                onQueryChange: setQuery,
                statusFilter: statusFilter,
                onStatusFilterChange: setStatusFilter,
                masterAgents: (_agentsData_items = agentsData === null || agentsData === void 0 ? void 0 : agentsData.items) !== null && _agentsData_items !== void 0 ? _agentsData_items : [],
                masterAgentId: masterAgentId,
                onMasterAgentChange: setMasterAgentId,
                agentsLoading: agentsLoading,
                onCreate: ()=>{
                    setEditTarget(null);
                    setFormMode("create");
                }
            }, void 0, false, {
                fileName: "[project]/src/app/(ops)/players/page.tsx",
                lineNumber: 272,
                columnNumber: 7
            }, this),
            actionError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "rounded-lg border border-[#e74c3c]/40 bg-[rgba(120,30,30,0.25)] px-3 py-2 text-sm text-[#ff8f8f]",
                children: actionError
            }, void 0, false, {
                fileName: "[project]/src/app/(ops)/players/page.tsx",
                lineNumber: 288,
                columnNumber: 9
            }, this) : null,
            isError && players.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "rounded-xl border border-[#e74c3c]/40 bg-[rgba(120,30,30,0.2)] px-4 py-6 text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm text-[#ff8f8f]",
                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$extractApiError$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["extractApiError"])(error, "Could not load players.")
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/players/page.tsx",
                        lineNumber: 295,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>refetch(),
                        className: "mt-3 rounded-md border border-[#d4af37]/50 px-3 py-1.5 text-xs font-semibold text-[#e8c547]",
                        children: "Retry"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(ops)/players/page.tsx",
                        lineNumber: 298,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(ops)/players/page.tsx",
                lineNumber: 294,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$players$2f$PlayersTable$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PlayersTable"], {
                players: players,
                mmkPerUsd: mmkPerUsd,
                loading: isLoading && players.length === 0,
                loadingMore: isFetching && page > 1,
                busyId: busyId,
                page: page,
                limit: limit,
                total: total,
                hasMore: hasMore,
                onPageChange: setPage,
                onLimitChange: (next)=>{
                    setLimit(next);
                    setPage(1);
                },
                onLoadMore: loadMore,
                onToggleBlock: onToggleBlock,
                onAdjust: onAdjust,
                onEdit: onEdit,
                onDelete: onDelete
            }, void 0, false, {
                fileName: "[project]/src/app/(ops)/players/page.tsx",
                lineNumber: 307,
                columnNumber: 9
            }, this),
            adjustTarget ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$players$2f$AdjustBalanceModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AdjustBalanceModal"], {
                player: adjustTarget,
                mmkPerUsd: mmkPerUsd,
                busy: adjusting,
                onClose: ()=>setAdjustTarget(null),
                onSubmit: onAdjustSubmit
            }, void 0, false, {
                fileName: "[project]/src/app/(ops)/players/page.tsx",
                lineNumber: 331,
                columnNumber: 9
            }, this) : null,
            formMode ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$players$2f$PlayerFormModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PlayerFormModal"], {
                mode: formMode,
                player: editTarget,
                busy: creating || updating,
                onClose: ()=>{
                    setFormMode(null);
                    setEditTarget(null);
                },
                onSubmit: onFormSubmit
            }, "".concat(formMode, "-").concat((_editTarget_id = editTarget === null || editTarget === void 0 ? void 0 : editTarget.id) !== null && _editTarget_id !== void 0 ? _editTarget_id : "new"), false, {
                fileName: "[project]/src/app/(ops)/players/page.tsx",
                lineNumber: 341,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/(ops)/players/page.tsx",
        lineNumber: 259,
        columnNumber: 5
    }, this);
}
_s(PlayersPage, "zRHKruRyGPBaReHE1HE8jCULFpk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppDispatch"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$playersApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetAdminPlayersQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$agentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetMasterAgentsQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$paymentsApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGetAdminRateQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$playersApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useBlockPlayerMutation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$playersApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUnblockPlayerMutation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$playersApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAdjustPlayerBalanceMutation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$playersApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCreatePlayerMutation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$playersApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useUpdatePlayerMutation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$store$2f$api$2f$playersApi$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDeletePlayerMutation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$hooks$2f$useServerInfiniteList$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useServerInfiniteList"]
    ];
});
_c = PlayersPage;
var _c;
__turbopack_context__.k.register(_c, "PlayersPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_c24d5b78._.js.map