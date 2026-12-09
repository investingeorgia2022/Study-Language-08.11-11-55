import { o as __toESM } from "../_runtime.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { g as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { c as useT, l as useUiLang } from "./i18n-DpByRiPL.mjs";
import { a as CLAIM_ORIGIN_LABEL_KEY, d as SELF_LEVEL_LABEL_KEY, i as CATEGORY_LABEL_KEY, m as SKILL_SHORT_KEY, n as ASSISTANCE_LABEL_KEY, o as CONFIDENCE_LABEL_KEY, p as SKILL_LABEL_KEY, r as BAND_LABEL_KEY } from "./passport-Dc3nveY2.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { Bt as ExternalLink, D as ShieldCheck, F as Scale, Lt as FileCheckCorner, Mt as Flag, O as ShieldAlert, Pt as FileText, d as TriangleAlert, en as CircleQuestionMark, fn as Calendar, in as CircleCheck, kt as Funnel, l as UserCheck, ot as MessageSquareQuote, wn as Award, xt as Info } from "../_libs/lucide-react.mjs";
import { t as Button } from "./button-Bw0yELZO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/PassportPortfolioView-BDl4_fmo.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TARGET_LANG_NAMES = {
	he: "עברית (ებრაული)",
	en: "English (ინგლისური)",
	ka: "ქართული"
};
function formatDate(ts, uiLang, t) {
	if (!ts) return t("ჯერ არ შეფასებულა");
	const locale = uiLang === "he" ? "he-IL" : uiLang === "en" ? "en-US" : "ka-GE";
	try {
		return new Intl.DateTimeFormat(locale, {
			year: "numeric",
			month: "short",
			day: "numeric"
		}).format(ts);
	} catch {
		return new Date(ts).toISOString().slice(0, 10);
	}
}
function bandBadgeClass(band) {
	switch (band) {
		case "proficient": return "border-verified/40 bg-verified/15 text-verified print:border-emerald-700 print:bg-emerald-50 print:text-emerald-900";
		case "functional": return "border-primary/40 bg-primary/15 text-primary print:border-amber-700 print:bg-amber-50 print:text-amber-900";
		case "developing": return "border-amber-500/40 bg-amber-500/15 text-amber-300 print:border-amber-600 print:bg-amber-50 print:text-amber-800";
		case "foundational": return "border-border bg-secondary text-foreground print:border-neutral-400 print:bg-neutral-100 print:text-neutral-900";
		default: return "border-border/80 bg-secondary/60 text-muted-foreground print:border-neutral-300 print:bg-neutral-50 print:text-neutral-600";
	}
}
function assistanceClass(level) {
	switch (level) {
		case "independent": return "border-verified/35 bg-verified/10 text-verified print:border-emerald-700 print:text-emerald-900";
		case "hints": return "border-amber-500/35 bg-amber-500/10 text-amber-300 print:border-amber-700 print:text-amber-900";
		case "ai_assisted": return "border-ai/35 bg-ai/10 text-ai print:border-blue-700 print:text-blue-900";
		case "peer_assisted": return "border-primary/35 bg-primary/10 text-primary print:border-neutral-500 print:text-neutral-900";
	}
}
function confidenceLabelClass(confidence) {
	switch (confidence) {
		case "high": return "text-verified print:text-emerald-800";
		case "moderate": return "text-primary print:text-amber-900";
		case "low": return "text-muted-foreground print:text-neutral-700";
		default: return "text-subtle print:text-neutral-500";
	}
}
function renderSourceLink(route, label) {
	switch (route) {
		case "/vocabulary": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/vocabulary",
			className: "inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline print:hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" })]
		});
		case "/practice": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/practice",
			className: "inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline print:hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" })]
		});
		case "/read": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/read",
			className: "inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline print:hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" })]
		});
		case "/lesson": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/lesson",
			className: "inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline print:hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" })]
		});
		case "/write": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/write",
			className: "inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline print:hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" })]
		});
		case "/coach": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/coach",
			className: "inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline print:hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" })]
		});
		case "/walk": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/walk",
			className: "inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline print:hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" })]
		});
		case "/teacher": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/teacher",
			className: "inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline print:hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" })]
		});
		case "/exchange": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/exchange",
			className: "inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline print:hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" })]
		});
		case "/missions": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/missions",
			className: "inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline print:hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" })]
		});
		case "/intelligence": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/intelligence",
			className: "inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline print:hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-3 w-3" })]
		});
		default: return null;
	}
}
function PassportPortfolioView({ snapshot, isOwner = false, isRecipientPreview = false, appealsBySourceKey, selectedSampleIds, onOpenAppeal, onCancelAppeal, onToggleSample }) {
	const t = useT();
	const { lang } = useUiLang();
	const [filterLang, setFilterLang] = (0, import_react.useState)("all");
	const [filterSkill, setFilterSkill] = (0, import_react.useState)("all");
	const [filterCategory, setFilterCategory] = (0, import_react.useState)("all");
	const filteredTimeline = (0, import_react.useMemo)(() => {
		return snapshot.evidenceTimeline.filter((item) => {
			if (filterLang !== "all" && item.language !== filterLang) return false;
			if (filterSkill !== "all" && item.skill !== filterSkill) return false;
			if (filterCategory !== "all" && item.category !== filterCategory) return false;
			return true;
		});
	}, [
		snapshot.evidenceTimeline,
		filterLang,
		filterSkill,
		filterCategory
	]);
	const availableCategories = (0, import_react.useMemo)(() => [...new Set(snapshot.evidenceTimeline.map((i) => i.category))], [snapshot.evidenceTimeline]);
	const initials = (snapshot.learner.displayName || "L").trim().slice(0, 2).toUpperCase();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		dir: lang === "he" ? "rtl" : "ltr",
		className: "space-y-8 print:space-y-6 print:text-black",
		children: [
			isRecipientPreview && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "status",
				className: "flex items-start gap-3 rounded-2xl border border-primary/40 bg-primary/10 p-4 text-sm text-foreground print:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "mt-0.5 h-4 w-4 shrink-0 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-semibold",
					children: t("მიმღების ზუსტი წინასწარი ხედი")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-0.5 text-xs text-muted-foreground",
					children: t("ზუსტად ამ გაფილტრულ ინფორმაციას იხილავს გაზიარებული ბმულის მიმღები — პირადი ჩატები, აუდიოჩანაწერები და დაუმტკიცებელი ნიმუშები დაფარულია.")
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl luxury-card p-6 sm:p-8 print:rounded-xl print:border print:border-neutral-300 print:bg-white print:p-5 print:shadow-none",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap items-start justify-between gap-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 items-start gap-4",
						children: [snapshot.learner.avatarUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: snapshot.learner.avatarUrl,
							alt: snapshot.learner.displayName || t("მოსწავლის ფოტო"),
							referrerPolicy: "no-referrer",
							className: "h-16 w-16 shrink-0 rounded-2xl border border-border object-cover print:border-neutral-300"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							"aria-hidden": true,
							className: "grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-primary/30 bg-primary/10 font-display text-xl font-bold text-primary print:border-neutral-300 print:bg-neutral-100 print:text-neutral-900",
							children: initials
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 space-y-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1.5 rounded-lg border border-primary/35 bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary print:border-neutral-400 print:bg-neutral-100 print:text-neutral-900",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCheckCorner, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("გადამოწმებული სწავლის პორტფოლიო") })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1 rounded-lg border border-border bg-secondary px-2.5 py-0.5 text-[11px] text-muted-foreground print:border-neutral-300 print:bg-white print:text-neutral-700",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("არ არის ოფიციალური სერტიფიკატი") })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl print:text-black",
									children: snapshot.learner.displayName || t("LinguaVision მოსწავლე")
								}),
								snapshot.learner.headline && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									dir: "auto",
									className: "text-sm text-muted-foreground print:text-neutral-700",
									children: snapshot.learner.headline
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs text-subtle print:text-neutral-600",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											t("სამიზნე ენები:"),
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
												className: "font-medium text-foreground print:text-black",
												children: snapshot.scope.targetLanguages.map((l) => TARGET_LANG_NAMES[l]).join(" · ")
											})
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 tabular-nums",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												t("ბოლო განახლება:"),
												" ",
												formatDate(snapshot.lastUpdatedAt, lang, t)
											] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "tabular-nums",
											children: [
												t("მეთოდოლოგია:"),
												" ",
												snapshot.methodologyVersion
											]
										})
									]
								})
							]
						})]
					})
				}), snapshot.userGoals.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 border-t border-border/70 pt-4 print:border-neutral-200",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold uppercase tracking-wider text-subtle print:text-neutral-600",
						children: t("მოსწავლის შემდეგი განვითარების მიზნები")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2 flex flex-wrap gap-2",
						children: snapshot.userGoals.map((goal, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							dir: "auto",
							className: "rounded-xl border border-border bg-secondary/60 px-3 py-1 text-xs text-foreground print:border-neutral-300 print:bg-neutral-50 print:text-black",
							children: goal
						}, idx))
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-label": t("მტკიცებულების წყაროების განცალკევება"),
				className: "grid gap-4 md:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl luxury-surface p-4 print:border print:border-neutral-300 print:bg-white",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary print:text-neutral-800",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scale, { className: "h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t(CLAIM_ORIGIN_LABEL_KEY.app_estimated) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm font-medium text-foreground print:text-black",
								children: snapshot.languageSections.length > 0 ? t("დაფუძნებულია {n} ჩანაწერზე", { n: snapshot.languageSections.reduce((s, l) => s + l.evidenceCount, 0) }) : t("შეჯამება ამ ბმულში დამალულია")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs leading-relaxed text-muted-foreground print:text-neutral-600",
								children: t("შეფასებულია აპლიკაციაში დაკვირვებული ცდებით, დაყოვნებული გახსენებითა და სცენარებით.")
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl luxury-surface p-4 print:border print:border-neutral-300 print:bg-white",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-foreground print:text-neutral-800",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "h-4 w-4 shrink-0 text-primary print:text-neutral-800" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t(CLAIM_ORIGIN_LABEL_KEY.self_reported) })]
						}), snapshot.selfReported ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm font-medium text-foreground print:text-black",
							children: t(SELF_LEVEL_LABEL_KEY[snapshot.selfReported.level])
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs leading-relaxed text-muted-foreground print:text-neutral-600",
							children: t("მოსწავლის პირადი შეფასება — არ გამოიყენება აპლიკაციის ქულის ასაწევად.")
						})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xs text-muted-foreground print:text-neutral-600",
							children: t("თვითშეფასება ამ გაზიარებულ ხედში ჩართული არ არის.")
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl luxury-surface p-4 print:border print:border-neutral-300 print:bg-white",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-subtle print:text-neutral-800",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t(CLAIM_ORIGIN_LABEL_KEY.externally_verified) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm font-medium text-foreground print:text-black",
								children: snapshot.externallyVerified.length > 0 ? `${snapshot.externallyVerified.length}` : t("გარე სერტიფიკატები არ არის")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs leading-relaxed text-muted-foreground print:text-neutral-600",
								children: t("აკრედიტებული გამოცდები ან გარე ორგანიზაციის დამოწმება ამ პასპორტში დამატებული არ არის.")
							})
						]
					})
				]
			}),
			snapshot.scope.includeSummary && snapshot.languageSections.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-label": t("ენების მიხედვით შესაძლებლობების შეჯამება"),
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap items-end justify-between gap-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-xl font-semibold tracking-tight sm:text-2xl print:text-black",
						children: t("ენების მიხედვით შესაძლებლობების შეჯამება")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted-foreground print:text-neutral-600",
						children: t("მხოლოდ სულ მცირე 3 შეფასებული ცდის მქონე უნარი იღებს დონის შეფასებას; წინააღმდეგ შემთხვევაში ნაჩვენებია „მტკიცებულება არასაკმარისია“.")
					})] })
				}), snapshot.languageSections.map((sec) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LanguageCapabilityCard, {
					section: sec,
					uiLang: lang,
					t
				}, sec.language))]
			}),
			snapshot.scope.includeSamples && snapshot.selectedSamples.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-label": t("შერჩეული ნამუშევრების ნიმუშები"),
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-xl font-semibold tracking-tight print:text-black",
					children: t("მოსწავლის მიერ ნებადართული ნიმუშები")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-3 sm:grid-cols-2",
					children: snapshot.selectedSamples.map((sample) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-2xl luxury-card p-4 print:border print:border-neutral-300 print:bg-white print:shadow-none",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 text-xs text-muted-foreground print:text-neutral-600",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-primary print:text-black",
									children: t(CATEGORY_LABEL_KEY[sample.category])
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "tabular-nums",
									children: formatDate(sample.date, lang, t)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								dir: "auto",
								className: "mt-1.5 text-sm font-medium text-foreground print:text-black",
								children: sample.taskContext
							}),
							sample.sampleExcerpt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
								dir: "auto",
								className: "mt-2.5 rounded-xl border border-border/70 bg-secondary/50 p-3 font-read text-sm leading-relaxed text-foreground print:border-neutral-200 print:bg-neutral-50 print:text-black",
								children: sample.sampleExcerpt
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 flex flex-wrap items-center gap-2 text-[11px] text-subtle print:text-neutral-600",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t(ASSISTANCE_LABEL_KEY[sample.assistanceLevel]) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t(sample.limitations) })
								]
							})
						]
					}, sample.sourceKey))
				})]
			}),
			snapshot.scope.includePeerFeedback && snapshot.peerFeedback.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-label": t("პარტნიორების უკუკავშირი"),
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-xl font-semibold tracking-tight print:text-black",
					children: t("ენის გაცვლის პარტნიორების უკუკავშირი")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-muted-foreground print:text-neutral-600",
					children: t("პარტნიორების მიერ დატოვებული არაოფიციალური შთაბეჭდილებები — არ შედის ავტომატურ შეფასებაში.")
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-3 sm:grid-cols-2",
					children: snapshot.peerFeedback.map((pf) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl luxury-surface p-4 print:border print:border-neutral-300 print:bg-white",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 font-semibold text-primary print:text-black",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquareQuote, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t(CLAIM_ORIGIN_LABEL_KEY.peer_reviewed) })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "tabular-nums text-subtle print:text-neutral-600",
									children: formatDate(pf.date, lang, t)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm font-medium text-foreground print:text-black",
								children: pf.resultSummary
							}),
							pf.sampleExcerpt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								dir: "auto",
								className: "mt-1.5 text-xs italic text-muted-foreground print:text-neutral-700",
								children: [
									"“",
									pf.sampleExcerpt,
									"”"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-[11px] text-subtle print:text-neutral-600",
								children: t(pf.limitations)
							})
						]
					}, pf.sourceKey))
				})]
			}),
			snapshot.scope.includeTimeline && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-label": t("მტკიცებულებების ქრონოლოგია"),
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-end justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-xl font-semibold tracking-tight sm:text-2xl print:text-black",
							children: t("დადასტურებული მტკიცებულებების ქრონოლოგია")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted-foreground print:text-neutral-600",
							children: t("თითოეული ჩანაწერი უჩვენებს დავალების კონტექსტს, მეთოდს, დახმარების დონეს, შეზღუდვებსა და რუბრიკის ვერსიას.")
						})] }), snapshot.excludedAppealsCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5 rounded-xl border border-amber-500/35 bg-amber-500/10 px-3 py-1 text-xs text-amber-300 print:border-neutral-400 print:bg-neutral-50 print:text-neutral-800",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("{n} ჩანაწერი გამორიცხულია აპელაციით", { n: snapshot.excludedAppealsCount }) })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2 rounded-2xl border border-border bg-secondary/40 p-3 print:hidden",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Funnel, { className: "h-4 w-4 text-subtle" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "sr-only",
								htmlFor: "passport-filter-lang",
								children: t("ენა")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								id: "passport-filter-lang",
								value: filterLang,
								onChange: (e) => setFilterLang(e.target.value),
								className: "rounded-xl border border-border bg-background px-2.5 py-1.5 text-xs text-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "all",
									children: t("ყველა ენა")
								}), snapshot.scope.targetLanguages.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: l,
									children: TARGET_LANG_NAMES[l]
								}, l))]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "sr-only",
								htmlFor: "passport-filter-skill",
								children: t("უნარი")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								id: "passport-filter-skill",
								value: filterSkill,
								onChange: (e) => setFilterSkill(e.target.value),
								className: "rounded-xl border border-border bg-background px-2.5 py-1.5 text-xs text-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "all",
									children: t("ყველა უნარი")
								}), [
									"vocabulary",
									"grammar",
									"reading",
									"listening",
									"writing",
									"speaking",
									"pronunciation",
									"pragmatic"
								].map((sk) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: sk,
									children: t(SKILL_SHORT_KEY[sk])
								}, sk))]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "sr-only",
								htmlFor: "passport-filter-cat",
								children: t("კატეგორია")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								id: "passport-filter-cat",
								value: filterCategory,
								onChange: (e) => setFilterCategory(e.target.value),
								className: "rounded-xl border border-border bg-background px-2.5 py-1.5 text-xs text-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "all",
									children: t("ყველა კატეგორია")
								}), availableCategories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: cat,
									children: t(CATEGORY_LABEL_KEY[cat])
								}, cat))]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "ms-auto text-xs tabular-nums text-subtle",
								children: [
									filteredTimeline.length,
									" ",
									t("ჩანაწერი")
								]
							})
						]
					}),
					filteredTimeline.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-2xl luxury-surface p-6 text-center text-sm text-muted-foreground print:border print:border-neutral-300 print:bg-white",
						children: t("ამ ფილტრით მტკიცებულების ჩანაწერები ჯერ არ არის.")
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "space-y-3",
						children: filteredTimeline.map((item) => {
							const appeal = appealsBySourceKey?.get(item.sourceKey);
							const isSelectedSample = selectedSampleIds?.has(item.sourceKey) ?? false;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "rounded-2xl luxury-card p-4 sm:p-5 print:break-inside-avoid print:rounded-xl print:border print:border-neutral-300 print:bg-white print:shadow-none",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-start justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 space-y-1.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-1.5 text-[11px]",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "rounded-md border border-primary/30 bg-primary/10 px-2 py-0.5 font-semibold text-primary print:border-neutral-400 print:bg-neutral-100 print:text-black",
														children: [
															t(SKILL_SHORT_KEY[item.skill]),
															" · ",
															item.language.toUpperCase()
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "rounded-md border border-border bg-secondary px-2 py-0.5 text-foreground print:border-neutral-300 print:bg-white print:text-neutral-800",
														children: t(CATEGORY_LABEL_KEY[item.category])
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: cn("rounded-md border px-2 py-0.5 font-medium", assistanceClass(item.assistanceLevel)),
														children: t(ASSISTANCE_LABEL_KEY[item.assistanceLevel])
													}),
													item.completionOnly && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "rounded-md border border-border/80 bg-secondary/70 px-2 py-0.5 text-muted-foreground print:border-neutral-300 print:text-neutral-700",
														children: t("მხოლოდ დასრულება — ქულის გარეშე")
													}),
													appeal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "rounded-md border border-amber-500/40 bg-amber-500/15 px-2 py-0.5 text-amber-300 print:border-amber-700 print:text-amber-900",
														children: t("გასაჩივრებულია")
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												dir: "auto",
												className: "font-display text-base font-semibold text-foreground print:text-black",
												children: item.taskContext
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-muted-foreground print:text-neutral-700",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-medium text-foreground print:text-black",
														children: t("შეფასების მეთოდი:")
													}),
													" ",
													t(item.assessmentMethod),
													" · ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-medium text-foreground print:text-black",
														children: t("შედეგი:")
													}),
													" ",
													item.resultSummary
												]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "shrink-0 text-end",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs tabular-nums text-subtle print:text-neutral-600",
											children: formatDate(item.date, lang, t)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: cn("mt-1 text-[11px] font-medium", confidenceLabelClass(item.confidence)),
											children: t(CONFIDENCE_LABEL_KEY[item.confidence])
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-2.5 text-[11px] text-subtle print:border-neutral-200 print:text-neutral-600",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 space-y-0.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium",
												children: t("შეზღუდვები:")
											}),
											" ",
											t(item.limitations)
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "tabular-nums",
											children: [
												t("რუბრიკა:"),
												" ",
												item.rubricVersion,
												item.modelVersion ? ` · ${t("მოდელი:")} ${item.modelVersion}` : "",
												` · ${t(CLAIM_ORIGIN_LABEL_KEY[item.claimOrigin])}`
											]
										})]
									}), isOwner && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2 print:hidden",
										children: [
											item.sourceRoute && renderSourceLink(item.sourceRoute, t("წყაროს ნახვა")),
											item.sampleEligible && onToggleSample && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												size: "sm",
												variant: isSelectedSample ? "secondary" : "outline",
												onClick: () => onToggleSample(item.sourceKey),
												className: "h-7 rounded-lg px-2.5 text-[11px]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isSelectedSample ? t("ნიმუშად დამატებულია") : t("ნიმუშად ჩართვა") })]
											}),
											appeal && onCancelAppeal ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "sm",
												variant: "ghost",
												onClick: () => onCancelAppeal(item.sourceKey),
												className: "h-7 rounded-lg px-2.5 text-[11px] text-amber-300",
												children: t("აპელაციის გაუქმება")
											}) : onOpenAppeal && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												size: "sm",
												variant: "ghost",
												onClick: () => onOpenAppeal(item),
												className: "h-7 rounded-lg px-2.5 text-[11px] text-muted-foreground hover:text-foreground",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("შედეგის გასაჩივრება") })]
											})
										]
									})]
								})]
							}, item.sourceKey);
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				"aria-label": t("მეთოდოლოგია და შეფასების საზღვრები"),
				className: "rounded-3xl border border-border bg-secondary/40 p-5 sm:p-6 print:break-inside-avoid print:rounded-xl print:border-neutral-300 print:bg-neutral-50",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "mt-0.5 h-5 w-5 shrink-0 text-primary print:text-neutral-800" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2 text-xs leading-relaxed text-muted-foreground print:text-neutral-700",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-sm font-semibold text-foreground print:text-black",
								children: t("მეთოდოლოგია, საიმედოობა და CEFR განმარტება")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t("თითოეული ენობრივი უნარი ფასდება მხოლოდ მინიმუმ 3 არსებითი, ქულიანი ცდის საფუძველზე. დამოუკიდებელი მცდელობა და დაყოვნებული გახსენება მეტ წონას ატარებს, ვიდრე მინიშნებით ან AI დახმარებით შესრულებული დავალება.") }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t("გაკვეთილის ან კითხვის უბრალო დასრულება, ტრანსკრიპტზე დაფუძნებული მეტყველება აკუსტიკური ანალიზის გარეშე და პარტნიორების უკუკავშირი არ ქმნის ცოდნის ოფიციალურ მტკიცებულებას.") }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium text-foreground print:text-black",
								children: t("მნიშვნელოვანი გაფრთხილება: ეს პასპორტი არ არის ოფიციალური CEFR სერტიფიკატი ან აკრედიტებული სახელმწიფო გამოცდა; მისიებში გამოყენებული A1–B2 აღნიშვნები მხოლოდ შიდა დავალების სირთულის ნიშნულებია.")
							})
						]
					})]
				})
			})
		]
	});
}
function LanguageCapabilityCard({ section, uiLang, t }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-3xl luxury-card p-5 sm:p-6 print:break-inside-avoid print:rounded-xl print:border print:border-neutral-300 print:bg-white print:shadow-none",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-4 print:border-neutral-200",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
					className: "font-display text-lg font-bold text-foreground print:text-black",
					children: TARGET_LANG_NAMES[section.language]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-0.5 text-xs text-muted-foreground print:text-neutral-600",
					children: t("{sub} შეფასებული ცდა · {total} ჩანაწერი სულ · ბოლო აქტივობა: {date}", {
						sub: section.substantiveCount,
						total: section.evidenceCount,
						date: formatDate(section.lastAssessedAt, uiLang, t)
					})
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-end",
					children: section.composite.available && section.composite.band ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-0.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: cn("inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold", bandBadgeClass(section.composite.band)),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t(BAND_LABEL_KEY[section.composite.band]) }),
								section.composite.score !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "tabular-nums",
									children: [
										"· ",
										section.composite.score,
										"/100"
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] text-subtle print:text-neutral-600",
							children: [
								t("აპლიკაციის შეფასება"),
								" (",
								section.composite.assessedSkillCount,
								"/",
								section.composite.totalSkillCount,
								" ",
								t("უნარი"),
								")"
							]
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1.5 rounded-lg border border-border bg-secondary/60 px-2.5 py-1 text-xs text-muted-foreground print:border-neutral-300 print:bg-neutral-50 print:text-neutral-700",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("საერთო შეფასებისთვის საჭიროა მინ. 2 შეფასებული უნარი") })]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
				children: section.skills.map((sk) => {
					const pct = sk.scoreEstimate ?? 0;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col justify-between gap-2.5 rounded-2xl border border-border/70 bg-background-alt/60 p-3.5 print:border-neutral-200 print:bg-neutral-50",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-start justify-between gap-1.5",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-xs font-semibold text-foreground print:text-black",
								children: t(SKILL_LABEL_KEY[sk.skill])
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("mt-1.5 inline-flex rounded-md border px-2 py-0.5 text-[10px] font-medium", bandBadgeClass(sk.band)),
							children: t(BAND_LABEL_KEY[sk.band])
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-baseline justify-between text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-display text-base font-bold tabular-nums text-foreground print:text-black",
										children: sk.scoreEstimate !== null ? `${sk.scoreEstimate}/100` : "—"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: cn("text-[10px]", confidenceLabelClass(sk.confidence)),
										children: t(CONFIDENCE_LABEL_KEY[sk.confidence])
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-1.5 overflow-hidden rounded-full bg-secondary print:bg-neutral-200",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: cn("h-full transition-[width] duration-300", sk.band === "proficient" ? "bg-verified print:bg-emerald-700" : sk.band === "functional" ? "bg-primary print:bg-amber-700" : sk.band === "developing" ? "bg-amber-400 print:bg-amber-600" : "bg-muted-foreground print:bg-neutral-500"),
										style: { width: `${sk.scoreEstimate !== null ? pct : 0}%` }
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[10px] tabular-nums text-subtle print:text-neutral-600",
									children: [
										sk.substantiveCount,
										" ",
										t("შეფასებული"),
										" · ",
										sk.evidenceCount,
										" ",
										t("სულ")
									]
								})
							]
						})]
					}, sk.skill);
				})
			}),
			section.nextGoals.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-wrap items-center gap-2 text-xs text-muted-foreground print:text-neutral-700",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-3.5 w-3.5 shrink-0 text-primary print:text-amber-800" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-medium text-foreground print:text-black",
						children: t("შემდეგი გასაძლიერებელი უნარები:")
					}),
					section.nextGoals.map((sk) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-lg border border-border bg-secondary/50 px-2 py-0.5 text-[11px] print:border-neutral-300 print:bg-white",
						children: t(SKILL_SHORT_KEY[sk] ?? sk)
					}, sk))
				]
			})
		]
	});
}
//#endregion
export { PassportPortfolioView as t };
