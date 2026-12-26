import { jsx as c } from "react/jsx-runtime";
import * as n from "react";
import { u as x } from "./internal-DqU2Y-Nf.js";
import { a as I } from "./dismissable-layer-Dnx1pVDz.js";
import { m as L } from "./roving-focus-DyQLs8l5.js";
import { useLocale as T } from "./locale.js";
import { composeRefs as _ } from "./slot.js";
import { cn as N } from "./utils.js";
const R = n.createContext(null);
function b(t) {
  const a = n.useContext(R);
  if (!a) throw new Error(`${t} must be rendered inside NavigationMenu.`);
  return a;
}
const h = n.forwardRef(({ value: t, defaultValue: a = "", onValueChange: o, label: r, className: i, children: s, onBlur: g, ...f }, v) => {
  const { messages: e } = T(), d = n.useRef(null), [m, u] = x({ value: t, defaultValue: a, onChange: o }), p = n.useId(), M = n.useMemo(() => ({ value: m, setValue: u, baseId: p }), [p, m, u]);
  return n.useEffect(() => {
    const l = d.current;
    if (!(!m || !l))
      return I(l, { onDismiss: () => u(""), onEscapeKeyDown: (w) => {
        w.preventDefault();
        const y = l.querySelector('[data-slot="navigation-menu-trigger"][data-state="open"]');
        u(""), y == null || y.focus({ preventScroll: !0 });
      } });
  }, [m, u]), /* @__PURE__ */ c(R.Provider, { value: M, children: /* @__PURE__ */ c("nav", { ...f, ref: _(d, v), onBlur: (l) => {
    g == null || g(l), l.relatedTarget && !l.currentTarget.contains(l.relatedTarget) && u("");
  }, "aria-label": r ?? e.primaryNavigation, "data-slot": "navigation-menu", className: N("slr-navigation", i), children: s }) });
});
h.displayName = "NavigationMenu";
const A = n.forwardRef(({ className: t, ...a }, o) => /* @__PURE__ */ c("ul", { ...a, ref: o, "data-slot": "navigation-menu-list", className: N("slr-navigation__list", t) }));
A.displayName = "NavigationMenuList";
const C = n.forwardRef((t, a) => /* @__PURE__ */ c("li", { ...t, ref: a, "data-slot": "navigation-menu-item" }));
C.displayName = "NavigationMenuItem";
const $ = n.forwardRef(({ value: t, className: a, onClick: o, onKeyDown: r, type: i, ...s }, g) => {
  const f = b("NavigationMenuTrigger"), v = f.value === t;
  return /* @__PURE__ */ c("button", { ...s, ref: g, type: i ?? "button", "aria-expanded": v, "aria-controls": `${f.baseId}-${encodeURIComponent(t)}-content`, "data-slot": "navigation-menu-trigger", "data-state": v ? "open" : "closed", className: N("slr-navigation__trigger", a), onClick: (e) => {
    o == null || o(e), e.defaultPrevented || f.setValue(v ? "" : t);
  }, onKeyDown: (e) => {
    var p;
    if (r == null || r(e), e.defaultPrevented || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
    const d = e.currentTarget.closest('[data-slot="navigation-menu-list"]'), m = Array.from((d == null ? void 0 : d.querySelectorAll('[data-slot="navigation-menu-trigger"]:not(:disabled),a[href]')) ?? []).filter((M) => !M.closest('[data-slot="navigation-menu-content"]')), u = e.key === "ArrowLeft" ? "previous" : e.key === "ArrowRight" ? "next" : e.key === "Home" ? "first" : "last";
    e.preventDefault(), (p = L(m, e.currentTarget, { direction: u })) == null || p.focus();
  } });
});
$.displayName = "NavigationMenuTrigger";
const E = n.forwardRef(({ value: t, className: a, ...o }, r) => {
  const i = b("NavigationMenuContent"), s = i.value === t;
  return /* @__PURE__ */ c("div", { ...o, ref: r, id: `${i.baseId}-${encodeURIComponent(t)}-content`, hidden: !s, "data-slot": "navigation-menu-content", "data-state": s ? "open" : "closed", className: N("slr-navigation__content", a) });
});
E.displayName = "NavigationMenuContent";
const S = n.forwardRef(({ className: t, onClick: a, ...o }, r) => {
  const i = n.useContext(R);
  return /* @__PURE__ */ c("a", { ...o, ref: r, "data-slot": "navigation-menu-link", className: N("slr-navigation__link", t), onClick: (s) => {
    a == null || a(s), i == null || i.setValue("");
  } });
});
S.displayName = "NavigationMenuLink";
export {
  h as NavigationMenu,
  E as NavigationMenuContent,
  C as NavigationMenuItem,
  S as NavigationMenuLink,
  A as NavigationMenuList,
  $ as NavigationMenuTrigger
};
//# sourceMappingURL=navigation-menu.js.map
