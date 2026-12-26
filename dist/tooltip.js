import * as e from "react";
import { n, r } from "./internal-DZrwZgYf.js";
import { t } from "./portal-BgGQNZ4s.js";
import { n as i, t as a } from "./positioning-DmS1QScZ.js";
import { Slot as o, composeRefs as s } from "./slot.js";
import { cn as c } from "./utils.js";
import { jsx as l } from "react/jsx-runtime";
// src/tooltip.tsx
var u = e.createContext(null);
function d(n) {
	let r = e.useContext(u);
	if (!r) throw Error(`${n} must be rendered inside Tooltip.`);
	return r;
}
function f({ open: r, defaultOpen: t = !1, onOpenChange: i, delayDuration: a = 500, children: o }) {
	let [s, c] = n({
		value: r,
		defaultValue: t,
		onChange: i
	}), d = e.useRef(null), f = e.useRef(null), p = e.useId(), m = e.useCallback(() => {
		d.current !== null && window.clearTimeout(d.current), d.current = null, c(!1);
	}, [c]), h = e.useCallback(() => {
		d.current !== null && window.clearTimeout(d.current), d.current = null;
	}, []), g = e.useCallback(() => {
		d.current !== null && window.clearTimeout(d.current), d.current = window.setTimeout(() => c(!1), 120);
	}, [c]), _ = e.useCallback(() => {
		d.current !== null && window.clearTimeout(d.current), d.current = window.setTimeout(() => c(!0), a);
	}, [a, c]);
	e.useEffect(() => () => {
		d.current !== null && window.clearTimeout(d.current);
	}, []);
	let v = e.useMemo(() => ({
		open: s,
		setOpenSoon: _,
		keepOpen: h,
		closeSoon: g,
		close: m,
		triggerRef: f,
		contentId: p
	}), [
		m,
		g,
		p,
		h,
		s,
		_
	]);
	return e.useEffect(() => {
		if (!s) return;
		let e = (e) => {
			e.key === "Escape" && (e.preventDefault(), m());
		};
		return document.addEventListener("keydown", e, !0), () => document.removeEventListener("keydown", e, !0);
	}, [m, s]), /* @__PURE__ */ l(u.Provider, {
		value: v,
		children: o
	});
}
var p = e.forwardRef(({ asChild: e = !1, onPointerEnter: n, onPointerLeave: r, onFocus: t, onBlur: i, onKeyDown: a, ...c }, u) => {
	let f = d("TooltipTrigger");
	return /* @__PURE__ */ l(e ? o : "button", {
		...c,
		ref: s(u, f.triggerRef),
		"aria-describedby": [c["aria-describedby"], f.open && f.contentId].filter(Boolean).join(" ") || void 0,
		"data-state": f.open ? "open" : "closed",
		onPointerEnter: (e) => {
			n == null || n(e), e.defaultPrevented || f.setOpenSoon();
		},
		onPointerLeave: (e) => {
			r == null || r(e), e.defaultPrevented || f.closeSoon();
		},
		onFocus: (e) => {
			t == null || t(e), e.defaultPrevented || f.setOpenSoon();
		},
		onBlur: (e) => {
			i == null || i(e), e.defaultPrevented || f.close();
		},
		onKeyDown: (e) => {
			a == null || a(e), !e.defaultPrevented && e.key === "Escape" && f.close();
		}
	});
});
p.displayName = "TooltipTrigger";
var m = e.forwardRef(({ side: n = "top", align: o = "center", sideOffset: u = 7, collisionPadding: f = 8, portalContainer: p, className: m, style: h, onPointerEnter: g, onPointerLeave: _, ...v }, y) => {
	let b = d("TooltipContent"), x = e.useRef(null), [S, C] = e.useState({
		side: n,
		style: { visibility: "hidden" }
	});
	return r(() => {
		if (!b.open) return;
		let e = b.triggerRef.current, r = x.current;
		return !e || !r ? void 0 : a(e, r, () => C(i(e.getBoundingClientRect(), {
			width: r.offsetWidth,
			height: r.offsetHeight
		}, {
			width: window.innerWidth,
			height: window.innerHeight
		}, {
			side: n,
			align: o,
			sideOffset: u,
			collisionPadding: f,
			direction: window.getComputedStyle(e).direction === "rtl" ? "rtl" : "ltr"
		})));
	}, [
		o,
		f,
		b.open,
		b.triggerRef,
		n,
		u
	]), !b.open || typeof document > "u" ? null : /* @__PURE__ */ l(t, {
		container: p,
		children: /* @__PURE__ */ l("div", {
			...v,
			ref: s(x, y),
			id: b.contentId,
			role: "tooltip",
			"data-slot": "tooltip-content",
			"data-state": "open",
			"data-side": S.side,
			onPointerEnter: (e) => {
				g == null || g(e), b.keepOpen();
			},
			onPointerLeave: (e) => {
				_ == null || _(e), b.closeSoon();
			},
			className: c("slr-tooltip__content", m),
			style: {
				...S.style,
				...h
			}
		})
	});
});
m.displayName = "TooltipContent";
export { f as Tooltip, m as TooltipContent, p as TooltipTrigger };

//# sourceMappingURL=tooltip.js.map