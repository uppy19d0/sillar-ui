import * as e from "react";
import { Button as c } from "./button.js";
import { a, i, l, n, o, r, t, u } from "./dialog-CxLcU3VX.js";
import { n as s } from "./internal-DZrwZgYf.js";
import { useLocale as d } from "./locale.js";
import { jsx as f, jsxs as p } from "react/jsx-runtime";
// src/confirm-dialog.tsx
function m({ trigger: m, title: h, description: g, children: _, confirmLabel: v, cancelLabel: y, confirmVariant: b = "destructive", confirmLoading: x = !1, onConfirm: S, contentProps: C, open: w, defaultOpen: T = !1, onOpenChange: E }) {
	let { messages: D } = d(), [O, k] = s({
		value: w,
		defaultValue: T,
		onChange: E
	}), [A, j] = e.useState(!1), M = (e) => {
		let c = S == null ? void 0 : S(e);
		e.defaultPrevented || (c instanceof Promise ? (j(!0), c.then(() => k(!1), () => void 0).finally(() => j(!1))) : k(!1));
	};
	return /* @__PURE__ */ p(t, {
		open: O,
		onOpenChange: k,
		children: [m ? /* @__PURE__ */ f(u, {
			asChild: !0,
			children: m
		}) : null, /* @__PURE__ */ p(r, {
			...C,
			children: [
				/* @__PURE__ */ p(o, { children: [/* @__PURE__ */ f(l, { children: h }), g ? /* @__PURE__ */ f(i, { children: g }) : null] }),
				_,
				/* @__PURE__ */ p(a, { children: [/* @__PURE__ */ f(n, {
					asChild: !0,
					children: /* @__PURE__ */ f(c, {
						variant: "outline",
						children: y ?? D.cancel
					})
				}), /* @__PURE__ */ f(c, {
					variant: b,
					loading: x || A,
					onClick: M,
					children: v ?? D.confirm
				})] })
			]
		})]
	});
}
export { m as ConfirmDialog };

//# sourceMappingURL=confirm-dialog.js.map