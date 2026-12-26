import * as e from "react";
import { n } from "./internal-DZrwZgYf.js";
import { n as r, t } from "./roving-focus-BXWQiTw_.js";
import { composeRefs as i } from "./slot.js";
import { cn as a } from "./utils.js";
import { Fragment as o, jsx as s, jsxs as c } from "react/jsx-runtime";
// src/choice.tsx
var l = e.forwardRef(({ checked: e, defaultChecked: r = !1, onCheckedChange: t, className: i, onClick: l, disabled: u, type: d, children: f, name: p, form: m, value: h = "on", ...g }, _) => {
	let [v, y] = n({
		value: e,
		defaultValue: r,
		onChange: t
	});
	return /* @__PURE__ */ c(o, { children: [/* @__PURE__ */ s("button", {
		...g,
		ref: _,
		type: d ?? "button",
		role: "checkbox",
		"aria-checked": v,
		disabled: u,
		"data-slot": "checkbox",
		"data-state": v ? "checked" : "unchecked",
		className: a("slr-checkbox", i),
		onClick: (e) => {
			l == null || l(e), !e.defaultPrevented && !u && y(!v);
		},
		children: f ?? /* @__PURE__ */ s("span", {
			"aria-hidden": "true",
			className: "slr-checkbox__indicator",
			children: "✓"
		})
	}), p && /* @__PURE__ */ s("input", {
		type: "checkbox",
		name: p,
		form: m,
		value: h,
		checked: v,
		disabled: u,
		readOnly: !0,
		hidden: !0
	})] });
});
l.displayName = "Checkbox";
var u = e.createContext(null), d = e.forwardRef(({ value: t, defaultValue: o = "", onValueChange: c, name: l, disabled: d = !1, orientation: f = "vertical", loop: p = !0, className: m, children: h, ...g }, _) => {
	let [v, y] = n({
		value: t,
		defaultValue: o,
		onChange: c
	}), b = e.useRef(null), x = r(b, "[role=\"radio\"]:not(:disabled)", v), S = e.useMemo(() => ({
		value: v,
		setValue: y,
		name: l,
		disabled: d,
		tabStop: x,
		orientation: f,
		loop: p
	}), [
		d,
		p,
		l,
		f,
		v,
		y,
		x
	]);
	return /* @__PURE__ */ s(u.Provider, {
		value: S,
		children: /* @__PURE__ */ s("div", {
			...g,
			ref: i(b, _),
			role: "radiogroup",
			"aria-orientation": f,
			"data-slot": "radio-group",
			"data-orientation": f,
			className: a("slr-radio-group", m),
			children: h
		})
	});
});
d.displayName = "RadioGroup";
var f = e.forwardRef(({ value: n, disabled: r, className: i, onClick: o, onKeyDown: l, type: d, children: f, ...p }, m) => {
	let h = function(n) {
		let r = e.useContext(u);
		if (!r) throw Error(`${n} must be rendered inside RadioGroup.`);
		return r;
	}("RadioGroupItem"), g = h.value === n, _ = h.disabled || r;
	return /* @__PURE__ */ c("button", {
		...p,
		ref: m,
		type: d ?? "button",
		role: "radio",
		"aria-checked": g,
		disabled: _,
		tabIndex: (h.tabStop === null ? g || !h.value : h.tabStop === n) ? 0 : -1,
		"data-value": n,
		"data-slot": "radio-group-item",
		"data-state": g ? "checked" : "unchecked",
		className: a("slr-radio", i),
		onClick: (e) => {
			o == null || o(e), !e.defaultPrevented && !_ && h.setValue(n);
		},
		onKeyDown: (e) => {
			if (l == null || l(e), e.defaultPrevented) return;
			let n = ["ArrowUp", window.getComputedStyle(e.currentTarget).direction === "rtl" ? "ArrowRight" : "ArrowLeft"];
			if (![
				"ArrowUp",
				"ArrowDown",
				"ArrowLeft",
				"ArrowRight",
				"Home",
				"End"
			].includes(e.key)) return;
			let r = e.currentTarget.closest("[role=\"radiogroup\"]"), i = Array.from((r == null ? void 0 : r.querySelectorAll("[role=\"radio\"]:not(:disabled)")) ?? []), a = e.key === "Home" ? "first" : e.key === "End" ? "last" : n.includes(e.key) ? "previous" : "next";
			e.preventDefault();
			let o = t(i, e.currentTarget, {
				direction: a,
				loop: h.loop
			});
			o == null || o.focus(), o == null || o.click();
		},
		children: [f ?? /* @__PURE__ */ s("span", {
			"aria-hidden": "true",
			className: "slr-radio__indicator"
		}), h.name && /* @__PURE__ */ s("input", {
			type: "radio",
			name: h.name,
			value: n,
			checked: g,
			disabled: _,
			readOnly: !0,
			hidden: !0
		})]
	});
});
f.displayName = "RadioGroupItem";
export { l as Checkbox, d as RadioGroup, f as RadioGroupItem };

//# sourceMappingURL=choice.js.map