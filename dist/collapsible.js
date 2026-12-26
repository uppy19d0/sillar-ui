import * as e from "react";
import { n } from "./internal-DZrwZgYf.js";
import { cn as t } from "./utils.js";
import { jsx as r } from "react/jsx-runtime";
// src/collapsible.tsx
var i = e.createContext(null);
function a(n) {
	let t = e.useContext(i);
	if (!t) throw Error(`${n} must be rendered inside Collapsible.`);
	return t;
}
var o = e.forwardRef(({ open: a, defaultOpen: o = !1, onOpenChange: s, disabled: c, className: l, children: u, ...d }, f) => {
	let [p, m] = n({
		value: a,
		defaultValue: o,
		onChange: s
	}), h = e.useId(), g = e.useMemo(() => ({
		open: p,
		setOpen: (e) => {
			c || m(e);
		},
		disabled: !!c,
		contentId: h
	}), [
		h,
		c,
		p,
		m
	]);
	return /* @__PURE__ */ r(i.Provider, {
		value: g,
		children: /* @__PURE__ */ r("div", {
			...d,
			ref: f,
			"data-slot": "collapsible",
			"data-state": p ? "open" : "closed",
			"data-disabled": c || void 0,
			className: t("slr-collapsible", l),
			children: u
		})
	});
});
o.displayName = "Collapsible";
var s = e.forwardRef(({ onClick: e, type: n, disabled: t, ...i }, o) => {
	let s = a("CollapsibleTrigger");
	return /* @__PURE__ */ r("button", {
		...i,
		ref: o,
		type: n ?? "button",
		disabled: t || s.disabled,
		"aria-expanded": s.open,
		"aria-controls": s.contentId,
		"data-slot": "collapsible-trigger",
		"data-state": s.open ? "open" : "closed",
		onClick: (n) => {
			e == null || e(n), n.defaultPrevented || s.setOpen(!s.open);
		}
	});
});
s.displayName = "CollapsibleTrigger";
var c = e.forwardRef(({ className: e, ...n }, i) => {
	let o = a("CollapsibleContent");
	return /* @__PURE__ */ r("div", {
		...n,
		ref: i,
		id: o.contentId,
		hidden: !o.open,
		"data-slot": "collapsible-content",
		"data-state": o.open ? "open" : "closed",
		className: t("slr-collapsible__content", e)
	});
});
c.displayName = "CollapsibleContent";
export { o as Collapsible, c as CollapsibleContent, s as CollapsibleTrigger };

//# sourceMappingURL=collapsible.js.map