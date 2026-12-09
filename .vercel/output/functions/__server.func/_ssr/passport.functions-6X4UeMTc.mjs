import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-DXDAgtZ3.mjs";
import { u as PASSPORT_RUBRIC_VERSION } from "./passport-Dc3nveY2.mjs";
import { t as createSsrRpc } from "./createSsrRpc-D4eTTQrz.mjs";
import { a as boolean, c as number, d as string, i as array, l as object, r as _enum, s as literal } from "../_libs/tanstack__zod-adapter+zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/passport.functions-6X4UeMTc.js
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
var shareScopeSchema = object({
	targetLanguages: array(langSchema).min(1).max(3),
	includeSummary: boolean(),
	includeTimeline: boolean(),
	includeSamples: boolean(),
	includePeerFeedback: boolean(),
	includeSelfReport: boolean(),
	includeAppealsNote: boolean()
});
var avatarUrlSchema = string().trim().max(2048).refine((v) => /^https?:\/\//i.test(v) || /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/i.test(v), "Unsupported avatar URL format").nullable();
var passportProfileSchema = object({
	profileId: string().trim().min(1).max(64),
	displayName: string().trim().max(100),
	avatarUrl: avatarUrlSchema,
	headline: string().trim().max(180),
	targetLanguages: array(langSchema).min(1).max(3),
	selectedSampleIds: array(string().trim().min(1).max(160)).max(50),
	nextGoals: array(string().trim().min(1).max(160)).max(10),
	visibilityDefaults: shareScopeSchema
});
var evidenceItemSchema = object({
	sourceKey: string().trim().min(3).max(160),
	skill: skillSchema,
	language: langSchema,
	category: _enum([
		"reading_comprehension",
		"listening_comprehension",
		"writing_sample",
		"speaking_interaction",
		"vocabulary_context",
		"grammar_productive",
		"mission_outcome",
		"peer_feedback",
		"self_report"
	]),
	claimOrigin: _enum([
		"app_estimated",
		"self_reported",
		"peer_reviewed",
		"externally_verified"
	]),
	assistanceLevel: _enum([
		"independent",
		"hints",
		"ai_assisted",
		"peer_assisted"
	]),
	taskContext: string().trim().min(1).max(240),
	date: number().int().positive(),
	assessmentMethod: string().trim().min(1).max(180),
	resultSummary: string().trim().min(1).max(320),
	score: number().int().min(0).max(100).nullable(),
	passed: boolean().nullable(),
	confidence: _enum([
		"none",
		"low",
		"moderate",
		"high"
	]),
	limitations: string().trim().min(1).max(360),
	rubricVersion: string().trim().min(2).max(48).default(PASSPORT_RUBRIC_VERSION),
	modelVersion: string().trim().max(120).nullable(),
	sourceRoute: string().trim().max(120).nullable(),
	sampleExcerpt: string().trim().max(600).nullable(),
	sampleEligible: boolean().optional().default(false),
	completionOnly: boolean().optional()
});
var skillEstimateSchema = object({
	skill: skillSchema,
	band: _enum([
		"insufficient_evidence",
		"foundational",
		"developing",
		"functional",
		"proficient"
	]),
	confidence: _enum([
		"none",
		"low",
		"moderate",
		"high"
	]),
	scoreEstimate: number().min(0).max(100).nullable(),
	evidenceCount: number().int().min(0),
	substantiveCount: number().int().min(0),
	evidenceTypes: array(_enum([
		"exposure",
		"attempt",
		"delayed_recall",
		"transfer",
		"completion",
		"self_report"
	])),
	sources: array(string().trim().max(40)),
	lastAssessedAt: number().nullable(),
	trend: _enum([
		"improving",
		"steady",
		"declining",
		"insufficient"
	]),
	strengths: array(string().max(240)).max(12),
	gaps: array(string().max(240)).max(12),
	whyChanged: object({
		key: string().max(80),
		delta: number(),
		sampleCount: number().int().min(0)
	}),
	nextActivityId: string().max(80),
	unavailableReason: _enum(["no_acoustic_analysis"]).optional(),
	historicalOnly: boolean().optional()
});
var languageCapabilitySectionSchema = object({
	language: langSchema,
	skills: array(skillEstimateSchema).max(12),
	composite: object({
		available: boolean(),
		band: _enum([
			"foundational",
			"developing",
			"functional",
			"proficient"
		]).nullable(),
		score: number().min(0).max(100).nullable(),
		averageConfidence: _enum([
			"none",
			"low",
			"moderate",
			"high"
		]),
		assessedSkillCount: number().int().min(0),
		totalSkillCount: number().int().min(0)
	}),
	evidenceCount: number().int().min(0),
	substantiveCount: number().int().min(0),
	strengths: array(string().max(240)).max(12),
	nextGoals: array(skillSchema).max(8),
	lastAssessedAt: number().nullable()
});
var sharedPassportSnapshotSchema = object({
	schemaVersion: literal("lv-shared-passport-v1"),
	isOfficialCertificate: boolean().optional(),
	portfolioType: string().optional(),
	methodologyVersion: string().max(48),
	rubricVersion: string().max(48),
	generatedAt: number().int().positive(),
	lastUpdatedAt: number().int().nullable(),
	learner: object({
		displayName: string().trim().max(100),
		avatarUrl: avatarUrlSchema,
		headline: string().trim().max(180)
	}),
	scope: shareScopeSchema,
	selfReported: object({
		level: _enum([
			"beginner",
			"elementary",
			"intermediate",
			"advanced"
		]).nullable(),
		updatedAt: number().nullable(),
		origin: literal("self_reported")
	}).nullable(),
	languageSections: array(languageCapabilitySectionSchema).max(3),
	evidenceTimeline: array(evidenceItemSchema).max(60),
	selectedSamples: array(evidenceItemSchema).max(50),
	peerFeedback: array(evidenceItemSchema).max(20),
	externallyVerified: array(evidenceItemSchema).max(0).optional(),
	userGoals: array(string().trim().max(160)).max(10),
	excludedAppealsCount: number().int().min(0).max(500),
	methodologyNotice: string().max(600),
	evidenceSourceKeys: array(string().max(160)).max(200).optional(),
	snapshotDigest: string().max(80).optional()
});
var loadCloudPassport = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({ profileId: string().trim().min(1).max(64).default("parent") }).parse(d ?? {})).handler(createSsrRpc("1411c83666d2a1547dc2f34628b909b81cdcc392c7e79ba8064017f60996bb1e"));
var saveCloudPassportProfile = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => passportProfileSchema.parse(d)).handler(createSsrRpc("5fd31faef48afbf0c03c4cfddf3a9c26396fcd9f71df2b74a7489599a0b15a30"));
var syncPassportSnapshots = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	profileId: string().trim().min(1).max(64),
	items: array(evidenceItemSchema).min(1).max(150)
}).parse(d)).handler(createSsrRpc("1369a4e1ab9f7817b9567bc2ff1a3b49e3b1acb2910e69a44575b99345a83b43"));
var submitPassportAppeal = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	profileId: string().trim().min(1).max(64),
	evidenceSourceKey: string().trim().min(3).max(160),
	reason: _enum([
		"inaccurate_score",
		"wrong_language",
		"technical_glitch",
		"unfair_assistance_flag",
		"other"
	]),
	explanation: string().trim().min(5).max(1e3),
	excludeFromSummary: boolean().default(true)
}).parse(d)).handler(createSsrRpc("cb75d0c226b26fc057cae97699649fdeb767e4893d19d28a40122552fc70847f"));
var deletePassportAppealCloud = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	profileId: string().trim().min(1).max(64),
	evidenceSourceKey: string().trim().min(3).max(160)
}).parse(d)).handler(createSsrRpc("ae8840f4c7cfe3a77db9f24191c54758b914e3de573d10c63226ddaa0140156d"));
var createPassportShareLink = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	profileId: string().trim().min(1).max(64),
	label: string().trim().max(120).default(""),
	scope: shareScopeSchema,
	expiresInHours: number().int().min(1).max(4320),
	passcode: string().trim().min(4).max(64).optional().or(literal("")),
	snapshot: sharedPassportSnapshotSchema
}).parse(d)).handler(createSsrRpc("a56b84a4a79c19ae1a38187c0f98fd88c8ed75d5966f081e6cd445e5a4b570a3"));
var revokePassportShareLink = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({ linkId: string().uuid() }).parse(d)).handler(createSsrRpc("72278b6d0b645711c2f9485a55ba4aa4f945abbf779cd93373125c9233778694"));
var deleteCloudPassportData = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({ profileId: string().trim().min(1).max(64).optional() }).parse(d ?? {})).handler(createSsrRpc("392c52a999d0c671a54aab243afe2ccc56fd269050c30347d10d49ced204cece"));
//#endregion
export { revokePassportShareLink as a, syncPassportSnapshots as c, loadCloudPassport as i, deleteCloudPassportData as n, saveCloudPassportProfile as o, deletePassportAppealCloud as r, submitPassportAppeal as s, createPassportShareLink as t };
