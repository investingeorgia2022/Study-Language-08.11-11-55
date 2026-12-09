import { o as __toESM } from "../_runtime.mjs";
import { C as ClientOnly, b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { g as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as useServerFn } from "./useServerFn-CrZF2pjq.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-DXDAgtZ3.mjs";
import { c as useT, l as useUiLang } from "./i18n-DpByRiPL.mjs";
import { A as useMissionAttempts, C as replaceCloudVerifiedClaims, E as sentenceAround, S as replaceCloudMissionPreferences, T as saveMissionAttemptLocal, _ as missionPeriodKey, a as SCENARIO_MISSIONS, b as recommendMissions, c as dismissMissionRecommendation, d as getCompletedMissionIds, f as getPublicMission, g as missionDone, h as markPeriodClaimedLocal, i as MISSION_TYPE_LABEL_KEY, j as useProgress, k as useDismissedMissions, l as earn, n as DOMAIN_LABEL_KEY, o as completeMission, p as hasLocalPeriodClaim, r as MISSIONS, s as detectLang, t as CHALLENGE_LABEL_KEY, u as evaluateMissionUnlock, v as normalizeWord, w as restoreDismissedMissions, x as replaceCloudMissionAttempts, y as recommendChallengeTier } from "./missions-DGhkoEth.mjs";
import { E as computeSkillProfile, G as speak, I as recordLearningEvent, P as listenOnce, X as useLearningEvents, Y as useIntelligencePrefs, b as canListen, m as SKILL_SHORT_KEY, x as canSpeak } from "./passport-Dc3nveY2.mjs";
import { t as createSsrRpc } from "./createSsrRpc-D4eTTQrz.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { D as ShieldCheck, Dn as ArrowRight, Dt as GraduationCap, E as ShoppingBag, Ft as FileImage, Jt as Compass, L as RotateCcw, On as ArrowLeft, W as Play, _n as BookmarkPlus, a as Volume2, an as CircleAlert, at as MessagesSquare, dn as Camera, en as CircleQuestionMark, ft as Lock, gt as Lightbulb, hn as Briefcase, in as CircleCheck, j as Send, n as X, nt as Mic, pt as LoaderCircle, rt as MicOff, ut as MapPin, vn as BookmarkCheck, x as Sparkles, yn as BookOpen } from "../_libs/lucide-react.mjs";
import { t as Button } from "./button-Bw0yELZO.mjs";
import { m as useActiveProfile } from "./profiles-CMjFNETm.mjs";
import { a as boolean, c as number, d as string, i as array, l as object, r as _enum } from "../_libs/tanstack__zod-adapter+zod.mjs";
import { _ as whenReady, h as useTranslationVersion, m as useMyVocab, o as hasWord, r as getResult, s as keyOf, t as addWord } from "./vocab-DSQQjjdV.mjs";
import { t as Textarea } from "./textarea-DwLvULbt.mjs";
import { t as sendScene } from "./handoff-DGl5k-3k.mjs";
import { r as useAuth } from "./auth-Ji5LT-8T.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { C as useLifeLessons } from "./life-lesson-D2EF_sgf.mjs";
import { a as useSettings, t as getSettings } from "./settings-CaKnb7jx.mjs";
import { t as ocrImages } from "./ai.functions-k5LBQtSy.mjs";
import { n as imageFileToDataUrl } from "./images-D-EXi3vt.mjs";
import { t as OCR_ERRORS } from "./OcrReview-fLn9-Hqq.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/missions-BnxlKsCP.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function lt(text, uiLang) {
	if (!text) return "";
	return text[uiLang === "en" || uiLang === "he" ? uiLang : "ka"] ?? text.en;
}
var DOMAIN_ICONS = {
	daily_life: ShoppingBag,
	travel: Compass,
	work: Briefcase,
	study: BookOpen,
	social: MessagesSquare
};
var TARGET_LANG_NAME = {
	he: "עברית",
	en: "English"
};
var TIERS = [
	"supported",
	"standard",
	"independent"
];
function MissionBriefing({ mission, skills, resumeAttempt, preferNoAudio, aiConsent, loading, onBack, onStart }) {
	const t = useT();
	const { lang } = useUiLang();
	const suggestion = recommendChallengeTier(mission, skills);
	const [tier, setTier] = (0, import_react.useState)(resumeAttempt?.difficulty ?? suggestion.tier);
	const [savedTick, setSavedTick] = (0, import_react.useState)(0);
	const ttsOk = canSpeak() && !preferNoAudio && mission.supportsTtsListening;
	const savePrepWord = (word, meaningText, example) => {
		const clean = normalizeWord(word);
		if (!clean) return;
		const target = lang === "ka" ? "ka" : "en";
		const id = `${mission.targetLang}>${target}|${clean}`;
		const added = addWord({
			id,
			word,
			meaning: meaningText,
			src: mission.targetLang,
			target,
			source: "dictionary",
			...example ? { example } : {}
		});
		setSavedTick((x) => x + 1);
		if (added) toast.success(t("სიტყვა დაემატა ლექსიკონში"));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "ghost",
				onClick: onBack,
				className: "min-h-11 gap-2 rounded-full",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), t("ყველა მისია")]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-xs text-muted-foreground tabular-nums",
				children: [
					TARGET_LANG_NAME[mission.targetLang],
					" · ",
					mission.proficiencyBand,
					" · ~",
					mission.estMinutes,
					" ",
					t("წთ შეფასებით"),
					" · ",
					t(MISSION_TYPE_LABEL_KEY[mission.missionType])
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "rounded-3xl luxury-card p-6 md:p-8 space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium text-primary",
						children: t("სიმულაციური პრაქტიკის ბრიფინგი")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-1 font-display text-2xl font-bold tracking-tight md:text-3xl",
						children: lt(mission.title, lang)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-base text-muted-foreground leading-relaxed",
						children: lt(mission.outcome, lang)
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 rounded-2xl bg-secondary/50 p-4 sm:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sm:col-span-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium text-subtle",
								children: t("სცენარის კონტექსტი")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm",
								children: lt(mission.scenarioContext, lang)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-subtle",
							children: t("შენი როლი")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold",
							children: lt(mission.learnerRole, lang)
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-subtle",
							children: t("თანამოსაუბრე")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold",
							children: lt(mission.partnerRole, lang)
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-subtle",
							children: t("საჭირო უნარები")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold",
							children: mission.requiredSkills.map((s) => t(SKILL_SHORT_KEY[s])).join(" · ")
						})] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-2.5 rounded-2xl border border-border bg-secondary/35 px-4 py-3 text-xs text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "mt-0.5 h-4 w-4 shrink-0 text-verified" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: lt(mission.safetyNote, lang) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: aiConsent ? t("შეფასება: ლოკალური რუბრიკა ნაგულისხმევად + არჩევითი AI შეფასება ჩართულია.") : t("შეფასება: მუშაობს ლოკალური სტანდარტული რუბრიკით (AI გამორთულია).") })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-6 md:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-base font-semibold",
						children: t("სასწავლო ამოცანები")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2.5 space-y-2 text-sm text-muted-foreground",
						children: mission.objectives.map((o, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-start gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "mt-0.5 text-xs font-semibold text-primary tabular-nums",
								children: [i + 1, "."]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lt(o, lang) })]
						}, i))
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-base font-semibold",
						children: t("წარმატების კრიტერიუმები")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2.5 space-y-2 text-sm text-muted-foreground",
						children: mission.successCriteria.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-start gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mt-0.5 h-4 w-4 shrink-0 text-verified" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lt(c, lang) })]
						}, i))
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-base font-semibold",
					children: t("მოსამზადებელი ფრაზები")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 grid gap-2.5 sm:grid-cols-2",
					"data-saved-tick": savedTick,
					children: mission.prepVocab.map((item) => {
						const target = lang === "ka" ? "ka" : "en";
						const vocabId = `${mission.targetLang}>${target}|${normalizeWord(item.word)}`;
						const isSaved = hasWord(vocabId);
						const meaningStr = lt(item.meaning, lang);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center justify-between gap-3 rounded-2xl border border-border bg-secondary/40 px-4 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									dir: mission.targetLang === "he" ? "rtl" : "ltr",
									lang: mission.targetLang,
									className: "font-read text-lg font-semibold leading-snug",
									children: item.word
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [meaningStr, lang === "ka" && item.translitKa ? ` · ${item.translitKa}` : ""]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex shrink-0 items-center gap-1",
								children: [ttsOk && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									variant: "ghost",
									size: "sm",
									"aria-label": t("მოსმენა"),
									onClick: () => speak(item.word, mission.targetLang === "he" ? "he-IL" : "en-US"),
									className: "min-h-10 min-w-10 px-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-4 w-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									variant: "ghost",
									size: "sm",
									"aria-label": isSaved ? t("უკვე შენახულია") : t("ლექსიკონში შენახვა"),
									disabled: isSaved,
									onClick: () => savePrepWord(item.word, meaningStr, item.example),
									className: "min-h-10 min-w-10 px-2",
									children: isSaved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkCheck, { className: "h-4 w-4 text-verified" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkPlus, { className: "h-4 w-4" })
								})]
							})]
						}, item.word);
					})
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-t border-border pt-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-baseline justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-base font-semibold",
							children: t("სირთულის რეჟიმი")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: lt(suggestion.reason, lang)
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 grid gap-2.5 sm:grid-cols-3",
						children: TIERS.map((k) => {
							const selected = tier === k;
							const xp = mission.xpRules[k];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-pressed": selected,
								disabled: Boolean(resumeAttempt),
								onClick: () => setTier(k),
								className: cn("min-h-12 rounded-2xl border p-3.5 text-start transition-colors", selected ? "border-primary bg-primary/10 shadow-glow" : "border-border bg-secondary/35 hover:bg-secondary/60", resumeAttempt && "opacity-75"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-sm font-semibold",
										children: t(CHALLENGE_LABEL_KEY[k])
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs text-muted-foreground tabular-nums",
										children: [
											"+",
											xp,
											" XP"
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs text-muted-foreground",
									children: k === "supported" ? t("საყრდენი ფრაზებით და რბილი ზღვრით") : k === "standard" ? t("ბალანსირებული შეფასება მინიშნების არჩევით") : t("საყრდენის გარეშე, მაღალი სიზუსტის მოთხოვნით")
								})]
							}, k);
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3 pt-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "lg",
						disabled: loading,
						onClick: () => onStart(tier, resumeAttempt?.attemptId),
						className: "min-h-12 rounded-full bg-gold px-7 text-primary-foreground shadow-glow",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-4 w-4" }), resumeAttempt ? t("სცენარის გაგრძელება") : t("სიმულაციის დაწყება")]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-muted-foreground tabular-nums",
						children: [
							mission.steps.length,
							" ",
							t("ეტაპი"),
							" · +",
							mission.xpRules[tier],
							" XP (",
							t("კვირაში ერთხელ"),
							")"
						]
					})]
				})
			]
		})]
	});
}
function MissionCompletion({ mission, attempt, xpAwarded, alreadyClaimed, rewardVerified = false, onSaveReflection, onPracticeAgain, onBackToCatalog }) {
	const t = useT();
	const { lang } = useUiLang();
	const navigate = useNavigate();
	const [reflection, setReflection] = (0, import_react.useState)(attempt.reflectionNote ?? "");
	const [realWorldNote, setRealWorldNote] = (0, import_react.useState)(attempt.realWorldSelfReport?.note ?? "");
	const [savingNote, setSavingNote] = (0, import_react.useState)(false);
	const [savedTick, setSavedTick] = (0, import_react.useState)(0);
	const handleSaveNotes = async () => {
		setSavingNote(true);
		try {
			if (await onSaveReflection({
				reflectionNote: reflection,
				realWorldTryNote: realWorldNote
			})) toast.success(t("შენიშვნა შენახულია"));
		} finally {
			setSavingNote(false);
		}
	};
	const handleOpenTeacher = () => {
		sendScene(mission.followUp.teacherScenePrompt, mission.targetLang);
		navigate({ to: "/teacher" });
	};
	const target = lang === "ka" ? "ka" : "en";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "rounded-3xl luxury-card p-6 md:p-8 space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-start justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "inline-flex items-center gap-1.5 text-xs font-semibold text-verified",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4" }), t("სიმულაციური პრაქტიკა დასრულებულია")]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl font-bold md:text-3xl",
								children: lt(mission.title, lang)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: attempt.masteryTier === "independent_demonstrated" ? t("დამოუკიდებელი შედეგი დადასტურდა (მინიშნებისა და AI დახმარების გარეშე).") : t("პრაქტიკული სიმულაცია შესრულებულია — სცადე დამოუკიდებლად მეტი მტკიცებულებისთვის.")
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-border bg-secondary/50 px-4 py-3 text-end tabular-nums",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: t("ქულა და ჯილდო")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-display text-xl font-bold",
								children: [
									attempt.score ?? 0,
									"% ·",
									" ",
									alreadyClaimed ? t("ამ კვირაში უკვე მიღებულია (+0 XP)") : `+${xpAwarded} XP`
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5 text-[11px] text-muted-foreground",
								"data-testid": "reward-provenance",
								children: rewardVerified || attempt.rewardVerified ? t("სერვერით დადასტურებული ჯილდო") : t("ლოკალური პრაქტიკის XP — სერვერული ჯილდოსთვის შედი ანგარიშში")
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rounded-2xl bg-secondary/50 px-4 py-3 text-xs text-muted-foreground",
					children: t("ეს სესია არის უსაფრთხო ენობრივი სიმულაცია აპლიკაციაში და არ ნიშნავს რეალურ ცხოვრებაში დამოუკიდებელ გადამოწმებას.")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-base font-semibold",
					children: t("გამოსადეგი ფრაზების შენახვა")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2.5 grid gap-2 sm:grid-cols-2",
					"data-saved-tick": savedTick,
					children: mission.prepVocab.map((item) => {
						const vocabId = `${mission.targetLang}>${target}|${normalizeWord(item.word)}`;
						const isSaved = hasWord(vocabId);
						const meaning = lt(item.meaning, lang);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center justify-between gap-2 rounded-2xl border border-border bg-secondary/35 px-3.5 py-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									dir: mission.targetLang === "he" ? "rtl" : "ltr",
									lang: mission.targetLang,
									className: "font-read font-semibold",
									children: item.word
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground truncate",
									children: meaning
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								size: "sm",
								variant: "ghost",
								disabled: isSaved,
								onClick: () => {
									addWord({
										id: vocabId,
										word: item.word,
										meaning,
										src: mission.targetLang,
										target,
										source: "dictionary"
									});
									setSavedTick((n) => n + 1);
								},
								className: "min-h-10 min-w-10 px-2",
								children: isSaved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkCheck, { className: "h-4 w-4 text-verified" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkPlus, { className: "h-4 w-4" })
							})]
						}, item.word);
					})
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 border-t border-border pt-5 md:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "mission-reflection",
							className: "text-sm font-medium",
							children: t("მოკლე რეფლექსია (არასავალდებულო)")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							id: "mission-reflection",
							dir: "auto",
							rows: 2,
							value: reflection,
							onChange: (e) => setReflection(e.target.value),
							placeholder: t("რა იყო ადვილი ან რა ფრაზა გინდა გაიმეორო?"),
							className: "rounded-2xl"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "real-world-try",
								className: "text-sm font-medium",
								children: t("რეალურ ცხოვრებაში ცდის ჩანიშვნა (დაუდასტურებელი თვითშეფასება)")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								id: "real-world-try",
								dir: "auto",
								rows: 2,
								value: realWorldNote,
								onChange: (e) => setRealWorldNote(e.target.value),
								placeholder: t("მაგ.: კაფეში ებრაულად ვცადე შეკვეთა (XP-ს არ ამატებს)"),
								className: "rounded-2xl"
							}),
							attempt.realWorldSelfReport && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: t("სტატუსი: დაუდასტურებელი თვითშეფასება შენახულია.")
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap items-center gap-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "outline",
						disabled: savingNote,
						onClick: () => void handleSaveNotes(),
						className: "min-h-11 rounded-full",
						children: t("რეფლექსიის შენახვა")
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-t border-border pt-5 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-base font-semibold",
							children: t("შემდეგი ნაბიჯები")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: lt(mission.followUp.summaryNote, lang)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									onClick: handleOpenTeacher,
									className: "min-h-11 rounded-full bg-gold text-primary-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "h-4 w-4" }), t("გაგრძელება AI მასწავლებელთან")]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "outline",
									className: "min-h-11 rounded-full",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/practice",
										search: { tab: mission.followUp.practiceTab },
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4" }), t("პრაქტიკის სავარჯიშო")]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "outline",
									className: "min-h-11 rounded-full",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/intelligence",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "h-4 w-4" }), t("ჩემი ენის ინტელექტი")]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "ghost",
									onClick: onPracticeAgain,
									className: "min-h-11 rounded-full",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-4 w-4" }), t("ხელახლა ვარჯიში")]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "ghost",
									onClick: onBackToCatalog,
									className: "min-h-11 rounded-full",
									children: [t("ყველა მისია"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
								})
							]
						})
					]
				})
			]
		})
	});
}
var DOMAIN_FILTERS = [
	{
		id: "all",
		labelKey: "ყველა"
	},
	{
		id: "daily_life",
		labelKey: DOMAIN_LABEL_KEY.daily_life
	},
	{
		id: "travel",
		labelKey: DOMAIN_LABEL_KEY.travel
	},
	{
		id: "study",
		labelKey: DOMAIN_LABEL_KEY.study
	},
	{
		id: "work",
		labelKey: DOMAIN_LABEL_KEY.work
	},
	{
		id: "social",
		labelKey: DOMAIN_LABEL_KEY.social
	},
	{
		id: "photo_scan",
		labelKey: "ფოტო-მისიები"
	}
];
function MissionDiscovery({ recommendations, dismissedIds, onDismissRec, onRestoreRecs, domainFilter, onDomainFilter, langFilter, onLangFilter, completedIds, attempts, skills, onSelectMission }) {
	const t = useT();
	const { lang } = useUiLang();
	const doneSet = new Set(completedIds);
	const inProgressByMission = /* @__PURE__ */ new Map();
	for (const a of attempts) if (a.status === "in_progress" && !inProgressByMission.has(a.missionId)) inProgressByMission.set(a.missionId, a);
	const filteredMissions = SCENARIO_MISSIONS.filter((m) => {
		if (domainFilter !== "all" && domainFilter !== "photo_scan" && m.domain !== domainFilter) return false;
		if (langFilter !== "all" && m.targetLang !== langFilter) return false;
		return true;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8",
		children: [
			domainFilter !== "photo_scan" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-labelledby": "rec-heading",
				className: "rounded-3xl luxury-card p-5 md:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid h-9 w-9 place-items-center rounded-xl bg-gold text-primary-foreground shadow-glow",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: "rec-heading",
							className: "font-display text-lg font-semibold",
							children: t("შერჩეული სცენარები შენთვის")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: t("რეკომენდაცია ეყრდნობა შენს მიზანს, შენახულ სიტყვებსა და უნარების მტკიცებულებას.")
						})] })]
					}), dismissedIds.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "ghost",
						size: "sm",
						onClick: onRestoreRecs,
						className: "min-h-10 gap-1.5 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), t("დამალულის აღდგენა")]
					})]
				}), recommendations.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 grid gap-3 md:grid-cols-3",
					children: recommendations.map(({ mission, reasons }) => {
						const resume = inProgressByMission.get(mission.id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "flex flex-col justify-between rounded-2xl border border-border bg-secondary/45 p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs font-medium text-muted-foreground tabular-nums",
									children: [
										TARGET_LANG_NAME[mission.targetLang],
										" · ",
										mission.proficiencyBand,
										" · ~",
										mission.estMinutes,
										" ",
										t("წთ შეფასებით")
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-1.5 font-display text-base font-semibold leading-snug",
									children: lt(mission.title, lang)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs text-muted-foreground line-clamp-2",
									children: lt(mission.outcome, lang)
								}),
								reasons.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-2.5 space-y-1 text-xs text-foreground/85",
									children: reasons.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-start gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											className: "mt-1 h-1 w-1 shrink-0 rounded-full bg-primary"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: lt(r, lang) })]
									}, i))
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex items-center justify-between gap-2 pt-2 border-t border-border/60",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									className: "min-h-10 rounded-full bg-gold px-4 text-primary-foreground",
									onClick: () => onSelectMission(mission, resume),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-3.5 w-3.5" }), resume ? t("გაგრძელება") : t("დაწყება")]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "sm",
									"aria-label": t("რეკომენდაციის დამალვა"),
									onClick: () => onDismissRec(mission.id),
									className: "min-h-10 min-w-10 px-2 text-muted-foreground",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
								})]
							})]
						}, mission.id);
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-muted-foreground",
					children: t("ამ ფილტრით რეკომენდაციები დროებით დამალულია ან უკვე შესრულებულია.")
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						role: "tablist",
						"aria-label": t("სცენარის სფერო"),
						className: "flex flex-wrap gap-2",
						children: DOMAIN_FILTERS.map((f) => {
							const active = domainFilter === f.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								role: "tab",
								"aria-selected": active,
								onClick: () => onDomainFilter(f.id),
								className: cn("min-h-11 rounded-full px-4 text-sm font-medium transition-colors", active ? "bg-gold text-primary-foreground shadow-glow" : "border border-border bg-secondary/50 text-foreground hover:bg-secondary"),
								children: [f.id === "photo_scan" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "me-1.5 inline h-3.5 w-3.5" }), t(f.labelKey)]
							}, f.id);
						})
					}), domainFilter !== "photo_scan" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						role: "group",
						"aria-label": t("სამიზნე ენა"),
						className: "flex items-center gap-1.5",
						children: [
							"all",
							"he",
							"en"
						].map((code) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": langFilter === code,
							onClick: () => onLangFilter(code),
							className: cn("min-h-10 rounded-full px-3 text-xs font-medium transition-colors", langFilter === code ? "border border-primary bg-primary/15 text-foreground" : "border border-border text-muted-foreground hover:text-foreground"),
							children: code === "all" ? t("ყველა ენა") : TARGET_LANG_NAME[code]
						}, code))
					})]
				})
			}),
			domainFilter !== "photo_scan" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-labelledby": "catalog-heading",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-baseline justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						id: "catalog-heading",
						className: "font-display text-xl font-semibold",
						children: t("რეალისტური სცენარები")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs text-muted-foreground tabular-nums",
						children: [
							completedIds.filter((id) => SCENARIO_MISSIONS.some((m) => m.id === id)).length,
							" /",
							" ",
							SCENARIO_MISSIONS.length,
							" ",
							t("დასრულებული")
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 grid gap-4 md:grid-cols-2",
					children: filteredMissions.map((mission) => {
						const Icon = DOMAIN_ICONS[mission.domain];
						const unlock = evaluateMissionUnlock(mission, completedIds, skills);
						const isDone = doneSet.has(mission.id);
						const resume = inProgressByMission.get(mission.id);
						const skillLabels = mission.requiredSkills.map((sk) => t(SKILL_SHORT_KEY[sk])).join(", ");
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							"data-mission-id": mission.id,
							className: cn("flex flex-col justify-between rounded-3xl p-5 transition-colors", unlock.unlocked ? "luxury-card hover:border-primary/35" : "border border-border/80 bg-secondary/30"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex items-start justify-between gap-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3 min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: cn("grid h-10 w-10 shrink-0 place-items-center rounded-2xl", isDone ? "bg-verified/15 text-verified" : unlock.unlocked ? "bg-gold text-primary-foreground" : "bg-secondary text-muted-foreground"),
											children: isDone ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-5 w-5" }) : unlock.unlocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-5 w-5" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs text-muted-foreground tabular-nums",
												children: [
													t(DOMAIN_LABEL_KEY[mission.domain]),
													" · ",
													TARGET_LANG_NAME[mission.targetLang],
													" ·",
													" ",
													mission.proficiencyBand,
													" · ~",
													mission.estMinutes,
													" ",
													t("წთ შეფასებით")
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "mt-0.5 font-display text-lg font-semibold leading-snug",
												children: lt(mission.title, lang)
											})]
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm text-muted-foreground leading-relaxed",
									children: lt(mission.outcome, lang)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
									className: "mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-xs border-t border-border/60 pt-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-subtle",
										children: t("ფორმატი")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "font-medium",
										children: t(MISSION_TYPE_LABEL_KEY[mission.missionType])
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-subtle",
										children: t("საჭირო უნარები")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "font-medium truncate",
										title: skillLabels,
										children: skillLabels
									})] })]
								}),
								!unlock.unlocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-3 rounded-2xl bg-secondary/70 px-3 py-2 text-xs text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "me-1.5 inline h-3.5 w-3.5" }), lt(unlock.reason, lang)]
								}),
								unlock.unlocked && unlock.viaSkillEvidence && !isDone && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-2.5 text-xs text-verified",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "me-1 inline h-3.5 w-3.5" }), lt(unlock.reason, lang)]
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-border/60",
								children: [unlock.unlocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									className: "min-h-11 rounded-full bg-gold px-5 text-primary-foreground",
									onClick: () => onSelectMission(mission, resume),
									children: [resume ? t("სცენარის გაგრძელება") : isDone ? t("თავიდან გავლა") : t("მისიის გახსნა"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
								}) : unlock.missingPrereqId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									className: "min-h-11 rounded-full",
									onClick: () => {
										const target = SCENARIO_MISSIONS.find((x) => x.id === unlock.missingPrereqId);
										if (target) onSelectMission(target);
									},
									children: t("საბაზისო მისიაზე გადასვლა")
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "outline",
									className: "min-h-11 rounded-full",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/intelligence",
										children: t("უნარების ნახვა")
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-muted-foreground tabular-nums",
									children: isDone ? t("სიმულაცია გავლილია") : resume ? t("დაუმთავრებელი ცდა") : `${mission.steps.length} ${t("ეტაპი")}`
								})]
							})]
						}, mission.id);
					})
				})]
			})
		]
	});
}
function MissionWorkspace({ mission, attempt, aiConsent, preferNoAudio, preferNoMic, busy, hintText, lastError, lastEvaluation, onExitPause, onRequestHint, onSubmitStep, onFinishMission }) {
	const t = useT();
	const { lang } = useUiLang();
	const activeStep = mission.steps.find((s) => s.id === attempt.currentStepId) ?? mission.steps[mission.steps.length - 1];
	const stepIndex = mission.steps.findIndex((s) => s.id === activeStep.id);
	const allStepsPassed = mission.steps.every((s) => Boolean(attempt.stepResults[s.id]?.passed));
	const stepEval = lastEvaluation && lastEvaluation.stepId === activeStep.id ? lastEvaluation : attempt.stepResults[activeStep.id] ?? null;
	const [choiceId, setChoiceId] = (0, import_react.useState)("");
	const [responseText, setResponseText] = (0, import_react.useState)("");
	const [useAiEval, setUseAiEval] = (0, import_react.useState)(false);
	const [listening, setListening] = (0, import_react.useState)(false);
	const stopListenRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		setChoiceId("");
		setResponseText("");
		return () => {
			stopListenRef.current?.();
			stopListenRef.current = null;
		};
	}, [activeStep.id]);
	const ttsAvailable = canSpeak() && !preferNoAudio && Boolean(activeStep.audioScript);
	const micAvailable = canListen() && !preferNoMic && Boolean(activeStep.supportsVoiceTranscript);
	const speechLang = mission.targetLang === "he" ? "he-IL" : "en-US";
	const toggleVoiceInput = () => {
		if (listening) {
			stopListenRef.current?.();
			stopListenRef.current = null;
			setListening(false);
			return;
		}
		setListening(true);
		stopListenRef.current = listenOnce(speechLang, (res) => {
			setListening(false);
			stopListenRef.current = null;
			if ("heard" in res && res.heard[0]) setResponseText((prev) => prev ? `${prev} ${res.heard[0]}` : res.heard[0]);
		});
	};
	const handleSubmit = (forceDeterministic = false) => {
		if (activeStep.kind === "reading_check") onSubmitStep({
			stepId: activeStep.id,
			choiceId,
			useAiEvaluation: false
		});
		else onSubmitStep({
			stepId: activeStep.id,
			responseText,
			useAiEvaluation: forceDeterministic ? false : useAiEval && aiConsent && Boolean(activeStep.supportsAiEval)
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-secondary/40 px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "ghost",
					size: "sm",
					onClick: onExitPause,
					className: "min-h-10 gap-1.5 rounded-full",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), t("შეჩერება და გამოსვლა")]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-3 text-xs text-muted-foreground tabular-nums",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							t("სიმულაციური პრაქტიკა"),
							" · ",
							TARGET_LANG_NAME[mission.targetLang]
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-semibold text-foreground",
							children: [
								t("ეტაპი"),
								" ",
								stepIndex + 1,
								" / ",
								mission.steps.length
							]
						}),
						attempt.hintsUsed > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							t("მინიშნება"),
							": ",
							attempt.hintsUsed
						] })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				"aria-label": t("მისიის ეტაპები"),
				className: "grid gap-2 sm:grid-cols-3",
				children: mission.steps.map((s, idx) => {
					const passed = Boolean(attempt.stepResults[s.id]?.passed);
					const current = s.id === activeStep.id && !allStepsPassed;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: cn("flex items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 text-xs", passed ? "border-verified/40 bg-verified/10 text-foreground" : current ? "border-primary bg-primary/10 text-foreground font-semibold" : "border-border/70 bg-secondary/25 text-muted-foreground"),
						children: [passed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 shrink-0 text-verified" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid h-4 w-4 shrink-0 place-items-center rounded-full border border-current text-[11px] tabular-nums",
							children: idx + 1
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate",
							children: lt(s.title, lang)
						})]
					}, s.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-3xl luxury-card p-5 md:p-6 space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium text-primary",
							children: lt(activeStep.contextTitle, lang)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-1 font-display text-xl font-bold",
							children: lt(activeStep.title, lang)
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-border bg-secondary/55 p-4 space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									dir: mission.targetLang === "he" ? "rtl" : "ltr",
									lang: mission.targetLang,
									className: "font-read whitespace-pre-line text-lg leading-relaxed",
									children: activeStep.contextText
								}), ttsAvailable && activeStep.audioScript && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "button",
									variant: "outline",
									size: "sm",
									"aria-label": t("ტექსტის მოსმენა"),
									onClick: () => speak(activeStep.audioScript, speechLang, .88),
									className: "min-h-11 shrink-0 gap-1.5 rounded-full",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden sm:inline",
										children: t("მოსმენა")
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: lt(activeStep.accessibilityAlt, lang)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium",
								children: lt(activeStep.learnerAction, lang)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: [
									t("შეფასების მიზანი"),
									": ",
									lt(activeStep.expectedIntent, lang)
								]
							})]
						}),
						attempt.difficulty === "supported" && activeStep.startersSupported && activeStep.startersSupported.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-border/80 bg-secondary/35 p-3.5 space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium text-muted-foreground",
								children: t("საყრდენი ნიმუშები (დაკლიკებით ჩაჯდება ველში)")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-2",
								children: activeStep.startersSupported.map((st, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									dir: mission.targetLang === "he" ? "rtl" : "ltr",
									lang: mission.targetLang,
									onClick: () => setResponseText(st),
									className: "min-h-10 rounded-xl border border-border bg-background/70 px-3 py-1.5 text-start text-sm hover:border-primary",
									children: st
								}, idx))
							})]
						}),
						activeStep.kind === "reading_check" && activeStep.choices ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							role: "radiogroup",
							"aria-label": lt(activeStep.learnerAction, lang),
							className: "space-y-2.5",
							children: activeStep.choices.map((c) => {
								const picked = choiceId === c.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									role: "radio",
									"aria-checked": picked,
									onClick: () => setChoiceId(c.id),
									dir: mission.targetLang === "he" ? "rtl" : "ltr",
									lang: mission.targetLang,
									className: cn("min-h-12 w-full rounded-2xl border px-4 py-3 text-start text-base transition-colors", picked ? "border-primary bg-primary/12 font-semibold shadow-glow" : "border-border bg-secondary/35 hover:bg-secondary/65"),
									children: c.text
								}, c.id);
							})
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								"aria-label": lt(activeStep.learnerAction, lang),
								dir: "auto",
								lang: mission.targetLang,
								rows: 3,
								value: responseText,
								onChange: (e) => setResponseText(e.target.value),
								placeholder: lt(activeStep.inputPlaceholder, lang),
								className: "min-h-24 rounded-2xl text-base"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [micAvailable && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "button",
										variant: "outline",
										size: "sm",
										onClick: toggleVoiceInput,
										className: "min-h-10 gap-1.5 rounded-full",
										children: [listening ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicOff, { className: "h-4 w-4 text-destructive" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "h-4 w-4" }), listening ? t("ჩაწერის შეწყვეტა") : t("ხმით კარნახი (ტრანსკრიპტი)")]
									}), activeStep.supportsAiEval && aiConsent && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"aria-pressed": useAiEval,
										onClick: () => setUseAiEval((v) => !v),
										className: cn("inline-flex min-h-10 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors", useAiEval ? "border-ai/60 bg-ai/15 text-foreground" : "border-border text-muted-foreground hover:text-foreground"),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }), useAiEval ? t("AI შეფასება ჩართულია") : t("არჩევითი AI შეფასება")]
									})]
								}), useAiEval && aiConsent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-muted-foreground",
									children: t("AI პასუხი მონიშნული იქნება როგორც სავარჯიშო კონტენტი")
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-3 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "button",
								variant: "outline",
								disabled: busy,
								onClick: () => onRequestHint(activeStep.id),
								className: "min-h-11 gap-1.5 rounded-full",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { className: "h-4 w-4" }), t("მინიშნება")]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap items-center gap-2.5",
								children: allStepsPassed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "lg",
									disabled: busy,
									onClick: onFinishMission,
									className: "min-h-11 rounded-full bg-gold px-6 text-primary-foreground shadow-glow",
									children: [t("მისიის დასრულება და შეჯამება"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "lg",
									disabled: busy || (activeStep.kind === "reading_check" ? !choiceId : responseText.trim().length === 0),
									onClick: () => handleSubmit(false),
									className: "min-h-11 rounded-full bg-gold px-6 text-primary-foreground shadow-glow",
									children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-4 w-4" }), t("პასუხის შემოწმება")]
								})
							})]
						}),
						hintText && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							role: "note",
							className: "rounded-2xl border border-primary/30 bg-primary/10 px-4 py-3 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold text-primary",
								children: t("სასწავლო მინიშნება")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1",
								children: lt(hintText, lang)
							})]
						}),
						lastError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							role: "alert",
							className: "rounded-2xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "mt-0.5 h-4 w-4 shrink-0 text-destructive" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: lastError.message })]
							}), lastError.canFallbackDeterministic && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								size: "sm",
								variant: "outline",
								onClick: () => {
									setUseAiEval(false);
									handleSubmit(true);
								},
								className: "min-h-10 rounded-full",
								children: t("სტანდარტული შეფასებით გაგრძელება")
							})]
						}),
						stepEval && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"aria-live": "polite",
							className: cn("rounded-2xl border p-4 space-y-2.5", stepEval.passed ? "border-verified/40 bg-verified/10" : "border-amber-500/40 bg-amber-500/10"),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1.5 text-sm font-semibold",
										children: [stepEval.passed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-verified" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "h-4 w-4 text-amber-400" }), stepEval.passed ? t("ეტაპი ჩაბარებულია") : t("სცადე კიდევ ერთხელ (ჯარიმის გარეშე)")]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs text-muted-foreground tabular-nums",
										children: [
											stepEval.evaluator === "ai_assisted" ? t("AI სავარჯიშო შეფასება") : t("სტანდარტული რუბრიკა"),
											" ",
											"· ",
											stepEval.score,
											"%"
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm",
									children: lt(stepEval.feedback, lang)
								}),
								stepEval.criteriaMet.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "space-y-1 text-xs text-foreground/90",
									children: stepEval.criteriaMet.map((c, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["✓ ", lt(c, lang)] }, idx))
								}),
								stepEval.criteriaMissed.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "space-y-1 text-xs text-muted-foreground",
									children: stepEval.criteriaMissed.map((c, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["• ", lt(c, lang)] }, idx))
								}),
								stepEval.naturalAlternative && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									dir: mission.targetLang === "he" ? "rtl" : "ltr",
									lang: mission.targetLang,
									className: "rounded-xl bg-background/60 px-3 py-2 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-muted-foreground",
										children: [t("მაგალითი"), ": "]
									}), stepEval.naturalAlternative]
								}),
								!stepEval.passed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "pt-1",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "button",
										size: "sm",
										variant: "outline",
										onClick: () => setResponseText((p) => p),
										className: "min-h-10 gap-1.5 rounded-full",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), t("პასუხის გაუმჯობესება")]
									})
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "rounded-3xl luxury-surface p-5 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-base font-semibold",
								children: t("დიალოგის მიმდინარეობა")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted-foreground",
								children: lt(mission.partnerRole, lang)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-2.5 max-h-[28rem] overflow-y-auto pe-1",
							children: attempt.transcript.map((turn) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: cn("rounded-2xl px-3.5 py-2.5 text-sm", turn.role === "learner" ? "bg-primary/12 border border-primary/25 ms-4" : turn.role === "partner" ? "bg-secondary/75 border border-border me-4" : "bg-secondary/40 text-xs text-muted-foreground"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 text-[11px] text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: turn.role === "learner" ? lt(mission.learnerRole, lang) : turn.role === "partner" ? lt(mission.partnerRole, lang) : t("კონტექსტი") }), turn.aiAssisted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("AI სავარჯიშო კონტენტი") })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									dir: "auto",
									className: "mt-1 whitespace-pre-line",
									children: turn.text
								})]
							}, turn.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "border-t border-border/60 pt-3 text-xs text-muted-foreground",
							children: lt(mission.safetyNote, lang)
						})
					]
				})]
			})
		]
	});
}
var targetOf = (src) => {
	const p = getSettings().target;
	return src !== p ? p : src === "ka" ? "en" : "ka";
};
/** Unique Hebrew words of a text, most frequent first, without one-letter tokens. */
function hebrewWords(text, max = 15) {
	const count = /* @__PURE__ */ new Map();
	for (const raw of text.split(/[\s\u05BE]+/)) {
		const norm = normalizeWord(raw.replace(/[^\u0590-\u05FF]/g, ""));
		if (norm.length < 2 || detectLang(norm) !== "he") continue;
		const cur = count.get(norm);
		if (cur) cur.n++;
		else count.set(norm, {
			word: norm,
			n: 1
		});
	}
	return [...count.values()].sort((a, b) => b.n - a.n).slice(0, max).map((c) => c.word);
}
function lookup(word) {
	return getResult(word, "he", targetOf("he"));
}
function requestWords(words, context) {
	return whenReady(words.map((text) => ({
		text,
		src: "he"
	})), targetOf, context.slice(0, 400), getSettings().aiConsent, 25e3);
}
/** Saves every word that has a translation; words without one are returned, never guessed. */
async function saveWords(words, context) {
	await requestWords(words, context);
	const target = targetOf("he");
	let added = 0, existing = 0;
	const unavailable = [];
	for (const word of words) {
		const r = getResult(word, "he", target);
		if (r?.status !== "ok") {
			unavailable.push(word);
			continue;
		}
		if (addWord({
			id: keyOf(word, "he", target),
			word,
			meaning: r.t,
			src: "he",
			target,
			source: r.source,
			example: sentenceAround(context, word),
			...r.pos ? { pos: r.pos } : {}
		})) added++;
		else existing++;
	}
	return {
		added,
		existing,
		unavailable
	};
}
function PhotoScanMissions() {
	const t = useT();
	useTranslationVersion();
	const settings = useSettings();
	const profile = useActiveProfile();
	const progress = useProgress(profile.id);
	const ocr = useServerFn(ocrImages);
	const camRef = (0, import_react.useRef)(null);
	const fileRef = (0, import_react.useRef)(null);
	const [active, setActive] = (0, import_react.useState)(MISSIONS[0].id);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [found, setFound] = (0, import_react.useState)(null);
	const done = MISSIONS.filter((m) => missionDone(progress, m.id)).length;
	const run = async (f) => {
		setBusy(true);
		setError(null);
		setFound(null);
		try {
			if (!f.type.startsWith("image/")) {
				setError(t("აირჩიე ფოტო."));
				return;
			}
			const url = await imageFileToDataUrl(f, {
				grayscale: false,
				contrast: 1.2
			});
			const r = await ocr({ data: { images: [url] } });
			if (r.error) {
				setError(t(OCR_ERRORS[r.error] ?? OCR_ERRORS["unavailable"] ?? "ფაილის დამუშავება ვერ მოხერხდა."));
				return;
			}
			const text = r.paragraphs.map((p) => p.text).join("\n");
			const words = hebrewWords(text, 12);
			if (words.length === 0) {
				setError(t("ფოტოზე ებრაული სიტყვა ვერ ვიპოვე. სცადე უფრო ახლოს და მკაფიოდ."));
				return;
			}
			const first = !missionDone(progress, active);
			const saved = await saveWords(words, text);
			if (first) {
				completeMission(profile.id, active);
				earn(profile.id, "mission", 20);
				recordLearningEvent({
					profileId: profile.id,
					targetLang: "he",
					skill: "vocabulary",
					eventKind: "completion",
					source: "missions",
					score: null,
					passed: null,
					itemId: `mission:${active}`,
					conditions: { aiAssisted: true },
					summary: active
				});
				toast.success(t("მისია შესრულდა! +{n} XP", { n: 20 }));
			}
			setFound({
				mission: active,
				words,
				added: saved.added,
				unavailable: saved.unavailable
			});
		} catch {
			setError(t("ფაილის დამუშავება ვერ მოხერხდა."));
		} finally {
			setBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-labelledby": "photo-missions-heading",
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				id: "photo-missions-heading",
				className: "font-display text-2xl font-bold",
				children: t("ფოტო-მისიები")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted-foreground",
				children: t("იპოვე ებრაული წარწერა შენ გარშემო, გადაუღე ფოტო და ნაპოვნი სიტყვები ლექსიკონში გადავა. მისიები ყოველ კვირას თავიდან იწყება.")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs text-muted-foreground",
				children: t("ფოტო-მისიების XP ინახება ლოკალურად ამ ბრაუზერში.")
			})
		] }), !settings.aiConsent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-3xl luxury-surface p-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t("მისიისთვის ფოტო იგზავნება AI სერვისზე, AI დამუშავება კი გამორთულია.") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "outline",
				className: "mt-3 min-h-11 rounded-full",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/settings",
					children: t("პარამეტრებში ჩართვა")
				})
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm tabular-nums",
				children: [
					t("ამ კვირაში შესრულებულია"),
					":",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", {
						"data-testid": "missions-done",
						children: [
							done,
							" / ",
							MISSIONS.length
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "grid gap-3 sm:grid-cols-2",
				children: MISSIONS.map((m) => {
					const ok = missionDone(progress, m.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"aria-pressed": active === m.id,
						"data-done": ok,
						onClick: () => setActive(m.id),
						className: cn("press grid h-full w-full grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-3xl p-4 text-start", active === m.id ? "luxury-card border-primary shadow-glow" : "luxury-surface"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("grid h-10 w-10 shrink-0 place-items-center rounded-2xl", ok ? "bg-verified/15 text-verified" : "bg-gold text-primary-foreground"),
							children: ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-5 w-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-5 w-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block font-semibold",
								children: t(m.title)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-sm text-muted-foreground",
								children: t(m.text)
							})]
						})]
					}) }, m.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl luxury-card p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-xl font-semibold",
						children: t(MISSIONS.find((m) => m.id === active)?.title ?? "")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								ref: camRef,
								type: "file",
								accept: "image/*",
								capture: "environment",
								className: "hidden",
								onChange: (e) => {
									const f = e.target.files?.[0];
									if (f) run(f);
									e.target.value = "";
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								ref: fileRef,
								type: "file",
								accept: "image/*",
								"data-testid": "mission-file",
								className: "hidden",
								onChange: (e) => {
									const f = e.target.files?.[0];
									if (f) run(f);
									e.target.value = "";
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								className: "min-h-11 rounded-full bg-gold",
								disabled: busy,
								onClick: () => camRef.current?.click(),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, {}),
									" ",
									t("ფოტოს გადაღება")
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								className: "min-h-11 rounded-full",
								disabled: busy,
								onClick: () => fileRef.current?.click(),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileImage, {}),
									" ",
									t("ფოტოს ატვირთვა")
								]
							})
						]
					}),
					busy && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 flex items-center gap-2 text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }),
							" ",
							t("ებრაულ სიტყვებს ვეძებ…")
						]
					}),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "alert",
						className: "mt-4 text-destructive",
						children: t(error)
					}),
					found && found.mission === active && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "animate-rise mt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm",
							children: [
								t("ნაპოვნია {n} სიტყვა", { n: found.words.length }),
								" ·",
								" ",
								t("ლექსიკონში დაემატა {n} სიტყვა", { n: found.added })
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 grid gap-2 sm:grid-cols-2",
							children: found.words.map((w) => {
								const r = lookup(w);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-2xl bg-secondary px-4 py-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										dir: "rtl",
										lang: "he",
										className: "font-read text-2xl",
										children: w
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate text-sm",
										children: r?.status === "ok" ? r.t : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-muted-foreground",
											children: t("თარგმანი მიუწვდომელია")
										})
									})]
								}, w);
							})
						})]
					})
				]
			})
		] })]
	});
}
var uiLangSchema = _enum([
	"ka",
	"en",
	"he"
]).default("ka");
var tierSchema = _enum([
	"supported",
	"standard",
	"independent"
]).default("standard");
var skillHintSchema = object({
	skill: _enum([
		"vocabulary",
		"grammar",
		"reading",
		"listening",
		"writing",
		"speaking",
		"pronunciation",
		"pragmatic"
	]),
	band: _enum([
		"insufficient_evidence",
		"foundational",
		"developing",
		"functional",
		"proficient"
	]),
	scoreEstimate: number().nullable()
});
var missionStart = createServerFn({ method: "POST" }).inputValidator((d) => object({
	profileId: string().trim().min(1).max(64).default("parent"),
	missionId: string().trim().min(1).max(64),
	difficulty: tierSchema,
	resumeAttemptId: string().trim().max(120).optional(),
	completedMissionIds: array(string().trim().max(64)).max(32).default([]),
	skills: array(skillHintSchema).max(8).default([])
}).parse(d)).handler(createSsrRpc("2d4ac29bc78d2a2afe9c9edf85eb2ab67487f3ac5889c28a102f4f7a1ac1cd4e"));
var missionHint = createServerFn({ method: "POST" }).inputValidator((d) => object({
	profileId: string().trim().min(1).max(64).default("parent"),
	attemptId: string().trim().min(4).max(120),
	stepId: string().trim().min(1).max(64)
}).parse(d)).handler(createSsrRpc("3126998cad3abbe3a363cd4894030ae2932c171c2f581e9208484b49f029a7d7"));
var missionSubmitStep = createServerFn({ method: "POST" }).inputValidator((d) => object({
	profileId: string().trim().min(1).max(64).default("parent"),
	attemptId: string().trim().min(4).max(120),
	stepId: string().trim().min(1).max(64),
	idempotencyKey: string().trim().min(4).max(160),
	choiceId: string().trim().max(40).optional(),
	responseText: string().max(1200).optional(),
	uiLang: uiLangSchema,
	useAiEvaluation: boolean().default(false),
	aiConsent: boolean().default(false),
	childSafe: boolean().default(false)
}).parse(d)).handler(createSsrRpc("5072d6d9ccf4fe185b783f31f75a455166112a83e9d9608d10d6df09d65a4e7f"));
var missionComplete = createServerFn({ method: "POST" }).inputValidator((d) => object({
	profileId: string().trim().min(1).max(64).default("parent"),
	attemptId: string().trim().min(4).max(120)
}).parse(d)).handler(createSsrRpc("c245fc2f80ffb56c4b3d7c4f9100a179763daadb8767627243f0446ffbb0eeda"));
var missionReflection = createServerFn({ method: "POST" }).inputValidator((d) => object({
	profileId: string().trim().min(1).max(64).default("parent"),
	attemptId: string().trim().min(4).max(120),
	reflectionNote: string().max(600).optional(),
	realWorldTryNote: string().max(600).optional(),
	uiLang: uiLangSchema,
	childSafe: boolean().default(false)
}).parse(d)).handler(createSsrRpc("8beea4aa4ffa4b7afc5f8f695e7095cc04132fbc5274d5e91393af738bb4fc99"));
var missionCloudList = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({ profileId: string().trim().min(1).max(64).default("parent") }).parse(d ?? {})).handler(createSsrRpc("7688df1326b02304d0bba12db6d789d1b3dba588ae7e315737bbd94f3c339940"));
var missionSavePrefs = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	profileId: string().trim().min(1).max(64).default("parent"),
	dismissedMissionIds: array(string().trim().max(64)).max(32),
	preferredTier: tierSchema
}).parse(d)).handler(createSsrRpc("8efdac9d2c26a8b07ef10e5fd68b3b15ddc87679544167cf636504061ec5d61f"));
function MeridianMotif() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		"aria-hidden": "true",
		viewBox: "0 0 80 80",
		className: "hidden h-16 w-16 shrink-0 text-primary/70 sm:block",
		fill: "none",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "40",
				cy: "40",
				r: "34",
				stroke: "currentColor",
				strokeWidth: "1.25",
				strokeDasharray: "3 4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
				cx: "40",
				cy: "40",
				rx: "18",
				ry: "34",
				stroke: "currentColor",
				strokeWidth: "1.1"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M6 40h68",
				stroke: "currentColor",
				strokeWidth: "1.1"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "40",
				cy: "40",
				r: "4",
				fill: "currentColor"
			})
		]
	});
}
function MissionsPage() {
	const t = useT();
	const { lang } = useUiLang();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-6xl px-4 py-8 lg:px-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "flex items-start justify-between gap-6 border-b border-border/70 pb-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-medium tracking-wide text-primary",
						children: t("რეალური სიტუაციების პრაქტიკა · სიმულაცია და ფოტო-მისიები")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-1.5 font-display text-4xl font-bold tracking-tight md:text-5xl",
						children: lang === "ka" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							t("ნამდვილი ცხოვრების"),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gold",
								children: t("მისიები")
							})
						] }) : t("ნამდვილი ცხოვრების მისიები")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-muted-foreground",
						children: t("ივარჯიშე ყოველდღიურ, სამგზავრო, სასწავლო და სამუშაო სცენარებში ეტაპობრივი უკუკავშირით — ან შეასრულე კვირის ფოტო-მისიები შენ გარშემო.")
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MeridianMotif, {})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientOnly, { fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"aria-busy": "true",
			className: "mt-6 h-80 rounded-3xl luxury-card"
		}) })]
	});
}
function MissionsHub({ initialMissionId, initialTab }) {
	const t = useT();
	const { lang } = useUiLang();
	const uiLang = lang === "en" || lang === "he" ? lang : "ka";
	const auth = useAuth();
	const profile = useActiveProfile();
	const settings = useSettings();
	const progress = useProgress(profile.id);
	const events = useLearningEvents(profile.id);
	const vocab = useMyVocab(profile.id);
	const lessons = useLifeLessons(profile.id);
	const intelPrefs = useIntelligencePrefs(profile.id, profile.dailyGoalMin);
	const attempts = useMissionAttempts(profile.id);
	const dismissedIds = useDismissedMissions(profile.id);
	const callStart = useServerFn(missionStart);
	const callHint = useServerFn(missionHint);
	const callSubmit = useServerFn(missionSubmitStep);
	const callComplete = useServerFn(missionComplete);
	const callReflect = useServerFn(missionReflection);
	const callCloudList = useServerFn(missionCloudList);
	const callSavePrefs = useServerFn(missionSavePrefs);
	const [stage, setStage] = (0, import_react.useState)(() => initialMissionId && getPublicMission(initialMissionId) ? "briefing" : "discovery");
	const [selectedMission, setSelectedMission] = (0, import_react.useState)(() => initialMissionId ? getPublicMission(initialMissionId) ?? null : null);
	const [activeAttempt, setActiveAttempt] = (0, import_react.useState)(null);
	const [resumeTarget, setResumeTarget] = (0, import_react.useState)(void 0);
	const [domainFilter, setDomainFilter] = (0, import_react.useState)(initialTab === "photo" ? "photo_scan" : "all");
	const [langFilter, setLangFilter] = (0, import_react.useState)("all");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [hintText, setHintText] = (0, import_react.useState)(null);
	const [lastEvaluation, setLastEvaluation] = (0, import_react.useState)(null);
	const [lastError, setLastError] = (0, import_react.useState)(null);
	const [completionReward, setCompletionReward] = (0, import_react.useState)({
		xpAwarded: 0,
		alreadyClaimed: false,
		rewardVerified: false
	});
	(0, import_react.useEffect)(() => {
		if (!auth.user) return;
		let cancelled = false;
		callCloudList({ data: { profileId: profile.id } }).then((res) => {
			if (cancelled) return;
			replaceCloudMissionAttempts(profile.id, res.attempts);
			replaceCloudMissionPreferences(profile.id, res.dismissedMissionIds, res.preferredTier, res.preferencesUpdatedAt);
			replaceCloudVerifiedClaims(profile.id, res.claims);
		}).catch(() => {});
		return () => {
			cancelled = true;
		};
	}, [
		auth.user,
		profile.id,
		callCloudList
	]);
	const skillProfile = (0, import_react.useMemo)(() => computeSkillProfile({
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
	const completedIds = (0, import_react.useMemo)(() => getCompletedMissionIds(profile.id, progress), [
		profile.id,
		progress,
		attempts
	]);
	const recommendations = (0, import_react.useMemo)(() => recommendMissions({
		skills: skillProfile.skills,
		prefs: intelPrefs,
		vocab,
		completedMissionIds: completedIds,
		dismissedMissionIds: dismissedIds
	}), [
		skillProfile.skills,
		intelPrefs,
		vocab,
		completedIds,
		dismissedIds
	]);
	const persistPrefsCloud = (nextDismissed, tier = "standard") => {
		if (!auth.user) return;
		callSavePrefs({ data: {
			profileId: profile.id,
			dismissedMissionIds: nextDismissed,
			preferredTier: tier
		} }).catch(() => {});
	};
	const handleDismissRec = (missionId) => {
		dismissMissionRecommendation(profile.id, missionId);
		const next = [.../* @__PURE__ */ new Set([...dismissedIds, missionId])];
		persistPrefsCloud(next);
	};
	const handleRestoreRecs = () => {
		restoreDismissedMissions(profile.id);
		persistPrefsCloud([]);
	};
	const handleSelectMission = (mission, resume) => {
		setSelectedMission(mission);
		setResumeTarget(resume);
		setHintText(null);
		setLastError(null);
		setLastEvaluation(null);
		setStage("briefing");
	};
	const handleStartMission = async (tier, resumeAttemptId) => {
		if (!selectedMission) return;
		setBusy(true);
		setLastError(null);
		setHintText(null);
		setLastEvaluation(null);
		try {
			const compactSkills = skillProfile.skills.map((s) => ({
				skill: s.skill,
				band: s.band,
				scoreEstimate: s.scoreEstimate
			}));
			const res = await callStart({ data: {
				profileId: profile.id,
				missionId: selectedMission.id,
				difficulty: tier,
				...resumeAttemptId ? { resumeAttemptId } : {},
				completedMissionIds: completedIds,
				skills: compactSkills
			} });
			if (!res.ok) {
				toast.error(res.unlockReason ? lt(res.unlockReason, lang) : t("მისიის დაწყება ვერ მოხერხდა."));
				return;
			}
			saveMissionAttemptLocal(res.attempt);
			setActiveAttempt(res.attempt);
			setStage("workspace");
		} catch {
			toast.error(t("მისიის დაწყება ვერ მოხერხდა."));
		} finally {
			setBusy(false);
		}
	};
	const handleRequestHint = async (stepId) => {
		if (!activeAttempt) return;
		setBusy(true);
		setLastError(null);
		try {
			const res = await callHint({ data: {
				profileId: profile.id,
				attemptId: activeAttempt.attemptId,
				stepId
			} });
			if (!res.ok) {
				toast.error(t("მინიშნების ჩატვირთვა ვერ მოხერხდა."));
				return;
			}
			setHintText(res.hint);
			setActiveAttempt(res.attempt);
			saveMissionAttemptLocal(res.attempt);
		} catch {
			toast.error(t("მინიშნების ჩატვირთვა ვერ მოხერხდა."));
		} finally {
			setBusy(false);
		}
	};
	const handleSubmitStep = async (args) => {
		if (!activeAttempt) return;
		setBusy(true);
		setLastError(null);
		try {
			const idem = `step_${activeAttempt.attemptId}_${args.stepId}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
			const res = await callSubmit({ data: {
				profileId: profile.id,
				attemptId: activeAttempt.attemptId,
				stepId: args.stepId,
				idempotencyKey: idem,
				...args.choiceId ? { choiceId: args.choiceId } : {},
				...args.responseText !== void 0 ? { responseText: args.responseText } : {},
				uiLang,
				useAiEvaluation: args.useAiEvaluation,
				aiConsent: settings.aiConsent,
				childSafe: profile.kind === "child"
			} });
			if (!res.ok) {
				if (res.error === "ai_unavailable") setLastError({
					code: res.error,
					message: t("AI შეფასება ამჟამად მიუწვდომელია ან კონფიგურირებული არ არის. შეგიძლია გააგრძელო სტანდარტული რუბრიკით."),
					canFallbackDeterministic: true
				});
				else if (res.error === "ai_consent_required") setLastError({
					code: res.error,
					message: t("AI შეფასებისთვის საჭიროა პარამეტრებში AI თანხმობის ჩართვა, ან გამოიყენე სტანდარტული შეფასება."),
					canFallbackDeterministic: true
				});
				else if (res.error === "pii_detected" || res.error === "safety_blocked") setLastError({
					code: res.error,
					message: typeof res.message === "string" ? res.message : lt(res.message, lang) || t("უსაფრთხოების შეზღუდვა: გთხოვ ჩაასწორო ტექსტი.")
				});
				else setLastError({
					code: res.error,
					message: t("პასუხის შემოწმება ვერ მოხერხდა.")
				});
				return;
			}
			setActiveAttempt(res.attempt);
			saveMissionAttemptLocal(res.attempt);
			setLastEvaluation(res.evaluation);
			if (res.evaluation.passed) setHintText(null);
			recordLearningEvent(res.learningEventDraft);
		} catch {
			setLastError({
				code: "network",
				message: t("პასუხის შემოწმება ვერ მოხერხდა.")
			});
		} finally {
			setBusy(false);
		}
	};
	const handleFinishMission = async () => {
		if (!activeAttempt || !selectedMission) return;
		setBusy(true);
		try {
			const res = await callComplete({ data: {
				profileId: profile.id,
				attemptId: activeAttempt.attemptId
			} });
			if (!res.ok) {
				toast.error(t("დასრულებამდე ყველა ეტაპი უნდა იყოს ჩაბარებული."));
				return;
			}
			const periodKey = res.periodKey || missionPeriodKey();
			const localAlreadyClaimed = hasLocalPeriodClaim(profile.id, selectedMission.id, periodKey);
			const grantedXp = res.rewardVerified ? !res.alreadyClaimed ? res.xpAwarded : 0 : !res.alreadyClaimed && !localAlreadyClaimed ? res.xpAwarded : 0;
			if (grantedXp > 0) {
				completeMission(profile.id, selectedMission.id);
				earn(profile.id, "mission", grantedXp);
				markPeriodClaimedLocal(profile.id, selectedMission.id, periodKey, res.attempt.attemptId, grantedXp, res.rewardVerified);
				toast.success(t("მისია შესრულდა! +{n} XP", { n: grantedXp }));
			} else completeMission(profile.id, selectedMission.id);
			recordLearningEvent({
				profileId: profile.id,
				targetLang: selectedMission.targetLang,
				skill: selectedMission.requiredSkills[0] ?? "pragmatic",
				eventKind: "completion",
				source: "missions",
				score: res.attempt.score,
				passed: true,
				itemId: `mission:${selectedMission.id}`,
				conditions: {
					hintUsed: res.attempt.hintsUsed > 0,
					retries: res.attempt.retriesCount,
					difficulty: selectedMission.cefrMin,
					aiAssisted: res.attempt.evaluationMode === "ai_assisted",
					novelContext: true
				},
				summary: selectedMission.id
			});
			saveMissionAttemptLocal(res.attempt);
			setActiveAttempt(res.attempt);
			setCompletionReward({
				xpAwarded: grantedXp,
				alreadyClaimed: grantedXp === 0,
				rewardVerified: res.rewardVerified
			});
			setStage("completion");
		} catch {
			toast.error(t("მისიის დასრულება ვერ მოხერხდა."));
		} finally {
			setBusy(false);
		}
	};
	const handleSaveReflection = async (args) => {
		if (!activeAttempt) return false;
		try {
			const res = await callReflect({ data: {
				profileId: profile.id,
				attemptId: activeAttempt.attemptId,
				...args.reflectionNote !== void 0 ? { reflectionNote: args.reflectionNote } : {},
				...args.realWorldTryNote !== void 0 ? { realWorldTryNote: args.realWorldTryNote } : {},
				uiLang,
				childSafe: profile.kind === "child"
			} });
			if (!res.ok) {
				toast.error(typeof res.message === "string" ? res.message : lt(res.message, lang) || t("შენიშვნის შენახვა ვერ მოხერხდა."));
				return false;
			}
			setActiveAttempt(res.attempt);
			saveMissionAttemptLocal(res.attempt);
			if (args.realWorldTryNote?.trim() && selectedMission) recordLearningEvent({
				profileId: profile.id,
				targetLang: selectedMission.targetLang,
				skill: selectedMission.requiredSkills[0] ?? "pragmatic",
				eventKind: "self_report",
				source: "self_report",
				score: null,
				passed: null,
				itemId: `mission:self:${selectedMission.id}`,
				conditions: { novelContext: true },
				summary: `${selectedMission.id} (unverified real-world try)`
			});
			return true;
		} catch {
			toast.error(t("შენიშვნის შენახვა ვერ მოხერხდა."));
			return false;
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-6 space-y-10",
		children: [
			!auth.user && stage === "discovery" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-2xl border border-border bg-secondary/40 px-4 py-2.5 text-xs text-muted-foreground",
				children: t("პროგრესი ინახება ამ ბრაუზერში. მოწყობილობებს შორის სინქრონიზაციისთვის შედი ანგარიშში.")
			}),
			stage === "discovery" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MissionDiscovery, {
				recommendations,
				dismissedIds,
				onDismissRec: handleDismissRec,
				onRestoreRecs: handleRestoreRecs,
				domainFilter,
				onDomainFilter: setDomainFilter,
				langFilter,
				onLangFilter: setLangFilter,
				completedIds,
				attempts,
				skills: skillProfile.skills,
				onSelectMission: handleSelectMission
			}), (domainFilter === "all" || domainFilter === "photo_scan") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhotoScanMissions, {})] }),
			stage === "briefing" && selectedMission && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MissionBriefing, {
				mission: selectedMission,
				skills: skillProfile.skills,
				resumeAttempt: resumeTarget,
				preferNoAudio: intelPrefs.preferNoAudio,
				aiConsent: settings.aiConsent,
				loading: busy,
				onBack: () => setStage("discovery"),
				onStart: (tier, resumeId) => void handleStartMission(tier, resumeId)
			}),
			stage === "workspace" && selectedMission && activeAttempt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MissionWorkspace, {
				mission: selectedMission,
				attempt: activeAttempt,
				aiConsent: settings.aiConsent,
				preferNoAudio: intelPrefs.preferNoAudio,
				preferNoMic: intelPrefs.preferNoMic,
				busy,
				hintText,
				lastError,
				lastEvaluation,
				onExitPause: () => setStage("discovery"),
				onRequestHint: (stepId) => void handleRequestHint(stepId),
				onSubmitStep: (args) => void handleSubmitStep(args),
				onFinishMission: () => void handleFinishMission()
			}),
			stage === "completion" && selectedMission && activeAttempt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MissionCompletion, {
				mission: selectedMission,
				attempt: activeAttempt,
				xpAwarded: completionReward.xpAwarded,
				alreadyClaimed: completionReward.alreadyClaimed,
				rewardVerified: completionReward.rewardVerified,
				onSaveReflection: handleSaveReflection,
				onPracticeAgain: () => {
					setResumeTarget(void 0);
					setStage("briefing");
				},
				onBackToCatalog: () => setStage("discovery")
			})
		]
	});
}
//#endregion
export { MissionsHub, MissionsPage as component };
