import { jsx as g, jsxs as R } from "react/jsx-runtime";
import * as c from "react";
import { u as T } from "./internal-DqU2Y-Nf.js";
import { m as E } from "./roving-focus-DyQLs8l5.js";
import { cn as x } from "./utils.js";
const N = c.createContext(null), _ = c.createContext(null);
function h(r) {
  const o = c.useContext(N);
  if (!o) throw new Error(`${r} must be rendered inside Accordion.`);
  return o;
}
function y(r) {
  const o = c.useContext(_);
  if (!o) throw new Error(`${r} must be rendered inside AccordionItem.`);
  return o;
}
const P = c.forwardRef(({
  type: r = "single",
  value: o,
  defaultValue: d,
  onValueChange: n,
  collapsible: i = !1,
  orientation: l = "vertical",
  loop: u = !0,
  className: m,
  children: a,
  ...s
}, v) => {
  const e = c.useCallback((t) => t === void 0 ? [] : Array.isArray(t) ? t : [t], []), [p, I] = T({ value: o === void 0 ? void 0 : e(o), defaultValue: e(d), onChange: (t) => n == null ? void 0 : n(r === "single" ? t[0] ?? "" : t) }), A = c.useCallback((t) => I((f) => {
    const w = f.includes(t);
    return r === "multiple" ? w ? f.filter((C) => C !== t) : [...f, t] : w ? i ? [] : f : [t];
  }), [i, I, r]), b = c.useMemo(() => ({ values: p, toggle: A, type: r, collapsible: i, orientation: l, loop: u }), [i, u, l, A, r, p]);
  return /* @__PURE__ */ g(N.Provider, { value: b, children: /* @__PURE__ */ g("div", { ...s, ref: v, "data-slot": "accordion", "data-orientation": l, className: x("slr-accordion", m), children: a }) });
});
P.displayName = "Accordion";
const $ = c.forwardRef(({ value: r, disabled: o, className: d, children: n, ...i }, l) => {
  const u = h("AccordionItem"), m = c.useId(), a = c.useMemo(() => ({ value: r, open: u.values.includes(r), disabled: !!o, triggerId: `${m}-trigger`, contentId: `${m}-content` }), [u.values, m, o, r]);
  return /* @__PURE__ */ g(_.Provider, { value: a, children: /* @__PURE__ */ g("div", { ...i, ref: l, "data-slot": "accordion-item", "data-state": a.open ? "open" : "closed", "data-disabled": o || void 0, className: x("slr-accordion__item", d), children: n }) });
});
$.displayName = "AccordionItem";
const k = c.forwardRef(({ className: r, onClick: o, onKeyDown: d, type: n, disabled: i, children: l, ...u }, m) => {
  const a = h("AccordionTrigger"), s = y("AccordionTrigger"), v = i || s.disabled;
  return /* @__PURE__ */ g("h3", { className: "slr-accordion__heading", children: /* @__PURE__ */ R("button", { ...u, ref: m, id: s.triggerId, type: n ?? "button", disabled: v, "aria-expanded": s.open, "aria-controls": s.contentId, "data-slot": "accordion-trigger", "data-state": s.open ? "open" : "closed", className: x("slr-accordion__trigger", r), onClick: (e) => {
    o == null || o(e), !e.defaultPrevented && !v && a.toggle(s.value);
  }, onKeyDown: (e) => {
    var f;
    if (d == null || d(e), e.defaultPrevented) return;
    const p = a.orientation === "vertical" ? "ArrowUp" : "ArrowLeft", I = a.orientation === "vertical" ? "ArrowDown" : "ArrowRight";
    if (![p, I, "Home", "End"].includes(e.key)) return;
    const A = e.currentTarget.closest('[data-slot="accordion"]'), b = Array.from((A == null ? void 0 : A.querySelectorAll('[data-slot="accordion-trigger"]:not(:disabled)')) ?? []), t = e.key === "Home" ? "first" : e.key === "End" ? "last" : e.key === p ? "previous" : "next";
    e.preventDefault(), (f = E(b, e.currentTarget, { direction: t, loop: a.loop })) == null || f.focus();
  }, children: [
    l,
    /* @__PURE__ */ g("span", { "aria-hidden": "true", className: "slr-accordion__chevron" })
  ] }) });
});
k.displayName = "AccordionTrigger";
const j = c.forwardRef(({ className: r, ...o }, d) => {
  const n = y("AccordionContent");
  return /* @__PURE__ */ g("div", { ...o, ref: d, id: n.contentId, role: "region", "aria-labelledby": n.triggerId, hidden: !n.open, "data-slot": "accordion-content", "data-state": n.open ? "open" : "closed", className: x("slr-accordion__content", r) });
});
j.displayName = "AccordionContent";
export {
  P as Accordion,
  j as AccordionContent,
  $ as AccordionItem,
  k as AccordionTrigger
};
//# sourceMappingURL=accordion.js.map
