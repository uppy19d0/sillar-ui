import { jsxs as l, jsx as e } from "react/jsx-runtime";
import * as f from "react";
import { useLocale as K } from "./locale.js";
import { cn as n } from "./utils.js";
function M(...r) {
  return r.filter(Boolean).join(" ") || void 0;
}
const O = f.forwardRef(
  ({
    id: r,
    className: F,
    containerClassName: S,
    inputClassName: $,
    label: _,
    description: i,
    error: t,
    success: s,
    leading: p,
    trailing: h,
    action: v,
    variant: B = "default",
    tone: R = "neutral",
    fieldSize: w = "md",
    hideLabel: z = !1,
    required: x = !1,
    disabled: N,
    "aria-describedby": k,
    "aria-invalid": g,
    maxLength: d,
    value: c,
    defaultValue: y,
    onChange: o,
    ...q
  }, A) => {
    const { messages: D } = K(), E = f.useId(), a = r ?? E, b = i ? `${a}-description` : void 0, m = t || s ? `${a}-message` : void 0, u = !!t || g === !0 || g === "true", G = u ? "danger" : R, I = d ? `${a}-counter` : void 0, [H, J] = f.useState(() => String(y ?? "").length), T = c === void 0 ? H : String(c).length;
    return /* @__PURE__ */ l(
      "div",
      {
        "data-slot": "text-field",
        "data-variant": B,
        "data-tone": G,
        "data-size": w,
        "data-disabled": N || void 0,
        "data-invalid": u || void 0,
        className: n("slr-text-field", S),
        children: [
          _ ? /* @__PURE__ */ l(
            "label",
            {
              htmlFor: a,
              "data-slot": "text-field-label",
              className: n("slr-text-field__label", z && "slr-visually-hidden"),
              children: [
                _,
                x ? /* @__PURE__ */ e("span", { className: "slr-text-field__required", "aria-hidden": "true", children: "*" }) : null
              ]
            }
          ) : null,
          /* @__PURE__ */ l("div", { className: n("slr-text-field__control", F), children: [
            p ? /* @__PURE__ */ e("span", { className: "slr-text-field__adornment", "data-position": "leading", "aria-hidden": "true", children: p }) : null,
            /* @__PURE__ */ e(
              "input",
              {
                ...q,
                ref: A,
                id: a,
                "data-slot": "text-field-input",
                className: n("slr-text-field__input", $),
                disabled: N,
                required: x,
                "aria-invalid": u || void 0,
                "aria-describedby": M(k, b, m, I),
                maxLength: d,
                value: c,
                defaultValue: y,
                onChange: (j) => {
                  J(j.target.value.length), o == null || o(j);
                }
              }
            ),
            h ? /* @__PURE__ */ e("span", { className: "slr-text-field__adornment", "data-position": "trailing", "aria-hidden": "true", children: h }) : null,
            v ? /* @__PURE__ */ e("span", { className: "slr-text-field__action", children: v }) : null
          ] }),
          i || t || s || d ? /* @__PURE__ */ l("div", { className: "slr-text-field__meta", children: [
            /* @__PURE__ */ l("div", { className: "slr-text-field__messages", children: [
              i ? /* @__PURE__ */ e("p", { id: b, className: "slr-text-field__description", children: i }) : null,
              t ? /* @__PURE__ */ e("p", { id: m, role: "alert", className: "slr-text-field__message", children: t }) : null,
              !t && s ? /* @__PURE__ */ e("p", { id: m, className: "slr-text-field__message", children: s }) : null
            ] }),
            d ? /* @__PURE__ */ l("p", { id: I, className: "slr-text-field__counter", children: [
              /* @__PURE__ */ l("span", { "aria-hidden": "true", children: [
                T,
                "/",
                d
              ] }),
              /* @__PURE__ */ e("span", { className: "slr-visually-hidden", children: D.characters(T, d) })
            ] }) : null
          ] }) : null
        ]
      }
    );
  }
);
O.displayName = "TextField";
export {
  O as TextField
};
//# sourceMappingURL=text-field.js.map
