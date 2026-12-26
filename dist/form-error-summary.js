import { jsxs as b, jsx as l } from "react/jsx-runtime";
import * as i from "react";
import { useLocale as p } from "./locale.js";
import { cn as _ } from "./utils.js";
const I = i.forwardRef(
  ({ errors: o, title: n, className: c, id: s, tabIndex: d = -1, role: f = "region", ...m }, u) => {
    const y = i.useId(), { messages: h } = p();
    if (o.length === 0) return null;
    const t = `${s ?? y}-title`;
    return /* @__PURE__ */ b(
      "div",
      {
        ...m,
        ref: u,
        id: s,
        role: f,
        tabIndex: d,
        "aria-labelledby": m["aria-labelledby"] ?? (m["aria-label"] ? void 0 : t),
        className: _("slr-form-error-summary", c),
        children: [
          /* @__PURE__ */ l("h2", { id: t, className: "slr-form-error-summary__title", children: n ?? h.formProblem }),
          /* @__PURE__ */ l("ul", { className: "slr-form-error-summary__list", children: o.map((e, g) => /* @__PURE__ */ l("li", { children: /* @__PURE__ */ l(
            "a",
            {
              href: `#${encodeURIComponent(e.id)}`,
              className: "slr-form-error-summary__link",
              onClick: (r) => {
                if (r.defaultPrevented || r.button !== 0 || r.metaKey || r.ctrlKey || r.shiftKey || r.altKey) return;
                r.preventDefault();
                const a = r.currentTarget.ownerDocument.getElementById(e.id);
                a && "focus" in a && typeof a.focus == "function" && a.focus();
              },
              children: e.message
            }
          ) }, `${e.id}-${g}`)) })
        ]
      }
    );
  }
);
I.displayName = "FormErrorSummary";
export {
  I as FormErrorSummary
};
//# sourceMappingURL=form-error-summary.js.map
