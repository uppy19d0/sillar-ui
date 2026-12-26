import * as e from "react";
import { useLocale as t } from "./locale.js";
import { cn as n } from "./utils.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
// src/toast.tsx
var a = e.createContext(null);
function o(t) {
	let n = e.useContext(a);
	if (!n) throw Error(`${t} must be rendered inside ToastProvider.`);
	return n;
}
function s({ children: t, duration: n = 5e3 }) {
	let [i, o] = e.useState([]), s = e.useRef(/* @__PURE__ */ new Map()), c = e.useRef(!1), l = e.useCallback((e) => {
		var t;
		let n = (t = s.current.get(e)) == null ? void 0 : t.handle;
		n != null && window.clearTimeout(n), s.current.delete(e);
	}, []), u = e.useCallback((e) => {
		l(e), o((t) => t.filter((t) => t.id !== e));
	}, [l]), d = e.useCallback((e, t) => {
		s.current.set(e, {
			remaining: t,
			startedAt: Date.now(),
			handle: c.current ? null : window.setTimeout(() => u(e), t)
		});
	}, [u]), f = e.useCallback((e) => {
		let t = e.id ?? `slr-toast-${Date.now()}-${Math.random().toString(36).slice(2)}`;
		l(t), o((n) => [...n.filter((e) => e.id !== t), {
			...e,
			id: t
		}]);
		let r = e.duration ?? n;
		return r > 0 && d(t, r), t;
	}, [
		l,
		n,
		d
	]), p = e.useCallback(() => {
		c.current || (c.current = !0, s.current.forEach((e) => {
			e.handle !== null && (window.clearTimeout(e.handle), e.handle = null, e.remaining = Math.max(0, e.remaining - (Date.now() - e.startedAt)));
		}));
	}, []), m = e.useCallback(() => {
		c.current && (c.current = !1, [...s.current].forEach(([e, t]) => d(e, Math.max(1e3, t.remaining))));
	}, [d]);
	e.useEffect(() => {
		i.length === 0 && (c.current = !1);
	}, [i.length]), e.useEffect(() => () => {
		s.current.forEach(({ handle: e }) => {
			e !== null && window.clearTimeout(e);
		});
	}, []);
	let h = e.useMemo(() => ({
		toasts: i,
		toast: f,
		dismiss: u,
		pause: p,
		resume: m
	}), [
		u,
		p,
		m,
		f,
		i
	]);
	return /* @__PURE__ */ r(a.Provider, {
		value: h,
		children: t
	});
}
function c() {
	let { toast: e, dismiss: t } = o("useToast");
	return {
		toast: e,
		dismiss: t
	};
}
var l = e.forwardRef(({ className: e, closeLabel: a, onPointerEnter: s, onPointerLeave: c, onFocus: l, onBlur: u, ...d }, f) => {
	let { toasts: p, dismiss: m, pause: h, resume: g } = o("ToastViewport"), { messages: _ } = t();
	return /* @__PURE__ */ r("div", {
		...d,
		ref: f,
		"data-slot": "toast-viewport",
		className: n("slr-toast-viewport", e),
		onPointerEnter: (e) => {
			s == null || s(e), h();
		},
		onPointerLeave: (e) => {
			c == null || c(e), e.currentTarget.contains(document.activeElement) || g();
		},
		onFocus: (e) => {
			l == null || l(e), h();
		},
		onBlur: (e) => {
			u == null || u(e), e.currentTarget.contains(e.relatedTarget) || g();
		},
		children: p.map((e) => /* @__PURE__ */ i("div", {
			role: e.variant === "danger" ? "alert" : "status",
			"aria-atomic": "true",
			"data-slot": "toast",
			"data-variant": e.variant ?? "default",
			className: "slr-toast",
			children: [
				/* @__PURE__ */ i("div", {
					className: "slr-toast__body",
					children: [/* @__PURE__ */ r("div", {
						className: "slr-toast__title",
						children: e.title
					}), e.description && /* @__PURE__ */ r("div", {
						className: "slr-toast__description",
						children: e.description
					})]
				}),
				e.action,
				/* @__PURE__ */ r("button", {
					type: "button",
					"aria-label": a ?? _.dismissNotification,
					className: "slr-toast__close",
					onClick: () => m(e.id),
					children: "×"
				})
			]
		}, e.id))
	});
});
l.displayName = "ToastViewport";
export { s as ToastProvider, l as ToastViewport, c as useToast };

//# sourceMappingURL=toast.js.map