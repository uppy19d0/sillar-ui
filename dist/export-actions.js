import "react";
import { Button as e } from "./button.js";
import { useLocale as t } from "./locale.js";
import { cn as n } from "./utils.js";
import { jsx as r } from "react/jsx-runtime";
// src/export-actions.tsx
function i(e, { labels: t, onCopy: n, onDownload: r, onPdf: i, onPrint: a, onShare: o }) {
	let s = [];
	return a && s.push({
		kind: "print",
		label: (t == null ? void 0 : t.print) ?? e.print,
		onClick: a
	}), i && s.push({
		kind: "pdf",
		label: (t == null ? void 0 : t.pdf) ?? e.exportPdf,
		onClick: i
	}), n && s.push({
		kind: "copy",
		label: (t == null ? void 0 : t.copy) ?? e.copy,
		onClick: n
	}), o && s.push({
		kind: "share",
		label: (t == null ? void 0 : t.share) ?? e.share,
		onClick: o
	}), r && s.push({
		kind: "download",
		label: (t == null ? void 0 : t.download) ?? e.download,
		onClick: r
	}), s;
}
function a({ className: a, actions: o, labels: s, onPrint: c, onPdf: l, onCopy: u, onShare: d, onDownload: f, disabled: p = !1, size: m = "sm", ...h }) {
	let { messages: g } = t(), _ = o ?? i(g, {
		labels: s,
		onCopy: u,
		onDownload: f,
		onPdf: l,
		onPrint: c,
		onShare: d
	});
	return _.length === 0 ? null : /* @__PURE__ */ r("div", {
		"data-slot": "export-actions",
		className: n("slr-export-actions", a),
		...h,
		children: _.map((t) => /* @__PURE__ */ r(e, {
			size: m,
			variant: t.variant ?? (t.kind === "pdf" ? "default" : "outline"),
			loading: t.loading,
			disabled: p || t.disabled,
			onClick: t.onClick,
			"data-export-action": t.kind,
			children: t.label
		}, t.kind))
	});
}
export { a as ExportActions };

//# sourceMappingURL=export-actions.js.map