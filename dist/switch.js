import { jsxs as k, Fragment as x, jsx as c } from "react/jsx-runtime";
import * as y from "react";
import { u as b } from "./internal-DqU2Y-Nf.js";
import { cn as N } from "./utils.js";
const S = y.forwardRef(
  ({ checked: h, defaultChecked: o = !1, onCheckedChange: d, onClick: t, className: n, disabled: a, type: u, name: r, form: l, value: i = "on", ...m }, f) => {
    const [e, p] = b({
      value: h,
      defaultValue: o,
      onChange: d
    });
    return /* @__PURE__ */ k(x, { children: [
      /* @__PURE__ */ c(
        "button",
        {
          ...m,
          ref: f,
          type: u ?? "button",
          role: "switch",
          "aria-checked": e,
          disabled: a,
          "data-slot": "switch",
          "data-state": e ? "checked" : "unchecked",
          className: N("slr-switch", n),
          onClick: (s) => {
            t == null || t(s), !s.defaultPrevented && !a && p((w) => !w);
          },
          children: /* @__PURE__ */ c("span", { className: "slr-switch__thumb", "data-state": e ? "checked" : "unchecked" })
        }
      ),
      r && /* @__PURE__ */ c("input", { type: "checkbox", name: r, form: l, value: i, checked: e, disabled: a, readOnly: !0, hidden: !0 })
    ] });
  }
);
S.displayName = "Switch";
export {
  S as Switch
};
//# sourceMappingURL=switch.js.map
