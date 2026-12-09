import { o as __toESM } from "./_runtime.mjs";
import { b as Link, x as useNavigate } from "./_libs/@tanstack/react-router+[...].mjs";
import { l as createServerFn } from "./_ssr/createServerFn-yTfeHp1H.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { g as require_jsx_runtime } from "./_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as useServerFn } from "./_ssr/useServerFn-CrZF2pjq.mjs";
import { t as requireSupabaseAuth } from "./_ssr/auth-middleware-DXDAgtZ3.mjs";
import { a as computeExchangeSkillProgress, c as evaluateSessionAiConsent, d as suggestTopicsForPair, i as checkClientMessageRate, l as formatTimeInZone, n as SELF_REFLECTION_PROMPTS, r as buildSelfReflectionReport, s as detectBrowserTimeZone, t as CONSTRUCTIVE_BADGES, u as moderateExchangeText } from "./_ssr/exchange-loop-Dycs8fhf.mjs";
import { c as useT } from "./_ssr/i18n-DpByRiPL.mjs";
import { l as earn, s as detectLang, v as normalizeWord } from "./_ssr/missions-DGhkoEth.mjs";
import { I as recordLearningEvent, X as useLearningEvents } from "./_ssr/passport-Dc3nveY2.mjs";
import { t as createSsrRpc } from "./_ssr/createSsrRpc-D4eTTQrz.mjs";
import { t as cn } from "./_ssr/utils-C_uf36nf.mjs";
import { Cn as Ban, D as ShieldCheck, Dt as GraduationCap, Ht as EllipsisVertical, Mt as Flag, O as ShieldAlert, On as ArrowLeft, Rt as Eye, W as Play, Y as PenLine, Zt as Clock, _n as BookmarkPlus, bn as BookOpenText, cn as ChevronDown, d as TriangleAlert, dt as LogOut, f as TrendingUp, ft as Lock, gt as Lightbulb, h as Timer, in as CircleCheck, j as Send, k as Share2, ln as Check, mn as CalendarClock, n as X, nt as Mic, on as ChevronUp, pt as LoaderCircle, st as MessageSquareHeart, v as Star, vn as BookmarkCheck, x as Sparkles, y as Square, yn as BookOpen, yt as Languages, zt as EyeOff } from "./_libs/lucide-react.mjs";
import { a as Route, i as DropdownMenuTrigger, n as DropdownMenuContent, r as DropdownMenuItem, t as DropdownMenu } from "./_matchId-CWTCt2SQ.mjs";
import { t as supabase } from "./_ssr/client-Bfdk5EIj.mjs";
import { t as Button } from "./_ssr/button-Bw0yELZO.mjs";
import { m as useActiveProfile } from "./_ssr/profiles-CMjFNETm.mjs";
import { d as string, i as array, l as object, r as _enum } from "./_libs/tanstack__zod-adapter+zod.mjs";
import { c as lookupLocal, o as hasWord, s as keyOf, t as addWord } from "./_ssr/vocab-DSQQjjdV.mjs";
import { t as Textarea } from "./_ssr/textarea-DwLvULbt.mjs";
import { t as sendScene } from "./_ssr/handoff-DGl5k-3k.mjs";
import { t as Input } from "./_ssr/input-BMa0P1yt.mjs";
import { t as Switch } from "./_ssr/switch-FKj4OYXN.mjs";
import { a as DialogHeader, i as DialogFooter, n as DialogContent, o as DialogTitle, t as Dialog } from "./_ssr/dialog-B0JGVOUV.mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { i as useQuery, o as useQueryClient, t as useMutation } from "./_libs/tanstack__react-query.mjs";
import { C as saveSessionConsent, D as wordDiff, E as useExchangeRealtime, S as saveMySessionNotes, T as upsertSessionPlan, _ as langOf, a as MESSAGES_POLL_MS, b as partnerId, f as fetchMyFeedbackReport, g as fetchSharedHighlights, h as fetchSessionConsents, o as activeLang, p as fetchMySessionNotes, s as asCorrection, t as ExchangeGate, u as fetchLatestSession, v as markSeen, w as sessionPhase, x as qk } from "./_ssr/exchange-CHpR3nRN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_matchId-B3_TxkiZ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var lang = _enum([
	"ka",
	"en",
	"he"
]);
var exchangeTopic = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	a: lang,
	b: lang,
	interests: array(string().max(30)).max(24)
}).parse(d)).handler(createSsrRpc("db1710d12c565715cd18717027d28bbdce484677cbf1baddcf9c30d86348fae0"));
var exchangeTranslate = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	text: string().min(1).max(2e3),
	target: lang,
	matchId: string().uuid(),
	sessionId: string().uuid().optional()
}).parse(d)).handler(createSsrRpc("89a0081db989af1e1d932327478b84d1eaba55e8795702ac7feeb6d0d8662937"));
var exchangePolish = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	text: string().min(2).max(2e3),
	native: lang
}).parse(d)).handler(createSsrRpc("5fefc83f9d18406c3409d15970973b99a719bca3e09146435a8d698ce5a08011"));
var exchangeStoryOpening = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	a: lang,
	b: lang,
	interests: array(string().max(30)).max(24)
}).parse(d)).handler(createSsrRpc("6fabc91188ca0511517b94ccd7b7b7a02d2da64666b25650a8b5fb8fb2f29e3c"));
var exchangeStoryReview = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	lines: array(string().min(1).max(600)).min(2).max(40),
	native: lang,
	matchId: string().uuid(),
	sessionId: string().uuid().optional()
}).parse(d)).handler(createSsrRpc("fa9f7dfd4ea91267984c72de2b893ef4ddb79ba7248b629dc787f0825ee23c4c"));
var exchangePrepRoleplay = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	topicTitle: string().max(160),
	goal: string().max(240),
	nativeLang: lang,
	targetLang: lang,
	level: _enum([
		"A1",
		"A2",
		"B1",
		"B2",
		"C1",
		"C2"
	]),
	userDraft: string().max(600)
}).parse(d)).handler(createSsrRpc("83acc40564574e63d143c0c4c52d7fd4e8cce53210a33ecbdc4b93343561d7c6"));
var exchangeSendMessage = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	matchId: string().uuid(),
	content: string().max(2e3),
	audioUrl: string().max(300).optional()
}).parse(d)).handler(createSsrRpc("ce1fe5821c8e9266d7329a99a12399bf2f7dc52522c4859a585445a3355f4cb8"));
var exchangeGenerateSessionFeedback = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	matchId: string().uuid(),
	sessionId: string().uuid()
}).parse(d)).handler(createSsrRpc("a749dd6278c13ad1b067f6ba6d86e4ac77ba2d3d7fc33c698e35a0676ab2ac63"));
function useMatchConsentState(match, session, consents) {
	return (0, import_react.useMemo)(() => {
		if (!session) return {
			allowed: false,
			reason: "awaiting_partner",
			consentedUserIds: [],
			missingUserIds: [match.user_1_id, match.user_2_id],
			declinedUserIds: []
		};
		return evaluateSessionAiConsent({
			participantIds: [match.user_1_id, match.user_2_id],
			consents: consents.map((c) => ({
				session_id: c.session_id,
				user_id: c.user_id,
				consent_status: c.consent_status,
				process_text: c.process_text,
				process_voice: c.process_voice
			})),
			requireText: true,
			requireVoice: false
		});
	}, [
		match.user_1_id,
		match.user_2_id,
		session,
		consents
	]);
}
function SessionPrepCard({ match, me, partner, session }) {
	const t = useT();
	const qc = useQueryClient();
	const [open, setOpen] = (0, import_react.useState)(!session || session.status === "planned");
	const [prepOpen, setPrepOpen] = (0, import_react.useState)(false);
	const suggestions = (0, import_react.useMemo)(() => suggestTopicsForPair({
		myNative: me.native_language,
		myTarget: me.target_language,
		myInterests: me.interests,
		partnerInterests: partner.interests,
		level: me.level
	}), [
		me.native_language,
		me.target_language,
		me.interests,
		partner.interests,
		me.level
	]);
	const defaultTopic = suggestions[0];
	const [topicKey, setTopicKey] = (0, import_react.useState)(session?.topic_key || defaultTopic.key);
	const [topicTitle, setTopicTitle] = (0, import_react.useState)(session?.topic_title || t(defaultTopic.titleKey));
	const [goal, setGoal] = (0, import_react.useState)(session?.goal || t(defaultTopic.goalKey));
	const [challenge, setChallenge] = (0, import_react.useState)(session?.challenge_prompt || t(defaultTopic.challengeKey));
	const [scheduledFor, setScheduledFor] = (0, import_react.useState)(session?.scheduled_for ? session.scheduled_for.slice(0, 16) : "");
	const [savedVocabKeys, setSavedVocabKeys] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		if (!session) return;
		setTopicKey(session.topic_key);
		setTopicTitle(session.topic_title);
		setGoal(session.goal);
		setChallenge(session.challenge_prompt);
		setScheduledFor(session.scheduled_for ? session.scheduled_for.slice(0, 16) : "");
	}, [session?.id, session?.updated_at]);
	const myTz = me.timezone || detectBrowserTimeZone();
	const partnerTz = partner.timezone || "UTC";
	const activeSuggestion = (0, import_react.useMemo)(() => suggestions.find((s) => s.key === topicKey) ?? defaultTopic, [
		suggestions,
		topicKey,
		defaultTopic
	]);
	const vocabPreview = (0, import_react.useMemo)(() => {
		if (Array.isArray(session?.vocab_preview) && session.vocab_preview.length > 0) return session.vocab_preview;
		return activeSuggestion.vocab;
	}, [session?.vocab_preview, activeSuggestion.vocab]);
	const starters = (0, import_react.useMemo)(() => {
		if (Array.isArray(session?.starter_questions) && session.starter_questions.length > 0) return session.starter_questions;
		return activeSuggestion.starters[me.target_language] ?? [];
	}, [
		session?.starter_questions,
		activeSuggestion.starters,
		me.target_language
	]);
	const agenda = (0, import_react.useMemo)(() => {
		if (Array.isArray(session?.agenda) && session.agenda.length > 0) return session.agenda;
		return activeSuggestion.agenda.map((a) => ({
			...a,
			label: t(a.label)
		}));
	}, [
		session?.agenda,
		activeSuggestion.agenda,
		t
	]);
	const savePlan = useMutation({
		mutationFn: async (nextStatus) => {
			const scheduledIso = scheduledFor ? new Date(scheduledFor).toISOString() : null;
			return upsertSessionPlan({
				id: session?.id,
				matchId: match.id,
				createdBy: me.user_id,
				topicKey,
				topicTitle: topicTitle.trim() || t("თავისუფალი საუბარი"),
				goal: goal.trim(),
				agenda,
				challengePrompt: challenge.trim(),
				starterQuestions: starters,
				vocabPreview,
				scheduledFor: scheduledIso,
				creatorTimezone: myTz,
				partnerTimezone: partnerTz,
				status: nextStatus ?? (session?.status || "planned")
			});
		},
		onSuccess: async () => {
			await qc.invalidateQueries({ queryKey: qk.session(match.id) });
			toast.success(t("სესიის გეგმა შენახულია"));
		},
		onError: () => toast.error(t("ვერ მოხერხდა. სცადე ხელახლა."))
	});
	const optOutStructured = () => {
		setTopicKey("free");
		setTopicTitle(t("თავისუფალი საუბარი (სავალდებულო თემის გარეშე)"));
		setGoal("");
		setChallenge("");
	};
	const handleSavePreviewWord = (v) => {
		const native = me.native_language;
		const id = keyOf(v.word, v.lang, native);
		if (hasWord(id)) {
			toast.info(t("ეს სიტყვა უკვე გაქვს ლექსიკონში"));
			return;
		}
		if (addWord({
			id,
			word: v.word,
			meaning: t(v.meaning),
			src: v.lang,
			target: native,
			source: "dictionary",
			note: v.note ?? ""
		})) {
			setSavedVocabKeys((prev) => [...prev, v.word]);
			toast.success(t("სიტყვა შენახულია პირად ლექსიკონში"));
		}
	};
	const notesQ = useQuery({
		queryKey: qk.notes(session?.id ?? "none"),
		enabled: Boolean(session?.id),
		queryFn: () => fetchMySessionNotes(session.id, me.user_id)
	});
	const [prepNote, setPrepNote] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (notesQ.data) setPrepNote(notesQ.data.prep_notes);
	}, [notesQ.data?.prep_notes]);
	const savePrepNote = useMutation({
		mutationFn: async () => {
			if (!session?.id) return;
			return saveMySessionNotes({
				sessionId: session.id,
				userId: me.user_id,
				prepNotes: prepNote,
				wentWell: notesQ.data?.reflection_what_went_well ?? "",
				wasHard: notesQ.data?.reflection_was_hard ?? "",
				nextGoal: notesQ.data?.reflection_next_goal ?? "",
				selfRating: notesQ.data?.self_rating ?? null
			});
		},
		onSuccess: () => {
			if (session?.id) qc.invalidateQueries({ queryKey: qk.notes(session.id) });
			toast.success(t("პირადი ჩანიშვნა შენახულია"));
		},
		onError: () => toast.error(t("ვერ მოხერხდა. სცადე ხელახლა."))
	});
	const roleplayFn = useServerFn(exchangePrepRoleplay);
	const [draftLine, setDraftLine] = (0, import_react.useState)("");
	const roleplay = useMutation({ mutationFn: () => roleplayFn({ data: {
		topicTitle: topicTitle || t("ყოველდღიური საუბარი"),
		goal: goal || t("დიალოგი"),
		nativeLang: me.native_language,
		targetLang: me.target_language,
		level: me.level || "A1",
		userDraft: draftLine.trim()
	} }) });
	const statusLabels = {
		planned: t("დაგეგმილი"),
		active: t("აქტიური"),
		completed: t("დასრულებული"),
		cancelled: t("გაუქმებული")
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-4 rounded-3xl glass p-4",
		"aria-label": t("სესიის მომზადება და თემა"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2 text-xs text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1 font-medium text-primary",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "h-3.5 w-3.5" }),
								" ",
								t("საერთო გეგმა · ორივე ხედავს")
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: statusLabels[session?.status ?? "planned"] }),
						partner.availability_note && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: partner.availability_note })] })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-1 truncate font-display text-lg font-semibold",
					dir: "auto",
					children: session?.topic_title || topicTitle
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				type: "button",
				variant: "ghost",
				size: "sm",
				className: "min-h-11 rounded-full px-3",
				"aria-expanded": open,
				onClick: () => setOpen((v) => !v),
				children: [open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "ms-1",
					children: open ? t("დამალვა") : t("გეგმის ნახვა")
				})]
			})]
		}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 space-y-4 border-t border-border/60 pt-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [suggestions.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": topicKey === s.key,
						onClick: () => {
							setTopicKey(s.key);
							setTopicTitle(t(s.titleKey));
							setGoal(t(s.goalKey));
							setChallenge(t(s.challengeKey));
						},
						className: cn("min-h-11 rounded-2xl border px-3 py-1.5 text-start text-xs font-medium transition-colors", topicKey === s.key ? "border-primary bg-primary/15 text-foreground" : "border-border bg-secondary/40 text-muted-foreground hover:text-foreground"),
						children: t(s.titleKey)
					}, s.key)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: optOutStructured,
						className: cn("min-h-11 rounded-2xl border px-3 py-1.5 text-xs", topicKey === "free" ? "border-primary bg-primary/15" : "border-border text-muted-foreground"),
						children: t("თემის შეცვლა / თავისუფალი საუბარი")
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-xs font-medium",
						children: [t("შეთანხმებული თემა"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							dir: "auto",
							value: topicTitle,
							maxLength: 160,
							onChange: (e) => setTopicTitle(e.target.value),
							className: "mt-1 rounded-2xl"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-xs font-medium",
						children: [t("სესიის მიზანი"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							dir: "auto",
							value: goal,
							maxLength: 240,
							onChange: (e) => setGoal(e.target.value),
							className: "mt-1 rounded-2xl"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-xs font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, { className: "h-3.5 w-3.5" }),
								" ",
								t("დაგეგმილი დრო (არასავალდებულო)")
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "datetime-local",
							value: scheduledFor,
							onChange: (e) => setScheduledFor(e.target.value),
							className: "mt-1 rounded-2xl"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl bg-secondary/40 p-3 text-xs text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-center gap-1 font-medium text-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5" }),
									" ",
									t("დროის სარტყლები")
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1",
								children: [
									t("შენი დრო"),
									" (",
									myTz,
									"): ",
									scheduledFor ? formatTimeInZone(scheduledFor, myTz) : formatTimeInZone(/* @__PURE__ */ new Date(), myTz)
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								partner.display_name,
								" (",
								partnerTz,
								"):",
								" ",
								scheduledFor ? formatTimeInZone(scheduledFor, partnerTz) : formatTimeInZone(/* @__PURE__ */ new Date(), partnerTz)
							] })
						]
					})]
				}),
				challenge && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "rounded-2xl bg-primary/10 px-3 py-2 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold",
							children: t("დონის შესაფერისი გამოწვევა:")
						}),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							dir: "auto",
							children: challenge
						})
					]
				}),
				agenda.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium text-muted-foreground",
					children: t("საერთო დღის წესრიგი")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-1.5 grid gap-2 sm:grid-cols-3",
					children: agenda.map((step, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "rounded-2xl bg-secondary/40 p-2.5 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-semibold tabular-nums",
							children: [
								i + 1,
								". ",
								step.minutes,
								" ",
								t("წთ")
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-0.5 text-muted-foreground",
							dir: "auto",
							children: step.label
						})]
					}, step.id))
				})] }),
				starters.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium text-muted-foreground",
					children: t("საწყისი კითხვები")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-1 space-y-1 text-sm",
					children: starters.map((q) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						dir: "auto",
						className: "rounded-xl bg-secondary/30 px-3 py-1.5",
						children: [
							"“",
							q,
							"”"
						]
					}, q))
				})] }),
				vocabPreview.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium text-muted-foreground",
					children: t("სასარგებლო ლექსიკის გადახედვა")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-1.5 grid gap-2 sm:grid-cols-2",
					children: vocabPreview.map((v) => {
						const saved = savedVocabKeys.includes(v.word) || hasWord(keyOf(v.word, v.lang, me.native_language));
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center justify-between gap-2 rounded-2xl bg-secondary/40 px-3 py-2 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "truncate font-semibold",
									dir: "auto",
									children: [
										v.word,
										" ",
										v.note ? `(${v.note})` : ""
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate text-muted-foreground",
									dir: "auto",
									children: t(v.meaning)
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								size: "icon",
								variant: "ghost",
								disabled: saved,
								"aria-label": saved ? t("შენახულია") : t("შენახვა ლექსიკონში"),
								onClick: () => handleSavePreviewWord(v),
								className: "h-10 w-10 shrink-0 rounded-full",
								children: saved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkCheck, { className: "h-4 w-4 text-verified" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkPlus, { className: "h-4 w-4" })
							})]
						}, `${v.lang}-${v.word}`);
					})
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							size: "sm",
							disabled: savePlan.isPending,
							onClick: () => savePlan.mutate("planned"),
							className: "min-h-11 rounded-full bg-gold px-4 text-primary-foreground",
							children: t("გეგმის შენახვა")
						}),
						session?.status !== "active" && match.status === "active" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							size: "sm",
							variant: "outline",
							disabled: savePlan.isPending,
							onClick: () => savePlan.mutate("active"),
							className: "min-h-11 rounded-full",
							children: t("სესიის გააქტიურება")
						}),
						session && session.status !== "cancelled" && session.status !== "completed" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							size: "sm",
							variant: "ghost",
							disabled: savePlan.isPending,
							onClick: () => savePlan.mutate("cancelled"),
							className: "min-h-11 rounded-full text-muted-foreground",
							children: t("გეგმის გაუქმება")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							size: "sm",
							variant: "outline",
							onClick: () => setPrepOpen((v) => !v),
							className: "ms-auto min-h-11 rounded-full border-ai/40 text-ai",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-3.5 w-3.5" }),
								" ",
								t("პირადი AI მომზადება")
							]
						})
					]
				}),
				prepOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3 rounded-2xl border border-ai/30 bg-background/60 p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center justify-between gap-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-center gap-1.5 text-xs font-semibold text-ai",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-3.5 w-3.5" }),
									" ",
									t("პირადი მომზადება · პარტნიორი ვერ ხედავს")
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: t("აქ შეგიძლია ივარჯიშო როლურ თამაშში პარტნიორთან შეხვედრამდე. შენი ჩანიშვნები და AI რჩევები მხოლოდ შენთვის ჩანს.")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									dir: "auto",
									rows: 2,
									value: draftLine,
									maxLength: 600,
									onChange: (e) => setDraftLine(e.target.value),
									placeholder: t("დაწერე სავარჯიშო რეპლიკა ან დატოვე ცარიელი გამათბობელი კითხვისთვის…"),
									className: "rounded-2xl"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "button",
									size: "sm",
									disabled: roleplay.isPending,
									onClick: () => roleplay.mutate(),
									className: "min-h-11 rounded-full bg-gold text-primary-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4" }),
										" ",
										roleplay.isPending ? t("ემზადება…") : t("AI როლური პრაქტიკა (პირადი)")
									]
								}),
								roleplay.data?.error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-destructive",
									role: "status",
									children: t("AI მომზადება ახლა მიუწვდომელია — შეამოწმე პროვაიდერის კონფიგურაცია.")
								}),
								roleplay.data && !roleplay.data.error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2 rounded-2xl bg-secondary/50 p-3 text-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											dir: "auto",
											className: "font-medium",
											children: roleplay.data.partnerLine
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											dir: "auto",
											className: "text-xs text-muted-foreground",
											children: roleplay.data.translationHint
										}),
										roleplay.data.coachingNote && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											dir: "auto",
											className: "text-xs text-ai",
											children: roleplay.data.coachingNote
										}),
										roleplay.data.usefulPhrases.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "space-y-1 text-xs",
											children: roleplay.data.usefulPhrases.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												dir: "auto",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: p.phrase }),
													" — ",
													p.meaning
												]
											}, p.phrase))
										})
									]
								})
							]
						}),
						session?.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-t border-border/50 pt-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-xs font-medium",
								children: [t("ჩემი პირადი ჩანიშვნები სესიის წინ"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									dir: "auto",
									rows: 2,
									value: prepNote,
									maxLength: 2e3,
									onChange: (e) => setPrepNote(e.target.value),
									placeholder: t("რა სიტყვების ან კითხვების გამოყენება მინდა…"),
									className: "mt-1 rounded-2xl"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								size: "sm",
								variant: "outline",
								disabled: savePrepNote.isPending,
								onClick: () => savePrepNote.mutate(),
								className: "mt-2 min-h-11 rounded-full",
								children: t("პირადი ჩანიშვნის შენახვა")
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: t("პირადი ჩანიშვნების შესანახად ჯერ შეინახე სესიის გეგმა ზემოთ.")
						})
					]
				})
			]
		})]
	});
}
function ConsentControlBar({ match, me, partner, session, consents, consentEval, onOpenSelfReflection }) {
	const t = useT();
	const qc = useQueryClient();
	const [detailsOpen, setDetailsOpen] = (0, import_react.useState)(false);
	const myConsent = consents.find((c) => c.user_id === me.user_id);
	const partnerConsent = consents.find((c) => c.user_id === partner.user_id);
	const [allowText, setAllowText] = (0, import_react.useState)(myConsent?.process_text ?? true);
	const [allowVoice, setAllowVoice] = (0, import_react.useState)(myConsent?.process_voice ?? false);
	(0, import_react.useEffect)(() => {
		if (myConsent) {
			setAllowText(myConsent.process_text);
			setAllowVoice(myConsent.process_voice);
		}
	}, [
		myConsent?.consent_status,
		myConsent?.process_text,
		myConsent?.process_voice
	]);
	const updateConsent = useMutation({
		mutationFn: async (nextStatus) => {
			let sid = session?.id;
			if (!sid) sid = (await upsertSessionPlan({
				matchId: match.id,
				createdBy: me.user_id,
				topicKey: "general",
				topicTitle: t("სასაუბრო სესია"),
				goal: t("ენობრივი პრაქტიკა"),
				agenda: [],
				challengePrompt: "",
				starterQuestions: [],
				vocabPreview: [],
				creatorTimezone: me.timezone || detectBrowserTimeZone(),
				partnerTimezone: partner.timezone || "UTC",
				status: match.status === "active" ? "active" : "planned"
			})).id;
			return saveSessionConsent({
				sessionId: sid,
				userId: me.user_id,
				consentStatus: nextStatus,
				processText: nextStatus === "granted" ? allowText : false,
				processVoice: nextStatus === "granted" ? allowVoice : false
			});
		},
		onSuccess: async (_res, status) => {
			await qc.invalidateQueries({ queryKey: qk.session(match.id) });
			if (session?.id) await qc.invalidateQueries({ queryKey: qk.consents(session.id) });
			toast.success(status === "granted" ? t("AI თანხმობა დაფიქსირდა") : t("AI დამუშავება გამორთულია — შეგიძლია გამოიყენო თვითრეფლექსია"));
		},
		onError: () => toast.error(t("ვერ მოხერხდა. სცადე ხელახლა."))
	});
	const statusText = (c) => {
		if (!c || c.consent_status === "pending") return t("მოლოდინში");
		if (c.consent_status === "granted") return t("თანხმობა გაცემულია");
		if (c.consent_status === "declined") return t("უარი განაცხადა");
		return t("გაუქმებულია");
	};
	const declined = consentEval.reason === "declined_or_revoked";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: cn("mt-3 rounded-3xl border p-4", consentEval.allowed ? "border-verified/40 bg-verified/5" : declined ? "border-amber-500/40 bg-amber-500/5" : "border-border glass"),
		"aria-label": t("AI კონფიდენციალურობა და თანხმობა"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-sm font-medium",
					children: [consentEval.allowed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 text-verified" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-4 w-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: consentEval.allowed ? t("AI უკუკავშირი ნებადართულია (ორივე მონაწილე დათანხმდა)") : declined ? t("AI დამუშავება დაბლოკილია — ერთ-ერთმა მონაწილემ უარი განაცხადა") : t("AI ანალიზი გამორთულია სანამ ორივე პარტნიორი არ დაეთანხმება") })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					type: "button",
					size: "sm",
					variant: "ghost",
					className: "min-h-11 rounded-full text-xs",
					onClick: () => setDetailsOpen((v) => !v),
					children: [detailsOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "ms-1",
						children: t("რა მუშავდება?")
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-xs text-muted-foreground",
				children: [
					t("შენ:"),
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: statusText(myConsent) }),
					" · ",
					partner.display_name,
					": ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: statusText(partnerConsent) }),
					" ·",
					" ",
					t("მხოლოდ ტექსტური ჩათი და ატვირთული ხმოვანი ჩანაწერები მხარდაჭერილია (ვიდეო ზარი არ არის).")
				]
			}),
			detailsOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 rounded-2xl bg-background/70 p-3 text-xs text-muted-foreground space-y-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: t("პროვაიდერი:") }),
					" Google Gemini (",
					t("სერვერული API"),
					")"
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: t("შენახვა და წვდომა:") }),
					" ",
					t("შეტყობინებები იგზავნება Google Gemini-ს სერვერულ პროვაიდერთან მხოლოდ მოთხოვნით და მას შემდეგ, რაც ორივე მონაწილე დაადასტურებს თანხმობას. AI უკუკავშირი ჩანს მხოლოდ შენთვის, სანამ თავად არ გააზიარებ.")
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex flex-wrap items-center gap-3 text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "inline-flex min-h-11 items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
						checked: allowText,
						onCheckedChange: setAllowText
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("ტექსტური შეტყობინებები") })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "inline-flex min-h-11 items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
						checked: allowVoice,
						onCheckedChange: setAllowVoice
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("ხმოვანი ჩანაწერების მეტამონაცემები") })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2 flex flex-wrap gap-2",
				children: [myConsent?.consent_status === "granted" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					size: "sm",
					variant: "outline",
					disabled: updateConsent.isPending,
					onClick: () => updateConsent.mutate("revoked"),
					className: "min-h-11 rounded-full text-destructive",
					children: t("თანხმობის გაუქმება")
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					size: "sm",
					disabled: updateConsent.isPending || !allowText,
					onClick: () => updateConsent.mutate("granted"),
					className: "min-h-11 rounded-full bg-gold text-primary-foreground",
					children: t("თანხმობა AI უკუკავშირზე")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					size: "sm",
					variant: "ghost",
					disabled: updateConsent.isPending,
					onClick: () => {
						updateConsent.mutate("declined");
						onOpenSelfReflection();
					},
					className: "min-h-11 rounded-full",
					children: t("უარი — ჩაწერის გარეშე რეფლექსია")
				})]
			})
		]
	});
}
function PostSessionReflectionAndReport({ match, me, partner, session, messages, consentEval, profileId, forceReflectionOpen }) {
	const t = useT();
	const qc = useQueryClient();
	const navigate = useNavigate();
	const intelEvents = useLearningEvents(profileId);
	const genFeedback = useServerFn(exchangeGenerateSessionFeedback);
	const [tab, setTab] = (0, import_react.useState)("reflect");
	(0, import_react.useEffect)(() => {
		if (forceReflectionOpen) setTab("reflect");
	}, [forceReflectionOpen]);
	const notesQ = useQuery({
		queryKey: qk.notes(session?.id ?? "none"),
		enabled: Boolean(session?.id),
		queryFn: () => fetchMySessionNotes(session.id, me.user_id)
	});
	const reportQ = useQuery({
		queryKey: qk.report(session?.id ?? "none"),
		enabled: Boolean(session?.id),
		queryFn: () => fetchMyFeedbackReport(session.id, me.user_id)
	});
	const highlightsQ = useQuery({
		queryKey: qk.highlights(match.id),
		queryFn: () => fetchSharedHighlights(match.id)
	});
	const [wentWell, setWentWell] = (0, import_react.useState)("");
	const [wasHard, setWasHard] = (0, import_react.useState)("");
	const [nextGoal, setNextGoal] = (0, import_react.useState)("");
	const [selfRating, setSelfRating] = (0, import_react.useState)(4);
	(0, import_react.useEffect)(() => {
		if (!notesQ.data) return;
		setWentWell(notesQ.data.reflection_what_went_well);
		setWasHard(notesQ.data.reflection_was_hard);
		setNextGoal(notesQ.data.reflection_next_goal);
		if (notesQ.data.self_rating) setSelfRating(notesQ.data.self_rating);
	}, [notesQ.data]);
	const [localReflectionReport, setLocalReflectionReport] = (0, import_react.useState)(null);
	const activeReport = (0, import_react.useMemo)(() => {
		if (reportQ.data?.report_payload) return reportQ.data.report_payload;
		return localReflectionReport;
	}, [reportQ.data, localReflectionReport]);
	const saveReflection = useMutation({
		mutationFn: async () => {
			let sid = session?.id;
			if (!sid) sid = (await upsertSessionPlan({
				matchId: match.id,
				createdBy: me.user_id,
				topicKey: "reflection",
				topicTitle: t("სასაუბრო სესია"),
				goal: "",
				agenda: [],
				challengePrompt: "",
				starterQuestions: [],
				vocabPreview: [],
				creatorTimezone: me.timezone || detectBrowserTimeZone(),
				partnerTimezone: partner.timezone || "UTC",
				status: match.status === "completed" ? "completed" : "active"
			})).id;
			await saveMySessionNotes({
				sessionId: sid,
				userId: me.user_id,
				prepNotes: notesQ.data?.prep_notes ?? "",
				wentWell,
				wasHard,
				nextGoal,
				selfRating
			});
			const fallbackReport = buildSelfReflectionReport({
				messages: messages.map((m) => ({
					sender_id: m.sender_id,
					content: m.content,
					audio_url: m.audio_url,
					correction: m.correction,
					created_at: m.created_at
				})),
				learnerId: me.user_id,
				sessionStartIso: session?.started_at,
				sessionEndIso: session?.ended_at
			});
			setLocalReflectionReport(fallbackReport);
			if (!reportQ.data) await supabase.from("exchange_feedback_reports").upsert({
				session_id: sid,
				match_id: match.id,
				owner_id: me.user_id,
				mode: "self_reflection",
				report_payload: fallbackReport
			}, { onConflict: "session_id,owner_id" });
			return sid;
		},
		onSuccess: async (sid) => {
			await qc.invalidateQueries({ queryKey: qk.session(match.id) });
			await qc.invalidateQueries({ queryKey: qk.notes(sid) });
			await qc.invalidateQueries({ queryKey: qk.report(sid) });
			toast.success(t("პირადი რეფლექსია შენახულია"));
		},
		onError: () => toast.error(t("ვერ მოხერხდა. სცადე ხელახლა."))
	});
	const runAiReport = useMutation({
		mutationFn: async () => {
			if (!session?.id) throw new Error("no_session");
			return genFeedback({ data: {
				matchId: match.id,
				sessionId: session.id
			} });
		},
		onSuccess: async (res) => {
			if (res.error || !res.report) {
				const msg = res.error === "no_source_data" ? t("ანგარიშისთვის საჭიროა მინიმუმ ერთი შეტყობინება ამ სესიაში.") : res.error?.includes("consent") || res.error === "declined_or_revoked" || res.error === "awaiting_partner" ? t("AI ანგარიშისთვის საჭიროა ორივე მონაწილის აქტიური თანხმობა.") : t("AI ანგარიში ახლა მიუწვდომელია — შეამოწმე პროვაიდერის კონფიგურაცია.");
				toast.error(msg);
				return;
			}
			if (session?.id) await qc.invalidateQueries({ queryKey: qk.report(session.id) });
			toast.success(t("პირადი AI ანგარიში მზადაა"));
		},
		onError: () => toast.error(t("AI ანგარიში ახლა მიუწვდომელია."))
	});
	const [selectedWords, setSelectedWords] = (0, import_react.useState)([]);
	const aiVocab = activeReport?.aiInterpretation?.vocabularyAttempted ?? [];
	const toggleWord = (word) => setSelectedWords((prev) => prev.includes(word) ? prev.filter((x) => x !== word) : [...prev, word]);
	const confirmSaveVocabulary = () => {
		const picked = aiVocab.filter((v) => selectedWords.includes(v.word));
		if (!picked.length) return;
		let added = 0;
		const addedWords = [];
		const native = me.native_language;
		for (const v of picked) {
			const id = keyOf(v.word, v.sourceLang, native);
			if (addWord({
				id,
				word: v.word,
				meaning: v.meaning,
				src: v.sourceLang,
				target: native,
				source: "ai",
				example: v.contextSnippet.slice(0, 200)
			})) {
				added++;
				addedWords.push(v.word);
			}
		}
		if (added > 0) {
			const eventSuffix = addedWords.sort().join(",").slice(0, 48);
			recordLearningEvent({
				id: `xchg_vocab_${session?.id ?? match.id}_${eventSuffix}`,
				profileId,
				targetLang: me.target_language,
				skill: "vocabulary",
				eventKind: "transfer",
				source: "exchange",
				score: 82,
				passed: true,
				itemId: session?.id ?? match.id,
				conditions: {
					mode: "conversation",
					novelContext: true
				},
				summary: `${added} ახალი სიტყვა გაცვლის სესიიდან`
			});
		}
		toast.success(t("დაემატა {n} ახალი სიტყვა", { n: added }));
	};
	const confirmRecordPracticeTransfer = () => {
		recordLearningEvent({
			id: `xchg_transfer_${session?.id ?? match.id}`,
			profileId,
			targetLang: me.target_language,
			skill: "pragmatic",
			eventKind: "transfer",
			source: "exchange",
			score: Math.max(55, Math.min(100, selfRating * 20)),
			passed: selfRating >= 3,
			itemId: session?.id ?? match.id,
			conditions: {
				mode: "conversation",
				novelContext: true,
				confidenceRated: selfRating >= 4 ? "high" : selfRating >= 3 ? "medium" : "low"
			},
			summary: session?.topic_title || "ენის გაცვლის პრაქტიკა"
		});
		toast.success(t("სწავლის მტკიცებულება დაემატა ენის ინტელექტში"));
	};
	const myHighlight = highlightsQ.data?.find((h) => h.author_id === me.user_id && (!session?.id || h.session_id === session.id));
	const partnerHighlight = highlightsQ.data?.find((h) => h.author_id === partner.user_id);
	const shareHighlight = useMutation({
		mutationFn: async () => {
			if (!session?.id || !activeReport?.aiInterpretation) return;
			const summaryText = activeReport.aiInterpretation.topicsSummary.slice(0, 800);
			const sharedPhrases = activeReport.aiInterpretation.vocabularyAttempted.slice(0, 3).map((v) => v.word);
			const { error } = await supabase.from("exchange_shared_highlights").upsert({
				session_id: session.id,
				match_id: match.id,
				author_id: me.user_id,
				summary_text: summaryText || t("კარგი სესია გვქონდა!"),
				shared_phrases: sharedPhrases
			}, { onConflict: "session_id,author_id" });
			if (error) throw error;
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: qk.highlights(match.id) });
			toast.success(t("შერჩეული შეჯამება გაზიარდა პარტნიორთან"));
		},
		onError: () => toast.error(t("ვერ მოხერხდა. სცადე ხელახლა."))
	});
	const unshareHighlight = useMutation({
		mutationFn: async () => {
			if (!myHighlight) return;
			const { error } = await supabase.from("exchange_shared_highlights").delete().eq("id", myHighlight.id);
			if (error) throw error;
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: qk.highlights(match.id) });
			toast.success(t("გაზიარება გაუქმდა"));
		}
	});
	const skillProgress = (0, import_react.useMemo)(() => computeExchangeSkillProgress(intelEvents, profileId, "pragmatic"), [intelEvents, profileId]);
	const launchTargetedTutor = () => {
		const firstCorrection = activeReport?.aiInterpretation?.corrections[0];
		const focus = firstCorrection ? `${firstCorrection.original} -> ${firstCorrection.corrected}` : nextGoal || session?.topic_title || "";
		sendScene(`Practice follow-up from partner exchange (${langOf(me.target_language).label}, level ${me.level}). Topic: ${session?.topic_title || "Conversation"}. Focus area: ${focus}`, me.target_language);
		navigate({ to: "/teacher" });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-6 rounded-3xl glass p-5 space-y-4",
		"aria-label": t("სესიის შეჯამება და რეფლექსია"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs font-medium text-muted-foreground flex items-center gap-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-3.5 w-3.5 text-primary" }),
						" ",
						t("პირადი სივრცე · მხოლოდ შენთვის")
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl font-semibold",
					children: t("რეფლექსია და სასწავლო ანგარიში")
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "tablist",
					className: "inline-flex rounded-full bg-secondary/70 p-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						role: "tab",
						"aria-selected": tab === "reflect",
						onClick: () => setTab("reflect"),
						className: cn("min-h-10 rounded-full px-3 text-xs font-medium", tab === "reflect" ? "bg-gold text-primary-foreground" : "text-muted-foreground"),
						children: t("თვითრეფლექსია (AI გარეშე)")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						role: "tab",
						"aria-selected": tab === "ai",
						onClick: () => setTab("ai"),
						className: cn("min-h-10 rounded-full px-3 text-xs font-medium", tab === "ai" ? "bg-gold text-primary-foreground" : "text-muted-foreground"),
						children: t("AI ანგარიში")
					})]
				})]
			}),
			tab === "reflect" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "space-y-3",
				onSubmit: (e) => {
					e.preventDefault();
					saveReflection.mutate();
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: t("ეს რეჟიმი არ იყენებს ჩანაწერს ან AI-ს და მუშაობს მაშინაც, როცა AI თანხმობა გამორთულია.")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-xs font-medium",
						children: [t(SELF_REFLECTION_PROMPTS[0]), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							dir: "auto",
							rows: 2,
							maxLength: 1e3,
							value: wentWell,
							onChange: (e) => setWentWell(e.target.value),
							className: "mt-1 rounded-2xl"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-xs font-medium",
						children: [t(SELF_REFLECTION_PROMPTS[1]), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							dir: "auto",
							rows: 2,
							maxLength: 1e3,
							value: wasHard,
							onChange: (e) => setWasHard(e.target.value),
							className: "mt-1 rounded-2xl"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-xs font-medium",
						children: [t(SELF_REFLECTION_PROMPTS[2]), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							dir: "auto",
							maxLength: 500,
							value: nextGoal,
							onChange: (e) => setNextGoal(e.target.value),
							className: "mt-1 rounded-2xl"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs font-medium",
							children: t("თავდაჯერებულობა სესიაში:")
						}), [
							1,
							2,
							3,
							4,
							5
						].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": selfRating === n,
							onClick: () => setSelfRating(n),
							className: cn("h-10 w-10 rounded-full text-xs font-semibold tabular-nums", selfRating === n ? "bg-gold text-primary-foreground" : "bg-secondary text-muted-foreground"),
							children: n
						}, n))]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							disabled: saveReflection.isPending,
							className: "min-h-11 rounded-full bg-gold px-5 text-primary-foreground",
							children: t("რეფლექსიის შენახვა")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "outline",
							onClick: confirmRecordPracticeTransfer,
							className: "min-h-11 rounded-full",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4" }),
								" ",
								t("ჩაწერე ენის ინტელექტში")
							]
						})]
					})
				]
			}),
			tab === "ai" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [!consentEval.allowed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4 text-sm space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-center gap-1.5 font-medium",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-4 w-4 text-amber-500" }), t("AI ანგარიში დაბლოკილია თანხმობის გარეშე.")]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: t("როცა ორივე მონაწილე მისცემს თანხმობას ზედა პანელში, შეძლებთ პერსონალური ანგარიშის გენერაციას. მანამდე გამოიყენე თვითრეფლექსიის ტაბი.")
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						disabled: runAiReport.isPending || !session?.id || messages.length === 0,
						onClick: () => runAiReport.mutate(),
						className: "min-h-11 rounded-full bg-gold px-5 text-primary-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4" }), runAiReport.isPending ? t("მუშავდება…") : t("პირადი AI ანგარიშის შექმნა")]
					}), messages.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted-foreground",
						children: t("ანგარიშისთვის საჭიროა მინიმუმ ერთი შეტყობინება ამ სესიაში.")
					})]
				}), activeReport && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-border bg-background/60 p-4 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground",
							children: t("ობიექტური დაკვირვება (მონაცემებზე დაყრდნობილი)")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2 text-xs sm:grid-cols-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-secondary/50 p-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-muted-foreground",
										children: t("ჩემი შეტყობინებები")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
										className: "text-sm tabular-nums",
										children: activeReport.objectiveObservations.learnerMessageCount
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-secondary/50 p-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-muted-foreground",
										children: t("პარტნიორის")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
										className: "text-sm tabular-nums",
										children: activeReport.objectiveObservations.partnerMessageCount
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-secondary/50 p-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-muted-foreground",
										children: t("ხმოვანი ჩანაწერები")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
										className: "text-sm tabular-nums",
										children: activeReport.objectiveObservations.voiceNoteCount
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-secondary/50 p-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-muted-foreground",
										children: t("შესწორებები")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
										className: "text-sm tabular-nums",
										children: activeReport.objectiveObservations.peerCorrectionCount
									})]
								})
							]
						})]
					}), activeReport.aiInterpretation && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-ai/30 bg-background/60 p-4 space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex items-center gap-1.5 text-xs font-semibold text-ai",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5" }),
										" ",
										t("AI ინტერპრეტაცია"),
										" · ",
										activeReport.providerLabel
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-muted-foreground",
									children: t("პირადი · არ გაზიარებულა")
								})]
							}),
							activeReport.aiInterpretation.uncertaintyNotices.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "rounded-xl bg-amber-500/10 p-3 text-xs text-muted-foreground space-y-1",
								children: activeReport.aiInterpretation.uncertaintyNotices.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									dir: "auto",
									children: ["⚠ ", u]
								}, u))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xs font-semibold text-muted-foreground",
								children: t("განხილული თემები")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								dir: "auto",
								className: "mt-1 text-sm",
								children: activeReport.aiInterpretation.topicsSummary
							})] }),
							activeReport.aiInterpretation.corrections.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xs font-semibold text-muted-foreground",
								children: t("მთავარი შესწორებები")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-1.5 space-y-2",
								children: activeReport.aiInterpretation.corrections.map((c, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "rounded-xl bg-secondary/40 p-3 text-xs space-y-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											dir: "auto",
											className: "text-destructive line-through",
											children: c.original
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											dir: "auto",
											className: "font-medium text-verified",
											children: c.corrected
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											dir: "auto",
											className: "text-muted-foreground",
											children: c.explanation
										})
									]
								}, idx))
							})] }),
							activeReport.aiInterpretation.improvedPhrasing.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xs font-semibold text-muted-foreground",
								children: t("უფრო ბუნებრივი ფორმულირება")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-1.5 space-y-2",
								children: activeReport.aiInterpretation.improvedPhrasing.map((p, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "rounded-xl bg-secondary/40 p-3 text-xs space-y-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											dir: "auto",
											className: "text-muted-foreground",
											children: p.before
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											dir: "auto",
											className: "font-medium",
											children: ["→ ", p.after]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											dir: "auto",
											className: "text-muted-foreground",
											children: p.why
										})
									]
								}, idx))
							})] }),
							aiVocab.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-xs font-semibold text-muted-foreground",
									children: t("გამოყენებული ლექსიკა (დაადასტურე შესანახად)")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-1.5 space-y-1.5",
									children: aiVocab.map((v) => {
										const checked = selectedWords.includes(v.word);
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
											className: "flex items-center justify-between gap-2 rounded-xl bg-secondary/40 px-3 py-2 text-xs",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "flex min-h-10 flex-1 cursor-pointer items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked,
													onChange: () => toggleWord(v.word),
													className: "h-4 w-4 rounded"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													dir: "auto",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: v.word }),
														" — ",
														v.meaning
													]
												})]
											})
										}, v.word);
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "button",
									size: "sm",
									disabled: selectedWords.length === 0,
									onClick: confirmSaveVocabulary,
									className: "mt-2 min-h-11 rounded-full bg-gold text-primary-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkPlus, { className: "h-4 w-4" }),
										" ",
										t("არჩეული სიტყვების შენახვა და SM-2 ჩანიშვნა")
									]
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2 border-t border-border/50 pt-3",
								children: [myHighlight ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									size: "sm",
									variant: "outline",
									disabled: unshareHighlight.isPending,
									onClick: () => unshareHighlight.mutate(),
									className: "min-h-11 rounded-full",
									children: t("გაზიარების გაუქმება")
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "button",
									size: "sm",
									variant: "outline",
									disabled: shareHighlight.isPending,
									onClick: () => shareHighlight.mutate(),
									className: "min-h-11 rounded-full",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "h-4 w-4" }),
										" ",
										t("შეჯამების გაზიარება პარტნიორთან")
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] text-muted-foreground",
									children: t("იზიარება მხოლოდ მოკლე შეჯამება — არა შენი შეცდომები ან პირადი ჩანიშვნები.")
								})]
							})
						]
					})]
				})]
			}),
			partnerHighlight && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-border/70 bg-secondary/30 p-3 text-xs space-y-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-semibold flex items-center gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquareHeart, { className: "h-3.5 w-3.5 text-primary" }), t("{name}-მა გაგიზიარა შეჯამება:", { name: partner.display_name })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					dir: "auto",
					className: "text-muted-foreground",
					children: partnerHighlight.summary_text
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-t border-border/60 pt-4 space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-semibold flex items-center gap-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "h-4 w-4 text-verified" }),
							" ",
							t("შემდეგი პრაქტიკა და პროგრესი ახალ კონტექსტში")
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted-foreground",
						children: skillProgress.status === "improved" && skillProgress.delta !== null ? t("ახალ კონტექსტში +{n}% გაუმჯობესება", { n: skillProgress.delta }) : skillProgress.status === "steady" ? t("სტაბილური შედეგი ({n} კონტექსტი)", { n: skillProgress.novelContextCount }) : t("მონაცემი გროვდება შემდეგი სესიებიდან")
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							size: "sm",
							variant: "outline",
							onClick: launchTargetedTutor,
							className: "min-h-11 rounded-full",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "h-4 w-4" }),
								" ",
								t("შეცდომების ვარჯიში AI მასწავლებელთან")
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							size: "sm",
							variant: "outline",
							onClick: () => void navigate({
								to: "/practice",
								search: { tab: "cloze" }
							}),
							className: "min-h-11 rounded-full",
							children: t("კონტექსტური პრაქტიკა")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							size: "sm",
							variant: "ghost",
							onClick: () => void navigate({ to: "/intelligence" }),
							className: "min-h-11 rounded-full",
							children: t("ენის ინტელექტი")
						})
					]
				})]
			})
		]
	});
}
/** Marks the message that opens a shared story; lines after it belong to the story. */
var STORY_MARK = "📖";
/** The lines written since the last story opening (the opening included), oldest first. */
function storyLines(msgs) {
	let start = -1;
	msgs.forEach((m, i) => {
		if (m.content.startsWith("📖")) start = i;
	});
	return start < 0 ? [] : msgs.slice(start).map((m) => m.content.replace(STORY_MARK, "").trim()).filter(Boolean);
}
/** "How would a native say it?" for the draft in the composer. */
function PolishButton({ text, native, onUse }) {
	const t = useT();
	const fn = useServerFn(exchangePolish);
	const [open, setOpen] = (0, import_react.useState)(false);
	const q = useMutation({ mutationFn: (draft) => fn({ data: {
		text: draft,
		native
	} }) });
	const draft = text.trim();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		type: "button",
		size: "icon",
		variant: "ghost",
		className: "rounded-full text-ai",
		disabled: draft.length < 2 || q.isPending,
		"aria-label": t("გაგზავნამდე გაასწორე AI-ით"),
		onClick: () => {
			setOpen(true);
			q.mutate(draft);
		},
		children: q.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {})
	}), open && !q.isPending && q.data && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "status",
		"data-testid": "polish",
		className: "col-span-full row-start-1 rounded-2xl border border-ai/30 bg-background/80 p-3 text-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "flex items-center gap-1 text-xs text-ai",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3 w-3" }),
					" ",
					t("AI-ს შემოთავაზება")
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-label": t("დახურვა"),
				className: "rounded-full p-0.5 text-muted-foreground hover:text-foreground",
				onClick: () => setOpen(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
			})]
		}), q.data.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-muted-foreground",
			children: t("შემოთავაზება ახლა მიუწვდომელია. სცადე ხელახლა.")
		}) : !q.data.changed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1",
			children: t("ბუნებრივად ჟღერს — შეგიძლია გააგზავნო 👍")
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs text-muted-foreground",
				children: t("მშობლიურ ენაზე მოლაპარაკე ასე იტყოდა:")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				dir: "auto",
				className: "mt-1 whitespace-pre-wrap break-words font-medium",
				children: q.data.polished
			}),
			q.data.note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				dir: "auto",
				className: "mt-1 text-xs text-muted-foreground",
				children: q.data.note
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2 flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					size: "sm",
					className: "rounded-full bg-gold text-primary-foreground",
					onClick: () => {
						onUse(q.data.polished);
						setOpen(false);
					},
					children: t("გამოიყენე ეს")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					size: "sm",
					variant: "ghost",
					className: "rounded-full",
					onClick: () => setOpen(false),
					children: t("დატოვე ჩემი")
				})]
			})
		] })]
	})] });
}
/** Start a story both partners continue one sentence at a time, then get feedback and phrases to keep. */
function StoryMode({ matchId, sessionId, me, partner, msgs, active, aiConsentAllowed }) {
	const t = useT();
	const qc = useQueryClient();
	const openFn = useServerFn(exchangeStoryOpening);
	const sendFn = useServerFn(exchangeSendMessage);
	const reviewFn = useServerFn(exchangeStoryReview);
	const native = me.native_language;
	const shared = me.interests.filter((i) => partner.interests.includes(i));
	const lines = storyLines(msgs);
	const review = useMutation({ mutationFn: () => {
		if (!aiConsentAllowed) return Promise.resolve({
			feedback: "",
			phrases: [],
			error: "consent_required"
		});
		return reviewFn({ data: {
			lines: lines.slice(-40).map((l) => l.slice(0, 600)),
			native,
			matchId,
			...sessionId ? { sessionId } : {}
		} });
	} });
	const [saved, setSaved] = (0, import_react.useState)([]);
	const start = useMutation({
		mutationFn: async () => {
			const r = await openFn({ data: {
				a: native,
				b: partner.native_language,
				interests: shared.length ? shared : me.interests
			} });
			if (r.error) throw new Error(r.error);
			const sent = await sendFn({ data: {
				matchId,
				content: `${STORY_MARK} ${r.a}\n${r.b}`
			} });
			if (!sent.ok) throw new Error(sent.error ?? "send_failed");
		},
		onSuccess: () => {
			review.reset();
			setSaved([]);
			qc.invalidateQueries({ queryKey: qk.messages(matchId) });
		},
		onError: (err) => {
			const msg = err instanceof Error ? err.message : "";
			if (msg === "unsafe_link") toast.error(t("საეჭვო ან შემოკლებული ბმული დაიბლოკა უსაფრთხოების მიზნით."));
			else if (msg === "scam_or_pii") toast.error(t("პირადი/ფინანსური მონაცემების გაზიარება ან თაღლითობის მსგავსი ტექსტი დაიბლოკა."));
			else if (msg === "rate_limit") toast.error(t("ძალიან ბევრი შეტყობინება — ცოტა ხნით შეჩერდი."));
			else if (msg === "harassment" || msg === "spam_flood") toast.error(t("შეტყობინება დაიბლოკა უსაფრთხოების წესებით."));
			else toast.error(t("ამბის დაწყება ახლა ვერ მოხერხდა. სცადე ხელახლა."));
		}
	});
	const keep = (phrase, meaning) => {
		const src = detectLang(phrase) ?? "he";
		addWord({
			id: keyOf(phrase, src, native),
			word: phrase,
			meaning,
			src,
			target: native,
			source: "ai",
			example: lines.find((l) => l.includes(phrase))?.slice(0, 240) ?? phrase
		});
		setSaved((s) => [...s, phrase]);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		lines.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			variant: "outline",
			size: "sm",
			className: "min-h-11 rounded-full",
			disabled: !active || start.isPending,
			onClick: () => start.mutate(),
			children: [
				start.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpenText, {}),
				" ",
				t("ერთობლივი ამბავი")
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			variant: "outline",
			size: "sm",
			className: "min-h-11 rounded-full",
			disabled: lines.length < 3 || review.isPending,
			onClick: () => {
				if (!aiConsentAllowed) {
					toast.info(t("ამბის AI შეჯამებისთვის საჭიროა ორივე მონაწილის თანხმობა კონფიდენციალურობის პანელში."));
					return;
				}
				review.mutate();
			},
			children: [
				review.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {}),
				" ",
				t("ამბის შეჯამება"),
				" (",
				lines.length,
				")"
			]
		}),
		lines.length > 0 && !review.data && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "basis-full text-xs text-muted-foreground",
			children: t("ამბავი დაწყებულია: წერეთ რიგრიგობით, თითო წინადადება. სამი წინადადების შემდეგ შეგიძლია შეჯამება ითხოვო.")
		}),
		review.data && (review.data.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "basis-full text-sm text-muted-foreground",
			children: review.data.error === "consent_required" ? t("ამბის AI შეჯამებისთვის საჭიროა ორივე მონაწილის თანხმობა კონფიდენციალურობის პანელში.") : t("შეჯამება ახლა მიუწვდომელია. სცადე ხელახლა.")
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-testid": "story-review",
			className: "basis-full space-y-2 rounded-2xl border border-ai/30 bg-background/60 p-3 text-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex items-center gap-1 text-xs text-ai",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3 w-3" }),
						" ",
						t("AI-ს მიერ შექმნილი")
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					dir: "auto",
					children: review.data.feedback
				}),
				review.data.phrases.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-1",
					children: review.data.phrases.map((p) => {
						const done = saved.includes(p.phrase);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-xl bg-secondary/60 ps-3 pe-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 py-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {
									dir: "auto",
									className: "block truncate",
									children: p.phrase
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									dir: "auto",
									className: "block truncate text-xs text-muted-foreground",
									children: p.meaning
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "icon",
								variant: "ghost",
								className: "rounded-full",
								disabled: done,
								"aria-label": done ? t("შენახულია") : t("შენახვა ლექსიკონში"),
								onClick: () => keep(p.phrase, p.meaning),
								children: done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkCheck, { className: "text-verified" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookmarkPlus, {})
							})]
						}, p.phrase);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					size: "sm",
					className: "min-h-11 rounded-full",
					disabled: !active || start.isPending,
					onClick: () => start.mutate(),
					children: [
						start.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpenText, {}),
						" ",
						t("ახალი ამბავი")
					]
				})
			]
		}))
	] });
}
function ChatPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExchangeGate, { children: (user) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chat, { user }) });
}
var REASONS = [
	{
		id: "spam",
		label: "სპამი"
	},
	{
		id: "rude",
		label: "უხეში ქცევა"
	},
	{
		id: "inappropriate",
		label: "შეუფერებელი შინაარსი"
	},
	{
		id: "unsafe",
		label: "საშიში ქცევა"
	},
	{
		id: "other",
		label: "სხვა"
	}
];
function Chat({ user }) {
	const t = useT();
	const { matchId } = Route.useParams();
	const qc = useQueryClient();
	const navigate = useNavigate();
	const profile = useActiveProfile();
	const [forceReflectionOpen, setForceReflectionOpen] = (0, import_react.useState)(false);
	const match = useQuery({
		queryKey: qk.match(matchId),
		queryFn: async () => {
			const { data, error } = await supabase.from("exchange_matches").select("*").eq("id", matchId).maybeSingle();
			if (error) throw error;
			return data;
		}
	});
	const pid = match.data ? partnerId(match.data, user.id) : null;
	const people = useQuery({
		queryKey: [
			"exchange",
			"people",
			matchId
		],
		enabled: !!pid,
		queryFn: async () => {
			const { data } = await supabase.from("exchange_profiles").select("*").in("user_id", [user.id, pid]);
			return {
				me: data?.find((p) => p.user_id === user.id) ?? null,
				partner: data?.find((p) => p.user_id === pid) ?? null
			};
		}
	});
	const msgs = useQuery({
		queryKey: qk.messages(matchId),
		queryFn: async () => {
			const { data, error } = await supabase.from("exchange_messages").select("*").eq("match_id", matchId).order("created_at").limit(500);
			if (error) throw error;
			return data;
		},
		refetchInterval: match.data?.status === "active" ? MESSAGES_POLL_MS : false
	});
	const sessionQ = useQuery({
		queryKey: qk.session(matchId),
		enabled: Boolean(match.data && match.data.status !== "declined"),
		queryFn: () => fetchLatestSession(matchId)
	});
	const consentsQ = useQuery({
		queryKey: qk.consents(sessionQ.data?.id ?? "none"),
		enabled: Boolean(sessionQ.data?.id),
		queryFn: () => fetchSessionConsents(sessionQ.data.id)
	});
	useExchangeRealtime([
		qk.match(matchId),
		qk.messages(matchId),
		qk.session(matchId),
		...sessionQ.data?.id ? [qk.consents(sessionQ.data.id)] : [],
		qk.highlights(matchId)
	], matchId, sessionQ.data?.id);
	const m = match.data ?? null;
	const consentEval = useMatchConsentState(m ?? {
		id: matchId,
		user_1_id: user.id,
		user_2_id: user.id,
		status: "pending",
		created_at: "",
		last_interaction_at: "",
		session_started_at: null
	}, sessionQ.data ?? null, consentsQ.data ?? []);
	const bottom = (0, import_react.useRef)(null);
	const lastAt = msgs.data?.[msgs.data.length - 1]?.created_at;
	(0, import_react.useEffect)(() => {
		if (lastAt) markSeen(matchId, lastAt);
		bottom.current?.scrollIntoView({ block: "end" });
	}, [lastAt, matchId]);
	if (match.isPending || pid && people.isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "min-h-[60vh]",
		"aria-busy": "true"
	});
	const me = people.data?.me;
	const partner = people.data?.partner;
	if (!m || !me || !partner || m.status === "declined") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "mx-auto grid min-h-[60vh] max-w-md place-items-center px-4 text-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-muted-foreground",
			children: t("ეს დიალოგი მიუწვდომელია.")
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			className: "mt-4 rounded-full",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/exchange",
				search: { tab: "chats" },
				children: t("დიალოგებზე დაბრუნება")
			})
		})] })
	});
	const refresh = () => {
		qc.invalidateQueries({ queryKey: qk.match(matchId) });
		qc.invalidateQueries({ queryKey: qk.matches(user.id) });
		qc.invalidateQueries({ queryKey: qk.session(matchId) });
	};
	const setStatus = async (status) => {
		const { error } = await supabase.from("exchange_matches").update({ status }).eq("id", matchId);
		if (error) toast.error(t("ვერ მოხერხდა. სცადე ხელახლა."));
		if (status === "completed" && sessionQ.data?.id && sessionQ.data.status !== "completed") await supabase.from("exchange_sessions").update({
			status: "completed",
			ended_at: (/* @__PURE__ */ new Date()).toISOString()
		}).eq("id", sessionQ.data.id);
		refresh();
	};
	const p1 = (m.user_1_id === me.user_id ? me : partner).native_language;
	const p2 = (m.user_1_id === me.user_id ? partner : me).native_language;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex max-w-3xl flex-col px-3 pb-28 pt-4 sm:px-4 md:pb-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "sticky top-11 z-30 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-3xl glass p-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					size: "icon",
					variant: "ghost",
					className: "min-h-11 min-w-11 rounded-full",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/exchange",
						search: { tab: "chats" },
						"aria-label": t("უკან"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "rtl:rotate-180" })
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "truncate font-semibold",
						children: partner.display_name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "truncate text-xs text-muted-foreground",
						children: [
							langOf(partner.native_language).flag,
							" ",
							t(langOf(partner.native_language).label),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "inline-block rtl:rotate-180",
								children: "→"
							}),
							" ",
							langOf(partner.target_language).flag,
							" ",
							t(langOf(partner.target_language).label),
							" · ",
							partner.level,
							partner.is_online ? ` · ${t("ონლაინ")}` : "",
							partner.timezone ? ` · ${partner.timezone}` : ""
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SafetyMenu, {
					me: user.id,
					partner,
					matchId,
					canEndSession: m.status === "active",
					onEndSession: () => void setStatus("completed"),
					onLeave: () => void setStatus("declined").then(() => navigate({
						to: "/exchange",
						search: { tab: "chats" }
					})),
					onBlocked: () => void navigate({
						to: "/exchange",
						search: { tab: "chats" }
					})
				})
			]
		}), m.status === "pending" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mt-6 rounded-3xl glass p-6 text-center",
			children: m.user_2_id === user.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-xl font-semibold",
				children: t("{name} გთავაზობს ენის გაცვლას", { name: partner.display_name })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex justify-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					className: "min-h-11 rounded-full bg-gold text-primary-foreground",
					onClick: () => void setStatus("active"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}),
						" ",
						t("მიღება")
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "ghost",
					className: "min-h-11 rounded-full",
					onClick: () => void setStatus("declined"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}),
						" ",
						t("უარყოფა")
					]
				})]
			})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-muted-foreground",
				children: t("მოთხოვნა გაგზავნილია. ველოდებით, როდის მიიღებს {name}.", { name: partner.display_name })
			})
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SessionBar, {
				m,
				p1,
				p2,
				pid: profile.id,
				messageCount: msgs.data?.length ?? 0,
				onEnd: () => void (m.status === "active" && setStatus("completed"))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SessionPrepCard, {
				match: m,
				me,
				partner,
				session: sessionQ.data ?? null
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConsentControlBar, {
				match: m,
				me,
				partner,
				session: sessionQ.data ?? null,
				consents: consentsQ.data ?? [],
				consentEval,
				onOpenSelfReflection: () => setForceReflectionOpen(true)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopicStarter, {
				me,
				partner,
				lastAt,
				extra: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoryMode, {
					matchId,
					sessionId: sessionQ.data?.id,
					me,
					partner,
					msgs: msgs.data ?? [],
					active: m.status === "active",
					aiConsentAllowed: consentEval.allowed
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
				className: "mt-4 flex-1 space-y-3",
				"aria-live": "polite",
				children: [msgs.data?.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "py-10 text-center text-sm text-muted-foreground",
					children: t("თქვი გამარჯობა 👋")
				}), msgs.data?.map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bubble, {
					msg: x,
					mine: x.sender_id === user.id,
					myLang: me.native_language,
					pid: profile.id,
					matchId,
					sessionId: sessionQ.data?.id,
					aiConsentAllowed: consentEval.allowed
				}, x.id))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: bottom }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Composer, {
				matchId,
				me: user.id,
				native: me.native_language,
				disabled: m.status !== "active"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostSessionReflectionAndReport, {
				match: m,
				me,
				partner,
				session: sessionQ.data ?? null,
				messages: msgs.data ?? [],
				consentEval,
				profileId: profile.id,
				forceReflectionOpen
			})
		] })]
	});
}
function SessionBar({ m, p1, p2, pid, messageCount, onEnd }) {
	const t = useT();
	const qc = useQueryClient();
	const [now, setNow] = (0, import_react.useState)(Date.now());
	(0, import_react.useEffect)(() => {
		const i = window.setInterval(() => setNow(Date.now()), 1e3);
		return () => window.clearInterval(i);
	}, []);
	const ph = sessionPhase(m.session_started_at, now);
	const done = ph.state === "done" || m.status === "completed";
	(0, import_react.useEffect)(() => {
		if (ph.state !== "done" || !m.session_started_at) return;
		const key = `lv.exchange.xp.${m.id}.${m.session_started_at}`;
		if (localStorage.getItem(key)) return;
		localStorage.setItem(key, "1");
		earn(pid, "exchange", 30);
		recordLearningEvent({
			id: `intel_${key}`,
			profileId: pid,
			targetLang: p2,
			skill: "pragmatic",
			eventKind: "transfer",
			source: "exchange",
			score: 85,
			passed: true,
			itemId: m.id,
			conditions: {
				mode: "conversation",
				novelContext: true
			},
			summary: "ენის გაცვლის სესია დასრულდა"
		});
		toast.success(t("სესია დასრულდა! +30 XP"));
		onEnd();
	}, [ph.state]);
	const start = async () => {
		const { error } = await supabase.from("exchange_matches").update({
			session_started_at: (/* @__PURE__ */ new Date()).toISOString(),
			status: "active"
		}).eq("id", m.id);
		if (error) toast.error(t("ვერ მოხერხდა. სცადე ხელახლა."));
		qc.invalidateQueries({ queryKey: qk.match(m.id) });
	};
	const lang = langOf(activeLang(ph.half, p1, p2));
	const mm = Math.floor(ph.leftMs / 6e4), ss = Math.floor(ph.leftMs % 6e4 / 1e3);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-4 rounded-3xl glass p-4",
		"aria-label": t("სესიის ტაიმერი"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex min-w-0 items-center gap-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Timer, { className: "h-4 w-4 shrink-0 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate",
						children: ph.state === "running" && m.status === "active" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							t("ახლა ვსაუბრობთ:"),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", { children: [
								lang.flag,
								" ",
								t(lang.label)
							] })
						] }) : done ? t("სესია დასრულდა") : t("20 წუთი: 10 წთ ერთ ენაზე, 10 წთ მეორეზე")
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [ph.state === "running" && m.status === "active" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "font-display text-lg font-semibold tabular-nums",
						children: [
							mm,
							":",
							String(ss).padStart(2, "0")
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						variant: "outline",
						className: "min-h-10 rounded-full",
						onClick: onEnd,
						children: t("დასრულება")
					})] }), !(ph.state === "running" && m.status === "active") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						className: "min-h-10 rounded-full bg-gold text-primary-foreground",
						onClick: () => void start(),
						children: done ? t("ახალი სესია") : t("სესიის დაწყება")
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mt-3 h-2 overflow-hidden rounded-full bg-secondary",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-full bg-gold transition-[width] duration-1000",
					style: { width: `${ph.pct}%` }
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute inset-y-0 start-1/2 w-0.5 bg-background",
					"aria-hidden": true
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-1 flex justify-between text-xs text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					langOf(p1).flag,
					" ",
					t(langOf(p1).label)
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					langOf(p2).flag,
					" ",
					t(langOf(p2).label)
				] })]
			}),
			done && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReviewForm, {
				m,
				messageCount
			})
		]
	});
}
function ReviewForm({ m, messageCount }) {
	const t = useT();
	const qc = useQueryClient();
	const [uid, setUid] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		supabase.auth.getUser().then(({ data }) => setUid(data.user?.id ?? null));
	}, []);
	const mine = useQuery({
		queryKey: [
			"exchange",
			"review",
			m.id
		],
		enabled: !!uid,
		queryFn: async () => {
			const { data } = await supabase.from("exchange_reviews").select("id").eq("match_id", m.id).eq("reviewer_id", uid).maybeSingle();
			return data;
		}
	});
	const [stars, setStars] = (0, import_react.useState)(0);
	const [comment, setComment] = (0, import_react.useState)("");
	const [badges, setBadges] = (0, import_react.useState)([]);
	const send = useMutation({
		mutationFn: async () => {
			const { error } = await supabase.from("exchange_reviews").insert({
				match_id: m.id,
				reviewer_id: uid,
				reviewee_id: partnerId(m, uid),
				rating: stars,
				comment: comment.trim(),
				badges
			});
			if (error) throw error;
		},
		onSuccess: () => {
			toast.success(t("მადლობა შეფასებისთვის!"));
			qc.invalidateQueries({ queryKey: [
				"exchange",
				"review",
				m.id
			] });
		},
		onError: () => toast.error(t("ვერ მოხერხდა. სცადე ხელახლა."))
	});
	if (!uid || mine.isPending) return null;
	if (mine.data) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-3 text-sm text-muted-foreground",
		children: t("შენ უკვე შეაფასე ეს სესია.")
	});
	if (messageCount < 2) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-3 text-xs text-muted-foreground",
		children: t("შეფასება ხელმისაწვდომია მინიმუმ 2 გაცვლილი შეტყობინების შემდეგ.")
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "mt-4 space-y-3 rounded-2xl bg-secondary/50 p-4",
		onSubmit: (e) => {
			e.preventDefault();
			if (stars) send.mutate();
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-semibold",
				children: t("შეაფასე სესია")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-1",
				role: "radiogroup",
				"aria-label": t("შეფასება"),
				children: [
					1,
					2,
					3,
					4,
					5
				].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					role: "radio",
					"aria-checked": stars === n,
					"aria-label": t("{n} ვარსკვლავი", { n }),
					onClick: () => setStars(n),
					className: "min-h-10 min-w-10 grid place-items-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: cn("h-7 w-7 transition-transform hover:scale-110", n <= stars ? "fill-primary text-primary" : "text-muted-foreground") })
				}, n))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-1.5",
				children: CONSTRUCTIVE_BADGES.map((b) => {
					const on = badges.includes(b.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": on,
						onClick: () => setBadges(on ? badges.filter((x) => x !== b.id) : [...badges, b.id]),
						className: cn("min-h-10 rounded-full border px-3 py-1 text-xs", on ? "border-primary bg-primary/15" : "border-border text-muted-foreground"),
						children: t(b.label)
					}, b.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
				value: comment,
				maxLength: 300,
				onChange: (e) => setComment(e.target.value),
				placeholder: t("კომენტარი (არასავალდებულო)"),
				className: "rounded-2xl"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "submit",
				disabled: !stars || send.isPending,
				className: "min-h-11 rounded-full bg-gold text-primary-foreground",
				children: t("გაგზავნა")
			})
		]
	});
}
/** The chat counts as paused after this long without a new message. */
var QUIET_MS = 9e4;
function TopicStarter({ me, partner, lastAt, extra }) {
	const t = useT();
	const [now, setNow] = (0, import_react.useState)(Date.now());
	(0, import_react.useEffect)(() => {
		const i = window.setInterval(() => setNow(Date.now()), 15e3);
		return () => window.clearInterval(i);
	}, []);
	const quiet = lastAt !== void 0 && now - new Date(lastAt).getTime() > QUIET_MS;
	const fn = useServerFn(exchangeTopic);
	const shared = me.interests.filter((i) => partner.interests.includes(i));
	const q = useMutation({ mutationFn: () => fn({ data: {
		a: me.native_language,
		b: partner.native_language,
		interests: shared.length ? shared : me.interests
	} }) });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-3",
		children: [
			quiet && !q.data && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "status",
				className: "mb-2 text-sm text-muted-foreground",
				children: t("სიჩუმეა? აიღე ახალი თემა — AI თქვენი საერთო ინტერესებიდან შემოგთავაზებთ.")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					size: "sm",
					className: cn("min-h-11 rounded-full", quiet && !q.data && "border-primary shadow-glow"),
					disabled: q.isPending,
					onClick: () => q.mutate(),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, {}),
						" ",
						q.isPending ? t("ვფიქრობთ…") : t("სასაუბრო თემა")
					]
				}), extra]
			}),
			q.data && (q.data.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted-foreground",
				children: t("თემის შექმნა ახლა ვერ მოხერხდა. სცადე ხელახლა.")
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2 space-y-1 rounded-2xl border border-primary/30 bg-primary/10 p-3 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						langOf(me.native_language).flag,
						" ",
						q.data.a
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						langOf(partner.native_language).flag,
						" ",
						q.data.b
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-muted-foreground",
						children: t("AI-ს მიერ შექმნილი")
					})
				]
			}))
		]
	});
}
function Bubble({ msg, mine, myLang, pid, matchId, sessionId, aiConsentAllowed }) {
	const t = useT();
	const qc = useQueryClient();
	const tr = useServerFn(exchangeTranslate);
	const corr = asCorrection(msg.correction);
	const [open, setOpen] = (0, import_react.useState)(false);
	const [fix, setFix] = (0, import_react.useState)(false);
	const [translation, setTranslation] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const translate = async () => {
		setBusy(true);
		const one = msg.content.trim().split(/\s+/);
		if (one.length === 1) for (const src of [
			"ka",
			"en",
			"he"
		]) {
			const hit = lookupLocal(normalizeWord(one[0]), src, myLang);
			if (hit) {
				setTranslation({
					text: hit.t,
					src: "dictionary"
				});
				setBusy(false);
				return;
			}
		}
		if (!aiConsentAllowed) {
			setBusy(false);
			toast.info(t("პარტნიორის ტექსტის AI თარგმანისთვის ჩართეთ თანხმობა ზედა პანელში."));
			return;
		}
		const r = await tr({ data: {
			text: msg.content,
			target: myLang,
			matchId,
			...sessionId ? { sessionId } : {}
		} });
		setBusy(false);
		if (r.error) {
			toast.error(t("თარგმანი მიუწვდომელია"));
			return;
		}
		setTranslation({
			text: r.text,
			src: "ai"
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: cn("flex", mine ? "justify-end" : "justify-start"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-[85%]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					disabled: mine || !msg.content,
					onClick: () => setOpen(!open),
					className: cn("block w-full rounded-3xl px-4 py-2.5 text-start text-[15px] leading-relaxed", mine ? "rounded-ee-md bg-gold text-primary-foreground" : "rounded-es-md glass hover:bg-secondary/60"),
					children: [msg.audio_url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoiceNote, { path: msg.audio_url }), msg.content && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						dir: "auto",
						className: "whitespace-pre-wrap break-words",
						children: msg.content
					})]
				}),
				corr && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-1.5 rounded-2xl border border-verified/30 bg-secondary/60 p-3 text-sm",
					"data-testid": "correction",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mb-1 flex items-center gap-1 text-xs text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "h-3 w-3" }), t("შესწორება")]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							dir: "auto",
							children: wordDiff(corr.original, corr.corrected).map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: d.kind === "del" ? "rounded bg-destructive/20 text-destructive line-through" : d.kind === "add" ? "rounded bg-verified/20 text-verified" : "",
								children: d.text
							}, i))
						}),
						corr.explanation && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							dir: "auto",
							children: corr.explanation
						})
					]
				}),
				translation && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 rounded-2xl bg-secondary/60 px-3 py-2 text-sm",
					dir: "auto",
					children: [
						translation.text,
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "ms-1 text-[11px] text-muted-foreground",
							children: translation.src === "ai" ? t("AI თარგმანი") : t("ლექსიკონი")
						})
					]
				}),
				open && !mine && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-1 flex gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						variant: "ghost",
						className: "min-h-10 rounded-full",
						disabled: busy,
						onClick: () => void translate(),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Languages, {}),
							" ",
							t("თარგმნა")
						]
					}), !corr && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						variant: "ghost",
						className: "min-h-10 rounded-full",
						onClick: () => setFix(true),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, {}),
							" ",
							t("გასწორება")
						]
					})]
				})
			]
		}), fix && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CorrectDialog, {
			msg,
			onClose: () => setFix(false),
			onDone: () => {
				earn(pid, "correct", 5);
				recordLearningEvent({
					profileId: pid,
					targetLang: myLang,
					skill: "pragmatic",
					eventKind: "attempt",
					source: "exchange",
					score: 80,
					passed: true,
					itemId: msg.id,
					conditions: { mode: "conversation" },
					summary: "პარტნიორის წინადადების შესწორება"
				});
				toast.success(t("შესწორება გაიგზავნა! +5 XP"));
				qc.invalidateQueries({ queryKey: qk.messages(matchId) });
			}
		})]
	});
}
function CorrectDialog({ msg, onClose, onDone }) {
	const t = useT();
	const [text, setText] = (0, import_react.useState)(msg.content);
	const [why, setWhy] = (0, import_react.useState)("");
	const send = useMutation({
		mutationFn: async () => {
			const { error } = await supabase.rpc("correct_exchange_message", {
				_message: msg.id,
				_corrected: text.trim(),
				_explanation: why.trim()
			});
			if (error) throw error;
		},
		onSuccess: () => {
			onDone();
			onClose();
		},
		onError: () => toast.error(t("ვერ მოხერხდა. სცადე ხელახლა."))
	});
	const diff = (0, import_react.useMemo)(() => wordDiff(msg.content, text), [msg.content, text]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: true,
		onOpenChange: (o) => !o && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "glass",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: t("შეცდომის გასწორება") }) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rounded-2xl bg-secondary/60 p-3 text-sm",
					dir: "auto",
					children: diff.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: d.kind === "del" ? "bg-destructive/20 text-destructive line-through" : d.kind === "add" ? "bg-verified/20 text-verified" : "",
						children: d.text
					}, i))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "text-sm font-medium",
					children: [t("სწორი ვარიანტი"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						dir: "auto",
						value: text,
						maxLength: 2e3,
						onChange: (e) => setText(e.target.value),
						className: "mt-1 rounded-2xl"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "text-sm font-medium",
					children: [t("ახსნა (არასავალდებულო)"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						value: why,
						maxLength: 500,
						onChange: (e) => setWhy(e.target.value),
						className: "mt-1 rounded-2xl"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogFooter, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					disabled: !text.trim() || text.trim() === msg.content.trim() || send.isPending,
					onClick: () => send.mutate(),
					className: "min-h-11 rounded-full bg-gold text-primary-foreground",
					children: t("გაგზავნა")
				}) })
			]
		})
	});
}
function VoiceNote({ path }) {
	const t = useT();
	const url = useQuery({
		queryKey: [
			"exchange",
			"audio",
			path
		],
		staleTime: 3e6,
		queryFn: async () => (await supabase.storage.from("exchange-audio").createSignedUrl(path, 3600)).data?.signedUrl ?? null
	});
	if (!url.data) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "flex items-center gap-1 text-sm opacity-70",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-4 w-4" }), t("ხმოვანი შეტყობინება")]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
		controls: true,
		src: url.data,
		className: "h-9 max-w-full",
		onClick: (e) => e.stopPropagation()
	});
}
function Composer({ matchId, me, native, disabled }) {
	const t = useT();
	const qc = useQueryClient();
	const sendFn = useServerFn(exchangeSendMessage);
	const [text, setText] = (0, import_react.useState)("");
	const [rec, setRec] = (0, import_react.useState)(false);
	const r = (0, import_react.useRef)(null);
	const sentTimes = (0, import_react.useRef)([]);
	const send = useMutation({
		mutationFn: async (row) => {
			if (!row.audio_url) {
				const mod = moderateExchangeText(row.content);
				if (!mod.ok) throw new Error(`moderation:${mod.reason}`);
				if (!checkClientMessageRate(sentTimes.current)) throw new Error("moderation:rate_limit");
			}
			const res = await sendFn({ data: {
				matchId,
				content: row.content,
				...row.audio_url ? { audioUrl: row.audio_url } : {}
			} });
			if (!res.ok) throw new Error(`moderation:${res.error ?? "send_failed"}`);
			sentTimes.current.push(Date.now());
		},
		onSuccess: () => void qc.invalidateQueries({ queryKey: qk.messages(matchId) }),
		onError: (err) => {
			const msg = err instanceof Error ? err.message : "";
			if (msg.includes("unsafe_link")) toast.error(t("საეჭვო ან შემოკლებული ბმული დაიბლოკა უსაფრთხოების მიზნით."));
			else if (msg.includes("scam_or_pii")) toast.error(t("პირადი/ფინანსური მონაცემების გაზიარება ან თაღლითობის მსგავსი ტექსტი დაიბლოკა."));
			else if (msg.includes("rate_limit")) toast.error(t("ძალიან ბევრი შეტყობინება — ცოტა ხნით შეჩერდი."));
			else if (msg.includes("harassment") || msg.includes("spam_flood")) toast.error(t("შეტყობინება დაიბლოკა უსაფრთხოების წესებით."));
			else toast.error(t("შეტყობინება ვერ გაიგზავნა."));
		}
	});
	const record = async () => {
		if (rec) {
			r.current?.stop();
			return;
		}
		try {
			const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
			const chunks = [];
			const mr = new MediaRecorder(stream);
			mr.ondataavailable = (e) => {
				if (e.data.size) chunks.push(e.data);
			};
			mr.onstop = async () => {
				stream.getTracks().forEach((x) => x.stop());
				setRec(false);
				if (!chunks.length) return;
				const path = `${matchId}/${crypto.randomUUID()}.webm`;
				const uploadMime = (mr.mimeType || "audio/webm").split(";")[0]?.trim() || "audio/webm";
				if ((await supabase.storage.from("exchange-audio").upload(path, new Blob(chunks, { type: uploadMime }), { contentType: uploadMime })).error) {
					toast.error(t("ხმოვანი შეტყობინება ვერ აიტვირთა."));
					return;
				}
				send.mutate({
					content: "",
					audio_url: path
				});
			};
			r.current = mr;
			mr.start();
			setRec(true);
			window.setTimeout(() => {
				if (mr.state === "recording") mr.stop();
			}, 6e4);
		} catch {
			toast.error(t("მიკროფონზე წვდომა არ არის ნებადართული. ჩართე ბრაუზერის პარამეტრებში."));
		}
	};
	const submit = () => {
		const c = text.trim();
		if (!c) return;
		const mod = moderateExchangeText(c);
		if (!mod.ok) {
			toast.error(mod.reason === "unsafe_link" ? t("საეჭვო ან შემოკლებული ბმული დაიბლოკა უსაფრთხოების მიზნით.") : mod.reason === "scam_or_pii" ? t("პირადი/ფინანსური მონაცემების გაზიარება ან თაღლითობის მსგავსი ტექსტი დაიბლოკა.") : t("შეტყობინება დაიბლოკა უსაფრთხოების წესებით."));
			return;
		}
		setText("");
		send.mutate({ content: c });
	};
	if (disabled) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-4 rounded-2xl glass p-3 text-center text-sm text-muted-foreground",
		children: t("ეს დიალოგი დასრულებულია. დაიწყე ახალი სესია გასაგრძელებლად.")
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		className: "sticky bottom-24 z-30 mt-4 grid grid-cols-[auto_minmax(0,1fr)_auto_auto] items-end gap-2 rounded-3xl glass p-2 md:bottom-4",
		onSubmit: (e) => {
			e.preventDefault();
			submit();
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "button",
				size: "icon",
				variant: rec ? "destructive" : "ghost",
				className: cn("min-h-11 min-w-11 rounded-full", rec && "animate-pulse-ring"),
				"aria-label": rec ? t("ჩაწერის დასრულება") : t("ხმოვანი შეტყობინება"),
				onClick: () => void record(),
				children: rec ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
				dir: "auto",
				rows: 1,
				value: text,
				maxLength: 2e3,
				onChange: (e) => setText(e.target.value),
				onKeyDown: (e) => {
					if (e.key === "Enter" && !e.shiftKey) {
						e.preventDefault();
						submit();
					}
				},
				placeholder: t("დაწერე შეტყობინება…"),
				className: "max-h-32 min-h-10 resize-none rounded-2xl border-0 bg-transparent"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PolishButton, {
				text,
				native,
				onUse: setText
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "submit",
				size: "icon",
				disabled: !text.trim(),
				className: "min-h-11 min-w-11 rounded-full bg-gold text-primary-foreground",
				"aria-label": t("გაგზავნა"),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "rtl:-scale-x-100" })
			})
		]
	});
}
function SafetyMenu({ me, partner, matchId, canEndSession, onEndSession, onLeave, onBlocked }) {
	const t = useT();
	const [report, setReport] = (0, import_react.useState)(false);
	const [confirmBlock, setConfirmBlock] = (0, import_react.useState)(false);
	const [reason, setReason] = (0, import_react.useState)("rude");
	const [details, setDetails] = (0, import_react.useState)("");
	const block = async () => {
		const { error } = await supabase.from("exchange_blocks").insert({
			blocker_id: me,
			blocked_id: partner.user_id
		});
		if (error) {
			toast.error(t("ვერ მოხერხდა. სცადე ხელახლა."));
			return;
		}
		await supabase.from("exchange_matches").update({ status: "declined" }).eq("id", matchId);
		toast.success(t("მომხმარებელი დაიბლოკა"));
		setConfirmBlock(false);
		onBlocked();
	};
	const sendReport = async () => {
		const { error } = await supabase.from("exchange_reports").insert({
			reporter_id: me,
			reported_id: partner.user_id,
			match_id: matchId,
			reason,
			details: details.trim()
		});
		if (error) {
			toast.error(error.message.includes("rate_limit") ? t("ძალიან ბევრი საჩივარი ბოლო საათში.") : t("ვერ მოხერხდა. სცადე ხელახლა."));
			return;
		}
		toast.success(t("საჩივარი გაიგზავნა. მადლობა!"));
		setReport(false);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "icon",
				variant: "ghost",
				className: "min-h-11 min-w-11 rounded-full",
				"aria-label": t("უსაფრთხოება"),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EllipsisVertical, {})
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
			align: "end",
			children: [
				canEndSession && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
					onSelect: onEndSession,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}),
						" ",
						t("სესიის დასრულება")
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
					onSelect: onLeave,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, {}),
						" ",
						t("დიალოგის დატოვება")
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
					onSelect: () => setReport(true),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, {}),
						" ",
						t("გასაჩივრება")
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
					className: "text-destructive",
					onSelect: () => setConfirmBlock(true),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, {}),
						" ",
						t("დაბლოკვა")
					]
				})
			]
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: confirmBlock,
			onOpenChange: setConfirmBlock,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
				className: "glass",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: t("დაბლოკო {name}? ის ვეღარ დაგიკავშირდება.", { name: partner.display_name }) }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
					className: "gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						className: "min-h-11 rounded-full",
						onClick: () => setConfirmBlock(false),
						children: t("გაუქმება")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "destructive",
						className: "min-h-11 rounded-full",
						onClick: () => void block(),
						children: t("დაბლოკვა")
					})]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: report,
			onOpenChange: setReport,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
				className: "glass",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: t("გასაჩივრება") }) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-1.5",
						children: REASONS.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-pressed": reason === r.id,
							onClick: () => setReason(r.id),
							className: cn("min-h-10 rounded-full border px-3 py-1 text-sm", reason === r.id ? "border-primary bg-primary/15" : "border-border text-muted-foreground"),
							children: t(r.label)
						}, r.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						value: details,
						maxLength: 500,
						onChange: (e) => setDetails(e.target.value),
						placeholder: t("დეტალები (არასავალდებულო)"),
						className: "rounded-2xl"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogFooter, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => void sendReport(),
						className: "min-h-11 rounded-full bg-gold text-primary-foreground",
						children: t("გაგზავნა")
					}) })
				]
			})
		})
	] });
}
//#endregion
export { ChatPage as component };
