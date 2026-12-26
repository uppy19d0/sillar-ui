import * as e from "react";
import { useLocale as t } from "./locale.js";
import { cn as n } from "./utils.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
// src/form-error-summary.tsx
var a = e.forwardRef(({ errors: a, title: o, className: s, id: c, tabIndex: l = -1, role: u = "region", ...d }, f) => {
	let p = e.useId(), { messages: m } = t();
	if (a.length === 0) return null;
	let h = `${c ?? p}-title`;
	return /* @__PURE__ */ i("div", {
		...d,
		ref: f,
		id: c,
		role: u,
		tabIndex: l,
		"aria-labelledby": d["aria-labelledby"] ?? (d["aria-label"] ? void 0 : h),
		className: n("slr-form-error-summary", s),
		children: [/* @__PURE__ */ r("h2", {
			id: h,
			className: "slr-form-error-summary__title",
			children: o ?? m.formProblem
		}), /* @__PURE__ */ r("ul", {
			className: "slr-form-error-summary__list",
			children: a.map((e, t) => /* @__PURE__ */ r("li", { children: /* @__PURE__ */ r("a", {
				href: `#${encodeURIComponent(e.id)}`,
				className: "slr-form-error-summary__link",
				onClick: (t) => {
					if (t.defaultPrevented || t.button !== 0 || t.metaKey || t.ctrlKey || t.shiftKey || t.altKey) return;
					t.preventDefault();
					let n = t.currentTarget.ownerDocument.getElementById(e.id);
					n && "focus" in n && typeof n.focus == "function" && n.focus();
				},
				children: e.message
			}) }, `${e.id}-${t}`))
		})]
	});
});
a.displayName = "FormErrorSummary";
export { a as FormErrorSummary };

//# sourceMappingURL=form-error-summary.js.map