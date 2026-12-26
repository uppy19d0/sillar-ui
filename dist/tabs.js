import * as e from "react";
import { n as t } from "./internal-DZrwZgYf.js";
import { n, t as r } from "./roving-focus-BXWQiTw_.js";
import { composeRefs as i } from "./slot.js";
import { cn as a } from "./utils.js";
import { jsx as o } from "react/jsx-runtime";
// src/tabs.tsx
var s = e.createContext(null);
function c(t) {
	let n = e.useContext(s);
	if (!n) throw Error(`${t} must be rendered inside Tabs.`);
	return n;
}
function l(e, t) {
	return `${e}-tab-${encodeURIComponent(t)}`;
}
function u(e, t) {
	return `${e}-panel-${encodeURIComponent(t)}`;
}
var d = e.forwardRef(({ value: r, defaultValue: c, onValueChange: l, orientation: u = "horizontal", activationMode: d = "automatic", loop: f = !0, className: p, children: m, ...h }, g) => {
	let [_, v] = t({
		value: r,
		defaultValue: c ?? "",
		onChange: l
	}), y = e.useId(), b = e.useRef(null), x = n(b, "[role=\"tab\"]:not(:disabled)", _), S = e.useMemo(() => ({
		value: _,
		setValue: v,
		orientation: u,
		activationMode: d,
		loop: f,
		tabStop: x,
		baseId: y
	}), [
		d,
		y,
		f,
		u,
		_,
		v,
		x
	]);
	return /* @__PURE__ */ o(s.Provider, {
		value: S,
		children: /* @__PURE__ */ o("div", {
			...h,
			ref: i(b, g),
			"data-slot": "tabs",
			"data-orientation": u,
			className: a("slr-tabs", p),
			children: m
		})
	});
});
d.displayName = "Tabs";
var f = e.forwardRef(({ className: e, ...t }, n) => {
	let { orientation: r } = c("TabsList");
	return /* @__PURE__ */ o("div", {
		...t,
		ref: n,
		role: "tablist",
		"aria-orientation": r,
		"data-slot": "tabs-list",
		"data-orientation": r,
		className: a("slr-tabs__list", e)
	});
});
f.displayName = "TabsList";
var p = e.forwardRef(({ value: e, className: t, disabled: n, onClick: i, onFocus: s, onKeyDown: d, type: f, ...p }, m) => {
	let h = c("TabsTrigger"), g = h.value === e;
	return /* @__PURE__ */ o("button", {
		...p,
		ref: m,
		id: l(h.baseId, e),
		type: f ?? "button",
		role: "tab",
		"aria-selected": g,
		"aria-controls": u(h.baseId, e),
		tabIndex: (h.tabStop === null ? g || !h.value : h.tabStop === e) ? 0 : -1,
		"data-value": e,
		disabled: n,
		"data-slot": "tabs-trigger",
		"data-state": g ? "active" : "inactive",
		"data-orientation": h.orientation,
		className: a("slr-tabs__trigger", t),
		onClick: (t) => {
			i == null || i(t), !t.defaultPrevented && !n && h.setValue(e);
		},
		onFocus: (t) => {
			s == null || s(t), !t.defaultPrevented && !n && h.activationMode === "automatic" && h.setValue(e);
		},
		onKeyDown: (t) => {
			var n;
			if (d == null || d(t), t.defaultPrevented) return;
			if (h.activationMode === "manual" && ["Enter", " "].includes(t.key)) {
				t.preventDefault(), h.setValue(e);
				return;
			}
			let i = h.orientation === "horizontal" && window.getComputedStyle(t.currentTarget).direction === "rtl", a = h.orientation === "horizontal" ? i ? "ArrowRight" : "ArrowLeft" : "ArrowUp";
			if (![
				a,
				h.orientation === "horizontal" ? i ? "ArrowLeft" : "ArrowRight" : "ArrowDown",
				"Home",
				"End"
			].includes(t.key)) return;
			let o = t.currentTarget.closest("[role=\"tablist\"]"), s = Array.from((o == null ? void 0 : o.querySelectorAll("[role=\"tab\"]:not([disabled])")) ?? []);
			t.preventDefault();
			let c = t.key === "Home" ? "first" : t.key === "End" ? "last" : t.key === a ? "previous" : "next";
			(n = r(s, t.currentTarget, {
				direction: c,
				loop: h.loop
			})) == null || n.focus();
		}
	});
});
p.displayName = "TabsTrigger";
var m = e.forwardRef(({ value: e, className: t, ...n }, r) => {
	let i = c("TabsContent"), s = i.value === e;
	return /* @__PURE__ */ o("div", {
		...n,
		ref: r,
		id: u(i.baseId, e),
		role: "tabpanel",
		"aria-labelledby": l(i.baseId, e),
		tabIndex: 0,
		hidden: !s,
		"data-slot": "tabs-content",
		"data-state": s ? "active" : "inactive",
		"data-orientation": i.orientation,
		className: a("slr-tabs__content", t)
	});
});
m.displayName = "TabsContent";
export { d as Tabs, m as TabsContent, f as TabsList, p as TabsTrigger };

//# sourceMappingURL=tabs.js.map