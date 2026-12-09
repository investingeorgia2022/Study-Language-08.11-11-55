import { o as __toESM } from "../_runtime.mjs";
import { b as Link, w as useHydrated } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { g as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { c as useT } from "./i18n-DpByRiPL.mjs";
import { D as ShieldCheck, ft as Lock } from "../_libs/lucide-react.mjs";
import { t as Button } from "./button-Bw0yELZO.mjs";
import { d as unlockWithPin, f as unlockedUntil, h as useFamily, i as canAccess, m as useActiveProfile, n as allowed } from "./profiles-CMjFNETm.mjs";
import { t as Input } from "./input-BMa0P1yt.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/FeatureGate-Ckb7OXRh.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function FeatureGate({ perm, title, children }) {
	const t = useT();
	const hydrated = useHydrated();
	const fam = useFamily();
	const profile = useActiveProfile();
	const [, tick] = (0, import_react.useState)(0);
	const [pin, setPin] = (0, import_react.useState)("");
	const [wrong, setWrong] = (0, import_react.useState)(false);
	const until = hydrated ? unlockedUntil(profile.id, perm) : 0;
	(0, import_react.useEffect)(() => {
		const left = until - Date.now();
		if (left <= 0) return;
		const id = window.setTimeout(() => tick((n) => n + 1), left + 50);
		return () => window.clearTimeout(id);
	}, [until]);
	if (!hydrated) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "min-h-[60vh]",
		"aria-busy": "true"
	});
	if (canAccess(profile, perm, until)) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [!allowed(profile, perm) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "mx-auto mt-4 flex w-fit max-w-[92vw] items-center gap-2 rounded-full glass px-4 py-1.5 text-xs text-muted-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 shrink-0 text-verified" }),
			" ",
			t("მშობლის PIN-ით დროებით გახსნილია ("),
			Math.round(9e5 / 6e4),
			" ",
			t("წუთით)")
		]
	}), children] });
	const submit = () => {
		if (unlockWithPin(perm, pin)) {
			setPin("");
			setWrong(false);
			tick((n) => n + 1);
		} else setWrong(true);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "mx-auto grid min-h-[70vh] max-w-md place-items-center px-4 py-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full rounded-3xl glass p-7 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gold text-primary-foreground shadow-glow",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-6 w-6" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "mt-4 font-display text-2xl font-bold",
					children: [
						"„",
						title,
						t("“ დაბლოკილია")
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: [
						t("პროფილისთვის"),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
							className: "text-foreground",
							children: profile.name
						}),
						" ",
						t("ეს გვერდი მშობელმა გამორთო.")
					]
				}),
				fam.pin ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "mt-5 space-y-3",
					onSubmit: (e) => {
						e.preventDefault();
						submit();
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "gate-pin",
							className: "block text-sm",
							children: t("შეიყვანე მშობლის PIN, რომ დროებით გაიხსნას")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "gate-pin",
							type: "password",
							inputMode: "numeric",
							autoComplete: "off",
							maxLength: 6,
							value: pin,
							onChange: (e) => {
								setPin(e.target.value.replace(/\D/g, ""));
								setWrong(false);
							},
							className: "text-center text-2xl tracking-[0.5em]",
							"aria-invalid": wrong
						}),
						wrong && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "alert",
							className: "text-sm text-destructive",
							children: t("არასწორი PIN")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							className: "w-full rounded-full bg-gold",
							disabled: pin.length < 4,
							children: t("გახსნა")
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 rounded-2xl bg-secondary p-3 text-sm",
					children: t("მშობლის PIN ჯერ არ არის დაყენებული. წვდომას მშობელი ხსნის „ოჯახი“ გვერდზე.")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "ghost",
					className: "mt-3 rounded-full",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/family",
						children: t("ოჯახის გვერდი")
					})
				})
			]
		})
	});
}
//#endregion
export { FeatureGate as t };
