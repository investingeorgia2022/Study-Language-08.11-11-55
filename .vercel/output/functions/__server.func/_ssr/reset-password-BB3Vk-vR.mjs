import { o as __toESM } from "../_runtime.mjs";
import { b as Link, w as useHydrated, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { g as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { c as useT } from "./i18n-DpByRiPL.mjs";
import { t as supabase } from "./client-Bfdk5EIj.mjs";
import { t as Button } from "./button-Bw0yELZO.mjs";
import { t as Input } from "./input-BMa0P1yt.mjs";
import { r as useAuth } from "./auth-Ji5LT-8T.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/reset-password-BB3Vk-vR.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ResetPasswordPage() {
	const t = useT();
	const hydrated = useHydrated();
	const navigate = useNavigate();
	const { ready, user } = useAuth();
	const [password, setPassword] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const submit = async () => {
		setBusy(true);
		const r = await supabase.auth.updateUser({ password });
		setBusy(false);
		if (r.error) {
			toast.error(t("ვერ მოხერხდა: {m}", { m: r.error.message }));
			return;
		}
		toast.success(t("პაროლი განახლდა."));
		navigate({
			to: "/exchange",
			replace: true
		});
	};
	if (!hydrated || !ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "min-h-[60vh]",
		"aria-busy": "true"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "mx-auto grid min-h-[75vh] max-w-md place-items-center px-4 py-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full rounded-3xl glass p-7",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-3xl font-bold",
				children: t("დააყენე ახალი პაროლი")
			}), user ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-6 space-y-3",
				onSubmit: (e) => {
					e.preventDefault();
					submit();
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: user.email
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "npw",
							children: t("ახალი პაროლი")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "npw",
							type: "password",
							autoComplete: "new-password",
							minLength: 6,
							required: true,
							value: password,
							onChange: (e) => setPassword(e.target.value)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						disabled: busy,
						className: "w-full rounded-full bg-gold text-primary-foreground",
						children: t("პაროლის შენახვა")
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "mt-6 rounded-2xl bg-secondary p-4 text-sm",
				children: t("ბმული არასწორია ან ვადაგასულია. მოითხოვე ახალი შესვლის გვერდიდან.")
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "outline",
				className: "mt-4 h-11 w-full rounded-full",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/auth",
					children: t("შესვლის გვერდი")
				})
			})] })]
		})
	});
}
//#endregion
export { ResetPasswordPage as component };
