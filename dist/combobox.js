import { jsxs as L, jsx as u } from "react/jsx-runtime";
import * as f from "react";
import { u as B } from "./internal-DqU2Y-Nf.js";
import { useLocale as me } from "./locale.js";
import { cn as J } from "./utils.js";
const V = (d) => d.normalize("NFD").replace(new RegExp("\\p{Diacritic}", "gu"), "").toLocaleLowerCase();
function ue(d, { normalizedQuery: r }) {
  const s = V(r);
  return [d.label, d.value, ...d.keywords ?? []].some((n) => V(n).includes(s));
}
function ve(d, r, s, n) {
  var b;
  if (!d.some((o) => !o.disabled)) return -1;
  let c = r;
  for (let o = 0; o < d.length; o += 1) {
    if (c += s, n && (c = (c + d.length) % d.length), !n && (c < 0 || c >= d.length)) return r;
    if (!((b = d[c]) != null && b.disabled)) return c;
  }
  return r;
}
function W(d, r) {
  if (r === "first") return d.findIndex((s) => !s.disabled);
  for (let s = d.length - 1; s >= 0; s -= 1) if (!d[s].disabled) return s;
  return -1;
}
const he = f.forwardRef(({
  options: d,
  value: r,
  defaultValue: s = "",
  onValueChange: n,
  inputValue: c,
  defaultInputValue: b = "",
  onInputValueChange: o,
  open: M,
  defaultOpen: R = !1,
  onOpenChange: X,
  filter: F = ue,
  onCreateOption: A,
  placeholder: Y,
  emptyMessage: Z,
  loadingMessage: P,
  createMessage: p,
  loading: k = !1,
  loop: ee = !0,
  name: H,
  form: ae,
  required: le = !1,
  disabled: S = !1,
  inputProps: a,
  className: de,
  "aria-label": re,
  "aria-labelledby": se,
  ...ce
}, te) => {
  var U, G;
  const { messages: C } = me(), oe = Y ?? C.searchOptions, ne = Z ?? C.noOptions, j = P ?? C.loadingOptions, fe = p ?? C.createOption, [t, T] = B({ value: r, defaultValue: s, onChange: n }), ie = ((U = d.find((e) => e.value === t)) == null ? void 0 : U.label) ?? b, [g, _] = B({ value: c, defaultValue: ie, onChange: o }), [m, v] = B({ value: M, defaultValue: R, onChange: X }), [h, w] = f.useState(-1), N = f.useId(), Q = f.useId(), q = f.useRef(null), I = g.trim(), E = !!(A && I && !k && !d.some((e) => e.label.toLocaleLowerCase() === I.toLocaleLowerCase())), i = f.useMemo(() => {
    const e = g.trim().toLocaleLowerCase();
    return !e || d.some((l) => l.value === t && l.label === g) ? d : d.filter((l) => F(l, { query: g, normalizedQuery: e }));
  }, [F, d, g, t]), y = f.useMemo(() => E ? [...i, { value: "", label: I }] : i, [E, i, I]);
  f.useEffect(() => {
    w((e) => {
      if (e >= 0 && e < y.length && !y[e].disabled) return e;
      const l = y.findIndex((x) => x.value === t && !x.disabled);
      return l >= 0 && t ? l : W(y, "first");
    });
  }, [y, t]), f.useEffect(() => {
    const e = q.current, l = m ? e == null ? void 0 : e.querySelector("[data-active]") : null;
    !e || !l || (e.scrollTop = Math.min(l.offsetTop, Math.max(e.scrollTop, l.offsetTop + l.offsetHeight - e.clientHeight)));
  }, [h, y, m]);
  const D = (G = d.find((e) => e.value === t)) == null ? void 0 : G.label, $ = f.useRef({ value: t, label: D });
  f.useEffect(() => {
    const e = $.current, l = e.value !== t;
    D === void 0 && (t || !l) || !l && e.label === D || ($.current = { value: t, label: D }, c === void 0 && _(D ?? ""));
  }, [c, t, D, _]);
  const z = () => {
    v(!1);
    const { value: e, label: l } = $.current;
    c === void 0 && t && e === t && l !== void 0 && g.trim() && _(l);
  }, K = () => {
    A == null || A(I), v(!1);
  }, O = f.useCallback((e) => {
    e.disabled || (T(e.value), _(e.label), v(!1));
  }, [v, _, T]), be = [a == null ? void 0 : a["aria-describedby"], Q].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ L("div", { ...ce, ref: te, "data-slot": "combobox", "data-state": m ? "open" : "closed", className: J("slr-combobox", de), children: [
    /* @__PURE__ */ u(
      "input",
      {
        ...a,
        role: "combobox",
        "aria-label": (a == null ? void 0 : a["aria-label"]) ?? re,
        "aria-labelledby": (a == null ? void 0 : a["aria-labelledby"]) ?? se,
        "aria-describedby": be,
        "aria-autocomplete": "list",
        "aria-controls": N,
        "aria-expanded": m,
        "aria-activedescendant": m && h >= 0 ? `${N}-${h}` : void 0,
        "aria-busy": k || void 0,
        disabled: S,
        required: le,
        value: g,
        placeholder: oe,
        className: J("slr-field slr-input slr-combobox__input", a == null ? void 0 : a.className),
        onFocus: (e) => {
          var l;
          (l = a == null ? void 0 : a.onFocus) == null || l.call(a, e), e.defaultPrevented || v(!0);
        },
        onBlur: (e) => {
          var l, x;
          (l = a == null ? void 0 : a.onBlur) == null || l.call(a, e), !e.defaultPrevented && !((x = e.currentTarget.parentElement) != null && x.contains(e.relatedTarget)) && z();
        },
        onClick: (e) => {
          var l;
          (l = a == null ? void 0 : a.onClick) == null || l.call(a, e), e.defaultPrevented || v(!0);
        },
        onChange: (e) => {
          _(e.target.value), w(-1), e.target.value || T(""), v(!0);
        },
        onKeyDown: (e) => {
          var l;
          (l = a == null ? void 0 : a.onKeyDown) == null || l.call(a, e), !(e.defaultPrevented || e.nativeEvent.isComposing) && (e.key === "ArrowDown" || e.key === "ArrowUp" ? (e.preventDefault(), v(!0), w((x) => ve(y, x, e.key === "ArrowDown" ? 1 : -1, ee))) : (e.key === "Home" || e.key === "End") && m ? (e.preventDefault(), w(W(y, e.key === "Home" ? "first" : "last"))) : e.key === "Enter" && m ? i[h] && !i[h].disabled ? (e.preventDefault(), O(i[h])) : E && (e.preventDefault(), K()) : e.key === "Escape" && (m && e.preventDefault(), z()));
        }
      }
    ),
    /* @__PURE__ */ u("span", { id: Q, className: "slr-visually-hidden", role: "status", "aria-live": "polite", children: k ? j : C.optionsAvailable(i.length) }),
    m && /* @__PURE__ */ L("div", { ref: q, id: N, role: "listbox", "aria-busy": k || void 0, "data-slot": "combobox-content", className: "slr-combobox__content", children: [
      k ? /* @__PURE__ */ u("div", { role: "presentation", className: "slr-combobox__empty", children: j }) : i.length === 0 && !E ? /* @__PURE__ */ u("div", { role: "presentation", className: "slr-combobox__empty", children: ne }) : ye(i, { activeIndex: h, listboxId: N, selected: t, setActiveIndex: w, choose: O }),
      E && /* @__PURE__ */ L("button", { id: `${N}-${i.length}`, type: "button", role: "option", "aria-selected": "false", tabIndex: -1, "data-active": h === i.length || void 0, onPointerMove: () => w(i.length), className: "slr-combobox__option slr-combobox__create", onMouseDown: (e) => e.preventDefault(), onClick: K, children: [
        /* @__PURE__ */ u("span", { "aria-hidden": "true", children: "+" }),
        fe(I)
      ] })
    ] }),
    H && /* @__PURE__ */ u("input", { type: "hidden", name: H, value: t, disabled: S, form: ae })
  ] });
});
he.displayName = "Combobox";
function ye(d, r) {
  const s = /* @__PURE__ */ new Map();
  return d.forEach((n, c) => {
    const b = n.group ?? "";
    s.set(b, [...s.get(b) ?? [], { option: n, index: c }]);
  }), Array.from(s, ([n, c]) => {
    const b = c.map(({ option: o, index: M }) => /* @__PURE__ */ L("button", { id: `${r.listboxId}-${M}`, type: "button", role: "option", "aria-selected": r.selected === o.value, "aria-disabled": o.disabled || void 0, disabled: o.disabled, tabIndex: -1, "data-active": r.activeIndex === M || void 0, className: "slr-combobox__option", onMouseDown: (R) => R.preventDefault(), onPointerMove: () => {
      o.disabled || r.setActiveIndex(M);
    }, onClick: () => r.choose(o), children: [
      /* @__PURE__ */ u("span", { "aria-hidden": "true", children: r.selected === o.value ? "✓" : "" }),
      o.label
    ] }, o.value));
    return n ? /* @__PURE__ */ L("div", { role: "group", "aria-label": n, className: "slr-combobox__group", children: [
      /* @__PURE__ */ u("div", { role: "presentation", className: "slr-combobox__label", children: n }),
      b
    ] }, n) : /* @__PURE__ */ u(f.Fragment, { children: b }, "ungrouped");
  });
}
export {
  he as Combobox
};
//# sourceMappingURL=combobox.js.map
