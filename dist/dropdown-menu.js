import { jsx as w } from "react/jsx-runtime";
import * as a from "react";
import { a as H, u as U } from "./internal-DqU2Y-Nf.js";
import { a as $ } from "./dismissable-layer-Dnx1pVDz.js";
import { P as F } from "./portal-DEB9SKy7.js";
import { a as V, c as j } from "./positioning-Dou4VK0g.js";
import { m as k } from "./roving-focus-DyQLs8l5.js";
import { Slot as B, composeRefs as v } from "./slot.js";
import { cn as x } from "./utils.js";
const W = a.createContext(null), G = '[role="menuitem"]:not([disabled]):not([aria-disabled="true"])';
function M(r) {
  const n = a.useContext(W);
  if (!n) throw new Error(`${r} must be rendered inside DropdownMenu.`);
  return n;
}
function T(r) {
  return Array.from(r.querySelectorAll(G));
}
function ae({ open: r, defaultOpen: n = !1, onOpenChange: i, children: g }) {
  const [c, d] = U({
    value: r,
    defaultValue: n,
    onChange: i
  }), [s, y] = a.useState("first"), p = a.useRef(null), t = a.useId(), f = a.useMemo(
    () => ({ open: c, setOpen: d, triggerRef: p, contentId: t, focusIntent: s, setFocusIntent: y }),
    [t, s, c, d]
  );
  return /* @__PURE__ */ w(W.Provider, { value: f, children: g });
}
const z = a.forwardRef(
  ({ asChild: r = !1, onClick: n, onKeyDown: i, type: g, ...c }, d) => {
    const s = M("DropdownMenuTrigger"), y = r ? B : "button", p = (t) => {
      s.setFocusIntent(t), s.setOpen(!0);
    };
    return /* @__PURE__ */ w(
      y,
      {
        ...c,
        ref: v(d, s.triggerRef),
        type: r ? void 0 : g ?? "button",
        "aria-haspopup": "menu",
        "aria-expanded": s.open,
        "aria-controls": s.open ? s.contentId : void 0,
        "data-state": s.open ? "open" : "closed",
        onClick: (t) => {
          n == null || n(t), !t.defaultPrevented && (s.open || s.setFocusIntent("first"), s.setOpen(!s.open));
        },
        onKeyDown: (t) => {
          i == null || i(t), !t.defaultPrevented && (t.key === "ArrowDown" || t.key === "Enter" || t.key === " " ? (t.preventDefault(), p("first")) : t.key === "ArrowUp" && (t.preventDefault(), p("last")));
        }
      }
    );
  }
);
z.displayName = "DropdownMenuTrigger";
function ie({ children: r, container: n }) {
  const { open: i } = M("DropdownMenuPortal");
  return !i || typeof document > "u" ? null : /* @__PURE__ */ w(F, { container: n, children: r });
}
const J = a.forwardRef(
  ({
    className: r,
    align: n = "start",
    side: i = "bottom",
    sideOffset: g = 6,
    collisionPadding: c = 8,
    avoidCollisions: d = !0,
    portalContainer: s,
    style: y,
    onKeyDown: p,
    children: t,
    ...f
  }, R) => {
    const o = M("DropdownMenuContent"), D = a.useRef(null), S = a.useRef(o.setOpen), b = a.useRef({ value: "", time: 0 }), [A, q] = a.useState({ side: i, style: { visibility: "hidden" } });
    return S.current = o.setOpen, H(() => {
      if (!o.open) return;
      const e = o.triggerRef.current, u = D.current;
      return !e || !u ? void 0 : V(e, u, () => {
        const m = window.getComputedStyle(e).direction;
        q(j(
          e.getBoundingClientRect(),
          { width: u.offsetWidth, height: u.offsetHeight },
          { width: window.innerWidth, height: window.innerHeight },
          {
            side: i,
            align: n,
            sideOffset: g,
            collisionPadding: c,
            avoidCollisions: d,
            direction: m === "rtl" ? "rtl" : "ltr",
            matchAnchorWidth: !0
          }
        ));
      });
    }, [n, d, c, o.open, o.triggerRef, i, g]), a.useEffect(() => {
      if (!o.open) return;
      const e = window.requestAnimationFrame(() => {
        const l = D.current;
        if (!l) return;
        const m = T(l), h = o.focusIntent === "last" ? m.at(-1) : m[0];
        h == null || h.focus({ preventScroll: !0 });
      }), u = D.current ? $(D.current, {
        branches: [o.triggerRef.current],
        onDismiss: () => S.current(!1),
        onEscapeKeyDown: (l) => {
          var m;
          l.preventDefault(), S.current(!1), (m = o.triggerRef.current) == null || m.focus({ preventScroll: !0 });
        }
      }) : () => {
      };
      return () => {
        window.cancelAnimationFrame(e), u(), b.current = { value: "", time: 0 };
      };
    }, [o.focusIntent, o.open, o.triggerRef]), !o.open || typeof document > "u" ? null : /* @__PURE__ */ w(F, { container: s, children: /* @__PURE__ */ w(
      "div",
      {
        ...f,
        ref: v(D, R),
        id: o.contentId,
        role: "menu",
        "data-slot": "dropdown-menu-content",
        "data-state": "open",
        "data-side": A.side,
        className: x("slr-dropdown__content", r),
        style: { ...A.style, ...y },
        onKeyDown: (e) => {
          var m, h, O, L, C;
          if (p == null || p(e), e.defaultPrevented) return;
          const u = T(e.currentTarget), l = u.indexOf(document.activeElement);
          if (e.key === "Escape")
            e.preventDefault(), o.setOpen(!1), (m = o.triggerRef.current) == null || m.focus({ preventScroll: !0 });
          else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            if (e.preventDefault(), u.length === 0) return;
            (h = k(u, u[l], {
              direction: e.key === "ArrowDown" ? "next" : "previous"
            })) == null || h.focus();
          } else if (e.key === "Home")
            e.preventDefault(), (O = k(u, u[l], { direction: "first" })) == null || O.focus();
          else if (e.key === "End")
            e.preventDefault(), (L = k(u, u[l], { direction: "last" })) == null || L.focus();
          else if (e.key === "Tab")
            (C = o.triggerRef.current) == null || C.focus({ preventScroll: !0 }), o.setOpen(!1);
          else if (e.key.length === 1 && e.key !== " " && !e.ctrlKey && !e.metaKey && !e.altKey) {
            const E = Date.now(), P = E - b.current.time < 700 ? b.current.value : "", _ = P.length > 0 && P.split("").every((I) => I === e.key.toLowerCase()) ? e.key.toLowerCase() : `${P}${e.key.toLowerCase()}`;
            b.current = { value: _, time: E };
            const N = [...u.slice(l + 1), ...u.slice(0, l + 1)].find((I) => (I.dataset.textValue ?? I.textContent ?? "").trim().toLocaleLowerCase().startsWith(_));
            N && (e.preventDefault(), N.focus());
          }
        },
        children: t
      }
    ) });
  }
);
J.displayName = "DropdownMenuContent";
const Q = a.forwardRef(
  ({ className: r, inset: n, variant: i = "default", textValue: g, onClick: c, onPointerMove: d, type: s, ...y }, p) => {
    const t = M("DropdownMenuItem");
    return /* @__PURE__ */ w(
      "button",
      {
        ...y,
        ref: p,
        type: s ?? "button",
        role: "menuitem",
        tabIndex: -1,
        "data-inset": n || void 0,
        "data-variant": i,
        "data-text-value": g,
        className: x("slr-dropdown__item", r),
        onPointerMove: (f) => {
          d == null || d(f), !f.defaultPrevented && !f.currentTarget.disabled && f.currentTarget.focus();
        },
        onClick: (f) => {
          var R;
          c == null || c(f), f.defaultPrevented || (t.setOpen(!1), (R = t.triggerRef.current) == null || R.focus({ preventScroll: !0 }));
        }
      }
    );
  }
);
Q.displayName = "DropdownMenuItem";
function ce(r) {
  return /* @__PURE__ */ w("div", { role: "group", "data-slot": "dropdown-menu-group", ...r });
}
function de({ className: r, ...n }) {
  return /* @__PURE__ */ w("div", { "data-slot": "dropdown-menu-label", className: x("slr-dropdown__label", r), ...n });
}
function fe({ className: r, ...n }) {
  return /* @__PURE__ */ w("hr", { "data-slot": "dropdown-menu-separator", className: x("slr-dropdown__separator", r), ...n });
}
export {
  ae as DropdownMenu,
  J as DropdownMenuContent,
  ce as DropdownMenuGroup,
  Q as DropdownMenuItem,
  de as DropdownMenuLabel,
  ie as DropdownMenuPortal,
  fe as DropdownMenuSeparator,
  z as DropdownMenuTrigger
};
//# sourceMappingURL=dropdown-menu.js.map
