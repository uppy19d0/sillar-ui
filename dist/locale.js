import { jsx as s } from "react/jsx-runtime";
import * as n from "react";
const c = {
  breadcrumb: "Breadcrumb",
  cancel: "Cancel",
  characters: (o, e) => `${o} of ${e} characters`,
  confirm: "Confirm",
  copy: "Copy",
  createOption: (o) => `Create “${o}”`,
  dismissNotification: "Dismiss notification",
  download: "Download",
  exportPdf: "Export PDF",
  formProblem: "There is a problem",
  loading: "Loading",
  loadingOptions: "Loading options",
  next: "Next",
  nextMonth: "Next month",
  noOptions: "No options found",
  optionsAvailable: (o) => `${o} ${o === 1 ? "option" : "options"} available`,
  page: (o) => `Page ${o}`,
  pagination: "Pagination",
  previous: "Previous",
  previousMonth: "Previous month",
  primaryNavigation: "Primary navigation",
  print: "Print",
  searchOptions: "Search options",
  selectOption: "Select an option",
  share: "Share",
  tryAgain: "Try again"
}, a = n.createContext({ messages: c });
function l({ locale: o, messages: e, children: i }) {
  const t = n.useContext(a), r = n.useMemo(
    () => ({ locale: o ?? t.locale, messages: { ...t.messages, ...e } }),
    [o, e, t]
  );
  return /* @__PURE__ */ s(a.Provider, { value: r, children: i });
}
function m() {
  return n.useContext(a);
}
export {
  l as LocaleProvider,
  c as en,
  m as useLocale
};
//# sourceMappingURL=locale.js.map
