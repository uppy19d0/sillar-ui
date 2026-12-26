import * as e from "react";
import { n } from "./internal-DZrwZgYf.js";
import { useLocale as t } from "./locale.js";
import { cn as r } from "./utils.js";
import { Fragment as i, jsx as a, jsxs as o } from "react/jsx-runtime";
// src/pagination.tsx
var s = (e, n) => Array.from({ length: Math.max(0, n - e + 1) }, (n, t) => e + t), c = (e, n, t) => Number.isFinite(e) ? Math.max(t, Math.floor(e)) : n;
function l({ page: e, pageCount: n, siblingCount: t = 1, boundaryCount: r = 1 }) {
	let i = c(n, 0, 0), a = c(t, 1, 0), o = c(r, 1, 0);
	if (i === 0) return [];
	let l = Math.min(Math.max(c(e, 1, 1), 1), i);
	if (i <= a * 2 + 3 + o * 2) return s(1, i);
	let u = s(1, o), d = s(i - o + 1, i), f = Math.max(Math.min(l - a, i - o - a * 2 - 1), o + 2), p = Math.min(Math.max(l + a, o + a * 2 + 2), d.length > 0 ? d[0] - 2 : i - 1);
	return [
		...u,
		...f > o + 2 ? ["ellipsis-start"] : o + 1 < i - o ? [o + 1] : [],
		...s(f, p),
		...p < i - o - 1 ? ["ellipsis-end"] : i - o > o ? [i - o] : [],
		...d
	];
}
var u = e.forwardRef(({ page: e, defaultPage: s = 1, pageCount: u, onPageChange: d, siblingCount: f, boundaryCount: p, labels: m, getHref: h, disabled: g = !1, className: _, ...v }, y) => {
	let [b, x] = n({
		value: e,
		defaultValue: s,
		onChange: d
	}), { messages: S } = t(), C = {
		navigation: S.pagination,
		previous: S.previous,
		next: S.next,
		page: S.page,
		...m
	}, w = c(u, 0, 0), T = w === 0 ? 0 : Math.min(Math.max(c(b, 1, 1), 1), w);
	if (w <= 1) return null;
	let E = (e) => (n) => {
		let t = n.metaKey || n.ctrlKey || n.shiftKey || n.altKey || n.button !== 0;
		g || e === T ? n.preventDefault() : h && t || (n.preventDefault(), x(e));
	}, D = (e, n, t, i = !1, o = !1) => {
		let s = r("slr-pagination__link", i && "slr-pagination__link--active"), c = g || o;
		return h && !c ? /* @__PURE__ */ a("a", {
			href: h(e),
			"aria-label": n,
			"aria-current": i ? "page" : void 0,
			className: s,
			"data-active": i ? "" : void 0,
			onClick: E(e),
			children: t
		}) : /* @__PURE__ */ a("button", {
			type: "button",
			"aria-label": n,
			"aria-current": i ? "page" : void 0,
			disabled: c,
			className: s,
			"data-active": i ? "" : void 0,
			onClick: E(e),
			children: t
		});
	};
	return /* @__PURE__ */ a("nav", {
		...v,
		ref: y,
		"aria-label": v["aria-label"] ?? C.navigation,
		"data-slot": "pagination",
		className: r("slr-pagination", _),
		children: /* @__PURE__ */ o("ul", {
			className: "slr-pagination__list",
			children: [
				/* @__PURE__ */ a("li", { children: D(T - 1, C.previous, /* @__PURE__ */ o(i, { children: [/* @__PURE__ */ a("span", {
					"aria-hidden": "true",
					children: "‹"
				}), /* @__PURE__ */ a("span", {
					className: "slr-pagination__label",
					children: C.previous
				})] }), !1, T <= 1) }),
				l({
					page: T,
					pageCount: w,
					siblingCount: f,
					boundaryCount: p
				}).map((e) => typeof e == "number" ? /* @__PURE__ */ a("li", { children: D(e, C.page(e), e, e === T) }, e) : /* @__PURE__ */ a("li", {
					className: "slr-pagination__ellipsis",
					"aria-hidden": "true",
					children: "…"
				}, e)),
				/* @__PURE__ */ a("li", { children: D(T + 1, C.next, /* @__PURE__ */ o(i, { children: [/* @__PURE__ */ a("span", {
					className: "slr-pagination__label",
					children: C.next
				}), /* @__PURE__ */ a("span", {
					"aria-hidden": "true",
					children: "›"
				})] }), !1, T >= w) })
			]
		})
	});
});
u.displayName = "Pagination";
export { u as Pagination, l as getPaginationRange };

//# sourceMappingURL=pagination.js.map