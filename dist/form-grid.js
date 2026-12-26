import "react";
import { cn as e } from "./utils.js";
import { jsx as t, jsxs as n } from "react/jsx-runtime";
// src/form-grid.tsx
function r({ className: n, columns: r = 2, minColumnWidth: i = "16rem", style: a, ...o }) {
	return /* @__PURE__ */ t("div", {
		"data-slot": "form-grid",
		"data-columns": r,
		className: e("slr-form-grid", n),
		style: {
			"--slr-form-grid-columns": r,
			"--slr-form-grid-min": i,
			...a
		},
		...o
	});
}
function i({ className: r, legend: i, description: a, actions: o, children: s, ...c }) {
	return /* @__PURE__ */ n("fieldset", {
		"data-slot": "field-group-panel",
		className: e("slr-field-group-panel", r),
		...c,
		children: [/* @__PURE__ */ n("div", {
			className: "slr-field-group-panel__header",
			children: [/* @__PURE__ */ n("div", { children: [/* @__PURE__ */ t("legend", {
				className: "slr-field-group-panel__legend",
				children: i
			}), a ? /* @__PURE__ */ t("p", {
				className: "slr-field-group-panel__description",
				children: a
			}) : null] }), o ? /* @__PURE__ */ t("div", {
				className: "slr-field-group-panel__actions",
				children: o
			}) : null]
		}), /* @__PURE__ */ t("div", {
			className: "slr-field-group-panel__content",
			children: s
		})]
	});
}
export { i as FieldGroup, r as FormGrid };

//# sourceMappingURL=form-grid.js.map