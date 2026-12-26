import "react";
import { Slot as e } from "./slot.js";
import { cn as t } from "./utils.js";
import { jsx as n } from "react/jsx-runtime";
// src/a11y.tsx
function r({ asChild: r = !1, className: i, ...a }) {
	return /* @__PURE__ */ n(r ? e : "span", {
		className: t("slr-visually-hidden", i),
		...a
	});
}
function i({ className: e, ...r }) {
	return /* @__PURE__ */ n("a", {
		className: t("slr-skip-link", e),
		...r
	});
}
export { i as SkipLink, r as VisuallyHidden };

//# sourceMappingURL=a11y.js.map