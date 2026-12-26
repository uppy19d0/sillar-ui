import * as e from "react";
import { Slot as t } from "./slot.js";
import { cn as n } from "./utils.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
// src/form.tsx
var a = typeof window > "u" ? e.useEffect : e.useLayoutEffect;
function o({ initialValues: t, validate: n, onSubmit: r }) {
	let [i, o] = e.useState(t), [s, c] = e.useState({}), [l, u] = e.useState(!1), d = e.useRef(i), f = e.useRef({
		initialValues: t,
		validate: n,
		onSubmit: r
	}), p = e.useRef(!1), m = e.useRef(!0);
	a(() => {
		f.current = {
			initialValues: t,
			validate: n,
			onSubmit: r
		};
	}, [
		t,
		n,
		r
	]), a(() => (m.current = !0, () => {
		m.current = !1;
	}), []);
	let h = e.useCallback((e, t) => {
		let n = {
			...d.current,
			[e]: t
		};
		d.current = n, o(n), c((t) => ({
			...t,
			[e]: void 0
		}));
	}, []);
	return {
		values: i,
		errors: s,
		submitting: l,
		setValue: h,
		setErrors: c,
		handleSubmit: e.useCallback(async (e) => {
			if (e == null || e.preventDefault(), p.current) return !1;
			p.current = !0;
			try {
				var t;
				let e = d.current, n = f.current, r = ((t = n.validate) == null ? void 0 : t.call(n, e)) ?? {};
				return c(r), !Object.values(r).some(Boolean) && (u(!0), await n.onSubmit(e), !0);
			} finally {
				p.current = !1, m.current && u(!1);
			}
		}, []),
		reset: e.useCallback(() => {
			let e = f.current.initialValues;
			d.current = e, o(e), c({});
		}, []),
		field: (e) => ({
			name: String(e),
			value: i[e],
			"aria-invalid": !!s[e],
			onChange: (t) => h(e, t.target.value)
		})
	};
}
var s = e.forwardRef(({ className: e, ...t }, i) => /* @__PURE__ */ r("form", {
	...t,
	ref: i,
	noValidate: t.noValidate ?? !0,
	className: n("slr-form", e)
}));
s.displayName = "Form";
var c = e.createContext(null);
function l(t) {
	let n = e.useContext(c);
	if (!n) throw Error(`${t} must be rendered inside FormItem.`);
	return n;
}
function u(t, n, r = 0) {
	if (r > 8) return;
	let i = e.Children.toArray(t);
	for (let t of i.slice(0, 128)) {
		if (!e.isValidElement(t)) continue;
		let i = t;
		if (i.type === n) return i;
		if (i.type === e.Fragment) {
			let e = u(i.props.children, n, r + 1);
			if (e) return e;
		}
	}
}
function d(...e) {
	return [...new Set(e.flatMap((e) => (e == null ? void 0 : e.split(/\s+/).filter(Boolean)) ?? []))].join(" ") || void 0;
}
function f({ invalid: t = !1, required: i = !1, controlId: a, className: o, children: s, ...l }) {
	let d = e.useId(), f = u(s, m), p = e.isValidElement(f == null ? void 0 : f.props.children) ? f.props.children : void 0, _ = (p == null ? void 0 : p.props.id) ?? (f == null ? void 0 : f.props.id) ?? a ?? d, v = u(s, h), y = u(s, g), b = v ? v.props.id ?? `${_}-description` : void 0, x = (y == null ? void 0 : y.props.id) ?? `${_}-message`, S = e.useMemo(() => ({
		id: _,
		invalid: t,
		required: i,
		descriptionId: b,
		messageId: x
	}), [
		_,
		t,
		i,
		b,
		x
	]);
	return /* @__PURE__ */ r(c.Provider, {
		value: S,
		children: /* @__PURE__ */ r("div", {
			...l,
			"data-invalid": t || void 0,
			className: n("slr-form__item", o),
			children: s
		})
	});
}
function p({ className: e, children: t, ...a }) {
	let o = l("FormLabel");
	return /* @__PURE__ */ i("label", {
		...a,
		htmlFor: a.htmlFor ?? o.id,
		className: n("slr-form__label", e),
		children: [t, o.required && /* @__PURE__ */ r("span", {
			"aria-hidden": "true",
			className: "slr-form__required",
			children: "*"
		})]
	});
}
var m = e.forwardRef(({ children: n, ...i }, a) => {
	let o = l("FormControl"), s = e.isValidElement(n) ? n : void 0, c = s == null ? void 0 : s.props, u = {
		id: (c == null ? void 0 : c.id) ?? i.id ?? o.id,
		"aria-invalid": (c == null ? void 0 : c["aria-invalid"]) ?? i["aria-invalid"] ?? (o.invalid || void 0),
		"aria-required": (c == null ? void 0 : c["aria-required"]) ?? i["aria-required"] ?? (o.required || void 0),
		"aria-describedby": d(c == null ? void 0 : c["aria-describedby"], i["aria-describedby"], o.descriptionId, o.invalid ? o.messageId : void 0)
	};
	return /* @__PURE__ */ r(t, {
		...i,
		...u,
		ref: a,
		children: s ? e.cloneElement(s, u) : n
	});
});
m.displayName = "FormControl";
function h({ className: t, ...i }) {
	let a = e.useContext(c);
	return /* @__PURE__ */ r("p", {
		...i,
		id: i.id ?? (a == null ? void 0 : a.descriptionId) ?? (a ? `${a.id}-description` : void 0),
		className: n("slr-form__description", t)
	});
}
function g({ className: e, ...t }) {
	let i = l("FormMessage");
	return !i.invalid && !t.children ? null : /* @__PURE__ */ r("p", {
		...t,
		id: t.id ?? i.messageId ?? `${i.id}-message`,
		role: "alert",
		className: n("slr-form__message", e)
	});
}
export { s as Form, m as FormControl, h as FormDescription, f as FormItem, p as FormLabel, g as FormMessage, o as useForm };

//# sourceMappingURL=form.js.map