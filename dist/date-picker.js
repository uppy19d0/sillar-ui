import { jsxs as _, jsx as i } from "react/jsx-runtime";
import * as f from "react";
import { useLocale as le } from "./locale.js";
import { cn as ae } from "./utils.js";
const y = (r, l) => r.getFullYear() === l.getFullYear() && r.getMonth() === l.getMonth() && r.getDate() === l.getDate(), g = (r) => new Date(r.getFullYear(), r.getMonth(), r.getDate()), s = (r, l) => new Date(r.getFullYear(), r.getMonth(), r.getDate() + l), T = (r, l) => new Date(r.getFullYear(), r.getMonth() + l, Math.min(r.getDate(), new Date(r.getFullYear(), r.getMonth() + l + 1, 0).getDate())), j = (r, l) => new Date(r.getFullYear(), r.getMonth() + l, 1), se = f.forwardRef(({ value: r, defaultValue: l = null, onValueChange: p, month: b, defaultMonth: q, onMonthChange: w, min: Y, max: N, locale: B, weekStartsOn: u = 0, previousLabel: L, nextLabel: U, className: z, ...E }, H) => {
  const M = le(), k = B ?? M.locale ?? "en", v = f.useRef(null), A = r !== void 0, [K, G] = f.useState(l), D = A ? r : K, I = b !== void 0, [J, O] = f.useState(() => g(q ?? D ?? /* @__PURE__ */ new Date())), n = I ? b : J, [Q, $] = f.useState(() => g(D ?? /* @__PURE__ */ new Date())), F = (e) => {
    const o = new Date(e.getFullYear(), e.getMonth(), 1);
    I || O(o), w == null || w(o);
  }, W = (e) => {
    A || G(e), p == null || p(e), $(e);
  }, d = new Date(n.getFullYear(), n.getMonth(), 1), X = (d.getDay() - u + 7) % 7, Z = s(d, -X), h = Array.from({ length: 42 }, (e, o) => s(Z, o)), R = new Intl.DateTimeFormat(k, { weekday: "short" }), S = new Intl.DateTimeFormat(k, { month: "long", year: "numeric" }), V = new Intl.DateTimeFormat(k, { dateStyle: "full" }), P = new Date(2024, 0, u === 1 ? 1 : 7), m = (e) => !!(Y && g(e) < g(Y) || N && g(e) > g(N)), C = h.filter((e) => e.getMonth() === d.getMonth() && !m(e)), ee = h.find((e) => y(e, Q) && !m(e)) ?? C[0] ?? h.find((e) => !m(e)) ?? d, te = (e) => {
    $(e), (e.getMonth() !== n.getMonth() || e.getFullYear() !== n.getFullYear()) && F(e), requestAnimationFrame(() => {
      var o, t;
      return (t = (o = v.current) == null ? void 0 : o.querySelector(`[data-sillar-date="${e.getFullYear()}-${e.getMonth()}-${e.getDate()}"]`)) == null ? void 0 : t.focus();
    });
  };
  return /* @__PURE__ */ _("div", { ...E, ref: H, "data-slot": "date-picker", className: ae("slr-date-picker", z), children: [
    /* @__PURE__ */ _("div", { className: "slr-date-picker__header", children: [
      /* @__PURE__ */ i("button", { type: "button", "aria-label": L ?? M.messages.previousMonth, className: "slr-date-picker__nav", onClick: () => F(j(n, -1)), children: "‹" }),
      /* @__PURE__ */ i("div", { "aria-live": "polite", className: "slr-date-picker__month", children: S.format(n) }),
      /* @__PURE__ */ i("button", { type: "button", "aria-label": U ?? M.messages.nextMonth, className: "slr-date-picker__nav", onClick: () => F(j(n, 1)), children: "›" })
    ] }),
    /* @__PURE__ */ _("div", { ref: v, role: "grid", "aria-label": S.format(n), className: "slr-date-picker__grid", children: [
      /* @__PURE__ */ i("div", { role: "row", className: "slr-date-picker__row", children: Array.from({ length: 7 }, (e, o) => /* @__PURE__ */ i("div", { role: "columnheader", "aria-label": R.format(s(P, o)), className: "slr-date-picker__weekday", children: R.format(s(P, o)).slice(0, 2) }, o)) }),
      Array.from({ length: 6 }, (e, o) => /* @__PURE__ */ i("div", { role: "row", className: "slr-date-picker__row", children: h.slice(o * 7, o * 7 + 7).map((t) => {
        const re = t.getMonth() !== n.getMonth(), x = D ? y(t, D) : !1, oe = m(t);
        return /* @__PURE__ */ i("button", { type: "button", role: "gridcell", "aria-label": V.format(t), "aria-selected": x, disabled: oe, tabIndex: y(t, ee) ? 0 : -1, "data-sillar-date": `${t.getFullYear()}-${t.getMonth()}-${t.getDate()}`, "data-outside": re || void 0, "data-today": y(t, /* @__PURE__ */ new Date()) || void 0, "data-state": x ? "selected" : "unselected", className: "slr-date-picker__day", onClick: () => W(t), onKeyDown: (c) => {
          let a = null;
          c.key === "ArrowLeft" && (a = s(t, -1)), c.key === "ArrowRight" && (a = s(t, 1)), c.key === "ArrowUp" && (a = s(t, -7)), c.key === "ArrowDown" && (a = s(t, 7)), c.key === "Home" && (a = s(t, -((t.getDay() - u + 7) % 7))), c.key === "End" && (a = s(t, 6 - (t.getDay() - u + 7) % 7)), c.key === "PageUp" && (a = T(t, -1)), c.key === "PageDown" && (a = T(t, 1)), a && (c.preventDefault(), m(a) || te(a));
        }, children: t.getDate() }, t.toISOString());
      }) }, o))
    ] })
  ] });
});
se.displayName = "DatePicker";
export {
  se as DatePicker
};
//# sourceMappingURL=date-picker.js.map
