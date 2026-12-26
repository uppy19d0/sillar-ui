import "react";
import { cn as e } from "./utils.js";
import { jsx as t } from "react/jsx-runtime";
// src/separator.tsx
function n({ className: n, orientation: r = "horizontal", decorative: i = !0, ...a }) {
	return /* @__PURE__ */ t("div", {
		"data-slot": "separator",
		"data-orientation": r,
		role: i ? "none" : "separator",
		"aria-orientation": i ? void 0 : r,
		className: e("slr-separator", n),
		...a
	});
}
export { n as Separator };

//# sourceMappingURL=separator.js.map