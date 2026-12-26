import { jsx as r } from "react/jsx-runtime";
import * as a from "react";
import { u as x } from "./internal-DqU2Y-Nf.js";
import { cn as b } from "./utils.js";
const u = a.createContext(null);
function f(t) {
  const o = a.useContext(u);
  if (!o) throw new Error(`${t} must be rendered inside Collapsible.`);
  return o;
}
const v = a.forwardRef(
  ({ open: t, defaultOpen: o = !1, onOpenChange: n, disabled: e, className: i, children: l, ...s }, C) => {
    const [d, p] = x({ value: t, defaultValue: o, onChange: n }), c = a.useId(), m = a.useMemo(() => ({
      open: d,
      setOpen: (g) => {
        e || p(g);
      },
      disabled: !!e,
      contentId: c
    }), [c, e, d, p]);
    return /* @__PURE__ */ r(u.Provider, { value: m, children: /* @__PURE__ */ r("div", { ...s, ref: C, "data-slot": "collapsible", "data-state": d ? "open" : "closed", "data-disabled": e || void 0, className: b("slr-collapsible", i), children: l }) });
  }
);
v.displayName = "Collapsible";
const w = a.forwardRef(
  ({ onClick: t, type: o, disabled: n, ...e }, i) => {
    const l = f("CollapsibleTrigger");
    return /* @__PURE__ */ r("button", { ...e, ref: i, type: o ?? "button", disabled: n || l.disabled, "aria-expanded": l.open, "aria-controls": l.contentId, "data-slot": "collapsible-trigger", "data-state": l.open ? "open" : "closed", onClick: (s) => {
      t == null || t(s), s.defaultPrevented || l.setOpen(!l.open);
    } });
  }
);
w.displayName = "CollapsibleTrigger";
const N = a.forwardRef(
  ({ className: t, ...o }, n) => {
    const e = f("CollapsibleContent");
    return /* @__PURE__ */ r("div", { ...o, ref: n, id: e.contentId, hidden: !e.open, "data-slot": "collapsible-content", "data-state": e.open ? "open" : "closed", className: b("slr-collapsible__content", t) });
  }
);
N.displayName = "CollapsibleContent";
export {
  v as Collapsible,
  N as CollapsibleContent,
  w as CollapsibleTrigger
};
//# sourceMappingURL=collapsible.js.map
