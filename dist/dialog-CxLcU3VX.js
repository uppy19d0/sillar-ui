import * as e from "react";
import { n as t, r as n, t as r } from "./internal-DZrwZgYf.js";
import { a, i, n as o, r as c, s } from "./layer-Dx3VaSe-.js";
import { t as l } from "./portal-BgGQNZ4s.js";
import { Slot as u, composeRefs as d } from "./slot.js";
import { cn as f } from "./utils.js";
import { jsx as p, jsxs as m } from "react/jsx-runtime";
// src/dialog.tsx
var h = e.createContext(null);
function g(t) {
	let n = e.useContext(h);
	if (!n) throw Error(`${t} must be rendered inside Dialog.`);
	return n;
}
function _({ open: n, defaultOpen: r = !1, onOpenChange: a, children: i }) {
	let [o, c] = t({
		value: n,
		defaultValue: r,
		onChange: a
	}), s = e.useRef(null), l = e.useId(), u = e.useId(), [d, f] = e.useState(0), [m, g] = e.useState(0), _ = e.useCallback(() => (f((e) => e + 1), () => f((e) => Math.max(0, e - 1))), []), v = e.useCallback(() => (g((e) => e + 1), () => g((e) => Math.max(0, e - 1))), []), y = e.useMemo(() => ({
		open: o,
		setOpen: c,
		triggerRef: s,
		titleId: l,
		descriptionId: u,
		hasTitle: d > 0,
		hasDescription: m > 0,
		registerTitle: _,
		registerDescription: v
	}), [
		m,
		u,
		v,
		_,
		o,
		c,
		d,
		l
	]);
	return /* @__PURE__ */ p(h.Provider, {
		value: y,
		children: i
	});
}
var v = e.forwardRef(({ asChild: e = !1, onClick: t, type: n, ...r }, a) => {
	let i = g("DialogTrigger");
	return /* @__PURE__ */ p(e ? u : "button", {
		...r,
		ref: d(a, i.triggerRef),
		type: e ? void 0 : n ?? "button",
		"aria-haspopup": "dialog",
		"aria-expanded": i.open,
		"data-state": i.open ? "open" : "closed",
		onClick: (e) => {
			t == null || t(e), e.defaultPrevented || i.setOpen(!0);
		}
	});
});
v.displayName = "DialogTrigger";
var y = e.forwardRef(({ asChild: e = !1, onClick: t, type: n, ...r }, a) => {
	let i = g("DialogClose");
	return /* @__PURE__ */ p(e ? u : "button", {
		...r,
		ref: a,
		type: e ? void 0 : n ?? "button",
		onClick: (e) => {
			t == null || t(e), e.defaultPrevented || i.setOpen(!1);
		}
	});
});
y.displayName = "DialogClose";
function b({ children: e, container: t, className: n, ...r }) {
	let { open: a } = g("DialogPortal");
	return !a || typeof document > "u" ? null : /* @__PURE__ */ p(l, {
		container: t,
		children: /* @__PURE__ */ p("div", {
			...r,
			"data-slot": "dialog-portal",
			className: f("slr-dialog__portal", n),
			children: e
		})
	});
}
var x = e.forwardRef(({ className: e, onPointerDown: t, ...n }, r) => {
	let a = g("DialogOverlay");
	return /* @__PURE__ */ p("div", {
		...n,
		ref: r,
		"data-slot": "dialog-overlay",
		"data-state": a.open ? "open" : "closed",
		className: f("slr-dialog__overlay", e),
		onPointerDown: (e) => {
			var n;
			if (t == null || t(e), e.defaultPrevented || e.target !== e.currentTarget) return;
			let r = (n = e.currentTarget.parentElement) == null ? void 0 : n.querySelector("[data-slot=\"dialog-content\"]");
			(!r || o(r)) && a.setOpen(!1);
		}
	});
});
x.displayName = "DialogOverlay";
var S = e.forwardRef(({ className: t, overlayClassName: n, children: l, portalContainer: u, initialFocusRef: h, finalFocusRef: _, onEscapeKeyDown: v, role: y = "dialog", "aria-label": S, "aria-labelledby": C, "aria-describedby": w, ...T }, E) => {
	let D = g("DialogContent"), O = e.useRef(null), k = e.useRef(D.setOpen), A = e.useRef(v), j = e.useRef(h), M = e.useRef(_);
	return k.current = D.setOpen, A.current = v, j.current = h, M.current = _, e.useEffect(() => {
		var e, t;
		if (!D.open) return;
		let n = O.current;
		if (!n) return;
		let l = n.closest("[data-slot=\"dialog-portal\"]"), u = c(), d = l ? i(l) : () => void 0, f = (
		// src/internal/focus-scope.ts
		function(e, t) {
			let n = document.activeElement, i = a(e), c = () => {
				e.contains(document.activeElement) || (t.initialFocus ?? r(e)[0] ?? e).focus({ preventScroll: !0 });
			}, l = window.requestAnimationFrame(c), u = (n) => {
				if (n.key === "Escape") {
					var a, i;
					if (n.defaultPrevented || !o(e)) return;
					(a = t.onEscapeKeyDown) == null || a.call(t, n), n.defaultPrevented || (i = t.onDismiss) == null || i.call(t);
					return;
				}
				if (n.key !== "Tab" || n.defaultPrevented || !s(e)) return;
				let c = r(e);
				if (c.length === 0) {
					n.preventDefault(), e.focus();
					return;
				}
				let l = c[0], u = c[c.length - 1];
				if (n.shiftKey && (document.activeElement === l || !e.contains(document.activeElement))) n.preventDefault(), u.focus();
				else if (!n.shiftKey && document.activeElement === u) n.preventDefault(), l.focus();
				else {
					let t = n.shiftKey;
					window.setTimeout(() => {
						var n;
						if (!s(e) || e.contains(document.activeElement)) return;
						let a = r(e);
						(n = t ? a[a.length - 1] : a[0] ?? e) == null || n.focus({ preventScroll: !0 });
					}, 0);
				}
			}, d = (t) => {
				var n;
				let r = t.target;
				!s(e) || e.contains(r) || (n = r.closest) != null && n.call(r, "[data-slot=\"toast-viewport\"]") || c();
			};
			return document.addEventListener("keydown", u), document.addEventListener("focusin", d), () => {
				var e;
				window.cancelAnimationFrame(l), document.removeEventListener("keydown", u), document.removeEventListener("focusin", d), i();
				let r = t.finalFocus ?? t.fallbackFocus ?? n;
				r == null || (e = r.focus) == null || e.call(r, { preventScroll: !0 });
			};
		})(n, {
			initialFocus: (e = j.current) == null ? void 0 : e.current,
			finalFocus: (t = M.current) == null ? void 0 : t.current,
			fallbackFocus: D.triggerRef.current,
			onEscapeKeyDown: (e) => {
				var t;
				return (t = A.current) == null ? void 0 : t.call(A, e);
			},
			onDismiss: () => k.current(!1)
		});
		return () => {
			d(), u(), f();
		};
	}, [D.open, D.triggerRef]), /* @__PURE__ */ m(b, {
		container: u,
		children: [/* @__PURE__ */ p(x, { className: n }), /* @__PURE__ */ p("div", {
			...T,
			ref: d(O, E),
			"data-slot": "dialog-content",
			"data-state": D.open ? "open" : "closed",
			role: y,
			"aria-modal": "true",
			"aria-label": S,
			"aria-labelledby": C ?? (!S && D.hasTitle ? D.titleId : void 0),
			"aria-describedby": w ?? (D.hasDescription ? D.descriptionId : void 0),
			tabIndex: -1,
			className: f("slr-dialog__content", t),
			children: l
		})]
	});
});
S.displayName = "DialogContent";
var C = ({ className: e, ...t }) => /* @__PURE__ */ p("div", {
	"data-slot": "dialog-header",
	className: f("slr-dialog__header", e),
	...t
}), w = ({ className: e, ...t }) => /* @__PURE__ */ p("div", {
	"data-slot": "dialog-footer",
	className: f("slr-dialog__footer", e),
	...t
}), T = e.forwardRef(({ className: e, ...t }, r) => {
	let { titleId: a, registerTitle: i } = g("DialogTitle");
	return n(() => i(), [i]), /* @__PURE__ */ p("h2", {
		...t,
		ref: r,
		id: a,
		className: f("slr-dialog__title", e)
	});
});
T.displayName = "DialogTitle";
var E = e.forwardRef(({ className: e, ...t }, r) => {
	let { descriptionId: a, registerDescription: i } = g("DialogDescription");
	return n(() => i(), [i]), /* @__PURE__ */ p("p", {
		...t,
		ref: r,
		id: a,
		className: f("slr-dialog__description", e)
	});
});
E.displayName = "DialogDescription";
export { w as a, b as c, E as i, T as l, y as n, C as o, S as r, x as s, _ as t, v as u };

//# sourceMappingURL=dialog-CxLcU3VX.js.map