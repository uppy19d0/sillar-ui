import "react";
import { Button as e } from "./button.js";
import { Skeleton as t } from "./progress.js";
import { useLocale as n } from "./locale.js";
import { cn as r } from "./utils.js";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
// src/empty-state.tsx
function o({ className: t, icon: n, title: o, description: s, actions: c, children: l, ...u }) {
	return /* @__PURE__ */ a("div", {
		"data-slot": "empty-state",
		className: r("slr-empty-state", t),
		...u,
		children: [
			n ? /* @__PURE__ */ i("div", {
				className: "slr-empty-state__icon",
				"aria-hidden": "true",
				children: n
			}) : null,
			/* @__PURE__ */ a("div", {
				className: "slr-empty-state__body",
				children: [/* @__PURE__ */ i("h3", {
					className: "slr-empty-state__title",
					children: o
				}), s ? /* @__PURE__ */ i("p", {
					className: "slr-empty-state__description",
					children: s
				}) : null]
			}),
			l,
			c != null && c.length ? /* @__PURE__ */ i("div", {
				className: "slr-empty-state__actions",
				children: c.map((t, n) => t.href ? /* @__PURE__ */ i(e, {
					asChild: !0,
					variant: t.variant ?? "default",
					children: /* @__PURE__ */ i("a", {
						href: t.href,
						children: t.label
					})
				}, `${String(t.label)}-${n}`) : /* @__PURE__ */ i(e, {
					variant: t.variant ?? (n === 0 ? "default" : "outline"),
					onClick: t.onClick,
					children: t.label
				}, `${String(t.label)}-${n}`))
			}) : null
		]
	});
}
function s({ actions: e, retryLabel: t, onRetry: r, ...a }) {
	let { messages: s } = n(), c = r ? [{
		label: t ?? s.tryAgain,
		onClick: r,
		variant: "default"
	}] : [];
	return /* @__PURE__ */ i(o, {
		...a,
		"data-tone": "danger",
		icon: /* @__PURE__ */ i("span", { children: "!" }),
		actions: [...c, ...e ?? []]
	});
}
function c({ className: e, title: o, description: s, rows: c = 3, ...l }) {
	let { messages: u } = n();
	return /* @__PURE__ */ a("div", {
		"data-slot": "loading-state",
		className: r("slr-loading-state", e),
		role: "status",
		"aria-busy": "true",
		...l,
		children: [/* @__PURE__ */ a("div", {
			className: "slr-loading-state__copy",
			children: [/* @__PURE__ */ i("p", {
				className: "slr-loading-state__title",
				children: o ?? u.loading
			}), s ? /* @__PURE__ */ i("p", {
				className: "slr-loading-state__description",
				children: s
			}) : null]
		}), /* @__PURE__ */ i("div", {
			className: "slr-loading-state__skeletons",
			"aria-hidden": "true",
			children: Array.from({ length: c }, (e, n) => /* @__PURE__ */ i(t, { style: { width: `${100 - n * 12}%` } }, n))
		})]
	});
}
export { o as EmptyState, s as ErrorState, c as LoadingState };

//# sourceMappingURL=empty-state.js.map