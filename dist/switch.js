import * as e from "react";
import { n } from "./internal-DZrwZgYf.js";
import { cn as t } from "./utils.js";
import { Fragment as r, jsx as i, jsxs as a } from "react/jsx-runtime";
// src/switch.tsx
var o = e.forwardRef(({ checked: e, defaultChecked: o = !1, onCheckedChange: s, onClick: c, className: l, disabled: u, type: d, name: f, form: p, value: m = "on", ...h }, g) => {
	let [_, v] = n({
		value: e,
		defaultValue: o,
		onChange: s
	});
	return /* @__PURE__ */ a(r, { children: [/* @__PURE__ */ i("button", {
		...h,
		ref: g,
		type: d ?? "button",
		role: "switch",
		"aria-checked": _,
		disabled: u,
		"data-slot": "switch",
		"data-state": _ ? "checked" : "unchecked",
		className: t("slr-switch", l),
		onClick: (e) => {
			c == null || c(e), !e.defaultPrevented && !u && v((e) => !e);
		},
		children: /* @__PURE__ */ i("span", {
			className: "slr-switch__thumb",
			"data-state": _ ? "checked" : "unchecked"
		})
	}), f && /* @__PURE__ */ i("input", {
		type: "checkbox",
		name: f,
		form: p,
		value: m,
		checked: _,
		disabled: u,
		readOnly: !0,
		hidden: !0
	})] });
});
o.displayName = "Switch";
export { o as Switch };

//# sourceMappingURL=switch.js.map