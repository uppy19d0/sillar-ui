import { jsxs as D, jsx as S } from "react/jsx-runtime";
import * as g from "react";
import { Input as U } from "./input.js";
import { useLocale as $ } from "./locale.js";
import { cn as w } from "./utils.js";
function h(n, a = "en-US") {
  var b, s;
  const o = Intl.NumberFormat(a).formatToParts(1000.1), _ = ((b = o.find((t) => t.type === "decimal")) == null ? void 0 : b.value) ?? ".", m = ((s = o.find((t) => t.type === "group")) == null ? void 0 : s.value) ?? ",", u = n.trim().replaceAll(/\s/g, "").replace(/[^\d.,-]/g, "");
  if (!/\d/.test(u)) return null;
  const f = u.includes("-") ? "-" : "", e = u.replaceAll("-", ""), I = e.lastIndexOf("."), d = e.lastIndexOf(",");
  let r = "";
  if (I >= 0 && d >= 0)
    r = I > d ? "." : ",";
  else if (I >= 0 || d >= 0) {
    const t = I >= 0 ? "." : ",", M = e.split(t), p = M.at(-1) ?? "", x = p.length > 0 && p.length <= 2;
    (t === _ && p.length > 0 || t !== m && x || M.length === 2 && x && e.length > 3) && (r = t);
  }
  const l = r ? e.lastIndexOf(r) : -1, N = l >= 0 ? e.slice(0, l).replace(/\D/g, "") : e.replace(/\D/g, ""), y = l >= 0 ? e.slice(l + 1).replace(/\D/g, "") : "", c = `${f}${N || "0"}${y ? `.${y}` : ""}`, i = Number(c);
  return Number.isFinite(i) ? i : null;
}
function P(n, a, o) {
  return new Intl.NumberFormat(a, o).format(n);
}
function O(n, a, o) {
  return n == null ? "" : typeof n == "number" ? P(n, a, o) : n;
}
const R = g.forwardRef(
  ({
    className: n,
    value: a,
    defaultValue: o,
    locale: _,
    currency: m = "USD",
    minimumFractionDigits: u = 2,
    maximumFractionDigits: f = 2,
    leadingLabel: e,
    trailingLabel: I,
    onValueChange: d,
    onBlur: r,
    ...l
  }, N) => {
    const y = $(), c = _ ?? y.locale ?? "en-US", i = g.useMemo(() => ({
      currency: m,
      maximumFractionDigits: f,
      minimumFractionDigits: u,
      style: "currency"
    }), [m, f, u]), [b, s] = g.useState(() => O(o, c, i)), t = a !== void 0, M = t ? O(a, c, i) : b;
    return /* @__PURE__ */ D("span", { "data-slot": "money-input", className: w("slr-number-input", n), children: [
      e ? /* @__PURE__ */ S("span", { className: "slr-number-input__adornment", children: e }) : null,
      /* @__PURE__ */ S(
        U,
        {
          ...l,
          ref: N,
          type: "text",
          inputMode: "decimal",
          value: M,
          className: "slr-number-input__control",
          onChange: (p) => {
            t || s(p.target.value), d == null || d(h(p.target.value, c), p);
          },
          onBlur: (p) => {
            if (!t) {
              const x = h(p.target.value, c);
              s(x === null ? "" : P(x, c, i));
            }
            r == null || r(p);
          }
        }
      ),
      /* @__PURE__ */ S("span", { className: "slr-number-input__adornment", "aria-hidden": "true", children: I ?? m })
    ] });
  }
);
R.displayName = "MoneyInput";
const j = g.forwardRef(
  ({
    className: n,
    value: a,
    defaultValue: o,
    locale: _,
    minimumFractionDigits: m = 0,
    maximumFractionDigits: u = 2,
    onValueChange: f,
    onBlur: e,
    ...I
  }, d) => {
    const r = $(), l = _ ?? r.locale ?? "en-US", N = g.useMemo(() => ({
      maximumFractionDigits: u,
      minimumFractionDigits: m
    }), [u, m]), [y, c] = g.useState(() => O(o, l, N)), i = a !== void 0, b = i ? O(a, l, N) : y;
    return /* @__PURE__ */ D("span", { "data-slot": "percentage-input", className: w("slr-number-input", n), children: [
      /* @__PURE__ */ S(
        U,
        {
          ...I,
          ref: d,
          type: "text",
          inputMode: "decimal",
          value: b,
          className: "slr-number-input__control",
          onChange: (s) => {
            i || c(s.target.value), f == null || f(h(s.target.value, l), s);
          },
          onBlur: (s) => {
            if (!i) {
              const t = h(s.target.value, l);
              c(t === null ? "" : P(t, l, N));
            }
            e == null || e(s);
          }
        }
      ),
      /* @__PURE__ */ S("span", { className: "slr-number-input__adornment", "aria-hidden": "true", children: "%" })
    ] });
  }
);
j.displayName = "PercentageInput";
export {
  R as MoneyInput,
  j as PercentageInput,
  h as parseNumericInput
};
//# sourceMappingURL=money-input.js.map
