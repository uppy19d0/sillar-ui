import { jsxs as N, jsx as m } from "react/jsx-runtime";
import * as n from "react";
import { u as B } from "./internal-DqU2Y-Nf.js";
import { useLocale as ce } from "./locale.js";
import { cn as K } from "./utils.js";
const R = (l) => l.normalize("NFD").replace(new RegExp("\\p{Diacritic}", "gu"), "").toLocaleLowerCase();
function te(l, { normalizedQuery: d }) {
  const r = R(d);
  return [l.label, l.value, ...l.keywords ?? []].some((o) => R(o).includes(r));
}
function oe(l, d, r, o) {
  var f;
  if (!l.some((c) => !c.disabled)) return -1;
  let s = d;
  for (let c = 0; c < l.length; c += 1) {
    if (s += r, o && (s = (s + l.length) % l.length), !o && (s < 0 || s >= l.length)) return d;
    if (!((f = l[s]) != null && f.disabled)) return s;
  }
  return d;
}
function T(l, d) {
  if (d === "first") return l.findIndex((r) => !r.disabled);
  for (let r = l.length - 1; r >= 0; r -= 1) if (!l[r].disabled) return r;
  return -1;
}
const be = n.forwardRef(({
  options: l,
  value: d,
  defaultValue: r = "",
  onValueChange: o,
  inputValue: s,
  defaultInputValue: f = "",
  onInputValueChange: c,
  open: x,
  defaultOpen: E = !1,
  onOpenChange: q,
  filter: C = te,
  onCreateOption: h,
  placeholder: U,
  emptyMessage: G,
  loadingMessage: J,
  createMessage: W,
  loading: _ = !1,
  loop: X = !0,
  name: F,
  form: Y,
  required: Z = !1,
  disabled: $ = !1,
  inputProps: a,
  className: V,
  "aria-label": O,
  "aria-labelledby": P,
  ...p
}, ee) => {
  var H;
  const { messages: w } = ce(), ae = U ?? w.searchOptions, le = G ?? w.noOptions, j = J ?? w.loadingOptions, de = W ?? w.createOption, [y, Q] = B({ value: d, defaultValue: r, onChange: o }), re = ((H = l.find((e) => e.value === r)) == null ? void 0 : H.label) ?? f, [u, D] = B({ value: s, defaultValue: re, onChange: c }), [g, i] = B({ value: x, defaultValue: E, onChange: q }), [v, k] = n.useState(-1), M = n.useId(), S = n.useId(), b = n.useMemo(() => {
    const e = u.trim().toLocaleLowerCase();
    return !e || l.some((t) => t.value === y && t.label === u) ? l : l.filter((t) => C(t, { query: u, normalizedQuery: e }));
  }, [C, l, u, y]);
  n.useEffect(() => {
    k((e) => e >= 0 && e < b.length && !b[e].disabled ? e : T(b, "first"));
  }, [b]), n.useEffect(() => {
    if (s !== void 0) return;
    const e = l.find((t) => t.value === y);
    e && u !== e.label && d !== void 0 && D(e.label);
  }, [s, l, u, y, D, d]);
  const z = n.useCallback((e) => {
    e.disabled || (Q(e.value), D(e.label), i(!1));
  }, [i, D, Q]), I = u.trim(), A = !!(h && I && !_ && !l.some((e) => e.label.toLocaleLowerCase() === I.toLocaleLowerCase())), se = [a == null ? void 0 : a["aria-describedby"], S].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ N("div", { ...p, ref: ee, "data-slot": "combobox", "data-state": g ? "open" : "closed", className: K("slr-combobox", V), children: [
    /* @__PURE__ */ m(
      "input",
      {
        ...a,
        role: "combobox",
        "aria-label": (a == null ? void 0 : a["aria-label"]) ?? O,
        "aria-labelledby": (a == null ? void 0 : a["aria-labelledby"]) ?? P,
        "aria-describedby": se,
        "aria-autocomplete": "list",
        "aria-controls": M,
        "aria-expanded": g,
        "aria-activedescendant": g && v >= 0 ? `${M}-${v}` : void 0,
        "aria-busy": _ || void 0,
        disabled: $,
        required: Z,
        value: u,
        placeholder: ae,
        className: K("slr-field slr-input slr-combobox__input", a == null ? void 0 : a.className),
        onFocus: (e) => {
          var t;
          (t = a == null ? void 0 : a.onFocus) == null || t.call(a, e), e.defaultPrevented || i(!0);
        },
        onBlur: (e) => {
          var t, L;
          (t = a == null ? void 0 : a.onBlur) == null || t.call(a, e), !e.defaultPrevented && !((L = e.currentTarget.parentElement) != null && L.contains(e.relatedTarget)) && i(!1);
        },
        onChange: (e) => {
          D(e.target.value), i(!0);
        },
        onKeyDown: (e) => {
          var t;
          (t = a == null ? void 0 : a.onKeyDown) == null || t.call(a, e), !e.defaultPrevented && (e.key === "ArrowDown" || e.key === "ArrowUp" ? (e.preventDefault(), i(!0), k((L) => oe(b, L, e.key === "ArrowDown" ? 1 : -1, X))) : e.key === "Home" || e.key === "End" ? (e.preventDefault(), k(T(b, e.key === "Home" ? "first" : "last"))) : e.key === "Enter" && g ? b[v] && !b[v].disabled ? (e.preventDefault(), z(b[v])) : A && (e.preventDefault(), h == null || h(I), i(!1)) : e.key === "Escape" && (g && e.preventDefault(), i(!1)));
        }
      }
    ),
    /* @__PURE__ */ m("span", { id: S, className: "slr-visually-hidden", role: "status", "aria-live": "polite", children: _ ? j : w.optionsAvailable(b.length) }),
    g && /* @__PURE__ */ N("div", { id: M, role: "listbox", "aria-busy": _ || void 0, "data-slot": "combobox-content", className: "slr-combobox__content", children: [
      _ ? /* @__PURE__ */ m("div", { role: "presentation", className: "slr-combobox__empty", children: j }) : b.length === 0 && !A ? /* @__PURE__ */ m("div", { role: "presentation", className: "slr-combobox__empty", children: le }) : fe(b, { activeIndex: v, listboxId: M, selected: y, setActiveIndex: k, choose: z }),
      A && /* @__PURE__ */ N("button", { type: "button", role: "option", "aria-selected": "false", className: "slr-combobox__option slr-combobox__create", onMouseDown: (e) => e.preventDefault(), onClick: () => {
        h == null || h(I), i(!1);
      }, children: [
        /* @__PURE__ */ m("span", { "aria-hidden": "true", children: "+" }),
        de(I)
      ] })
    ] }),
    F && /* @__PURE__ */ m("input", { type: "hidden", name: F, value: y, disabled: $, form: Y })
  ] });
});
be.displayName = "Combobox";
function fe(l, d) {
  const r = /* @__PURE__ */ new Map();
  return l.forEach((o, s) => {
    const f = o.group ?? "";
    r.set(f, [...r.get(f) ?? [], { option: o, index: s }]);
  }), Array.from(r, ([o, s]) => {
    const f = s.map(({ option: c, index: x }) => /* @__PURE__ */ N("button", { id: `${d.listboxId}-${x}`, type: "button", role: "option", "aria-selected": d.selected === c.value, "aria-disabled": c.disabled || void 0, disabled: c.disabled, tabIndex: -1, "data-active": d.activeIndex === x || void 0, className: "slr-combobox__option", onMouseDown: (E) => E.preventDefault(), onPointerMove: () => {
      c.disabled || d.setActiveIndex(x);
    }, onClick: () => d.choose(c), children: [
      /* @__PURE__ */ m("span", { "aria-hidden": "true", children: d.selected === c.value ? "✓" : "" }),
      c.label
    ] }, c.value));
    return o ? /* @__PURE__ */ N("div", { role: "group", "aria-label": o, className: "slr-combobox__group", children: [
      /* @__PURE__ */ m("div", { role: "presentation", className: "slr-combobox__label", children: o }),
      f
    ] }, o) : /* @__PURE__ */ m(n.Fragment, { children: f }, "ungrouped");
  });
}
export {
  be as Combobox
};
//# sourceMappingURL=combobox.js.map
