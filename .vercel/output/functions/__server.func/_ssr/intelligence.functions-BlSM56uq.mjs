import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-DXDAgtZ3.mjs";
import { t as createSsrRpc } from "./createSsrRpc-D4eTTQrz.mjs";
import { a as boolean, c as number, d as string, i as array, l as object, r as _enum, u as record } from "../_libs/tanstack__zod-adapter+zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/intelligence.functions-BlSM56uq.js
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
var syncLearningEvents = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({ events: array(learningEventSchema).min(1).max(200) }).parse(d)).handler(createSsrRpc("9e064c39d83ddc09ea79661efc786ca5a2938750ef097594040bcc0c85104c4c"));
var saveCloudIntelligencePrefs = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => prefsSchema.parse(d)).handler(createSsrRpc("191a54e0c703c085056adad2cef69e20078de1f02f45e3f9ac34ad806016957d"));
var listCloudIntelligence = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({ profileId: string().trim().min(1).max(64).optional() }).parse(d ?? {})).handler(createSsrRpc("cebc41a2fd182ddf51312b40e88ec54822f62ef116582c89cad71c14b90a7d2b"));
var deleteCloudIntelligence = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({ profileId: string().trim().min(1).max(64).optional() }).parse(d ?? {})).handler(createSsrRpc("8921652ec0dbe4c6306b9b58b7db5398ba1d7e579801376a2f024b145e6ee7b4"));
//#endregion
export { syncLearningEvents as i, listCloudIntelligence as n, saveCloudIntelligencePrefs as r, deleteCloudIntelligence as t };
