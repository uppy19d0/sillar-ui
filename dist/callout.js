import "react";
import { cva as e } from "class-variance-authority";
import { cn as t } from "./utils.js";
import { jsx as n } from "react/jsx-runtime";
// src/callout.tsx
var r = e("slr-callout", {
	variants: { variant: {
		info: "slr-callout--info",
		success: "slr-callout--success",
		warning: "slr-callout--warning",
		danger: "slr-callout--danger"
	} },
	defaultVariants: { variant: "info" }
});
function i({ className: e, variant: i, ...a }) {
	return /* @__PURE__ */ n("div", {
		"data-slot": "callout",
		role: i === "danger" ? "alert" : void 0,
		className: t(r({ variant: i }), e),
		...a
	});
}
function a({ className: e, ...r }) {
	return /* @__PURE__ */ n("span", {
		"data-slot": "callout-icon",
		className: t("slr-callout__icon", e),
		...r
	});
}
function o({ className: e, ...r }) {
	return /* @__PURE__ */ n("h3", {
		"data-slot": "callout-title",
		className: t("slr-callout__title", e),
		...r
	});
}
function s({ className: e, ...r }) {
	return /* @__PURE__ */ n("div", {
		"data-slot": "callout-description",
		className: t("slr-callout__description", e),
		...r
	});
}
export { i as Callout, s as CalloutDescription, a as CalloutIcon, o as CalloutTitle, r as calloutVariants };

//# sourceMappingURL=callout.js.map