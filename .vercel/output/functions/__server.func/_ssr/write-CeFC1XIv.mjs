import { C as ClientOnly } from "../_libs/@tanstack/react-router+[...].mjs";
import { g as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { c as useT } from "./i18n-DpByRiPL.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/write-CeFC1XIv.js
var import_jsx_runtime = require_jsx_runtime();
function WritePage() {
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-3xl px-4 py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
				className: "font-display text-4xl font-bold tracking-tight md:text-5xl",
				children: [
					t("ასოების"),
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gold",
						children: t("წერა თითით")
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted-foreground",
				children: t("აირჩიე ასო, გამოიყვანე თითით ან მაუსით და შეამოწმე. ქულა ითვლება იმით, რამდენად ემთხვევა შენი ხაზები ასოს ფორმას.")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientOnly, { fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-busy": "true",
				className: "mt-6 h-96 rounded-3xl glass"
			}) })
		]
	});
}
//#endregion
export { WritePage as component };
