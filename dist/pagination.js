import { jsx as t, jsxs as k, Fragment as R } from "react/jsx-runtime";
import * as V from "react";
import { u as w } from "./internal-DqU2Y-Nf.js";
import { useLocale as A } from "./locale.js";
import { cn as j } from "./utils.js";
const y = (s, l) => Array.from({ length: Math.max(0, l - s + 1) }, (c, m) => s + m), d = (s, l, c) => Number.isFinite(s) ? Math.max(c, Math.floor(s)) : l;
function E({ page: s, pageCount: l, siblingCount: c = 1, boundaryCount: m = 1 }) {
  const n = d(l, 0, 0), r = d(c, 1, 0), a = d(m, 1, 0);
  if (n === 0) return [];
  const u = Math.min(Math.max(d(s, 1, 1), 1), n);
  if (n <= r * 2 + 3 + a * 2) return y(1, n);
  const x = y(1, a), g = y(n - a + 1, n), h = Math.max(Math.min(u - r, n - a - r * 2 - 1), a + 2), _ = Math.min(Math.max(u + r, a + r * 2 + 2), g.length > 0 ? g[0] - 2 : n - 1);
  return [
    ...x,
    ...h > a + 2 ? ["ellipsis-start"] : a + 1 < n - a ? [a + 1] : [],
    ...y(h, _),
    ..._ < n - a - 1 ? ["ellipsis-end"] : n - a > a ? [n - a] : [],
    ...g
  ];
}
const L = V.forwardRef(
  ({ page: s, defaultPage: l = 1, pageCount: c, onPageChange: m, siblingCount: n, boundaryCount: r, labels: a, getHref: u, disabled: x = !1, className: g, ...h }, _) => {
    const [D, F] = w({ value: s, defaultValue: l, onChange: m }), { messages: M } = A(), p = { navigation: M.pagination, previous: M.previous, next: M.next, page: M.page, ...a }, f = d(c, 0, 0), o = f === 0 ? 0 : Math.min(Math.max(d(D, 1, 1), 1), f);
    if (f <= 1) return null;
    const C = (i) => (e) => {
      const N = e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0;
      if (x || i === o) {
        e.preventDefault();
        return;
      }
      u && N || (e.preventDefault(), F(i));
    }, v = (i, e, N, b = !1, S = !1) => {
      const P = j("slr-pagination__link", b && "slr-pagination__link--active"), K = x || S;
      return u && !K ? /* @__PURE__ */ t("a", { href: u(i), "aria-label": e, "aria-current": b ? "page" : void 0, className: P, "data-active": b ? "" : void 0, onClick: C(i), children: N }) : /* @__PURE__ */ t("button", { type: "button", "aria-label": e, "aria-current": b ? "page" : void 0, disabled: K, className: P, "data-active": b ? "" : void 0, onClick: C(i), children: N });
    };
    return /* @__PURE__ */ t("nav", { ...h, ref: _, "aria-label": h["aria-label"] ?? p.navigation, "data-slot": "pagination", className: j("slr-pagination", g), children: /* @__PURE__ */ k("ul", { className: "slr-pagination__list", children: [
      /* @__PURE__ */ t("li", { children: v(o - 1, p.previous, /* @__PURE__ */ k(R, { children: [
        /* @__PURE__ */ t("span", { "aria-hidden": "true", children: "‹" }),
        /* @__PURE__ */ t("span", { className: "slr-pagination__label", children: p.previous })
      ] }), !1, o <= 1) }),
      E({ page: o, pageCount: f, siblingCount: n, boundaryCount: r }).map((i) => typeof i == "number" ? /* @__PURE__ */ t("li", { children: v(i, p.page(i), i, i === o) }, i) : /* @__PURE__ */ t("li", { className: "slr-pagination__ellipsis", "aria-hidden": "true", children: "…" }, i)),
      /* @__PURE__ */ t("li", { children: v(o + 1, p.next, /* @__PURE__ */ k(R, { children: [
        /* @__PURE__ */ t("span", { className: "slr-pagination__label", children: p.next }),
        /* @__PURE__ */ t("span", { "aria-hidden": "true", children: "›" })
      ] }), !1, o >= f) })
    ] }) });
  }
);
L.displayName = "Pagination";
export {
  L as Pagination,
  E as getPaginationRange
};
//# sourceMappingURL=pagination.js.map
