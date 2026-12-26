import * as e from "react";
import { Input as t } from "./input.js";
import { useLocale as n } from "./locale.js";
import { cn as r } from "./utils.js";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
// src/money-input.tsx
function o(e, t = "en-US") {
	var n, r;
	let i = Intl.NumberFormat(t).formatToParts(1000.1), a = ((n = i.find((e) => e.type === "decimal")) == null ? void 0 : n.value) ?? ".", o = ((r = i.find((e) => e.type === "group")) == null ? void 0 : r.value) ?? ",", s = e.trim().replaceAll(/\s/g, "").replace(/[^\d.,-]/g, "");
	if (!/\d/.test(s)) return null;
	let c = s.includes("-") ? "-" : "", l = s.replaceAll("-", ""), u = l.lastIndexOf("."), d = l.lastIndexOf(","), f = "";
	if (u >= 0 && d >= 0) f = u > d ? "." : ",";
	else if (u >= 0 || d >= 0) {
		let e = u >= 0 ? "." : ",", t = l.split(e), n = t.at(-1) ?? "", r = n.length > 0 && n.length <= 2;
		(e === a && n.length > 0 || e !== o && r || t.length === 2 && r && l.length > 3) && (f = e);
	}
	let p = f ? l.lastIndexOf(f) : -1, m = p >= 0 ? l.slice(0, p).replace(/\D/g, "") : l.replace(/\D/g, ""), h = p >= 0 ? l.slice(p + 1).replace(/\D/g, "") : "", g = `${c}${m || "0"}${h ? `.${h}` : ""}`, _ = Number(g);
	return Number.isFinite(_) ? _ : null;
}
function s(e, t, n) {
	return new Intl.NumberFormat(t, n).format(e);
}
function c(e, t, n) {
	return e == null ? "" : typeof e == "number" ? s(e, t, n) : e;
}
function l(t, n, r, i) {
	let [a, l] = e.useState(() => c(n, r, i)), [u, d] = e.useState(null), f = t !== void 0;
	return e.useEffect(() => {
		t === null && d((e) => e !== null && o(e, r) !== null ? null : e);
	}, [r, t]), {
		text: f ? u !== null && typeof t != "string" ? u : c(t, r, i) : a,
		edit(e) {
			f ? d(e) : l(e);
		},
		commit(e) {
			if (d(null), f) return;
			let t = o(e, r);
			l(t === null ? "" : s(t, r, i));
		}
	};
}
var u = e.forwardRef(({ className: s, value: c, defaultValue: u, locale: d, currency: f = "USD", minimumFractionDigits: p = 2, maximumFractionDigits: m = 2, leadingLabel: h, trailingLabel: g, onValueChange: _, onBlur: v, ...y }, b) => {
	let x = n(), S = d ?? x.locale ?? "en-US", C = l(c, u, S, e.useMemo(() => ({
		currency: f,
		maximumFractionDigits: m,
		minimumFractionDigits: p,
		style: "currency"
	}), [
		f,
		m,
		p
	]));
	return /* @__PURE__ */ a("span", {
		"data-slot": "money-input",
		className: r("slr-number-input", s),
		children: [
			h ? /* @__PURE__ */ i("span", {
				className: "slr-number-input__adornment",
				children: h
			}) : null,
			/* @__PURE__ */ i(t, {
				...y,
				ref: b,
				type: "text",
				inputMode: "decimal",
				value: C.text,
				className: "slr-number-input__control",
				onChange: (e) => {
					C.edit(e.target.value), _ == null || _(o(e.target.value, S), e);
				},
				onBlur: (e) => {
					C.commit(e.target.value), v == null || v(e);
				}
			}),
			/* @__PURE__ */ i("span", {
				className: "slr-number-input__adornment",
				"aria-hidden": "true",
				children: g ?? f
			})
		]
	});
});
u.displayName = "MoneyInput";
var d = e.forwardRef(({ className: s, value: c, defaultValue: u, locale: d, minimumFractionDigits: f = 0, maximumFractionDigits: p = 2, onValueChange: m, onBlur: h, ...g }, _) => {
	let v = n(), y = d ?? v.locale ?? "en-US", b = l(c, u, y, e.useMemo(() => ({
		maximumFractionDigits: p,
		minimumFractionDigits: f
	}), [p, f]));
	return /* @__PURE__ */ a("span", {
		"data-slot": "percentage-input",
		className: r("slr-number-input", s),
		children: [/* @__PURE__ */ i(t, {
			...g,
			ref: _,
			type: "text",
			inputMode: "decimal",
			value: b.text,
			className: "slr-number-input__control",
			onChange: (e) => {
				b.edit(e.target.value), m == null || m(o(e.target.value, y), e);
			},
			onBlur: (e) => {
				b.commit(e.target.value), h == null || h(e);
			}
		}), /* @__PURE__ */ i("span", {
			className: "slr-number-input__adornment",
			"aria-hidden": "true",
			children: "%"
		})]
	});
});
d.displayName = "PercentageInput";
export { u as MoneyInput, d as PercentageInput, o as parseNumericInput };

//# sourceMappingURL=money-input.js.map