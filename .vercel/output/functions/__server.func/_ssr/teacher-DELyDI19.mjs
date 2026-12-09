import { o as __toESM } from "../_runtime.mjs";
import { C as ClientOnly, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { g as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as useServerFn } from "./useServerFn-CrZF2pjq.mjs";
import { c as useT, l as useUiLang } from "./i18n-DpByRiPL.mjs";
import { j as useProgress, s as detectLang, v as normalizeWord } from "./missions-DGhkoEth.mjs";
import { E as computeSkillProfile, G as speak, I as recordLearningEvent, P as listenOnce, X as useLearningEvents, Y as useIntelligencePrefs, b as canListen, d as SELF_LEVEL_LABEL_KEY, l as GOAL_LABEL_KEY, x as canSpeak } from "./passport-Dc3nveY2.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { An as Activity, B as RefreshCw, D as ShieldCheck, Dn as ArrowRight, Dt as GraduationCap, G as Plane, Jt as Compass, L as RotateCcw, Lt as FileCheckCorner, Mt as Flag, O as ShieldAlert, T as ShoppingBasket, Tt as History, U as Plus, Xt as Cloud, Y as PenLine, Yt as Coffee, Zt as Clock, _ as Stethoscope, _n as BookmarkPlus, a as Volume2, an as CircleAlert, b as SpellCheck, d as TriangleAlert, dn as Camera, en as CircleQuestionMark, gn as Brain, gt as Lightbulb, hn as Briefcase, in as CircleCheck, j as Send, l as UserCheck, ln as Check, lt as MapPinned, m as Trash2, n as X, nn as CirclePlay, nt as Mic, pt as LoaderCircle, rn as CirclePause, vn as BookmarkCheck, x as Sparkles, y as Square, yn as BookOpen, yt as Languages } from "../_libs/lucide-react.mjs";
import { t as supabase } from "./client-Bfdk5EIj.mjs";
import { t as Button } from "./button-Bw0yELZO.mjs";
import { m as useActiveProfile } from "./profiles-CMjFNETm.mjs";
import { m as useMyVocab, o as hasWord, t as addWord } from "./vocab-DSQQjjdV.mjs";
import { t as Textarea } from "./textarea-DwLvULbt.mjs";
import { c as takeSceneTargetLang, s as takeScene } from "./handoff-DGl5k-3k.mjs";
import { t as Input } from "./input-BMa0P1yt.mjs";
import { t as Switch } from "./switch-FKj4OYXN.mjs";
import { r as useAuth } from "./auth-Ji5LT-8T.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Dropdown } from "./Dropdown-1hUXRQLw.mjs";
import { C as useLifeLessons } from "./life-lesson-D2EF_sgf.mjs";
import { a as useSettings } from "./settings-CaKnb7jx.mjs";
import { t as FeatureGate } from "./FeatureGate-Ckb7OXRh.mjs";
import { n as buildPronunciationMemoryObservation, r as hasRealAcousticMetrics, t as PRONUNCIATION_CAPABILITIES } from "./pronunciation-rdRl3aLZ.mjs";
import { A as useTutorPrefs, C as submitTutorFeedback, D as updateTutorMemory, E as tutorTranscribeVoice, O as updateTutorPrefs, S as selectActiveMemoriesForPrompt, T as tutorSummarizeSession, _ as listCloudTutorState, a as TUTOR_MODES, b as replaceTutorState, d as deleteCloudTutorData, f as deleteTutorMemory, i as MEMORY_ORIGIN_LABEL, j as useTutorSessions, k as useTutorMemories, l as clearTutorMemoriesForProfile, n as CORRECTION_PREF_LABEL, o as addTutorMemory, p as deleteTutorSession, r as MEMORY_CATEGORY_LABEL, s as buildSummaryIdempotencyKey, t as CORRECTION_CATEGORY_LABEL, u as createTutorSession, v as mergeTutorMemories, w as syncTutorState, x as saveTutorSession, y as mergeTutorSessions } from "./tutor.functions-Dk9JZWlO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/teacher-DELyDI19.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CATEGORIES = [
	"goal",
	"topic",
	"vocab_pattern",
	"grammar_pattern",
	"session_note"
];
var LANG_LABEL = {
	he: "עברית",
	en: "English",
	ka: "ქართული"
};
function formatExpiry(ts) {
	try {
		return new Date(ts).toLocaleDateString(void 0, {
			month: "short",
			day: "numeric"
		});
	} catch {
		return "";
	}
}
function MemoryPanel({ targetLang, level, prefs, intelPrefs, memories, onToggleGlobalPause, onAddMemory, onUpdateMemory, onDeleteMemory, onClearAllMemories }) {
	const t = useT();
	const [adding, setAdding] = (0, import_react.useState)(false);
	const [newCategory, setNewCategory] = (0, import_react.useState)("goal");
	const [newContent, setNewContent] = (0, import_react.useState)("");
	const [newReason, setNewReason] = (0, import_react.useState)("");
	const [editingId, setEditingId] = (0, import_react.useState)(null);
	const [editCategory, setEditCategory] = (0, import_react.useState)("goal");
	const [editContent, setEditContent] = (0, import_react.useState)("");
	const [editReason, setEditReason] = (0, import_react.useState)("");
	const [confirmClear, setConfirmClear] = (0, import_react.useState)(false);
	const langMemories = memories.filter((m) => m.targetLang === targetLang);
	const otherLangCount = memories.length - langMemories.length;
	const submitNew = () => {
		const clean = newContent.trim();
		if (!clean) return;
		onAddMemory({
			category: newCategory,
			content: clean,
			reason: newReason.trim() || t("დამატებულია მოსწავლის მიერ")
		});
		setNewContent("");
		setNewReason("");
		setAdding(false);
	};
	const beginEdit = (m) => {
		setEditingId(m.id);
		setEditCategory(m.category);
		setEditContent(m.content);
		setEditReason(m.reason);
	};
	const saveEdit = (id) => {
		const clean = editContent.trim();
		if (!clean) return;
		onUpdateMemory(id, {
			category: editCategory,
			content: clean,
			reason: editReason.trim() || t("განახლებულია მოსწავლის მიერ")
		});
		setEditingId(null);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		"aria-label": t("სასწავლო მეხსიერება"),
		className: "space-y-4 rounded-3xl luxury-card p-4 sm:p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex items-start justify-between gap-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "flex items-center gap-2 font-display text-lg font-semibold text-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brain, { className: "h-4.5 w-4.5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("სასწავლო მეხსიერება") })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs leading-relaxed text-muted-foreground",
						children: t("მხოლოდ ის სასწავლო ფაქტები, რაც მასწავლებელს ეხმარება. შეგიძლია დააპაუზო, შეცვალო ან წაშალო ნებისმიერ დროს.")
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-border/70 bg-background-alt/70 px-3.5 py-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-xs font-semibold text-foreground",
						children: prefs.memoryPaused ? t("მეხსიერება დაპაუზებულია") : t("მეხსიერება აქტიურია")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-[11px] text-muted-foreground",
						children: prefs.memoryPaused ? t("დაპაუზებული მეხსიერება AI-ს არ ეგზავნება.") : t("მხოლოდ აქტიური სასწავლო ჩანაწერები გამოიყენება.")
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
					"aria-label": t("მეხსიერების გამოყენება"),
					checked: !prefs.memoryPaused,
					onCheckedChange: (active) => onToggleGlobalPause(!active)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl border border-border/60 bg-card/60 p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-3.5 w-3.5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("პროფილი და პარამეტრები") })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-2 space-y-1.5 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted-foreground",
								children: t("სასწავლო ენა")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "font-medium text-foreground",
								children: LANG_LABEL[targetLang]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted-foreground",
								children: t("არჩეული დონე")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "font-medium text-foreground",
								children: level
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted-foreground",
								children: t("თვითშეფასება")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "font-medium text-foreground",
								children: t(SELF_LEVEL_LABEL_KEY[intelPrefs.selfReportedLevel])
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted-foreground",
								children: t("მიზანი")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "font-medium text-foreground",
								children: t(GOAL_LABEL_KEY[intelPrefs.learningGoal])
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted-foreground",
								children: t("შესწორების სტილი")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "font-medium text-foreground",
								children: t(CORRECTION_PREF_LABEL[prefs.correctionPref])
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-2.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground",
							children: [
								t("შენახული ჩანაწერები"),
								" (",
								langMemories.length,
								")"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "outline",
							size: "sm",
							className: "h-7 rounded-full px-2.5 text-xs",
							onClick: () => setAdding((v) => !v),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("დამატება") })]
						})]
					}),
					adding && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2 rounded-2xl border border-primary/30 bg-primary/5 p-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-1",
								children: CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setNewCategory(c),
									className: cn("rounded-full border px-2 py-0.5 text-[11px] font-medium transition-colors", newCategory === c ? "border-primary bg-primary text-primary-foreground" : "border-border/70 bg-background text-muted-foreground hover:text-foreground"),
									children: t(MEMORY_CATEGORY_LABEL[c])
								}, c))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								dir: "auto",
								value: newContent,
								onChange: (e) => setNewContent(e.target.value),
								placeholder: t("რა დაიმახსოვროს მასწავლებელმა? (მაგ: ვვარჯიშობ კაფეს დიალოგებს)"),
								className: "h-8 text-xs"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								dir: "auto",
								value: newReason,
								onChange: (e) => setNewReason(e.target.value),
								placeholder: t("რატომ არის მნიშვნელოვანი? (არასავალდებულო)"),
								className: "h-8 text-xs"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-end gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									variant: "ghost",
									size: "sm",
									className: "h-7 text-xs",
									onClick: () => setAdding(false),
									children: t("გაუქმება")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									size: "sm",
									className: "h-7 rounded-full bg-gold px-3 text-xs",
									disabled: !newContent.trim(),
									onClick: submitNew,
									children: t("შენახვა")
								})]
							})
						]
					}),
					langMemories.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "rounded-2xl border border-dashed border-border/70 p-3 text-xs leading-relaxed text-muted-foreground",
						children: t("ამ ენისთვის ჯერ არაფერია დამახსოვრებული. სესიის ბოლოს შეგიძლია აირჩიო სასარგებლო დაკვირვებები ან თავად დაამატო მიზანი.")
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-2",
						children: langMemories.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							"data-testid": `memory-item-${m.id}`,
							className: cn("rounded-2xl border p-3 text-xs transition-opacity", m.paused ? "border-border/50 bg-muted/30 opacity-70" : "border-border/70 bg-background-alt/70"),
							children: editingId === m.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-wrap gap-1",
										children: CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setEditCategory(c),
											className: cn("rounded-full border px-2 py-0.5 text-[11px] font-medium transition-colors", editCategory === c ? "border-primary bg-primary text-primary-foreground" : "border-border/70 bg-background text-muted-foreground hover:text-foreground"),
											children: t(MEMORY_CATEGORY_LABEL[c])
										}, c))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										dir: "auto",
										value: editContent,
										onChange: (e) => setEditContent(e.target.value),
										"aria-label": t("მეხსიერების ტექსტი"),
										className: "h-8 text-xs"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										dir: "auto",
										value: editReason,
										onChange: (e) => setEditReason(e.target.value),
										"aria-label": t("მიზეზი"),
										className: "h-8 text-xs"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-end gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "button",
											variant: "ghost",
											size: "icon",
											className: "h-7 w-7",
											"aria-label": t("გაუქმება"),
											onClick: () => setEditingId(null),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "button",
											size: "icon",
											className: "h-7 w-7 bg-gold",
											"aria-label": t("შენახვა"),
											onClick: () => saveEdit(m.id),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" })
										})]
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded-md border border-primary/25 bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium text-primary",
											children: t(MEMORY_CATEGORY_LABEL[m.category])
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded-md border border-border/60 bg-card px-1.5 py-0.5 text-[10px] text-muted-foreground",
											children: t(MEMORY_ORIGIN_LABEL[m.origin])
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex shrink-0 items-center gap-0.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": m.paused ? t("გაგრძელება") : t("დაპაუზება"),
												title: m.paused ? t("გაგრძელება") : t("დაპაუზება"),
												onClick: () => onUpdateMemory(m.id, { paused: !m.paused }),
												className: "rounded-md p-1 text-muted-foreground transition-colors hover:text-primary",
												children: m.paused ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePlay, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CirclePause, { className: "h-3.5 w-3.5" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": t("რედაქტირება"),
												title: t("რედაქტირება"),
												onClick: () => beginEdit(m),
												className: "rounded-md p-1 text-muted-foreground transition-colors hover:text-primary",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "h-3.5 w-3.5" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": t("წაშლა"),
												title: t("წაშლა"),
												onClick: () => onDeleteMemory(m.id),
												className: "rounded-md p-1 text-muted-foreground transition-colors hover:text-destructive",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									dir: "auto",
									className: "mt-1.5 font-medium leading-snug text-foreground",
									children: m.content
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									dir: "auto",
									className: "mt-1 text-[11px] leading-relaxed text-muted-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-medium",
											children: [t("რატომ"), ":"]
										}),
										" ",
										m.reason
									]
								}),
								m.expiresAt !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 flex items-center gap-1 text-[10px] text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										t("ავტო-ვადა"),
										": ",
										formatExpiry(m.expiresAt)
									] })]
								})
							] })
						}, m.id))
					}),
					otherLangCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[11px] text-muted-foreground",
						children: [
							t("სხვა ენების ჩანაწერები"),
							": ",
							otherLangCount
						]
					}),
					memories.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pt-1",
						children: confirmClear ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2 rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-destructive",
								children: t("წაიშალოს ყველა მეხსიერება?")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									variant: "ghost",
									size: "sm",
									className: "h-6 px-2 text-xs",
									onClick: () => setConfirmClear(false),
									children: t("არა")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									variant: "destructive",
									size: "sm",
									className: "h-6 px-2 text-xs",
									onClick: () => {
										setConfirmClear(false);
										onClearAllMemories();
									},
									children: t("დიახ, წაშალე")
								})]
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "ghost",
							size: "sm",
							className: "h-7 w-full justify-center text-xs text-muted-foreground hover:text-destructive",
							onClick: () => setConfirmClear(true),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("მეხსიერების გასუფთავება") })]
						})
					})
				]
			})
		]
	});
}
function mixToMono(channels) {
	if (channels.length === 0) return /* @__PURE__ */ new Float32Array(0);
	if (channels.length === 1) return channels[0];
	const len = channels[0].length;
	const out = new Float32Array(len);
	const count = channels.length;
	for (let i = 0; i < len; i++) {
		let sum = 0;
		for (let ch = 0; ch < count; ch++) sum += channels[ch][i] ?? 0;
		out[i] = sum / count;
	}
	return out;
}
function downsampleLinear(samples, fromRate, toRate) {
	if (samples.length === 0 || fromRate <= 0 || toRate <= 0 || fromRate === toRate) return samples;
	const ratio = fromRate / toRate;
	const outLength = Math.max(1, Math.round(samples.length / ratio));
	const out = new Float32Array(outLength);
	for (let i = 0; i < outLength; i++) {
		const pos = i * ratio;
		const idx = Math.floor(pos);
		const frac = pos - idx;
		const s0 = samples[idx] ?? 0;
		const s1 = samples[Math.min(idx + 1, samples.length - 1)] ?? s0;
		out[i] = s0 + (s1 - s0) * frac;
	}
	return out;
}
function encodePcm16MonoWav(samples, sampleRate = 16e3) {
	const numSamples = samples.length;
	const dataBytes = numSamples * 2;
	const buffer = new ArrayBuffer(44 + dataBytes);
	const view = new DataView(buffer);
	const writeStr = (offset, s) => {
		for (let i = 0; i < s.length; i++) view.setUint8(offset + i, s.charCodeAt(i));
	};
	writeStr(0, "RIFF");
	view.setUint32(4, 36 + dataBytes, true);
	writeStr(8, "WAVE");
	writeStr(12, "fmt ");
	view.setUint32(16, 16, true);
	view.setUint16(20, 1, true);
	view.setUint16(22, 1, true);
	view.setUint32(24, sampleRate, true);
	view.setUint32(28, sampleRate * 2, true);
	view.setUint16(32, 2, true);
	view.setUint16(34, 16, true);
	writeStr(36, "data");
	view.setUint32(40, dataBytes, true);
	let offset = 44;
	for (let i = 0; i < numSamples; i++) {
		const clamped = Math.max(-1, Math.min(1, samples[i] ?? 0));
		view.setInt16(offset, clamped < 0 ? Math.round(clamped * 32768) : Math.round(clamped * 32767), true);
		offset += 2;
	}
	return new Uint8Array(buffer);
}
function uint8ToBase64(bytes) {
	let bin = "";
	for (let i = 0; i < bytes.length; i += 32768) bin += String.fromCharCode(...bytes.subarray(i, i + 32768));
	return btoa(bin);
}
async function readBlobArrayBuffer(blob) {
	if (typeof blob.arrayBuffer === "function") return blob.arrayBuffer();
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onloadend = () => {
			if (reader.result instanceof ArrayBuffer) resolve(reader.result);
			else reject(/* @__PURE__ */ new Error("read_failed"));
		};
		reader.onerror = () => reject(/* @__PURE__ */ new Error("read_failed"));
		reader.readAsArrayBuffer(blob);
	});
}
async function blobTo16kMonoWav(blob) {
	const AudioCtx = typeof window !== "undefined" ? window.AudioContext || window.webkitAudioContext : void 0;
	if (!AudioCtx) throw new Error("audio_context_unavailable");
	const ctx = new AudioCtx();
	try {
		const arrayBuffer = await readBlobArrayBuffer(blob);
		const decoded = await ctx.decodeAudioData(arrayBuffer.slice(0));
		const channels = [];
		for (let c = 0; c < decoded.numberOfChannels; c++) channels.push(decoded.getChannelData(c));
		return encodePcm16MonoWav(downsampleLinear(mixToMono(channels), decoded.sampleRate, 16e3), 16e3);
	} finally {
		await ctx.close().catch(() => {});
	}
}
var VOICE_LOCALE$1 = {
	he: "he-IL",
	en: "en-US",
	ka: "ka-GE"
};
function canRecord() {
	return typeof window !== "undefined" && typeof MediaRecorder !== "undefined" && typeof navigator !== "undefined" && Boolean(navigator.mediaDevices?.getUserMedia);
}
function scoreTone(score) {
	if (score === null) return "border-border/70 bg-background-alt/60 text-muted-foreground";
	if (score >= 82) return "border-verified/40 bg-verified/10 text-verified";
	if (score >= 60) return "border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400";
	return "border-destructive/40 bg-destructive/10 text-destructive";
}
function PronunciationStudio({ profileId, targetLang, uiLang, ttsRate = .9, targetText, onTargetTextChange, memoryPaused = false, onSaveObservation }) {
	const t = useT();
	const cap = PRONUNCIATION_CAPABILITIES[targetLang];
	const [recording, setRecording] = (0, import_react.useState)(false);
	const [recordedBlob, setRecordedBlob] = (0, import_react.useState)(null);
	const [audioUrl, setAudioUrl] = (0, import_react.useState)(null);
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const [result, setResult] = (0, import_react.useState)(null);
	const [savedObs, setSavedObs] = (0, import_react.useState)(false);
	const recorderRef = (0, import_react.useRef)(null);
	const streamRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		return () => {
			if (recorderRef.current && recorderRef.current.state !== "inactive") recorderRef.current.stop();
			streamRef.current?.getTracks().forEach((tr) => tr.stop());
		};
	}, []);
	(0, import_react.useEffect)(() => {
		return () => {
			if (audioUrl) URL.revokeObjectURL(audioUrl);
		};
	}, [audioUrl]);
	const mapError = (code) => {
		switch (code) {
			case "not_configured": return t("აკუსტიკური შეფასების სერვისი ამ გარემოში ჯერ არ არის კონფიგურირებული.");
			case "unsupported_language": return t("არჩეულ ენაზე სრული აკუსტიკური შეფასება პროვაიდერის მიერ არ არის მხარდაჭერილი.");
			case "no_speech": return t("ჩანაწერში საუბარი ვერ ამოიცნო — სცადე უფრო ახლოს და მკაფიოდ.");
			case "rate_limited": return t("ძალიან ბევრი მოთხოვნა — სცადე ცოტა ხანში.");
			case "quota_exceeded": return t("დღიური ლიმიტი ამოიწურა. შეგიძლია გააგრძელო ხვალ ან გადახედო შენახულ სესიებს.");
			case "timeout": return t("პასუხს ზედმეტად დიდი დრო დასჭირდა. შეგიძლია თავიდან სცადო.");
			case "unauthorized": return t("ავტორიზაცია ვერ დადასტურდა.");
			default: return t("გამოთქმის შეფასება დროებით მიუწვდომელია. სცადე ხელახლა.");
		}
	};
	const clearRecording = () => {
		if (audioUrl) URL.revokeObjectURL(audioUrl);
		setAudioUrl(null);
		setRecordedBlob(null);
		setResult(null);
		setSavedObs(false);
		setErrorMsg(null);
	};
	const startRecording = async () => {
		if (recording || submitting || !canRecord()) return;
		clearRecording();
		try {
			const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
			streamRef.current = stream;
			const mimeType = MediaRecorder.isTypeSupported("audio/ogg;codecs=opus") ? "audio/ogg;codecs=opus" : MediaRecorder.isTypeSupported("audio/webm;codecs=opus") ? "audio/webm;codecs=opus" : MediaRecorder.isTypeSupported("audio/webm") ? "audio/webm" : "audio/mp4";
			const rec = new MediaRecorder(stream, { mimeType });
			recorderRef.current = rec;
			const chunks = [];
			rec.ondataavailable = (ev) => {
				if (ev.data.size > 0) chunks.push(ev.data);
			};
			rec.onstop = () => {
				stream.getTracks().forEach((tr) => tr.stop());
				streamRef.current = null;
				recorderRef.current = null;
				setRecording(false);
				const blob = new Blob(chunks, { type: mimeType });
				if (blob.size < 200) {
					setErrorMsg(t("ჩანაწერი ძალიან მოკლეა — სცადე ხელახლა."));
					return;
				}
				setRecordedBlob(blob);
				setAudioUrl(URL.createObjectURL(blob));
			};
			setRecording(true);
			rec.start();
		} catch {
			setRecording(false);
			setErrorMsg(t("მიკროფონზე წვდომა არ არის დაშვებული. გააგრძელე ტექსტით."));
		}
	};
	const stopRecording = () => {
		if (recorderRef.current && recorderRef.current.state !== "inactive") recorderRef.current.stop();
		setRecording(false);
	};
	const submitForAssessment = async () => {
		const cleanTarget = targetText.trim();
		if (!recordedBlob || !cleanTarget || submitting) return;
		setSubmitting(true);
		setErrorMsg(null);
		setResult(null);
		setSavedObs(false);
		try {
			let mime = "audio/wav";
			let audioBase64;
			if (recordedBlob.type.includes("ogg") && typeof AudioContext === "undefined") {
				audioBase64 = uint8ToBase64(new Uint8Array(await recordedBlob.arrayBuffer()));
				mime = "audio/ogg;codecs=opus";
			} else {
				audioBase64 = uint8ToBase64(await blobTo16kMonoWav(recordedBlob));
				mime = "audio/wav";
			}
			const headers = { "Content-Type": "application/json" };
			try {
				const { data } = await supabase.auth.getSession();
				if (data.session?.access_token) headers["Authorization"] = `Bearer ${data.session.access_token}`;
			} catch {}
			const body = await (await fetch("/api/pronunciation-assess", {
				method: "POST",
				headers,
				body: JSON.stringify({
					profileId,
					language: targetLang,
					targetText: cleanTarget.slice(0, 400),
					audioBase64,
					mime
				})
			})).json();
			if (!body.ok) {
				setErrorMsg(mapError(body.error));
				return;
			}
			setResult(body.data);
			if (hasRealAcousticMetrics(body.data)) {
				const primaryScore = body.data.overallAccuracy ?? body.data.pronScore;
				recordLearningEvent({
					id: `acoustic:${profileId}:${body.data.assessedAt}`,
					profileId,
					targetLang,
					skill: "pronunciation",
					eventKind: "attempt",
					source: "coach",
					score: primaryScore,
					passed: primaryScore !== null ? primaryScore >= 75 : null,
					conditions: {
						mode: "reading",
						transcriptOnly: false,
						aiAssisted: true
					},
					summary: cleanTarget.slice(0, 80)
				});
			}
		} catch {
			setErrorMsg(mapError("unavailable"));
		} finally {
			setSubmitting(false);
		}
	};
	const renderErrorType = (type) => {
		switch (type) {
			case "Mispronunciation": return t("უზუსტო ბგერა");
			case "Omission": return t("გამოტოვებულია");
			case "Insertion": return t("დამატებული სიტყვა");
			case "UnexpectedBreak":
			case "MissingBreak": return t("პაუზა");
			case "Monotone": return t("ინტონაცია");
			default: return "";
		}
	};
	const renderSuggestion = (s) => {
		const joined = s.words?.join(", ") ?? "";
		switch (s.code) {
			case "focus_weak_words": return `${t("განსაკუთრებული ყურადღება მიაქციე სიტყვებს:")} ${joined}`;
			case "practice_omitted_words": return `${t("გამოტოვებული სიტყვები სცადე თავიდან:")} ${joined}`;
			case "keep_steady_pace": return t("ივარჯიშე უფრო თანაბარ და მშვიდ ტემპში კითხვაზე.");
			case "slow_down_clarity": return t("დაანაწევრე ფრაზა ნელა და მკაფიოდ გამოთქვი თითოეული მარცვალი.");
			case "partial_language_metrics": return t("ამ ენაზე სრული აკუსტიკური ქულები პროვაიდერის მიერ შეზღუდულია.");
			case "strong_pronunciation": return t("ძალიან მკაფიო და სუფთა გამოთქმაა!");
		}
	};
	const handleSaveObservation = () => {
		if (!result || !onSaveObservation || memoryPaused || savedObs) return;
		onSaveObservation(buildPronunciationMemoryObservation(result));
		setSavedObs(true);
		toast.success(t("დაკვირვება შეინახა მეხსიერებაში"));
	};
	const capabilityDisclosure = targetLang === "en" ? t("ინგლისური (en-US): სრული აკუსტიკური შეფასება — სიტყვები, ფონემები, სისწრაფე, სისრულე და პროსოდია.") : targetLang === "he" ? t("ებრაული (he-IL): ხელმისაწვდომია სიტყვების სიზუსტე, სისწრაფე, სისრულე და ფონემები; პროსოდია არ იზომება.") : t("ქართული (ka-GE): ნაწილობრივი მხარდაჭერა — ტრანსკრიპცია სტაბილურია, აკუსტიკური ქულები დამოკიდებულია პროვაიდერზე, პროსოდია არ იზომება.");
	const micAvailable = canRecord();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		dir: uiLang === "he" ? "rtl" : "ltr",
		"aria-label": t("აკუსტიკური გამოთქმის შეფასება"),
		className: "space-y-4 rounded-3xl luxury-card p-4 sm:p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-start justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "flex items-center gap-2 font-display text-lg font-semibold text-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "h-4.5 w-4.5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("აკუსტიკური გამოთქმის შეფასება") })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-muted-foreground",
					children: capabilityDisclosure
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "rounded-full border border-border/70 bg-background/70 px-2.5 py-0.5 text-[11px] font-mono text-muted-foreground",
					children: [
						cap.locale,
						" · ",
						cap.supportTier === "full" ? t("სრული") : t("ნაწილობრივი")
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "pronunciation-target-text",
						className: "text-xs font-medium text-muted-foreground",
						children: t("წასაკითხი ფრაზა ან სიტყვა")
					}), canSpeak() && targetText.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						variant: "ghost",
						size: "sm",
						className: "h-7 rounded-full text-xs",
						onClick: () => speak(targetText, VOICE_LOCALE$1[targetLang], ttsRate),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("მოსმენა") })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					id: "pronunciation-target-text",
					dir: "auto",
					rows: 2,
					value: targetText,
					onChange: (e) => onTargetTextChange(e.target.value),
					placeholder: t("ჩაწერე ან აირჩიე ფრაზა მასწავლებლის პასუხიდან…"),
					className: "resize-none text-sm"
				})]
			}),
			!micAvailable ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-2xl border border-border/70 bg-background-alt/60 p-3 text-xs text-muted-foreground",
				children: t("აუდიო ჩაწერა ამ ბრაუზერში მიუწვდომელია.")
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [!recording ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "outline",
							className: "rounded-full",
							disabled: submitting,
							onClick: () => void startRecording(),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: recordedBlob ? t("თავიდან ჩაწერა") : t("ჩაწერის დაწყება") })]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "destructive",
							className: "rounded-full",
							onClick: stopRecording,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("ჩაწერის შეჩერება") })]
						}), recordedBlob && !recording && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							className: "rounded-full bg-gold shadow-glow",
							disabled: submitting || !targetText.trim(),
							onClick: () => void submitForAssessment(),
							children: [submitting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: submitting ? t("ვამოწმებ ჩანაწერს…") : t("შეფასებაზე გაგზავნა") })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "ghost",
							size: "sm",
							className: "rounded-full",
							disabled: submitting,
							onClick: clearRecording,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("გასუფთავება") })]
						})] })]
					}),
					recording && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						role: "status",
						className: "flex items-center gap-2 text-xs text-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 animate-pulse rounded-full bg-destructive" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("მიკროფონი ჩართულია — დააჭირე გაჩერებას როცა დაასრულებ.") })]
					}),
					audioUrl && !recording && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-border/70 bg-background-alt/60 p-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-1 text-[11px] font-medium text-muted-foreground",
							children: t("შენი ჩანაწერის მოსმენა გაგზავნამდე")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
							controls: true,
							src: audioUrl,
							className: "h-9 w-full"
						})]
					})
				]
			}),
			errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "alert",
				className: "flex items-start gap-2 rounded-2xl border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "mt-0.5 h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: errorMsg })]
			}),
			result && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-testid": "acoustic-results",
				className: "space-y-4 rounded-2xl border border-primary/25 bg-background-alt/70 p-4",
				children: [
					result.recognizedText && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-border/60 bg-card/70 px-3 py-2 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-medium text-muted-foreground",
							children: [t("გავიგონე:"), " "]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							dir: "auto",
							className: "font-medium text-foreground",
							children: result.recognizedText
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: cn("rounded-xl border p-2.5", scoreTone(result.overallAccuracy)),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[11px] opacity-85",
									children: t("გამოთქმის სიზუსტე")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
									"data-testid": "metric-accuracy",
									className: "mt-1 block text-lg tabular-nums",
									children: result.overallAccuracy !== null ? `${result.overallAccuracy}%` : t("არ იზომება")
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: cn("rounded-xl border p-2.5", scoreTone(result.asrConfidence)),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[11px] opacity-85",
									children: t("ამოცნობის სანდოობა")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
									"data-testid": "metric-asr-confidence",
									className: "mt-1 block text-lg tabular-nums",
									children: result.asrConfidence !== null ? `${result.asrConfidence}%` : t("არ იზომება")
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: cn("rounded-xl border p-2.5", scoreTone(result.fluencyScore)),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[11px] opacity-85",
									children: t("სისწრაფე და რიტმი")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
									"data-testid": "metric-fluency",
									className: "mt-1 block text-lg tabular-nums",
									children: result.fluencyScore !== null ? `${result.fluencyScore}%` : t("არ იზომება")
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: cn("rounded-xl border p-2.5", scoreTone(result.completenessScore)),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[11px] opacity-85",
									children: t("სისრულე")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
									"data-testid": "metric-completeness",
									className: "mt-1 block text-lg tabular-nums",
									children: result.completenessScore !== null ? `${result.completenessScore}%` : t("არ იზომება")
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: cn("rounded-xl border p-2.5", scoreTone(result.prosodyScore)),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[11px] opacity-85",
									children: t("ინტონაცია (პროსოდია)")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
									"data-testid": "metric-prosody",
									className: "mt-1 block text-lg tabular-nums",
									children: result.prosodyScore !== null ? `${result.prosodyScore}%` : t("არ იზომება")
								})]
							})
						]
					}),
					result.words.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-medium text-muted-foreground",
							children: t("სიტყვებისა და ბგერების ანალიზი")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: result.words.map((w, idx) => {
								const errLabel = renderErrorType(w.errorType);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: cn("rounded-xl border px-2.5 py-1.5 text-xs", scoreTone(w.accuracyScore)),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												dir: "auto",
												className: "font-semibold",
												children: w.word
											}),
											w.accuracyScore !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "tabular-nums opacity-85",
												children: [w.accuracyScore, "%"]
											}),
											errLabel && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "rounded bg-background/60 px-1 py-0.5 text-[10px]",
												children: errLabel
											})
										]
									}), w.phonemes.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-1 flex flex-wrap gap-1",
										children: w.phonemes.map((ph, pIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "rounded border border-current/25 bg-background/50 px-1 text-[10px] font-mono",
											children: [
												"/",
												ph.phoneme,
												"/ ",
												ph.accuracyScore,
												"%"
											]
										}, `${ph.phoneme}-${pIdx}`))
									})]
								}, `${w.word}-${idx}`);
							})
						})]
					}),
					result.suggestions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-1 text-xs text-foreground",
						children: result.suggestions.map((s, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "leading-relaxed",
							children: ["• ", renderSuggestion(s)]
						}, `${s.code}-${idx}`))
					}),
					onSaveObservation && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2 pt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "outline",
							size: "sm",
							className: "h-8 rounded-full text-xs",
							disabled: memoryPaused || savedObs,
							onClick: handleSaveObservation,
							children: [savedObs ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-verified" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkPlus, { className: "h-3.5 w-3.5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: savedObs ? t("შენახულია მეხსიერებაში") : t("დაკვირვების შენახვა მეხსიერებაში") })]
						}), memoryPaused && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] text-muted-foreground",
							children: t("სასწავლო მეხსიერება დაპაუზებულია")
						})]
					})
				]
			})
		]
	});
}
function SessionSummaryCard({ summary, targetLang, nativeLang, memoryPaused, onSaveVocab, onSaveObservedPatterns, onStartTaskPrompt }) {
	const t = useT();
	const [savedVocab, setSavedVocab] = (0, import_react.useState)({});
	const [selectedPatterns, setSelectedPatterns] = (0, import_react.useState)(() => Object.fromEntries(summary.observedPatterns.map((_, idx) => [idx, true])));
	const [patternsSaved, setPatternsSaved] = (0, import_react.useState)(false);
	const vocabIdFor = (word) => `${targetLang}>${nativeLang}|${normalizeWord(word)}`;
	const handleSaveWord = (item) => {
		const id = vocabIdFor(item.word);
		onSaveVocab(item);
		setSavedVocab((prev) => ({
			...prev,
			[id]: true
		}));
	};
	const togglePattern = (idx) => {
		setSelectedPatterns((prev) => ({
			...prev,
			[idx]: !prev[idx]
		}));
	};
	const handleSaveMemories = () => {
		const chosen = summary.observedPatterns.filter((_, idx) => Boolean(selectedPatterns[idx]));
		if (chosen.length === 0) return;
		onSaveObservedPatterns(chosen);
		setPatternsSaved(true);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"data-testid": "session-summary",
		"aria-label": t("სესიის შეჯამება"),
		className: "space-y-4 rounded-3xl border border-primary/35 bg-primary/5 p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "flex items-center gap-2 font-display text-xl font-semibold text-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-5 w-5 text-verified" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("სესიის შეჯამება") })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs text-muted-foreground",
					children: t("მხოლოდ ამ საუბარზე დაფუძნებული")
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				dir: "auto",
				className: "text-sm leading-relaxed text-foreground",
				children: summary.overview
			}),
			summary.keyCorrections.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpellCheck, { className: "h-3.5 w-3.5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("მთავარი შესწორებები") })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-2",
					children: summary.keyCorrections.map((c, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-2xl border border-border/70 bg-card/80 px-3.5 py-2.5 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-md border border-primary/25 bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium text-primary",
									children: t(CORRECTION_CATEGORY_LABEL[c.category])
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									dir: "auto",
									className: "line-through opacity-70",
									children: c.original
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3 w-3 shrink-0 text-primary rtl:rotate-180" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									dir: "auto",
									className: "font-semibold text-foreground",
									children: c.suggested
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							dir: "auto",
							className: "mt-1 text-muted-foreground",
							children: c.reason
						})]
					}, `${c.original}-${idx}`))
				})]
			}),
			summary.usefulVocab.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground",
					children: t("სასარგებლო სიტყვები და ფრაზები")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					children: summary.usefulVocab.map((v, idx) => {
						const id = vocabIdFor(v.word);
						const isSaved = Boolean(savedVocab[id]) || hasWord(id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: isSaved,
							onClick: () => handleSaveWord(v),
							className: cn("inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs transition-colors", isSaved ? "border-verified/35 bg-verified/10 text-verified" : "border-border/70 bg-card hover:border-primary/40 text-foreground"),
							children: [
								isSaved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkCheck, { className: "h-3.5 w-3.5 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkPlus, { className: "h-3.5 w-3.5 shrink-0 text-primary" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									dir: "auto",
									className: "font-semibold",
									children: v.word
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									dir: "auto",
									className: "text-muted-foreground",
									children: ["— ", v.meaning]
								})
							]
						}, `${v.word}-${idx}`);
					})
				})]
			}),
			summary.practiceTasks.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("შემდეგი სავარჯიშოები") })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-2 sm:grid-cols-2",
					children: summary.practiceTasks.map((task) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col justify-between gap-2 rounded-2xl border border-border/70 bg-card/80 p-3 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							dir: "auto",
							className: "font-semibold text-foreground",
							children: task.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							dir: "auto",
							className: "mt-1 text-muted-foreground",
							children: task.prompt
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "outline",
							size: "sm",
							className: "h-7 w-fit rounded-full text-xs",
							onClick: () => onStartTaskPrompt(task.prompt),
							children: t("სცადე ახლა")
						})]
					}, task.id))
				})]
			}),
			summary.observedPatterns.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2 rounded-2xl border border-border/70 bg-card/80 p-3.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "flex items-center gap-1.5 text-xs font-semibold text-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brain, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("შევინახოთ სასწავლო მეხსიერებაში?") })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-muted-foreground",
						children: memoryPaused ? t("მეხსიერება დაპაუზებულია — სურვილისამებრ ჩართე მეხსიერების პანელიდან.") : t("აირჩიე მხოლოდ ის დაკვირვებები, რისი დამახსოვრებაც გინდა. არაფერი ინახება შენი თანხმობის გარეშე.")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-1.5",
						children: summary.observedPatterns.map((p, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-start gap-2 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								disabled: patternsSaved || memoryPaused,
								checked: Boolean(selectedPatterns[idx]),
								onChange: () => togglePattern(idx),
								className: "mt-0.5 h-3.5 w-3.5 accent-primary"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "me-1.5 rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium text-primary",
										children: t(MEMORY_CATEGORY_LABEL[p.category])
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										dir: "auto",
										className: "font-medium text-foreground",
										children: p.content
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										dir: "auto",
										className: "block text-[11px] text-muted-foreground",
										children: p.reason
									})
								]
							})]
						}, `${p.content}-${idx}`))
					}),
					!memoryPaused && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						size: "sm",
						disabled: patternsSaved,
						className: "h-8 rounded-full bg-gold px-4 text-xs",
						onClick: handleSaveMemories,
						children: patternsSaved ? t("შენახულია მეხსიერებაში") : t("არჩეულების შენახვა მეხსიერებაში")
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary/25 bg-background/70 px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "mt-0.5 h-4 w-4 shrink-0 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						dir: "auto",
						className: "font-medium text-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-muted-foreground",
								children: [t("შემდეგი ნაბიჯი"), ":"]
							}),
							" ",
							summary.nextAction
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "outline",
						size: "sm",
						className: "h-8 rounded-full text-xs",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/vocabulary",
							children: t("ლექსიკონი")
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "outline",
						size: "sm",
						className: "h-8 rounded-full text-xs",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/intelligence",
							children: t("ენის ინტელექტი")
						})
					})]
				})]
			})
		]
	});
}
var VOICE = {
	he: "he-IL",
	en: "en-US",
	ka: "ka-GE"
};
var FEEDBACK_REASONS = [
	{
		id: "inaccurate_grammar",
		labelKey: "გრამატიკული უზუსტობა"
	},
	{
		id: "wrong_translation",
		labelKey: "არასწორი თარგმანი"
	},
	{
		id: "too_complex",
		labelKey: "ზედმეტად რთულია"
	},
	{
		id: "unsafe_or_harmful",
		labelKey: "უსაფრთხოების პრობლემა"
	},
	{
		id: "other",
		labelKey: "სხვა"
	}
];
function TutorMessageBubble({ msg, targetLang, nativeLang, ttsRate, showNativeByDefault, isStreaming = false, onSaveVocab, onReportMessage, onPracticePronunciation }) {
	const t = useT();
	const [showGloss, setShowGloss] = (0, import_react.useState)(showNativeByDefault);
	const [reporting, setReporting] = (0, import_react.useState)(false);
	const [reason, setReason] = (0, import_react.useState)("inaccurate_grammar");
	const [details, setDetails] = (0, import_react.useState)("");
	const [savedKeys, setSavedKeys] = (0, import_react.useState)({});
	const vocabIdFor = (word) => `${targetLang}>${nativeLang}|${normalizeWord(word)}`;
	const handleSave = (v) => {
		const id = vocabIdFor(v.word);
		onSaveVocab(v);
		setSavedKeys((prev) => ({
			...prev,
			[id]: true
		}));
	};
	const submitReport = () => {
		onReportMessage(msg.id, reason, details.trim());
		setReporting(false);
		setDetails("");
	};
	if (msg.role === "user") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "animate-rise ms-auto max-w-[85%] rounded-2xl bg-gold px-4 py-3 text-primary-foreground shadow-glow",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			dir: "auto",
			className: "whitespace-pre-wrap break-words leading-relaxed",
			children: msg.content
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		"data-testid": isStreaming ? "streaming-tutor-bubble" : void 0,
		className: cn("animate-rise max-w-[92%] rounded-2xl border px-4 py-3.5 sm:max-w-[86%]", msg.safetyNotice ? "border-amber-500/40 bg-amber-500/10 text-foreground" : "border-border/70 bg-background-alt/85 text-foreground"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-2 flex flex-wrap items-center gap-2 text-xs font-medium text-ai",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-center gap-1.5",
					children: [
						msg.safetyNotice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-3.5 w-3.5 text-amber-500" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: msg.safetyNotice ? t("უსაფრთხოების შეტყობინება") : t("AI მასწავლებელი") }),
						isStreaming && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] text-primary",
							children: t("პასუხობს…")
						}),
						!isStreaming && msg.incomplete && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-full border border-amber-500/35 bg-amber-500/10 px-2 py-0.5 text-[10px] text-amber-600 dark:text-amber-400",
							children: t("შეწყვეტილი პასუხი")
						})
					]
				}), !isStreaming && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "ms-auto flex items-center gap-1",
					children: [
						msg.nativeGloss && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setShowGloss((v) => !v),
							"aria-expanded": showGloss,
							className: "inline-flex items-center gap-1 rounded-full border border-border/70 px-2 py-0.5 text-[11px] text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Languages, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: showGloss ? t("თარგმანის დამალვა") : t("განმარტება") })]
						}),
						onPracticePronunciation && !msg.safetyNotice && msg.content.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": t("გამოთქმის შეფასება"),
							title: t("გამოთქმის შეფასება"),
							className: "rounded-full p-1 text-muted-foreground transition-colors hover:text-primary",
							onClick: () => onPracticePronunciation(msg.content.replace(/\*\*/g, "").trim()),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "h-3.5 w-3.5" })
						}),
						canSpeak() && !msg.safetyNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": t("მოსმენა"),
							className: "rounded-full p-1 text-muted-foreground transition-colors hover:text-primary",
							onClick: () => speak(msg.content, VOICE[targetLang], ttsRate),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-4 w-4" })
						}),
						!msg.safetyNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": t("პასუხის შეფასება"),
							title: t("პასუხის შეფასება"),
							disabled: Boolean(msg.reported),
							onClick: () => setReporting((v) => !v),
							className: cn("rounded-full p-1 transition-colors", msg.reported ? "text-amber-500 opacity-75" : "text-muted-foreground hover:text-foreground"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: "h-3.5 w-3.5" })
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				dir: "auto",
				className: "whitespace-pre-wrap break-words leading-relaxed",
				children: [msg.content ? msg.content.replace(/\*\*/g, "") : isStreaming ? "" : "", isStreaming && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"data-testid": "streaming-cursor",
					"aria-hidden": "true",
					className: "ms-1 inline-block h-4 w-1.5 animate-pulse rounded-sm bg-primary align-middle"
				})]
			}),
			msg.nativeGloss && showGloss && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				dir: "auto",
				"data-testid": "native-gloss",
				className: "mt-2 rounded-xl border border-border/60 bg-card/70 px-3 py-2 text-xs leading-relaxed text-muted-foreground",
				children: msg.nativeGloss
			}),
			msg.corrections && msg.corrections.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"data-testid": "correction",
				className: "mt-3 space-y-2",
				children: msg.corrections.map((c, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-primary/25 bg-primary/8 px-3 py-2.5 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-1.5 text-xs font-medium text-primary",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpellCheck, { className: "h-3.5 w-3.5" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("შესწორება") }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-md border border-primary/25 bg-background/70 px-1.5 py-0.5 text-[10px]",
									children: t(CORRECTION_CATEGORY_LABEL[c.category])
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-1.5 flex flex-wrap items-center gap-1.5 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									dir: "auto",
									className: "line-through opacity-70",
									children: c.original
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-3.5 w-3.5 shrink-0 text-primary rtl:rotate-180" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									dir: "auto",
									className: "font-semibold text-foreground",
									children: c.suggested
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							dir: "auto",
							className: "mt-1 text-xs leading-relaxed text-muted-foreground",
							children: c.reason
						}),
						c.naturalAlternative && c.naturalAlternative !== c.suggested && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							dir: "auto",
							className: "mt-1 text-xs text-foreground/85",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-medium text-muted-foreground",
									children: [t("ბუნებრივი ვარიანტი"), ":"]
								}),
								" ",
								c.naturalAlternative
							]
						})
					]
				}, `${c.original}-${idx}`))
			}),
			msg.selfCorrectionPrompt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2.5 flex items-start gap-2 rounded-xl border border-border/70 bg-card/60 px-3 py-2 text-xs text-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					dir: "auto",
					children: msg.selfCorrectionPrompt
				})]
			}),
			msg.tip && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				"data-testid": "tip",
				className: "mt-2.5 grid grid-cols-[auto_minmax(0,1fr)] gap-2 rounded-xl border border-verified/25 bg-verified/10 px-3 py-2 text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, { className: "mt-0.5 h-4 w-4 text-verified" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					dir: "auto",
					className: "whitespace-pre-wrap break-words leading-relaxed",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
						className: "block text-[11px] text-muted-foreground",
						children: t("რჩევა")
					}), msg.tip]
				})]
			}),
			msg.vocabSuggestions && msg.vocabSuggestions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 space-y-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] font-medium uppercase tracking-wide text-muted-foreground",
					children: t("სასარგებლო სიტყვები")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-1.5",
					children: msg.vocabSuggestions.map((v, idx) => {
						const id = vocabIdFor(v.word);
						const isSaved = Boolean(savedKeys[id]) || hasWord(id);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: isSaved,
							onClick: () => handleSave(v),
							className: cn("inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-xs transition-colors", isSaved ? "border-verified/35 bg-verified/10 text-verified" : "border-border/70 bg-card hover:border-primary/40 text-foreground"),
							children: [
								isSaved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkCheck, { className: "h-3.5 w-3.5 shrink-0" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkPlus, { className: "h-3.5 w-3.5 shrink-0 text-primary" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									dir: "auto",
									className: "font-semibold",
									children: v.word
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									dir: "auto",
									className: "text-muted-foreground",
									children: ["— ", v.meaning]
								}),
								isSaved && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[10px]",
									children: [
										"(",
										t("შენახულია"),
										")"
									]
								})
							]
						}, `${v.word}-${idx}`);
					})
				})]
			}),
			reporting && !msg.reported && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 space-y-2 rounded-xl border border-border/70 bg-card p-3 text-xs",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-medium text-foreground",
						children: t("პასუხის ხარვეზის შეტყობინება")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-1",
						children: FEEDBACK_REASONS.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setReason(r.id),
							className: cn("rounded-full border px-2 py-0.5 text-[11px] transition-colors", reason === r.id ? "border-primary bg-primary text-primary-foreground" : "border-border/70 bg-background text-muted-foreground"),
							children: t(r.labelKey)
						}, r.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						dir: "auto",
						value: details,
						onChange: (e) => setDetails(e.target.value),
						placeholder: t("დამატებითი კომენტარი (არასავალდებულო)"),
						className: "h-8 text-xs"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-end gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "ghost",
							size: "sm",
							className: "h-7 text-xs",
							onClick: () => setReporting(false),
							children: t("გაუქმება")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							size: "sm",
							className: "h-7 rounded-full bg-gold px-3 text-xs",
							onClick: submitReport,
							children: t("გაგზავნა")
						})]
					})
				]
			}),
			msg.reported && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-[11px] text-muted-foreground",
				children: t("უკუკავშირი მიღებულია. მადლობა.")
			})
		]
	});
}
function GatedTeacher() {
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureGate, {
		perm: "aiTeacher",
		title: t("AI მასწავლებელი"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientOnly, { fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto max-w-6xl px-4 py-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl font-bold",
				children: t("AI მასწავლებელი")
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-muted-foreground",
				children: t("იტვირთება…")
			})]
		}) })
	});
}
var LEVELS = [
	"A1",
	"A2",
	"B1",
	"B2",
	"C1",
	"C2"
];
var TTS_RATES = [
	.75,
	.9,
	1,
	1.15
];
var VOICE_LOCALE = {
	he: "he-IL",
	en: "en-US",
	ka: "ka-GE"
};
var SCENARIOS = [
	{
		id: "cafe",
		titleKey: "კაფეში შეკვეთა",
		placeKey: "თელ-ავივი",
		icon: Coffee
	},
	{
		id: "market",
		titleKey: "ბაზარში ვაჭრობა",
		placeKey: "მახანე იეჰუდა (შუკი)",
		icon: ShoppingBasket
	},
	{
		id: "directions",
		titleKey: "გზის კითხვა და ტრანსპორტი",
		placeKey: "ავტობუსი, ტრამვაი, მატარებელი",
		icon: MapPinned
	},
	{
		id: "doctor",
		titleKey: "ექიმთან ვიზიტი",
		placeKey: "კლინიკა",
		icon: Stethoscope
	},
	{
		id: "travel",
		titleKey: "მოგზაურობა და სასტუმრო",
		placeKey: "აეროპორტი და რეგისტრაცია",
		icon: Plane
	},
	{
		id: "work",
		titleKey: "სამსახურებრივი შეხვედრა",
		placeKey: "ოფისი და გუნდი",
		icon: Briefcase
	},
	{
		id: "interview",
		titleKey: "სამუშაო გასაუბრება",
		placeKey: "პროფესიული პრაქტიკა",
		icon: UserCheck
	},
	{
		id: "study",
		titleKey: "სწავლა და კურსი",
		placeKey: "უნივერსიტეტი",
		icon: BookOpen
	}
];
var STARTERS = {
	free_conversation: "გამარჯობა! დავიწყოთ მარტივი საუბარი.",
	guided: "დავიწყოთ ეტაპობრივი საუბარი ჩემი დონის მიხედვით.",
	roleplay: "წარმოვიდგინოთ, რომ კაფეში ვარ და ყავას ვუკვეთავ.",
	vocabulary: "მომეცი 3 სასარგებლო სიტყვა დღევანდელი თემისთვის და მავარჯიშე.",
	grammar: "ამიხსენი ზმნის აწმყო დრო მარტივი მაგალითებით.",
	exam_prep: "დამისვი პირველი სავარჯიშო კითხვა ჩემი დონისთვის."
};
function canRecordAudio() {
	return typeof window !== "undefined" && typeof MediaRecorder !== "undefined" && typeof navigator !== "undefined" && Boolean(navigator.mediaDevices?.getUserMedia);
}
function blobToBase64(blob) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onloadend = () => {
			const result = typeof reader.result === "string" ? reader.result : "";
			resolve(result.includes(",") ? result.split(",")[1] ?? "" : result);
		};
		reader.onerror = () => reject(/* @__PURE__ */ new Error("read_failed"));
		reader.readAsDataURL(blob);
	});
}
function makeMsgId() {
	return `tm_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}
function TeacherWorkspace() {
	const t = useT();
	const { lang: uiLang } = useUiLang();
	const settings = useSettings();
	const profile = useActiveProfile();
	const auth = useAuth();
	const prefs = useTutorPrefs(profile.id);
	const memories = useTutorMemories(profile.id);
	const sessions = useTutorSessions(profile.id);
	const intelPrefs = useIntelligencePrefs(profile.id);
	const intelEvents = useLearningEvents(profile.id);
	const vocab = useMyVocab(profile.id);
	const lessons = useLifeLessons(profile.id);
	const progress = useProgress(profile.id);
	const callSummarize = useServerFn(tutorSummarizeSession);
	const callTranscribe = useServerFn(tutorTranscribeVoice);
	const callSyncCloud = useServerFn(syncTutorState);
	const callListCloud = useServerFn(listCloudTutorState);
	const callDeleteCloud = useServerFn(deleteCloudTutorData);
	const callSubmitFeedback = useServerFn(submitTutorFeedback);
	const [activeSessionId, setActiveSessionId] = (0, import_react.useState)(() => {
		return sessions.find((s) => s.status === "active")?.id ?? sessions[0]?.id ?? null;
	});
	const activeSession = (0, import_react.useMemo)(() => {
		if (activeSessionId) {
			const found = sessions.find((s) => s.id === activeSessionId);
			if (found) return found;
		}
		return sessions[0] ?? null;
	}, [activeSessionId, sessions]);
	const [learning, setLearning] = (0, import_react.useState)(() => activeSession?.targetLang ?? "he");
	const [level, setLevel] = (0, import_react.useState)(() => activeSession?.level ?? "A1");
	const [mode, setMode] = (0, import_react.useState)(() => activeSession?.mode ?? "free_conversation");
	const [scenario, setScenario] = (0, import_react.useState)(() => activeSession?.scenario);
	const [topic, setTopic] = (0, import_react.useState)(() => activeSession?.topic ?? "");
	const [goal, setGoal] = (0, import_react.useState)(() => activeSession?.goal ?? "");
	const [input, setInput] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [streamingTurn, setStreamingTurn] = (0, import_react.useState)(null);
	const [summarizing, setSummarizing] = (0, import_react.useState)(false);
	const [syncing, setSyncing] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [retrySession, setRetrySession] = (0, import_react.useState)(null);
	const [mobilePanel, setMobilePanel] = (0, import_react.useState)("none");
	const [showHistoryDesktop, setShowHistoryDesktop] = (0, import_react.useState)(false);
	const [showPronunciationStudio, setShowPronunciationStudio] = (0, import_react.useState)(false);
	const [pronunciationTarget, setPronunciationTarget] = (0, import_react.useState)("");
	const [recording, setRecording] = (0, import_react.useState)(false);
	const [transcribing, setTranscribing] = (0, import_react.useState)(false);
	const [voiceNote, setVoiceNote] = (0, import_react.useState)(null);
	const stopSpeechRef = (0, import_react.useRef)(null);
	const mediaRecorderRef = (0, import_react.useRef)(null);
	const mediaStreamRef = (0, import_react.useRef)(null);
	const streamAbortRef = (0, import_react.useRef)(null);
	const stoppedByUserRef = (0, import_react.useRef)(false);
	const finalizedTurnsRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const endRef = (0, import_react.useRef)(null);
	const composerRef = (0, import_react.useRef)(null);
	const prevProfileRef = (0, import_react.useRef)(profile.id);
	const hydratedCloudRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	(0, import_react.useEffect)(() => {
		if (prevProfileRef.current !== profile.id) {
			prevProfileRef.current = profile.id;
			const nextFirst = sessions.find((s) => s.status === "active") ?? sessions[0] ?? null;
			setActiveSessionId(nextFirst?.id ?? null);
			if (nextFirst) {
				setLearning(nextFirst.targetLang);
				setLevel(nextFirst.level);
				setMode(nextFirst.mode);
				setScenario(nextFirst.scenario);
				setTopic(nextFirst.topic);
				setGoal(nextFirst.goal);
			}
			setError(null);
			setRetrySession(null);
		}
	}, [profile.id, sessions]);
	(0, import_react.useEffect)(() => {
		if (!auth.user) return;
		const key = `${auth.user.id}:${profile.id}`;
		if (hydratedCloudRef.current.has(key)) return;
		hydratedCloudRef.current.add(key);
		let cancelled = false;
		callListCloud({ data: { profileId: profile.id } }).then((cloud) => {
			if (cancelled) return;
			const mergedMems = mergeTutorMemories(memories, cloud.memories);
			const mergedSess = mergeTutorSessions(sessions, cloud.sessions);
			replaceTutorState(mergedMems, mergedSess);
		}).catch(() => {});
		return () => {
			cancelled = true;
		};
	}, [auth.user?.id, profile.id]);
	(0, import_react.useEffect)(() => {
		const reduceMotion = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
		endRef.current?.scrollIntoView?.({
			behavior: reduceMotion ? "auto" : "smooth",
			block: "end"
		});
	}, [
		activeSession?.messages.length,
		streamingTurn?.content,
		busy,
		summarizing
	]);
	(0, import_react.useEffect)(() => {
		return () => {
			streamAbortRef.current?.abort();
			stopSpeechRef.current?.();
			if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") mediaRecorderRef.current.stop();
			mediaStreamRef.current?.getTracks().forEach((tr) => tr.stop());
		};
	}, []);
	const nativeLang = learning === uiLang ? learning === "ka" ? "en" : "ka" : uiLang;
	const demonstratedLevelNote = (0, import_react.useMemo)(() => {
		try {
			const activeSkills = computeSkillProfile({
				profile,
				events: intelEvents,
				vocab,
				lessons,
				progress
			}).skills.filter((s) => s.band !== "insufficient_evidence").map((s) => `${s.skill}:${s.band}`);
			return activeSkills.length > 0 ? activeSkills.slice(0, 4).join(", ") : "";
		} catch {
			return "";
		}
	}, [
		intelEvents,
		lessons,
		profile,
		progress,
		vocab
	]);
	const mapTutorError = (code) => {
		switch (code) {
			case "unconfigured": return t("AI სერვისი ამ გარემოში ჯერ არ არის კონფიგურირებული.");
			case "unauthorized": return t("ავტორიზაცია ვერ დადასტურდა.");
			case "credits": return t("AI კრედიტი ამოიწურა.");
			case "rate_limited": return t("ძალიან ბევრი მოთხოვნა — სცადე ცოტა ხანში.");
			case "quota_exceeded": return t("დღიური ლიმიტი ამოიწურა. შეგიძლია გააგრძელო ხვალ ან გადახედო შენახულ სესიებს.");
			case "timeout": return t("პასუხს ზედმეტად დიდი დრო დასჭირდა. შეგიძლია თავიდან სცადო.");
			case "invalid_output": return t("მიღებული პასუხის ფორმატი ვერ დამუშავდა. სცადე ხელახლა.");
			case "interrupted": return t("კავშირი შეწყდა პასუხის დასრულებამდე. სცადე თავიდან.");
			default: return t("მასწავლებელი დროებით მიუწვდომელია. სცადე ხელახლა.");
		}
	};
	const ensureSession = (overrides) => {
		if (activeSession && !overrides?.photoScene) {
			const updated = saveTutorSession({
				...activeSession,
				targetLang: overrides?.targetLang ?? learning,
				nativeLang,
				level: overrides?.level ?? level,
				mode: overrides?.mode ?? mode,
				...overrides?.scenario !== void 0 ? { scenario: overrides.scenario } : scenario ? { scenario } : {},
				topic: (overrides?.topic ?? topic).trim(),
				goal: (overrides?.goal ?? goal).trim(),
				correctionPref: prefs.correctionPref
			});
			setActiveSessionId(updated.id);
			return updated;
		}
		const created = createTutorSession({
			profileId: profile.id,
			targetLang: overrides?.targetLang ?? learning,
			nativeLang,
			level: overrides?.level ?? level,
			mode: overrides?.mode ?? mode,
			...overrides?.scenario ? { scenario: overrides.scenario } : scenario ? { scenario } : {},
			...overrides?.photoScene ? { photoScene: overrides.photoScene } : {},
			topic: overrides?.topic ?? topic,
			goal: overrides?.goal ?? goal,
			correctionPref: prefs.correctionPref
		});
		setActiveSessionId(created.id);
		return created;
	};
	const stopGeneration = () => {
		if (!busy) return;
		stoppedByUserRef.current = true;
		streamAbortRef.current?.abort();
	};
	const executeTurn = async (sessionSnapshot) => {
		streamAbortRef.current?.abort();
		const controller = new AbortController();
		streamAbortRef.current = controller;
		stoppedByUserRef.current = false;
		const streamingId = makeMsgId();
		const lastUserMsg = [...sessionSnapshot.messages].reverse().find((m) => m.role === "user");
		const idempotencyKey = `turn:${sessionSnapshot.id}:${lastUserMsg?.id ?? sessionSnapshot.messages.length}`;
		setBusy(true);
		setError(null);
		setRetrySession(null);
		setStreamingTurn({
			id: streamingId,
			content: "",
			mode: sessionSnapshot.mode
		});
		const activeMemories = selectActiveMemoriesForPrompt({
			profileId: profile.id,
			targetLang: sessionSnapshot.targetLang,
			memories,
			prefs
		});
		const apiMessages = sessionSnapshot.messages.slice(-20).map((m) => ({
			role: m.role,
			content: m.content
		}));
		const headers = { "Content-Type": "application/json" };
		try {
			const { data } = await supabase.auth.getSession();
			if (data.session?.access_token) headers["Authorization"] = `Bearer ${data.session.access_token}`;
		} catch {}
		let streamedContent = "";
		let doneResult = null;
		let streamErrorCode = null;
		try {
			const response = await fetch("/api/tutor-stream", {
				method: "POST",
				headers,
				signal: controller.signal,
				body: JSON.stringify({
					profileId: profile.id,
					idempotencyKey,
					learning: sessionSnapshot.targetLang,
					native: sessionSnapshot.nativeLang,
					level: sessionSnapshot.level,
					mode: sessionSnapshot.mode,
					...sessionSnapshot.scenario ? { scenario: sessionSnapshot.scenario } : {},
					...sessionSnapshot.photoScene ? { photoScene: sessionSnapshot.photoScene } : {},
					...sessionSnapshot.topic ? { topic: sessionSnapshot.topic } : {},
					...sessionSnapshot.goal ? { goal: sessionSnapshot.goal } : {},
					correctionPref: prefs.correctionPref,
					hintsEnabled: prefs.hintsEnabled,
					nativeExplanations: prefs.nativeExplanations,
					childSafe: profile.kind === "child",
					...demonstratedLevelNote ? { demonstratedLevelNote } : {},
					memories: activeMemories,
					messages: apiMessages
				})
			});
			if (!response.ok) try {
				streamErrorCode = (await response.json()).error ?? (response.status === 401 ? "unauthorized" : "unavailable");
			} catch {
				streamErrorCode = response.status === 401 ? "unauthorized" : "unavailable";
			}
			else if (!response.body) streamErrorCode = "unavailable";
			else {
				const reader = response.body.getReader();
				const decoder = new TextDecoder();
				let buffer = "";
				const handleSseBlock = (rawBlock) => {
					const trimmed = rawBlock.trim();
					if (!trimmed || trimmed.startsWith(":")) return;
					let evName = "message";
					const dataLines = [];
					for (const line of trimmed.split("\n")) if (line.startsWith("event:")) evName = line.slice(6).trim();
					else if (line.startsWith("data:")) dataLines.push(line.slice(5).trimStart());
					if (dataLines.length === 0) return;
					const jsonStr = dataLines.join("\n");
					let payload;
					try {
						payload = JSON.parse(jsonStr);
					} catch {
						return;
					}
					if (evName === "delta" && payload && typeof payload === "object") {
						const delta = payload.delta;
						if (typeof delta === "string" && delta.length > 0) {
							streamedContent += delta;
							setStreamingTurn((prev) => prev ? {
								...prev,
								content: streamedContent
							} : {
								id: streamingId,
								content: streamedContent,
								mode: sessionSnapshot.mode
							});
						}
					} else if (evName === "done") doneResult = payload;
					else if (evName === "error" && payload && typeof payload === "object") {
						const err = payload.error;
						streamErrorCode = typeof err === "string" ? err : "unavailable";
					}
				};
				while (true) {
					const { done, value } = await reader.read();
					if (done) break;
					buffer = (buffer + decoder.decode(value, { stream: true })).replace(/\r\n/g, "\n");
					let sepIdx = buffer.indexOf("\n\n");
					while (sepIdx !== -1) {
						handleSseBlock(buffer.slice(0, sepIdx));
						buffer = buffer.slice(sepIdx + 2);
						sepIdx = buffer.indexOf("\n\n");
					}
				}
				buffer = (buffer + decoder.decode()).replace(/\r\n/g, "\n");
				if (buffer.trim()) handleSseBlock(buffer);
			}
		} catch (err) {
			if (stoppedByUserRef.current || err instanceof Error && err.name === "AbortError") streamErrorCode = "cancelled";
			else streamErrorCode = streamedContent.trim() ? "interrupted" : "unavailable";
		} finally {
			if (streamAbortRef.current === controller) streamAbortRef.current = null;
		}
		setBusy(false);
		setStreamingTurn(null);
		if (stoppedByUserRef.current || streamErrorCode === "cancelled") {
			if (streamedContent.trim() && !finalizedTurnsRef.current.has(idempotencyKey)) {
				finalizedTurnsRef.current.add(idempotencyKey);
				const partialMsg = {
					id: streamingId,
					role: "assistant",
					content: streamedContent,
					timestamp: Date.now(),
					mode: sessionSnapshot.mode,
					incomplete: true
				};
				const saved = saveTutorSession({
					...sessionSnapshot,
					messages: [...sessionSnapshot.messages, partialMsg]
				});
				setActiveSessionId(saved.id);
			}
			return;
		}
		const result = doneResult ?? {
			ok: false,
			error: streamErrorCode ?? (streamedContent.trim() ? "interrupted" : "unavailable")
		};
		if (!result.ok) {
			const code = result.error || (streamedContent.trim() ? "interrupted" : "unavailable");
			setError(mapTutorError(code));
			setRetrySession(sessionSnapshot);
			return;
		}
		if (finalizedTurnsRef.current.has(idempotencyKey)) return;
		finalizedTurnsRef.current.add(idempotencyKey);
		const d = result.data;
		const assistantMsg = {
			id: streamingId,
			role: "assistant",
			content: d.reply,
			timestamp: Date.now(),
			mode: sessionSnapshot.mode,
			...d.corrections.length > 0 ? { corrections: d.corrections } : {},
			...d.tip ? { tip: d.tip } : {},
			...d.nativeGloss ? { nativeGloss: d.nativeGloss } : {},
			...d.selfCorrectionPrompt ? { selfCorrectionPrompt: d.selfCorrectionPrompt } : {},
			...d.vocabSuggestions.length > 0 ? { vocabSuggestions: d.vocabSuggestions } : {},
			...result.safetyNotice ? { safetyNotice: true } : {}
		};
		const nextSession = saveTutorSession({
			...sessionSnapshot,
			messages: [...sessionSnapshot.messages, assistantMsg]
		});
		setActiveSessionId(nextSession.id);
		if (sessionSnapshot.messages.some((m) => m.role === "user") && !result.safetyNotice) {
			const meaningfulCorrections = d.corrections.filter((c) => c.category !== "style").length;
			const skill = sessionSnapshot.mode === "grammar" ? "grammar" : sessionSnapshot.mode === "vocabulary" ? "vocabulary" : "pragmatic";
			recordLearningEvent({
				id: `ev:${idempotencyKey}`,
				profileId: profile.id,
				targetLang: sessionSnapshot.targetLang,
				skill,
				eventKind: "attempt",
				source: "teacher",
				score: meaningfulCorrections === 0 ? 82 : meaningfulCorrections === 1 ? 62 : 48,
				passed: meaningfulCorrections === 0,
				conditions: {
					difficulty: sessionSnapshot.level,
					mode: "conversation",
					aiAssisted: true,
					hintUsed: prefs.hintsEnabled,
					novelContext: sessionSnapshot.mode === "roleplay"
				},
				summary: sessionSnapshot.mode
			});
		}
	};
	const send = async (rawText) => {
		const clean = rawText.trim();
		if (!clean || busy) return;
		setInput("");
		setVoiceNote(null);
		const base = ensureSession();
		const userMsg = {
			id: makeMsgId(),
			role: "user",
			content: clean,
			timestamp: Date.now(),
			mode: base.mode
		};
		const withUser = saveTutorSession({
			...base,
			status: "active",
			messages: [...base.messages, userMsg]
		});
		setActiveSessionId(withUser.id);
		await executeTurn(withUser);
	};
	const pickMode = (nextMode) => {
		setMode(nextMode);
		if (activeSession) {
			const updated = saveTutorSession({
				...activeSession,
				mode: nextMode
			});
			setActiveSessionId(updated.id);
		}
	};
	const startNewSession = (overrides) => {
		if (busy) return;
		const nextLang = overrides?.targetLang ?? learning;
		const nextMode = overrides?.mode ?? mode;
		const nextLevel = overrides?.level ?? level;
		const created = createTutorSession({
			profileId: profile.id,
			targetLang: nextLang,
			nativeLang: nextLang === uiLang ? nextLang === "ka" ? "en" : "ka" : uiLang,
			level: nextLevel,
			mode: nextMode,
			...overrides?.scenario ? { scenario: overrides.scenario } : {},
			...overrides?.photoScene ? { photoScene: overrides.photoScene } : {},
			topic: overrides?.topic ?? topic,
			goal: overrides?.goal ?? goal,
			correctionPref: prefs.correctionPref
		});
		setLearning(created.targetLang);
		setLevel(created.level);
		setMode(created.mode);
		setScenario(created.scenario);
		setTopic(created.topic);
		setGoal(created.goal);
		setActiveSessionId(created.id);
		setError(null);
		setRetrySession(null);
		return created;
	};
	const startScene = (id) => {
		if (busy) return;
		setMode("roleplay");
		setScenario(id);
		const created = activeSession && activeSession.messages.length === 0 && activeSession.status === "active" ? saveTutorSession({
			...activeSession,
			mode: "roleplay",
			scenario: id
		}) : startNewSession({
			mode: "roleplay",
			scenario: id
		});
		if (created) {
			setActiveSessionId(created.id);
			executeTurn(created);
		}
	};
	const resumeSession = (s) => {
		setActiveSessionId(s.id);
		setLearning(s.targetLang);
		setLevel(s.level);
		setMode(s.mode);
		setScenario(s.scenario);
		setTopic(s.topic);
		setGoal(s.goal);
		setError(null);
		setRetrySession(null);
		setMobilePanel("none");
	};
	const handleDeleteSession = (sessionId) => {
		deleteTutorSession(profile.id, sessionId);
		if (auth.user) callDeleteCloud({ data: { sessionId } }).catch(() => {});
		if (activeSessionId === sessionId) {
			const remaining = sessions.filter((s) => s.id !== sessionId);
			setActiveSessionId(remaining[0]?.id ?? null);
		}
	};
	(0, import_react.useEffect)(() => {
		const text = takeScene();
		const explicitLang = takeSceneTargetLang();
		if (!text || !settings.aiConsent) return;
		const lang = explicitLang ?? detectLang(text) ?? "he";
		const created = createTutorSession({
			profileId: profile.id,
			targetLang: lang,
			nativeLang: lang === uiLang ? lang === "ka" ? "en" : "ka" : uiLang,
			level,
			mode: "roleplay",
			photoScene: text,
			topic: t("სცენა ფოტოდან"),
			goal,
			correctionPref: prefs.correctionPref
		});
		setLearning(lang);
		setMode("roleplay");
		setScenario(void 0);
		setActiveSessionId(created.id);
		executeTurn(created);
	}, []);
	const handleSummarize = async () => {
		if (!activeSession || activeSession.messages.length === 0 || summarizing || busy) return;
		setSummarizing(true);
		setError(null);
		const idempotencyKey = buildSummaryIdempotencyKey(activeSession);
		const res = await callSummarize({ data: {
			profileId: profile.id,
			idempotencyKey,
			learning: activeSession.targetLang,
			native: activeSession.nativeLang,
			level: activeSession.level,
			mode: activeSession.mode,
			topic: activeSession.topic,
			goal: activeSession.goal,
			messages: activeSession.messages.slice(-40).map((m) => ({
				role: m.role,
				content: m.content
			}))
		} }).catch(() => ({
			ok: false,
			error: "unavailable"
		}));
		setSummarizing(false);
		if (!res.ok) {
			setError(mapTutorError(res.error));
			return;
		}
		const completed = saveTutorSession({
			...activeSession,
			status: "completed",
			endedAt: Date.now(),
			summary: res.summary
		});
		setActiveSessionId(completed.id);
		recordLearningEvent({
			profileId: profile.id,
			targetLang: completed.targetLang,
			skill: completed.mode === "grammar" ? "grammar" : completed.mode === "vocabulary" ? "vocabulary" : "pragmatic",
			eventKind: "completion",
			source: "teacher",
			score: null,
			passed: null,
			conditions: {
				difficulty: completed.level,
				mode: "conversation",
				aiAssisted: true,
				novelContext: completed.mode === "roleplay"
			},
			summary: `session_complete:${completed.mode}`
		});
		toast.success(t("სესიის შეჯამება მზადაა"));
	};
	const handleSaveVocab = (item) => {
		const srcLang = activeSession?.targetLang ?? learning;
		const tgtLang = activeSession?.nativeLang ?? nativeLang;
		const id = `${srcLang}>${tgtLang}|${normalizeWord(item.word)}`;
		const added = addWord({
			id,
			word: item.word,
			meaning: item.meaning,
			src: srcLang,
			target: tgtLang,
			source: "ai",
			...item.note ? { note: item.note } : {},
			...item.example ? { example: item.example } : {}
		});
		if (added) toast.success(t("შენახულია ლექსიკონში"));
		return added;
	};
	const handleSaveObservedPatterns = (patterns) => {
		const lang = activeSession?.targetLang ?? learning;
		for (const p of patterns) addTutorMemory({
			profileId: profile.id,
			category: p.category,
			origin: "inferred_observation",
			content: p.content,
			reason: p.reason,
			targetLang: lang
		});
		toast.success(t("არჩეული დაკვირვებები შეინახა მეხსიერებაში"));
	};
	const handleReportMessage = (msgId, reason, details) => {
		if (!activeSession) return;
		const updated = saveTutorSession({
			...activeSession,
			messages: activeSession.messages.map((m) => m.id === msgId ? {
				...m,
				reported: true
			} : m)
		});
		setActiveSessionId(updated.id);
		if (auth.user) callSubmitFeedback({ data: {
			profileId: profile.id,
			sessionId: activeSession.id,
			messageId: msgId,
			reason,
			details
		} }).catch(() => {});
		toast.success(t("უკუკავშირი მიღებულია. მადლობა."));
	};
	const handleCloudSync = async () => {
		if (!auth.user || syncing) return;
		setSyncing(true);
		try {
			const cloud = await callListCloud({ data: { profileId: profile.id } });
			const mergedMems = mergeTutorMemories(memories, cloud.memories);
			const mergedSess = mergeTutorSessions(sessions, cloud.sessions);
			replaceTutorState(mergedMems, mergedSess);
			await callSyncCloud({ data: {
				memories: mergedMems.filter((m) => m.profileId === profile.id).slice(0, 50),
				sessions: mergedSess.filter((s) => s.profileId === profile.id).slice(0, 15)
			} });
			toast.success(t("მეხსიერება და სესიები სინქრონიზდა"));
		} catch {
			toast.error(t("სინქრონიზაცია ვერ მოხერხდა"));
		} finally {
			setSyncing(false);
		}
	};
	const voiceSupported = canListen() || canRecordAudio();
	const stopVoiceCapture = () => {
		stopSpeechRef.current?.();
		stopSpeechRef.current = null;
		if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") mediaRecorderRef.current.stop();
		setRecording(false);
	};
	const startVoiceCapture = async () => {
		if (recording || transcribing || busy) return;
		setVoiceNote(null);
		if (canListen()) {
			setRecording(true);
			stopSpeechRef.current = listenOnce(VOICE_LOCALE[learning], (res) => {
				stopSpeechRef.current = null;
				setRecording(false);
				if ("heard" in res && res.heard[0]) {
					const text = res.heard[0].trim();
					setInput((prev) => prev.trim() ? `${prev.trim()} ${text}` : text);
					setVoiceNote(t("ტრანსკრიპტი მზადაა — შეამოწმე და სურვილისამებრ ჩაასწორე გაგზავნამდე."));
				} else setVoiceNote(t("ხმა ვერ ამოიცნო. სცადე ხელახლა ან აკრიფე ტექსტით."));
			});
			return;
		}
		if (!canRecordAudio()) return;
		try {
			const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
			mediaStreamRef.current = stream;
			const mimeType = MediaRecorder.isTypeSupported("audio/webm;codecs=opus") ? "audio/webm;codecs=opus" : MediaRecorder.isTypeSupported("audio/webm") ? "audio/webm" : MediaRecorder.isTypeSupported("audio/ogg;codecs=opus") ? "audio/ogg;codecs=opus" : MediaRecorder.isTypeSupported("audio/ogg") ? "audio/ogg" : "audio/mp4";
			const rec = new MediaRecorder(stream, { mimeType });
			mediaRecorderRef.current = rec;
			const chunks = [];
			rec.ondataavailable = (ev) => {
				if (ev.data.size > 0) chunks.push(ev.data);
			};
			rec.onstop = async () => {
				stream.getTracks().forEach((tr) => tr.stop());
				mediaStreamRef.current = null;
				mediaRecorderRef.current = null;
				setRecording(false);
				const blob = new Blob(chunks, { type: mimeType });
				if (blob.size < 200) return;
				setTranscribing(true);
				try {
					const audio = await blobToBase64(blob);
					const safeMime = mimeType === "audio/webm;codecs=opus" || mimeType === "audio/webm" || mimeType === "audio/ogg;codecs=opus" || mimeType === "audio/ogg" || mimeType === "audio/mp4" ? mimeType : "audio/webm";
					const res = await callTranscribe({ data: {
						profileId: profile.id,
						audio,
						mime: safeMime,
						language: learning
					} });
					if (res.transcript) {
						setInput((prev) => prev.trim() ? `${prev.trim()} ${res.transcript}` : res.transcript);
						setVoiceNote(t("ტრანსკრიპტი მზადაა — შეამოწმე და სურვილისამებრ ჩაასწორე გაგზავნამდე."));
					} else if (res.error === "rate_limited" || res.error === "quota_exceeded" || res.error === "unconfigured" || res.error === "credits") setVoiceNote(mapTutorError(res.error));
					else setVoiceNote(t("ხმის გარდაქმნა ვერ მოხერხდა. აკრიფე ტექსტით."));
				} catch {
					setVoiceNote(t("ხმის გარდაქმნა ვერ მოხერხდა. აკრიფე ტექსტით."));
				} finally {
					setTranscribing(false);
				}
			};
			setRecording(true);
			rec.start();
		} catch {
			setRecording(false);
			setVoiceNote(t("მიკროფონზე წვდომა არ არის დაშვებული. გააგრძელე ტექსტით."));
		}
	};
	if (!settings.aiConsent) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-3xl px-4 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl font-bold",
				children: t("AI მასწავლებელი")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-muted-foreground",
				children: t("მასწავლებელს AI დამუშავება სჭირდება, რომელიც გამორთულია.")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "outline",
				className: "mt-3 rounded-full",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/settings",
					children: t("ჩართვა")
				})
			})
		]
	});
	const msgs = activeSession?.messages ?? [];
	const activeModeMeta = TUTOR_MODES.find((m) => m.id === mode);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		dir: uiLang === "he" ? "rtl" : "ltr",
		className: "mx-auto max-w-6xl px-4 py-7 lg:px-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl",
					children: ["AI ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gold",
						children: t("მასწავლებელი")
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1.5 text-sm text-muted-foreground",
					children: t("ადაპტური დიალოგი გამჭვირვალე სასწავლო მეხსიერებით და სტრუქტურირებული უკუკავშირით.")
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "outline",
							size: "sm",
							className: "h-9 rounded-full",
							onClick: () => startNewSession(),
							disabled: busy,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("ახალი სესია") })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "outline",
							size: "sm",
							className: "h-9 rounded-full",
							onClick: () => {
								setShowHistoryDesktop((v) => !v);
								setMobilePanel((p) => p === "history" ? "none" : "history");
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								t("სესიები"),
								" (",
								sessions.length,
								")"
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: showPronunciationStudio ? "default" : "outline",
							size: "sm",
							className: cn("h-9 rounded-full", showPronunciationStudio && "bg-gold text-primary-foreground shadow-glow"),
							onClick: () => setShowPronunciationStudio((v) => !v),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("გამოთქმის სტუდია") })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "outline",
							size: "sm",
							className: "h-9 rounded-full lg:hidden",
							onClick: () => setMobilePanel((p) => p === "memory" ? "none" : "memory"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brain, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								t("მეხსიერება"),
								" (",
								memories.filter((m) => m.targetLang === learning).length,
								")"
							] })]
						}),
						auth.user && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "outline",
							size: "sm",
							className: "h-9 rounded-full",
							disabled: syncing,
							onClick: () => void handleCloudSync(),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cloud, { className: cn("h-4 w-4", syncing && "animate-pulse") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("სინქრონიზაცია") })]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-5 space-y-3 rounded-3xl luxury-card p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dropdown, {
								label: t("სასწავლო ენა"),
								value: learning,
								onChange: (v) => {
									setLearning(v);
									if (activeSession && activeSession.messages.length === 0) saveTutorSession({
										...activeSession,
										targetLang: v
									});
									else startNewSession({ targetLang: v });
								},
								options: [
									{
										value: "he",
										label: t("ვსწავლობ: עברית")
									},
									{
										value: "en",
										label: t("ვსწავლობ: English")
									},
									{
										value: "ka",
										label: t("Learning: ქართული")
									}
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dropdown, {
								label: t("დონე"),
								value: level,
								onChange: (v) => {
									setLevel(v);
									if (activeSession) saveTutorSession({
										...activeSession,
										level: v
									});
								},
								options: LEVELS.map((l) => ({
									value: l,
									label: l
								}))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dropdown, {
								label: t("შესწორების სტილი"),
								value: prefs.correctionPref,
								onChange: (v) => {
									updateTutorPrefs(profile.id, { correctionPref: v });
									if (activeSession) saveTutorSession({
										...activeSession,
										correctionPref: v
									});
								},
								options: [
									{
										value: "immediate",
										label: t(CORRECTION_PREF_LABEL.immediate)
									},
									{
										value: "after_response",
										label: t(CORRECTION_PREF_LABEL.after_response)
									},
									{
										value: "on_request",
										label: t(CORRECTION_PREF_LABEL.on_request)
									}
								]
							}),
							canSpeak() && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "ms-auto flex items-center gap-1.5 rounded-full border border-border/70 bg-background/70 px-3 py-1 text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-3.5 w-3.5 text-primary" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: t("სიჩქარე")
									}),
									TTS_RATES.map((rate) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => updateTutorPrefs(profile.id, { ttsRate: rate }),
										className: cn("rounded-full px-1.5 py-0.5 text-[11px] font-medium transition-colors", prefs.ttsRate === rate ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"),
										children: [rate, "x"]
									}, rate))
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						role: "tablist",
						"aria-label": t("სწავლების რეჟიმი"),
						className: "flex gap-1.5 overflow-x-auto pb-1",
						children: TUTOR_MODES.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							role: "tab",
							"aria-selected": mode === m.id,
							onClick: () => pickMode(m.id),
							className: cn("shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-all", mode === m.id ? "border-primary bg-gold text-primary-foreground shadow-glow" : "border-border/70 bg-card/80 text-muted-foreground hover:border-primary/35 hover:text-foreground"),
							children: t(m.labelKey)
						}, m.id))
					}),
					activeModeMeta && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: t(activeModeMeta.descKey)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-2 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							dir: "auto",
							value: topic,
							onChange: (e) => {
								setTopic(e.target.value);
								if (activeSession) saveTutorSession({
									...activeSession,
									topic: e.target.value
								});
							},
							placeholder: t("თემა (არასავალდებულო, მაგ: საყიდლები, სამსახური)"),
							"aria-label": t("სესიის თემა"),
							className: "h-9 text-xs"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							dir: "auto",
							value: goal,
							onChange: (e) => {
								setGoal(e.target.value);
								if (activeSession) saveTutorSession({
									...activeSession,
									goal: e.target.value
								});
							},
							placeholder: t("მიზანი (არასავალდებულო, მაგ: წარსული დროის ვარჯიში)"),
							"aria-label": t("სესიის მიზანი"),
							className: "h-9 text-xs"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex cursor-pointer items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
								checked: prefs.hintsEnabled,
								onCheckedChange: (v) => updateTutorPrefs(profile.id, { hintsEnabled: v })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("მინიშნებები") })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex cursor-pointer items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
								checked: prefs.nativeExplanations,
								onCheckedChange: (v) => updateTutorPrefs(profile.id, { nativeExplanations: v })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("განმარტება მშობლიურ ენაზე") })]
						})]
					})
				]
			}),
			mode === "exam_prep" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-testid": "exam-prep-disclaimer",
				className: "mt-3 flex items-start gap-2.5 rounded-2xl border border-amber-500/35 bg-amber-500/10 px-4 py-3 text-xs text-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 h-4 w-4 shrink-0 text-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t("მხოლოდ სავარჯიშო პრაქტიკა — ეს არ არის ოფიციალური გამოცდის ან სერტიფიკატის შედეგი.") })]
			}),
			mode === "roleplay" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				"aria-label": t("სიტუაციები"),
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-2 sm:grid-cols-4",
					children: SCENARIOS.map(({ id, titleKey, placeKey, icon: Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: busy,
						"aria-pressed": scenario === id,
						onClick: () => startScene(id),
						className: cn("press rounded-2xl p-3 text-start transition-all disabled:opacity-60", scenario === id ? "bg-gold text-primary-foreground shadow-glow" : "luxury-surface hover:border-primary/40"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4.5 w-4.5" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-2 block text-xs font-semibold leading-tight",
								children: t(titleKey)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: cn("mt-0.5 block text-[11px]", scenario === id ? "opacity-85" : "text-muted-foreground"),
								children: t(placeKey)
							})
						]
					}, id))
				})
			}),
			activeSession?.photoScene && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				"data-testid": "photo-scene",
				className: "mt-4 grid grid-cols-[auto_minmax(0,1fr)] items-start gap-2.5 rounded-2xl border border-primary/30 bg-primary/10 p-3.5 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "mt-0.5 h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
						className: "block",
						children: t("სცენა შენი ფოტოდან")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						dir: "auto",
						className: "line-clamp-2 text-muted-foreground",
						children: activeSession.photoScene
					})]
				})]
			}),
			(showHistoryDesktop || mobilePanel === "history") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"aria-label": t("შენახული სესიები"),
				className: "mt-4 rounded-3xl luxury-card p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-semibold text-foreground",
						children: t("შენახული სესიები")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "ghost",
						size: "sm",
						className: "h-7 text-xs",
						onClick: () => {
							setShowHistoryDesktop(false);
							if (mobilePanel === "history") setMobilePanel("none");
						},
						children: t("დახურვა")
					})]
				}), sessions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-xs text-muted-foreground",
					children: t("შენახული სესიები ჯერ არ არის.")
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2.5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3",
					children: sessions.map((s) => {
						const isCurrent = s.id === activeSession?.id;
						const modeLabel = TUTOR_MODES.find((m) => m.id === s.mode)?.labelKey ?? s.mode;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: cn("flex items-center justify-between gap-2 rounded-2xl border px-3 py-2.5 text-xs", isCurrent ? "border-primary/50 bg-primary/10" : "border-border/70 bg-background-alt/60"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "min-w-0 flex-1 text-start",
								onClick: () => resumeSession(s),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1.5 font-semibold text-foreground",
									children: [s.status === "completed" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5 shrink-0 text-verified" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate",
										children: s.topic || t(modeLabel)
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "mt-0.5 block text-[11px] text-muted-foreground",
									children: [
										s.targetLang.toUpperCase(),
										" · ",
										s.level,
										" · ",
										s.messages.length,
										" ",
										t("შეტყობინება")
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": t("სესიის წაშლა"),
								onClick: () => handleDeleteSession(s.id),
								className: "rounded-md p-1 text-muted-foreground hover:text-destructive",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
							})]
						}, s.id);
					})
				})]
			}),
			mobilePanel === "memory" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 lg:hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MemoryPanel, {
					targetLang: learning,
					level,
					prefs,
					intelPrefs,
					memories,
					onToggleGlobalPause: (paused) => updateTutorPrefs(profile.id, { memoryPaused: paused }),
					onAddMemory: (input) => addTutorMemory({
						profileId: profile.id,
						category: input.category,
						origin: "explicit_saved",
						content: input.content,
						reason: input.reason,
						targetLang: learning
					}),
					onUpdateMemory: (id, patch) => updateTutorMemory(profile.id, id, patch),
					onDeleteMemory: (id) => {
						deleteTutorMemory(profile.id, id);
						if (auth.user) callDeleteCloud({ data: { memoryId: id } }).catch(() => {});
					},
					onClearAllMemories: () => {
						clearTutorMemoriesForProfile(profile.id);
						if (auth.user) callDeleteCloud({ data: { profileId: profile.id } }).catch(() => {});
						toast.success(t("მეხსიერება გასუფთავდა"));
					}
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-h-[44vh] space-y-3.5 rounded-3xl luxury-card p-4 sm:p-6",
							children: [
								msgs.length === 0 && !streamingTurn ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid place-items-center py-10 text-center",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "grid h-14 w-14 place-items-center rounded-2xl border border-primary/25 bg-primary/10 text-primary",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "h-7 w-7" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-4 max-w-md text-sm text-muted-foreground",
											children: mode === "roleplay" ? t("აირჩიე სიტუაცია ზემოთ — მასწავლებელი სცენას თავად დაიწყებს — ან დაიწყე თავისუფალი როლური თამაში.") : t("აირჩიე რეჟიმი და დაიწყე საუბარი.")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "button",
											variant: "secondary",
											className: "mt-5 h-auto max-w-full rounded-3xl border border-border/70 px-5 py-2.5 text-center whitespace-normal break-words hover:border-primary/40",
											onClick: () => void send(t(STARTERS[mode])),
											children: t(STARTERS[mode])
										})
									]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [msgs.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TutorMessageBubble, {
									msg: m,
									targetLang: activeSession?.targetLang ?? learning,
									nativeLang: activeSession?.nativeLang ?? nativeLang,
									ttsRate: prefs.ttsRate,
									showNativeByDefault: prefs.nativeExplanations,
									onSaveVocab: handleSaveVocab,
									onReportMessage: handleReportMessage,
									onPracticePronunciation: (phrase) => {
										setPronunciationTarget(phrase);
										setShowPronunciationStudio(true);
									}
								}, m.id)), streamingTurn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TutorMessageBubble, {
									msg: {
										id: streamingTurn.id,
										role: "assistant",
										content: streamingTurn.content,
										timestamp: Date.now(),
										mode: streamingTurn.mode
									},
									targetLang: activeSession?.targetLang ?? learning,
									nativeLang: activeSession?.nativeLang ?? nativeLang,
									ttsRate: prefs.ttsRate,
									showNativeByDefault: prefs.nativeExplanations,
									isStreaming: true,
									onSaveVocab: handleSaveVocab,
									onReportMessage: handleReportMessage
								}, streamingTurn.id)] }),
								busy && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: streamingTurn?.content ? t("პასუხობს…") : t("ფიქრობს…") })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "button",
										variant: "outline",
										size: "sm",
										className: "h-8 rounded-full text-xs",
										onClick: stopGeneration,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("გენერაციის შეჩერება") })]
									})]
								}),
								error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									role: "alert",
									className: "flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-sm text-destructive",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: error }), retrySession && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "button",
										variant: "outline",
										size: "sm",
										className: "h-8 rounded-full border-destructive/40 text-xs",
										onClick: () => void executeTurn(retrySession),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("თავიდან ცდა") })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: endRef })
							]
						}),
						showPronunciationStudio && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PronunciationStudio, {
							profileId: profile.id,
							targetLang: activeSession?.targetLang ?? learning,
							uiLang,
							ttsRate: prefs.ttsRate,
							targetText: pronunciationTarget,
							onTargetTextChange: setPronunciationTarget,
							memoryPaused: prefs.memoryPaused,
							onSaveObservation: (obs) => {
								addTutorMemory({
									profileId: profile.id,
									category: obs.category,
									origin: "inferred_observation",
									content: obs.content,
									reason: obs.reason,
									targetLang: activeSession?.targetLang ?? learning
								});
							}
						}),
						activeSession?.summary && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SessionSummaryCard, {
							summary: activeSession.summary,
							targetLang: activeSession.targetLang,
							nativeLang: activeSession.nativeLang,
							memoryPaused: prefs.memoryPaused,
							onSaveVocab: handleSaveVocab,
							onSaveObservedPatterns: handleSaveObservedPatterns,
							onStartTaskPrompt: (prompt) => {
								setInput(prompt);
								composerRef.current?.focus();
							}
						}, `${activeSession.id}:${activeSession.summary.idempotencyKey}`),
						msgs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2 px-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: activeSession?.status === "completed" ? t("სესია შეჯამებულია — შეგიძლია გააგრძელო საუბარი ან დაიწყო ახალი.") : t("როცა მზად იქნები, შეაჯამე სესია სიტყვებისა და შეცდომების შესანახად.")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "button",
								variant: "outline",
								size: "sm",
								className: "h-9 rounded-full",
								disabled: summarizing || busy,
								onClick: () => void handleSummarize(),
								children: [summarizing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCheckCorner, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: activeSession?.summary ? t("შეჯამების განახლება") : t("სესიის დასრულება და შეჯამება") })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							className: "sticky bottom-3 space-y-2 rounded-2xl luxury-card p-2.5 shadow-glow",
							onSubmit: (e) => {
								e.preventDefault();
								send(input);
							},
							children: [(recording || transcribing || voiceNote) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								role: "status",
								"aria-live": "polite",
								className: "flex items-center gap-2 rounded-xl bg-primary/10 px-3 py-1.5 text-xs text-foreground",
								children: [
									recording && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-2 animate-pulse rounded-full bg-destructive" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("მიკროფონი ჩართულია — დააჭირე გაჩერებას როცა დაასრულებ.") })] }),
									transcribing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("ხმა გარდაიქმნება ტექსტად…") })] }),
									!recording && !transcribing && voiceNote && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex w-full flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: voiceNote }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5",
											children: [input.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												type: "button",
												variant: "ghost",
												size: "sm",
												className: "h-6 rounded-full px-2 text-[11px]",
												"aria-label": t("ტექსტის გასუფთავება"),
												onClick: () => {
													setInput("");
													setVoiceNote(null);
												},
												children: t("გასუფთავება")
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": t("დახურვა"),
												onClick: () => setVoiceNote(null),
												className: "rounded-md p-0.5 text-muted-foreground hover:text-foreground",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" })
											})]
										})]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-end gap-2",
								children: [
									voiceSupported && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										size: "icon",
										variant: recording ? "destructive" : "outline",
										className: "h-11 w-11 shrink-0 rounded-full",
										disabled: busy || transcribing,
										"aria-label": recording ? t("ჩაწერის შეჩერება") : t("ხმოვანი შეყვანა"),
										onClick: () => recording ? stopVoiceCapture() : void startVoiceCapture(),
										children: recording ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "h-4 w-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
										ref: composerRef,
										dir: "auto",
										value: input,
										onChange: (e) => setInput(e.target.value),
										onKeyDown: (e) => {
											if (e.key === "Enter" && !e.shiftKey) {
												e.preventDefault();
												send(input);
											}
										},
										placeholder: t("დაწერე პასუხი ან კითხვა…"),
										className: "min-h-11 resize-none border-0 bg-transparent focus-visible:ring-0",
										rows: 1
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "submit",
										size: "icon",
										className: "h-11 w-11 shrink-0 rounded-full bg-gold shadow-glow",
										disabled: busy || !input.trim(),
										"aria-label": t("გაგზავნა"),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-4 w-4" })
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1 text-center text-xs text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t("AI-ის ახსნები შეიძლება შეიცავდეს შეცდომებს და არ არის ავტორიტეტული ლექსიკონი.") }), voiceSupported && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								t("ხმოვანი შეყვანა მხოლოდ ტექსტად გარდაიქმნება — აუდიო არ ინახება და გამოთქმის აკუსტიკური ქულა არ იზომება."),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/coach",
									className: "underline underline-offset-2 hover:text-primary",
									children: t("ხმამაღლა კითხვის მწვრთნელი")
								})
							] })]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "hidden lg:sticky lg:top-20 lg:block",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MemoryPanel, {
						targetLang: learning,
						level,
						prefs,
						intelPrefs,
						memories,
						onToggleGlobalPause: (paused) => updateTutorPrefs(profile.id, { memoryPaused: paused }),
						onAddMemory: (input) => addTutorMemory({
							profileId: profile.id,
							category: input.category,
							origin: "explicit_saved",
							content: input.content,
							reason: input.reason,
							targetLang: learning
						}),
						onUpdateMemory: (id, patch) => updateTutorMemory(profile.id, id, patch),
						onDeleteMemory: (id) => {
							deleteTutorMemory(profile.id, id);
							if (auth.user) callDeleteCloud({ data: { memoryId: id } }).catch(() => {});
						},
						onClearAllMemories: () => {
							clearTutorMemoriesForProfile(profile.id);
							if (auth.user) callDeleteCloud({ data: { profileId: profile.id } }).catch(() => {});
							toast.success(t("მეხსიერება გასუფთავდა"));
						}
					})
				})]
			})
		]
	});
}
//#endregion
export { TeacherWorkspace, GatedTeacher as component };
