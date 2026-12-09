import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-DXDAgtZ3.mjs";
import { H as sanitizeShareScope, O as enforcePassportShareScope, s as DEFAULT_SHARE_SCOPE, u as PASSPORT_RUBRIC_VERSION } from "./passport-Dc3nveY2.mjs";
import { a as boolean, c as number, d as string, i as array, l as object, r as _enum, s as literal } from "../_libs/tanstack__zod-adapter+zod.mjs";
import { t as createServerRpc } from "./createServerRpc-D228ng_7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/passport.functions-DzTN3HcZ.js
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
var loadCloudPassport_createServerFn_handler = createServerRpc({
	id: "1411c83666d2a1547dc2f34628b909b81cdcc392c7e79ba8064017f60996bb1e",
	name: "loadCloudPassport",
	filename: "src/lib/passport.functions.ts"
}, (opts) => loadCloudPassport.__executeServer(opts));
var loadCloudPassport = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({ profileId: string().trim().min(1).max(64).default("parent") }).parse(d ?? {})).handler(loadCloudPassport_createServerFn_handler, async ({ data, context }) => {
	const isParentProfile = data.profileId === "parent";
	const [passportRes, snapshotsRes, appealsRes, linksRes, reviewsRes, matchesRes] = await Promise.all([
		context.supabase.from("language_passports").select("*").eq("owner_id", context.userId).eq("profile_id", data.profileId).maybeSingle(),
		context.supabase.from("passport_evidence_snapshots").select("*").eq("owner_id", context.userId).eq("profile_id", data.profileId).order("occurred_at", { ascending: false }).limit(300),
		context.supabase.from("passport_appeals").select("*").eq("owner_id", context.userId).eq("profile_id", data.profileId).order("updated_at", { ascending: false }),
		context.supabase.from("passport_share_links").select("id,profile_id,token_prefix,label,scope,passcode_hash,expires_at,revoked_at,last_accessed_at,access_count,created_at").eq("owner_id", context.userId).eq("profile_id", data.profileId).order("created_at", { ascending: false }).limit(50),
		isParentProfile ? context.supabase.from("exchange_reviews").select("id,match_id,rating,badges,comment,created_at").eq("reviewee_id", context.userId).order("created_at", { ascending: false }).limit(20) : Promise.resolve({
			data: [],
			error: null
		}),
		isParentProfile ? context.supabase.from("exchange_profiles").select("target_language").eq("user_id", context.userId).maybeSingle() : Promise.resolve({
			data: null,
			error: null
		})
	]);
	if (passportRes.error || snapshotsRes.error || appealsRes.error || linksRes.error) throw new Error("პასპორტის ჩატვირთვა ვერ მოხერხდა");
	const row = passportRes.data;
	const settings = row ? {
		profileId: row.profile_id,
		displayName: row.display_name,
		avatarUrl: row.avatar_url,
		headline: row.headline,
		targetLanguages: row.target_languages || ["he"],
		selectedSampleIds: row.selected_sample_ids ?? [],
		nextGoals: row.next_goals ?? [],
		visibilityDefaults: sanitizeShareScope(row.visibility_defaults ?? DEFAULT_SHARE_SCOPE),
		updatedAt: Date.parse(row.updated_at) || Date.now()
	} : null;
	const snapshots = (snapshotsRes.data ?? []).map((s) => ({
		sourceKey: s.source_key,
		skill: s.skill,
		language: s.target_lang,
		category: s.category,
		claimOrigin: s.claim_origin,
		assistanceLevel: s.assistance_level,
		taskContext: s.task_context,
		date: Date.parse(s.occurred_at) || Date.now(),
		assessmentMethod: s.assessment_method,
		resultSummary: s.result_summary,
		score: s.score,
		passed: s.passed,
		confidence: s.confidence,
		limitations: s.limitations,
		rubricVersion: s.rubric_version,
		modelVersion: s.model_version,
		sourceRoute: s.source_route,
		sampleExcerpt: s.sample_excerpt,
		sampleEligible: Boolean(s.sample_excerpt)
	}));
	const appeals = (appealsRes.data ?? []).map((a) => ({
		id: a.id,
		profileId: a.profile_id,
		evidenceSourceKey: a.evidence_source_key,
		reason: a.reason,
		explanation: a.explanation,
		status: a.status,
		excludeFromSummary: a.exclude_from_summary,
		createdAt: Date.parse(a.created_at) || Date.now(),
		updatedAt: Date.parse(a.updated_at) || Date.now()
	}));
	const shareLinks = (linksRes.data ?? []).map((l) => ({
		id: l.id,
		profileId: l.profile_id,
		tokenPrefix: l.token_prefix,
		label: l.label,
		scope: sanitizeShareScope(l.scope),
		hasPasscode: Boolean(l.passcode_hash),
		expiresAt: l.expires_at,
		revokedAt: l.revoked_at,
		lastAccessedAt: l.last_accessed_at,
		accessCount: l.access_count,
		createdAt: l.created_at
	}));
	const linkIds = shareLinks.map((l) => l.id);
	const accessLogs = ((linkIds.length > 0 ? await context.supabase.from("passport_share_access_logs").select("id,share_link_id,outcome,viewer_hint,accessed_at").eq("owner_id", context.userId).in("share_link_id", linkIds).order("accessed_at", { ascending: false }).limit(50) : {
		data: [],
		error: null
	}).data ?? []).map((log) => ({
		id: log.id,
		shareLinkId: log.share_link_id,
		outcome: log.outcome,
		viewerHint: log.viewer_hint,
		accessedAt: log.accessed_at
	}));
	const fallbackLang = matchesRes.data?.target_language ?? "he";
	return {
		settings,
		snapshots,
		appeals,
		shareLinks,
		accessLogs,
		peerFeedback: isParentProfile ? (reviewsRes.data ?? []).map((rev) => ({
			id: rev.id,
			matchId: rev.match_id,
			targetLang: fallbackLang,
			rating: rev.rating,
			badges: rev.badges ?? [],
			...rev.comment ? { comment: rev.comment } : {},
			createdAt: Date.parse(rev.created_at) || Date.now()
		})) : []
	};
});
var saveCloudPassportProfile_createServerFn_handler = createServerRpc({
	id: "5fd31faef48afbf0c03c4cfddf3a9c26396fcd9f71df2b74a7489599a0b15a30",
	name: "saveCloudPassportProfile",
	filename: "src/lib/passport.functions.ts"
}, (opts) => saveCloudPassportProfile.__executeServer(opts));
var saveCloudPassportProfile = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => passportProfileSchema.parse(d)).handler(saveCloudPassportProfile_createServerFn_handler, async ({ data, context }) => {
	if ((await context.supabase.from("language_passports").upsert({
		owner_id: context.userId,
		profile_id: data.profileId,
		display_name: data.displayName,
		avatar_url: data.avatarUrl,
		headline: data.headline,
		target_languages: data.targetLanguages,
		selected_sample_ids: data.selectedSampleIds,
		next_goals: data.nextGoals,
		visibility_defaults: data.visibilityDefaults,
		methodology_version: "lv-passport-v1.0",
		cefr_mapping_note: "unvalidated_app_estimate",
		updated_at: (/* @__PURE__ */ new Date()).toISOString()
	}, { onConflict: "owner_id,profile_id" })).error) throw new Error("პასპორტის პროფილის შენახვა ვერ მოხერხდა");
	return { ok: true };
});
var syncPassportSnapshots_createServerFn_handler = createServerRpc({
	id: "1369a4e1ab9f7817b9567bc2ff1a3b49e3b1acb2910e69a44575b99345a83b43",
	name: "syncPassportSnapshots",
	filename: "src/lib/passport.functions.ts"
}, (opts) => syncPassportSnapshots.__executeServer(opts));
var syncPassportSnapshots = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	profileId: string().trim().min(1).max(64),
	items: array(evidenceItemSchema).min(1).max(150)
}).parse(d)).handler(syncPassportSnapshots_createServerFn_handler, async ({ data, context }) => {
	const rows = data.items.map((item) => ({
		owner_id: context.userId,
		profile_id: data.profileId,
		source_key: item.sourceKey,
		target_lang: item.language,
		skill: item.skill,
		category: item.category,
		claim_origin: item.claimOrigin,
		assistance_level: item.assistanceLevel,
		task_context: item.taskContext,
		assessment_method: item.assessmentMethod,
		result_summary: item.resultSummary,
		score: item.score,
		passed: item.passed,
		confidence: item.confidence,
		limitations: item.limitations,
		rubric_version: item.rubricVersion,
		model_version: item.modelVersion,
		source_route: item.sourceRoute,
		sample_excerpt: item.sampleExcerpt,
		occurred_at: new Date(item.date).toISOString(),
		snapshot_version: 1
	}));
	if ((await context.supabase.from("passport_evidence_snapshots").upsert(rows, {
		onConflict: "owner_id,profile_id,source_key,rubric_version",
		ignoreDuplicates: true
	})).error) throw new Error("მტკიცებულების ასლების შენახვა ვერ მოხერხდა");
	return { synced: rows.length };
});
var submitPassportAppeal_createServerFn_handler = createServerRpc({
	id: "cb75d0c226b26fc057cae97699649fdeb767e4893d19d28a40122552fc70847f",
	name: "submitPassportAppeal",
	filename: "src/lib/passport.functions.ts"
}, (opts) => submitPassportAppeal.__executeServer(opts));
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
}).parse(d)).handler(submitPassportAppeal_createServerFn_handler, async ({ data, context }) => {
	const status = data.excludeFromSummary ? "excluded_from_summary" : "submitted";
	if ((await context.supabase.from("passport_appeals").upsert({
		owner_id: context.userId,
		profile_id: data.profileId,
		evidence_source_key: data.evidenceSourceKey,
		reason: data.reason,
		explanation: data.explanation,
		status,
		exclude_from_summary: data.excludeFromSummary,
		updated_at: (/* @__PURE__ */ new Date()).toISOString()
	}, { onConflict: "owner_id,profile_id,evidence_source_key" })).error) throw new Error("აპელაციის გაგზავნა ვერ მოხერხდა");
	return {
		ok: true,
		status
	};
});
var deletePassportAppealCloud_createServerFn_handler = createServerRpc({
	id: "ae8840f4c7cfe3a77db9f24191c54758b914e3de573d10c63226ddaa0140156d",
	name: "deletePassportAppealCloud",
	filename: "src/lib/passport.functions.ts"
}, (opts) => deletePassportAppealCloud.__executeServer(opts));
var deletePassportAppealCloud = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	profileId: string().trim().min(1).max(64),
	evidenceSourceKey: string().trim().min(3).max(160)
}).parse(d)).handler(deletePassportAppealCloud_createServerFn_handler, async ({ data, context }) => {
	if ((await context.supabase.from("passport_appeals").delete().eq("owner_id", context.userId).eq("profile_id", data.profileId).eq("evidence_source_key", data.evidenceSourceKey)).error) throw new Error("აპელაციის გაუქმება ვერ მოხერხდა");
	return { ok: true };
});
var createPassportShareLink_createServerFn_handler = createServerRpc({
	id: "a56b84a4a79c19ae1a38187c0f98fd88c8ed75d5966f081e6cd445e5a4b570a3",
	name: "createPassportShareLink",
	filename: "src/lib/passport.functions.ts"
}, (opts) => createPassportShareLink.__executeServer(opts));
var createPassportShareLink = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	profileId: string().trim().min(1).max(64),
	label: string().trim().max(120).default(""),
	scope: shareScopeSchema,
	expiresInHours: number().int().min(1).max(4320),
	passcode: string().trim().min(4).max(64).optional().or(literal("")),
	snapshot: sharedPassportSnapshotSchema
}).parse(d)).handler(createPassportShareLink_createServerFn_handler, async ({ data, context }) => {
	const { generateShareToken, hashPasscode, shareRowToJsonSnapshot } = await import("./passport.server-CcwT7uj3.mjs").then((n) => n.n);
	const { token, tokenHash, tokenPrefix } = generateShareToken();
	const cleanPasscode = data.passcode?.trim() || "";
	const passcodeHash = cleanPasscode ? hashPasscode(cleanPasscode) : null;
	const expiresAt = new Date(Date.now() + data.expiresInHours * 36e5).toISOString();
	const cleanScope = sanitizeShareScope(data.scope);
	const snapshot = enforcePassportShareScope(data.snapshot, cleanScope);
	const { data: inserted, error } = await context.supabase.from("passport_share_links").insert({
		owner_id: context.userId,
		profile_id: data.profileId,
		token_hash: tokenHash,
		token_prefix: tokenPrefix,
		label: data.label,
		scope: cleanScope,
		passcode_hash: passcodeHash,
		snapshot_payload: shareRowToJsonSnapshot(snapshot),
		expires_at: expiresAt
	}).select("id,profile_id,token_prefix,label,scope,passcode_hash,expires_at,revoked_at,last_accessed_at,access_count,created_at").single();
	if (error || !inserted) throw new Error("გაზიარების ბმულის შექმნა ვერ მოხერხდა");
	return {
		shareToken: token,
		link: {
			id: inserted.id,
			profileId: inserted.profile_id,
			tokenPrefix: inserted.token_prefix,
			label: inserted.label,
			scope: cleanScope,
			hasPasscode: Boolean(inserted.passcode_hash),
			expiresAt: inserted.expires_at,
			revokedAt: inserted.revoked_at,
			lastAccessedAt: inserted.last_accessed_at,
			accessCount: inserted.access_count,
			createdAt: inserted.created_at
		}
	};
});
var revokePassportShareLink_createServerFn_handler = createServerRpc({
	id: "72278b6d0b645711c2f9485a55ba4aa4f945abbf779cd93373125c9233778694",
	name: "revokePassportShareLink",
	filename: "src/lib/passport.functions.ts"
}, (opts) => revokePassportShareLink.__executeServer(opts));
var revokePassportShareLink = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({ linkId: string().uuid() }).parse(d)).handler(revokePassportShareLink_createServerFn_handler, async ({ data, context }) => {
	const revokedAt = (/* @__PURE__ */ new Date()).toISOString();
	if ((await context.supabase.from("passport_share_links").update({ revoked_at: revokedAt }).eq("id", data.linkId).eq("owner_id", context.userId)).error) throw new Error("ბმულის გაუქმება ვერ მოხერხდა");
	return {
		ok: true,
		revokedAt
	};
});
var deleteCloudPassportData_createServerFn_handler = createServerRpc({
	id: "392c52a999d0c671a54aab243afe2ccc56fd269050c30347d10d49ced204cece",
	name: "deleteCloudPassportData",
	filename: "src/lib/passport.functions.ts"
}, (opts) => deleteCloudPassportData.__executeServer(opts));
var deleteCloudPassportData = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({ profileId: string().trim().min(1).max(64).optional() }).parse(d ?? {})).handler(deleteCloudPassportData_createServerFn_handler, async ({ data, context }) => {
	const runDelete = async (table) => {
		let q = context.supabase.from(table).delete().eq("owner_id", context.userId);
		if (data.profileId) q = q.eq("profile_id", data.profileId);
		return q;
	};
	if ((await Promise.all([
		runDelete("passport_share_links"),
		runDelete("passport_appeals"),
		runDelete("passport_evidence_snapshots"),
		runDelete("language_passports")
	])).some((r) => r.error)) throw new Error("პასპორტის ღრუბლოვანი მონაცემების წაშლა ვერ მოხერხდა");
	return { ok: true };
});
//#endregion
export { createPassportShareLink_createServerFn_handler, deleteCloudPassportData_createServerFn_handler, deletePassportAppealCloud_createServerFn_handler, loadCloudPassport_createServerFn_handler, revokePassportShareLink_createServerFn_handler, saveCloudPassportProfile_createServerFn_handler, submitPassportAppeal_createServerFn_handler, syncPassportSnapshots_createServerFn_handler };
