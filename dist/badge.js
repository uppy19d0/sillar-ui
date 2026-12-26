import "react";
import { Slot as e } from "./slot.js";
import { cva as t } from "class-variance-authority";
import { cn as n } from "./utils.js";
import { jsx as r } from "react/jsx-runtime";
// src/badge.tsx
var i = t("slr-badge", {
	variants: { variant: {
		default: "slr-badge--default",
		secondary: "slr-badge--secondary",
		destructive: "slr-badge--destructive",
		outline: "slr-badge--outline",
		success: "slr-badge--success"
	} },
	defaultVariants: { variant: "default" }
});
function a({ className: t, variant: a, asChild: o = !1, ...s }) {
	return /* @__PURE__ */ r(o ? e : "span", {
		"data-slot": "badge",
		className: n(i({ variant: a }), t),
		...s
	});
}
export { a as Badge, i as badgeVariants };

//# sourceMappingURL=badge.js.map