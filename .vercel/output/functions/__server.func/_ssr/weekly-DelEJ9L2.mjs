import { g as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { c as useT } from "./i18n-DpByRiPL.mjs";
import { t as Button } from "./button-Bw0yELZO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/weekly-DelEJ9L2.js
var import_jsx_runtime = require_jsx_runtime();
function WeeklyError({ reset }) {
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-3xl px-4 py-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			role: "alert",
			children: t("კვირის თავი ვერ ჩაიტვირთა.")
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			className: "mt-3 rounded-full",
			variant: "outline",
			onClick: reset,
			children: t("ხელახლა ცდა")
		})]
	});
}
//#endregion
export { WeeklyError as errorComponent };
