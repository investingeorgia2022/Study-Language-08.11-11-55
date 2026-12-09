import { o as __toESM } from "../_runtime.mjs";
import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-DXDAgtZ3.mjs";
import { t as createSsrRpc } from "./createSsrRpc-D4eTTQrz.mjs";
import { a as boolean, c as number, d as string, f as unknown, i as array, l as object, r as _enum } from "../_libs/tanstack__zod-adapter+zod.mjs";
import { a as memoryOriginSchema, i as memoryCategorySchema, n as langSchema, o as modeSchema, r as levelSchema, s as tutorTurnInputSchema, t as correctionPrefSchema } from "./tutor-schemas-rhei6XP8.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/tutor.functions-Dk9JZWlO.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var TUTOR_MODES = [
	{
		id: "free_conversation",
		labelKey: "თავისუფალი საუბარი",
		descKey: "ბუნებრივი დიალოგი ერთი მკაფიო კითხვით თითო პასუხში"
	},
	{
		id: "guided",
		labelKey: "მართული საუბარი",
		descKey: "დონესა და თემაზე მორგებული ეტაპობრივი საუბარი"
	},
	{
		id: "roleplay",
		labelKey: "როლური თამაში",
		descKey: "რეალური სიტუაციები: მოგზაურობა, კაფე, სამსახური, ყოველდღიურობა"
	},
	{
		id: "vocabulary",
		labelKey: "ლექსიკის პრაქტიკა",
		descKey: "სიტყვების აქტიური გამოყენება კონტექსტში"
	},
	{
		id: "grammar",
		labelKey: "გრამატიკის მწვრთნელი",
		descKey: "სტრუქტურების ახსნა და პრაქტიკული წინადადებები"
	},
	{
		id: "exam_prep",
		labelKey: "გამოცდა / გასაუბრება",
		descKey: "მხოლოდ სავარჯიშო პრაქტიკა — არ არის ოფიციალური გამოცდის შედეგი"
	}
];
var CORRECTION_PREF_LABEL = {
	immediate: "მაშინვე",
	after_response: "პასუხის შემდეგ",
	on_request: "მხოლოდ მოთხოვნით"
};
var CORRECTION_CATEGORY_LABEL = {
	grammar: "გრამატიკა",
	vocabulary: "ლექსიკა",
	spelling: "მართლწერა",
	register: "სტილი და ტონი",
	style: "არჩევითი გაუმჯობესება"
};
var MEMORY_CATEGORY_LABEL = {
	goal: "სასწავლო მიზანი",
	topic: "სასურველი თემა",
	vocab_pattern: "ლექსიკური ნიმუში",
	grammar_pattern: "გრამატიკული ნიმუში",
	session_note: "სესიის შეჯამება"
};
var MEMORY_ORIGIN_LABEL = {
	user_profile: "პროფილის პარამეტრი",
	explicit_saved: "შენახული შენ მიერ",
	inferred_observation: "დაკვირვება სესიიდან"
};
var MEMORIES_KEY = "lv.tutor.memories.v1";
var SESSIONS_KEY = "lv.tutor.sessions.v1";
var PREFS_KEY = "lv.tutor.prefs.v1";
var MAX_MEMORIES_PER_PROFILE = 40;
var MAX_SESSIONS_PER_PROFILE = 15;
var INFERRED_RETENTION_MS = 7776e6;
var memoriesCache = [];
var sessionsCache = [];
var prefsCache = {};
var loaded = false;
var subs = /* @__PURE__ */ new Set();
var EMPTY_MEMORIES = [];
var EMPTY_SESSIONS = [];
function defaultPrefs(profileId) {
	return {
		profileId,
		correctionPref: "after_response",
		memoryPaused: false,
		nativeExplanations: true,
		hintsEnabled: true,
		ttsRate: .9
	};
}
function pruneMemories(list, now = Date.now()) {
	const fresh = list.filter((m) => m.expiresAt === null || m.expiresAt > now);
	const byProfile = /* @__PURE__ */ new Map();
	for (const m of fresh) {
		const arr = byProfile.get(m.profileId) ?? [];
		arr.push(m);
		byProfile.set(m.profileId, arr);
	}
	const kept = [];
	for (const arr of byProfile.values()) {
		arr.sort((a, b) => b.updatedAt - a.updatedAt);
		kept.push(...arr.slice(0, MAX_MEMORIES_PER_PROFILE));
	}
	return kept.sort((a, b) => b.updatedAt - a.updatedAt);
}
function pruneSessions(list) {
	const byProfile = /* @__PURE__ */ new Map();
	for (const s of list) {
		const arr = byProfile.get(s.profileId) ?? [];
		arr.push({
			...s,
			messages: s.messages.slice(-60)
		});
		byProfile.set(s.profileId, arr);
	}
	const kept = [];
	for (const arr of byProfile.values()) {
		arr.sort((a, b) => b.updatedAt - a.updatedAt);
		kept.push(...arr.slice(0, MAX_SESSIONS_PER_PROFILE));
	}
	return kept.sort((a, b) => b.updatedAt - a.updatedAt);
}
function load() {
	if (loaded || typeof window === "undefined") return;
	loaded = true;
	try {
		const rawM = localStorage.getItem(MEMORIES_KEY);
		const parsedM = rawM ? JSON.parse(rawM) : [];
		memoriesCache = Array.isArray(parsedM) ? pruneMemories(parsedM) : [];
	} catch {
		memoriesCache = [];
	}
	try {
		const rawS = localStorage.getItem(SESSIONS_KEY);
		const parsedS = rawS ? JSON.parse(rawS) : [];
		sessionsCache = Array.isArray(parsedS) ? pruneSessions(parsedS) : [];
	} catch {
		sessionsCache = [];
	}
	try {
		const rawP = localStorage.getItem(PREFS_KEY);
		const parsedP = rawP ? JSON.parse(rawP) : {};
		prefsCache = parsedP && typeof parsedP === "object" ? parsedP : {};
	} catch {
		prefsCache = {};
	}
}
function emit() {
	subs.forEach((fn) => fn());
}
function commitMemories(next, now = Date.now()) {
	memoriesCache = pruneMemories(next, now);
	if (typeof window !== "undefined") try {
		localStorage.setItem(MEMORIES_KEY, JSON.stringify(memoriesCache));
	} catch {}
	emit();
}
function commitSessions(next) {
	sessionsCache = pruneSessions(next);
	if (typeof window !== "undefined") try {
		localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessionsCache));
	} catch {}
	emit();
}
function commitPrefs(next) {
	prefsCache = next;
	if (typeof window !== "undefined") try {
		localStorage.setItem(PREFS_KEY, JSON.stringify(prefsCache));
	} catch {}
	emit();
}
function subscribeTutor(fn) {
	subs.add(fn);
	return () => subs.delete(fn);
}
function getTutorPrefs(profileId) {
	load();
	return {
		...defaultPrefs(profileId),
		...prefsCache[profileId],
		profileId
	};
}
function useTutorPrefs(profileId) {
	const all = (0, import_react.useSyncExternalStore)(subscribeTutor, () => {
		load();
		return prefsCache;
	}, () => ({}));
	return {
		...defaultPrefs(profileId),
		...all[profileId],
		profileId
	};
}
function updateTutorPrefs(profileId, patch) {
	load();
	const next = {
		...getTutorPrefs(profileId),
		...patch,
		profileId
	};
	commitPrefs({
		...prefsCache,
		[profileId]: next
	});
	return next;
}
function getTutorMemories(profileId, now = Date.now()) {
	load();
	const active = memoriesCache.filter((m) => m.expiresAt === null || m.expiresAt > now);
	if (!profileId) return active;
	return active.filter((m) => m.profileId === profileId);
}
function useTutorMemories(profileId) {
	const all = (0, import_react.useSyncExternalStore)(subscribeTutor, () => {
		load();
		return memoriesCache;
	}, () => EMPTY_MEMORIES);
	const now = Date.now();
	return all.filter((m) => m.profileId === profileId && (m.expiresAt === null || m.expiresAt > now));
}
function addTutorMemory(input) {
	load();
	const now = input.now ?? Date.now();
	const cleanContent = input.content.trim().slice(0, 240);
	const cleanReason = input.reason.trim().slice(0, 240);
	const existing = memoriesCache.find((m) => m.profileId === input.profileId && m.targetLang === input.targetLang && m.category === input.category && m.content.toLowerCase() === cleanContent.toLowerCase());
	if (existing) {
		const refreshed = {
			...existing,
			reason: cleanReason || existing.reason,
			updatedAt: now,
			expiresAt: input.origin === "inferred_observation" ? now + INFERRED_RETENTION_MS : null
		};
		commitMemories(memoriesCache.map((m) => m.id === existing.id ? refreshed : m), now);
		return refreshed;
	}
	const item = {
		id: `mem_${now}_${Math.random().toString(36).slice(2, 8)}`,
		profileId: input.profileId,
		category: input.category,
		origin: input.origin,
		content: cleanContent,
		reason: cleanReason,
		targetLang: input.targetLang,
		paused: false,
		createdAt: now,
		updatedAt: now,
		expiresAt: input.origin === "inferred_observation" ? now + INFERRED_RETENTION_MS : null
	};
	commitMemories([item, ...memoriesCache], now);
	return item;
}
function updateTutorMemory(profileId, memoryId, patch, now = Date.now()) {
	load();
	let updated = null;
	const next = memoriesCache.map((m) => {
		if (m.id !== memoryId || m.profileId !== profileId) return m;
		updated = {
			...m,
			...patch.content !== void 0 ? { content: patch.content.trim().slice(0, 240) } : {},
			...patch.reason !== void 0 ? { reason: patch.reason.trim().slice(0, 240) } : {},
			...patch.category !== void 0 ? { category: patch.category } : {},
			...patch.paused !== void 0 ? { paused: patch.paused } : {},
			...patch.content !== void 0 && m.origin === "inferred_observation" ? {
				origin: "explicit_saved",
				expiresAt: null
			} : {},
			updatedAt: now
		};
		return updated;
	});
	if (updated) commitMemories(next, now);
	return updated;
}
function deleteTutorMemory(profileId, memoryId) {
	load();
	commitMemories(memoriesCache.filter((m) => !(m.id === memoryId && m.profileId === profileId)));
}
function clearTutorMemoriesForProfile(profileId) {
	load();
	commitMemories(memoriesCache.filter((m) => m.profileId !== profileId));
}
/** Selects strictly non-paused, non-expired, relevant minimal learning memories to send to the AI provider. */
function selectActiveMemoriesForPrompt(params) {
	if (params.prefs.memoryPaused) return [];
	const now = params.now ?? Date.now();
	const limit = params.limit ?? 8;
	return params.memories.filter((m) => m.profileId === params.profileId && m.targetLang === params.targetLang && !m.paused && (m.expiresAt === null || m.expiresAt > now)).sort((a, b) => b.updatedAt - a.updatedAt).slice(0, limit).map((m) => ({
		category: m.category,
		origin: m.origin,
		content: m.content.slice(0, 180)
	}));
}
function getTutorSessions(profileId) {
	load();
	if (!profileId) return sessionsCache;
	return sessionsCache.filter((s) => s.profileId === profileId);
}
function useTutorSessions(profileId) {
	return (0, import_react.useSyncExternalStore)(subscribeTutor, () => {
		load();
		return sessionsCache;
	}, () => EMPTY_SESSIONS).filter((s) => s.profileId === profileId);
}
function createTutorSession(input) {
	load();
	const now = input.now ?? Date.now();
	const session = {
		id: `ts_${now}_${Math.random().toString(36).slice(2, 8)}`,
		profileId: input.profileId,
		targetLang: input.targetLang,
		nativeLang: input.nativeLang,
		level: input.level,
		mode: input.mode,
		...input.scenario ? { scenario: input.scenario } : {},
		...input.photoScene ? { photoScene: input.photoScene } : {},
		topic: (input.topic ?? "").trim().slice(0, 200),
		goal: (input.goal ?? "").trim().slice(0, 200),
		correctionPref: input.correctionPref,
		status: "active",
		messages: [],
		summary: null,
		startedAt: now,
		updatedAt: now,
		endedAt: null
	};
	commitSessions([session, ...sessionsCache]);
	return session;
}
function saveTutorSession(session) {
	load();
	const updated = {
		...session,
		messages: session.messages.slice(-60),
		updatedAt: Date.now()
	};
	commitSessions(sessionsCache.some((s) => s.id === updated.id && s.profileId === updated.profileId) ? sessionsCache.map((s) => s.id === updated.id && s.profileId === updated.profileId ? updated : s) : [updated, ...sessionsCache]);
	return updated;
}
function deleteTutorSession(profileId, sessionId) {
	load();
	commitSessions(sessionsCache.filter((s) => !(s.id === sessionId && s.profileId === profileId)));
}
function buildSummaryIdempotencyKey(session) {
	const lastMsgId = session.messages.at(-1)?.id ?? "empty";
	return `${session.id}:${session.messages.length}:${lastMsgId}`;
}
function mergeTutorMemories(local, cloud) {
	const map = /* @__PURE__ */ new Map();
	for (const item of [...cloud, ...local]) {
		const prev = map.get(item.id);
		if (!prev || item.updatedAt >= prev.updatedAt) map.set(item.id, item);
	}
	return pruneMemories([...map.values()]);
}
function mergeTutorSessions(local, cloud) {
	const map = /* @__PURE__ */ new Map();
	for (const s of [...cloud, ...local]) {
		const prev = map.get(s.id);
		if (!prev || s.updatedAt >= prev.updatedAt) map.set(s.id, s);
	}
	return pruneSessions([...map.values()]);
}
function replaceTutorState(memories, sessions) {
	load();
	commitMemories(memories);
	commitSessions(sessions);
}
function clearAllTutorData() {
	load();
	commitMemories([]);
	commitSessions([]);
	commitPrefs({});
}
createServerFn({ method: "POST" }).inputValidator((d) => tutorTurnInputSchema.parse(d)).handler(createSsrRpc("0a866fefccabeae1dbbbff5dd9ab29754869ca6c9332416763df5d59c567152d"));
var tutorSummarizeSession = createServerFn({ method: "POST" }).inputValidator((d) => object({
	profileId: string().trim().min(1).max(64).default("parent"),
	idempotencyKey: string().trim().min(4).max(160),
	learning: langSchema,
	native: langSchema,
	level: levelSchema,
	mode: modeSchema,
	topic: string().max(200).default(""),
	goal: string().max(200).default(""),
	messages: array(object({
		role: _enum(["user", "assistant"]),
		content: string().max(2500)
	})).min(1).max(40)
}).parse(d)).handler(createSsrRpc("1add28eb1cf9590dbf7790cc77ac191eab68c0960fd9bfb2dc3394cb8908fa63"));
/** Explicit user-triggered audio-to-text transcription for tutor replies. Audio is never retained and no pronunciation score is produced. */
var tutorTranscribeVoice = createServerFn({ method: "POST" }).inputValidator((d) => object({
	profileId: string().trim().min(1).max(64).default("parent"),
	audio: string().min(1).max(6e6).regex(/^[A-Za-z0-9+/=]+$/),
	mime: _enum([
		"audio/webm",
		"audio/webm;codecs=opus",
		"audio/mp4",
		"audio/ogg",
		"audio/ogg;codecs=opus"
	]),
	language: langSchema
}).parse(d)).handler(createSsrRpc("bb9ddcd0fbf60a31f700a144f2fe46b8cca8bdf220f61a2c3215092ab6cbb6b1"));
var cloudMemorySchema = object({
	id: string().trim().min(4).max(120),
	profileId: string().trim().min(1).max(64),
	category: memoryCategorySchema,
	origin: memoryOriginSchema,
	content: string().trim().min(1).max(240),
	reason: string().trim().min(1).max(240),
	targetLang: langSchema,
	paused: boolean(),
	createdAt: number().int().positive(),
	updatedAt: number().int().positive(),
	expiresAt: number().int().positive().nullable()
});
var cloudSessionSchema = object({
	id: string().trim().min(4).max(120),
	profileId: string().trim().min(1).max(64),
	targetLang: langSchema,
	nativeLang: langSchema,
	level: levelSchema,
	mode: modeSchema,
	topic: string().max(200),
	goal: string().max(200),
	correctionPref: correctionPrefSchema,
	status: _enum(["active", "completed"]),
	messages: array(unknown()).max(60),
	summary: unknown().nullable(),
	startedAt: number().int().positive(),
	updatedAt: number().int().positive(),
	endedAt: number().int().positive().nullable()
});
var syncTutorState = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	memories: array(cloudMemorySchema).max(50).default([]),
	sessions: array(cloudSessionSchema).max(15).default([])
}).parse(d)).handler(createSsrRpc("a0befcccc7893c34820af63147ab1e6dc229172e17dc25552c519740cfee72d7"));
var listCloudTutorState = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({ profileId: string().trim().min(1).max(64).optional() }).parse(d ?? {})).handler(createSsrRpc("4683c8048e7b198ffb88cad3357ce97b019c1ed9b4212215532fd24acf92a984"));
var deleteCloudTutorData = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	profileId: string().trim().min(1).max(64).optional(),
	memoryId: string().trim().min(4).max(120).optional(),
	sessionId: string().trim().min(4).max(120).optional()
}).parse(d ?? {})).handler(createSsrRpc("03f7d366834936b3b0d2f363d107b8ce0101ead23dba780ab633c8ccb6bcd152"));
var submitTutorFeedback = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	profileId: string().trim().min(1).max(64).default("parent"),
	sessionId: string().trim().min(1).max(120),
	messageId: string().trim().min(1).max(120),
	reason: _enum([
		"inaccurate_grammar",
		"wrong_translation",
		"too_complex",
		"unsafe_or_harmful",
		"other"
	]),
	details: string().trim().max(500).default("")
}).parse(d)).handler(createSsrRpc("196006420d317bd1257587fe2a07a1dd09588a12e3c18cac441c885f734ba47f"));
//#endregion
export { useTutorPrefs as A, submitTutorFeedback as C, updateTutorMemory as D, tutorTranscribeVoice as E, updateTutorPrefs as O, selectActiveMemoriesForPrompt as S, tutorSummarizeSession as T, listCloudTutorState as _, TUTOR_MODES as a, replaceTutorState as b, clearAllTutorData as c, deleteCloudTutorData as d, deleteTutorMemory as f, getTutorSessions as g, getTutorPrefs as h, MEMORY_ORIGIN_LABEL as i, useTutorSessions as j, useTutorMemories as k, clearTutorMemoriesForProfile as l, getTutorMemories as m, CORRECTION_PREF_LABEL as n, addTutorMemory as o, deleteTutorSession as p, MEMORY_CATEGORY_LABEL as r, buildSummaryIdempotencyKey as s, CORRECTION_CATEGORY_LABEL as t, createTutorSession as u, mergeTutorMemories as v, syncTutorState as w, saveTutorSession as x, mergeTutorSessions as y };
