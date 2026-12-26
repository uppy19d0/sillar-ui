import { jsx as T } from "react/jsx-runtime";
import * as o from "react";
import { a as y, u as k } from "./internal-DqU2Y-Nf.js";
import { P as S } from "./portal-DEB9SKy7.js";
import { a as x, c as I } from "./positioning-Dou4VK0g.js";
import { Slot as O, composeRefs as h } from "./slot.js";
import { cn as v } from "./utils.js";
const R = o.createContext(null);
function b(u) {
  const r = o.useContext(R);
  if (!r) throw new Error(`${u} must be rendered inside Tooltip.`);
  return r;
}
function $({ open: u, defaultOpen: r = !1, onOpenChange: d, delayDuration: a = 500, children: f }) {
  const [s, i] = k({ value: u, defaultValue: r, onChange: d }), t = o.useRef(null), n = o.useRef(null), m = o.useId(), e = o.useCallback(() => {
    t.current !== null && window.clearTimeout(t.current), t.current = null, i(!1);
  }, [i]), l = o.useCallback(() => {
    t.current !== null && window.clearTimeout(t.current), t.current = null;
  }, []), w = o.useCallback(() => {
    t.current !== null && window.clearTimeout(t.current), t.current = window.setTimeout(() => i(!1), 120);
  }, [i]), g = o.useCallback(() => {
    t.current !== null && window.clearTimeout(t.current), t.current = window.setTimeout(() => i(!0), a);
  }, [a, i]);
  o.useEffect(() => () => {
    t.current !== null && window.clearTimeout(t.current);
  }, []);
  const C = o.useMemo(() => ({ open: s, setOpenSoon: g, keepOpen: l, closeSoon: w, close: e, triggerRef: n, contentId: m }), [e, w, m, l, s, g]);
  return o.useEffect(() => {
    if (!s) return;
    const c = (p) => {
      p.key === "Escape" && (p.preventDefault(), e());
    };
    return document.addEventListener("keydown", c, !0), () => document.removeEventListener("keydown", c, !0);
  }, [e, s]), /* @__PURE__ */ T(R.Provider, { value: C, children: f });
}
const N = o.forwardRef(({ asChild: u = !1, onPointerEnter: r, onPointerLeave: d, onFocus: a, onBlur: f, onKeyDown: s, ...i }, t) => {
  const n = b("TooltipTrigger");
  return /* @__PURE__ */ T(u ? O : "button", { ...i, ref: h(t, n.triggerRef), "aria-describedby": [i["aria-describedby"], n.open && n.contentId].filter(Boolean).join(" ") || void 0, "data-state": n.open ? "open" : "closed", onPointerEnter: (e) => {
    r == null || r(e), e.defaultPrevented || n.setOpenSoon();
  }, onPointerLeave: (e) => {
    d == null || d(e), e.defaultPrevented || n.closeSoon();
  }, onFocus: (e) => {
    a == null || a(e), e.defaultPrevented || n.setOpenSoon();
  }, onBlur: (e) => {
    f == null || f(e), e.defaultPrevented || n.close();
  }, onKeyDown: (e) => {
    s == null || s(e), !e.defaultPrevented && e.key === "Escape" && n.close();
  } });
});
N.displayName = "TooltipTrigger";
const j = o.forwardRef(({ side: u = "top", align: r = "center", sideOffset: d = 7, collisionPadding: a = 8, portalContainer: f, className: s, style: i, onPointerEnter: t, onPointerLeave: n, ...m }, e) => {
  const l = b("TooltipContent"), w = o.useRef(null), [g, C] = o.useState({ side: u, style: { visibility: "hidden" } });
  return y(() => {
    if (!l.open) return;
    const c = l.triggerRef.current, p = w.current;
    return !c || !p ? void 0 : x(c, p, () => C(I(c.getBoundingClientRect(), { width: p.offsetWidth, height: p.offsetHeight }, { width: window.innerWidth, height: window.innerHeight }, { side: u, align: r, sideOffset: d, collisionPadding: a, direction: window.getComputedStyle(c).direction === "rtl" ? "rtl" : "ltr" })));
  }, [r, a, l.open, l.triggerRef, u, d]), !l.open || typeof document > "u" ? null : /* @__PURE__ */ T(S, { container: f, children: /* @__PURE__ */ T("div", { ...m, ref: h(w, e), id: l.contentId, role: "tooltip", "data-slot": "tooltip-content", "data-state": "open", "data-side": g.side, onPointerEnter: (c) => {
    t == null || t(c), l.keepOpen();
  }, onPointerLeave: (c) => {
    n == null || n(c), l.closeSoon();
  }, className: v("slr-tooltip__content", s), style: { ...g.style, ...i } }) });
});
j.displayName = "TooltipContent";
export {
  $ as Tooltip,
  j as TooltipContent,
  N as TooltipTrigger
};
//# sourceMappingURL=tooltip.js.map
