import { C as ClientOnly, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { g as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { c as useT } from "./i18n-DpByRiPL.mjs";
import { D as ShieldCheck, Dn as ArrowRight, Rt as Eye, Tn as AudioLines, bn as BookOpenText, gn as Brain, r as WifiOff } from "../_libs/lucide-react.mjs";
import { t as Button } from "./button-Bw0yELZO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-dtHDITDh.js
var import_jsx_runtime = require_jsx_runtime();
var features = [
	{
		icon: Eye,
		title: "სიტყვა-სიტყვით",
		text: "აქტიური სიტყვის ქართული თარგმანი ჩნდება პირდაპირ მის ზემოთ და მიჰყვება კითხვას."
	},
	{
		icon: AudioLines,
		title: "აუდიო და ვიზუალური კითხვა",
		text: "ხმამაღალი კითხვა ან ავტომატური წინსვლა 0.5x–2x სიჩქარით, ხმის გარეშეც."
	},
	{
		icon: Brain,
		title: "სპეისდ რეპეტიცია",
		text: "შეინახე სიტყვები და გაიმეორე SM-2 მეთოდით, სწორ დროს."
	},
	{
		icon: WifiOff,
		title: "ოფლაინ ლექსიკონი",
		text: "ჩაშენებული ლექსიკონი და ქეში მუშაობს ინტერნეტის გარეშეც."
	},
	{
		icon: ShieldCheck,
		title: "გამჭვირვალე წყარო",
		text: "ყოველთვის ჩანს: ლექსიკონი თუ AI. თარგმანს არასოდეს ვიგონებთ."
	},
	{
		icon: BookOpenText,
		title: "עברית · ქართული · English",
		text: "RTL და LTR, ნიქუდი, შერეული ტექსტები — სწორად."
	}
];
function Index() {
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "relative overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,color-mix(in_oklab,var(--primary)_10%,transparent),transparent_58%)]" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "relative mx-auto grid max-w-6xl items-center gap-5 px-4 pt-5 pb-8 sm:gap-7 sm:px-6 sm:pt-8 sm:pb-12 md:grid-cols-2 md:gap-8 md:pt-14 md:pb-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10 min-w-0 text-center md:text-start",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-3 inline-flex max-w-full items-center gap-2 border-b border-primary/25 pb-1.5 text-xs font-medium tracking-wide text-muted-foreground sm:mb-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("עברית → ქართული · English → ქართული") })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "font-display text-[2rem] font-extrabold leading-[1.1] tracking-tight text-balance sm:text-5xl md:text-6xl",
							children: [
								t("კითხულობ —"),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-gold",
									children: t("გესმის.")
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mx-auto mt-3 max-w-lg text-[15px] leading-relaxed text-muted-foreground sm:mt-4 sm:text-lg md:mx-0",
							children: t("ჩასვი ებრაული, ინგლისური ან ქართული ტექსტი. LinguaVision თითოეული სიტყვის თარგმანს აჩვენებს მის ზემოთ, სანამ კითხულობ.")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:mt-7 sm:gap-3 md:justify-start",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								size: "lg",
								className: "min-h-11 rounded-xl bg-gold px-5 text-sm font-medium text-primary-foreground shadow-glow",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/read",
									children: [
										t("დაიწყე კითხვა"),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "shrink-0 rtl:-scale-x-100" })
									]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								size: "lg",
								variant: "outline",
								className: "min-h-11 rounded-xl px-5 text-sm font-medium",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/vocabulary",
									children: t("ჩემი ლექსიკონი")
								})
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative h-[290px] min-[390px]:h-[325px] w-full min-w-0 sm:h-[400px] md:h-[480px]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientOnly, { fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-full w-full rounded-3xl bg-card/30" }) })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				"aria-label": t("სწავლის პანელი"),
				className: "relative mx-auto max-w-6xl px-4 pb-10 sm:px-6 sm:pb-12",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientOnly, { fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-busy": "true",
					className: "h-64 rounded-3xl luxury-card opacity-60"
				}) })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "relative mx-auto max-w-6xl px-4 pb-10 sm:px-6 sm:pb-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-8 rounded-3xl luxury-card p-5 pt-7 sm:mb-10 sm:p-6 md:p-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-6 text-xs font-medium uppercase tracking-wider text-subtle",
						children: t("ასე გამოიყურება:")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						dir: "rtl",
						className: "text-center font-read text-3xl leading-[2.6] md:text-4xl",
						children: [
							"בְּרֵאשִׁית",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "relative inline-block rounded-lg bg-primary/18 px-1.5 ring-1 ring-primary/70",
								children: ["בָּרָא", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									dir: "ltr",
									className: "absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-primary px-2.5 py-0.5 font-sans text-sm font-semibold text-primary-foreground shadow-glow",
									children: t("შექმნა")
								})]
							}),
							" ",
							"אֱלֹהִים"
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
					children: features.map(({ icon: Icon, title, text }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "group rounded-2xl luxury-card p-6 transition-[border-color,transform] duration-150 hover:-translate-y-0.5 hover:border-primary/35",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mb-4 grid h-10 w-10 place-items-center rounded-xl border border-border bg-secondary text-primary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-lg font-semibold text-foreground",
								children: t(title)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm leading-relaxed text-muted-foreground",
								children: t(text)
							})
						]
					}, title))
				})]
			})
		]
	});
}
//#endregion
export { Index as component };
