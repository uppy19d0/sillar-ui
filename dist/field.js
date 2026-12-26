import "react";
import { cn as e } from "./utils.js";
import { jsx as t, jsxs as n } from "react/jsx-runtime";
// src/field.tsx
function r({ className: n, invalid: r = !1, ...i }) {
	return /* @__PURE__ */ t("div", {
		"data-slot": "field",
		"data-invalid": r || void 0,
		className: e("slr-field-group", n),
		...i
	});
}
function i({ className: r, required: i = !1, children: a, ...o }) {
	return /* @__PURE__ */ n("label", {
		"data-slot": "field-label",
		className: e("slr-field-label", r),
		...o,
		children: [a, i ? /* @__PURE__ */ t("span", {
			className: "slr-field-required",
			"aria-hidden": "true",
			children: "*"
		}) : null]
	});
}
function a({ className: n, ...r }) {
	return /* @__PURE__ */ t("p", {
		"data-slot": "field-description",
		className: e("slr-field-description", n),
		...r
	});
}
function o({ className: n, ...r }) {
	return /* @__PURE__ */ t("p", {
		"data-slot": "field-error",
		role: "alert",
		className: e("slr-field-error", n),
		...r
	});
}
export { r as Field, a as FieldDescription, o as FieldError, i as FieldLabel };

//# sourceMappingURL=field.js.map