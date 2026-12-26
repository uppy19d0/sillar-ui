import "react";
import { Badge as e } from "./badge.js";
import { cn as t } from "./utils.js";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
// src/calculator-shell.tsx
function i({ className: i, eyebrow: a, title: o, description: s, badge: c, badgeVariant: l = "secondary", actions: u, aside: d, footer: f, width: p = "default", children: m, ...h }) {
	return /* @__PURE__ */ r("section", {
		"data-slot": "calculator-shell",
		"data-width": p,
		className: t("slr-calculator-shell", i),
		...h,
		children: [
			/* @__PURE__ */ r("div", {
				className: "slr-calculator-shell__header",
				children: [/* @__PURE__ */ r("div", {
					className: "slr-calculator-shell__intro",
					children: [
						a ? /* @__PURE__ */ n("p", {
							className: "slr-calculator-shell__eyebrow",
							children: a
						}) : null,
						/* @__PURE__ */ r("div", {
							className: "slr-calculator-shell__title-row",
							children: [/* @__PURE__ */ n("h2", {
								className: "slr-calculator-shell__title",
								children: o
							}), c ? /* @__PURE__ */ n(e, {
								variant: l,
								children: c
							}) : null]
						}),
						s ? /* @__PURE__ */ n("p", {
							className: "slr-calculator-shell__description",
							children: s
						}) : null
					]
				}), u ? /* @__PURE__ */ n("div", {
					className: "slr-calculator-shell__actions",
					children: u
				}) : null]
			}),
			/* @__PURE__ */ r("div", {
				className: "slr-calculator-shell__layout",
				"data-has-aside": !!d || void 0,
				children: [/* @__PURE__ */ n("div", {
					className: "slr-calculator-shell__main",
					children: m
				}), d ? /* @__PURE__ */ n("aside", {
					className: "slr-calculator-shell__aside",
					children: d
				}) : null]
			}),
			f ? /* @__PURE__ */ n("div", {
				className: "slr-calculator-shell__footer",
				children: f
			}) : null
		]
	});
}
function a({ className: e, title: i, description: a, actions: o, children: s, ...c }) {
	return /* @__PURE__ */ r("div", {
		"data-slot": "calculator-panel",
		className: t("slr-calculator-panel", e),
		...c,
		children: [i || a || o ? /* @__PURE__ */ r("div", {
			className: "slr-calculator-panel__header",
			children: [/* @__PURE__ */ r("div", {
				className: "slr-calculator-panel__intro",
				children: [i ? /* @__PURE__ */ n("h3", {
					className: "slr-calculator-panel__title",
					children: i
				}) : null, a ? /* @__PURE__ */ n("p", {
					className: "slr-calculator-panel__description",
					children: a
				}) : null]
			}), o ? /* @__PURE__ */ n("div", {
				className: "slr-calculator-panel__actions",
				children: o
			}) : null]
		}) : null, /* @__PURE__ */ n("div", {
			className: "slr-calculator-panel__content",
			children: s
		})]
	});
}
export { a as CalculatorPanel, i as CalculatorShell };

//# sourceMappingURL=calculator-shell.js.map