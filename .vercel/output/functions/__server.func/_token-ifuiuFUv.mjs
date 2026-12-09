import { o as __toESM } from "./_runtime.mjs";
import { C as ClientOnly, b as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { g as require_jsx_runtime } from "./_libs/@radix-ui/react-checkbox+[...].mjs";
import { c as useT, l as useUiLang } from "./_ssr/i18n-DpByRiPL.mjs";
import { B as RefreshCw, H as Printer, O as ShieldAlert, an as CircleAlert, bt as KeyRound, ft as Lock } from "./_libs/lucide-react.mjs";
import { t as Button } from "./_ssr/button-Bw0yELZO.mjs";
import { t as Input } from "./_ssr/input-BMa0P1yt.mjs";
import { t as PassportPortfolioView } from "./_ssr/PassportPortfolioView-BDl4_fmo.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_token-ifuiuFUv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PublicPassportRoute() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientOnly, { fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "mx-auto max-w-5xl px-4 py-8 lg:px-8",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-64 animate-pulse rounded-3xl luxury-card opacity-60",
			"aria-busy": "true"
		})
	}) });
}
function PublicPassportView({ token }) {
	const t = useT();
	const { lang } = useUiLang();
	const [state, setState] = (0, import_react.useState)({ kind: "loading" });
	const [passcode, setPasscode] = (0, import_react.useState)("");
	const [submittingPasscode, setSubmittingPasscode] = (0, import_react.useState)(false);
	const loadShare = (0, import_react.useCallback)(async (passcodeAttempt) => {
		try {
			const res = await fetch("/api/passport-share", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					token,
					...passcodeAttempt ? { passcode: passcodeAttempt } : {}
				})
			});
			const payload = await res.json().catch(() => null);
			if (res.ok && payload?.snapshot) {
				setState({
					kind: "ready",
					snapshot: payload.snapshot,
					expiresAt: payload.expiresAt ?? ""
				});
				return;
			}
			if (res.status === 401) {
				setState({
					kind: "passcode_required",
					invalidAttempt: payload?.error === "invalid_passcode"
				});
				return;
			}
			if (res.status === 410) {
				setState({
					kind: "error",
					code: payload?.error === "revoked" ? "revoked" : "expired"
				});
				return;
			}
			if (res.status === 429) {
				setState({
					kind: "error",
					code: "rate_limited"
				});
				return;
			}
			if (res.status === 503) {
				setState({
					kind: "error",
					code: "unavailable"
				});
				return;
			}
			setState({
				kind: "error",
				code: "not_found"
			});
		} catch {
			setState({
				kind: "error",
				code: "unavailable"
			});
		}
	}, [token]);
	(0, import_react.useEffect)(() => {
		setState({ kind: "loading" });
		loadShare();
	}, [loadShare]);
	const handlePasscodeSubmit = async (e) => {
		e.preventDefault();
		if (!passcode.trim()) return;
		setSubmittingPasscode(true);
		await loadShare(passcode.trim());
		setSubmittingPasscode(false);
	};
	if (state.kind === "loading") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "mx-auto max-w-5xl px-4 py-10 lg:px-8",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-64 animate-pulse rounded-3xl luxury-card opacity-60",
			"aria-busy": "true"
		})
	});
	if (state.kind === "passcode_required") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		dir: lang === "he" ? "rtl" : "ltr",
		className: "mx-auto flex min-h-[60vh] max-w-md items-center px-4 py-12",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: (e) => void handlePasscodeSubmit(e),
			className: "w-full space-y-4 rounded-3xl luxury-card p-6 sm:p-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5 text-primary",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-5 w-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-xl font-bold text-foreground",
						children: t("პასპორტი დაცულია პაროლით")
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs leading-relaxed text-muted-foreground",
					children: t("მფლობელმა ამ გაზიარებულ პასპორტს დაუმატა წვდომის პაროლი. შეიყვანე პაროლი სანახავად.")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					type: "password",
					value: passcode,
					onChange: (e) => setPasscode(e.target.value),
					placeholder: t("წვდომის პაროლი"),
					autoFocus: true
				}),
				state.invalidAttempt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium text-destructive",
					children: t("პაროლი არასწორია — სცადე თავიდან.")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					type: "submit",
					disabled: submittingPasscode || !passcode.trim(),
					className: "w-full rounded-xl bg-gold text-primary-foreground shadow-glow",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("პასპორტის გახსნა") })]
				})
			]
		})
	});
	if (state.kind === "error") {
		const titleKey = state.code === "revoked" ? "გაზიარების ბმული გაუქმებულია" : state.code === "expired" ? "გაზიარების ბმულს ვადა გაუვიდა" : state.code === "rate_limited" ? "ძალიან ბევრი მცდელობა" : state.code === "unavailable" ? "სერვისი დროებით მიუწვდომელია" : "გაზიარებული პასპორტი ვერ მოიძებნა";
		const descKey = state.code === "revoked" ? "მფლობელმა შეწყვიტა წვდომა ამ პორტფოლიოზე." : state.code === "expired" ? "ამ ბმულის დროებითი ვადა ამოიწურა. სთხოვე მფლობელს ახალი ბმული." : state.code === "rate_limited" ? "უსაფრთხოების მიზნით წვდომა დროებით შეიზღუდა — სცადე რამდენიმე წუთში." : state.code === "unavailable" ? "გაზიარებული პასპორტის სერვერი ამჟამად მიუწვდომელია." : "ბმული არასწორია ან წაშლილია.";
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
			dir: lang === "he" ? "rtl" : "ltr",
			className: "mx-auto flex min-h-[60vh] max-w-lg items-center px-4 py-12",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full space-y-4 rounded-3xl luxury-card p-6 text-center sm:p-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "mx-auto h-10 w-10 text-muted-foreground" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-2xl font-bold text-foreground",
						children: t(titleKey)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: t(descKey)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap justify-center gap-2 pt-2",
						children: [state.code === "unavailable" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							size: "sm",
							onClick: () => void loadShare(),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("თავიდან ცდა") })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "sm",
							variant: "ghost",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/",
								children: t("მთავარზე დაბრუნება")
							})
						})]
					})
				]
			})
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		dir: lang === "he" ? "rtl" : "ltr",
		className: "mx-auto max-w-5xl space-y-6 px-4 py-6 pb-24 sm:px-6 lg:px-8 print:max-w-none print:p-0 print:pb-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-secondary/50 px-4 py-3 text-xs print:hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-4 w-4 shrink-0 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("გაზიარებული სწავლის პორტფოლიო · არაოფიციალური სნეფშოტი (მხოლოდ მოსწავლის მიერ არჩეული სექციები)") })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				size: "sm",
				variant: "outline",
				onClick: () => window.print(),
				className: "rounded-xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("ბეჭდვა / PDF") })]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PassportPortfolioView, {
			snapshot: state.snapshot,
			isOwner: false
		})]
	});
}
//#endregion
export { PublicPassportView, PublicPassportRoute as component };
