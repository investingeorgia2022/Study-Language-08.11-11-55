import { o as __toESM } from "../_runtime.mjs";
import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { g as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { c as useT } from "./i18n-DpByRiPL.mjs";
import { t as supabase } from "./client-Bfdk5EIj.mjs";
import { d as string, l as object, n as zodValidator } from "../_libs/tanstack__zod-adapter+zod.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-CDkGr5Bg.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var $$splitComponentImporter = () => import("./auth-d816AqjI.mjs");
var Route = createFileRoute("/auth")({
	validateSearch: zodValidator(object({ redirect: string().optional() })),
	head: () => ({ meta: [
		{ title: "Sign in — LinguaVision" },
		{
			name: "description",
			content: "Sign in to LinguaVision for Hebrew language exchange and learning."
		},
		{
			property: "og:title",
			content: "Sign in — LinguaVision"
		},
		{
			property: "og:description",
			content: "Access your LinguaVision language exchange account."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		},
		{
			name: "robots",
			content: "noindex"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
function GoogleButton({ label }) {
	const t = useT();
	const [busy, setBusy] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		disabled: busy,
		onClick: async () => {
			setBusy(true);
			const auth = supabase.auth;
			if (typeof auth.signInWithOAuth !== "function") {
				toast.error(t("ვერ მოხერხდა: {m}", { m: "Supabase Auth is not configured in this environment." }));
				setBusy(false);
				return;
			}
			const r = await auth.signInWithOAuth({
				provider: "google",
				options: { redirectTo: window.location.origin + "/auth" }
			});
			if (r.error) {
				toast.error(r.error.message);
				setBusy(false);
			}
		},
		className: "flex h-11 w-full items-center justify-center gap-[10px] rounded-full border border-[#747775] bg-white px-3 text-[14px] font-medium leading-5 text-[#1F1F1F] disabled:opacity-60 dark:border-[#8E918F] dark:bg-[#131314] dark:text-[#E3E3E3]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			"aria-hidden": "true",
			width: "18",
			height: "18",
			xmlns: "http://www.w3.org/2000/svg",
			viewBox: "0 0 24 24",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					fill: "#4285F4",
					d: "M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					fill: "#34A853",
					d: "M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					fill: "#FBBC05",
					d: "M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					fill: "#EA4335",
					d: "M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
				})
			]
		}), label]
	});
}
//#endregion
export { Route as n, GoogleButton as t };
