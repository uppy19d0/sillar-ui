import { jsxs as F, jsx as i } from "react/jsx-runtime";
import * as d from "react";
import { useLocale as re } from "./locale.js";
import { cn as oe } from "./utils.js";
const u = (r, s) => r.getFullYear() === s.getFullYear() && r.getMonth() === s.getMonth() && r.getDate() === s.getDate(), m = (r) => new Date(r.getFullYear(), r.getMonth(), r.getDate()), a = (r, s) => new Date(r.getFullYear(), r.getMonth(), r.getDate() + s), y = (r, s) => new Date(r.getFullYear(), r.getMonth() + s, 1), le = d.forwardRef(({ value: r, defaultValue: s = null, onValueChange: D, month: M, defaultMonth: q, onMonthChange: h, min: b, max: N, locale: B, weekStartsOn: g = 0, previousLabel: L, nextLabel: U, className: z, ...E }, H) => {
  const p = re(), k = B ?? p.locale ?? "en", Y = d.useRef(null), v = r !== void 0, [K, G] = d.useState(s), f = v ? r : K, A = M !== void 0, [J, Q] = d.useState(() => m(q ?? f ?? /* @__PURE__ */ new Date())), n = A ? M : J, [I, $] = d.useState(() => m(f ?? /* @__PURE__ */ new Date())), w = (t) => {
    const o = new Date(t.getFullYear(), t.getMonth(), 1);
    A || Q(o), h == null || h(o);
  }, W = (t) => {
    v || G(t), D == null || D(t), $(t);
  }, _ = new Date(n.getFullYear(), n.getMonth(), 1), X = (_.getDay() - g + 7) % 7, Z = a(_, -X), R = Array.from({ length: 42 }, (t, o) => a(Z, o)), S = new Intl.DateTimeFormat(k, { weekday: "short" }), P = new Intl.DateTimeFormat(k, { month: "long", year: "numeric" }), O = new Intl.DateTimeFormat(k, { dateStyle: "full" }), x = new Date(2024, 0, g === 1 ? 1 : 7), V = R.some((t) => u(t, I)) ? I : _, T = (t) => !!(b && m(t) < m(b) || N && m(t) > m(N)), C = (t) => {
    $(t), (t.getMonth() !== n.getMonth() || t.getFullYear() !== n.getFullYear()) && w(t), requestAnimationFrame(() => {
      var o, e;
      return (e = (o = Y.current) == null ? void 0 : o.querySelector(`[data-sillar-date="${t.getFullYear()}-${t.getMonth()}-${t.getDate()}"]`)) == null ? void 0 : e.focus();
    });
  };
  return /* @__PURE__ */ F("div", { ...E, ref: H, "data-slot": "date-picker", className: oe("slr-date-picker", z), children: [
    /* @__PURE__ */ F("div", { className: "slr-date-picker__header", children: [
      /* @__PURE__ */ i("button", { type: "button", "aria-label": L ?? p.messages.previousMonth, className: "slr-date-picker__nav", onClick: () => w(y(n, -1)), children: "‹" }),
      /* @__PURE__ */ i("div", { "aria-live": "polite", className: "slr-date-picker__month", children: P.format(n) }),
      /* @__PURE__ */ i("button", { type: "button", "aria-label": U ?? p.messages.nextMonth, className: "slr-date-picker__nav", onClick: () => w(y(n, 1)), children: "›" })
    ] }),
    /* @__PURE__ */ F("div", { ref: Y, role: "grid", "aria-label": P.format(n), className: "slr-date-picker__grid", children: [
      /* @__PURE__ */ i("div", { role: "row", className: "slr-date-picker__row", children: Array.from({ length: 7 }, (t, o) => /* @__PURE__ */ i("div", { role: "columnheader", "aria-label": S.format(a(x, o)), className: "slr-date-picker__weekday", children: S.format(a(x, o)).slice(0, 2) }, o)) }),
      Array.from({ length: 6 }, (t, o) => /* @__PURE__ */ i("div", { role: "row", className: "slr-date-picker__row", children: R.slice(o * 7, o * 7 + 7).map((e) => {
        const ee = e.getMonth() !== n.getMonth(), j = f ? u(e, f) : !1, te = T(e);
        return /* @__PURE__ */ i("button", { type: "button", role: "gridcell", "aria-label": O.format(e), "aria-selected": j, disabled: te, tabIndex: u(e, V) ? 0 : -1, "data-sillar-date": `${e.getFullYear()}-${e.getMonth()}-${e.getDate()}`, "data-outside": ee || void 0, "data-today": u(e, /* @__PURE__ */ new Date()) || void 0, "data-state": j ? "selected" : "unselected", className: "slr-date-picker__day", onClick: () => W(e), onKeyDown: (c) => {
          let l = null;
          c.key === "ArrowLeft" && (l = a(e, -1)), c.key === "ArrowRight" && (l = a(e, 1)), c.key === "ArrowUp" && (l = a(e, -7)), c.key === "ArrowDown" && (l = a(e, 7)), c.key === "Home" && (l = a(e, -((e.getDay() - g + 7) % 7))), c.key === "End" && (l = a(e, 6 - (e.getDay() - g + 7) % 7)), c.key === "PageUp" && (l = y(e, -1)), c.key === "PageDown" && (l = y(e, 1)), l && !T(l) && (c.preventDefault(), C(l));
        }, children: e.getDate() }, e.toISOString());
      }) }, o))
    ] })
  ] });
});
le.displayName = "DatePicker";
export {
  le as DatePicker
};
//# sourceMappingURL=date-picker.js.map
