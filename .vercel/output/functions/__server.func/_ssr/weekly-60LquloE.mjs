import { o as __toESM } from "../_runtime.mjs";
import { C as ClientOnly, b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { g as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { c as useT, l as useUiLang } from "./i18n-DpByRiPL.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { nt as Mic, pn as CalendarDays, yn as BookOpen } from "../_libs/lucide-react.mjs";
import { t as Button } from "./button-Bw0yELZO.mjs";
import { r as sendToReader } from "./handoff-DGl5k-3k.mjs";
import { r as useSuspenseQuery } from "../_libs/tanstack__react-query.mjs";
import { n as weeklyQuery, t as Route } from "./weekly-BQFpMbmN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/weekly-60LquloE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var DAYS = [
	"კვირა",
	"ორშაბათი",
	"სამშაბათი",
	"ოთხშაბათი",
	"ხუთშაბათი",
	"პარასკევი",
	"შაბათი"
];
function WeeklyPage() {
	const t = useT();
	const { lang } = useUiLang();
	const { israel } = Route.useSearch();
	const { data } = useSuspenseQuery(weeklyQuery(israel));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-5xl px-4 py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
				className: "font-display text-4xl font-bold tracking-tight md:text-5xl",
				children: [
					t("კვირის"),
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gold",
						children: t("თავი")
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-muted-foreground",
				children: t("ფარაშათ ჰაშავუა: ყოველ დღეს ერთი მონაკვეთი, რომ შაბათისთვის მთელი თავი წაკითხული გქონდეს.")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 flex flex-wrap gap-2",
				role: "group",
				"aria-label": t("კითხვის განრიგი"),
				children: [true, false].map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/weekly",
					search: { israel: v },
					resetScroll: false,
					"aria-current": v === israel ? "true" : void 0,
					className: cn("press rounded-full px-4 py-2 text-sm font-medium", v === israel ? "bg-gold text-primary-foreground shadow-glow" : "glass"),
					children: v ? t("ისრაელის განრიგი") : t("დიასპორის განრიგი")
				}, String(v)))
			}),
			data.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "mt-6 rounded-3xl glass p-5",
				children: t("კვირის თავი ახლა მიუწვდომელია. სცადე მოგვიანებით.")
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-6 rounded-3xl glass p-5 shadow-glow md:p-7",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs uppercase tracking-wide text-muted-foreground",
							children: t("ამ კვირის თავი")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							dir: "rtl",
							lang: "he",
							"data-testid": "weekly-name",
							className: "mt-1 font-read text-5xl font-semibold text-gold md:text-6xl",
							children: data.name.he
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-lg",
							dir: "ltr",
							lang: "en",
							children: [
								data.name.en,
								" · ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: data.ref
								})
							]
						}),
						lang !== "ka" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-muted-foreground",
							lang,
							dir: lang === "he" ? "rtl" : "ltr",
							children: lang === "he" ? data.description.he : data.description.en
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-xs text-muted-foreground",
							children: t("ტექსტის წყარო: Sefaria.")
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plan, { data }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientOnly, { fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-busy": "true",
					className: "mt-6 h-40 rounded-3xl glass"
				}) })
			] })
		]
	});
}
function Plan({ data }) {
	const t = useT();
	const navigate = useNavigate();
	const [today, setToday] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setToday((/* @__PURE__ */ new Date()).getDay());
	}, []);
	const open = (text, to) => {
		sendToReader(text);
		navigate({ to });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
			className: "flex items-center gap-2 font-display text-2xl font-semibold",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "h-6 w-6" }),
				" ",
				t("გეგმა შაბათამდე")
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "mt-3 grid gap-3 md:grid-cols-2",
			children: data.aliyot.map((a, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				"data-today": today === i,
				className: cn("rounded-3xl p-4", today === i ? "glass border-primary shadow-glow" : "glass"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "truncate font-semibold",
							children: [t(DAYS[i] ?? ""), today === i && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ms-2 rounded-full bg-gold px-2 py-0.5 text-xs text-primary-foreground",
								children: t("დღეს")
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "shrink-0 text-xs text-muted-foreground",
							children: [
								a.verses.length,
								" ",
								t("მუხლი")
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						dir: "ltr",
						className: "text-start text-xs text-muted-foreground",
						children: a.ref
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						dir: "rtl",
						lang: "he",
						className: "mt-2 line-clamp-2 font-read text-xl leading-relaxed",
						children: a.verses[0]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							className: "rounded-full bg-gold",
							onClick: () => open(a.verses.join("\n"), "/read"),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {}),
								" ",
								t("კითხვა თარგმანით")
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: "outline",
							className: "rounded-full",
							onClick: () => open(a.verses.slice(0, 6).join("\n"), "/coach"),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, {}),
								" ",
								t("ხმამაღლა კითხვა")
							]
						})]
					})
				]
			}, a.ref))
		})]
	});
}
//#endregion
export { WeeklyPage as component };
