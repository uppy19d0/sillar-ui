import * as e from "react";
import { cn as t } from "./utils.js";
import { jsx as n } from "react/jsx-runtime";
// src/progress.tsx
var r = e.forwardRef(({ value: e = null, max: r = 100, className: i, ...a }, o) => {
	let s = Number.isFinite(r) && r > 0 ? r : 100, c = e === null ? null : Math.max(0, Math.min(e, s)), l = c === null ? null : c / s * 100;
	return /* @__PURE__ */ n("div", {
		...a,
		ref: o,
		role: "progressbar",
		"aria-valuemin": 0,
		"aria-valuemax": s,
		"aria-valuenow": c ?? void 0,
		"data-slot": "progress",
		"data-state": c === null ? "indeterminate" : "complete",
		className: t("slr-progress", i),
		children: /* @__PURE__ */ n("div", {
			"data-slot": "progress-indicator",
			className: "slr-progress__indicator",
			style: { transform: l === null ? void 0 : `translateX(-${100 - l}%)` }
		})
	});
});
r.displayName = "Progress";
var i = e.forwardRef(({ className: e, ...r }, i) => /* @__PURE__ */ n("div", {
	...r,
	ref: i,
	"aria-hidden": "true",
	"data-slot": "skeleton",
	className: t("slr-skeleton", e)
}));
i.displayName = "Skeleton";
export { r as Progress, i as Skeleton };

//# sourceMappingURL=progress.js.map