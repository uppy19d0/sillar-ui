import { useState as f } from "react";
import { a as s } from "./internal-DqU2Y-Nf.js";
function h(t, r, { direction: a, loop: u = !0 }) {
  if (t.length === 0) return null;
  if (a === "first") return t[0];
  if (a === "last") return t.at(-1) ?? null;
  const n = Math.max(0, t.indexOf(r ?? t[0])) + (a === "next" ? 1 : -1), e = u ? (n + t.length) % t.length : Math.max(0, Math.min(n, t.length - 1));
  return t[e] ?? null;
}
function p(t, r, a) {
  const [u, o] = f(null);
  return s(() => {
    var e;
    const l = Array.from(((e = t.current) == null ? void 0 : e.querySelectorAll(r)) ?? []), n = l.find((c) => c.dataset.value === a) ?? l[0];
    o((n == null ? void 0 : n.dataset.value) ?? null);
  }), u;
}
export {
  h as m,
  p as u
};
//# sourceMappingURL=roving-focus-DyQLs8l5.js.map
