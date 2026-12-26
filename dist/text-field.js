import * as e from "react";
import { useLocale as t } from "./locale.js";
import { cn as n } from "./utils.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
// src/text-field.tsx
function a(...e) {
	return e.filter(Boolean).join(" ") || void 0;
}
var o = e.forwardRef(({ id: o, className: s, containerClassName: c, inputClassName: l, label: u, description: d, error: f, success: p, leading: m, trailing: h, action: g, variant: _ = "default", tone: v = "neutral", fieldSize: y = "md", hideLabel: b = !1, required: x = !1, disabled: S, "aria-describedby": C, "aria-invalid": w, maxLength: T, value: E, defaultValue: D, onChange: O, ...k }, A) => {
	let { messages: j } = t(), M = e.useId(), N = o ?? M, P = d ? `${N}-description` : void 0, F = f || p ? `${N}-message` : void 0, I = !!f || w === !0 || w === "true", L = I ? "danger" : v, R = T ? `${N}-counter` : void 0, [z, B] = e.useState(() => String(D ?? "").length), V = E === void 0 ? z : String(E).length;
	return /* @__PURE__ */ i("div", {
		"data-slot": "text-field",
		"data-variant": _,
		"data-tone": L,
		"data-size": y,
		"data-disabled": S || void 0,
		"data-invalid": I || void 0,
		className: n("slr-text-field", c),
		children: [
			u ? /* @__PURE__ */ i("label", {
				htmlFor: N,
				"data-slot": "text-field-label",
				className: n("slr-text-field__label", b && "slr-visually-hidden"),
				children: [u, x ? /* @__PURE__ */ r("span", {
					className: "slr-text-field__required",
					"aria-hidden": "true",
					children: "*"
				}) : null]
			}) : null,
			/* @__PURE__ */ i("div", {
				className: n("slr-text-field__control", s),
				children: [
					m ? /* @__PURE__ */ r("span", {
						className: "slr-text-field__adornment",
						"data-position": "leading",
						"aria-hidden": "true",
						children: m
					}) : null,
					/* @__PURE__ */ r("input", {
						...k,
						ref: A,
						id: N,
						"data-slot": "text-field-input",
						className: n("slr-text-field__input", l),
						disabled: S,
						required: x,
						"aria-invalid": I || void 0,
						"aria-describedby": a(C, P, F, R),
						maxLength: T,
						value: E,
						defaultValue: D,
						onChange: (e) => {
							B(e.target.value.length), O == null || O(e);
						}
					}),
					h ? /* @__PURE__ */ r("span", {
						className: "slr-text-field__adornment",
						"data-position": "trailing",
						"aria-hidden": "true",
						children: h
					}) : null,
					g ? /* @__PURE__ */ r("span", {
						className: "slr-text-field__action",
						children: g
					}) : null
				]
			}),
			d || f || p || T ? /* @__PURE__ */ i("div", {
				className: "slr-text-field__meta",
				children: [/* @__PURE__ */ i("div", {
					className: "slr-text-field__messages",
					children: [
						d ? /* @__PURE__ */ r("p", {
							id: P,
							className: "slr-text-field__description",
							children: d
						}) : null,
						f ? /* @__PURE__ */ r("p", {
							id: F,
							role: "alert",
							className: "slr-text-field__message",
							children: f
						}) : null,
						!f && p ? /* @__PURE__ */ r("p", {
							id: F,
							className: "slr-text-field__message",
							children: p
						}) : null
					]
				}), T ? /* @__PURE__ */ i("p", {
					id: R,
					className: "slr-text-field__counter",
					children: [/* @__PURE__ */ i("span", {
						"aria-hidden": "true",
						children: [
							V,
							"/",
							T
						]
					}), /* @__PURE__ */ r("span", {
						className: "slr-visually-hidden",
						children: j.characters(V, T)
					})]
				}) : null]
			}) : null
		]
	});
});
o.displayName = "TextField";
export { o as TextField };

//# sourceMappingURL=text-field.js.map