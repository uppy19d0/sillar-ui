import * as e from "react";
import { cn as t } from "./utils.js";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
// src/select.tsx
var i = e.forwardRef(({ className: e, wrapperClassName: i, children: a, ...o }, s) => /* @__PURE__ */ r("span", {
	className: t("slr-select-wrap", i),
	children: [/* @__PURE__ */ n("select", {
		ref: s,
		"data-slot": "select",
		className: t("slr-field slr-select", e),
		...o,
		children: a
	}), /* @__PURE__ */ n("span", {
		className: "slr-select-chevron",
		"aria-hidden": "true"
	})]
}));
i.displayName = "Select";
export { i as Select };

//# sourceMappingURL=select.js.map