import { jsxs as e, jsx as i } from "react/jsx-runtime";
import * as m from "react";
import { useLocale as c } from "./locale.js";
import { cn as p } from "./utils.js";
const u = m.forwardRef(
  ({ label: s, size: r = "md", showLabel: o = !0, decorative: a = !1, className: n, ...d }, l) => {
    const { messages: t } = c();
    return /* @__PURE__ */ e(
      "span",
      {
        ...d,
        ref: l,
        "data-slot": "loading-indicator",
        "data-size": r,
        className: p("slr-loading-indicator", n),
        role: a ? void 0 : "status",
        "aria-live": a ? void 0 : "polite",
        "aria-atomic": a ? void 0 : !0,
        "aria-hidden": a ? !0 : void 0,
        children: [
          /* @__PURE__ */ i("span", { className: "slr-spinner", "aria-hidden": "true" }),
          a ? null : /* @__PURE__ */ i("span", { className: o ? void 0 : "slr-visually-hidden", children: s ?? `${t.loading}…` })
        ]
      }
    );
  }
);
u.displayName = "LoadingIndicator";
export {
  u as LoadingIndicator
};
//# sourceMappingURL=loading-indicator.js.map
