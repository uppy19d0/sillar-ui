import { jsx as k } from "react/jsx-runtime";
import { Button as v } from "./button.js";
import { useLocale as A } from "./locale.js";
import { cn as e } from "./utils.js";
function w(t, {
  labels: i,
  onCopy: d,
  onDownload: r,
  onPdf: p,
  onPrint: c,
  onShare: f
}) {
  const n = [];
  return c && n.push({ kind: "print", label: (i == null ? void 0 : i.print) ?? t.print, onClick: c }), p && n.push({ kind: "pdf", label: (i == null ? void 0 : i.pdf) ?? t.exportPdf, onClick: p }), d && n.push({ kind: "copy", label: (i == null ? void 0 : i.copy) ?? t.copy, onClick: d }), f && n.push({ kind: "share", label: (i == null ? void 0 : i.share) ?? t.share, onClick: f }), r && n.push({
    kind: "download",
    label: (i == null ? void 0 : i.download) ?? t.download,
    onClick: r
  }), n;
}
function E({
  className: t,
  actions: i,
  labels: d,
  onPrint: r,
  onPdf: p,
  onCopy: c,
  onShare: f,
  onDownload: n,
  disabled: h = !1,
  size: m = "sm",
  ...x
}) {
  const { messages: C } = A(), u = i ?? w(C, { labels: d, onCopy: c, onDownload: n, onPdf: p, onPrint: r, onShare: f });
  return u.length === 0 ? null : /* @__PURE__ */ k("div", { "data-slot": "export-actions", className: e("slr-export-actions", t), ...x, children: u.map((o) => /* @__PURE__ */ k(
    v,
    {
      size: m,
      variant: o.variant ?? (o.kind === "pdf" ? "default" : "outline"),
      loading: o.loading,
      disabled: h || o.disabled,
      onClick: o.onClick,
      "data-export-action": o.kind,
      children: o.label
    },
    o.kind
  )) });
}
export {
  E as ExportActions
};
//# sourceMappingURL=export-actions.js.map
