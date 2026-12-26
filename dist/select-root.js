import { jsxs as E, jsx as S } from "react/jsx-runtime";
import * as n from "react";
import { a as D, u as P } from "./internal-DqU2Y-Nf.js";
import { a as F } from "./dismissable-layer-Dnx1pVDz.js";
import { P as G } from "./portal-DEB9SKy7.js";
import { a as z, c as $ } from "./positioning-Dou4VK0g.js";
import { m as B } from "./roving-focus-DyQLs8l5.js";
import { useLocale as J } from "./locale.js";
import { composeRefs as L } from "./slot.js";
import { cn as I } from "./utils.js";
function V(e) {
  return e.trim().toLocaleLowerCase();
}
function M(e, t) {
  return Array.from(e.querySelectorAll(t)).filter((r) => r.getAttribute("aria-disabled") !== "true" && !r.hasAttribute("disabled")).map((r) => {
    var l;
    return {
      element: r,
      textValue: r.dataset.textValue ?? ((l = r.textContent) == null ? void 0 : l.trim()) ?? ""
    };
  });
}
function Q(e, t, r) {
  var d;
  const l = V(t);
  if (!l || e.length === 0) return null;
  const s = e.findIndex(({ element: f }) => f === r);
  return ((d = [...e.slice(s + 1), ...e.slice(0, s + 1)].find(({ textValue: f }) => V(f).startsWith(l))) == null ? void 0 : d.element) ?? null;
}
function X(e) {
  return e.key.length === 1 && !e.altKey && !e.ctrlKey && !e.metaKey;
}
const q = n.createContext(null);
function N(e) {
  const t = n.useContext(q);
  if (!t) throw new Error(`${e} must be rendered inside SelectRoot.`);
  return t;
}
function de({ value: e, defaultValue: t = "", onValueChange: r, open: l, defaultOpen: s = !1, onOpenChange: p, disabled: d = !1, required: f = !1, name: c, form: R, children: i }) {
  const [a, h] = P({ value: e, defaultValue: t, onChange: r }), [u, m] = P({ value: l, defaultValue: s, onChange: p }), [x, w] = n.useState({ value: "", label: "" }), o = n.useRef(null), g = n.useId(), v = n.useMemo(() => W(i, a), [i, a]), y = x.value === a ? x.label : v, b = n.useCallback((A) => w({ value: a, label: A }), [a]), C = n.useCallback((A, j) => {
    var k;
    h(A), w({ value: A, label: j }), m(!1), (k = o.current) == null || k.focus({ preventScroll: !0 });
  }, [h, m]), T = n.useMemo(() => ({ value: a, label: y, setValue: C, setLabel: b, open: u, setOpen: m, disabled: d, required: f, triggerRef: o, contentId: g, name: c }), [g, d, y, c, f, u, a, b, m, C]);
  return /* @__PURE__ */ E(q.Provider, { value: T, children: [
    i,
    c && /* @__PURE__ */ S("input", { type: "hidden", name: c, value: a, disabled: d, required: f, form: R })
  ] });
}
const Y = n.forwardRef(({ className: e, onClick: t, onKeyDown: r, disabled: l, type: s, children: p, ...d }, f) => {
  const c = N("SelectTrigger"), R = c.disabled || l;
  return /* @__PURE__ */ E("button", { ...d, ref: L(f, c.triggerRef), type: s ?? "button", role: "combobox", "aria-controls": c.open ? c.contentId : void 0, "aria-expanded": c.open, "aria-haspopup": "listbox", "aria-required": c.required || void 0, disabled: R, "data-slot": "select-trigger", "data-state": c.open ? "open" : "closed", className: I("slr-select-trigger", e), onClick: (i) => {
    t == null || t(i), !i.defaultPrevented && !R && c.setOpen(!c.open);
  }, onKeyDown: (i) => {
    r == null || r(i), !(i.defaultPrevented || R) && ["ArrowDown", "ArrowUp", "Enter", " "].includes(i.key) && (i.preventDefault(), c.setOpen(!0));
  }, children: [
    p,
    /* @__PURE__ */ S("span", { "aria-hidden": "true", className: "slr-select-trigger__chevron" })
  ] });
});
Y.displayName = "SelectTrigger";
function fe({ placeholder: e, className: t, ...r }) {
  const { messages: l } = J(), s = N("SelectValue");
  return /* @__PURE__ */ S("span", { ...r, "data-slot": "select-value", "data-placeholder": !s.value || void 0, className: I("slr-select-value", t), children: s.label || s.value || (e ?? l.selectOption) });
}
const Z = n.forwardRef(({ align: e = "start", sideOffset: t = 6, collisionPadding: r = 8, loop: l = !0, portalContainer: s, className: p, style: d, onKeyDown: f, children: c, ...R }, i) => {
  const a = N("SelectContent"), h = n.useRef(null), [u, m] = n.useState({ side: "bottom", style: { visibility: "hidden" } }), x = n.useRef(""), w = n.useRef(null);
  return D(() => {
    if (!a.open) return;
    const o = a.triggerRef.current, g = h.current;
    return !o || !g ? void 0 : z(o, g, () => m($(o.getBoundingClientRect(), { width: g.offsetWidth, height: g.offsetHeight }, { width: window.innerWidth, height: window.innerHeight }, { side: "bottom", align: e, sideOffset: t, collisionPadding: r, matchAnchorWidth: !0, direction: window.getComputedStyle(o).direction === "rtl" ? "rtl" : "ltr" })));
  }, [e, r, a.open, a.triggerRef, t]), n.useEffect(() => {
    if (!a.open || !h.current) return;
    const o = h.current, g = F(o, { branches: [a.triggerRef.current], onDismiss: () => a.setOpen(!1), onEscapeKeyDown: (y) => {
      var b;
      y.preventDefault(), a.setOpen(!1), (b = a.triggerRef.current) == null || b.focus({ preventScroll: !0 });
    } }), v = requestAnimationFrame(() => {
      var b;
      const y = O(o);
      (b = y.find((C) => C.dataset.value === a.value) ?? y[0]) == null || b.focus();
    });
    return () => {
      cancelAnimationFrame(v), w.current && clearTimeout(w.current), x.current = "", g();
    };
  }, [a.open, a.setOpen, a.triggerRef, a.value]), !a.open || typeof document > "u" ? null : /* @__PURE__ */ S(G, { container: s, children: /* @__PURE__ */ S("div", { ...R, ref: L(h, i), id: a.contentId, role: "listbox", tabIndex: -1, "data-slot": "select-content", "data-side": u.side, className: I("slr-select-content", p), style: { ...u.style, ...d }, onKeyDown: (o) => {
    var y, b, C;
    if (f == null || f(o), o.defaultPrevented) return;
    const g = O(o.currentTarget), v = document.activeElement;
    if (o.key === "Escape" || o.key === "Tab") {
      o.key === "Escape" && o.preventDefault(), (y = a.triggerRef.current) == null || y.focus({ preventScroll: !0 }), a.setOpen(!1);
      return;
    }
    if (["ArrowDown", "ArrowUp", "Home", "End"].includes(o.key)) {
      o.preventDefault();
      const T = o.key === "ArrowDown" ? "next" : o.key === "ArrowUp" ? "previous" : o.key === "Home" ? "first" : "last";
      (b = B(g, v, { direction: T, loop: l })) == null || b.focus();
      return;
    }
    X(o.nativeEvent) && (o.key !== " " || x.current) && (o.preventDefault(), x.current += o.key, w.current && clearTimeout(w.current), w.current = setTimeout(() => {
      x.current = "";
    }, 700), (C = Q(M(o.currentTarget, '[role="option"]'), x.current, v)) == null || C.focus());
  }, children: c }) });
});
Z.displayName = "SelectContent";
function O(e) {
  return Array.from(e.querySelectorAll('[role="option"]:not([aria-disabled="true"])'));
}
const H = n.forwardRef(({ value: e, textValue: t, disabled: r, className: l, onClick: s, onPointerMove: p, children: d, type: f, ...c }, R) => {
  const i = N("SelectItem"), a = i.value === e, h = n.useRef(null);
  return D(() => {
    var u, m;
    a && i.setLabel(t ?? ((m = (u = h.current) == null ? void 0 : u.textContent) == null ? void 0 : m.trim()) ?? e);
  }, [i.setLabel, a, t, e]), /* @__PURE__ */ E("button", { ...c, ref: L(R, h), type: f ?? "button", role: "option", "aria-selected": a, "aria-disabled": r || void 0, disabled: r, tabIndex: -1, "data-slot": "select-item", "data-state": a ? "checked" : "unchecked", "data-value": e, "data-text-value": t, className: I("slr-select-item", l), onPointerMove: (u) => {
    p == null || p(u), !u.defaultPrevented && !r && u.currentTarget.focus();
  }, onClick: (u) => {
    var m;
    s == null || s(u), !u.defaultPrevented && !r && i.setValue(e, t ?? ((m = u.currentTarget.textContent) == null ? void 0 : m.trim()) ?? e);
  }, children: [
    /* @__PURE__ */ S("span", { "aria-hidden": "true", className: "slr-select-item__check", children: a ? "✓" : "" }),
    d
  ] });
});
H.displayName = "SelectItem";
const U = n.createContext(void 0), K = n.forwardRef(({ className: e, children: t, "aria-label": r, "aria-labelledby": l, ...s }, p) => {
  const d = n.useId();
  return /* @__PURE__ */ S(U.Provider, { value: d, children: /* @__PURE__ */ S("div", { ...s, ref: p, role: "group", "aria-label": r, "aria-labelledby": r ? l : l ?? d, "data-slot": "select-group", className: I("slr-select-group", e), children: t }) });
});
K.displayName = "SelectGroup";
const ee = n.forwardRef(({ className: e, id: t, ...r }, l) => {
  const s = n.useContext(U);
  return /* @__PURE__ */ S("div", { ...r, ref: l, id: t ?? s, "data-slot": "select-label", className: I("slr-select-label", e) });
});
ee.displayName = "SelectLabel";
const te = n.forwardRef(({ className: e, ...t }, r) => /* @__PURE__ */ S("div", { ...t, ref: r, role: "separator", "aria-orientation": "horizontal", "data-slot": "select-separator", className: I("slr-select-separator", e) }));
te.displayName = "SelectSeparator";
function W(e, t) {
  let r = "";
  return n.Children.forEach(e, (l) => {
    if (r || !n.isValidElement(l)) return;
    const s = l.props;
    if (l.type === H && s.value === t) {
      r = s.textValue ?? _(s.children) ?? t;
      return;
    }
    s.children && (r = W(s.children, t));
  }), r;
}
function _(e) {
  return n.Children.toArray(e).map((t) => typeof t == "string" || typeof t == "number" ? String(t) : n.isValidElement(t) ? _(t.props.children) : "").join("").trim();
}
export {
  Z as SelectContent,
  K as SelectGroup,
  H as SelectItem,
  ee as SelectLabel,
  de as SelectRoot,
  te as SelectSeparator,
  Y as SelectTrigger,
  fe as SelectValue
};
//# sourceMappingURL=select-root.js.map
