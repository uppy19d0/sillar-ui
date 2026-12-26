import * as e from "react";
import { Slot as t } from "./slot.js";
import { cva as n } from "class-variance-authority";
import { cn as r } from "./utils.js";
import { LoadingIndicator as i } from "./loading-indicator.js";
import { Fragment as a, jsx as o, jsxs as s } from "react/jsx-runtime";
// src/button.tsx
var c = n("slr-button", {
	variants: {
		variant: {
			default: "slr-button--default",
			destructive: "slr-button--destructive",
			outline: "slr-button--outline",
			secondary: "slr-button--secondary",
			ghost: "slr-button--ghost",
			link: "slr-button--link"
		},
		size: {
			default: "slr-button--md",
			sm: "slr-button--sm",
			lg: "slr-button--lg",
			iconSm: "slr-button--icon-sm",
			icon: "slr-button--icon",
			iconLg: "slr-button--icon-lg"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function l(e) {
	e.type !== "touchstart" && e.preventDefault(), e.stopPropagation();
}
function u(e) {
	return (t) => {
		t.key === "Enter" || t.key === " " || t.key === "Spacebar" ? l(t) : typeof e == "function" && e(t);
	};
}
function d(e) {
	let t = {};
	for (let e of [
		"onClick",
		"onAuxClick",
		"onDoubleClick",
		"onPointerDown",
		"onPointerUp",
		"onMouseDown",
		"onMouseUp",
		"onTouchStart",
		"onTouchEnd"
	]) t[e] = l, t[`${e}Capture`] = l;
	for (let n of [
		"onKeyDown",
		"onKeyUp",
		"onKeyPress"
	]) t[n] = u(e[n]), t[`${n}Capture`] = u(e[`${n}Capture`]);
	return t;
}
var f = e.forwardRef(({ className: n, variant: u, size: f, asChild: p = !1, type: m, loading: h = !1, disabled: g, children: _, onClick: v, tabIndex: y, ...b }, x) => {
	let S = p ? t : "button", C = g || h, w = (e) => {
		C ? l(e) : v == null || v(e);
	};
	return /* @__PURE__ */ o(S, {
		...b,
		...p && C ? d(b) : {},
		ref: x,
		"data-slot": "button",
		"data-loading": h || void 0,
		className: r(c({
			variant: u,
			size: f
		}), n),
		type: p ? void 0 : m ?? "button",
		disabled: p ? void 0 : C,
		"aria-busy": h || b["aria-busy"],
		"aria-disabled": C && (p || b["aria-disabled"] !== void 0) ? !0 : b["aria-disabled"],
		tabIndex: p && C ? -1 : y,
		onClick: w,
		children: p ? C && e.isValidElement(_) ? function(t, n) {
			let r = {
				...d(t.props),
				"aria-disabled": !0,
				tabIndex: -1
			};
			return n && (r["aria-busy"] = !0, r["data-loading"] = !0), (typeof t.type != "string" || [
				"button",
				"input",
				"select",
				"textarea",
				"fieldset",
				"optgroup",
				"option"
			].includes(t.type)) && (r.disabled = !0), e.cloneElement(t, r);
		}(_, h) : _ : /* @__PURE__ */ s(a, { children: [h ? /* @__PURE__ */ o(i, {
			decorative: !0,
			size: "sm"
		}) : null, _] })
	});
});
f.displayName = "Button";
export { f as Button, c as buttonVariants };

//# sourceMappingURL=button.js.map