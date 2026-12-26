// src/internal/layer.ts
var e = /* @__PURE__ */ new Map(), t = [], n = 0, r = "";
function i(e) {
	return t.push(e), () => {
		let n = t.lastIndexOf(e);
		n >= 0 && t.splice(n, 1);
	};
}
function a(e) {
	return t.at(-1) === e;
}
function o(e, n) {
	return t.slice(t.indexOf(e) + 1).some((e) => e.contains(n));
}
function s(e) {
	let n = t.lastIndexOf(e);
	return n >= 0 && t.slice(n + 1).every((t) => e.contains(t));
}
var c = "[data-slot=\"toast-viewport\"]";
function l() {
	return n === 0 && (r = document.body.style.overflow, document.body.style.overflow = "hidden"), n += 1, () => {
		(n = Math.max(0, n - 1)) === 0 && (document.body.style.overflow = r);
	};
}
function u(t) {
	let n = /* @__PURE__ */ new Set(), r = t, i = r.parentElement, a = (e) => {
		e instanceof HTMLElement && !e.matches("[data-slot=\"toast-viewport\"]") && (e.querySelector("[data-slot=\"toast-viewport\"]") ? [...e.children].forEach(a) : n.add(e));
	};
	for (; i;) {
		for (let e of i.children) e instanceof HTMLElement && e !== r && ![
			"SCRIPT",
			"STYLE",
			"LINK"
		].includes(e.tagName) && a(e);
		if (i === document.body) break;
		r = i, i = r.parentElement;
	}
	let o = [...n];
	return o.forEach((t) => {
		let n = e.get(t);
		n ? n.count += 1 : (e.set(t, {
			count: 1,
			inert: t.inert === !0,
			ariaHidden: t.getAttribute("aria-hidden")
		}), t.inert = !0, t.setAttribute("aria-hidden", "true"));
	}), () => {
		o.forEach((t) => {
			let n = e.get(t);
			n && (--n.count, n.count > 0 || (t.inert = n.inert, n.ariaHidden === null ? t.removeAttribute("aria-hidden") : t.setAttribute("aria-hidden", n.ariaHidden), e.delete(t)));
		});
	};
}
export { i as a, u as i, a as n, c as o, l as r, s, o as t };

//# sourceMappingURL=layer-Dx3VaSe-.js.map