import * as e from "react";
import { n as r, r as n, t } from "./internal-DZrwZgYf.js";
import { t as i } from "./dismissable-layer-DuWHYV9f.js";
import { t as a } from "./portal-BgGQNZ4s.js";
import { n as o, t as s } from "./positioning-DmS1QScZ.js";
import { Slot as c, composeRefs as l } from "./slot.js";
import { cn as u } from "./utils.js";
import { jsx as d } from "react/jsx-runtime";
// src/popover.tsx
var f = e.createContext(null);
function p(r) {
	let n = e.useContext(f);
	if (!n) throw Error(`${r} must be rendered inside Popover.`);
	return n;
}
function m({ open: n, defaultOpen: t = !1, onOpenChange: i, children: a }) {
	let [o, s] = r({
		value: n,
		defaultValue: t,
		onChange: i
	}), c = e.useRef(null), l = e.useRef(!1), u = e.useId(), p = e.useId(), m = e.useMemo(() => ({
		open: o,
		setOpen: s,
		triggerRef: c,
		openedByTriggerRef: l,
		triggerId: u,
		contentId: p
	}), [
		p,
		o,
		s,
		u
	]);
	return /* @__PURE__ */ d(f.Provider, {
		value: m,
		children: a
	});
}
var h = e.forwardRef(({ asChild: e = !1, onClick: r, type: n, ...t }, i) => {
	let a = p("PopoverTrigger");
	return /* @__PURE__ */ d(e ? c : "button", {
		...t,
		ref: l(i, a.triggerRef),
		id: t.id ?? a.triggerId,
		type: e ? void 0 : n ?? "button",
		"aria-haspopup": "dialog",
		"aria-expanded": a.open,
		"aria-controls": a.open ? a.contentId : void 0,
		"data-state": a.open ? "open" : "closed",
		onClick: (e) => {
			r == null || r(e), e.defaultPrevented || (a.openedByTriggerRef.current = !a.open, a.setOpen(!a.open));
		}
	});
});
h.displayName = "PopoverTrigger";
var g = e.forwardRef(({ side: r = "bottom", align: c = "center", sideOffset: f = 8, collisionPadding: m = 8, portalContainer: h, className: g, style: _, onEscapeKeyDown: v, onKeyDown: y, children: b, "aria-label": x, "aria-labelledby": S, ...C }, w) => {
	let T = p("PopoverContent"), E = e.useRef(null), [D, O] = e.useState(), { open: k, setOpen: A, triggerRef: j, openedByTriggerRef: M } = T, N = e.useRef(v);
	N.current = v;
	let [P, F] = e.useState({
		side: r,
		style: { visibility: "hidden" }
	});
	n(() => {
		if (!T.open) return;
		let e = T.triggerRef.current, n = E.current;
		return !e || !n ? void 0 : (O(e.id || void 0), s(e, n, () => F(o(e.getBoundingClientRect(), {
			width: n.offsetWidth,
			height: n.offsetHeight
		}, {
			width: window.innerWidth,
			height: window.innerHeight
		}, {
			side: r,
			align: c,
			sideOffset: f,
			collisionPadding: m,
			direction: window.getComputedStyle(e).direction === "rtl" ? "rtl" : "ltr"
		}))));
	}, [
		c,
		m,
		T.open,
		T.triggerRef,
		r,
		f
	]), e.useEffect(() => {
		let e = E.current;
		if (!k || !e) return;
		let r = i(e, {
			branches: [j.current],
			onDismiss: () => A(!1),
			onEscapeKeyDown: (e) => {
				var r, n;
				(r = N.current) == null || r.call(N, e), e.defaultPrevented || (e.preventDefault(), A(!1), (n = j.current) == null || n.focus({ preventScroll: !0 }));
			}
		}), n = M.current && !e.contains(document.activeElement) ? requestAnimationFrame(() => {
			e.contains(document.activeElement) || (t(e)[0] ?? e).focus({ preventScroll: !0 });
		}) : 0;
		return M.current = !1, () => {
			cancelAnimationFrame(n), r();
		};
	}, [
		k,
		M,
		A,
		j
	]);
	let I = (e) => {
		var r;
		y == null || y(e);
		let n = e.currentTarget;
		if (e.defaultPrevented || e.key !== "Tab" || !n.contains(e.target)) return;
		let i = t(n), a = e.shiftKey ? i[0] : i.at(-1);
		i.length > 0 && document.activeElement !== a && !(e.shiftKey && document.activeElement === n) || (e.shiftKey && e.preventDefault(), (r = j.current) == null || r.focus({ preventScroll: !0 }), A(!1));
	};
	return !T.open || typeof document > "u" ? null : /* @__PURE__ */ d(a, {
		container: h,
		children: /* @__PURE__ */ d("div", {
			...C,
			ref: l(E, w),
			id: T.contentId,
			role: "dialog",
			"aria-label": x,
			"aria-labelledby": S ?? (x ? void 0 : D),
			tabIndex: -1,
			onKeyDown: I,
			"data-slot": "popover-content",
			"data-state": "open",
			"data-side": P.side,
			className: u("slr-popover__content", g),
			style: {
				...P.style,
				..._
			},
			children: b
		})
	});
});
g.displayName = "PopoverContent";
var _ = e.forwardRef(({ onClick: e, type: r, ...n }, t) => {
	let i = p("PopoverClose");
	return /* @__PURE__ */ d("button", {
		...n,
		ref: t,
		type: r ?? "button",
		onClick: (r) => {
			if (e == null || e(r), !r.defaultPrevented) {
				var n;
				i.setOpen(!1), (n = i.triggerRef.current) == null || n.focus();
			}
		}
	});
});
_.displayName = "PopoverClose";
export { m as Popover, _ as PopoverClose, g as PopoverContent, h as PopoverTrigger };

//# sourceMappingURL=popover.js.map