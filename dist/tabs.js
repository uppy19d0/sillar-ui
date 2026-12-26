import { jsx as f } from "react/jsx-runtime";
import * as l from "react";
import { u as N } from "./internal-DqU2Y-Nf.js";
import { u as S, m as V } from "./roving-focus-DyQLs8l5.js";
import { composeRefs as _ } from "./slot.js";
import { cn as p } from "./utils.js";
const w = l.createContext(null);
function y(t) {
  const r = l.useContext(w);
  if (!r) throw new Error(`${t} must be rendered inside Tabs.`);
  return r;
}
function I(t, r) {
  return `${t}-tab-${encodeURIComponent(r)}`;
}
function h(t, r) {
  return `${t}-panel-${encodeURIComponent(r)}`;
}
const L = l.forwardRef(
  ({
    value: t,
    defaultValue: r,
    onValueChange: n,
    orientation: o = "horizontal",
    activationMode: s = "automatic",
    loop: i = !0,
    className: T,
    children: g,
    ...x
  }, a) => {
    const [d, e] = N({
      value: t,
      defaultValue: r ?? "",
      onChange: n
    }), c = l.useId(), u = l.useRef(null), m = S(u, '[role="tab"]:not(:disabled)', d), b = l.useMemo(() => ({
      value: d,
      setValue: e,
      orientation: o,
      activationMode: s,
      loop: i,
      tabStop: m,
      baseId: c
    }), [s, c, i, o, d, e, m]);
    return /* @__PURE__ */ f(w.Provider, { value: b, children: /* @__PURE__ */ f(
      "div",
      {
        ...x,
        ref: _(u, a),
        "data-slot": "tabs",
        "data-orientation": o,
        className: p("slr-tabs", T),
        children: g
      }
    ) });
  }
);
L.displayName = "Tabs";
const P = l.forwardRef(
  ({ className: t, ...r }, n) => {
    const { orientation: o } = y("TabsList");
    return /* @__PURE__ */ f(
      "div",
      {
        ...r,
        ref: n,
        role: "tablist",
        "aria-orientation": o,
        "data-slot": "tabs-list",
        "data-orientation": o,
        className: p("slr-tabs__list", t)
      }
    );
  }
);
P.displayName = "TabsList";
const $ = l.forwardRef(
  ({ value: t, className: r, disabled: n, onClick: o, onFocus: s, onKeyDown: i, type: T, ...g }, x) => {
    const a = y("TabsTrigger"), d = a.value === t;
    return /* @__PURE__ */ f(
      "button",
      {
        ...g,
        ref: x,
        id: I(a.baseId, t),
        type: T ?? "button",
        role: "tab",
        "aria-selected": d,
        "aria-controls": h(a.baseId, t),
        tabIndex: (a.tabStop === null ? d || !a.value : a.tabStop === t) ? 0 : -1,
        "data-value": t,
        disabled: n,
        "data-slot": "tabs-trigger",
        "data-state": d ? "active" : "inactive",
        "data-orientation": a.orientation,
        className: p("slr-tabs__trigger", r),
        onClick: (e) => {
          o == null || o(e), !e.defaultPrevented && !n && a.setValue(t);
        },
        onFocus: (e) => {
          s == null || s(e), !e.defaultPrevented && !n && a.activationMode === "automatic" && a.setValue(t);
        },
        onKeyDown: (e) => {
          var R;
          if (i == null || i(e), e.defaultPrevented) return;
          if (a.activationMode === "manual" && ["Enter", " "].includes(e.key)) {
            e.preventDefault(), a.setValue(t);
            return;
          }
          const c = a.orientation === "horizontal" && window.getComputedStyle(e.currentTarget).direction === "rtl", u = a.orientation === "horizontal" ? c ? "ArrowRight" : "ArrowLeft" : "ArrowUp", m = a.orientation === "horizontal" ? c ? "ArrowLeft" : "ArrowRight" : "ArrowDown";
          if (![u, m, "Home", "End"].includes(e.key)) return;
          const b = e.currentTarget.closest('[role="tablist"]'), A = Array.from((b == null ? void 0 : b.querySelectorAll('[role="tab"]:not([disabled])')) ?? []);
          e.preventDefault();
          const C = e.key === "Home" ? "first" : e.key === "End" ? "last" : e.key === u ? "previous" : "next";
          (R = V(A, e.currentTarget, { direction: C, loop: a.loop })) == null || R.focus();
        }
      }
    );
  }
);
$.displayName = "TabsTrigger";
const z = l.forwardRef(
  ({ value: t, className: r, ...n }, o) => {
    const s = y("TabsContent"), i = s.value === t;
    return /* @__PURE__ */ f(
      "div",
      {
        ...n,
        ref: o,
        id: h(s.baseId, t),
        role: "tabpanel",
        "aria-labelledby": I(s.baseId, t),
        tabIndex: 0,
        hidden: !i,
        "data-slot": "tabs-content",
        "data-state": i ? "active" : "inactive",
        "data-orientation": s.orientation,
        className: p("slr-tabs__content", r)
      }
    );
  }
);
z.displayName = "TabsContent";
export {
  L as Tabs,
  z as TabsContent,
  P as TabsList,
  $ as TabsTrigger
};
//# sourceMappingURL=tabs.js.map
