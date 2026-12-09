import { a as boolean, d as string, i as array, l as object, r as _enum } from "../_libs/tanstack__zod-adapter+zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/tutor-schemas-rhei6XP8.js
var langSchema = _enum([
	"he",
	"en",
	"ka"
]);
var levelSchema = _enum([
	"A1",
	"A2",
	"B1",
	"B2",
	"C1",
	"C2"
]);
var modeSchema = _enum([
	"free_conversation",
	"guided",
	"roleplay",
	"vocabulary",
	"grammar",
	"exam_prep"
]);
var scenarioSchema = _enum([
	"cafe",
	"market",
	"directions",
	"doctor",
	"travel",
	"work",
	"interview",
	"study"
]);
var correctionPrefSchema = _enum([
	"immediate",
	"after_response",
	"on_request"
]);
var memoryCategorySchema = _enum([
	"goal",
	"topic",
	"vocab_pattern",
	"grammar_pattern",
	"session_note"
]);
var memoryOriginSchema = _enum([
	"user_profile",
	"explicit_saved",
	"inferred_observation"
]);
var tutorTurnInputSchema = object({
	profileId: string().trim().min(1).max(64).default("parent"),
	idempotencyKey: string().trim().min(4).max(160).optional(),
	learning: langSchema,
	native: langSchema,
	level: levelSchema,
	mode: modeSchema,
	scenario: scenarioSchema.optional(),
	photoScene: string().max(1500).optional(),
	topic: string().max(200).optional(),
	goal: string().max(200).optional(),
	correctionPref: correctionPrefSchema.default("after_response"),
	hintsEnabled: boolean().default(true),
	nativeExplanations: boolean().default(true),
	childSafe: boolean().default(false),
	demonstratedLevelNote: string().max(160).optional(),
	memories: array(object({
		category: memoryCategorySchema,
		origin: memoryOriginSchema,
		content: string().min(1).max(240)
	})).max(8).default([]),
	messages: array(object({
		role: _enum(["user", "assistant"]),
		content: string().max(2500)
	})).max(25)
});
//#endregion
export { memoryOriginSchema as a, memoryCategorySchema as i, langSchema as n, modeSchema as o, levelSchema as r, tutorTurnInputSchema as s, correctionPrefSchema as t };
