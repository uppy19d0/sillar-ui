const c = /* @__PURE__ */ new Map(), o = [];
let s = 0, f = "";
function h(e) {
  return o.push(e), () => {
    const n = o.lastIndexOf(e);
    n >= 0 && o.splice(n, 1);
  };
}
function y(e) {
  return o.at(-1) === e;
}
function b(e, n) {
  return o.slice(o.indexOf(e) + 1).some((i) => i.contains(n));
}
function p(e) {
  const n = o.lastIndexOf(e);
  return n >= 0 && o.slice(n + 1).every((i) => e.contains(i));
}
const l = '[data-slot="toast-viewport"]';
function w() {
  return s === 0 && (f = document.body.style.overflow, document.body.style.overflow = "hidden"), s += 1, () => {
    s = Math.max(0, s - 1), s === 0 && (document.body.style.overflow = f);
  };
}
function E(e) {
  const n = /* @__PURE__ */ new Set();
  let i = e, a = i.parentElement;
  const d = (t) => {
    !(t instanceof HTMLElement) || t.matches(l) || (t.querySelector(l) ? [...t.children].forEach(d) : n.add(t));
  };
  for (; a; ) {
    for (const t of a.children)
      t instanceof HTMLElement && t !== i && !["SCRIPT", "STYLE", "LINK"].includes(t.tagName) && d(t);
    if (a === document.body) break;
    i = a, a = i.parentElement;
  }
  const u = [...n];
  return u.forEach((t) => {
    const r = c.get(t);
    if (r) {
      r.count += 1;
      return;
    }
    c.set(t, {
      count: 1,
      inert: t.inert === !0,
      ariaHidden: t.getAttribute("aria-hidden")
    }), t.inert = !0, t.setAttribute("aria-hidden", "true");
  }), () => {
    u.forEach((t) => {
      const r = c.get(t);
      r && (r.count -= 1, !(r.count > 0) && (t.inert = r.inert, r.ariaHidden === null ? t.removeAttribute("aria-hidden") : t.setAttribute("aria-hidden", r.ariaHidden), c.delete(t)));
    });
  };
}
export {
  l as a,
  b,
  y as i,
  w as l,
  E as m,
  h as r,
  p as t
};
//# sourceMappingURL=layer-DZvrBSNS.js.map
