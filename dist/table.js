import * as e from "react";
import { cn as t } from "./utils.js";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
// src/table.tsx
var i = e.forwardRef(({ label: e, "aria-labelledby": r, density: i = "comfortable", striped: a = !1, stickyHeader: o = !1, className: s, containerClassName: c, ...l }, u) => {
	let d = !!(e || r);
	return /* @__PURE__ */ n("div", {
		"data-slot": "table-container",
		className: t("slr-table__container", c),
		...d ? {
			role: "region",
			tabIndex: 0,
			"aria-label": e,
			"aria-labelledby": e ? void 0 : r
		} : {},
		children: /* @__PURE__ */ n("table", {
			...l,
			ref: u,
			"data-slot": "table",
			"data-density": i,
			"data-striped": a ? "" : void 0,
			"data-sticky-header": o ? "" : void 0,
			className: t("slr-table", s)
		})
	});
});
i.displayName = "Table";
var a = e.forwardRef(({ className: e, ...r }, i) => /* @__PURE__ */ n("caption", {
	...r,
	ref: i,
	"data-slot": "table-caption",
	className: t("slr-table__caption", e)
}));
a.displayName = "TableCaption";
var o = e.forwardRef(({ className: e, ...r }, i) => /* @__PURE__ */ n("thead", {
	...r,
	ref: i,
	"data-slot": "table-header",
	className: t("slr-table__header", e)
}));
o.displayName = "TableHeader";
var s = e.forwardRef(({ className: e, ...r }, i) => /* @__PURE__ */ n("tbody", {
	...r,
	ref: i,
	"data-slot": "table-body",
	className: t("slr-table__body", e)
}));
s.displayName = "TableBody";
var c = e.forwardRef(({ className: e, ...r }, i) => /* @__PURE__ */ n("tfoot", {
	...r,
	ref: i,
	"data-slot": "table-footer",
	className: t("slr-table__footer", e)
}));
c.displayName = "TableFooter";
var l = e.forwardRef(({ selected: e = !1, className: r, ...i }, a) => /* @__PURE__ */ n("tr", {
	...i,
	ref: a,
	"data-slot": "table-row",
	"data-state": e ? "selected" : void 0,
	"aria-selected": e || void 0,
	className: t("slr-table__row", r)
}));
l.displayName = "TableRow";
var u = {
	ascending: "↑",
	descending: "↓",
	none: "↕"
}, d = e.forwardRef(({ sort: e, onSort: i, align: a = "start", scope: o = "col", className: s, children: c, ...l }, d) => /* @__PURE__ */ n("th", {
	...l,
	ref: d,
	scope: o,
	"aria-sort": e,
	"data-slot": "table-head",
	"data-align": a,
	className: t("slr-table__head", s),
	children: i ? /* @__PURE__ */ r("button", {
		type: "button",
		className: "slr-table__sort",
		onClick: i,
		children: [c, /* @__PURE__ */ n("span", {
			"aria-hidden": "true",
			className: "slr-table__sort-icon",
			"data-sort": e ?? "none",
			children: u[e ?? "none"]
		})]
	}) : c
}));
d.displayName = "TableHead";
var f = e.forwardRef(({ align: e, numeric: r = !1, className: i, ...a }, o) => /* @__PURE__ */ n("td", {
	...a,
	ref: o,
	"data-slot": "table-cell",
	"data-align": e ?? (r ? "end" : "start"),
	"data-numeric": r ? "" : void 0,
	className: t("slr-table__cell", i)
}));
f.displayName = "TableCell";
export { i as Table, s as TableBody, a as TableCaption, f as TableCell, c as TableFooter, d as TableHead, o as TableHeader, l as TableRow };

//# sourceMappingURL=table.js.map