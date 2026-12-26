import { jsx as m, jsxs as A } from "react/jsx-runtime";
import * as s from "react";
import { g as E, a as I, u as V } from "./internal-DqU2Y-Nf.js";
import { r as B, i as O, t as T, a as H, l as $, m as z } from "./layer-DZvrBSNS.js";
import { P as G } from "./portal-DEB9SKy7.js";
import { Slot as S, composeRefs as P } from "./slot.js";
import { cn as b } from "./utils.js";
function J(e, t) {
  const n = document.activeElement, l = B(e), r = () => {
    e.contains(document.activeElement) || (t.initialFocus ?? E(e)[0] ?? e).focus({ preventScroll: !0 });
  }, a = window.requestAnimationFrame(r), f = (o) => {
    var y, c;
    if (o.key === "Escape") {
      if (o.defaultPrevented || !O(e)) return;
      (y = t.onEscapeKeyDown) == null || y.call(t, o), o.defaultPrevented || (c = t.onDismiss) == null || c.call(t);
      return;
    }
    if (o.key !== "Tab" || o.defaultPrevented || !T(e)) return;
    const i = E(e);
    if (i.length === 0) {
      o.preventDefault(), e.focus();
      return;
    }
    const g = i[0], D = i[i.length - 1];
    if (o.shiftKey && (document.activeElement === g || !e.contains(document.activeElement)))
      o.preventDefault(), D.focus();
    else if (!o.shiftKey && document.activeElement === D)
      o.preventDefault(), g.focus();
    else {
      const v = o.shiftKey;
      window.setTimeout(() => {
        var d;
        if (!T(e) || e.contains(document.activeElement)) return;
        const p = E(e);
        (d = v ? p[p.length - 1] : p[0] ?? e) == null || d.focus({ preventScroll: !0 });
      }, 0);
    }
  }, u = (o) => {
    var g;
    const i = o.target;
    !T(e) || e.contains(i) || (g = i.closest) != null && g.call(i, H) || r();
  };
  return document.addEventListener("keydown", f), document.addEventListener("focusin", u), () => {
    var i;
    window.cancelAnimationFrame(a), document.removeEventListener("keydown", f), document.removeEventListener("focusin", u), l();
    const o = t.finalFocus ?? t.fallbackFocus ?? n;
    (i = o == null ? void 0 : o.focus) == null || i.call(o, { preventScroll: !0 });
  };
}
const L = s.createContext(null);
function h(e) {
  const t = s.useContext(L);
  if (!t) throw new Error(`${e} must be rendered inside Dialog.`);
  return t;
}
function ne({ open: e, defaultOpen: t = !1, onOpenChange: n, children: l }) {
  const [r, a] = V({
    value: e,
    defaultValue: t,
    onChange: n
  }), f = s.useRef(null), u = s.useId(), o = s.useId(), [i, g] = s.useState(0), [D, y] = s.useState(0), c = s.useCallback(() => (g((d) => d + 1), () => g((d) => Math.max(0, d - 1))), []), v = s.useCallback(() => (y((d) => d + 1), () => y((d) => Math.max(0, d - 1))), []), p = s.useMemo(() => ({
    open: r,
    setOpen: a,
    triggerRef: f,
    titleId: u,
    descriptionId: o,
    hasTitle: i > 0,
    hasDescription: D > 0,
    registerTitle: c,
    registerDescription: v
  }), [
    D,
    o,
    v,
    c,
    r,
    a,
    i,
    u
  ]);
  return /* @__PURE__ */ m(L.Provider, { value: p, children: l });
}
const Q = s.forwardRef(
  ({ asChild: e = !1, onClick: t, type: n, ...l }, r) => {
    const a = h("DialogTrigger");
    return /* @__PURE__ */ m(
      e ? S : "button",
      {
        ...l,
        ref: P(r, a.triggerRef),
        type: e ? void 0 : n ?? "button",
        "aria-haspopup": "dialog",
        "aria-expanded": a.open,
        "data-state": a.open ? "open" : "closed",
        onClick: (u) => {
          t == null || t(u), u.defaultPrevented || a.setOpen(!0);
        }
      }
    );
  }
);
Q.displayName = "DialogTrigger";
const U = s.forwardRef(
  ({ asChild: e = !1, onClick: t, type: n, ...l }, r) => {
    const a = h("DialogClose");
    return /* @__PURE__ */ m(
      e ? S : "button",
      {
        ...l,
        ref: r,
        type: e ? void 0 : n ?? "button",
        onClick: (u) => {
          t == null || t(u), u.defaultPrevented || a.setOpen(!1);
        }
      }
    );
  }
);
U.displayName = "DialogClose";
function W({ children: e, container: t, className: n, ...l }) {
  const { open: r } = h("DialogPortal");
  return !r || typeof document > "u" ? null : /* @__PURE__ */ m(G, { container: t, children: /* @__PURE__ */ m("div", { ...l, "data-slot": "dialog-portal", className: b("slr-dialog__portal", n), children: e }) });
}
const k = s.forwardRef(
  ({ className: e, onPointerDown: t, ...n }, l) => {
    const r = h("DialogOverlay");
    return /* @__PURE__ */ m(
      "div",
      {
        ...n,
        ref: l,
        "data-slot": "dialog-overlay",
        "data-state": r.open ? "open" : "closed",
        className: b("slr-dialog__overlay", e),
        onPointerDown: (a) => {
          var u;
          if (t == null || t(a), a.defaultPrevented || a.target !== a.currentTarget) return;
          const f = (u = a.currentTarget.parentElement) == null ? void 0 : u.querySelector('[data-slot="dialog-content"]');
          (!f || O(f)) && r.setOpen(!1);
        }
      }
    );
  }
);
k.displayName = "DialogOverlay";
const X = s.forwardRef(
  ({
    className: e,
    overlayClassName: t,
    children: n,
    portalContainer: l,
    initialFocusRef: r,
    finalFocusRef: a,
    onEscapeKeyDown: f,
    role: u = "dialog",
    "aria-label": o,
    "aria-labelledby": i,
    "aria-describedby": g,
    ...D
  }, y) => {
    const c = h("DialogContent"), v = s.useRef(null), p = s.useRef(c.setOpen), d = s.useRef(f), w = s.useRef(r), x = s.useRef(a);
    return p.current = c.setOpen, d.current = f, w.current = r, x.current = a, s.useEffect(() => {
      var C, N;
      if (!c.open) return;
      const R = v.current;
      if (!R) return;
      const F = R.closest('[data-slot="dialog-portal"]'), K = $(), M = F ? z(F) : () => {
      }, j = J(R, {
        initialFocus: (C = w.current) == null ? void 0 : C.current,
        finalFocus: (N = x.current) == null ? void 0 : N.current,
        fallbackFocus: c.triggerRef.current,
        onEscapeKeyDown: (q) => {
          var _;
          return (_ = d.current) == null ? void 0 : _.call(d, q);
        },
        onDismiss: () => p.current(!1)
      });
      return () => {
        M(), K(), j();
      };
    }, [c.open, c.triggerRef]), /* @__PURE__ */ A(W, { container: l, children: [
      /* @__PURE__ */ m(k, { className: t }),
      /* @__PURE__ */ m(
        "div",
        {
          ...D,
          ref: P(v, y),
          "data-slot": "dialog-content",
          "data-state": c.open ? "open" : "closed",
          role: u,
          "aria-modal": "true",
          "aria-label": o,
          "aria-labelledby": i ?? (!o && c.hasTitle ? c.titleId : void 0),
          "aria-describedby": g ?? (c.hasDescription ? c.descriptionId : void 0),
          tabIndex: -1,
          className: b("slr-dialog__content", e),
          children: n
        }
      )
    ] });
  }
);
X.displayName = "DialogContent";
const le = ({ className: e, ...t }) => /* @__PURE__ */ m("div", { "data-slot": "dialog-header", className: b("slr-dialog__header", e), ...t }), ie = ({ className: e, ...t }) => /* @__PURE__ */ m("div", { "data-slot": "dialog-footer", className: b("slr-dialog__footer", e), ...t }), Y = s.forwardRef(
  ({ className: e, ...t }, n) => {
    const { titleId: l, registerTitle: r } = h("DialogTitle");
    return I(() => r(), [r]), /* @__PURE__ */ m("h2", { ...t, ref: n, id: l, className: b("slr-dialog__title", e) });
  }
);
Y.displayName = "DialogTitle";
const Z = s.forwardRef(
  ({ className: e, ...t }, n) => {
    const { descriptionId: l, registerDescription: r } = h("DialogDescription");
    return I(() => r(), [r]), /* @__PURE__ */ m("p", { ...t, ref: n, id: l, className: b("slr-dialog__description", e) });
  }
);
Z.displayName = "DialogDescription";
export {
  ne as Dialog,
  U as DialogClose,
  X as DialogContent,
  Z as DialogDescription,
  ie as DialogFooter,
  le as DialogHeader,
  k as DialogOverlay,
  W as DialogPortal,
  Y as DialogTitle,
  Q as DialogTrigger
};
//# sourceMappingURL=dialog.js.map
