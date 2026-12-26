import "react";
import { cn as e } from "./utils.js";
import { jsx as t } from "react/jsx-runtime";
// src/section.tsx
function n({ className: n, containerClassName: r, children: i, ...a }) {
	return /* @__PURE__ */ t("section", {
		className: e("slr-section", n),
		...a,
		children: /* @__PURE__ */ t("div", {
			className: e("slr-container", r),
			children: i
		})
	});
}
function r({ className: n, ...r }) {
	return /* @__PURE__ */ t("header", {
		className: e("slr-section-header", n),
		...r
	});
}
function i({ className: n, ...r }) {
	return /* @__PURE__ */ t("span", {
		className: e("slr-eyebrow", n),
		...r
	});
}
function a({ className: n, ...r }) {
	return /* @__PURE__ */ t("h2", {
		className: e("slr-section-title", n),
		...r
	});
}
function o({ className: n, ...r }) {
	return /* @__PURE__ */ t("p", {
		className: e("slr-section-description", n),
		...r
	});
}
export { n as Section, o as SectionDescription, i as SectionEyebrow, r as SectionHeader, a as SectionTitle };

//# sourceMappingURL=section.js.map