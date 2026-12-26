import * as e from "react";
import { n as t } from "./internal-DZrwZgYf.js";
import { t as n } from "./roving-focus-BXWQiTw_.js";
import { cn as r } from "./utils.js";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
// src/accordion.tsx
var o = e.createContext(null), s = e.createContext(null);
function c(t) {
	let n = e.useContext(o);
	if (!n) throw Error(`${t} must be rendered inside Accordion.`);
	return n;
}
function l(t) {
	let n = e.useContext(s);
	if (!n) throw Error(`${t} must be rendered inside AccordionItem.`);
	return n;
}
var u = e.forwardRef(({ type: n = "single", value: a, defaultValue: s, onValueChange: c, collapsible: l = !1, orientation: u = "vertical", loop: d = !0, className: f, children: p, ...m }, h) => {
	let g = e.useCallback((e) => e === void 0 ? [] : Array.isArray(e) ? e : [e], []), [_, v] = t({
		value: a === void 0 ? void 0 : g(a),
		defaultValue: g(s),
		onChange: (e) => c == null ? void 0 : c(n === "single" ? e[0] ?? "" : e)
	}), y = e.useCallback((e) => v((t) => {
		let r = t.includes(e);
		return n === "multiple" ? r ? t.filter((t) => t !== e) : [...t, e] : r ? l ? [] : t : [e];
	}), [
		l,
		v,
		n
	]), b = e.useMemo(() => ({
		values: _,
		toggle: y,
		type: n,
		collapsible: l,
		orientation: u,
		loop: d
	}), [
		l,
		d,
		u,
		y,
		n,
		_
	]);
	return /* @__PURE__ */ i(o.Provider, {
		value: b,
		children: /* @__PURE__ */ i("div", {
			...m,
			ref: h,
			"data-slot": "accordion",
			"data-orientation": u,
			className: r("slr-accordion", f),
			children: p
		})
	});
});
u.displayName = "Accordion";
var d = e.forwardRef(({ value: t, disabled: n, className: a, children: o, ...l }, u) => {
	let d = c("AccordionItem"), f = e.useId(), p = e.useMemo(() => ({
		value: t,
		open: d.values.includes(t),
		disabled: !!n,
		triggerId: `${f}-trigger`,
		contentId: `${f}-content`
	}), [
		d.values,
		f,
		n,
		t
	]);
	return /* @__PURE__ */ i(s.Provider, {
		value: p,
		children: /* @__PURE__ */ i("div", {
			...l,
			ref: u,
			"data-slot": "accordion-item",
			"data-state": p.open ? "open" : "closed",
			"data-disabled": n || void 0,
			className: r("slr-accordion__item", a),
			children: o
		})
	});
});
d.displayName = "AccordionItem";
var f = e.forwardRef(({ className: e, onClick: t, onKeyDown: o, type: s, disabled: u, children: d, ...f }, p) => {
	let m = c("AccordionTrigger"), h = l("AccordionTrigger"), g = u || h.disabled;
	return /* @__PURE__ */ i("h3", {
		className: "slr-accordion__heading",
		children: /* @__PURE__ */ a("button", {
			...f,
			ref: p,
			id: h.triggerId,
			type: s ?? "button",
			disabled: g,
			"aria-expanded": h.open,
			"aria-controls": h.contentId,
			"data-slot": "accordion-trigger",
			"data-state": h.open ? "open" : "closed",
			className: r("slr-accordion__trigger", e),
			onClick: (e) => {
				t == null || t(e), !e.defaultPrevented && !g && m.toggle(h.value);
			},
			onKeyDown: (e) => {
				var t;
				if (o == null || o(e), e.defaultPrevented) return;
				let r = m.orientation === "vertical" ? "ArrowUp" : "ArrowLeft";
				if (![
					r,
					m.orientation === "vertical" ? "ArrowDown" : "ArrowRight",
					"Home",
					"End"
				].includes(e.key)) return;
				let i = e.currentTarget.closest("[data-slot=\"accordion\"]"), a = Array.from((i == null ? void 0 : i.querySelectorAll("[data-slot=\"accordion-trigger\"]:not(:disabled)")) ?? []), s = e.key === "Home" ? "first" : e.key === "End" ? "last" : e.key === r ? "previous" : "next";
				e.preventDefault(), (t = n(a, e.currentTarget, {
					direction: s,
					loop: m.loop
				})) == null || t.focus();
			},
			children: [d, /* @__PURE__ */ i("span", {
				"aria-hidden": "true",
				className: "slr-accordion__chevron"
			})]
		})
	});
});
f.displayName = "AccordionTrigger";
var p = e.forwardRef(({ className: e, ...t }, n) => {
	let a = l("AccordionContent");
	return /* @__PURE__ */ i("div", {
		...t,
		ref: n,
		id: a.contentId,
		role: "region",
		"aria-labelledby": a.triggerId,
		hidden: !a.open,
		"data-slot": "accordion-content",
		"data-state": a.open ? "open" : "closed",
		className: r("slr-accordion__content", e)
	});
});
p.displayName = "AccordionContent";
export { u as Accordion, p as AccordionContent, d as AccordionItem, f as AccordionTrigger };

//# sourceMappingURL=accordion.js.map