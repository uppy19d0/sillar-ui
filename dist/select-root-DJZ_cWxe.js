import * as e from "react";
import { n as t, r as n } from "./internal-DZrwZgYf.js";
import { t as r } from "./dismissable-layer-DuWHYV9f.js";
import { t as i } from "./portal-BgGQNZ4s.js";
import { n as a, t as o } from "./positioning-DmS1QScZ.js";
import { t as s } from "./roving-focus-BXWQiTw_.js";
import { useLocale as c } from "./locale.js";
import { composeRefs as l } from "./slot.js";
import { cn as u } from "./utils.js";
import { jsx as d, jsxs as f } from "react/jsx-runtime";
// src/internal/collection.ts
function p(e) {
	return e.trim().toLocaleLowerCase();
}
// src/select-root.tsx
var m = e.createContext(null);
function h(t) {
	let n = e.useContext(m);
	if (!n) throw Error(`${t} must be rendered inside SelectRoot.`);
	return n;
}
function g({ value: n, defaultValue: r = "", onValueChange: i, open: a, defaultOpen: o = !1, onOpenChange: s, disabled: c = !1, required: l = !1, name: u, form: p, children: h }) {
	let [g, _] = t({
		value: n,
		defaultValue: r,
		onChange: i
	}), [v, y] = t({
		value: a,
		defaultValue: o,
		onChange: s
	}), [b, x] = e.useState({
		value: "",
		label: ""
	}), S = e.useRef(null), C = e.useId(), w = e.useMemo(() => E(h, g), [h, g]), T = b.value === g ? b.label : w, D = e.useCallback((e) => x({
		value: g,
		label: e
	}), [g]), O = e.useCallback((e, t) => {
		var n;
		_(e), x({
			value: e,
			label: t
		}), y(!1), (n = S.current) == null || n.focus({ preventScroll: !0 });
	}, [_, y]), k = e.useMemo(() => ({
		value: g,
		label: T,
		setValue: O,
		setLabel: D,
		open: v,
		setOpen: y,
		disabled: c,
		required: l,
		triggerRef: S,
		contentId: C,
		name: u
	}), [
		C,
		c,
		T,
		u,
		l,
		v,
		g,
		D,
		y,
		O
	]);
	return /* @__PURE__ */ f(m.Provider, {
		value: k,
		children: [h, u && /* @__PURE__ */ d("input", {
			type: "hidden",
			name: u,
			value: g,
			disabled: c,
			required: l,
			form: p
		})]
	});
}
var _ = e.forwardRef(({ className: e, onClick: t, onKeyDown: n, disabled: r, type: i, children: a, ...o }, s) => {
	let c = h("SelectTrigger"), p = c.disabled || r;
	return /* @__PURE__ */ f("button", {
		...o,
		ref: l(s, c.triggerRef),
		type: i ?? "button",
		role: "combobox",
		"aria-controls": c.open ? c.contentId : void 0,
		"aria-expanded": c.open,
		"aria-haspopup": "listbox",
		"aria-required": c.required || void 0,
		disabled: p,
		"data-slot": "select-trigger",
		"data-state": c.open ? "open" : "closed",
		className: u("slr-select-trigger", e),
		onClick: (e) => {
			t == null || t(e), !e.defaultPrevented && !p && c.setOpen(!c.open);
		},
		onKeyDown: (e) => {
			n == null || n(e), e.defaultPrevented || p || [
				"ArrowDown",
				"ArrowUp",
				"Enter",
				" "
			].includes(e.key) && (e.preventDefault(), c.setOpen(!0));
		},
		children: [a, /* @__PURE__ */ d("span", {
			"aria-hidden": "true",
			className: "slr-select-trigger__chevron"
		})]
	});
});
_.displayName = "SelectTrigger";
function v({ placeholder: e, className: t, ...n }) {
	let { messages: r } = c(), i = h("SelectValue");
	return /* @__PURE__ */ d("span", {
		...n,
		"data-slot": "select-value",
		"data-placeholder": !i.value || void 0,
		className: u("slr-select-value", t),
		children: i.label || i.value || (e ?? r.selectOption)
	});
}
var y = e.forwardRef(({ align: t = "start", sideOffset: c = 6, collisionPadding: f = 8, loop: m = !0, portalContainer: g, className: _, style: v, onKeyDown: y, children: x, ...S }, C) => {
	let w = h("SelectContent"), T = e.useRef(null), [E, D] = e.useState({
		side: "bottom",
		style: { visibility: "hidden" }
	}), O = e.useRef(""), k = e.useRef(null);
	return n(() => {
		if (!w.open) return;
		let e = w.triggerRef.current, n = T.current;
		return !e || !n ? void 0 : o(e, n, () => D(a(e.getBoundingClientRect(), {
			width: n.offsetWidth,
			height: n.offsetHeight
		}, {
			width: window.innerWidth,
			height: window.innerHeight
		}, {
			side: "bottom",
			align: t,
			sideOffset: c,
			collisionPadding: f,
			matchAnchorWidth: !0,
			direction: window.getComputedStyle(e).direction === "rtl" ? "rtl" : "ltr"
		})));
	}, [
		t,
		f,
		w.open,
		w.triggerRef,
		c
	]), e.useEffect(() => {
		if (!w.open || !T.current) return;
		let e = T.current, t = r(e, {
			branches: [w.triggerRef.current],
			onDismiss: () => w.setOpen(!1),
			onEscapeKeyDown: (e) => {
				var t;
				e.preventDefault(), w.setOpen(!1), (t = w.triggerRef.current) == null || t.focus({ preventScroll: !0 });
			}
		}), n = requestAnimationFrame(() => {
			var t;
			let n = b(e);
			(t = n.find((e) => e.dataset.value === w.value) ?? n[0]) == null || t.focus();
		});
		return () => {
			cancelAnimationFrame(n), k.current && clearTimeout(k.current), O.current = "", t();
		};
	}, [
		w.open,
		w.setOpen,
		w.triggerRef,
		w.value
	]), !w.open || typeof document > "u" ? null : /* @__PURE__ */ d(i, {
		container: g,
		children: /* @__PURE__ */ d("div", {
			...S,
			ref: l(T, C),
			id: w.contentId,
			role: "listbox",
			tabIndex: -1,
			"data-slot": "select-content",
			"data-side": E.side,
			className: u("slr-select-content", _),
			style: {
				...E.style,
				...v
			},
			onKeyDown: (e) => {
				var t;
				if (y == null || y(e), e.defaultPrevented) return;
				let n = b(e.currentTarget), r = document.activeElement;
				if (e.key === "Escape" || e.key === "Tab") {
					var i;
					e.key === "Escape" && e.preventDefault(), (i = w.triggerRef.current) == null || i.focus({ preventScroll: !0 }), w.setOpen(!1);
				} else if ([
					"ArrowDown",
					"ArrowUp",
					"Home",
					"End"
				].includes(e.key)) {
					var a;
					e.preventDefault();
					let t = e.key === "ArrowDown" ? "next" : e.key === "ArrowUp" ? "previous" : e.key === "Home" ? "first" : "last";
					(a = s(n, r, {
						direction: t,
						loop: m
					})) == null || a.focus();
				} else if ((t = e.nativeEvent).key.length === 1 && !t.altKey && !t.ctrlKey && !t.metaKey && (e.key !== " " || O.current)) {
					var o;
					e.preventDefault(), O.current += e.key, k.current && clearTimeout(k.current), k.current = setTimeout(() => {
						O.current = "";
					}, 700), (o = function(e, t, n) {
						var r;
						let i = p(t);
						if (!i || e.length === 0) return null;
						let a = e.findIndex(({ element: e }) => e === n);
						return ((r = [...e.slice(a + 1), ...e.slice(0, a + 1)].find(({ textValue: e }) => p(e).startsWith(i))) == null ? void 0 : r.element) ?? null;
					}(function(e, t) {
						return Array.from(e.querySelectorAll(t)).filter((e) => e.getAttribute("aria-disabled") !== "true" && !e.hasAttribute("disabled")).map((e) => {
							var t;
							return {
								element: e,
								textValue: e.dataset.textValue ?? ((t = e.textContent) == null ? void 0 : t.trim()) ?? ""
							};
						});
					}(e.currentTarget, "[role=\"option\"]"), O.current, r)) == null || o.focus();
				}
			},
			children: x
		})
	});
});
y.displayName = "SelectContent";
function b(e) {
	return Array.from(e.querySelectorAll("[role=\"option\"]:not([aria-disabled=\"true\"])"));
}
var x = e.forwardRef(({ value: t, textValue: r, disabled: i, className: a, onClick: o, onPointerMove: s, children: c, type: p, ...m }, g) => {
	let _ = h("SelectItem"), v = _.value === t, y = e.useRef(null);
	return n(() => {
		var e;
		v && _.setLabel(r ?? ((e = y.current) == null || (e = e.textContent) == null ? void 0 : e.trim()) ?? t);
	}, [
		_.setLabel,
		v,
		r,
		t
	]), /* @__PURE__ */ f("button", {
		...m,
		ref: l(g, y),
		type: p ?? "button",
		role: "option",
		"aria-selected": v,
		"aria-disabled": i || void 0,
		disabled: i,
		tabIndex: -1,
		"data-slot": "select-item",
		"data-state": v ? "checked" : "unchecked",
		"data-value": t,
		"data-text-value": r,
		className: u("slr-select-item", a),
		onPointerMove: (e) => {
			s == null || s(e), !e.defaultPrevented && !i && e.currentTarget.focus();
		},
		onClick: (e) => {
			var n;
			o == null || o(e), !e.defaultPrevented && !i && _.setValue(t, r ?? ((n = e.currentTarget.textContent) == null ? void 0 : n.trim()) ?? t);
		},
		children: [/* @__PURE__ */ d("span", {
			"aria-hidden": "true",
			className: "slr-select-item__check",
			children: v ? "✓" : ""
		}), c]
	});
});
x.displayName = "SelectItem";
var S = e.createContext(void 0), C = e.forwardRef(({ className: t, children: n, "aria-label": r, "aria-labelledby": i, ...a }, o) => {
	let s = e.useId();
	return /* @__PURE__ */ d(S.Provider, {
		value: s,
		children: /* @__PURE__ */ d("div", {
			...a,
			ref: o,
			role: "group",
			"aria-label": r,
			"aria-labelledby": r ? i : i ?? s,
			"data-slot": "select-group",
			className: u("slr-select-group", t),
			children: n
		})
	});
});
C.displayName = "SelectGroup";
var w = e.forwardRef(({ className: t, id: n, ...r }, i) => {
	let a = e.useContext(S);
	return /* @__PURE__ */ d("div", {
		...r,
		ref: i,
		id: n ?? a,
		"data-slot": "select-label",
		className: u("slr-select-label", t)
	});
});
w.displayName = "SelectLabel";
var T = e.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ d("div", {
	...t,
	ref: n,
	role: "separator",
	"aria-orientation": "horizontal",
	"data-slot": "select-separator",
	className: u("slr-select-separator", e)
}));
T.displayName = "SelectSeparator";
function E(t, n) {
	let r = "";
	return e.Children.forEach(t, (t) => {
		if (r || !e.isValidElement(t)) return;
		let i = t.props;
		t.type === x && i.value === n ? r = i.textValue ?? D(i.children) ?? n : i.children && (r = E(i.children, n));
	}), r;
}
function D(t) {
	return e.Children.toArray(t).map((t) => typeof t == "string" || typeof t == "number" ? String(t) : e.isValidElement(t) ? D(t.props.children) : "").join("").trim();
}
export { g as a, v as c, w as i, C as n, T as o, x as r, _ as s, y as t };

//# sourceMappingURL=select-root-DJZ_cWxe.js.map