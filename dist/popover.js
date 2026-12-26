import { jsx as v } from "react/jsx-runtime";
import * as r from "react";
import { a as j, g as E, u as q } from "./internal-DqU2Y-Nf.js";
import { a as D } from "./dismissable-layer-Dnx1pVDz.js";
import { P as M } from "./portal-DEB9SKy7.js";
import { a as U, c as V } from "./positioning-Dou4VK0g.js";
import { Slot as $, composeRefs as B } from "./slot.js";
import { cn as z } from "./utils.js";
const N = r.createContext(null);
function w(o) {
  const n = r.useContext(N);
  if (!n) throw new Error(`${o} must be rendered inside Popover.`);
  return n;
}
function re({ open: o, defaultOpen: n = !1, onOpenChange: c, children: a }) {
  const [i, t] = q({ value: o, defaultValue: n, onChange: c }), u = r.useRef(null), l = r.useRef(!1), f = r.useId(), P = r.useId(), h = r.useMemo(() => ({ open: i, setOpen: t, triggerRef: u, openedByTriggerRef: l, triggerId: f, contentId: P }), [P, i, t, f]);
  return /* @__PURE__ */ v(N.Provider, { value: h, children: a });
}
const G = r.forwardRef(({ asChild: o = !1, onClick: n, type: c, ...a }, i) => {
  const t = w("PopoverTrigger");
  return /* @__PURE__ */ v(o ? $ : "button", { ...a, ref: B(i, t.triggerRef), id: a.id ?? t.triggerId, type: o ? void 0 : c ?? "button", "aria-haspopup": "dialog", "aria-expanded": t.open, "aria-controls": t.open ? t.contentId : void 0, "data-state": t.open ? "open" : "closed", onClick: (l) => {
    n == null || n(l), !l.defaultPrevented && (t.openedByTriggerRef.current = !t.open, t.setOpen(!t.open));
  } });
});
G.displayName = "PopoverTrigger";
const J = r.forwardRef(({ side: o = "bottom", align: n = "center", sideOffset: c = 8, collisionPadding: a = 8, portalContainer: i, className: t, style: u, onEscapeKeyDown: l, onKeyDown: f, children: P, "aria-label": h, "aria-labelledby": F, ...O }, A) => {
  const d = w("PopoverContent"), x = r.useRef(null), [H, L] = r.useState(), { open: C, setOpen: b, triggerRef: y, openedByTriggerRef: I } = d, R = r.useRef(l);
  R.current = l;
  const [S, W] = r.useState({ side: o, style: { visibility: "hidden" } });
  j(() => {
    if (!d.open) return;
    const e = d.triggerRef.current, s = x.current;
    return !e || !s ? void 0 : (L(e.id || void 0), U(e, s, () => W(V(e.getBoundingClientRect(), { width: s.offsetWidth, height: s.offsetHeight }, { width: window.innerWidth, height: window.innerHeight }, { side: o, align: n, sideOffset: c, collisionPadding: a, direction: window.getComputedStyle(e).direction === "rtl" ? "rtl" : "ltr" }))));
  }, [n, a, d.open, d.triggerRef, o, c]), r.useEffect(() => {
    const e = x.current;
    if (!C || !e) return;
    const s = D(e, {
      branches: [y.current],
      onDismiss: () => b(!1),
      onEscapeKeyDown: (m) => {
        var g, T;
        (g = R.current) == null || g.call(R, m), !m.defaultPrevented && (m.preventDefault(), b(!1), (T = y.current) == null || T.focus({ preventScroll: !0 }));
      }
    }), p = I.current && !e.contains(document.activeElement) ? requestAnimationFrame(() => {
      e.contains(document.activeElement) || (E(e)[0] ?? e).focus({ preventScroll: !0 });
    }) : 0;
    return I.current = !1, () => {
      cancelAnimationFrame(p), s();
    };
  }, [C, I, b, y]);
  const _ = (e) => {
    var g;
    f == null || f(e);
    const s = e.currentTarget;
    if (e.defaultPrevented || e.key !== "Tab" || !s.contains(e.target)) return;
    const p = E(s), m = e.shiftKey ? p[0] : p.at(-1);
    p.length > 0 && document.activeElement !== m && !(e.shiftKey && document.activeElement === s) || (e.shiftKey && e.preventDefault(), (g = y.current) == null || g.focus({ preventScroll: !0 }), b(!1));
  };
  return !d.open || typeof document > "u" ? null : /* @__PURE__ */ v(M, { container: i, children: /* @__PURE__ */ v("div", { ...O, ref: B(x, A), id: d.contentId, role: "dialog", "aria-label": h, "aria-labelledby": F ?? (h ? void 0 : H), tabIndex: -1, onKeyDown: _, "data-slot": "popover-content", "data-state": "open", "data-side": S.side, className: z("slr-popover__content", t), style: { ...S.style, ...u }, children: P }) });
});
J.displayName = "PopoverContent";
const K = r.forwardRef(({ onClick: o, type: n, ...c }, a) => {
  const i = w("PopoverClose");
  return /* @__PURE__ */ v("button", { ...c, ref: a, type: n ?? "button", onClick: (t) => {
    var u;
    o == null || o(t), t.defaultPrevented || (i.setOpen(!1), (u = i.triggerRef.current) == null || u.focus());
  } });
});
K.displayName = "PopoverClose";
export {
  re as Popover,
  K as PopoverClose,
  J as PopoverContent,
  G as PopoverTrigger
};
//# sourceMappingURL=popover.js.map
