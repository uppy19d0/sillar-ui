import * as e from "react";
import { n } from "./internal-DZrwZgYf.js";
import { t } from "./dismissable-layer-DuWHYV9f.js";
import { t as r } from "./roving-focus-BXWQiTw_.js";
import { useLocale as i } from "./locale.js";
import { composeRefs as a } from "./slot.js";
import { cn as o } from "./utils.js";
import { jsx as s } from "react/jsx-runtime";
// src/navigation-menu.tsx
var c = e.createContext(null);
function l(n) {
	let t = e.useContext(c);
	if (!t) throw Error(`${n} must be rendered inside NavigationMenu.`);
	return t;
}
var u = e.forwardRef(({ value: r, defaultValue: l = "", onValueChange: u, label: d, className: f, children: p, onBlur: m, ...h }, g) => {
	let { messages: _ } = i(), v = e.useRef(null), [y, b] = n({
		value: r,
		defaultValue: l,
		onChange: u
	}), x = e.useId(), S = e.useMemo(() => ({
		value: y,
		setValue: b,
		baseId: x
	}), [
		x,
		y,
		b
	]);
	return e.useEffect(() => {
		let e = v.current;
		if (y && e) return t(e, {
			onDismiss: () => b(""),
			onEscapeKeyDown: (n) => {
				n.preventDefault();
				let t = e.querySelector("[data-slot=\"navigation-menu-trigger\"][data-state=\"open\"]");
				b(""), t == null || t.focus({ preventScroll: !0 });
			}
		});
	}, [y, b]), /* @__PURE__ */ s(c.Provider, {
		value: S,
		children: /* @__PURE__ */ s("nav", {
			...h,
			ref: a(v, g),
			onBlur: (e) => {
				m == null || m(e), e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && b("");
			},
			"aria-label": d ?? _.primaryNavigation,
			"data-slot": "navigation-menu",
			className: o("slr-navigation", f),
			children: p
		})
	});
});
u.displayName = "NavigationMenu";
var d = e.forwardRef(({ className: e, ...n }, t) => /* @__PURE__ */ s("ul", {
	...n,
	ref: t,
	"data-slot": "navigation-menu-list",
	className: o("slr-navigation__list", e)
}));
d.displayName = "NavigationMenuList";
var f = e.forwardRef((e, n) => /* @__PURE__ */ s("li", {
	...e,
	ref: n,
	"data-slot": "navigation-menu-item"
}));
f.displayName = "NavigationMenuItem";
var p = e.forwardRef(({ value: e, className: n, onClick: t, onKeyDown: i, type: a, ...c }, u) => {
	let d = l("NavigationMenuTrigger"), f = d.value === e;
	return /* @__PURE__ */ s("button", {
		...c,
		ref: u,
		type: a ?? "button",
		"aria-expanded": f,
		"aria-controls": `${d.baseId}-${encodeURIComponent(e)}-content`,
		"data-slot": "navigation-menu-trigger",
		"data-state": f ? "open" : "closed",
		className: o("slr-navigation__trigger", n),
		onClick: (n) => {
			t == null || t(n), n.defaultPrevented || d.setValue(f ? "" : e);
		},
		onKeyDown: (e) => {
			var n;
			if (i == null || i(e), e.defaultPrevented || ![
				"ArrowLeft",
				"ArrowRight",
				"Home",
				"End"
			].includes(e.key)) return;
			let t = e.currentTarget.closest("[data-slot=\"navigation-menu-list\"]"), a = Array.from((t == null ? void 0 : t.querySelectorAll("[data-slot=\"navigation-menu-trigger\"]:not(:disabled),a[href]")) ?? []).filter((e) => !e.closest("[data-slot=\"navigation-menu-content\"]")), o = e.key === "ArrowLeft" ? "previous" : e.key === "ArrowRight" ? "next" : e.key === "Home" ? "first" : "last";
			e.preventDefault(), (n = r(a, e.currentTarget, { direction: o })) == null || n.focus();
		}
	});
});
p.displayName = "NavigationMenuTrigger";
var m = e.forwardRef(({ value: e, className: n, ...t }, r) => {
	let i = l("NavigationMenuContent"), a = i.value === e;
	return /* @__PURE__ */ s("div", {
		...t,
		ref: r,
		id: `${i.baseId}-${encodeURIComponent(e)}-content`,
		hidden: !a,
		"data-slot": "navigation-menu-content",
		"data-state": a ? "open" : "closed",
		className: o("slr-navigation__content", n)
	});
});
m.displayName = "NavigationMenuContent";
var h = e.forwardRef(({ className: n, onClick: t, ...r }, i) => {
	let a = e.useContext(c);
	return /* @__PURE__ */ s("a", {
		...r,
		ref: i,
		"data-slot": "navigation-menu-link",
		className: o("slr-navigation__link", n),
		onClick: (e) => {
			t == null || t(e), a == null || a.setValue("");
		}
	});
});
h.displayName = "NavigationMenuLink";
export { u as NavigationMenu, m as NavigationMenuContent, f as NavigationMenuItem, h as NavigationMenuLink, d as NavigationMenuList, p as NavigationMenuTrigger };

//# sourceMappingURL=navigation-menu.js.map