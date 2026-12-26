import * as e from "react";
import { useLocale as t } from "./locale.js";
import { cn as n } from "./utils.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
// src/loading-indicator.tsx
var a = e.forwardRef(({ label: e, size: a = "md", showLabel: o = !0, decorative: s = !1, className: c, ...l }, u) => {
	let { messages: d } = t();
	return /* @__PURE__ */ i("span", {
		...l,
		ref: u,
		"data-slot": "loading-indicator",
		"data-size": a,
		className: n("slr-loading-indicator", c),
		role: s ? void 0 : "status",
		"aria-live": s ? void 0 : "polite",
		"aria-atomic": !s || void 0,
		"aria-hidden": s ? !0 : void 0,
		children: [/* @__PURE__ */ r("span", {
			className: "slr-spinner",
			"aria-hidden": "true"
		}), s ? null : /* @__PURE__ */ r("span", {
			className: o ? void 0 : "slr-visually-hidden",
			children: e ?? `${d.loading}…`
		})]
	});
});
a.displayName = "LoadingIndicator";
export { a as LoadingIndicator };

//# sourceMappingURL=loading-indicator.js.map