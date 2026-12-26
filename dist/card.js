import "react";
import { cva as e } from "class-variance-authority";
import { cn as t } from "./utils.js";
import { jsx as n } from "react/jsx-runtime";
// src/card.tsx
var r = e("slr-card", {
	variants: { variant: {
		default: "slr-card--default",
		elevated: "slr-card--elevated",
		subtle: "slr-card--subtle",
		outline: "slr-card--outline"
	} },
	defaultVariants: { variant: "default" }
});
function i({ className: e, variant: i, ...a }) {
	return /* @__PURE__ */ n("div", {
		"data-slot": "card",
		className: t(r({ variant: i }), e),
		...a
	});
}
function a({ className: e, ...r }) {
	return /* @__PURE__ */ n("div", {
		"data-slot": "card-header",
		className: t("slr-card__header", e),
		...r
	});
}
function o({ className: e, ...r }) {
	return /* @__PURE__ */ n("h3", {
		"data-slot": "card-title",
		className: t("slr-card__title", e),
		...r
	});
}
function s({ className: e, ...r }) {
	return /* @__PURE__ */ n("p", {
		"data-slot": "card-description",
		className: t("slr-card__description", e),
		...r
	});
}
function c({ className: e, ...r }) {
	return /* @__PURE__ */ n("div", {
		"data-slot": "card-action",
		className: t("slr-card__action", e),
		...r
	});
}
function l({ className: e, ...r }) {
	return /* @__PURE__ */ n("div", {
		"data-slot": "card-content",
		className: t("slr-card__content", e),
		...r
	});
}
function u({ className: e, ...r }) {
	return /* @__PURE__ */ n("div", {
		"data-slot": "card-footer",
		className: t("slr-card__footer", e),
		...r
	});
}
export { i as Card, c as CardAction, l as CardContent, s as CardDescription, u as CardFooter, a as CardHeader, o as CardTitle, r as cardVariants };

//# sourceMappingURL=card.js.map