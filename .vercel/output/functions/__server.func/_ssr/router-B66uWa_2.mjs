import { o as __toESM } from "../_runtime.mjs";
import { S as useRouter, _ as lazyRouteComponent, b as Link, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, v as createFileRoute, y as createRootRouteWithContext } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { g as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { c as useT, i as UI_LANGS, l as useUiLang, n as LANG_SCRIPT, o as readLangCookie, r as LangProvider, s as translate } from "./i18n-DpByRiPL.mjs";
import { t as createSsrRpc } from "./createSsrRpc-D4eTTQrz.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { A as Settings2, Dt as GraduationCap, Lt as FileCheckCorner, N as ScrollText, Ot as Globe, P as ScanText, Q as Moon, Vt as Ellipsis, Wt as Dumbbell, _t as Library, et as MonitorSmartphone, g as Sun, gn as Brain, kn as ArrowLeftRight, ln as Check, s as Users, ut as MapPin, wt as House, x as Sparkles, xn as BookMarked, yn as BookOpen } from "../_libs/lucide-react.mjs";
import { a as Route$28, i as DropdownMenuTrigger, n as DropdownMenuContent, r as DropdownMenuItem, t as DropdownMenu } from "../_matchId-CWTCt2SQ.mjs";
import { d as string, l as object, n as zodValidator, r as _enum, t as fallback } from "../_libs/tanstack__zod-adapter+zod.mjs";
import { n as startAuth } from "./auth-Ji5LT-8T.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { n as Route$29 } from "./auth-CDkGr5Bg.mjs";
import { a as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { a as getAdminAiProviderSettingsView, d as runAdminGeminiConnectionTest, g as saveAiProviderSettingsSchema, h as saveAdminAiProviderSettings, l as requireAiAdmin, o as listAccessibleGeminiModels, r as clearAdminAiProviderKey, s as listModelsInputSchema, u as resolveAdminCandidateApiKey, v as testAiProviderSchema } from "./ai.server-D5ibg4gW.mjs";
import { t as Route$30 } from "./exchange-CqblfQhK.mjs";
import { t as Route$31 } from "./lesson-Bz7iknXI.mjs";
import { n as checkTutorQuotaAsync, r as resolveServerAuthAndBucket, s as streamTutorTurn } from "./tutor.server-DmaZlEqJ.mjs";
import { r as resolvePublicPassportShare, t as buildViewerHint } from "./passport.server-CcwT7uj3.mjs";
import { n as langSchema, s as tutorTurnInputSchema } from "./tutor-schemas-rhei6XP8.mjs";
import { a as currentTheme, r as applyTheme, t as THEME_SCRIPT } from "./theme-CGgTA9LS.mjs";
import { r as hasRealAcousticMetrics, t as PRONUNCIATION_CAPABILITIES } from "./pronunciation-rdRl3aLZ.mjs";
import { t as Route$32 } from "./weekly-BQFpMbmN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-B66uWa_2.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Interface language chosen earlier, read from the cookie so the first render is already in it. */
var getUiLang = createServerFn({ method: "GET" }).handler(createSsrRpc("7ed9e1ab17f3e2d1ca647f1d9c969dff6db3c10da96b76136acb68b53a791b07"));
var styles_default = "/assets/styles-LyD6iAJB.css";
function redactSensitiveTokens(text) {
	return text.replace(/\/passport\/lvp_[A-Za-z0-9_-]+/g, "/passport/[REDACTED]").replace(/\blvp_[A-Za-z0-9_-]{8,}\b/g, "lvp_[REDACTED]");
}
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	const safeRoute = redactSensitiveTokens(window.location.pathname);
	const rawMessage = describeThrown(error);
	const safeMessage = redactSensitiveTokens(rawMessage);
	const safeError = error instanceof Error && rawMessage !== safeMessage ? new Error(safeMessage) : error;
	window.__lovableEvents?.captureException?.(safeError, {
		source: "react_error_boundary",
		route: safeRoute,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const rawStack = error instanceof Error ? error.stack : void 0;
	const safeStack = rawStack !== void 0 ? redactSensitiveTokens(rawStack) : void 0;
	window.__lovableReportRuntimeError?.({
		message: safeMessage,
		...safeStack !== void 0 && { stack: safeStack },
		filename: safeRoute
	});
}
var MAX_SERIALIZED_LENGTH = 2e3;
function describeThrown(error) {
	if (error instanceof Response) return `Response ${error.status}${error.url ? ` at ${redactSensitiveTokens(error.url)}` : ""}`;
	if (error instanceof Error) return error.message;
	if (typeof error === "string") return error;
	const { message } = error ?? {};
	if (typeof message === "string" && message.length > 0) return message;
	try {
		return JSON.stringify(error)?.slice(0, MAX_SERIALIZED_LENGTH) ?? String(error);
	} catch {
		return String(error);
	}
}
/** Interface language menu in the header: Georgian, English, Hebrew. */
function LangSwitch() {
	const { lang, setLang } = useUiLang();
	const t = useT();
	const current = UI_LANGS.find((l) => l.id === lang) ?? UI_LANGS[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuTrigger, {
		"aria-label": t("ინტერფეისის ენა"),
		title: t("ინტერფეისის ენა"),
		className: "press flex h-10 shrink-0 items-center gap-1 rounded-full px-2 text-xs font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground data-[state=open]:bg-secondary data-[state=open]:text-foreground sm:h-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			"data-testid": "lang-current",
			children: current.short
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuContent, {
		align: "end",
		className: "min-w-44 rounded-2xl glass p-1.5",
		children: UI_LANGS.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
			onSelect: () => setLang(l.id),
			className: cn("flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5", l.id === lang && "bg-secondary"),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: cn("grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-bold", l.id === lang ? "bg-gold text-primary-foreground shadow-glow" : "bg-secondary text-muted-foreground"),
					children: l.short
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "min-w-0 flex-1 truncate font-medium",
					lang: l.id,
					children: l.name
				}),
				l.id === lang && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 shrink-0 text-verified" })
			]
		}, l.id))
	})] });
}
/** Switches between the dark and light look; both icons render and CSS shows the right one, so there is no hydration state. */
function ThemeToggle() {
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		"aria-label": t("მუქი / ნათელი თემა"),
		title: t("მუქი / ნათელი თემა"),
		onClick: () => applyTheme(currentTheme() === "dark" ? "light" : "dark"),
		className: "press grid h-10 w-10 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground sm:h-8 sm:w-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "hidden h-4 w-4 dark:block" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "h-4 w-4 dark:hidden" })]
	});
}
var primaryLinks = [
	{
		to: "/",
		label: "მთავარი",
		icon: House
	},
	{
		to: "/read",
		label: "კითხვა",
		icon: BookOpen
	},
	{
		to: "/lesson",
		label: "გაკვეთილი",
		icon: Sparkles
	},
	{
		to: "/vocabulary",
		label: "ლექსიკონი",
		icon: Library
	},
	{
		to: "/practice",
		label: "პრაქტიკა",
		icon: Dumbbell
	},
	{
		to: "/intelligence",
		label: "ინტელექტი",
		icon: Brain
	},
	{
		to: "/library",
		label: "ბიბლიოთეკა",
		icon: ScrollText
	},
	{
		to: "/teacher",
		label: "მასწავლებელი",
		icon: GraduationCap
	},
	{
		to: "/family",
		label: "ოჯახი",
		icon: Users
	}
];
var secondaryLinks = [
	{
		to: "/passport",
		label: "ენის პასპორტი",
		icon: FileCheckCorner
	},
	{
		to: "/missions",
		label: "მისიები",
		icon: MapPin
	},
	{
		to: "/circles",
		label: "კლუბები",
		icon: BookMarked
	},
	{
		to: "/exchange",
		label: "გაცვლა",
		icon: ArrowLeftRight
	},
	{
		to: "/scan",
		label: "სკანირება",
		icon: ScanText
	},
	{
		to: "/screen",
		label: "ეკრანი",
		icon: MonitorSmartphone
	},
	{
		to: "/settings",
		label: "პარამეტრები",
		icon: Settings2
	}
];
var allLinks = [...primaryLinks, ...secondaryLinks];
var MOBILE_DIRECT = /* @__PURE__ */ new Set(["/lesson"]);
var MOBILE_MENU_LINKS = [
	{
		to: "/passport",
		label: "ენის პასპორტი",
		icon: FileCheckCorner
	},
	{
		to: "/missions",
		label: "მისიები",
		icon: MapPin
	},
	{
		to: "/intelligence",
		label: "ინტელექტი",
		icon: Brain
	},
	{
		to: "/library",
		label: "ბიბლიოთეკა",
		icon: ScrollText
	},
	{
		to: "/scan",
		label: "სკანირება",
		icon: ScanText
	},
	{
		to: "/teacher",
		label: "მასწავლებელი",
		icon: GraduationCap
	},
	{
		to: "/family",
		label: "ოჯახი",
		icon: Users
	},
	{
		to: "/exchange",
		label: "გაცვლა",
		icon: ArrowLeftRight
	},
	{
		to: "/screen",
		label: "ეკრანი",
		icon: MonitorSmartphone
	},
	{
		to: "/settings",
		label: "პარამეტრები",
		icon: Settings2
	}
];
var TABLET_LINKS = /* @__PURE__ */ new Set([
	"/lesson",
	"/intelligence",
	"/passport",
	"/scan",
	"/teacher",
	"/family",
	"/settings"
]);
function SiteHeader() {
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		"aria-label": t("მთავარი ნავიგაცია"),
		className: "fixed inset-y-0 start-0 z-40 hidden w-60 flex-col border-e border-border bg-sidebar/95 backdrop-blur-xl lg:flex print:hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex h-16 items-center gap-3 border-b border-border px-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "flex min-w-0 items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-gold font-display text-base font-extrabold text-primary-foreground shadow-glow",
						children: t("ლ")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate font-display text-lg font-semibold tracking-tight text-foreground",
						children: "LinguaVision"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "flex-1 space-y-5 overflow-y-auto px-3 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-1",
					children: primaryLinks.map(({ to, label, icon: Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to,
						activeOptions: { exact: to === "/" },
						className: "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors duration-150 hover:bg-secondary/70 hover:text-foreground data-[status=active]:bg-secondary data-[status=active]:text-foreground data-[status=active]:shadow-[inset_0_0_0_1px_var(--border)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4 shrink-0 text-subtle transition-colors group-hover:text-foreground group-data-[status=active]:text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate",
							children: t(label)
						})]
					}, to))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "border-t border-border pt-4 space-y-1",
					children: secondaryLinks.map(({ to, label, icon: Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to,
						activeOptions: { exact: false },
						className: "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors duration-150 hover:bg-secondary/70 hover:text-foreground data-[status=active]:bg-secondary data-[status=active]:text-foreground data-[status=active]:shadow-[inset_0_0_0_1px_var(--border)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4 shrink-0 text-subtle transition-colors group-hover:text-foreground group-data-[status=active]:text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate",
							children: t(label)
						})]
					}, to))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2 border-t border-border px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LangSwitch, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeToggle, {})]
			})
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "sticky top-0 z-40 border-b border-border bg-sidebar/90 backdrop-blur-xl lg:hidden print:hidden",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-3 sm:h-12 sm:gap-3 sm:px-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/",
				className: "flex min-h-10 shrink-0 items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-gold font-display text-base font-extrabold text-primary-foreground shadow-glow",
					children: t("ლ")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "whitespace-nowrap font-display text-[15px] font-semibold tracking-tight sm:text-lg",
					children: "LinguaVision"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "flex min-w-0 items-center gap-1",
				children: [
					allLinks.map(({ to, label, icon: Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to,
						"aria-label": t(label),
						activeOptions: { exact: to === "/" },
						title: t(label),
						className: `${MOBILE_DIRECT.has(to) ? "grid" : TABLET_LINKS.has(to) ? "hidden sm:grid" : "hidden md:grid"} h-10 w-10 place-items-center rounded-xl text-sm text-muted-foreground transition-colors hover:bg-secondary/70 hover:text-foreground data-[status=active]:bg-secondary data-[status=active]:text-primary sm:h-9 sm:w-9`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4 shrink-0" })
					}, to)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
						"aria-label": t("მთავარი ნავიგაცია"),
						className: "grid h-10 w-10 shrink-0 place-items-center rounded-xl text-muted-foreground transition-colors hover:bg-secondary/70 hover:text-foreground data-[state=open]:bg-secondary data-[state=open]:text-foreground sm:hidden",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ellipsis, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuContent, {
						align: "end",
						className: "min-w-48 rounded-2xl glass p-1.5",
						children: MOBILE_MENU_LINKS.map(({ to, label, icon: Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem, {
							asChild: true,
							className: "cursor-pointer rounded-xl px-3 py-2.5",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to,
								className: "flex items-center gap-3 text-sm font-medium",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4 shrink-0 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t(label) })]
							})
						}, to))
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LangSwitch, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeToggle, {})
				]
			})]
		})
	})] });
}
var items = [
	{
		to: "/",
		label: "მთავარი",
		icon: House
	},
	{
		to: "/read",
		label: "კითხვა",
		icon: BookOpen
	},
	{
		to: "/practice",
		label: "პრაქტიკა",
		icon: Dumbbell
	},
	{
		to: "/vocabulary",
		label: "ლექსიკონი",
		icon: Library
	},
	{
		to: "/circles",
		label: "კლუბები",
		icon: BookMarked
	}
];
/** Mobile bottom navigation; hidden from md up, where the header/sidebar shows all links. */
function BottomNav() {
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		"aria-label": t("მთავარი ნავიგაცია"),
		className: "fixed inset-x-0 bottom-0 z-40 px-2.5 pb-[calc(0.45rem+env(safe-area-inset-bottom))] md:hidden print:hidden",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mx-auto grid max-w-md grid-cols-5 gap-0.5 rounded-2xl border border-border bg-sidebar/95 p-1 shadow-[0_14px_34px_-8px_rgb(0_0_0/0.75)] backdrop-blur-xl",
			children: items.map(({ to, label, icon: Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
				className: "min-w-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to,
					activeOptions: { exact: to === "/" },
					className: "group flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl py-1 text-subtle transition-colors duration-150 hover:text-foreground data-[status=active]:text-primary",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid h-7 w-10 place-items-center rounded-xl transition-all duration-150 group-data-[status=active]:bg-gold group-data-[status=active]:text-primary-foreground group-data-[status=active]:shadow-glow",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-[17px] w-[17px]" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "max-w-full truncate px-0.5 text-[10px] font-medium leading-tight",
						children: t(label)
					})]
				})
			}, to))
		})
	});
}
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
function NotFoundComponent() {
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: t("გვერდი ვერ მოიძებნა")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: t("გვერდი, რომელსაც ეძებ, არ არსებობს ან გადატანილია.")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: t("მთავარზე დაბრუნება")
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	const t = useT();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: t("გვერდი ვერ ჩაიტვირთა")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: t("რაღაც შეცდომა მოხდა. სცადე თავიდან ან დაბრუნდი მთავარ გვერდზე.")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: t("თავიდან ცდა")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: t("მთავარზე დაბრუნება")
					})]
				})
			]
		})
	});
}
var Route$27 = createRootRouteWithContext()({
	beforeLoad: async () => ({ uiLang: typeof window === "undefined" ? await getUiLang() : readLangCookie(document.cookie) }),
	head: ({ match }) => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: translate(match.context.uiLang, "LinguaVision — წაიკითხე და ისწავლე") },
			{
				name: "description",
				content: "Word-by-word Georgian translation while you read Hebrew and English."
			},
			{
				name: "author",
				content: "Lovable"
			},
			{
				property: "og:title",
				content: "LinguaVision"
			},
			{
				property: "og:description",
				content: "Word-by-word Georgian translation while you read Hebrew and English."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:site",
				content: "@Lovable"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com",
				referrerPolicy: "no-referrer"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous",
				referrerPolicy: "no-referrer"
			},
			{
				rel: "stylesheet",
				referrerPolicy: "no-referrer",
				href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,800&family=Frank+Ruhl+Libre:wght@400;600&family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Noto+Sans+Georgian:wght@400;600&family=Noto+Serif+Georgian:wght@400;600&family=Noto+Sans+Hebrew:wght@400;600&family=Gveret+Levin&display=swap"
			},
			{
				rel: "icon",
				href: "/favicon.png",
				type: "image/png"
			},
			{
				rel: "manifest",
				href: "/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/apple-touch-icon.png"
			}
		],
		scripts: [{ children: THEME_SCRIPT }, { children: LANG_SCRIPT }]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "ka",
		className: "dark",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient, uiLang } = Route$27.useRouteContext();
	const router = useRouter();
	(0, import_react.useEffect)(() => startAuth((event) => {
		router.invalidate();
		if (event === "SIGNED_OUT") queryClient.clear();
		else queryClient.invalidateQueries();
	}), [router, queryClient]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LangProvider, {
			initial: uiLang,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "min-h-screen pb-[calc(5.25rem+env(safe-area-inset-bottom))] md:pb-0 lg:ps-60",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomNav, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, { position: "top-center" })
			]
		})
	});
}
var $$splitComponentImporter$19 = () => import("./routes-dtHDITDh.mjs");
var Route$26 = createFileRoute("/")({
	head: ({ match }) => ({ meta: [
		{ title: translate(match.context.uiLang, "LinguaVision — თარგმანი ყოველი სიტყვის ზემოთ") },
		{
			name: "description",
			content: "Read Hebrew and English with the Georgian meaning of each word shown right above it."
		},
		{
			property: "og:title",
			content: translate(match.context.uiLang, "LinguaVision — თარგმანი ყოველი სიტყვის ზემოთ")
		},
		{
			property: "og:description",
			content: "Read Hebrew and English with the Georgian meaning of each word shown right above it."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$19, "component")
});
var $$splitComponentImporter$18 = () => import("./circles-DUP__RXX.mjs");
var Route$25 = createFileRoute("/circles")({
	head: () => ({ meta: [
		{ title: "სამკითხველო კლუბები — LinguaVision" },
		{
			name: "description",
			content: "Read together, share notes and compare reading progress in private LinguaVision circles."
		},
		{
			property: "og:title",
			content: "Reading circles — LinguaVision"
		},
		{
			property: "og:description",
			content: "Read together and share notes in private reading circles."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$18, "component")
});
var $$splitComponentImporter$17 = () => import("./coach-BuVqvK9e.mjs");
var Route$24 = createFileRoute("/coach")({
	head: ({ match }) => ({ meta: [
		{ title: translate(match.context.uiLang, "ხმამაღლა კითხვა — LinguaVision") },
		{
			name: "description",
			content: "Read Hebrew aloud: the coach shows which words you stumbled on and sends them to your practice list."
		},
		{
			property: "og:title",
			content: translate(match.context.uiLang, "ხმამაღლა კითხვა — LinguaVision")
		},
		{
			property: "og:description",
			content: "Read Hebrew aloud and see which words to practise."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$17, "component")
});
/** A sentence counts as read well from this share of heard words. */
/** Throat letters that Georgian and English speakers most often swallow. */
var $$splitComponentImporter$16 = () => import("./family-B_pg3elP.mjs");
var Route$23 = createFileRoute("/family")({
	head: ({ match }) => ({ meta: [
		{ title: translate(match.context.uiLang, "ოჯახი — LinguaVision") },
		{
			name: "description",
			content: "Parent and child profiles with learning reports and permissions."
		},
		{
			property: "og:title",
			content: translate(match.context.uiLang, "ოჯახი — LinguaVision")
		},
		{
			property: "og:description",
			content: "Parent and child profiles with learning reports and permissions."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$16, "component")
});
/** Practice hub results for one profile: XP, level, streak, the week's exercises and earned badges. */
/** Shared weekly goal for the whole family and the "together 7 days" badge. */
var $$splitComponentImporter$15 = () => import("./intelligence-BxdpCOGP.mjs");
var Route$22 = createFileRoute("/intelligence")({
	head: ({ match }) => ({ meta: [
		{ title: translate(match.context.uiLang, "ჩემი ენის ინტელექტი — LinguaVision") },
		{
			name: "description",
			content: "Evidence-based multi-dimensional language skill profile, observed spaced-repetition retention, and explainable next steps."
		},
		{
			property: "og:title",
			content: translate(match.context.uiLang, "ჩემი ენის ინტელექტი — LinguaVision")
		},
		{
			property: "og:description",
			content: "See what you can currently do across 8 skills, why each estimate changed, your observed retention, and the best next step."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$15, "component")
});
var $$splitComponentImporter$14 = () => import("./library-mn75yXLv.mjs");
var Route$21 = createFileRoute("/library")({
	head: ({ match }) => ({ meta: [
		{ title: translate(match.context.uiLang, "ბიბლიოთეკა — LinguaVision") },
		{
			name: "description",
			content: "Torah, Psalms and prayers with niqqud, Georgian translation and study notes."
		},
		{
			property: "og:title",
			content: translate(match.context.uiLang, "ბიბლიოთეკა — LinguaVision")
		},
		{
			property: "og:description",
			content: "Torah, Psalms and prayers with niqqud, Georgian translation and study notes."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
var $$splitComponentImporter$13 = () => import("./missions-BnxlKsCP.mjs");
var Route$20 = createFileRoute("/missions")({
	validateSearch: zodValidator(object({
		mission: fallback(string(), "").default(""),
		tab: fallback(string(), "").default("")
	})),
	head: ({ match }) => ({ meta: [
		{ title: translate(match.context.uiLang, "მისიები — LinguaVision") },
		{
			name: "description",
			content: "Real-world language missions in Hebrew and English: practical scenario simulations and weekly photo-scan challenges."
		},
		{
			property: "og:title",
			content: translate(match.context.uiLang, "მისიები — LinguaVision")
		},
		{
			property: "og:description",
			content: "Practice real-life Hebrew and English tasks—ordering, transit, clinic bookings, study coordination, and photo-scan missions."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
var $$splitComponentImporter$12 = () => import("./practice-jd6mh0kN.mjs");
var Route$19 = createFileRoute("/practice")({
	validateSearch: zodValidator(object({ tab: fallback(string(), "quiz").default("quiz") })),
	head: ({ match }) => ({ meta: [
		{ title: translate(match.context.uiLang, "პრაქტიკა — LinguaVision") },
		{
			name: "description",
			content: "Interactive Hebrew practice: word quiz, letter scramble, missing words, pronunciation trainer, alphabet and niqqud guide, and a root analyzer."
		},
		{
			property: "og:title",
			content: translate(match.context.uiLang, "პრაქტიკა — LinguaVision")
		},
		{
			property: "og:description",
			content: "Hebrew quizzes, pronunciation training, the alphabet with niqqud and word roots — with XP, streaks and badges."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitComponentImporter$11 = () => import("./read-B7ILh6xF.mjs");
var Route$18 = createFileRoute("/read")({
	head: ({ match }) => ({ meta: [
		{ title: translate(match.context.uiLang, "კითხვა — LinguaVision") },
		{
			name: "description",
			content: "Paste or import a text and read it with word-by-word Georgian translation."
		},
		{
			property: "og:title",
			content: translate(match.context.uiLang, "კითხვა — LinguaVision")
		},
		{
			property: "og:description",
			content: "Paste or import a text and read it with word-by-word Georgian translation."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./reset-password-BB3Vk-vR.mjs");
var Route$17 = createFileRoute("/reset-password")({
	head: () => ({ meta: [
		{ title: "Set a new password — LinguaVision" },
		{
			name: "description",
			content: "Choose a new password for your LinguaVision account."
		},
		{
			property: "og:title",
			content: "Set a new password — LinguaVision"
		},
		{
			property: "og:description",
			content: "Choose a new password for your LinguaVision account."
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
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./scan-CRj0uMIR.mjs");
var Route$16 = createFileRoute("/scan")({
	head: ({ match }) => ({ meta: [
		{ title: translate(match.context.uiLang, "ფოტოს ამოცნობა — LinguaVision") },
		{
			name: "description",
			content: "Recognise Hebrew, Georgian and English text in photos and scanned PDFs."
		},
		{
			property: "og:title",
			content: translate(match.context.uiLang, "ფოტოს ამოცნობა — LinguaVision")
		},
		{
			property: "og:description",
			content: "Recognise Hebrew, Georgian and English text in photos and scanned PDFs."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./screen-Df_oHjoq.mjs");
var Route$15 = createFileRoute("/screen")({
	head: ({ match }) => ({ meta: [
		{ title: translate(match.context.uiLang, "ეკრანის თარგმნა — LinguaVision") },
		{
			name: "description",
			content: "Capture a screen, window or tab, pick a region and translate its text into Georgian."
		},
		{
			property: "og:title",
			content: translate(match.context.uiLang, "ეკრანის თარგმნა — LinguaVision")
		},
		{
			property: "og:description",
			content: "Capture a screen, window or tab, pick a region and translate its text into Georgian."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./settings-C9T91cU3.mjs");
var Route$14 = createFileRoute("/settings")({
	head: ({ match }) => ({ meta: [
		{ title: translate(match.context.uiLang, "პარამეტრები — LinguaVision") },
		{
			name: "description",
			content: "Privacy, consent and reading preferences."
		},
		{
			property: "og:title",
			content: translate(match.context.uiLang, "პარამეტრები — LinguaVision")
		},
		{
			property: "og:description",
			content: "Privacy, consent and reading preferences."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./teacher-DELyDI19.mjs");
var Route$13 = createFileRoute("/teacher")({
	head: ({ match }) => ({ meta: [
		{ title: translate(match.context.uiLang, "AI მასწავლებელი — LinguaVision") },
		{
			name: "description",
			content: "Adaptive AI language tutor with transparent learning memory, structured corrections, roleplay scenarios, and grounded session summaries."
		},
		{
			property: "og:title",
			content: translate(match.context.uiLang, "AI მასწავლებელი — LinguaVision")
		},
		{
			property: "og:description",
			content: "Practise Hebrew, English or Georgian with an adaptive AI tutor and learning memory."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./tree-JcDXjoIP.mjs");
var Route$12 = createFileRoute("/tree")({
	head: ({ match }) => ({ meta: [
		{ title: translate(match.context.uiLang, "ფესვების ხე — LinguaVision") },
		{
			name: "description",
			content: "A living 3D tree of Hebrew roots: every root you explore grows a branch, and its words become leaves."
		},
		{
			property: "og:title",
			content: translate(match.context.uiLang, "ფესვების ხე — LinguaVision")
		},
		{
			property: "og:description",
			content: "A living 3D tree of Hebrew roots that grows as you learn."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
/** The wider AI-built family of a grown root: verbs by binyan, nouns and adjectives; each word can be heard and saved. */
var $$splitComponentImporter$4 = () => import("./vocabulary-CmqzX7UU.mjs");
var Route$11 = createFileRoute("/vocabulary")({
	head: ({ match }) => ({ meta: [
		{ title: translate(match.context.uiLang, "ლექსიკონი — LinguaVision") },
		{
			name: "description",
			content: "Your saved words with spaced-repetition review."
		},
		{
			property: "og:title",
			content: translate(match.context.uiLang, "ლექსიკონი — LinguaVision")
		},
		{
			property: "og:description",
			content: "Your saved words with spaced-repetition review."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
/** The sentence the word was saved from (or matched from a saved lesson), with the word marked. */
var $$splitComponentImporter$3 = () => import("./walk-CtxjndyC.mjs");
var Route$10 = createFileRoute("/walk")({
	head: ({ match }) => ({ meta: [
		{ title: translate(match.context.uiLang, "აუდიო გასეირნება — LinguaVision") },
		{
			name: "description",
			content: "Hands-free Hebrew practice: the app asks, you answer out loud, it checks and moves on — no need to look at the screen."
		},
		{
			property: "og:title",
			content: translate(match.context.uiLang, "აუდიო გასეირნება — LinguaVision")
		},
		{
			property: "og:description",
			content: "Hands-free Hebrew practice from your own saved words."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./write-CeFC1XIv.mjs");
var Route$9 = createFileRoute("/write")({
	head: ({ match }) => ({ meta: [
		{ title: translate(match.context.uiLang, "ასოების წერა — LinguaVision") },
		{
			name: "description",
			content: "Trace Hebrew letters with your finger in print and handwriting, and get a score for each one."
		},
		{
			property: "og:title",
			content: translate(match.context.uiLang, "ასოების წერა — LinguaVision")
		},
		{
			property: "og:description",
			content: "Trace Hebrew print and handwritten letters with your finger and get a score."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var requestSchema = object({
	token: string().trim().min(10).max(128),
	passcode: string().trim().max(64).optional()
});
var NOINDEX_HEADERS = {
	"X-Robots-Tag": "noindex, nofollow, noarchive",
	"Cache-Control": "no-store",
	"Referrer-Policy": "no-referrer"
};
async function handlePassportSharePost(request, deps) {
	let raw;
	try {
		raw = await request.json();
	} catch {
		return Response.json({
			ok: false,
			error: "invalid_request"
		}, {
			status: 400,
			headers: NOINDEX_HEADERS
		});
	}
	const parsed = requestSchema.safeParse(raw);
	if (!parsed.success) return Response.json({
		ok: false,
		error: "invalid_request"
	}, {
		status: 400,
		headers: NOINDEX_HEADERS
	});
	const fwd = request.headers.get("cf-connecting-ip")?.trim() || request.headers.get("x-real-ip")?.trim() || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "direct";
	const result = await resolvePublicPassportShare({
		token: parsed.data.token,
		passcode: parsed.data.passcode,
		clientKey: `ip:${fwd}`,
		viewerHint: buildViewerHint(request),
		...deps?.store ? { store: deps.store } : {}
	});
	if (result.ok) return Response.json(result, {
		status: 200,
		headers: NOINDEX_HEADERS
	});
	const status = result.error === "invalid_request" ? 400 : result.error === "passcode_required" || result.error === "invalid_passcode" ? 401 : result.error === "not_found" ? 404 : result.error === "expired" || result.error === "revoked" ? 410 : result.error === "rate_limited" ? 429 : 503;
	return Response.json(result, {
		status,
		headers: NOINDEX_HEADERS
	});
}
var Route$8 = createFileRoute("/api/passport-share")({ server: { handlers: { POST: async ({ request }) => handlePassportSharePost(request) } } });
var MAX_AUDIO_BYTES = 2621440;
var MIN_AUDIO_BYTES = 256;
var PROVIDER_TIMEOUT_MS = 2e4;
var VALID_REGION_RE = /^[a-z0-9-]{2,40}$/i;
function normalizeScore(raw) {
	if (typeof raw !== "number" || !Number.isFinite(raw)) return null;
	if (raw < 0 || raw > 100) return null;
	return Math.round(raw);
}
function normalizeConfidence(raw) {
	if (typeof raw !== "number" || !Number.isFinite(raw)) return null;
	if (raw >= 0 && raw <= 1) return Math.round(raw * 100);
	if (raw > 1 && raw <= 100) return Math.round(raw);
	return null;
}
var VALID_ERROR_TYPES = /* @__PURE__ */ new Set([
	"None",
	"Omission",
	"Insertion",
	"Mispronunciation",
	"UnexpectedBreak",
	"MissingBreak",
	"Monotone"
]);
function normalizeErrorType(raw) {
	if (typeof raw === "string" && VALID_ERROR_TYPES.has(raw)) return raw;
	return "None";
}
function parsePhonemes(rawPhonemes) {
	if (!Array.isArray(rawPhonemes)) return [];
	const out = [];
	for (const item of rawPhonemes) {
		if (!item || typeof item !== "object") continue;
		const obj = item;
		const phoneme = typeof obj["Phoneme"] === "string" ? obj["Phoneme"].trim() : "";
		const score = normalizeScore((obj["PronunciationAssessment"] && typeof obj["PronunciationAssessment"] === "object" ? obj["PronunciationAssessment"] : obj)["AccuracyScore"] ?? obj["AccuracyScore"]);
		if (phoneme && score !== null) out.push({
			phoneme,
			accuracyScore: score
		});
	}
	return out;
}
function parseWords(rawWords) {
	if (!Array.isArray(rawWords)) return [];
	const out = [];
	for (const item of rawWords) {
		if (!item || typeof item !== "object") continue;
		const obj = item;
		const word = typeof obj["Word"] === "string" ? obj["Word"].trim() : "";
		if (!word) continue;
		const pa = obj["PronunciationAssessment"] && typeof obj["PronunciationAssessment"] === "object" ? obj["PronunciationAssessment"] : obj;
		const accuracyScore = normalizeScore(pa["AccuracyScore"] ?? obj["AccuracyScore"]);
		const errorType = normalizeErrorType(pa["ErrorType"] ?? obj["ErrorType"]);
		const phonemes = parsePhonemes(obj["Phonemes"]);
		out.push({
			word,
			accuracyScore,
			errorType,
			phonemes
		});
	}
	return out;
}
function buildDeterministicSuggestions(result) {
	const suggestions = [];
	const mispronounced = result.words.filter((w) => w.errorType === "Mispronunciation" || w.accuracyScore !== null && w.accuracyScore < 72 && w.errorType !== "Omission").map((w) => w.word).slice(0, 4);
	const omitted = result.words.filter((w) => w.errorType === "Omission").map((w) => w.word).slice(0, 4);
	if (mispronounced.length > 0) suggestions.push({
		code: "focus_weak_words",
		words: mispronounced
	});
	if (omitted.length > 0) suggestions.push({
		code: "practice_omitted_words",
		words: omitted
	});
	if (result.fluencyScore !== null && result.fluencyScore < 65) suggestions.push({ code: "keep_steady_pace" });
	if (result.overallAccuracy !== null && result.overallAccuracy < 70 && mispronounced.length === 0) suggestions.push({ code: "slow_down_clarity" });
	if (result.supportTier === "partial" && !hasRealAcousticMetrics(result)) suggestions.push({ code: "partial_language_metrics" });
	if (suggestions.length === 0 && result.overallAccuracy !== null && result.overallAccuracy >= 85 && (result.completenessScore === null || result.completenessScore >= 85)) suggestions.push({ code: "strong_pronunciation" });
	return suggestions;
}
async function assessAcousticPronunciation(params, deps) {
	const key = (deps?.key ?? process.env["AZURE_SPEECH_KEY"] ?? "").trim();
	const region = (deps?.region ?? process.env["AZURE_SPEECH_REGION"] ?? "").trim();
	if (!key || !region || !VALID_REGION_RE.test(region)) return {
		ok: false,
		error: "not_configured"
	};
	const targetText = params.targetText.trim().slice(0, 400);
	if (!targetText) return {
		ok: false,
		error: "invalid_request"
	};
	let audioBytes;
	try {
		audioBytes = Buffer.from(params.audioBase64, "base64");
	} catch {
		return {
			ok: false,
			error: "invalid_request"
		};
	}
	if (audioBytes.byteLength < MIN_AUDIO_BYTES || audioBytes.byteLength > MAX_AUDIO_BYTES) return {
		ok: false,
		error: "invalid_request"
	};
	const cap = PRONUNCIATION_CAPABILITIES[params.language];
	const locale = cap.locale;
	const assessmentConfig = {
		ReferenceText: targetText,
		GradingSystem: "HundredMark",
		Granularity: "Phoneme",
		Dimension: "Comprehensive",
		EnableMiscue: true,
		...cap.prosody ? { EnableProsodyAssessment: true } : {}
	};
	const assessmentHeader = Buffer.from(JSON.stringify(assessmentConfig), "utf8").toString("base64");
	const contentType = params.mime === "audio/ogg;codecs=opus" ? "audio/ogg; codecs=opus" : "audio/wav; codecs=audio/pcm; samplerate=16000";
	const endpoint = `https://${encodeURIComponent(region)}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=${encodeURIComponent(locale)}&format=detailed`;
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), PROVIDER_TIMEOUT_MS);
	const fetchFn = deps?.fetchImpl ?? fetch;
	let response;
	try {
		response = await fetchFn(endpoint, {
			method: "POST",
			headers: {
				Accept: "application/json",
				"Content-Type": contentType,
				"Ocp-Apim-Subscription-Key": key,
				"Pronunciation-Assessment": assessmentHeader
			},
			body: new Uint8Array(audioBytes),
			signal: controller.signal
		});
	} catch (err) {
		clearTimeout(timer);
		return {
			ok: false,
			error: err instanceof Error && err.name === "AbortError" ? "timeout" : "unavailable"
		};
	}
	clearTimeout(timer);
	if (response.status === 429) return {
		ok: false,
		error: "rate_limited"
	};
	if (response.status === 402) return {
		ok: false,
		error: "quota_exceeded"
	};
	if (response.status === 401 || response.status === 403) return {
		ok: false,
		error: "not_configured"
	};
	if (response.status === 400) return {
		ok: false,
		error: "unsupported_language"
	};
	if (!response.ok) return {
		ok: false,
		error: "unavailable"
	};
	let payload;
	try {
		payload = await response.json();
	} catch {
		return {
			ok: false,
			error: "unavailable"
		};
	}
	const recognitionStatus = typeof payload["RecognitionStatus"] === "string" ? payload["RecognitionStatus"] : "";
	if (recognitionStatus === "NoMatch" || recognitionStatus === "InitialSilenceTimeout" || recognitionStatus === "BabbleTimeout") return {
		ok: false,
		error: "no_speech"
	};
	const nbestList = Array.isArray(payload["NBest"]) ? payload["NBest"] : [];
	const top = nbestList[0] && typeof nbestList[0] === "object" ? nbestList[0] : null;
	const paBlock = top && top["PronunciationAssessment"] && typeof top["PronunciationAssessment"] === "object" ? top["PronunciationAssessment"] : top;
	const recognizedText = top && typeof top["Display"] === "string" && top["Display"].trim() || typeof payload["DisplayText"] === "string" && payload["DisplayText"].trim() || top && typeof top["Lexical"] === "string" && top["Lexical"].trim() || "";
	const asrConfidence = top ? normalizeConfidence(top["Confidence"]) : null;
	const overallAccuracy = paBlock ? normalizeScore(paBlock["AccuracyScore"] ?? top?.["AccuracyScore"]) : null;
	const pronScore = paBlock ? normalizeScore(paBlock["PronScore"] ?? top?.["PronScore"]) : null;
	const fluencyScore = paBlock ? normalizeScore(paBlock["FluencyScore"] ?? top?.["FluencyScore"]) : null;
	const completenessScore = paBlock ? normalizeScore(paBlock["CompletenessScore"] ?? top?.["CompletenessScore"]) : null;
	const prosodyScore = cap.prosody && paBlock ? normalizeScore(paBlock["ProsodyScore"] ?? top?.["ProsodyScore"]) : null;
	const words = top ? parseWords(top["Words"]) : [];
	if (!recognizedText && overallAccuracy === null && pronScore === null && words.length === 0) return {
		ok: false,
		error: "no_speech"
	};
	const result = {
		language: params.language,
		locale,
		provider: "azure_speech",
		assessedAt: Date.now(),
		targetText,
		recognizedText,
		asrConfidence,
		overallAccuracy,
		pronScore,
		fluencyScore,
		completenessScore,
		prosodyScore,
		words,
		suggestions: [],
		supportTier: cap.supportTier
	};
	result.suggestions = buildDeterministicSuggestions(result);
	return {
		ok: true,
		data: result
	};
}
var assessInputSchema = object({
	profileId: string().trim().min(1).max(64).default("parent"),
	language: langSchema,
	targetText: string().trim().min(1).max(400),
	audioBase64: string().min(64).max(4e6).regex(/^[A-Za-z0-9+/=]+$/),
	mime: _enum(["audio/wav", "audio/ogg;codecs=opus"])
});
async function handlePronunciationAssessPost(request, deps) {
	let rawBody;
	try {
		rawBody = await request.json();
	} catch {
		return Response.json({
			ok: false,
			error: "invalid_request"
		}, { status: 400 });
	}
	const parsed = assessInputSchema.safeParse(rawBody);
	if (!parsed.success) return Response.json({
		ok: false,
		error: "invalid_request"
	}, { status: 400 });
	const data = parsed.data;
	const authBucket = await resolveServerAuthAndBucket(request, data.profileId);
	if (!authBucket.ok) return Response.json({
		ok: false,
		error: "unauthorized"
	}, { status: 401 });
	const quota = await checkTutorQuotaAsync(authBucket.bucketKey, "pronunciation");
	if (!quota.ok) return Response.json({
		ok: false,
		error: quota.error
	}, { status: 429 });
	const result = await assessAcousticPronunciation({
		audioBase64: data.audioBase64,
		mime: data.mime,
		language: data.language,
		targetText: data.targetText
	}, deps);
	if (result.ok) return Response.json(result, { status: 200 });
	const status = result.error === "not_configured" ? 503 : result.error === "rate_limited" || result.error === "quota_exceeded" ? 429 : result.error === "timeout" ? 504 : result.error === "no_speech" || result.error === "unsupported_language" || result.error === "invalid_request" ? 422 : 502;
	return Response.json(result, { status });
}
var Route$7 = createFileRoute("/api/pronunciation-assess")({ server: { handlers: { POST: async ({ request }) => handlePronunciationAssessPost(request) } } });
var TYPES = [
	"image/png",
	"image/jpeg",
	"image/webp"
];
var MAX_BYTES = 10485760;
function toBase64(bytes) {
	let bin = "";
	for (let i = 0; i < bytes.length; i += 32768) bin += String.fromCharCode(...bytes.subarray(i, i + 32768));
	return btoa(bin);
}
var Route$6 = createFileRoute("/api/share-target")({ server: { handlers: {
	GET: async ({ request }) => Response.redirect(new URL("/screen", request.url), 303),
	POST: async ({ request }) => {
		const back = () => Response.redirect(new URL("/screen", request.url), 303);
		let file = null;
		try {
			const f = (await request.formData()).get("image");
			if (f instanceof File) file = f;
		} catch {
			return back();
		}
		if (!file || !TYPES.includes(file.type) || file.size === 0 || file.size > MAX_BYTES) return back();
		const html = `<!doctype html><html lang="ka"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>LinguaVision</title></head>
<body style="margin:0;background:#0d0d1c;color:#eee;font-family:system-ui;display:grid;place-items:center;height:100vh"><p>სურათი იტვირთება…</p><script>
var img=new Image();
img.onload=function(){var s=Math.min(1,1800/Math.max(img.width,img.height));var c=document.createElement("canvas");c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);c.getContext("2d").drawImage(img,0,0,c.width,c.height);try{sessionStorage.setItem("lv.shared",c.toDataURL("image/jpeg",0.85))}catch(e){}location.replace("/screen")};
img.onerror=function(){location.replace("/screen")};
img.src="${`data:${file.type};base64,${toBase64(new Uint8Array(await file.arrayBuffer()))}`}";
<\/script></body></html>`;
		return new Response(html, { headers: {
			"content-type": "text/html; charset=utf-8",
			"cache-control": "no-store"
		} });
	}
} } });
function sseFrame(event, data) {
	return `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
}
async function handleTutorStreamPost(request, deps) {
	let rawBody;
	try {
		rawBody = await request.json();
	} catch {
		return Response.json({
			ok: false,
			error: "invalid_request"
		}, { status: 400 });
	}
	const parsed = tutorTurnInputSchema.safeParse(rawBody);
	if (!parsed.success) return Response.json({
		ok: false,
		error: "invalid_request"
	}, { status: 400 });
	const data = parsed.data;
	const authBucket = await resolveServerAuthAndBucket(request, data.profileId);
	if (!authBucket.ok) return Response.json({
		ok: false,
		error: "unauthorized"
	}, { status: 401 });
	const turnParams = {
		learning: data.learning,
		native: data.native,
		level: data.level,
		mode: data.mode,
		...data.scenario ? { scenario: data.scenario } : {},
		...data.photoScene ? { photoScene: data.photoScene } : {},
		...data.topic ? { topic: data.topic } : {},
		...data.goal ? { goal: data.goal } : {},
		correctionPref: data.correctionPref,
		hintsEnabled: data.hintsEnabled,
		nativeExplanations: data.nativeExplanations,
		childSafe: data.childSafe,
		...data.demonstratedLevelNote ? { demonstratedLevelNote: data.demonstratedLevelNote } : {},
		memories: data.memories,
		messages: data.messages
	};
	const encoder = new TextEncoder();
	const abortCtrl = new AbortController();
	let closed = false;
	let keepAliveTimer;
	const onRequestAbort = () => {
		abortCtrl.abort();
	};
	if (request.signal.aborted) abortCtrl.abort();
	else request.signal.addEventListener("abort", onRequestAbort, { once: true });
	const stream = new ReadableStream({
		async start(controller) {
			const safeEnqueue = (chunk) => {
				if (closed) return;
				try {
					controller.enqueue(encoder.encode(chunk));
				} catch {
					closed = true;
					abortCtrl.abort();
				}
			};
			safeEnqueue(sseFrame("start", { ok: true }));
			keepAliveTimer = setInterval(() => {
				safeEnqueue(": ping\n\n");
			}, 12e3);
			try {
				const result = await streamTutorTurn(turnParams, authBucket.bucketKey, {
					signal: abortCtrl.signal,
					...data.idempotencyKey ? { idempotencyKey: data.idempotencyKey } : {},
					...deps?.deltaSource ? { deltaSource: deps.deltaSource } : {},
					onDelta: (delta) => {
						if (delta.length > 0) safeEnqueue(sseFrame("delta", { delta }));
					}
				});
				if (!closed && !abortCtrl.signal.aborted) if (result.ok) safeEnqueue(sseFrame("done", result));
				else safeEnqueue(sseFrame("error", {
					ok: false,
					error: result.error
				}));
			} catch {
				if (!closed && !abortCtrl.signal.aborted) safeEnqueue(sseFrame("error", {
					ok: false,
					error: "unavailable"
				}));
			} finally {
				if (keepAliveTimer !== void 0) clearInterval(keepAliveTimer);
				request.signal.removeEventListener("abort", onRequestAbort);
				if (!closed) {
					closed = true;
					try {
						controller.close();
					} catch {}
				}
			}
		},
		cancel() {
			closed = true;
			if (keepAliveTimer !== void 0) clearInterval(keepAliveTimer);
			request.signal.removeEventListener("abort", onRequestAbort);
			abortCtrl.abort();
		}
	});
	return new Response(stream, {
		status: 200,
		headers: {
			"Content-Type": "text/event-stream; charset=utf-8",
			"Cache-Control": "no-cache, no-transform",
			"X-Accel-Buffering": "no"
		}
	});
}
var Route$5 = createFileRoute("/api/tutor-stream")({ server: { handlers: { POST: async ({ request }) => handleTutorStreamPost(request) } } });
var $$splitComponentImporter$1 = () => import("./passport-D20f0LNC.mjs");
var Route$4 = createFileRoute("/passport/")({
	head: ({ match }) => ({ meta: [
		{ title: translate(match.context.uiLang, "ენის პასპორტი — LinguaVision") },
		{
			name: "robots",
			content: "noindex, nofollow, noarchive"
		},
		{
			name: "referrer",
			content: "no-referrer"
		},
		{
			name: "description",
			content: "Verified Language Passport: evidence-backed learning portfolio with privacy-first sharing and transparent confidence levels."
		},
		{
			property: "og:title",
			content: translate(match.context.uiLang, "ენის პასპორტი — LinguaVision")
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("../_token-ifuiuFUv.mjs");
var Route$3 = createFileRoute("/passport/$token")({
	head: ({ match }) => ({ meta: [
		{ title: translate(match.context.uiLang, "გაზიარებული ენის პასპორტი — LinguaVision") },
		{
			name: "robots",
			content: "noindex, nofollow, noarchive"
		},
		{
			name: "referrer",
			content: "no-referrer"
		},
		{
			name: "description",
			content: "Privacy-scoped shared learning portfolio (not an official certificate)."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var NO_STORE_HEADERS$2 = {
	"Cache-Control": "no-store, no-cache, must-revalidate",
	Pragma: "no-cache"
};
function jsonNoStore$2(body, status = 200) {
	return Response.json(body, {
		status,
		headers: NO_STORE_HEADERS$2
	});
}
async function handleAiProviderSettingsGet(request, deps) {
	const auth = await requireAiAdmin(request, deps);
	if (!auth.ok) return jsonNoStore$2({
		ok: false,
		error: auth.error,
		message: auth.message
	}, auth.status);
	try {
		return jsonNoStore$2({
			ok: true,
			settings: await getAdminAiProviderSettingsView(deps)
		}, 200);
	} catch {
		return jsonNoStore$2({
			ok: false,
			error: "persistence_unavailable",
			message: "AI provider settings database is unavailable. Verify Supabase connectivity and migration 0008_ai_provider_settings.sql."
		}, 503);
	}
}
async function handleAiProviderSettingsSave(request, deps) {
	const auth = await requireAiAdmin(request, deps);
	if (!auth.ok) return jsonNoStore$2({
		ok: false,
		error: auth.error,
		message: auth.message
	}, auth.status);
	let rawBody;
	try {
		rawBody = await request.json();
	} catch {
		return jsonNoStore$2({
			ok: false,
			error: "invalid_request",
			message: "Invalid JSON request body."
		}, 400);
	}
	const parsed = saveAiProviderSettingsSchema.safeParse(rawBody);
	if (!parsed.success) return jsonNoStore$2({
		ok: false,
		error: "invalid_request",
		message: parsed.error.issues[0]?.message || "Invalid AI provider settings payload."
	}, 400);
	const result = await saveAdminAiProviderSettings(parsed.data, auth.user.id, deps);
	if (!result.ok) return jsonNoStore$2({
		ok: false,
		error: result.error,
		...result.diagnosticStatus ? { diagnosticStatus: result.diagnosticStatus } : {},
		message: result.message
	}, result.status);
	return jsonNoStore$2({
		ok: true,
		settings: result.settings
	}, 200);
}
async function handleAiProviderSettingsDelete(request, deps) {
	const auth = await requireAiAdmin(request, deps);
	if (!auth.ok) return jsonNoStore$2({
		ok: false,
		error: auth.error,
		message: auth.message
	}, auth.status);
	const result = await clearAdminAiProviderKey(auth.user.id, deps);
	if (!result.ok) return jsonNoStore$2({
		ok: false,
		error: result.error,
		message: result.message
	}, result.status);
	return jsonNoStore$2({
		ok: true,
		settings: result.settings
	}, 200);
}
var Route$2 = createFileRoute("/api/ai-provider-settings/")({ server: { handlers: {
	GET: async ({ request }) => handleAiProviderSettingsGet(request),
	POST: async ({ request }) => handleAiProviderSettingsSave(request),
	PUT: async ({ request }) => handleAiProviderSettingsSave(request),
	DELETE: async ({ request }) => handleAiProviderSettingsDelete(request)
} } });
var NO_STORE_HEADERS$1 = {
	"Cache-Control": "no-store, no-cache, must-revalidate",
	Pragma: "no-cache"
};
function jsonNoStore$1(body, status = 200) {
	return Response.json(body, {
		status,
		headers: NO_STORE_HEADERS$1
	});
}
async function handleAiProviderModelsPost(request, deps) {
	const auth = await requireAiAdmin(request, deps);
	if (!auth.ok) return jsonNoStore$1({
		ok: false,
		error: auth.error,
		message: auth.message
	}, auth.status);
	let rawBody = {};
	const text = await request.text();
	if (text.trim()) try {
		rawBody = JSON.parse(text);
	} catch {
		return jsonNoStore$1({
			ok: false,
			error: "invalid_request",
			message: "Invalid JSON request body."
		}, 400);
	}
	const parsed = listModelsInputSchema.safeParse(rawBody);
	if (!parsed.success) return jsonNoStore$1({
		ok: false,
		error: "invalid_request",
		message: parsed.error.issues[0]?.message || "Invalid request payload."
	}, 400);
	const candidate = await resolveAdminCandidateApiKey(parsed.data.apiKey, deps);
	if (!candidate.ok) return jsonNoStore$1({
		ok: false,
		error: candidate.error,
		status: "provider_unavailable",
		message: candidate.message,
		models: []
	}, 503);
	const listed = await listAccessibleGeminiModels(candidate.apiKey, deps);
	if (!listed.ok) {
		const httpStatus = listed.status === "missing_credentials" ? 400 : listed.status === "invalid_credentials" ? 401 : listed.status === "permission_denied" ? 403 : listed.status === "rate_limited" ? 429 : listed.status === "timeout" ? 504 : 502;
		return jsonNoStore$1({
			ok: false,
			status: listed.status,
			testedAt: listed.testedAt,
			message: listed.message,
			models: []
		}, httpStatus);
	}
	return jsonNoStore$1({
		ok: true,
		status: "connected",
		testedAt: listed.testedAt,
		models: listed.models
	}, 200);
}
var Route$1 = createFileRoute("/api/ai-provider-settings/models")({ server: { handlers: { POST: async ({ request }) => handleAiProviderModelsPost(request) } } });
var NO_STORE_HEADERS = {
	"Cache-Control": "no-store, no-cache, must-revalidate",
	Pragma: "no-cache"
};
function jsonNoStore(body, status = 200) {
	return Response.json(body, {
		status,
		headers: NO_STORE_HEADERS
	});
}
async function handleAiProviderTestPost(request, deps) {
	const auth = await requireAiAdmin(request, deps);
	if (!auth.ok) return jsonNoStore({
		ok: false,
		error: auth.error,
		message: auth.message
	}, auth.status);
	let rawBody = {};
	const text = await request.text();
	if (text.trim()) try {
		rawBody = JSON.parse(text);
	} catch {
		return jsonNoStore({
			ok: false,
			error: "invalid_request",
			message: "Invalid JSON request body."
		}, 400);
	}
	const parsed = testAiProviderSchema.safeParse(rawBody);
	if (!parsed.success) return jsonNoStore({
		ok: false,
		error: "invalid_request",
		message: parsed.error.issues[0]?.message || "Invalid test request payload."
	}, 400);
	const { test, settings } = await runAdminGeminiConnectionTest(parsed.data, auth.user.id, deps);
	return jsonNoStore({
		ok: test.ok,
		test,
		settings
	}, 200);
}
var Route = createFileRoute("/api/ai-provider-settings/test")({ server: { handlers: { POST: async ({ request }) => handleAiProviderTestPost(request) } } });
var IndexRoute = Route$26.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$27
});
var AuthRoute = Route$29.update({
	id: "/auth",
	path: "/auth",
	getParentRoute: () => Route$27
});
var CirclesRoute = Route$25.update({
	id: "/circles",
	path: "/circles",
	getParentRoute: () => Route$27
});
var CoachRoute = Route$24.update({
	id: "/coach",
	path: "/coach",
	getParentRoute: () => Route$27
});
var FamilyRoute = Route$23.update({
	id: "/family",
	path: "/family",
	getParentRoute: () => Route$27
});
var IntelligenceRoute = Route$22.update({
	id: "/intelligence",
	path: "/intelligence",
	getParentRoute: () => Route$27
});
var LessonRoute = Route$31.update({
	id: "/lesson",
	path: "/lesson",
	getParentRoute: () => Route$27
});
var LibraryRoute = Route$21.update({
	id: "/library",
	path: "/library",
	getParentRoute: () => Route$27
});
var MissionsRoute = Route$20.update({
	id: "/missions",
	path: "/missions",
	getParentRoute: () => Route$27
});
var PracticeRoute = Route$19.update({
	id: "/practice",
	path: "/practice",
	getParentRoute: () => Route$27
});
var ReadRoute = Route$18.update({
	id: "/read",
	path: "/read",
	getParentRoute: () => Route$27
});
var ResetPasswordRoute = Route$17.update({
	id: "/reset-password",
	path: "/reset-password",
	getParentRoute: () => Route$27
});
var ScanRoute = Route$16.update({
	id: "/scan",
	path: "/scan",
	getParentRoute: () => Route$27
});
var ScreenRoute = Route$15.update({
	id: "/screen",
	path: "/screen",
	getParentRoute: () => Route$27
});
var SettingsRoute = Route$14.update({
	id: "/settings",
	path: "/settings",
	getParentRoute: () => Route$27
});
var TeacherRoute = Route$13.update({
	id: "/teacher",
	path: "/teacher",
	getParentRoute: () => Route$27
});
var TreeRoute = Route$12.update({
	id: "/tree",
	path: "/tree",
	getParentRoute: () => Route$27
});
var VocabularyRoute = Route$11.update({
	id: "/vocabulary",
	path: "/vocabulary",
	getParentRoute: () => Route$27
});
var WalkRoute = Route$10.update({
	id: "/walk",
	path: "/walk",
	getParentRoute: () => Route$27
});
var WeeklyRoute = Route$32.update({
	id: "/weekly",
	path: "/weekly",
	getParentRoute: () => Route$27
});
var WriteRoute = Route$9.update({
	id: "/write",
	path: "/write",
	getParentRoute: () => Route$27
});
var ApiPassportShareRoute = Route$8.update({
	id: "/api/passport-share",
	path: "/api/passport-share",
	getParentRoute: () => Route$27
});
var ApiPronunciationAssessRoute = Route$7.update({
	id: "/api/pronunciation-assess",
	path: "/api/pronunciation-assess",
	getParentRoute: () => Route$27
});
var ApiShareTargetRoute = Route$6.update({
	id: "/api/share-target",
	path: "/api/share-target",
	getParentRoute: () => Route$27
});
var ApiTutorStreamRoute = Route$5.update({
	id: "/api/tutor-stream",
	path: "/api/tutor-stream",
	getParentRoute: () => Route$27
});
var ExchangeIndexRoute = Route$30.update({
	id: "/exchange/",
	path: "/exchange/",
	getParentRoute: () => Route$27
});
var ExchangeMatchIdRoute = Route$28.update({
	id: "/exchange/$matchId",
	path: "/exchange/$matchId",
	getParentRoute: () => Route$27
});
var PassportIndexRoute = Route$4.update({
	id: "/passport/",
	path: "/passport/",
	getParentRoute: () => Route$27
});
var PassportTokenRoute = Route$3.update({
	id: "/passport/$token",
	path: "/passport/$token",
	getParentRoute: () => Route$27
});
var ApiAiProviderSettingsIndexRoute = Route$2.update({
	id: "/api/ai-provider-settings/",
	path: "/api/ai-provider-settings/",
	getParentRoute: () => Route$27
});
var rootRouteChildren = {
	IndexRoute,
	AuthRoute,
	CirclesRoute,
	CoachRoute,
	FamilyRoute,
	IntelligenceRoute,
	LessonRoute,
	LibraryRoute,
	MissionsRoute,
	PracticeRoute,
	ReadRoute,
	ResetPasswordRoute,
	ScanRoute,
	ScreenRoute,
	SettingsRoute,
	TeacherRoute,
	TreeRoute,
	VocabularyRoute,
	WalkRoute,
	WeeklyRoute,
	WriteRoute,
	ApiPassportShareRoute,
	ApiPronunciationAssessRoute,
	ApiShareTargetRoute,
	ApiTutorStreamRoute,
	ExchangeMatchIdRoute,
	PassportTokenRoute,
	ExchangeIndexRoute,
	PassportIndexRoute,
	ApiAiProviderSettingsModelsRoute: Route$1.update({
		id: "/api/ai-provider-settings/models",
		path: "/api/ai-provider-settings/models",
		getParentRoute: () => Route$27
	}),
	ApiAiProviderSettingsTestRoute: Route.update({
		id: "/api/ai-provider-settings/test",
		path: "/api/ai-provider-settings/test",
		getParentRoute: () => Route$27
	}),
	ApiAiProviderSettingsIndexRoute
};
var routeTree = Route$27._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
