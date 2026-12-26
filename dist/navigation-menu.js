import { jsx as r } from "react/jsx-runtime";
import * as o from "react";
import { u as y } from "./internal-DqU2Y-Nf.js";
import { m as x } from "./roving-focus-BBnqq1MU.js";
import { useLocale as b } from "./locale.js";
import { cn as c } from "./utils.js";
const p = o.createContext(null);
function M(a) {
  const e = o.useContext(p);
  if (!e) throw new Error(`${a} must be rendered inside NavigationMenu.`);
  return e;
}
const w = o.forwardRef(({ value: a, defaultValue: e = "", onValueChange: n, label: i, className: s, children: l, ...v }, d) => {
  const { messages: g } = b(), [t, u] = y({ value: a, defaultValue: e, onChange: n }), m = o.useId(), f = o.useMemo(() => ({ value: t, setValue: u, baseId: m }), [m, t, u]);
  return /* @__PURE__ */ r(p.Provider, { value: f, children: /* @__PURE__ */ r("nav", { ...v, ref: d, "aria-label": i ?? g.primaryNavigation, "data-slot": "navigation-menu", className: c("slr-navigation", s), children: l }) });
});
w.displayName = "NavigationMenu";
const R = o.forwardRef(({ className: a, ...e }, n) => /* @__PURE__ */ r("ul", { ...e, ref: n, "data-slot": "navigation-menu-list", className: c("slr-navigation__list", a) }));
R.displayName = "NavigationMenuList";
const _ = o.forwardRef((a, e) => /* @__PURE__ */ r("li", { ...a, ref: e, "data-slot": "navigation-menu-item" }));
_.displayName = "NavigationMenuItem";
const h = o.forwardRef(({ value: a, className: e, onClick: n, onKeyDown: i, type: s, ...l }, v) => {
  const d = M("NavigationMenuTrigger"), g = d.value === a;
  return /* @__PURE__ */ r("button", { ...l, ref: v, type: s ?? "button", "aria-expanded": g, "aria-controls": `${d.baseId}-${a}-content`, "data-slot": "navigation-menu-trigger", "data-state": g ? "open" : "closed", className: c("slr-navigation__trigger", e), onClick: (t) => {
    n == null || n(t), t.defaultPrevented || d.setValue(g ? "" : a);
  }, onKeyDown: (t) => {
    var N;
    if (i == null || i(t), t.defaultPrevented || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(t.key)) return;
    const u = t.currentTarget.closest('[data-slot="navigation-menu-list"]'), m = Array.from((u == null ? void 0 : u.querySelectorAll('[data-slot="navigation-menu-trigger"]:not(:disabled),a[href]')) ?? []), f = t.key === "ArrowLeft" ? "previous" : t.key === "ArrowRight" ? "next" : t.key === "Home" ? "first" : "last";
    t.preventDefault(), (N = x(m, t.currentTarget, { direction: f })) == null || N.focus();
  } });
});
h.displayName = "NavigationMenuTrigger";
const L = o.forwardRef(({ value: a, className: e, ...n }, i) => {
  const s = M("NavigationMenuContent"), l = s.value === a;
  return /* @__PURE__ */ r("div", { ...n, ref: i, id: `${s.baseId}-${a}-content`, hidden: !l, "data-slot": "navigation-menu-content", "data-state": l ? "open" : "closed", className: c("slr-navigation__content", e) });
});
L.displayName = "NavigationMenuContent";
const A = o.forwardRef(({ className: a, ...e }, n) => /* @__PURE__ */ r("a", { ...e, ref: n, "data-slot": "navigation-menu-link", className: c("slr-navigation__link", a) }));
A.displayName = "NavigationMenuLink";
export {
  w as NavigationMenu,
  L as NavigationMenuContent,
  _ as NavigationMenuItem,
  A as NavigationMenuLink,
  R as NavigationMenuList,
  h as NavigationMenuTrigger
};
//# sourceMappingURL=navigation-menu.js.map
