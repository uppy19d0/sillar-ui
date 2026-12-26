import { useState as e } from "react";
import { r } from "./internal-DZrwZgYf.js";
// src/internal/roving-focus.ts
function n(e, r, { direction: n, loop: t = !0 }) {
	if (e.length === 0) return null;
	if (n === "first") return e[0];
	if (n === "last") return e.at(-1) ?? null;
	let i = Math.max(0, e.indexOf(r ?? e[0])) + (n === "next" ? 1 : -1);
	return e[t ? (i + e.length) % e.length : Math.max(0, Math.min(i, e.length - 1))] ?? null;
}
function t(n, t, i) {
	let [a, o] = e(null);
	return r(() => {
		var e;
		let r = Array.from(((e = n.current) == null ? void 0 : e.querySelectorAll(t)) ?? []), a = r.find((e) => e.dataset.value === i) ?? r[0];
		o((a == null ? void 0 : a.dataset.value) ?? null);
	}), a;
}
export { t as n, n as t };

//# sourceMappingURL=roving-focus-BXWQiTw_.js.map