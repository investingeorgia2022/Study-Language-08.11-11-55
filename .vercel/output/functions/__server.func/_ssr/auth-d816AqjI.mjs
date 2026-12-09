import { o as __toESM } from "../_runtime.mjs";
import { x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { g as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { c as useT } from "./i18n-DpByRiPL.mjs";
import { t as supabase } from "./client-Bfdk5EIj.mjs";
import { t as Button } from "./button-Bw0yELZO.mjs";
import { t as Input } from "./input-BMa0P1yt.mjs";
import { r as useAuth, t as safePath } from "./auth-Ji5LT-8T.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as Route } from "./auth-CDkGr5Bg.mjs";
import { t as Label } from "./label-DBD1bRRP.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-d816AqjI.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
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
function AuthPage() {
	const t = useT();
	const { redirect } = Route.useSearch();
	const navigate = useNavigate();
	const { ready, user } = useAuth();
	const [mode, setMode] = (0, import_react.useState)("in");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [sent, setSent] = (0, import_react.useState)(false);
	const [resetSent, setResetSent] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const search = new URLSearchParams(window.location.search);
		const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
		const err = search.get("error_description") || search.get("error") || hash.get("error_description") || hash.get("error");
		if (err) {
			toast.error(t("ვერ მოხერხდა: {m}", { m: err }));
			const clean = new URL(window.location.href);
			[
				"error",
				"error_code",
				"error_description"
			].forEach((k) => clean.searchParams.delete(k));
			clean.hash = "";
			window.history.replaceState(window.history.state, "", clean.toString());
		}
	}, [t]);
	(0, import_react.useEffect)(() => {
		if (!ready || user) return;
		const clean = new URL(window.location.href);
		if (!clean.searchParams.has("code")) return;
		toast.error(t("ბმული არასწორია ან ვადაგასულია. მოითხოვე ახალი შესვლის გვერდიდან."));
		["code", "flow_id"].forEach((k) => clean.searchParams.delete(k));
		window.history.replaceState(window.history.state, "", clean.toString());
	}, [
		ready,
		user,
		t
	]);
	(0, import_react.useEffect)(() => {
		if (redirect) sessionStorage.setItem("lv.authNext", redirect);
		if (user) {
			const next = safePath(sessionStorage.getItem("lv.authNext") ?? redirect);
			sessionStorage.removeItem("lv.authNext");
			navigate({
				to: next,
				replace: true
			});
		}
	}, [
		user,
		redirect,
		navigate
	]);
	const submit = async () => {
		const cleanEmail = email.trim();
		setBusy(true);
		const r = mode === "in" ? await supabase.auth.signInWithPassword({
			email: cleanEmail,
			password
		}) : await supabase.auth.signUp({
			email: cleanEmail,
			password,
			options: { emailRedirectTo: window.location.origin + "/auth" }
		});
		setBusy(false);
		if (r.error) {
			toast.error(t("ვერ მოხერხდა: {m}", { m: r.error.message }));
			return;
		}
		if (mode === "up" && !r.data.session) setSent(true);
	};
	const forgot = async () => {
		if (!email.trim()) {
			toast.error(t("ჯერ შეიყვანე ელფოსტა."));
			return;
		}
		setBusy(true);
		const r = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: window.location.origin + "/reset-password" });
		setBusy(false);
		if (r.error) {
			toast.error(t("ვერ მოხერხდა: {m}", { m: r.error.message }));
			return;
		}
		setResetSent(true);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "mx-auto grid min-h-[75vh] max-w-md place-items-center px-4 py-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full rounded-3xl luxury-card p-7 shadow-glow",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-3xl font-bold",
					children: mode === "in" ? t("შესვლა") : t("რეგისტრაცია")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: t("ანგარიში საჭიროა ენობრივი გაცვლისთვის.")
				}),
				sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "status",
					className: "mt-6 rounded-2xl bg-secondary p-4 text-sm",
					children: t("შეამოწმე ელფოსტა და დაადასტურე ანგარიში, შემდეგ შედი.")
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoogleButton, { label: mode === "in" ? t("შესვლა Google-ით") : t("რეგისტრაცია Google-ით") })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "my-5 flex items-center gap-3 text-xs text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-border" }),
							t("ან"),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-border" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "space-y-3",
						onSubmit: (e) => {
							e.preventDefault();
							submit();
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "em",
									children: t("ელფოსტა")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "em",
									type: "email",
									autoComplete: "email",
									required: true,
									value: email,
									onChange: (e) => setEmail(e.target.value)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "pw",
									children: t("პაროლი")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "pw",
									type: "password",
									autoComplete: mode === "in" ? "current-password" : "new-password",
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
								children: mode === "in" ? t("შესვლა") : t("ანგარიშის შექმნა")
							})
						]
					}),
					mode === "in" && (resetSent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "status",
						className: "mt-4 rounded-2xl bg-secondary p-4 text-sm",
						children: t("თუ ეს ელფოსტა რეგისტრირებულია, პაროლის დასაყენებელი ბმული გამოგზავნილია.")
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: busy,
						className: "mt-3 w-full text-center text-sm text-muted-foreground underline-offset-4 hover:underline",
						onClick: () => void forgot(),
						children: t("დაგავიწყდა პაროლი?")
					}))
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "mt-4 w-full text-center text-sm text-muted-foreground underline-offset-4 hover:underline",
					onClick: () => {
						setMode(mode === "in" ? "up" : "in");
						setSent(false);
						setResetSent(false);
					},
					children: mode === "in" ? t("არ გაქვს ანგარიში? დარეგისტრირდი") : t("უკვე გაქვს ანგარიში? შედი")
				})
			]
		})
	});
}
//#endregion
export { GoogleButton, AuthPage as component };
