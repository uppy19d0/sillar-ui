import { jsxs as d, jsx as e } from "react/jsx-runtime";
import { Button as c } from "./button.js";
import { Skeleton as p } from "./progress.js";
import { useLocale as h } from "./locale.js";
import { cn as u } from "./utils.js";
function _({
  className: n,
  icon: r,
  title: a,
  description: s,
  actions: t,
  children: i,
  ...o
}) {
  return /* @__PURE__ */ d("div", { "data-slot": "empty-state", className: u("slr-empty-state", n), ...o, children: [
    r ? /* @__PURE__ */ e("div", { className: "slr-empty-state__icon", "aria-hidden": "true", children: r }) : null,
    /* @__PURE__ */ d("div", { className: "slr-empty-state__body", children: [
      /* @__PURE__ */ e("h3", { className: "slr-empty-state__title", children: a }),
      s ? /* @__PURE__ */ e("p", { className: "slr-empty-state__description", children: s }) : null
    ] }),
    i,
    t != null && t.length ? /* @__PURE__ */ e("div", { className: "slr-empty-state__actions", children: t.map((l, m) => l.href ? /* @__PURE__ */ e(c, { asChild: !0, variant: l.variant ?? "default", children: /* @__PURE__ */ e("a", { href: l.href, children: l.label }) }, `${String(l.label)}-${m}`) : /* @__PURE__ */ e(
      c,
      {
        variant: l.variant ?? (m === 0 ? "default" : "outline"),
        onClick: l.onClick,
        children: l.label
      },
      `${String(l.label)}-${m}`
    )) }) : null
  ] });
}
function b({ actions: n, retryLabel: r, onRetry: a, ...s }) {
  const { messages: t } = h(), i = a ? [{ label: r ?? t.tryAgain, onClick: a, variant: "default" }] : [];
  return /* @__PURE__ */ e(
    _,
    {
      ...s,
      "data-tone": "danger",
      icon: /* @__PURE__ */ e("span", { children: "!" }),
      actions: [...i, ...n ?? []]
    }
  );
}
function S({
  className: n,
  title: r,
  description: a,
  rows: s = 3,
  ...t
}) {
  const { messages: i } = h();
  return /* @__PURE__ */ d("div", { "data-slot": "loading-state", className: u("slr-loading-state", n), role: "status", "aria-busy": "true", ...t, children: [
    /* @__PURE__ */ d("div", { className: "slr-loading-state__copy", children: [
      /* @__PURE__ */ e("p", { className: "slr-loading-state__title", children: r ?? i.loading }),
      a ? /* @__PURE__ */ e("p", { className: "slr-loading-state__description", children: a }) : null
    ] }),
    /* @__PURE__ */ e("div", { className: "slr-loading-state__skeletons", "aria-hidden": "true", children: Array.from({ length: s }, (o, l) => /* @__PURE__ */ e(p, { style: { width: `${100 - l * 12}%` } }, l)) })
  ] });
}
export {
  _ as EmptyState,
  b as ErrorState,
  S as LoadingState
};
//# sourceMappingURL=empty-state.js.map
