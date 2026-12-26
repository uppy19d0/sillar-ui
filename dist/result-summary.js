import "react";
import { Badge as e } from "./badge.js";
import { cn as t } from "./utils.js";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
// src/result-summary.tsx
function i({ className: i, eyebrow: o, title: s, value: c, description: l, badge: u, badgeVariant: d = "secondary", tone: f = "brand", items: p, actions: m, children: h, ...g }) {
	return /* @__PURE__ */ r("section", {
		"data-slot": "result-summary",
		"data-tone": f,
		className: t("slr-result-summary", i),
		...g,
		children: [
			/* @__PURE__ */ r("div", {
				className: "slr-result-summary__header",
				children: [/* @__PURE__ */ r("div", {
					className: "slr-result-summary__intro",
					children: [
						o ? /* @__PURE__ */ n("p", {
							className: "slr-result-summary__eyebrow",
							children: o
						}) : null,
						/* @__PURE__ */ r("div", {
							className: "slr-result-summary__title-row",
							children: [/* @__PURE__ */ n("h3", {
								className: "slr-result-summary__title",
								children: s
							}), u ? /* @__PURE__ */ n(e, {
								variant: d,
								children: u
							}) : null]
						}),
						/* @__PURE__ */ n("p", {
							className: "slr-result-summary__value",
							children: c
						}),
						l ? /* @__PURE__ */ n("p", {
							className: "slr-result-summary__description",
							children: l
						}) : null
					]
				}), m ? /* @__PURE__ */ n("div", {
					className: "slr-result-summary__actions",
					children: m
				}) : null]
			}),
			p != null && p.length ? /* @__PURE__ */ n(a, { items: p }) : null,
			h
		]
	});
}
function a({ className: e, items: i, ...a }) {
	return /* @__PURE__ */ n("dl", {
		"data-slot": "breakdown-list",
		className: t("slr-breakdown-list", e),
		...a,
		children: i.map((e, t) => /* @__PURE__ */ r("div", {
			className: "slr-breakdown-list__item",
			"data-tone": e.tone ?? "neutral",
			children: [/* @__PURE__ */ r("dt", {
				className: "slr-breakdown-list__label",
				children: [e.label, e.description ? /* @__PURE__ */ n("span", { children: e.description }) : null]
			}), /* @__PURE__ */ n("dd", {
				className: "slr-breakdown-list__value",
				children: e.value
			})]
		}, `${String(e.label)}-${t}`))
	});
}
export { a as BreakdownList, i as ResultSummary };

//# sourceMappingURL=result-summary.js.map