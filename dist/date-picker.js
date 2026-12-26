import * as e from "react";
import { useLocale as t } from "./locale.js";
import { cn as n } from "./utils.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
// src/date-picker.tsx
var a = (e, t) => e.getFullYear() === t.getFullYear() && e.getMonth() === t.getMonth() && e.getDate() === t.getDate(), o = (e) => new Date(e.getFullYear(), e.getMonth(), e.getDate()), s = (e, t) => new Date(e.getFullYear(), e.getMonth(), e.getDate() + t), c = (e, t) => new Date(e.getFullYear(), e.getMonth() + t, Math.min(e.getDate(), new Date(e.getFullYear(), e.getMonth() + t + 1, 0).getDate())), l = (e, t) => new Date(e.getFullYear(), e.getMonth() + t, 1), u = e.forwardRef(({ value: u, defaultValue: d = null, onValueChange: f, month: p, defaultMonth: m, onMonthChange: h, min: g, max: _, locale: v, weekStartsOn: y = 0, previousLabel: b, nextLabel: x, className: S, ...C }, w) => {
	let T = t(), E = v ?? T.locale ?? "en", D = e.useRef(null), O = u !== void 0, [k, A] = e.useState(d), j = O ? u : k, M = p !== void 0, [N, P] = e.useState(() => o(m ?? j ?? /* @__PURE__ */ new Date())), F = M ? p : N, [I, L] = e.useState(() => o(j ?? /* @__PURE__ */ new Date())), R = (e) => {
		let t = new Date(e.getFullYear(), e.getMonth(), 1);
		M || P(t), h == null || h(t);
	}, z = (e) => {
		O || A(e), f == null || f(e), L(e);
	}, B = new Date(F.getFullYear(), F.getMonth(), 1), V = s(B, -((B.getDay() - y + 7) % 7)), H = Array.from({ length: 42 }, (e, t) => s(V, t)), U = new Intl.DateTimeFormat(E, { weekday: "short" }), W = new Intl.DateTimeFormat(E, {
		month: "long",
		year: "numeric"
	}), G = new Intl.DateTimeFormat(E, { dateStyle: "full" }), K = /* @__PURE__ */ new Date(2024, 0, y === 1 ? 1 : 7), q = (e) => !!(g && o(e) < o(g) || _ && o(e) > o(_)), J = H.filter((e) => e.getMonth() === B.getMonth() && !q(e)), Y = H.find((e) => a(e, I) && !q(e)) ?? J[0] ?? H.find((e) => !q(e)) ?? B, X = (e) => {
		L(e), (e.getMonth() !== F.getMonth() || e.getFullYear() !== F.getFullYear()) && R(e), requestAnimationFrame(() => {
			var t;
			return (t = D.current) == null || (t = t.querySelector(`[data-sillar-date="${e.getFullYear()}-${e.getMonth()}-${e.getDate()}"]`)) == null ? void 0 : t.focus();
		});
	};
	return /* @__PURE__ */ i("div", {
		...C,
		ref: w,
		"data-slot": "date-picker",
		className: n("slr-date-picker", S),
		children: [/* @__PURE__ */ i("div", {
			className: "slr-date-picker__header",
			children: [
				/* @__PURE__ */ r("button", {
					type: "button",
					"aria-label": b ?? T.messages.previousMonth,
					className: "slr-date-picker__nav",
					onClick: () => R(l(F, -1)),
					children: "‹"
				}),
				/* @__PURE__ */ r("div", {
					"aria-live": "polite",
					className: "slr-date-picker__month",
					children: W.format(F)
				}),
				/* @__PURE__ */ r("button", {
					type: "button",
					"aria-label": x ?? T.messages.nextMonth,
					className: "slr-date-picker__nav",
					onClick: () => R(l(F, 1)),
					children: "›"
				})
			]
		}), /* @__PURE__ */ i("div", {
			ref: D,
			role: "grid",
			"aria-label": W.format(F),
			className: "slr-date-picker__grid",
			children: [/* @__PURE__ */ r("div", {
				role: "row",
				className: "slr-date-picker__row",
				children: Array.from({ length: 7 }, (e, t) => /* @__PURE__ */ r("div", {
					role: "columnheader",
					"aria-label": U.format(s(K, t)),
					className: "slr-date-picker__weekday",
					children: U.format(s(K, t)).slice(0, 2)
				}, t))
			}), Array.from({ length: 6 }, (e, t) => /* @__PURE__ */ r("div", {
				role: "row",
				className: "slr-date-picker__row",
				children: H.slice(t * 7, t * 7 + 7).map((e) => {
					let t = e.getMonth() !== F.getMonth(), n = j ? a(e, j) : !1, i = q(e);
					return /* @__PURE__ */ r("button", {
						type: "button",
						role: "gridcell",
						"aria-label": G.format(e),
						"aria-selected": n,
						disabled: i,
						tabIndex: a(e, Y) ? 0 : -1,
						"data-sillar-date": `${e.getFullYear()}-${e.getMonth()}-${e.getDate()}`,
						"data-outside": t || void 0,
						"data-today": a(e, /* @__PURE__ */ new Date()) || void 0,
						"data-state": n ? "selected" : "unselected",
						className: "slr-date-picker__day",
						onClick: () => z(e),
						onKeyDown: (t) => {
							let n = null;
							t.key === "ArrowLeft" && (n = s(e, -1)), t.key === "ArrowRight" && (n = s(e, 1)), t.key === "ArrowUp" && (n = s(e, -7)), t.key === "ArrowDown" && (n = s(e, 7)), t.key === "Home" && (n = s(e, -((e.getDay() - y + 7) % 7))), t.key === "End" && (n = s(e, 6 - (e.getDay() - y + 7) % 7)), t.key === "PageUp" && (n = c(e, -1)), t.key === "PageDown" && (n = c(e, 1)), n && (t.preventDefault(), q(n) || X(n));
						},
						children: e.getDate()
					}, e.toISOString());
				})
			}, t))]
		})]
	});
});
u.displayName = "DatePicker";
export { u as DatePicker };

//# sourceMappingURL=date-picker.js.map