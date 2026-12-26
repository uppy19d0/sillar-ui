import * as e from "react";
import { n as t } from "./internal-DZrwZgYf.js";
import { useLocale as n } from "./locale.js";
import { cn as r } from "./utils.js";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
// src/combobox.tsx
var o = (e) => e.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase();
function s(e, { normalizedQuery: t }) {
	let n = o(t);
	return [
		e.label,
		e.value,
		...e.keywords ?? []
	].some((e) => o(e).includes(n));
}
function c(e, t) {
	if (t === "first") return e.findIndex((e) => !e.disabled);
	for (let t = e.length - 1; t >= 0; --t) if (!e[t].disabled) return t;
	return -1;
}
var l = e.forwardRef(({ options: f, value: o, defaultValue: l = "", onValueChange: ee, inputValue: d, defaultInputValue: u = "", onInputValueChange: p, open: m, defaultOpen: h = !1, onOpenChange: g, filter: _ = s, onCreateOption: v, placeholder: te, emptyMessage: ne, loadingMessage: re, createMessage: y, loading: b = !1, loop: ie = !0, name: x, form: ae, required: S = !1, disabled: C = !1, inputProps: w, className: T, "aria-label": E, "aria-labelledby": D, ...oe }, O) => {
	var k, A;
	let { messages: j } = n(), se = te ?? j.searchOptions, ce = ne ?? j.noOptions, M = re ?? j.loadingOptions, le = y ?? j.createOption, [N, P] = t({
		value: o,
		defaultValue: l,
		onChange: ee
	}), F = ((k = f.find((e) => e.value === N)) == null ? void 0 : k.label) ?? u, [I, L] = t({
		value: d,
		defaultValue: F,
		onChange: p
	}), [R, z] = t({
		value: m,
		defaultValue: h,
		onChange: g
	}), [B, V] = e.useState(-1), H = e.useId(), U = e.useId(), W = e.useRef(null), G = I.trim(), K = !(!v || !G || b || f.some((e) => e.label.toLocaleLowerCase() === G.toLocaleLowerCase())), q = e.useMemo(() => {
		let e = I.trim().toLocaleLowerCase();
		return !e || f.some((e) => e.value === N && e.label === I) ? f : f.filter((t) => _(t, {
			query: I,
			normalizedQuery: e
		}));
	}, [
		_,
		f,
		I,
		N
	]), J = e.useMemo(() => K ? [...q, {
		value: "",
		label: G
	}] : q, [
		K,
		q,
		G
	]);
	e.useEffect(() => {
		V((e) => {
			if (e >= 0 && e < J.length && !J[e].disabled) return e;
			let t = J.findIndex((e) => e.value === N && !e.disabled);
			return t >= 0 && N ? t : c(J, "first");
		});
	}, [J, N]), e.useEffect(() => {
		let e = W.current, t = R ? e == null ? void 0 : e.querySelector("[data-active]") : null;
		e && t && (e.scrollTop = Math.min(t.offsetTop, Math.max(e.scrollTop, t.offsetTop + t.offsetHeight - e.clientHeight)));
	}, [
		B,
		J,
		R
	]);
	let Y = (A = f.find((e) => e.value === N)) == null ? void 0 : A.label, X = e.useRef({
		value: N,
		label: Y
	});
	e.useEffect(() => {
		let e = X.current, t = e.value !== N;
		(Y !== void 0 || !N && t) && (t || e.label !== Y) && (X.current = {
			value: N,
			label: Y
		}, d === void 0 && L(Y ?? ""));
	}, [
		d,
		N,
		Y,
		L
	]);
	let Z = () => {
		z(!1);
		let { value: e, label: t } = X.current;
		d === void 0 && N && e === N && t !== void 0 && I.trim() && L(t);
	}, Q = () => {
		v == null || v(G), z(!1);
	}, $ = e.useCallback((e) => {
		e.disabled || (P(e.value), L(e.label), z(!1));
	}, [
		z,
		L,
		P
	]), ue = [w == null ? void 0 : w["aria-describedby"], U].filter(Boolean).join(" ") || void 0;
	return /* @__PURE__ */ a("div", {
		...oe,
		ref: O,
		"data-slot": "combobox",
		"data-state": R ? "open" : "closed",
		className: r("slr-combobox", T),
		children: [
			/* @__PURE__ */ i("input", {
				...w,
				role: "combobox",
				"aria-label": (w == null ? void 0 : w["aria-label"]) ?? E,
				"aria-labelledby": (w == null ? void 0 : w["aria-labelledby"]) ?? D,
				"aria-describedby": ue,
				"aria-autocomplete": "list",
				"aria-controls": H,
				"aria-expanded": R,
				"aria-activedescendant": R && B >= 0 ? `${H}-${B}` : void 0,
				"aria-busy": b || void 0,
				disabled: C,
				required: S,
				value: I,
				placeholder: se,
				className: r("slr-field slr-input slr-combobox__input", w == null ? void 0 : w.className),
				onFocus: (e) => {
					var t;
					w == null || (t = w.onFocus) == null || t.call(w, e), e.defaultPrevented || z(!0);
				},
				onBlur: (e) => {
					var t, n;
					w == null || (t = w.onBlur) == null || t.call(w, e), !e.defaultPrevented && !((n = e.currentTarget.parentElement) != null && n.contains(e.relatedTarget)) && Z();
				},
				onClick: (e) => {
					var t;
					w == null || (t = w.onClick) == null || t.call(w, e), e.defaultPrevented || z(!0);
				},
				onChange: (e) => {
					L(e.target.value), V(-1), e.target.value || P(""), z(!0);
				},
				onKeyDown: (e) => {
					var t;
					w == null || (t = w.onKeyDown) == null || t.call(w, e), e.defaultPrevented || e.nativeEvent.isComposing || (e.key === "ArrowDown" || e.key === "ArrowUp" ? (e.preventDefault(), z(!0), V((t) => function(e, t, n, r) {
						if (!e.some((e) => !e.disabled)) return -1;
						let i = t;
						for (let o = 0; o < e.length; o += 1) {
							var a;
							if (i += n, r && (i = (i + e.length) % e.length), !r && (i < 0 || i >= e.length)) return t;
							if (!((a = e[i]) != null && a.disabled)) return i;
						}
						return t;
					}(J, t, e.key === "ArrowDown" ? 1 : -1, ie))) : (e.key === "Home" || e.key === "End") && R ? (e.preventDefault(), V(c(J, e.key === "Home" ? "first" : "last"))) : e.key === "Enter" && R ? q[B] && !q[B].disabled ? (e.preventDefault(), $(q[B])) : K && (e.preventDefault(), Q()) : e.key === "Escape" && (R && e.preventDefault(), Z()));
				}
			}),
			/* @__PURE__ */ i("span", {
				id: U,
				className: "slr-visually-hidden",
				role: "status",
				"aria-live": "polite",
				children: b ? M : j.optionsAvailable(q.length)
			}),
			R && /* @__PURE__ */ a("div", {
				ref: W,
				id: H,
				role: "listbox",
				"aria-busy": b || void 0,
				"data-slot": "combobox-content",
				className: "slr-combobox__content",
				children: [b ? /* @__PURE__ */ i("div", {
					role: "presentation",
					className: "slr-combobox__empty",
					children: M
				}) : q.length === 0 && !K ? /* @__PURE__ */ i("div", {
					role: "presentation",
					className: "slr-combobox__empty",
					children: ce
				}) : function(t, n) {
					let r = /* @__PURE__ */ new Map();
					return t.forEach((e, t) => {
						let n = e.group ?? "";
						r.set(n, [...r.get(n) ?? [], {
							option: e,
							index: t
						}]);
					}), Array.from(r, ([t, r]) => {
						let o = r.map(({ option: e, index: t }) => /* @__PURE__ */ a("button", {
							id: `${n.listboxId}-${t}`,
							type: "button",
							role: "option",
							"aria-selected": n.selected === e.value,
							"aria-disabled": e.disabled || void 0,
							disabled: e.disabled,
							tabIndex: -1,
							"data-active": n.activeIndex === t || void 0,
							className: "slr-combobox__option",
							onMouseDown: (e) => e.preventDefault(),
							onPointerMove: () => {
								e.disabled || n.setActiveIndex(t);
							},
							onClick: () => n.choose(e),
							children: [/* @__PURE__ */ i("span", {
								"aria-hidden": "true",
								children: n.selected === e.value ? "✓" : ""
							}), e.label]
						}, e.value));
						return t ? /* @__PURE__ */ a("div", {
							role: "group",
							"aria-label": t,
							className: "slr-combobox__group",
							children: [/* @__PURE__ */ i("div", {
								role: "presentation",
								className: "slr-combobox__label",
								children: t
							}), o]
						}, t) : /* @__PURE__ */ i(e.Fragment, { children: o }, "ungrouped");
					});
				}(q, {
					activeIndex: B,
					listboxId: H,
					selected: N,
					setActiveIndex: V,
					choose: $
				}), K && /* @__PURE__ */ a("button", {
					id: `${H}-${q.length}`,
					type: "button",
					role: "option",
					"aria-selected": "false",
					tabIndex: -1,
					"data-active": B === q.length || void 0,
					onPointerMove: () => V(q.length),
					className: "slr-combobox__option slr-combobox__create",
					onMouseDown: (e) => e.preventDefault(),
					onClick: Q,
					children: [/* @__PURE__ */ i("span", {
						"aria-hidden": "true",
						children: "+"
					}), le(G)]
				})]
			}),
			x && /* @__PURE__ */ i("input", {
				type: "hidden",
				name: x,
				value: N,
				disabled: C,
				form: ae
			})
		]
	});
});
l.displayName = "Combobox";
export { l as Combobox };

//# sourceMappingURL=combobox.js.map