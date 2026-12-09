import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-DXDAgtZ3.mjs";
import { a as boolean, c as number, d as string, i as array, l as object, r as _enum, u as record } from "../_libs/tanstack__zod-adapter+zod.mjs";
import { t as createServerRpc } from "./createServerRpc-D228ng_7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/intelligence.functions-BRvYFBpA.js
var langSchema = _enum([
	"he",
	"en",
	"ka"
]);
var skillSchema = _enum([
	"vocabulary",
	"grammar",
	"reading",
	"listening",
	"writing",
	"speaking",
	"pronunciation",
	"pragmatic"
]);
var eventKindSchema = _enum([
	"exposure",
	"completion",
	"attempt",
	"delayed_recall",
	"transfer",
	"self_report"
]);
var sourceSchema = _enum([
	"vocab_sm2",
	"practice",
	"reader",
	"life_lesson",
	"write",
	"coach",
	"walk",
	"teacher",
	"exchange",
	"roots",
	"alphabet",
	"missions",
	"self_report"
]);
var conditionsSchema = object({
	hintUsed: boolean().optional(),
	retries: number().int().min(0).max(50).optional(),
	durationMs: number().int().min(0).max(36e5).optional(),
	difficulty: _enum([
		"A1",
		"A2",
		"B1",
		"B2",
		"C1",
		"C2",
		"basic",
		"intermediate",
		"advanced"
	]).optional(),
	aiAssisted: boolean().optional(),
	mode: _enum([
		"recognition",
		"recall",
		"cloze",
		"scramble",
		"typing",
		"reading",
		"listening",
		"conversation",
		"writing",
		"tracing"
	]).optional(),
	confidenceRated: _enum([
		"low",
		"medium",
		"high"
	]).optional(),
	delayDays: number().min(0).max(3650).optional(),
	novelContext: boolean().optional(),
	transcriptOnly: boolean().optional()
}).strict();
var learningEventSchema = object({
	id: string().trim().min(4).max(120),
	profileId: string().trim().min(1).max(64),
	targetLang: langSchema,
	timestamp: number().int().positive(),
	skill: skillSchema,
	eventKind: eventKindSchema,
	source: sourceSchema,
	score: number().int().min(0).max(100).nullable(),
	passed: boolean().nullable(),
	itemId: string().trim().max(240).optional(),
	conditions: conditionsSchema,
	summary: string().trim().max(280).optional()
});
var prefsSchema = object({
	profileId: string().trim().min(1).max(64),
	selfReportedLevel: _enum([
		"unset",
		"beginner",
		"elementary",
		"intermediate",
		"advanced"
	]),
	selfReportedUpdatedAt: number().int().positive().nullable(),
	learningGoal: _enum([
		"general",
		"everyday_life",
		"reading_texts",
		"conversation",
		"heritage_study"
	]),
	availableMinutes: number().int().min(5).max(180),
	focusSkills: array(skillSchema).max(8),
	dismissedRecs: array(string().trim().min(1).max(64)).max(20),
	snoozedRecs: record(string().trim().min(1).max(64), number().int().positive()),
	preferNoAudio: boolean(),
	preferNoMic: boolean()
});
var syncLearningEvents_createServerFn_handler = createServerRpc({
	id: "9e064c39d83ddc09ea79661efc786ca5a2938750ef097594040bcc0c85104c4c",
	name: "syncLearningEvents",
	filename: "src/lib/intelligence.functions.ts"
}, (opts) => syncLearningEvents.__executeServer(opts));
var syncLearningEvents = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({ events: array(learningEventSchema).min(1).max(200) }).parse(d)).handler(syncLearningEvents_createServerFn_handler, async ({ data, context }) => {
	const rows = data.events.map((ev) => ({
		owner_id: context.userId,
		profile_id: ev.profileId,
		client_event_id: ev.id,
		target_lang: ev.targetLang,
		skill: ev.skill,
		event_kind: ev.eventKind,
		source: ev.source,
		score: ev.score,
		passed: ev.passed,
		item_id: ev.itemId ?? null,
		conditions: ev.conditions,
		summary: ev.summary ?? null,
		occurred_at: new Date(ev.timestamp).toISOString()
	}));
	if ((await context.supabase.from("learning_events").upsert(rows, {
		onConflict: "owner_id,client_event_id",
		ignoreDuplicates: true
	})).error) throw new Error("მოვლენების სინქრონიზაცია ვერ მოხერხდა");
	return { synced: rows.length };
});
var saveCloudIntelligencePrefs_createServerFn_handler = createServerRpc({
	id: "191a54e0c703c085056adad2cef69e20078de1f02f45e3f9ac34ad806016957d",
	name: "saveCloudIntelligencePrefs",
	filename: "src/lib/intelligence.functions.ts"
}, (opts) => saveCloudIntelligencePrefs.__executeServer(opts));
var saveCloudIntelligencePrefs = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => prefsSchema.parse(d)).handler(saveCloudIntelligencePrefs_createServerFn_handler, async ({ data, context }) => {
	if ((await context.supabase.from("learner_intelligence_profiles").upsert({
		owner_id: context.userId,
		profile_id: data.profileId,
		self_reported_level: data.selfReportedLevel,
		self_reported_updated_at: data.selfReportedUpdatedAt ? new Date(data.selfReportedUpdatedAt).toISOString() : null,
		learning_goal: data.learningGoal,
		available_minutes: data.availableMinutes,
		focus_skills: data.focusSkills,
		dismissed_recs: data.dismissedRecs,
		snoozed_recs: data.snoozedRecs,
		accessibility_prefs: {
			preferNoAudio: data.preferNoAudio,
			preferNoMic: data.preferNoMic
		},
		updated_at: (/* @__PURE__ */ new Date()).toISOString()
	}, { onConflict: "owner_id,profile_id" })).error) throw new Error("პროფილის პარამეტრების შენახვა ვერ მოხერხდა");
	return { ok: true };
});
var listCloudIntelligence_createServerFn_handler = createServerRpc({
	id: "cebc41a2fd182ddf51312b40e88ec54822f62ef116582c89cad71c14b90a7d2b",
	name: "listCloudIntelligence",
	filename: "src/lib/intelligence.functions.ts"
}, (opts) => listCloudIntelligence.__executeServer(opts));
var listCloudIntelligence = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({ profileId: string().trim().min(1).max(64).optional() }).parse(d ?? {})).handler(listCloudIntelligence_createServerFn_handler, async ({ data, context }) => {
	let evQuery = context.supabase.from("learning_events").select("*").eq("owner_id", context.userId).order("occurred_at", { ascending: false }).limit(500);
	let prefQuery = context.supabase.from("learner_intelligence_profiles").select("*").eq("owner_id", context.userId);
	if (data.profileId) {
		evQuery = evQuery.eq("profile_id", data.profileId);
		prefQuery = prefQuery.eq("profile_id", data.profileId);
	}
	const [evRes, prefRes] = await Promise.all([evQuery, prefQuery]);
	if (evRes.error || prefRes.error) throw new Error("ანალიტიკის ჩატვირთვა ვერ მოხერხდა");
	const events = (evRes.data ?? []).map((row) => ({
		id: row.client_event_id,
		profileId: row.profile_id,
		targetLang: row.target_lang,
		timestamp: Date.parse(row.occurred_at) || Date.now(),
		skill: row.skill,
		eventKind: row.event_kind,
		source: row.source,
		score: row.score,
		passed: row.passed,
		...row.item_id ? { itemId: row.item_id } : {},
		conditions: row.conditions && typeof row.conditions === "object" ? row.conditions : {},
		...row.summary ? { summary: row.summary } : {}
	}));
	const prefs = {};
	for (const row of prefRes.data ?? []) {
		const acc = row.accessibility_prefs && typeof row.accessibility_prefs === "object" ? row.accessibility_prefs : {};
		prefs[row.profile_id] = {
			profileId: row.profile_id,
			selfReportedLevel: row.self_reported_level,
			selfReportedUpdatedAt: row.self_reported_updated_at ? Date.parse(row.self_reported_updated_at) : null,
			learningGoal: row.learning_goal,
			availableMinutes: row.available_minutes,
			focusSkills: row.focus_skills,
			dismissedRecs: row.dismissed_recs,
			snoozedRecs: row.snoozed_recs && typeof row.snoozed_recs === "object" ? row.snoozed_recs : {},
			preferNoAudio: Boolean(acc["preferNoAudio"]),
			preferNoMic: Boolean(acc["preferNoMic"])
		};
	}
	return {
		events,
		prefs
	};
});
var deleteCloudIntelligence_createServerFn_handler = createServerRpc({
	id: "8921652ec0dbe4c6306b9b58b7db5398ba1d7e579801376a2f024b145e6ee7b4",
	name: "deleteCloudIntelligence",
	filename: "src/lib/intelligence.functions.ts"
}, (opts) => deleteCloudIntelligence.__executeServer(opts));
var deleteCloudIntelligence = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({ profileId: string().trim().min(1).max(64).optional() }).parse(d ?? {})).handler(deleteCloudIntelligence_createServerFn_handler, async ({ data, context }) => {
	let evDel = context.supabase.from("learning_events").delete().eq("owner_id", context.userId);
	let prefDel = context.supabase.from("learner_intelligence_profiles").delete().eq("owner_id", context.userId);
	if (data.profileId) {
		evDel = evDel.eq("profile_id", data.profileId);
		prefDel = prefDel.eq("profile_id", data.profileId);
	}
	const [r1, r2] = await Promise.all([evDel, prefDel]);
	if (r1.error || r2.error) throw new Error("ანალიტიკის წაშლა ვერ მოხერხდა");
	return { ok: true };
});
//#endregion
export { deleteCloudIntelligence_createServerFn_handler, listCloudIntelligence_createServerFn_handler, saveCloudIntelligencePrefs_createServerFn_handler, syncLearningEvents_createServerFn_handler };
