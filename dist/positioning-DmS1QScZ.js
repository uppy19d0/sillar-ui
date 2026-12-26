// src/internal/positioning.ts
function e(e, t, n) {
	return Math.max(t, Math.min(e, n));
}
function t(t, n, r, i = {}) {
	let { side: a = "bottom", align: o = "start", sideOffset: s = 6, collisionPadding: c = 8, avoidCollisions: l = !0, direction: u = "ltr", matchAnchorWidth: d = !1 } = i, f = {
		top: t.top - c,
		right: r.width - t.right - c,
		bottom: r.height - t.bottom - c,
		left: t.left - c
	}, p = a === "top" || a === "bottom" ? n.height : n.width, m = {
		top: "bottom",
		right: "left",
		bottom: "top",
		left: "right"
	}, h = l && f[a] < p && f[m[a]] > f[a] ? m[a] : a, g = h === "top" || h === "bottom", _ = u === "rtl" ? "end" : "start", v, y;
	return g ? (v = o === "center" ? t.left + (t.width - n.width) / 2 : o === _ ? t.left : t.right - n.width, y = h === "bottom" ? t.bottom + s : t.top - n.height - s) : (v = h === "right" ? t.right + s : t.left - n.width - s, y = o === "center" ? t.top + (t.height - n.height) / 2 : o === "start" ? t.top : t.bottom - n.height), l && (v = e(v, c, r.width - n.width - c), y = e(y, c, r.height - n.height - c)), {
		side: h,
		style: {
			position: "fixed",
			top: y,
			left: v,
			visibility: "visible",
			...d ? { minWidth: t.width } : {}
		}
	};
}
function n(e, t, n) {
	let r = null, i = !1, a = () => {
		i || r !== null || (r = window.requestAnimationFrame(() => {
			r = null, i || n();
		}));
	};
	n();
	let o = typeof ResizeObserver > "u" ? null : new ResizeObserver(a);
	return o == null || o.observe(e), o == null || o.observe(t), window.addEventListener("resize", a), window.addEventListener("scroll", a, {
		capture: !0,
		passive: !0
	}), () => {
		i = !0, r !== null && window.cancelAnimationFrame(r), o == null || o.disconnect(), window.removeEventListener("resize", a), window.removeEventListener("scroll", a, !0);
	};
}
export { t as n, n as t };

//# sourceMappingURL=positioning-DmS1QScZ.js.map