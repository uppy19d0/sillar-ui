import { jsx as w, jsxs as b } from "react/jsx-runtime";
import * as e from "react";
import { useLocale as N } from "./locale.js";
import { cn as _ } from "./utils.js";
const g = e.createContext(null);
function C(c) {
  const o = e.useContext(g);
  if (!o) throw new Error(`${c} must be rendered inside ToastProvider.`);
  return o;
}
function y({ children: c, duration: o = 5e3 }) {
  const [n, i] = e.useState([]), a = e.useRef(/* @__PURE__ */ new Map()), r = e.useRef(!1), u = e.useCallback((t) => {
    var l;
    const s = (l = a.current.get(t)) == null ? void 0 : l.handle;
    s != null && window.clearTimeout(s), a.current.delete(t);
  }, []), d = e.useCallback((t) => {
    u(t), i((s) => s.filter((l) => l.id !== t));
  }, [u]), f = e.useCallback((t, s) => {
    a.current.set(t, { remaining: s, startedAt: Date.now(), handle: r.current ? null : window.setTimeout(() => d(t), s) });
  }, [d]), p = e.useCallback((t) => {
    const s = t.id ?? `slr-toast-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    u(s), i((v) => [...v.filter((x) => x.id !== s), { ...t, id: s }]);
    const l = t.duration ?? o;
    return l > 0 && f(s, l), s;
  }, [u, o, f]), m = e.useCallback(() => {
    r.current || (r.current = !0, a.current.forEach((t) => {
      t.handle !== null && (window.clearTimeout(t.handle), t.handle = null, t.remaining = Math.max(0, t.remaining - (Date.now() - t.startedAt)));
    }));
  }, []), h = e.useCallback(() => {
    r.current && (r.current = !1, [...a.current].forEach(([t, s]) => f(t, Math.max(1e3, s.remaining))));
  }, [f]);
  e.useEffect(() => {
    n.length === 0 && (r.current = !1);
  }, [n.length]), e.useEffect(() => () => {
    a.current.forEach(({ handle: t }) => {
      t !== null && window.clearTimeout(t);
    });
  }, []);
  const T = e.useMemo(() => ({ toasts: n, toast: p, dismiss: d, pause: m, resume: h }), [d, m, h, p, n]);
  return /* @__PURE__ */ w(g.Provider, { value: T, children: c });
}
function D() {
  const { toast: c, dismiss: o } = C("useToast");
  return { toast: c, dismiss: o };
}
const k = e.forwardRef(({ className: c, closeLabel: o, onPointerEnter: n, onPointerLeave: i, onFocus: a, onBlur: r, ...u }, d) => {
  const { toasts: f, dismiss: p, pause: m, resume: h } = C("ToastViewport"), { messages: T } = N();
  return /* @__PURE__ */ w(
    "div",
    {
      ...u,
      ref: d,
      "data-slot": "toast-viewport",
      className: _("slr-toast-viewport", c),
      onPointerEnter: (t) => {
        n == null || n(t), m();
      },
      onPointerLeave: (t) => {
        i == null || i(t), t.currentTarget.contains(document.activeElement) || h();
      },
      onFocus: (t) => {
        a == null || a(t), m();
      },
      onBlur: (t) => {
        r == null || r(t), t.currentTarget.contains(t.relatedTarget) || h();
      },
      children: f.map((t) => /* @__PURE__ */ b("div", { role: t.variant === "danger" ? "alert" : "status", "aria-atomic": "true", "data-slot": "toast", "data-variant": t.variant ?? "default", className: "slr-toast", children: [
        /* @__PURE__ */ b("div", { className: "slr-toast__body", children: [
          /* @__PURE__ */ w("div", { className: "slr-toast__title", children: t.title }),
          t.description && /* @__PURE__ */ w("div", { className: "slr-toast__description", children: t.description })
        ] }),
        t.action,
        /* @__PURE__ */ w("button", { type: "button", "aria-label": o ?? T.dismissNotification, className: "slr-toast__close", onClick: () => p(t.id), children: "×" })
      ] }, t.id))
    }
  );
});
k.displayName = "ToastViewport";
export {
  y as ToastProvider,
  k as ToastViewport,
  D as useToast
};
//# sourceMappingURL=toast.js.map
