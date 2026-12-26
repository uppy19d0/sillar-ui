import { jsxs as x, Fragment as N, jsx as n } from "react/jsx-runtime";
import * as p from "react";
import { u as y } from "./internal-DqU2Y-Nf.js";
import { u as S, m as v } from "./roving-focus-DyQLs8l5.js";
import { composeRefs as C } from "./slot.js";
import { cn as g } from "./utils.js";
const I = p.forwardRef(({ checked: o, defaultChecked: s = !1, onCheckedChange: R, className: c, onClick: t, disabled: a, type: m, children: k, name: f, form: r, value: i = "on", ...d }, e) => {
  const [u, h] = y({ value: o, defaultValue: s, onChange: R });
  return /* @__PURE__ */ x(N, { children: [
    /* @__PURE__ */ n("button", { ...d, ref: e, type: m ?? "button", role: "checkbox", "aria-checked": u, disabled: a, "data-slot": "checkbox", "data-state": u ? "checked" : "unchecked", className: g("slr-checkbox", c), onClick: (l) => {
      t == null || t(l), !l.defaultPrevented && !a && h(!u);
    }, children: k ?? /* @__PURE__ */ n("span", { "aria-hidden": "true", className: "slr-checkbox__indicator", children: "✓" }) }),
    f && /* @__PURE__ */ n("input", { type: "checkbox", name: f, form: r, value: i, checked: u, disabled: a, readOnly: !0, hidden: !0 })
  ] });
});
I.displayName = "Checkbox";
const w = p.createContext(null);
function P(o) {
  const s = p.useContext(w);
  if (!s) throw new Error(`${o} must be rendered inside RadioGroup.`);
  return s;
}
const T = p.forwardRef(({ value: o, defaultValue: s = "", onValueChange: R, name: c, disabled: t = !1, orientation: a = "vertical", loop: m = !0, className: k, children: f, ...r }, i) => {
  const [d, e] = y({ value: o, defaultValue: s, onChange: R }), u = p.useRef(null), h = S(u, '[role="radio"]:not(:disabled)', d), l = p.useMemo(() => ({ value: d, setValue: e, name: c, disabled: t, tabStop: h, orientation: a, loop: m }), [t, m, c, a, d, e, h]);
  return /* @__PURE__ */ n(w.Provider, { value: l, children: /* @__PURE__ */ n("div", { ...r, ref: C(u, i), role: "radiogroup", "aria-orientation": a, "data-slot": "radio-group", "data-orientation": a, className: g("slr-radio-group", k), children: f }) });
});
T.displayName = "RadioGroup";
const _ = p.forwardRef(({ value: o, disabled: s, className: R, onClick: c, onKeyDown: t, type: a, children: m, ...k }, f) => {
  const r = P("RadioGroupItem"), i = r.value === o, d = r.disabled || s;
  return /* @__PURE__ */ x("button", { ...k, ref: f, type: a ?? "button", role: "radio", "aria-checked": i, disabled: d, tabIndex: (r.tabStop === null ? i || !r.value : r.tabStop === o) ? 0 : -1, "data-value": o, "data-slot": "radio-group-item", "data-state": i ? "checked" : "unchecked", className: g("slr-radio", R), onClick: (e) => {
    c == null || c(e), !e.defaultPrevented && !d && r.setValue(o);
  }, onKeyDown: (e) => {
    if (t == null || t(e), e.defaultPrevented) return;
    const h = ["ArrowUp", window.getComputedStyle(e.currentTarget).direction === "rtl" ? "ArrowRight" : "ArrowLeft"];
    if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
    const l = e.currentTarget.closest('[role="radiogroup"]'), A = Array.from((l == null ? void 0 : l.querySelectorAll('[role="radio"]:not(:disabled)')) ?? []), G = e.key === "Home" ? "first" : e.key === "End" ? "last" : h.includes(e.key) ? "previous" : "next";
    e.preventDefault();
    const b = v(A, e.currentTarget, { direction: G, loop: r.loop });
    b == null || b.focus(), b == null || b.click();
  }, children: [
    m ?? /* @__PURE__ */ n("span", { "aria-hidden": "true", className: "slr-radio__indicator" }),
    r.name && /* @__PURE__ */ n("input", { type: "radio", name: r.name, value: o, checked: i, disabled: d, readOnly: !0, hidden: !0 })
  ] });
});
_.displayName = "RadioGroupItem";
export {
  I as Checkbox,
  T as RadioGroup,
  _ as RadioGroupItem
};
//# sourceMappingURL=choice.js.map
