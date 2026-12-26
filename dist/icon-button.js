import * as e from "react";
import { Button as t } from "./button.js";
import { jsx as n } from "react/jsx-runtime";
// src/icon-button.tsx
var r = {
	sm: "iconSm",
	default: "icon",
	lg: "iconLg"
}, i = e.forwardRef(({ label: e, tooltip: i, size: a = "default", children: o, ...s }, c) => /* @__PURE__ */ n(t, {
	ref: c,
	size: r[a],
	"aria-label": e,
	title: i,
	...s,
	children: o
}));
i.displayName = "IconButton";
export { i as IconButton };

//# sourceMappingURL=icon-button.js.map