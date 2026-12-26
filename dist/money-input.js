import { jsxs as O, jsx as x } from "react/jsx-runtime";
import * as I from "react";
import { Input as P } from "./input.js";
import { useLocale as U } from "./locale.js";
import { cn as $ } from "./utils.js";
function _(t, o = "en-US") {
  var g, f;
  const r = Intl.NumberFormat(o).formatToParts(1000.1), m = ((g = r.find((p) => p.type === "decimal")) == null ? void 0 : g.value) ?? ".", u = ((f = r.find((p) => p.type === "group")) == null ? void 0 : f.value) ?? ",", l = t.trim().replaceAll(/\s/g, "").replace(/[^\d.,-]/g, "");
  if (!/\d/.test(l)) return null;
  const c = l.includes("-") ? "-" : "", e = l.replaceAll("-", ""), a = e.lastIndexOf("."), n = e.lastIndexOf(",");
  let s = "";
  if (a >= 0 && n >= 0)
    s = a > n ? "." : ",";
  else if (a >= 0 || n >= 0) {
    const p = a >= 0 ? "." : ",", M = e.split(p), S = M.at(-1) ?? "", h = S.length > 0 && S.length <= 2;
    (p === m && S.length > 0 || p !== u && h || M.length === 2 && h && e.length > 3) && (s = p);
  }
  const d = s ? e.lastIndexOf(s) : -1, b = d >= 0 ? e.slice(0, d).replace(/\D/g, "") : e.replace(/\D/g, ""), N = d >= 0 ? e.slice(d + 1).replace(/\D/g, "") : "", i = `${c}${b || "0"}${N ? `.${N}` : ""}`, y = Number(i);
  return Number.isFinite(y) ? y : null;
}
function w(t, o, r) {
  return new Intl.NumberFormat(o, r).format(t);
}
function D(t, o, r) {
  return t == null ? "" : typeof t == "number" ? w(t, o, r) : t;
}
function R(t, o, r, m) {
  const [u, l] = I.useState(() => D(o, r, m)), [c, e] = I.useState(null), a = t !== void 0;
  return I.useEffect(() => {
    t === null && e((n) => n !== null && _(n, r) !== null ? null : n);
  }, [r, t]), {
    text: a ? c !== null && typeof t != "string" ? c : D(t, r, m) : u,
    edit(n) {
      a ? e(n) : l(n);
    },
    commit(n) {
      if (e(null), a) return;
      const s = _(n, r);
      l(s === null ? "" : w(s, r, m));
    }
  };
}
const j = I.forwardRef(
  ({
    className: t,
    value: o,
    defaultValue: r,
    locale: m,
    currency: u = "USD",
    minimumFractionDigits: l = 2,
    maximumFractionDigits: c = 2,
    leadingLabel: e,
    trailingLabel: a,
    onValueChange: n,
    onBlur: s,
    ...d
  }, b) => {
    const N = U(), i = m ?? N.locale ?? "en-US", y = I.useMemo(() => ({
      currency: u,
      maximumFractionDigits: c,
      minimumFractionDigits: l,
      style: "currency"
    }), [u, c, l]), g = R(o, r, i, y);
    return /* @__PURE__ */ O("span", { "data-slot": "money-input", className: $("slr-number-input", t), children: [
      e ? /* @__PURE__ */ x("span", { className: "slr-number-input__adornment", children: e }) : null,
      /* @__PURE__ */ x(
        P,
        {
          ...d,
          ref: b,
          type: "text",
          inputMode: "decimal",
          value: g.text,
          className: "slr-number-input__control",
          onChange: (f) => {
            g.edit(f.target.value), n == null || n(_(f.target.value, i), f);
          },
          onBlur: (f) => {
            g.commit(f.target.value), s == null || s(f);
          }
        }
      ),
      /* @__PURE__ */ x("span", { className: "slr-number-input__adornment", "aria-hidden": "true", children: a ?? u })
    ] });
  }
);
j.displayName = "MoneyInput";
const k = I.forwardRef(
  ({
    className: t,
    value: o,
    defaultValue: r,
    locale: m,
    minimumFractionDigits: u = 0,
    maximumFractionDigits: l = 2,
    onValueChange: c,
    onBlur: e,
    ...a
  }, n) => {
    const s = U(), d = m ?? s.locale ?? "en-US", b = I.useMemo(() => ({
      maximumFractionDigits: l,
      minimumFractionDigits: u
    }), [l, u]), N = R(o, r, d, b);
    return /* @__PURE__ */ O("span", { "data-slot": "percentage-input", className: $("slr-number-input", t), children: [
      /* @__PURE__ */ x(
        P,
        {
          ...a,
          ref: n,
          type: "text",
          inputMode: "decimal",
          value: N.text,
          className: "slr-number-input__control",
          onChange: (i) => {
            N.edit(i.target.value), c == null || c(_(i.target.value, d), i);
          },
          onBlur: (i) => {
            N.commit(i.target.value), e == null || e(i);
          }
        }
      ),
      /* @__PURE__ */ x("span", { className: "slr-number-input__adornment", "aria-hidden": "true", children: "%" })
    ] });
  }
);
k.displayName = "PercentageInput";
export {
  j as MoneyInput,
  k as PercentageInput,
  _ as parseNumericInput
};
//# sourceMappingURL=money-input.js.map
