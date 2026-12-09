import { C as ClientOnly, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { g as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { c as useT } from "./i18n-DpByRiPL.mjs";
import { t as Button } from "./button-Bw0yELZO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/coach-BuVqvK9e.js
var import_jsx_runtime = require_jsx_runtime();
/** A sentence counts as read well from this share of heard words. */
/** Throat letters that Georgian and English speakers most often swallow. */
function CoachPage() {
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-4xl px-4 py-8 lg:px-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-end justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
				className: "font-display text-4xl font-bold tracking-tight md:text-5xl",
				children: [
					t("ხმამაღლა"),
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gold",
						children: t("კითხვის მწვრთნელი")
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted-foreground",
				children: t("წაიკითხე წინადადება ხმამაღლა. მწვრთნელი გაჩვენებს, რომელი სიტყვა ვერ გაიგონა, და იმ სიტყვებს ლექსიკონში შეგანახვინებს.")
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "outline",
				size: "sm",
				className: "rounded-full",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/teacher",
					children: t("AI მასწავლებელი")
				})
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientOnly, { fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"aria-busy": "true",
			className: "mt-6 h-72 rounded-3xl luxury-card"
		}) })]
	});
}
//#endregion
export { CoachPage as component };
