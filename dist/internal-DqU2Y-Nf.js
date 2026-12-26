import * as t from "react";
const V = typeof window > "u" ? t.useEffect : t.useLayoutEffect;
function R({
  value: r,
  defaultValue: e,
  onChange: o
}) {
  const [f, b] = t.useState(e), u = r !== void 0, i = u ? r : f, n = t.useRef(i), l = t.useRef(u), s = t.useRef(o);
  n.current = i, l.current = u, s.current = o;
  const y = t.useCallback((a) => {
    var d;
    const c = typeof a == "function" ? a(n.current) : a;
    Object.is(c, n.current) || (n.current = c, l.current || b(c), (d = s.current) == null || d.call(s, c));
  }, []);
  return [i, y];
}
const p = [
  "a[href]",
  "button:not([disabled])",
  'input:not([disabled]):not([type="hidden"])',
  "select:not([disabled])",
  "textarea:not([disabled])",
  "summary",
  "audio[controls]",
  "video[controls]",
  '[contenteditable]:not([contenteditable="false"])',
  '[tabindex]:not([tabindex="-1"])'
].join(",");
function h(r) {
  return Array.from(r.querySelectorAll(p)).filter((e) => {
    var o;
    return !e.closest('[hidden], [inert], [aria-hidden="true"]') && (((o = e.checkVisibility) == null ? void 0 : o.call(e, { visibilityProperty: !0 })) ?? !0);
  });
}
export {
  V as a,
  h as g,
  R as u
};
//# sourceMappingURL=internal-DqU2Y-Nf.js.map
