import { o as __toESM } from "../_runtime.mjs";
import { b as Link, p as useLocation, w as useHydrated } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { g as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { c as useT } from "./i18n-DpByRiPL.mjs";
import { D as ShieldCheck, ft as Lock, kn as ArrowLeftRight } from "../_libs/lucide-react.mjs";
import { t as supabase } from "./client-Bfdk5EIj.mjs";
import { t as Button } from "./button-Bw0yELZO.mjs";
import { h as useFamily, m as useActiveProfile } from "./profiles-CMjFNETm.mjs";
import { r as useAuth } from "./auth-Ji5LT-8T.mjs";
import { t as GoogleButton } from "./auth-CDkGr5Bg.mjs";
import { t as usePinGuard } from "./PinGuard-BBifGWDH.mjs";
import { o as useQueryClient } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/exchange-CHpR3nRN.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var childUnlocked = false;
function ExchangeGate({ children }) {
	const t = useT();
	const hydrated = useHydrated();
	const { ready, user } = useAuth();
	const profile = useActiveProfile();
	const fam = useFamily();
	const { guard, dialog } = usePinGuard();
	const [, setOk] = (0, import_react.useState)(childUnlocked);
	const loc = useLocation();
	const minor = profile.kind === "child";
	if (!hydrated || !ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "min-h-[60vh]",
		"aria-busy": "true"
	});
	if (minor && !childUnlocked) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto grid min-h-[70vh] max-w-md place-items-center px-4 py-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full rounded-3xl glass p-7 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gold text-primary-foreground shadow-glow",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-6 w-6" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-4 font-display text-2xl font-bold",
					children: t("გაცვლას მშობლის ნებართვა სჭირდება")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: t("{name}-ის პროფილი ბავშვისაა. ბავშვები მხოლოდ თანატოლ არასრულწლოვან პარტნიორებს ხედავენ.", { name: profile.name })
				}),
				fam.pin ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					className: "mt-5 w-full rounded-full bg-gold text-primary-foreground",
					onClick: () => guard(() => {
						childUnlocked = true;
						setOk(true);
					}),
					children: t("მშობლის PIN-ის შეყვანა")
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 rounded-2xl bg-secondary p-3 text-sm",
					children: t("მშობლის PIN ჯერ არ არის დაყენებული. წვდომას მშობელი ხსნის „ოჯახი“ გვერდზე.")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "ghost",
					className: "mt-3 rounded-full",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/family",
						children: t("ოჯახის გვერდი")
					})
				})] })
			]
		}), dialog]
	});
	if (!user) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "relative mx-auto grid min-h-[75vh] max-w-lg place-items-center overflow-hidden px-4 py-10",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"aria-hidden": true,
			className: "pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold opacity-20 blur-3xl"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full rounded-[2rem] glass p-8 text-center shadow-glow",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gold text-primary-foreground shadow-glow",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeftRight, { className: "h-7 w-7" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-5 font-display text-3xl font-bold",
					children: t("ენობრივი გაცვლა")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-muted-foreground",
					children: t("იპოვე მეწყვილე, რომელიც შენს ენას სწავლობს და შენ მისას — ერთმანეთს დაეხმარეთ.")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoogleButton, { label: t("გაგრძელება Google-ით") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "outline",
						className: "h-11 w-full rounded-full",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/auth",
							search: { redirect: loc.pathname },
							children: t("შესვლა ელფოსტით")
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-5 flex items-center justify-center gap-1.5 text-xs text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 text-verified" }), t("არასრულწლოვნები მხოლოდ არასრულწლოვნებს უკავშირდებიან.")]
				})
			]
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: children(user, minor) });
}
var LANGS = [
	{
		id: "ka",
		label: "ქართული",
		flag: "🇬🇪"
	},
	{
		id: "en",
		label: "ინგლისური",
		flag: "🇬🇧"
	},
	{
		id: "he",
		label: "ებრაული",
		flag: "🇮🇱"
	}
];
var langOf = (id) => LANGS.find((l) => l.id === id) ?? LANGS[0];
var LEVELS = [
	"A1",
	"A2",
	"B1",
	"B2",
	"C1",
	"C2"
];
var INTERESTS = [
	{
		id: "travel",
		label: "მოგზაურობა"
	},
	{
		id: "tech",
		label: "ტექნოლოგიები"
	},
	{
		id: "books",
		label: "ლიტერატურა"
	},
	{
		id: "cooking",
		label: "კულინარია"
	},
	{
		id: "music",
		label: "მუსიკა"
	},
	{
		id: "sport",
		label: "სპორტი"
	},
	{
		id: "movies",
		label: "კინო"
	},
	{
		id: "history",
		label: "ისტორია"
	},
	{
		id: "nature",
		label: "ბუნება"
	},
	{
		id: "games",
		label: "თამაშები"
	},
	{
		id: "art",
		label: "ხელოვნება"
	},
	{
		id: "faith",
		label: "ტრადიციები"
	}
];
/** Partners match when their languages mirror each other (KA→EN with EN→KA). */
var mirrored = (a, b) => a.native_language === b.target_language && a.target_language === b.native_language;
var SESSION_MS = 12e5;
/** 50/50 timer: first half is user 1's native language, second half user 2's. */
function sessionPhase(startedAt, now = Date.now(), total = SESSION_MS) {
	if (!startedAt) return {
		state: "idle",
		half: 0,
		pct: 0,
		leftMs: total
	};
	const el = Math.max(0, now - new Date(startedAt).getTime());
	if (el >= total) return {
		state: "done",
		half: 1,
		pct: 100,
		leftMs: 0
	};
	return {
		state: "running",
		half: el < total / 2 ? 0 : 1,
		pct: el / total * 100,
		leftMs: total - el
	};
}
var partnerId = (m, me) => m.user_1_id === me ? m.user_2_id : m.user_1_id;
var asCorrection = (c) => c && typeof c === "object" && "corrected" in c ? c : null;
var SEEN = "lv.exchange.seen";
function seenAt(matchId) {
	try {
		return JSON.parse(localStorage.getItem(SEEN) ?? "{}")[matchId] ?? "";
	} catch {
		return "";
	}
}
function markSeen(matchId, at) {
	try {
		const all = JSON.parse(localStorage.getItem(SEEN) ?? "{}");
		if ((all[matchId] ?? "") < at) {
			all[matchId] = at;
			localStorage.setItem(SEEN, JSON.stringify(all));
		}
	} catch {}
}
var qk = {
	me: (uid) => [
		"exchange",
		"me",
		uid
	],
	directory: (uid) => [
		"exchange",
		"directory",
		uid
	],
	matches: (uid) => [
		"exchange",
		"matches",
		uid
	],
	match: (id) => [
		"exchange",
		"match",
		id
	],
	messages: (id) => [
		"exchange",
		"messages",
		id
	],
	session: (matchId) => [
		"exchange",
		"session",
		matchId
	],
	consents: (sessionId) => [
		"exchange",
		"consents",
		sessionId
	],
	notes: (sessionId) => [
		"exchange",
		"notes",
		sessionId
	],
	report: (sessionId) => [
		"exchange",
		"report",
		sessionId
	],
	highlights: (matchId) => [
		"exchange",
		"highlights",
		matchId
	]
};
async function fetchMe(uid) {
	const { data, error } = await supabase.from("exchange_profiles").select("*").eq("user_id", uid).maybeSingle();
	if (error) throw error;
	return data;
}
async function fetchDirectory(uid) {
	const { data, error } = await supabase.from("exchange_profiles").select("*").neq("user_id", uid).order("is_online", { ascending: false }).order("last_active_at", { ascending: false }).limit(100);
	if (error) throw error;
	return data;
}
async function fetchChats(uid) {
	const { data: ms, error } = await supabase.from("exchange_matches").select("*").neq("status", "declined").order("last_interaction_at", { ascending: false }).limit(50);
	if (error) throw error;
	if (!ms.length) return [];
	const ids = ms.map((m) => partnerId(m, uid));
	const [{ data: ps }, { data: msgs }] = await Promise.all([supabase.from("exchange_profiles").select("*").in("user_id", ids), supabase.from("exchange_messages").select("*").in("match_id", ms.map((m) => m.id)).order("created_at", { ascending: false }).limit(500)]);
	return ms.map((m) => {
		const partner = ps?.find((p) => p.user_id === partnerId(m, uid)) ?? null;
		const mine = (msgs ?? []).filter((x) => x.match_id === m.id);
		const seen = seenAt(m.id);
		return {
			match: m,
			partner,
			last: mine[0] ?? null,
			unread: mine.filter((x) => x.sender_id !== uid && x.created_at > seen).length
		};
	}).filter((r) => r.partner);
}
async function fetchLatestSession(matchId) {
	const { data, error } = await supabase.from("exchange_sessions").select("*").eq("match_id", matchId).order("created_at", { ascending: false }).limit(1).maybeSingle();
	if (error) throw error;
	return data;
}
async function fetchSessionConsents(sessionId) {
	const { data, error } = await supabase.from("exchange_session_consents").select("*").eq("session_id", sessionId);
	if (error) throw error;
	return data ?? [];
}
async function fetchMySessionNotes(sessionId, uid) {
	const { data, error } = await supabase.from("exchange_session_notes").select("*").eq("session_id", sessionId).eq("user_id", uid).maybeSingle();
	if (error) throw error;
	return data;
}
async function fetchMyFeedbackReport(sessionId, uid) {
	const { data, error } = await supabase.from("exchange_feedback_reports").select("*").eq("session_id", sessionId).eq("owner_id", uid).maybeSingle();
	if (error) throw error;
	return data;
}
async function fetchSharedHighlights(matchId) {
	const { data, error } = await supabase.from("exchange_shared_highlights").select("*").eq("match_id", matchId).order("created_at", { ascending: false }).limit(10);
	if (error) throw error;
	return data ?? [];
}
async function upsertSessionPlan(input) {
	if (input.id) {
		const { data, error } = await supabase.from("exchange_sessions").update({
			topic_key: input.topicKey,
			topic_title: input.topicTitle,
			goal: input.goal,
			agenda: input.agenda,
			challenge_prompt: input.challengePrompt,
			starter_questions: input.starterQuestions,
			vocab_preview: input.vocabPreview,
			scheduled_for: input.scheduledFor ?? null,
			creator_timezone: input.creatorTimezone,
			partner_timezone: input.partnerTimezone,
			...input.status ? { status: input.status } : {},
			updated_at: (/* @__PURE__ */ new Date()).toISOString()
		}).eq("id", input.id).select("*").single();
		if (error) throw error;
		return data;
	}
	const { data, error } = await supabase.from("exchange_sessions").insert({
		match_id: input.matchId,
		created_by: input.createdBy,
		topic_key: input.topicKey,
		topic_title: input.topicTitle,
		goal: input.goal,
		agenda: input.agenda,
		challenge_prompt: input.challengePrompt,
		starter_questions: input.starterQuestions,
		vocab_preview: input.vocabPreview,
		scheduled_for: input.scheduledFor ?? null,
		creator_timezone: input.creatorTimezone,
		partner_timezone: input.partnerTimezone,
		status: input.status ?? "planned"
	}).select("*").single();
	if (error) throw error;
	return data;
}
async function saveSessionConsent(input) {
	const now = (/* @__PURE__ */ new Date()).toISOString();
	const { data, error } = await supabase.from("exchange_session_consents").upsert({
		session_id: input.sessionId,
		user_id: input.userId,
		consent_status: input.consentStatus,
		process_text: input.consentStatus === "granted" ? input.processText : false,
		process_voice: input.consentStatus === "granted" ? input.processVoice : false,
		responded_at: now,
		updated_at: now
	}, { onConflict: "session_id,user_id" }).select("*").single();
	if (error) throw error;
	return data;
}
async function saveMySessionNotes(input) {
	const { data, error } = await supabase.from("exchange_session_notes").upsert({
		session_id: input.sessionId,
		user_id: input.userId,
		prep_notes: input.prepNotes.slice(0, 2e3),
		reflection_what_went_well: input.wentWell.slice(0, 1e3),
		reflection_was_hard: input.wasHard.slice(0, 1e3),
		reflection_next_goal: input.nextGoal.slice(0, 500),
		self_rating: input.selfRating,
		updated_at: (/* @__PURE__ */ new Date()).toISOString()
	}, { onConflict: "session_id,user_id" }).select("*").single();
	if (error) throw error;
	return data;
}
/** How often an open chat re-reads its messages, so it stays in sync even when the live connection is down. */
var MESSAGES_POLL_MS = 3e3;
/** Wait before reconnecting a dropped live channel: 1s, 2s, 4s … capped at 30s. */
var reconnectDelay = (attempt) => Math.min(3e4, 1e3 * 2 ** Math.max(0, attempt));
/**
* Refetch exchange queries when rows change; RLS limits events to the user's own chats.
* Messages, matches, sessions, and consents use separate isolated channels.
*/
function useExchangeRealtime(keys, matchId, sessionId) {
	const qc = useQueryClient();
	const sig = JSON.stringify(keys);
	(0, import_react.useEffect)(() => {
		let disposed = false;
		let timer;
		const bump = () => {
			window.clearTimeout(timer);
			timer = window.setTimeout(() => {
				for (const k of JSON.parse(sig)) qc.invalidateQueries({ queryKey: k });
			}, 150);
		};
		const scope = matchId ?? "hub";
		const msgFilter = matchId ? { filter: `match_id=eq.${matchId}` } : {};
		const matchFilter = matchId ? { filter: `id=eq.${matchId}` } : {};
		const builders = {
			msg: (ch) => ch.on("postgres_changes", {
				event: "INSERT",
				schema: "public",
				table: "exchange_messages",
				...msgFilter
			}, bump).on("postgres_changes", {
				event: "UPDATE",
				schema: "public",
				table: "exchange_messages",
				...msgFilter
			}, bump),
			match: (ch) => ch.on("postgres_changes", {
				event: "*",
				schema: "public",
				table: "exchange_matches",
				...matchFilter
			}, bump)
		};
		if (matchId) builders["session"] = (ch) => ch.on("postgres_changes", {
			event: "*",
			schema: "public",
			table: "exchange_sessions",
			filter: `match_id=eq.${matchId}`
		}, bump);
		if (sessionId) builders["consent"] = (ch) => ch.on("postgres_changes", {
			event: "*",
			schema: "public",
			table: "exchange_session_consents",
			filter: `session_id=eq.${sessionId}`
		}, bump);
		const live = /* @__PURE__ */ new Map();
		const retry = /* @__PURE__ */ new Map();
		const open = (kind, attempt, joinedBefore) => {
			if (disposed) return;
			const build = builders[kind];
			if (!build) return;
			let dead = false;
			let joined = joinedBefore;
			const ch = build(supabase.channel(`xchg-${kind}-${scope}-${Math.random().toString(36).slice(2)}`));
			live.set(kind, ch);
			ch.subscribe((status) => {
				if (disposed || dead) return;
				if (status === "SUBSCRIBED") {
					attempt = 0;
					if (joined) bump();
					joined = true;
					return;
				}
				dead = true;
				live.delete(kind);
				supabase.removeChannel(ch);
				retry.set(kind, window.setTimeout(() => open(kind, attempt + 1, joined), reconnectDelay(attempt)));
			});
		};
		for (const kind of Object.keys(builders)) open(kind, 0, false);
		const wake = () => {
			if (document.visibilityState === "visible") bump();
		};
		document.addEventListener("visibilitychange", wake);
		window.addEventListener("online", wake);
		return () => {
			disposed = true;
			window.clearTimeout(timer);
			for (const id of retry.values()) window.clearTimeout(id);
			document.removeEventListener("visibilitychange", wake);
			window.removeEventListener("online", wake);
			for (const ch of live.values()) supabase.removeChannel(ch);
		};
	}, [
		qc,
		sig,
		matchId,
		sessionId
	]);
}
/** Word-level diff (LCS) between an original message and its correction. */
function wordDiff(a, b) {
	const x = a.split(/(\s+)/).filter(Boolean), y = b.split(/(\s+)/).filter(Boolean);
	const L = Array.from({ length: x.length + 1 }, () => new Array(y.length + 1).fill(0));
	for (let i = x.length - 1; i >= 0; i--) for (let j = y.length - 1; j >= 0; j--) L[i][j] = x[i] === y[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
	const out = [];
	const push = (text, kind) => {
		const last = out[out.length - 1];
		if (last?.kind === kind) last.text += text;
		else out.push({
			text,
			kind
		});
	};
	let i = 0, j = 0;
	while (i < x.length && j < y.length) if (x[i] === y[j]) {
		push(x[i], "same");
		i++;
		j++;
	} else if (L[i + 1][j] >= L[i][j + 1]) push(x[i++], "del");
	else push(y[j++], "add");
	while (i < x.length) push(x[i++], "del");
	while (j < y.length) push(y[j++], "add");
	return out;
}
/** Language spoken in the current half: user 1's native first, then user 2's. */
var activeLang = (half, p1, p2) => half === 0 ? p1 : p2;
async function fetchRatings(ids) {
	if (!ids.length) return /* @__PURE__ */ new Map();
	const { data } = await supabase.rpc("exchange_ratings", { _ids: ids });
	return new Map((data ?? []).map((r) => [r.user_id, {
		avg: Number(r.avg_rating),
		n: Number(r.reviews)
	}]));
}
//#endregion
export { saveSessionConsent as C, wordDiff as D, useExchangeRealtime as E, saveMySessionNotes as S, upsertSessionPlan as T, langOf as _, MESSAGES_POLL_MS as a, partnerId as b, fetchChats as c, fetchMe as d, fetchMyFeedbackReport as f, fetchSharedHighlights as g, fetchSessionConsents as h, LEVELS as i, fetchDirectory as l, fetchRatings as m, INTERESTS as n, activeLang as o, fetchMySessionNotes as p, LANGS as r, asCorrection as s, ExchangeGate as t, fetchLatestSession as u, markSeen as v, sessionPhase as w, qk as x, mirrored as y };
