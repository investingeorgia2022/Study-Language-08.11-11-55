import { o as __toESM } from "../_runtime.mjs";
import { C as ClientOnly, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { g as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as useServerFn } from "./useServerFn-CrZF2pjq.mjs";
import { c as useT, l as useUiLang } from "./i18n-DpByRiPL.mjs";
import { j as useProgress } from "./missions-DGhkoEth.mjs";
import { D as dismissRecommendation, E as computeSkillProfile, F as mergeLearningEvents, I as recordLearningEvent, K as updateIntelligencePrefs, R as replaceIntelligenceState, T as computeRecommendations, V as restoreRecommendation, W as snoozeRecommendation, X as useLearningEvents, Y as useIntelligencePrefs, c as EVENT_KIND_LABEL_KEY, d as SELF_LEVEL_LABEL_KEY, f as SKILL_DIMENSIONS, g as TREND_LABEL_KEY, h as SOURCE_LABEL_KEY, l as GOAL_LABEL_KEY, m as SKILL_SHORT_KEY, o as CONFIDENCE_LABEL_KEY, p as SKILL_LABEL_KEY, r as BAND_LABEL_KEY, w as clearIntelligenceForProfile } from "./passport-Dc3nveY2.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { At as Footprints, B as RefreshCw, D as ShieldCheck, Dn as ArrowRight, Dt as GraduationCap, Et as Headphones, Gt as Download, Jt as Compass, L as RotateCcw, Lt as FileCheckCorner, Xt as Cloud, Y as PenLine, Zt as Clock, _t as Library, a as Volume2, an as CircleAlert, at as MessagesSquare, en as CircleQuestionMark, f as TrendingUp, gn as Brain, i as VolumeX, in as CircleCheck, kt as Funnel, m as Trash2, nt as Mic, p as TrendingDown, x as Sparkles, yn as BookOpen, zt as EyeOff } from "../_libs/lucide-react.mjs";
import { t as Button } from "./button-Bw0yELZO.mjs";
import { m as useActiveProfile } from "./profiles-CMjFNETm.mjs";
import { m as useMyVocab } from "./vocab-DSQQjjdV.mjs";
import { r as useAuth } from "./auth-Ji5LT-8T.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { i as syncLearningEvents, n as listCloudIntelligence, r as saveCloudIntelligencePrefs, t as deleteCloudIntelligence } from "./intelligence.functions-BlSM56uq.mjs";
import { C as useLifeLessons } from "./life-lesson-D2EF_sgf.mjs";
import { a as useSettings } from "./settings-CaKnb7jx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/intelligence-BxdpCOGP.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SKILL_ICONS = {
	vocabulary: Library,
	grammar: Sparkles,
	reading: BookOpen,
	listening: Headphones,
	writing: PenLine,
	speaking: Mic,
	pronunciation: Volume2,
	pragmatic: MessagesSquare
};
var TARGET_LANG_LABEL = {
	he: "עברית",
	en: "English",
	ka: "ქართული"
};
var SELF_LEVELS = [
	"unset",
	"beginner",
	"elementary",
	"intermediate",
	"advanced"
];
var GOALS = [
	"general",
	"everyday_life",
	"reading_texts",
	"conversation",
	"heritage_study"
];
var TIME_OPTIONS = [
	5,
	10,
	15,
	20,
	30,
	45
];
var REC_TITLE_KEY = {
	review_vocab_due: "ლექსიკონის გამეორება (SM-2)",
	practice_cloze_transfer: "კონტექსტური გამოტოვებული სიტყვები",
	practice_scramble_recall: "სიტყვის აწყობა და აქტიური გახსენება",
	reading_with_check: "კითხვა და თარგმანის შემოწმება",
	life_lesson_transfer: "რეალური მასალის გაკვეთილი და ქვიზი",
	writing_practice: "წერისა და ასოების მოხაზვის პრაქტიკა",
	listening_walk: "აუდიო გასეირნება (მოსმენა და პასუხი)",
	speaking_coach: "ხმამაღლა კითხვის მწვრთნელი",
	pragmatic_tutor: "პრაქტიკული დიალოგი AI მასწავლებელთან",
	grammar_roots: "ებრაული ფესვებისა და სტრუქტურის ანალიზი"
};
function bandStyle(band) {
	switch (band) {
		case "proficient": return {
			badge: "border-verified/40 bg-verified/15 text-verified",
			bar: "bg-verified",
			icon: CircleCheck
		};
		case "functional": return {
			badge: "border-primary/40 bg-primary/15 text-primary",
			bar: "bg-primary",
			icon: TrendingUp
		};
		case "developing": return {
			badge: "border-amber-500/40 bg-amber-500/15 text-amber-300",
			bar: "bg-amber-400",
			icon: Compass
		};
		case "foundational": return {
			badge: "border-border bg-secondary text-foreground",
			bar: "bg-muted-foreground",
			icon: CircleAlert
		};
		default: return {
			badge: "border-border/80 bg-secondary/60 text-muted-foreground",
			bar: "bg-border",
			icon: CircleQuestionMark
		};
	}
}
function confidenceTone(c) {
	switch (c) {
		case "high": return "text-verified";
		case "moderate": return "text-primary";
		case "low": return "text-muted-foreground";
		default: return "text-subtle";
	}
}
function formatDateShort(ts, lang, t) {
	if (!ts) return t("ჯერ არ შეფასებულა");
	const locale = lang === "he" ? "he-IL" : lang === "en" ? "en-US" : "ka-GE";
	try {
		return new Intl.DateTimeFormat(locale, {
			month: "short",
			day: "numeric"
		}).format(ts);
	} catch {
		return new Date(ts).toISOString().slice(0, 10);
	}
}
function formatDateTime(ts, lang) {
	const locale = lang === "he" ? "he-IL" : lang === "en" ? "en-US" : "ka-GE";
	try {
		return new Intl.DateTimeFormat(locale, {
			month: "short",
			day: "numeric",
			hour: "2-digit",
			minute: "2-digit"
		}).format(ts);
	} catch {
		return new Date(ts).toISOString().slice(0, 16).replace("T", " ");
	}
}
function formatReason(reason, t) {
	const vars = reason.vars ? { ...reason.vars } : void 0;
	if (vars && typeof vars["skill"] === "string") vars["skill"] = t(vars["skill"]);
	if (vars && typeof vars["goal"] === "string") vars["goal"] = t(vars["goal"]);
	switch (reason.key) {
		case "reason_overdue_reviews": return t("დაგროვდა {n} ვადაგადაცილებული სიტყვა", vars);
		case "reason_due_today": return t("დღეს გასამეორებელია {n} სიტყვა", vars);
		case "reason_forgetting_risk": return t("დავიწყების რისკი მაღალია — დროა გამეორებისთვის", vars);
		case "reason_weak_skill": return t("„{skill}“ საჭიროებს დამატებით გამყარებას", vars);
		case "reason_insufficient_skill": return t("„{skill}“ ჯერ ნაკლებად არის შეფასებული", vars);
		case "reason_recent_errors": return t("ბოლო {n} შეცდომა დაფიქსირდა უნარში: {skill}", vars);
		case "reason_goal_match": return t("შეესაბამება შენს მიზანს: {goal}", vars);
		case "reason_fits_time": return t("ჯდება შენს დროში (~{min} წთ)", vars);
		case "reason_variety_switch": return t("მრავალფეროვნებისთვის — სცადე სხვა ტიპის სავარჯიშო", vars);
		case "reason_prerequisite_vocab": return t("პირველ რიგში სასურველია საბაზისო სიტყვების გამეორებაც", vars);
	}
}
function formatWhyChanged(why, t) {
	const deltaStr = why.delta > 0 ? `+${why.delta}` : String(why.delta);
	switch (why.key) {
		case "no_evidence": return t("ამ უნარში შეფასებული ცდები ჯერ არ დაფიქსირებულა.");
		case "no_acoustic": return t("გამოთქმის აკუსტიკური შეფასება მიუწვდომელია — ტექსტური ტრანსკრიპტით ქულა არ ითვლება.");
		case "completion_only": return t("მხოლოდ გაკვეთილის ან კითხვის დასრულება დაფიქსირდა; ცოდნის შესაფასებლად საჭიროა შემოწმებული ცდები.");
		case "need_more_samples": return t("დაგროვდა {n} შეფასებული ცდა; საიმედო შეფასებისთვის საჭიროა მინიმუმ 3 ცდა.", { n: why.sampleCount });
		case "up_delayed_recall": return t("შეფასება გაიზარდა ({delta} ქულა) დაყოვნებულ გახსენებაში ნაჩვენები შედეგით.", { delta: deltaStr });
		case "up_transfer": return t("შეფასება გაიზარდა ({delta} ქულა) ახალ კონტექსტში წარმატებული გამოყენებით.", { delta: deltaStr });
		case "up_practice": return t("ბოლო {n} ცდაში შედეგი გაუმჯობესდა ({delta} ქულა).", {
			n: why.sampleCount,
			delta: deltaStr
		});
		case "down_scaffolding": return t("შეფასება შემცირდა ({delta} ქულა) — ბოლო ცდებში ხშირი იყო მინიშნება ან AI დახმარება.", { delta: deltaStr });
		case "down_errors": return t("შეფასება შემცირდა ({delta} ქულა) ბოლო {n} ცდაში დაფიქსირებული შეცდომების გამო.", {
			delta: deltaStr,
			n: why.sampleCount
		});
		case "steady_evidence": return t("სტაბილური შედეგი {n} დამოუკიდებელი შეფასების საფუძველზე.", { n: why.sampleCount });
	}
}
function translateDynamicInsight(text, t) {
	const sampleMatch = /^დაგროვდა (\d+) შეფასებული ცდა;/.exec(text);
	if (sampleMatch) return t("დაგროვდა {n} შეფასებული ცდა; საიმედო შეფასებისთვის საჭიროა მინიმუმ 3 ცდა.", { n: Number(sampleMatch[1]) });
	const transferMatch = /^დაყოვნებული გახსენება\/გადატანა \((\d+)\)$/.exec(text);
	if (transferMatch) return `${t("დაყოვნებული გახსენება/გადატანა")} (${transferMatch[1]})`;
	return t(text);
}
function ActionRouteLink({ rec, className, children }) {
	if (rec.to === "/practice") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/practice",
		search: { tab: rec.search?.["tab"] ?? "quiz" },
		className,
		children
	});
	if (rec.to === "/vocabulary") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/vocabulary",
		className,
		children
	});
	if (rec.to === "/read") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/read",
		className,
		children
	});
	if (rec.to === "/lesson") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/lesson",
		className,
		children
	});
	if (rec.to === "/write") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/write",
		className,
		children
	});
	if (rec.to === "/walk") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/walk",
		className,
		children
	});
	if (rec.to === "/coach") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/coach",
		className,
		children
	});
	if (rec.to === "/teacher") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/teacher",
		className,
		children
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/practice",
		search: { tab: "quiz" },
		className,
		children
	});
}
function IntelligencePage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientOnly, { fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "mx-auto max-w-6xl px-4 py-8 lg:px-8",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-64 animate-pulse rounded-3xl luxury-card opacity-60",
			"aria-busy": "true"
		})
	}) });
}
function IntelligenceWorkspace() {
	const t = useT();
	const { lang } = useUiLang();
	const auth = useAuth();
	const profile = useActiveProfile();
	const settings = useSettings();
	const progress = useProgress(profile.id);
	const vocab = useMyVocab(profile.id);
	const lessons = useLifeLessons(profile.id);
	const events = useLearningEvents(profile.id);
	const prefs = useIntelligencePrefs(profile.id, profile.dailyGoalMin);
	const runSyncEvents = useServerFn(syncLearningEvents);
	const runSavePrefs = useServerFn(saveCloudIntelligencePrefs);
	const runListCloud = useServerFn(listCloudIntelligence);
	const runDeleteCloud = useServerFn(deleteCloudIntelligence);
	const [selectedSkill, setSelectedSkill] = (0, import_react.useState)(null);
	const [filterSkill, setFilterSkill] = (0, import_react.useState)("all");
	const [filterDays, setFilterDays] = (0, import_react.useState)("30");
	const [filterSource, setFilterSource] = (0, import_react.useState)("all");
	const [showHiddenDrawer, setShowHiddenDrawer] = (0, import_react.useState)(false);
	const [confirmClear, setConfirmClear] = (0, import_react.useState)(false);
	const [syncing, setSyncing] = (0, import_react.useState)(false);
	const pulledForUser = (0, import_react.useRef)(null);
	const summary = (0, import_react.useMemo)(() => computeSkillProfile({
		profile,
		events,
		vocab,
		lessons,
		progress
	}), [
		profile,
		events,
		vocab,
		lessons,
		progress
	]);
	const recommendations = (0, import_react.useMemo)(() => computeRecommendations({
		profile,
		prefs,
		skills: summary.skills,
		events,
		reviewQueue: summary.reviewQueue,
		lessons,
		aiConsent: settings.aiConsent
	}), [
		profile,
		prefs,
		summary.skills,
		events,
		summary.reviewQueue,
		lessons,
		settings.aiConsent
	]);
	(0, import_react.useEffect)(() => {
		if (!auth.user || pulledForUser.current === auth.user.id) return;
		pulledForUser.current = auth.user.id;
		(async () => {
			try {
				const cloud = await runListCloud({ data: { profileId: profile.id } });
				if (cloud.events.length > 0) {
					const merged = mergeLearningEvents(events, cloud.events);
					replaceIntelligenceState(merged);
				}
				const cloudPref = cloud.prefs[profile.id];
				if (cloudPref && prefs.selfReportedUpdatedAt === null && cloudPref.selfReportedUpdatedAt !== null) updateIntelligencePrefs(profile.id, cloudPref);
			} catch {}
		})();
	}, [auth.user, profile.id]);
	const persistPrefs = (patch) => {
		const updated = updateIntelligencePrefs(profile.id, patch);
		if (auth.user) runSavePrefs({ data: updated }).catch(() => {});
		return updated;
	};
	const handleSyncNow = async () => {
		if (!auth.user) return;
		setSyncing(true);
		try {
			const cloud = await runListCloud({ data: { profileId: profile.id } });
			const merged = mergeLearningEvents(events, cloud.events);
			replaceIntelligenceState(merged);
			const localOnly = merged.slice(0, 200);
			if (localOnly.length > 0) await runSyncEvents({ data: { events: localOnly } });
			await runSavePrefs({ data: prefs });
			toast.success(t("ღრუბლოვანი სინქრონიზაცია დასრულდა"));
		} catch {
			toast.error(t("სინქრონიზაცია ვერ მოხერხდა"));
		} finally {
			setSyncing(false);
		}
	};
	const handleExport = () => {
		const payload = {
			exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
			profile: {
				id: profile.id,
				name: profile.name,
				targetLang: settings.target
			},
			preferences: prefs,
			skillSummary: summary,
			recommendations,
			events
		};
		const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `linguavision-intelligence-${profile.id}-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`;
		a.click();
		URL.revokeObjectURL(url);
		toast.success(t("ანგარიში ჩამოიტვირთა"));
	};
	const handleClearProfile = async () => {
		clearIntelligenceForProfile(profile.id);
		setConfirmClear(false);
		if (auth.user) try {
			await runDeleteCloud({ data: { profileId: profile.id } });
		} catch {}
		toast.success(t("ინტელექტის მონაცემები გასუფთავდა"));
	};
	const handleSelfLevelChange = (nextLevel) => {
		persistPrefs({
			selfReportedLevel: nextLevel,
			selfReportedUpdatedAt: Date.now()
		});
		recordLearningEvent({
			profileId: profile.id,
			targetLang: settings.target,
			skill: "pragmatic",
			eventKind: "self_report",
			source: "self_report",
			score: null,
			passed: null,
			conditions: {},
			summary: `${t("თვითშეფასებული დონე")}: ${t(SELF_LEVEL_LABEL_KEY[nextLevel])}`
		});
		toast.success(t("თვითშეფასება შენახულია"));
	};
	const toggleFocusSkill = (skill) => {
		const next = prefs.focusSkills.includes(skill) ? prefs.focusSkills.filter((s) => s !== skill) : [...prefs.focusSkills, skill].slice(0, 4);
		persistPrefs({ focusSkills: next });
	};
	const activeHiddenIds = (0, import_react.useMemo)(() => {
		const now = Date.now();
		const set = new Set(prefs.dismissedRecs);
		for (const [id, until] of Object.entries(prefs.snoozedRecs)) if (until > now) set.add(id);
		return [...set];
	}, [prefs.dismissedRecs, prefs.snoozedRecs]);
	const filteredEvents = (0, import_react.useMemo)(() => {
		const cutoff = filterDays === "all" ? 0 : Date.now() - Number(filterDays) * 864e5;
		return events.filter((ev) => {
			if (filterSkill !== "all" && ev.skill !== filterSkill) return false;
			if (filterSource !== "all" && ev.source !== filterSource) return false;
			if (cutoff > 0 && ev.timestamp < cutoff) return false;
			return true;
		});
	}, [
		events,
		filterSkill,
		filterDays,
		filterSource
	]);
	const availableSources = (0, import_react.useMemo)(() => {
		return [...new Set(events.map((e) => e.source))];
	}, [events]);
	const topRec = recommendations[0] ?? null;
	const secondaryRecs = recommendations.slice(1, 4);
	const inspectedSkill = (0, import_react.useMemo)(() => selectedSkill ? summary.skills.find((s) => s.skill === selectedSkill) ?? null : null, [selectedSkill, summary.skills]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		dir: lang === "he" ? "rtl" : "ltr",
		className: "mx-auto max-w-6xl space-y-8 px-4 py-6 pb-24 sm:px-6 lg:px-8 lg:py-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex flex-wrap items-end justify-between gap-4 border-b border-border/70 pb-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-2 rounded-xl border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-medium text-primary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brain, { className: "h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("პერსონალური ენობრივი ინტელექტი") })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl",
							children: t("ჩემი ენის ინტელექტი")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "max-w-2xl text-sm leading-relaxed text-muted-foreground",
							children: [
								t(profile.name),
								" · ",
								TARGET_LANG_LABEL[settings.target],
								" ·",
								" ",
								t("შეფასება ეფუძნება მხოლოდ დაკვირვებულ ცდებსა და დაყოვნებულ გახსენებას.")
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "sm",
							variant: "outline",
							className: "min-h-10 rounded-xl",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/passport",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCheckCorner, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("ენის პასპორტი") })]
							})
						}),
						auth.user && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: "outline",
							disabled: syncing,
							onClick: () => void handleSyncNow(),
							className: "min-h-10 rounded-xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cloud, { className: cn("h-4 w-4 text-primary", syncing && "animate-pulse") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("სინქრონიზაცია") })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: "outline",
							onClick: handleExport,
							className: "min-h-10 rounded-xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("ექსპორტი") })]
						}),
						confirmClear ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5 rounded-xl border border-destructive/40 bg-destructive/10 px-2.5 py-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-destructive",
									children: t("ნამდვილად წავშალოთ?")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "destructive",
									className: "h-7 rounded-lg px-2.5 text-xs",
									onClick: () => void handleClearProfile(),
									children: t("დიახ")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "ghost",
									className: "h-7 rounded-lg px-2 text-xs",
									onClick: () => setConfirmClear(false),
									children: t("არა")
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: "ghost",
							onClick: () => setConfirmClear(true),
							className: "min-h-10 rounded-xl text-muted-foreground hover:text-destructive",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("გასუფთავება") })]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-label": t("შემდეგი საუკეთესო ნაბიჯი"),
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl font-semibold tracking-tight sm:text-2xl",
							children: t("შემდეგი საუკეთესო ნაბიჯი")
						}), activeHiddenIds.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: "ghost",
							onClick: () => setShowHiddenDrawer((v) => !v),
							className: "rounded-xl text-xs text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								t("დამალული და გადადებული"),
								" (",
								activeHiddenIds.length,
								")"
							] })]
						})]
					}),
					showHiddenDrawer && activeHiddenIds.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-border bg-secondary/40 p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-2.5 text-xs font-medium text-muted-foreground",
							children: t("შეგიძლია აღადგინო დამალული ან გადადებული რეკომენდაციები:")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: activeHiddenIds.map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "outline",
								onClick: () => {
									restoreRecommendation(profile.id, id);
									toast.success(t("რეკომენდაცია აღდგა"));
								},
								className: "h-8 rounded-xl text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t(REC_TITLE_KEY[id]) })]
							}, id))
						})]
					}),
					topRec ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "flex flex-col justify-between gap-5 rounded-3xl luxury-card p-6 shadow-glow",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1.5 rounded-lg border border-primary/40 bg-primary/15 px-2.5 py-1 font-medium text-primary",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }), t(SKILL_SHORT_KEY[topRec.skill])]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 rounded-lg border border-border bg-secondary px-2.5 py-1 text-muted-foreground tabular-nums",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3 w-3" }),
												"~",
												topRec.estMin,
												" ",
												t("წთ")
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-2xl font-bold leading-snug text-foreground",
										children: t(topRec.titleKey)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl border border-border/80 bg-secondary/45 p-3.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-semibold uppercase tracking-wider text-primary",
												children: t("რეკომენდებულია, რადგან:")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
												className: "mt-1.5 space-y-1 text-sm text-foreground",
												children: topRec.reasons.map((r, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
													className: "flex items-start gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mt-0.5 h-4 w-4 shrink-0 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatReason(r, t) })]
												}, idx))
											}),
											topRec.prerequisitesNoteKey && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-2 text-xs text-muted-foreground",
												children: t(topRec.prerequisitesNoteKey)
											})
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-3 pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ActionRouteLink, {
									rec: topRec,
									className: "press inline-flex min-h-11 items-center gap-2 rounded-xl bg-gold px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t(topRec.actionLabelKey) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4 rtl:-scale-x-100" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "sm",
										variant: "ghost",
										onClick: () => {
											snoozeRecommendation(profile.id, topRec.id, 24);
											toast.success(t("გადაიდო 24 საათით"));
										},
										className: "h-9 rounded-xl text-xs text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("გადადება (24 სთ)") })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "sm",
										variant: "ghost",
										onClick: () => {
											dismissRecommendation(profile.id, topRec.id);
											toast.success(t("რეკომენდაცია დაიმალა"));
										},
										className: "h-9 rounded-xl text-xs text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("დამალვა") })]
									})]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium uppercase tracking-wider text-subtle",
								children: t("ალტერნატიული ნაბიჯები")
							}), secondaryRecs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-2xl luxury-surface p-4 text-sm text-muted-foreground",
								children: t("სხვა აქტივობებისთვის შეცვალე მიზანი ან დროის ბიუჯეტი ქვემოთ.")
							}) : secondaryRecs.map((rec) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col justify-between gap-2.5 rounded-2xl luxury-surface p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 text-[11px] text-muted-foreground",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-medium text-primary",
														children: t(SKILL_SHORT_KEY[rec.skill])
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "tabular-nums",
														children: [
															"~",
															rec.estMin,
															" ",
															t("წთ")
														]
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-1 font-display text-sm font-semibold text-foreground",
												children: t(rec.titleKey)
											}),
											rec.reasons[0] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-1 text-xs text-muted-foreground",
												children: formatReason(rec.reasons[0], t)
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "icon",
										variant: "ghost",
										"aria-label": t("დამალვა"),
										onClick: () => dismissRecommendation(profile.id, rec.id),
										className: "h-8 w-8 shrink-0 rounded-lg text-muted-foreground",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-3.5 w-3.5" })
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-center justify-between pt-1",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ActionRouteLink, {
										rec,
										className: "inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t(rec.actionLabelKey) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5 rtl:-scale-x-100" })]
									})
								})]
							}, rec.id))]
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-3xl luxury-card p-6 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: t("ყველა რეკომენდაცია დროებით დამალულია.")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: "outline",
							onClick: () => persistPrefs({
								dismissedRecs: [],
								snoozedRecs: {}
							}),
							className: "mt-3 rounded-xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("ყველას აღდგენა") })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-secondary/35 px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold",
								children: t("რეალისტური სიტუაციების სცენარები")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: t("გამოსცადე უნარები ყოველდღიურ, სამგზავრო და სასწავლო სიმულაციებში.")
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "sm",
							variant: "outline",
							className: "min-h-10 rounded-full",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/missions",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("მისიების გახსნა") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5 rtl:-scale-x-100" })]
							})
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-label": t("8 ენობრივი უნარის რუკა"),
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-end justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-xl font-semibold tracking-tight sm:text-2xl",
							children: t("8 ენობრივი უნარის რუკა")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: t("თითოეული უნარი ფასდება ცალკე — დასრულება ან ტექსტის ნახვა არ ნიშნავს ცოდნის დადასტურებას.")
						})] }), selectedSkill && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: "ghost",
							onClick: () => setSelectedSkill(null),
							className: "rounded-xl text-xs",
							children: t("დეტალის დახურვა")
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4",
						children: summary.skills.map((sk) => {
							const Icon = SKILL_ICONS[sk.skill];
							const style = bandStyle(sk.band);
							const BandIcon = style.icon;
							const isSelected = selectedSkill === sk.skill;
							const pct = sk.scoreEstimate ?? 0;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-expanded": isSelected,
								onClick: () => setSelectedSkill(isSelected ? null : sk.skill),
								className: cn("flex flex-col justify-between gap-3 rounded-2xl luxury-card p-4 text-start transition-colors hover:border-primary/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary", isSelected && "border-primary/70 ring-1 ring-primary/50"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-border bg-secondary text-primary",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: cn("inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-[11px] font-medium", style.badge),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BandIcon, { className: "h-3 w-3 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t(BAND_LABEL_KEY[sk.band]) })]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display text-sm font-semibold text-foreground",
										children: t(SKILL_LABEL_KEY[sk.skill])
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: cn("mt-0.5 text-[11px]", confidenceTone(sk.confidence)),
										children: t(CONFIDENCE_LABEL_KEY[sk.confidence])
									})] })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-baseline justify-between gap-2 text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-display text-lg font-bold tabular-nums text-foreground",
												children: sk.scoreEstimate !== null ? `${sk.scoreEstimate}/100` : "—"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex items-center gap-1 text-[11px] text-muted-foreground",
												children: [
													sk.trend === "improving" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "h-3 w-3 text-verified" }),
													sk.trend === "declining" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingDown, { className: "h-3 w-3 text-destructive" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t(TREND_LABEL_KEY[sk.trend]) })
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-1.5 overflow-hidden rounded-full bg-secondary",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: cn("h-full transition-[width] duration-300", style.bar),
												style: { width: `${sk.scoreEstimate !== null ? pct : 0}%` }
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between text-[11px] text-subtle",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "tabular-nums",
												children: [
													sk.substantiveCount,
													" ",
													t("შეფასებული"),
													" · ",
													sk.evidenceCount,
													" ",
													t("სულ")
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatDateShort(sk.lastAssessedAt, lang, t) })]
										})
									]
								})]
							}, sk.skill);
						})
					}),
					inspectedSkill && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						role: "region",
						"aria-live": "polite",
						"aria-label": t(SKILL_LABEL_KEY[inspectedSkill.skill]),
						className: "rounded-3xl luxury-card border-primary/40 p-5 sm:p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-start justify-between gap-4 border-b border-border/70 pb-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-medium uppercase tracking-wider text-primary",
										children: t("მტკიცებულების დეტალური ანალიზი")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-1 font-display text-xl font-bold text-foreground",
										children: t(SKILL_LABEL_KEY[inspectedSkill.skill])
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm text-muted-foreground",
										children: formatWhyChanged(inspectedSkill.whyChanged, t)
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ActionRouteLink, {
									rec: recommendations.find((r) => r.skill === inspectedSkill.skill) ?? {
										id: inspectedSkill.nextActivityId,
										skill: inspectedSkill.skill,
										to: inspectedSkill.skill === "vocabulary" ? "/vocabulary" : inspectedSkill.skill === "reading" ? "/read" : inspectedSkill.skill === "listening" ? "/walk" : inspectedSkill.skill === "writing" ? "/write" : inspectedSkill.skill === "speaking" || inspectedSkill.skill === "pronunciation" ? "/coach" : inspectedSkill.skill === "pragmatic" ? "/teacher" : "/practice",
										titleKey: "",
										actionLabelKey: "ვარჯიშის გახსნა",
										estMin: 6,
										priorityScore: 0,
										reasons: []
									},
									className: "press inline-flex min-h-10 items-center gap-2 rounded-xl bg-gold px-4 py-2 text-xs font-semibold text-primary-foreground shadow-glow",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("ამ უნარზე ვარჯიში") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5 rtl:-scale-x-100" })]
								})]
							}),
							inspectedSkill.unavailableReason === "no_acoustic_analysis" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex items-start gap-2.5 rounded-2xl border border-border bg-secondary/60 p-3.5 text-sm text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "mt-0.5 h-4 w-4 shrink-0 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t("გამოთქმის აკუსტიკური ანალიზი არ არის ხელმისაწვდომი: მიკროფონის სავარჯიშო ამოწმებს მხოლოდ ამოცნობილ ტექსტს (ტრანსკრიპტს) და არ ზომავს ფონეტიკურ სიზუსტეს.") })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl luxury-surface p-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-semibold uppercase tracking-wider text-verified",
											children: t("ძლიერი მხარეები")
										}), inspectedSkill.strengths.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "mt-2 space-y-1.5 text-sm text-foreground",
											children: inspectedSkill.strengths.map((st, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["• ", translateDynamicInsight(st, t)] }, idx))
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-xs text-muted-foreground",
											children: t("ჯერ საკმარისი წარმატებული ცდები არ დაგროვდა.")
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl luxury-surface p-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-semibold uppercase tracking-wider text-primary",
											children: t("გასაძლიერებელი მიმართულება")
										}), inspectedSkill.gaps.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "mt-2 space-y-1.5 text-sm text-foreground",
											children: inspectedSkill.gaps.map((gp, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["• ", translateDynamicInsight(gp, t)] }, idx))
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-xs text-muted-foreground",
											children: t("მკვეთრი ხარვეზი ამ ეტაპზე არ ფიქსირდება.")
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-2xl luxury-surface p-4 sm:col-span-2 lg:col-span-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-semibold uppercase tracking-wider text-subtle",
												children: t("მტკიცებულების წყაროები")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "mt-2 flex flex-wrap gap-1.5",
												children: inspectedSkill.evidenceTypes.length > 0 ? inspectedSkill.evidenceTypes.map((et) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "rounded-lg border border-border bg-secondary px-2 py-0.5 text-[11px] text-foreground",
													children: t(EVENT_KIND_LABEL_KEY[et])
												}, et)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-xs text-muted-foreground",
													children: t("მონაცემი არ არის")
												})
											}),
											inspectedSkill.sources.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "mt-2 flex flex-wrap gap-1.5",
												children: inspectedSkill.sources.map((src) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "rounded-lg border border-primary/25 bg-primary/10 px-2 py-0.5 text-[11px] text-primary",
													children: t(SOURCE_LABEL_KEY[src])
												}, src))
											})
										]
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-4 rounded-2xl luxury-surface px-5 py-4 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium uppercase tracking-wider text-subtle",
								children: t("მეორადი შეჯამებული ინდიკატორი")
							}), summary.composite.available && summary.composite.band ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: t(BAND_LABEL_KEY[summary.composite.band]) }),
									" ·",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "tabular-nums",
										children: [summary.composite.score, "/100"]
									}),
									" ·",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-muted-foreground",
										children: [
											t(CONFIDENCE_LABEL_KEY[summary.composite.averageConfidence]),
											" (",
											summary.composite.assessedSkillCount,
											"/",
											summary.composite.totalSkillCount,
											" ",
											t("უნარი"),
											")"
										]
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-muted-foreground",
								children: t("საერთო ინდიკატორისთვის საჭიროა მინიმუმ 2 შეფასებული უნარი (ამჟამად {n}/8).", { n: summary.composite.assessedSkillCount })
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: t("ეს არ არის ოფიციალური CEFR სერტიფიკატი — სრულ სურათს 8-ვე უნარი ცალ-ცალკე აჩვენებს.")
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-label": t("დაყოვნებული დამახსოვრება და გამეორება"),
				className: "grid gap-5 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl luxury-card p-5 sm:p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-lg font-semibold text-foreground sm:text-xl",
							children: t("დაყოვნებული დამახსოვრება (დაკვირვებული)")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: t("ითვლება მხოლოდ 1+ დღის შემდეგ რეალურად შესრულებული გამეორებებიდან — პროგნოზის გარეშე.")
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footprints, { className: "h-5 w-5 shrink-0 text-primary" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-5 space-y-3.5",
						children: summary.delayedRetention.map((bucket) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5 rounded-2xl luxury-surface p-3.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-medium text-foreground",
									children: bucket.intervalDays === 1 ? t("1–6 დღის შემდეგ") : bucket.intervalDays === 7 ? t("7–29 დღის შემდეგ") : t("30+ დღის შემდეგ")
								}), bucket.observedCount > 0 && bucket.retentionPct !== null ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-display font-bold tabular-nums text-primary",
									children: [
										bucket.retentionPct,
										"% (",
										bucket.retainedCount,
										"/",
										bucket.observedCount,
										")"
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-muted-foreground",
									children: t("დაკვირვება ჯერ არ არის")
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-1.5 overflow-hidden rounded-full bg-secondary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-full bg-primary transition-[width]",
									style: { width: `${bucket.retentionPct ?? 0}%` }
								})
							})]
						}, bucket.intervalDays))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col justify-between gap-4 rounded-3xl luxury-card p-5 sm:p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-lg font-semibold text-foreground sm:text-xl",
								children: t("SM-2 გამეორების რიგი")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: t("დაყოფილია ვადაგადაცილებულ, დღევანდელ და დაგეგმილ სიტყვებად.")
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Library, { className: "h-5 w-5 shrink-0 text-primary" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl luxury-surface p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-[11px] text-muted-foreground",
										children: t("ვადაგადაცილებული")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: cn("mt-1 block font-display text-xl tabular-nums", summary.reviewQueue.overdue.length > 0 ? "text-destructive" : "text-foreground"),
										children: summary.reviewQueue.overdue.length
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl luxury-surface p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-[11px] text-muted-foreground",
										children: t("დღეს გასამეორებელი")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "mt-1 block font-display text-xl tabular-nums text-primary",
										children: summary.reviewQueue.dueToday.length
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl luxury-surface p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-[11px] text-muted-foreground",
										children: t("დაგეგმილი")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "mt-1 block font-display text-xl tabular-nums text-foreground",
										children: summary.reviewQueue.upcoming.length
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl luxury-surface p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-[11px] text-muted-foreground",
										children: t("ნასწავლი")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "mt-1 block font-display text-xl tabular-nums text-verified",
										children: summary.reviewQueue.knownCount
									})]
								})
							]
						}),
						(summary.reviewQueue.overdue.length > 0 || summary.reviewQueue.dueToday.length > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium text-muted-foreground",
								children: t("პირველი გასამეორებელი:")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-2",
								children: [...summary.reviewQueue.overdue, ...summary.reviewQueue.dueToday].slice(0, 4).map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "rounded-xl border border-border bg-secondary/70 px-3 py-1 text-xs",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
											dir: "auto",
											children: w.word
										}),
										" · ",
										w.meaning
									]
								}, w.id))
							})]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						className: "min-h-11 w-full rounded-xl bg-gold text-primary-foreground shadow-glow sm:w-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/vocabulary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("ლექსიკონის გამეორება") })]
						})
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-label": t("მტკიცებულებების ქრონოლოგია"),
				className: "rounded-3xl luxury-card p-5 sm:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-lg font-semibold text-foreground sm:text-xl",
						children: t("მტკიცებულებების ქრონოლოგია")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: [
							t("ნაჩვენებია რეალური დაფიქსირებული მოვლენები"),
							" (",
							filteredEvents.length,
							"/",
							events.length,
							")"
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-flex items-center gap-1 text-xs text-muted-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Funnel, { className: "h-3.5 w-3.5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								"aria-label": t("უნარის ფილტრი"),
								value: filterSkill,
								onChange: (e) => setFilterSkill(e.target.value),
								className: "h-9 rounded-xl border border-border bg-secondary px-2.5 text-xs text-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "all",
									children: t("ყველა უნარი")
								}), SKILL_DIMENSIONS.map((sk) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: sk,
									children: t(SKILL_SHORT_KEY[sk])
								}, sk))]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								"aria-label": t("პერიოდის ფილტრი"),
								value: filterDays,
								onChange: (e) => setFilterDays(e.target.value),
								className: "h-9 rounded-xl border border-border bg-secondary px-2.5 text-xs text-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "7",
										children: t("ბოლო 7 დღე")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "30",
										children: t("ბოლო 30 დღე")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "all",
										children: t("სრული ისტორია")
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								"aria-label": t("წყაროს ფილტრი"),
								value: filterSource,
								onChange: (e) => setFilterSource(e.target.value),
								className: "h-9 rounded-xl border border-border bg-secondary px-2.5 text-xs text-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "all",
									children: t("ყველა წყარო")
								}), availableSources.map((src) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: src,
									children: t(SOURCE_LABEL_KEY[src])
								}, src))]
							})
						]
					})]
				}), filteredEvents.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "py-10 text-center text-sm text-muted-foreground",
					children: t("ამ ფილტრით სასწავლო მოვლენები ჯერ არ არის. დაიწყე კითხვა, გამეორება ან პრაქტიკა.")
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-4 space-y-2.5",
					children: filteredEvents.slice(0, 30).map((ev) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventRow, {
						ev,
						lang,
						t
					}, ev.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-label": t("თვითშეფასება და სასწავლო პარამეტრები"),
				className: "rounded-3xl luxury-card p-5 sm:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap items-start justify-between gap-3 border-b border-border/70 pb-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5 rounded-lg border border-border bg-secondary px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "h-3.5 w-3.5 text-primary" }), t("თვითშეფასება (არ ცვლის გაზომილ ქულებს)")]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 font-display text-lg font-semibold text-foreground sm:text-xl",
							children: t("სასწავლო პროფილი და პარამეტრები")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: t("ეს არჩევანი გვეხმარება რეკომენდაციების მორგებაში და გამიჯნულია რეალური ტესტების შედეგებისგან.")
						})
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 grid gap-6 lg:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-2 text-xs font-semibold uppercase tracking-wider text-subtle",
							children: t("თვითშეფასებული საწყისი დონე")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: SELF_LEVELS.map((lvl) => {
								const active = prefs.selfReportedLevel === lvl;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-pressed": active,
									onClick: () => handleSelfLevelChange(lvl),
									className: cn("rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors", active ? "border-primary bg-primary/15 text-foreground" : "border-border bg-secondary/50 text-muted-foreground hover:text-foreground"),
									children: t(SELF_LEVEL_LABEL_KEY[lvl])
								}, lvl);
							})
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-2 text-xs font-semibold uppercase tracking-wider text-subtle",
							children: t("სწავლის მთავარი მიზანი")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: GOALS.map((g) => {
								const active = prefs.learningGoal === g;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-pressed": active,
									onClick: () => persistPrefs({ learningGoal: g }),
									className: cn("rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors", active ? "border-primary bg-primary/15 text-foreground" : "border-border bg-secondary/50 text-muted-foreground hover:text-foreground"),
									children: t(GOAL_LABEL_KEY[g])
								}, g);
							})
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-2 text-xs font-semibold uppercase tracking-wider text-subtle",
								children: t("ხელმისაწვდომი დრო დღეში")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-2",
								children: TIME_OPTIONS.map((min) => {
									const active = prefs.availableMinutes === min;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"aria-pressed": active,
										onClick: () => persistPrefs({ availableMinutes: min }),
										className: cn("rounded-xl border px-3 py-1.5 text-xs font-medium tabular-nums transition-colors", active ? "border-primary bg-primary/15 text-foreground" : "border-border bg-secondary/50 text-muted-foreground hover:text-foreground"),
										children: [
											min,
											" ",
											t("წთ")
										]
									}, min);
								})
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-2 text-xs font-semibold uppercase tracking-wider text-subtle",
								children: t("პრიორიტეტული უნარები")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-1.5",
								children: SKILL_DIMENSIONS.filter((s) => s !== "pronunciation").map((sk) => {
									const active = prefs.focusSkills.includes(sk);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-pressed": active,
										onClick: () => toggleFocusSkill(sk),
										className: cn("rounded-xl border px-2.5 py-1 text-xs transition-colors", active ? "border-primary bg-primary/15 text-foreground" : "border-border bg-secondary/50 text-muted-foreground hover:text-foreground"),
										children: t(SKILL_SHORT_KEY[sk])
									}, sk);
								})
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-2 pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"aria-pressed": prefs.preferNoAudio,
									onClick: () => persistPrefs({ preferNoAudio: !prefs.preferNoAudio }),
									className: cn("inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs", prefs.preferNoAudio ? "border-primary bg-primary/15 text-foreground" : "border-border bg-secondary/50 text-muted-foreground"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("აუდიოს გარეშე რეჟიმი") })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"aria-pressed": prefs.preferNoMic,
									onClick: () => persistPrefs({ preferNoMic: !prefs.preferNoMic }),
									className: cn("inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs", prefs.preferNoMic ? "border-primary bg-primary/15 text-foreground" : "border-border bg-secondary/50 text-muted-foreground"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("მიკროფონის გარეშე რეჟიმი") })]
								})]
							})
						]
					})]
				})]
			})
		]
	});
}
function EventRow({ ev, lang, t }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "flex flex-wrap items-center justify-between gap-3 rounded-2xl luxury-surface px-4 py-3 text-xs sm:text-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0 space-y-1",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-md border border-primary/30 bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary",
							children: t(SKILL_SHORT_KEY[ev.skill])
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-md border border-border bg-secondary px-2 py-0.5 text-[11px] text-foreground",
							children: t(EVENT_KIND_LABEL_KEY[ev.eventKind])
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] text-muted-foreground",
							children: t(SOURCE_LABEL_KEY[ev.source])
						})
					]
				}),
				ev.summary && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					dir: "auto",
					className: "truncate text-xs text-muted-foreground",
					children: t(ev.summary)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-1.5 text-[11px] text-subtle",
					children: [
						ev.conditions.hintUsed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded bg-secondary px-1.5 py-0.5",
							children: t("მინიშნებით")
						}),
						ev.conditions.aiAssisted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded bg-secondary px-1.5 py-0.5",
							children: t("AI დახმარებით")
						}),
						ev.conditions.novelContext && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded bg-secondary px-1.5 py-0.5",
							children: t("ახალი კონტექსტი")
						}),
						typeof ev.conditions.delayDays === "number" && ev.conditions.delayDays >= 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded bg-secondary px-1.5 py-0.5",
							children: t("{n} დღის შემდეგ", { n: Math.round(ev.conditions.delayDays) })
						}),
						ev.conditions.transcriptOnly && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded bg-secondary px-1.5 py-0.5",
							children: t("მხოლოდ ტრანსკრიპტი")
						}),
						typeof ev.conditions.retries === "number" && ev.conditions.retries > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded bg-secondary px-1.5 py-0.5",
							children: t("მცდელობა: {n}", { n: ev.conditions.retries + 1 })
						})
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex shrink-0 items-center gap-3 text-end",
			children: [ev.score !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: cn("font-display text-base font-bold tabular-nums", ev.passed === false ? "text-destructive" : "text-verified"),
				children: [ev.score, "%"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-[11px] tabular-nums text-subtle",
				children: formatDateTime(ev.timestamp, lang)
			})]
		})]
	});
}
//#endregion
export { IntelligenceWorkspace, IntelligencePage as component };
