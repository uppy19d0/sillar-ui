import { a, n, t } from "./layer-Dx3VaSe-.js";
// src/internal/dismissable-layer.ts
function r(r, i) {
	let e = a(r), o = (a) => {
		var n;
		let e = a.target;
		r.contains(e) || t(r, e) || (n = i.branches) != null && n.some((a) => a == null ? void 0 : a.contains(e)) || i.onDismiss();
	}, s = (a) => {
		var t;
		a.key === "Escape" && !a.defaultPrevented && n(r) && ((t = i.onEscapeKeyDown) == null || t.call(i, a));
	};
	return document.addEventListener("pointerdown", o), document.addEventListener("keydown", s), () => {
		document.removeEventListener("pointerdown", o), document.removeEventListener("keydown", s), e();
	};
}
export { r as t };

//# sourceMappingURL=dismissable-layer-DuWHYV9f.js.map