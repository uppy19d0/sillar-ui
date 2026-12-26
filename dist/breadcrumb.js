import { jsx as s } from "react/jsx-runtime";
import * as t from "react";
import { Slot as c } from "./slot.js";
import { useLocale as l } from "./locale.js";
import { cn as o } from "./utils.js";
const b = t.forwardRef(
  ({ className: r, "aria-label": a, ...e }, m) => {
    const { messages: d } = l();
    return /* @__PURE__ */ s("nav", { ...e, ref: m, "aria-label": a ?? d.breadcrumb, "data-slot": "breadcrumb", className: o("slr-breadcrumb", r) });
  }
);
b.displayName = "Breadcrumb";
const i = t.forwardRef(
  ({ className: r, ...a }, e) => /* @__PURE__ */ s("ol", { ...a, ref: e, "data-slot": "breadcrumb-list", className: o("slr-breadcrumb__list", r) })
);
i.displayName = "BreadcrumbList";
const n = t.forwardRef(
  ({ className: r, ...a }, e) => /* @__PURE__ */ s("li", { ...a, ref: e, "data-slot": "breadcrumb-item", className: o("slr-breadcrumb__item", r) })
);
n.displayName = "BreadcrumbItem";
const u = t.forwardRef(
  ({ asChild: r = !1, className: a, ...e }, m) => /* @__PURE__ */ s(r ? c : "a", { ...e, ref: m, "data-slot": "breadcrumb-link", className: o("slr-breadcrumb__link", a) })
);
u.displayName = "BreadcrumbLink";
const p = t.forwardRef(
  ({ className: r, ...a }, e) => /* @__PURE__ */ s("span", { ...a, ref: e, "aria-current": "page", "data-slot": "breadcrumb-page", className: o("slr-breadcrumb__page", r) })
);
p.displayName = "BreadcrumbPage";
const f = t.forwardRef(
  ({ className: r, children: a, ...e }, m) => /* @__PURE__ */ s("li", { ...e, ref: m, role: "presentation", "aria-hidden": "true", "data-slot": "breadcrumb-separator", className: o("slr-breadcrumb__separator", r), children: a ?? /* @__PURE__ */ s("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", focusable: "false", children: /* @__PURE__ */ s("path", { d: "m9 18 6-6-6-6" }) }) })
);
f.displayName = "BreadcrumbSeparator";
export {
  b as Breadcrumb,
  n as BreadcrumbItem,
  u as BreadcrumbLink,
  i as BreadcrumbList,
  p as BreadcrumbPage,
  f as BreadcrumbSeparator
};
//# sourceMappingURL=breadcrumb.js.map
