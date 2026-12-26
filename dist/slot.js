import * as e from "react";
import { cn as t } from "./utils.js";
// src/slot.tsx
function n(...e) {
	return (t) => {
		let n = e.map((e) => {
			if (typeof e == "function") return e(t);
			e && (e.current = t);
		});
		if (n.some((e) => typeof e == "function")) return () => {
			e.forEach((e, t) => {
				let r = n[t];
				typeof r == "function" ? r() : typeof e == "function" ? e(null) : e && (e.current = null);
			});
		};
	};
}
var r = e.forwardRef(({ children: r, ...i }, a) => {
	if (!e.isValidElement(r) || r.type === e.Fragment) throw Error("Sillar UI Slot expects exactly one valid non-Fragment React element.");
	let o = r.props, s = {
		...i,
		...o
	};
	Object.keys(i).forEach((e) => {
		/^on[A-Z]/.test(e) && typeof i[e] == "function" && (s[e] = function(e, t) {
			return (n) => {
				e == null || e(n), n.defaultPrevented || t == null || t(n);
			};
		}(o[e], i[e]));
	}), s.className = t(i.className, o.className), s.style = {
		...i.style,
		...o.style
	};
	let c = function(e) {
		let t = Object.getOwnPropertyDescriptor(e.props, "ref"), n = Object.getOwnPropertyDescriptor(e, "ref");
		return (t && "value" in t ? t.value : void 0) ?? (n && "value" in n ? n.value : void 0);
	}(r);
	return s.ref = e.useMemo(() => n(a, c), [a, c]), e.cloneElement(r, s);
});
r.displayName = "Slot";
export { r as Slot, n as composeRefs };

//# sourceMappingURL=slot.js.map