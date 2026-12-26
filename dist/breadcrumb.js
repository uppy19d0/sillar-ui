import * as e from "react";
import { Slot as t } from "./slot.js";
import { useLocale as n } from "./locale.js";
import { cn as r } from "./utils.js";
import { jsx as i } from "react/jsx-runtime";
// src/breadcrumb.tsx
var a = e.forwardRef(({ className: e, "aria-label": t, ...a }, o) => {
	let { messages: s } = n();
	return /* @__PURE__ */ i("nav", {
		...a,
		ref: o,
		"aria-label": t ?? s.breadcrumb,
		"data-slot": "breadcrumb",
		className: r("slr-breadcrumb", e)
	});
});
a.displayName = "Breadcrumb";
var o = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ i("ol", {
	...t,
	ref: n,
	"data-slot": "breadcrumb-list",
	className: r("slr-breadcrumb__list", e)
}));
o.displayName = "BreadcrumbList";
var s = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ i("li", {
	...t,
	ref: n,
	"data-slot": "breadcrumb-item",
	className: r("slr-breadcrumb__item", e)
}));
s.displayName = "BreadcrumbItem";
var c = e.forwardRef(({ asChild: e = !1, className: n, ...a }, o) => /* @__PURE__ */ i(e ? t : "a", {
	...a,
	ref: o,
	"data-slot": "breadcrumb-link",
	className: r("slr-breadcrumb__link", n)
}));
c.displayName = "BreadcrumbLink";
var l = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ i("span", {
	...t,
	ref: n,
	"aria-current": "page",
	"data-slot": "breadcrumb-page",
	className: r("slr-breadcrumb__page", e)
}));
l.displayName = "BreadcrumbPage";
var u = e.forwardRef(({ className: e, children: t, ...n }, a) => /* @__PURE__ */ i("li", {
	...n,
	ref: a,
	role: "presentation",
	"aria-hidden": "true",
	"data-slot": "breadcrumb-separator",
	className: r("slr-breadcrumb__separator", e),
	children: t ?? /* @__PURE__ */ i("svg", {
		width: "14",
		height: "14",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		focusable: "false",
		children: /* @__PURE__ */ i("path", { d: "m9 18 6-6-6-6" })
	})
}));
u.displayName = "BreadcrumbSeparator";
export { a as Breadcrumb, s as BreadcrumbItem, c as BreadcrumbLink, o as BreadcrumbList, l as BreadcrumbPage, u as BreadcrumbSeparator };

//# sourceMappingURL=breadcrumb.js.map