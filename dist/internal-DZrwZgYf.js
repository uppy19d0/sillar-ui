import * as e from "react";
// src/internal.ts
var t = typeof window > "u" ? e.useEffect : e.useLayoutEffect;
function n({ value: t, defaultValue: n, onChange: r }) {
	let [i, a] = e.useState(n), o = t !== void 0, s = o ? t : i, c = e.useRef(s), l = e.useRef(o), u = e.useRef(r);
	return c.current = s, l.current = o, u.current = r, [s, e.useCallback((e) => {
		var t;
		let n = typeof e == "function" ? e(c.current) : e;
		Object.is(n, c.current) || (c.current = n, l.current || a(n), (t = u.current) == null || t.call(u, n));
	}, [])];
}
var r = "a[href],button:not([disabled]),input:not([disabled]):not([type=\"hidden\"]),select:not([disabled]),textarea:not([disabled]),summary,audio[controls],video[controls],[contenteditable]:not([contenteditable=\"false\"]),[tabindex]:not([tabindex=\"-1\"])";
function i(e) {
	return Array.from(e.querySelectorAll(r)).filter((e) => {
		var t;
		return !e.closest("[hidden], [inert], [aria-hidden=\"true\"]") && (((t = e.checkVisibility) == null ? void 0 : t.call(e, { visibilityProperty: !0 })) ?? !0);
	});
}
export { n, t as r, i as t };

//# sourceMappingURL=internal-DZrwZgYf.js.map