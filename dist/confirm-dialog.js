import { jsxs as l, jsx as e } from "react/jsx-runtime";
import * as S from "react";
import { Button as d } from "./button.js";
import { Dialog as T, DialogTrigger as b, DialogContent as k, DialogHeader as y, DialogTitle as B, DialogDescription as F, DialogFooter as H, DialogClose as L } from "./dialog.js";
import { u as R } from "./internal-DqU2Y-Nf.js";
import { useLocale as V } from "./locale.js";
function G({
  trigger: t,
  title: u,
  description: o,
  children: f,
  confirmLabel: g,
  cancelLabel: h,
  confirmVariant: m = "destructive",
  confirmLoading: p = !1,
  onConfirm: n,
  contentProps: D,
  open: v,
  defaultOpen: C = !1,
  onOpenChange: x
}) {
  const { messages: r } = V(), [O, i] = R({ value: v, defaultValue: C, onChange: x }), [P, a] = S.useState(!1), j = (s) => {
    const c = n == null ? void 0 : n(s);
    if (!s.defaultPrevented) {
      if (!(c instanceof Promise)) {
        i(!1);
        return;
      }
      a(!0), c.then(() => i(!1), () => {
      }).finally(() => a(!1));
    }
  };
  return /* @__PURE__ */ l(T, { open: O, onOpenChange: i, children: [
    t ? /* @__PURE__ */ e(b, { asChild: !0, children: t }) : null,
    /* @__PURE__ */ l(k, { ...D, children: [
      /* @__PURE__ */ l(y, { children: [
        /* @__PURE__ */ e(B, { children: u }),
        o ? /* @__PURE__ */ e(F, { children: o }) : null
      ] }),
      f,
      /* @__PURE__ */ l(H, { children: [
        /* @__PURE__ */ e(L, { asChild: !0, children: /* @__PURE__ */ e(d, { variant: "outline", children: h ?? r.cancel }) }),
        /* @__PURE__ */ e(d, { variant: m, loading: p || P, onClick: j, children: g ?? r.confirm })
      ] })
    ] })
  ] });
}
export {
  G as ConfirmDialog
};
//# sourceMappingURL=confirm-dialog.js.map
