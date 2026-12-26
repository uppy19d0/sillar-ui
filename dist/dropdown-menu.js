import * as e from "react";
import { n as t, r as n } from "./internal-DZrwZgYf.js";
import { t as r } from "./dismissable-layer-DuWHYV9f.js";
import { t as i } from "./portal-BgGQNZ4s.js";
import { n as a, t as o } from "./positioning-DmS1QScZ.js";
import { t as s } from "./roving-focus-BXWQiTw_.js";
import { Slot as c, composeRefs as l } from "./slot.js";
import { cn as u } from "./utils.js";
import { jsx as d } from "react/jsx-runtime";
// src/dropdown-menu.tsx
var f = e.createContext(null), p = "[role=\"menuitem\"]:not([disabled]):not([aria-disabled=\"true\"])";
function m(t) {
	let n = e.useContext(f);
	if (!n) throw Error(`${t} must be rendered inside DropdownMenu.`);
	return n;
}
function h(e) {
	return Array.from(e.querySelectorAll(p));
}
function g({ open: n, defaultOpen: r = !1, onOpenChange: i, children: a }) {
	let [o, s] = t({
		value: n,
		defaultValue: r,
		onChange: i
	}), [c, l] = e.useState("first"), u = e.useRef(null), p = e.useId(), m = e.useMemo(() => ({
		open: o,
		setOpen: s,
		triggerRef: u,
		contentId: p,
		focusIntent: c,
		setFocusIntent: l
	}), [
		p,
		c,
		o,
		s
	]);
	return /* @__PURE__ */ d(f.Provider, {
		value: m,
		children: a
	});
}
var _ = e.forwardRef(({ asChild: e = !1, onClick: t, onKeyDown: n, type: r, ...i }, a) => {
	let o = m("DropdownMenuTrigger"), s = e ? c : "button", u = (e) => {
		o.setFocusIntent(e), o.setOpen(!0);
	};
	return /* @__PURE__ */ d(s, {
		...i,
		ref: l(a, o.triggerRef),
		type: e ? void 0 : r ?? "button",
		"aria-haspopup": "menu",
		"aria-expanded": o.open,
		"aria-controls": o.open ? o.contentId : void 0,
		"data-state": o.open ? "open" : "closed",
		onClick: (e) => {
			t == null || t(e), e.defaultPrevented || (o.open || o.setFocusIntent("first"), o.setOpen(!o.open));
		},
		onKeyDown: (e) => {
			n == null || n(e), e.defaultPrevented || (e.key === "ArrowDown" || e.key === "Enter" || e.key === " " ? (e.preventDefault(), u("first")) : e.key === "ArrowUp" && (e.preventDefault(), u("last")));
		}
	});
});
_.displayName = "DropdownMenuTrigger";
function v({ children: e, container: t }) {
	let { open: n } = m("DropdownMenuPortal");
	return !n || typeof document > "u" ? null : /* @__PURE__ */ d(i, {
		container: t,
		children: e
	});
}
var y = e.forwardRef(({ className: t, align: c = "start", side: f = "bottom", sideOffset: p = 6, collisionPadding: g = 8, avoidCollisions: _ = !0, portalContainer: v, style: y, onKeyDown: b, children: x, ...S }, C) => {
	let w = m("DropdownMenuContent"), T = e.useRef(null), E = e.useRef(w.setOpen), D = e.useRef({
		value: "",
		time: 0
	}), [O, k] = e.useState({
		side: f,
		style: { visibility: "hidden" }
	});
	return E.current = w.setOpen, n(() => {
		if (!w.open) return;
		let e = w.triggerRef.current, t = T.current;
		return !e || !t ? void 0 : o(e, t, () => {
			let n = window.getComputedStyle(e).direction;
			k(a(e.getBoundingClientRect(), {
				width: t.offsetWidth,
				height: t.offsetHeight
			}, {
				width: window.innerWidth,
				height: window.innerHeight
			}, {
				side: f,
				align: c,
				sideOffset: p,
				collisionPadding: g,
				avoidCollisions: _,
				direction: n === "rtl" ? "rtl" : "ltr",
				matchAnchorWidth: !0
			}));
		});
	}, [
		c,
		_,
		g,
		w.open,
		w.triggerRef,
		f,
		p
	]), e.useEffect(() => {
		if (!w.open) return;
		let e = window.requestAnimationFrame(() => {
			let e = T.current;
			if (!e) return;
			let t = h(e), n = w.focusIntent === "last" ? t.at(-1) : t[0];
			n == null || n.focus({ preventScroll: !0 });
		}), t = T.current ? r(T.current, {
			branches: [w.triggerRef.current],
			onDismiss: () => E.current(!1),
			onEscapeKeyDown: (e) => {
				var t;
				e.preventDefault(), E.current(!1), (t = w.triggerRef.current) == null || t.focus({ preventScroll: !0 });
			}
		}) : () => void 0;
		return () => {
			window.cancelAnimationFrame(e), t(), D.current = {
				value: "",
				time: 0
			};
		};
	}, [
		w.focusIntent,
		w.open,
		w.triggerRef
	]), !w.open || typeof document > "u" ? null : /* @__PURE__ */ d(i, {
		container: v,
		children: /* @__PURE__ */ d("div", {
			...S,
			ref: l(T, C),
			id: w.contentId,
			role: "menu",
			"data-slot": "dropdown-menu-content",
			"data-state": "open",
			"data-side": O.side,
			className: u("slr-dropdown__content", t),
			style: {
				...O.style,
				...y
			},
			onKeyDown: (e) => {
				if (b == null || b(e), e.defaultPrevented) return;
				let t = h(e.currentTarget), n = t.indexOf(document.activeElement);
				if (e.key === "Escape") {
					var r;
					e.preventDefault(), w.setOpen(!1), (r = w.triggerRef.current) == null || r.focus({ preventScroll: !0 });
				} else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
					var i;
					if (e.preventDefault(), t.length === 0) return;
					(i = s(t, t[n], { direction: e.key === "ArrowDown" ? "next" : "previous" })) == null || i.focus();
				} else if (e.key === "Home") {
					var a;
					e.preventDefault(), (a = s(t, t[n], { direction: "first" })) == null || a.focus();
				} else if (e.key === "End") {
					var o;
					e.preventDefault(), (o = s(t, t[n], { direction: "last" })) == null || o.focus();
				} else if (e.key === "Tab") {
					var c;
					(c = w.triggerRef.current) == null || c.focus({ preventScroll: !0 }), w.setOpen(!1);
				} else if (e.key.length === 1 && e.key !== " " && !e.ctrlKey && !e.metaKey && !e.altKey) {
					let r = Date.now(), i = r - D.current.time < 700 ? D.current.value : "", a = i.length > 0 && i.split("").every((t) => t === e.key.toLowerCase()) ? e.key.toLowerCase() : `${i}${e.key.toLowerCase()}`;
					D.current = {
						value: a,
						time: r
					};
					let o = [...t.slice(n + 1), ...t.slice(0, n + 1)].find((e) => (e.dataset.textValue ?? e.textContent ?? "").trim().toLocaleLowerCase().startsWith(a));
					o && (e.preventDefault(), o.focus());
				}
			},
			children: x
		})
	});
});
y.displayName = "DropdownMenuContent";
var b = e.forwardRef(({ className: e, inset: t, variant: n = "default", textValue: r, onClick: i, onPointerMove: a, type: o, ...s }, c) => {
	let l = m("DropdownMenuItem");
	return /* @__PURE__ */ d("button", {
		...s,
		ref: c,
		type: o ?? "button",
		role: "menuitem",
		tabIndex: -1,
		"data-inset": t || void 0,
		"data-variant": n,
		"data-text-value": r,
		className: u("slr-dropdown__item", e),
		onPointerMove: (e) => {
			a == null || a(e), !e.defaultPrevented && !e.currentTarget.disabled && e.currentTarget.focus();
		},
		onClick: (e) => {
			if (i == null || i(e), !e.defaultPrevented) {
				var t;
				l.setOpen(!1), (t = l.triggerRef.current) == null || t.focus({ preventScroll: !0 });
			}
		}
	});
});
b.displayName = "DropdownMenuItem";
function x(e) {
	return /* @__PURE__ */ d("div", {
		role: "group",
		"data-slot": "dropdown-menu-group",
		...e
	});
}
function S({ className: e, ...t }) {
	return /* @__PURE__ */ d("div", {
		"data-slot": "dropdown-menu-label",
		className: u("slr-dropdown__label", e),
		...t
	});
}
function C({ className: e, ...t }) {
	return /* @__PURE__ */ d("hr", {
		"data-slot": "dropdown-menu-separator",
		className: u("slr-dropdown__separator", e),
		...t
	});
}
export { g as DropdownMenu, y as DropdownMenuContent, x as DropdownMenuGroup, b as DropdownMenuItem, S as DropdownMenuLabel, v as DropdownMenuPortal, C as DropdownMenuSeparator, _ as DropdownMenuTrigger };

//# sourceMappingURL=dropdown-menu.js.map