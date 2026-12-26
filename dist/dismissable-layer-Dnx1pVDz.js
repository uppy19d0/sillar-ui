import { r as m, b as u, i as y } from "./layer-DZvrBSNS.js";
function c(n, r) {
  const i = m(n), a = (t) => {
    var o;
    const e = t.target;
    n.contains(e) || u(n, e) || (o = r.branches) != null && o.some((s) => s == null ? void 0 : s.contains(e)) || r.onDismiss();
  }, d = (t) => {
    var e;
    t.key !== "Escape" || t.defaultPrevented || !y(n) || (e = r.onEscapeKeyDown) == null || e.call(r, t);
  };
  return document.addEventListener("pointerdown", a), document.addEventListener("keydown", d), () => {
    document.removeEventListener("pointerdown", a), document.removeEventListener("keydown", d), i();
  };
}
export {
  c as a
};
//# sourceMappingURL=dismissable-layer-Dnx1pVDz.js.map
