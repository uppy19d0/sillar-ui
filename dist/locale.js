import * as e from "react";
import { jsx as t } from "react/jsx-runtime";
// src/locale.tsx
var n = {
	breadcrumb: "Breadcrumb",
	cancel: "Cancel",
	characters: (e, t) => `${e} of ${t} characters`,
	confirm: "Confirm",
	copy: "Copy",
	createOption: (e) => `Create “${e}”`,
	dismissNotification: "Dismiss notification",
	download: "Download",
	exportPdf: "Export PDF",
	formProblem: "There is a problem",
	loading: "Loading",
	loadingOptions: "Loading options",
	next: "Next",
	nextMonth: "Next month",
	noOptions: "No options found",
	optionsAvailable: (e) => `${e} ${e === 1 ? "option" : "options"} available`,
	page: (e) => `Page ${e}`,
	pagination: "Pagination",
	previous: "Previous",
	previousMonth: "Previous month",
	primaryNavigation: "Primary navigation",
	print: "Print",
	searchOptions: "Search options",
	selectOption: "Select an option",
	share: "Share",
	tryAgain: "Try again"
}, r = e.createContext({ messages: n });
function i({ locale: n, messages: i, children: a }) {
	let o = e.useContext(r), s = e.useMemo(() => ({
		locale: n ?? o.locale,
		messages: {
			...o.messages,
			...i
		}
	}), [
		n,
		i,
		o
	]);
	return /* @__PURE__ */ t(r.Provider, {
		value: s,
		children: a
	});
}
function a() {
	return e.useContext(r);
}
export { i as LocaleProvider, n as en, a as useLocale };

//# sourceMappingURL=locale.js.map