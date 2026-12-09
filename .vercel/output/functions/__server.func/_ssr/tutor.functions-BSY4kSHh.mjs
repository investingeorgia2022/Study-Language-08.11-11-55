import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { n as getRequest } from "./request-response-C5A7Wdd9.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-DXDAgtZ3.mjs";
import { a as boolean, c as number, d as string, f as unknown, i as array, l as object, r as _enum } from "../_libs/tanstack__zod-adapter+zod.mjs";
import { t as createServerRpc } from "./createServerRpc-D228ng_7.mjs";
import { i as transcribeClip } from "./learning.server-CwnaknYI.mjs";
import { a as runTutorTurn, i as runTutorSummary, n as checkTutorQuotaAsync, r as resolveServerAuthAndBucket } from "./tutor.server-DmaZlEqJ.mjs";
import { a as memoryOriginSchema, i as memoryCategorySchema, n as langSchema, o as modeSchema, r as levelSchema, s as tutorTurnInputSchema, t as correctionPrefSchema } from "./tutor-schemas-rhei6XP8.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/tutor.functions-BSY4kSHh.js
async function resolveVerifiedBucket(profileId) {
	let req;
	try {
		req = getRequest();
	} catch {
		req = void 0;
	}
	return resolveServerAuthAndBucket(req, profileId);
}
var tutorConverse_createServerFn_handler = createServerRpc({
	id: "0a866fefccabeae1dbbbff5dd9ab29754869ca6c9332416763df5d59c567152d",
	name: "tutorConverse",
	filename: "src/lib/tutor.functions.ts"
}, (opts) => tutorConverse.__executeServer(opts));
var tutorConverse = createServerFn({ method: "POST" }).inputValidator((d) => tutorTurnInputSchema.parse(d)).handler(tutorConverse_createServerFn_handler, async ({ data }) => {
	const authBucket = await resolveVerifiedBucket(data.profileId);
	if (!authBucket.ok) return {
		ok: false,
		error: "unauthorized"
	};
	return runTutorTurn({
		learning: data.learning,
		native: data.native,
		level: data.level,
		mode: data.mode,
		...data.scenario ? { scenario: data.scenario } : {},
		...data.photoScene ? { photoScene: data.photoScene } : {},
		...data.topic ? { topic: data.topic } : {},
		...data.goal ? { goal: data.goal } : {},
		correctionPref: data.correctionPref,
		hintsEnabled: data.hintsEnabled,
		nativeExplanations: data.nativeExplanations,
		childSafe: data.childSafe,
		...data.demonstratedLevelNote ? { demonstratedLevelNote: data.demonstratedLevelNote } : {},
		memories: data.memories,
		messages: data.messages
	}, authBucket.bucketKey, data.idempotencyKey);
});
var tutorSummarizeSession_createServerFn_handler = createServerRpc({
	id: "1add28eb1cf9590dbf7790cc77ac191eab68c0960fd9bfb2dc3394cb8908fa63",
	name: "tutorSummarizeSession",
	filename: "src/lib/tutor.functions.ts"
}, (opts) => tutorSummarizeSession.__executeServer(opts));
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
}).parse(d)).handler(tutorSummarizeSession_createServerFn_handler, async ({ data }) => {
	const authBucket = await resolveVerifiedBucket(data.profileId);
	if (!authBucket.ok) return {
		ok: false,
		error: "unauthorized"
	};
	return runTutorSummary({
		idempotencyKey: data.idempotencyKey,
		bucketKey: authBucket.bucketKey,
		learning: data.learning,
		native: data.native,
		level: data.level,
		mode: data.mode,
		topic: data.topic,
		goal: data.goal,
		messages: data.messages
	});
});
var tutorTranscribeVoice_createServerFn_handler = createServerRpc({
	id: "bb9ddcd0fbf60a31f700a144f2fe46b8cca8bdf220f61a2c3215092ab6cbb6b1",
	name: "tutorTranscribeVoice",
	filename: "src/lib/tutor.functions.ts"
}, (opts) => tutorTranscribeVoice.__executeServer(opts));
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
}).parse(d)).handler(tutorTranscribeVoice_createServerFn_handler, async ({ data }) => {
	const authBucket = await resolveVerifiedBucket(data.profileId);
	if (!authBucket.ok) return {
		transcript: "",
		error: "unauthorized"
	};
	const quota = await checkTutorQuotaAsync(authBucket.bucketKey, "transcribe");
	if (!quota.ok) return {
		transcript: "",
		error: quota.error
	};
	return transcribeClip(data.audio, data.mime, data.language);
});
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
var syncTutorState_createServerFn_handler = createServerRpc({
	id: "a0befcccc7893c34820af63147ab1e6dc229172e17dc25552c519740cfee72d7",
	name: "syncTutorState",
	filename: "src/lib/tutor.functions.ts"
}, (opts) => syncTutorState.__executeServer(opts));
var syncTutorState = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	memories: array(cloudMemorySchema).max(50).default([]),
	sessions: array(cloudSessionSchema).max(15).default([])
}).parse(d)).handler(syncTutorState_createServerFn_handler, async ({ data, context }) => {
	if (data.memories.length > 0) {
		const memRows = data.memories.map((m) => ({
			owner_id: context.userId,
			profile_id: m.profileId,
			client_memory_id: m.id,
			category: m.category,
			origin: m.origin,
			content: m.content,
			reason: m.reason,
			target_lang: m.targetLang,
			paused: m.paused,
			expires_at: m.expiresAt ? new Date(m.expiresAt).toISOString() : null,
			created_at: new Date(m.createdAt).toISOString(),
			updated_at: new Date(m.updatedAt).toISOString()
		}));
		if ((await context.supabase.from("tutor_memories").upsert(memRows, { onConflict: "owner_id,client_memory_id" })).error) throw new Error("მეხსიერების სინქრონიზაცია ვერ მოხერხდა");
	}
	if (data.sessions.length > 0) {
		const sessRows = data.sessions.map((s) => {
			const sumObj = s.summary && typeof s.summary === "object" ? s.summary : null;
			return {
				owner_id: context.userId,
				profile_id: s.profileId,
				client_session_id: s.id,
				target_lang: s.targetLang,
				native_lang: s.nativeLang,
				level: s.level,
				mode: s.mode,
				topic: s.topic,
				goal: s.goal,
				correction_pref: s.correctionPref,
				status: s.status,
				messages: s.messages,
				summary_payload: s.summary ?? null,
				summary_idempotency_key: typeof sumObj?.idempotencyKey === "string" ? sumObj.idempotencyKey.slice(0, 160) : null,
				started_at: new Date(s.startedAt).toISOString(),
				ended_at: s.endedAt ? new Date(s.endedAt).toISOString() : null,
				updated_at: new Date(s.updatedAt).toISOString()
			};
		});
		if ((await context.supabase.from("tutor_sessions").upsert(sessRows, { onConflict: "owner_id,client_session_id" })).error) throw new Error("სესიების სინქრონიზაცია ვერ მოხერხდა");
	}
	return { ok: true };
});
var listCloudTutorState_createServerFn_handler = createServerRpc({
	id: "4683c8048e7b198ffb88cad3357ce97b019c1ed9b4212215532fd24acf92a984",
	name: "listCloudTutorState",
	filename: "src/lib/tutor.functions.ts"
}, (opts) => listCloudTutorState.__executeServer(opts));
var listCloudTutorState = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({ profileId: string().trim().min(1).max(64).optional() }).parse(d ?? {})).handler(listCloudTutorState_createServerFn_handler, async ({ data, context }) => {
	let mQuery = context.supabase.from("tutor_memories").select("*").eq("owner_id", context.userId).order("updated_at", { ascending: false }).limit(50);
	let sQuery = context.supabase.from("tutor_sessions").select("*").eq("owner_id", context.userId).order("updated_at", { ascending: false }).limit(15);
	if (data.profileId) {
		mQuery = mQuery.eq("profile_id", data.profileId);
		sQuery = sQuery.eq("profile_id", data.profileId);
	}
	const [mRes, sRes] = await Promise.all([mQuery, sQuery]);
	if (mRes.error || sRes.error) throw new Error("მონაცემების ჩატვირთვა ვერ მოხერხდა");
	return {
		memories: (mRes.data ?? []).map((row) => ({
			id: row.client_memory_id,
			profileId: row.profile_id,
			category: row.category,
			origin: row.origin,
			content: row.content,
			reason: row.reason,
			targetLang: row.target_lang,
			paused: row.paused,
			createdAt: Date.parse(row.created_at) || Date.now(),
			updatedAt: Date.parse(row.updated_at) || Date.now(),
			expiresAt: row.expires_at ? Date.parse(row.expires_at) : null
		})),
		sessions: (sRes.data ?? []).map((row) => ({
			id: row.client_session_id,
			profileId: row.profile_id,
			targetLang: row.target_lang,
			nativeLang: row.native_lang,
			level: row.level,
			mode: row.mode,
			topic: row.topic,
			goal: row.goal,
			correctionPref: row.correction_pref,
			status: row.status === "completed" ? "completed" : "active",
			messages: Array.isArray(row.messages) ? row.messages : [],
			summary: row.summary_payload && typeof row.summary_payload === "object" ? row.summary_payload : null,
			startedAt: Date.parse(row.started_at) || Date.now(),
			updatedAt: Date.parse(row.updated_at) || Date.now(),
			endedAt: row.ended_at ? Date.parse(row.ended_at) : null
		}))
	};
});
var deleteCloudTutorData_createServerFn_handler = createServerRpc({
	id: "03f7d366834936b3b0d2f363d107b8ce0101ead23dba780ab633c8ccb6bcd152",
	name: "deleteCloudTutorData",
	filename: "src/lib/tutor.functions.ts"
}, (opts) => deleteCloudTutorData.__executeServer(opts));
var deleteCloudTutorData = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	profileId: string().trim().min(1).max(64).optional(),
	memoryId: string().trim().min(4).max(120).optional(),
	sessionId: string().trim().min(4).max(120).optional()
}).parse(d ?? {})).handler(deleteCloudTutorData_createServerFn_handler, async ({ data, context }) => {
	if (data.memoryId) {
		if ((await context.supabase.from("tutor_memories").delete().eq("owner_id", context.userId).eq("client_memory_id", data.memoryId)).error) throw new Error("წაშლა ვერ მოხერხდა");
		return { ok: true };
	}
	if (data.sessionId) {
		if ((await context.supabase.from("tutor_sessions").delete().eq("owner_id", context.userId).eq("client_session_id", data.sessionId)).error) throw new Error("წაშლა ვერ მოხერხდა");
		return { ok: true };
	}
	let mDel = context.supabase.from("tutor_memories").delete().eq("owner_id", context.userId);
	let sDel = context.supabase.from("tutor_sessions").delete().eq("owner_id", context.userId);
	if (data.profileId) {
		mDel = mDel.eq("profile_id", data.profileId);
		sDel = sDel.eq("profile_id", data.profileId);
	}
	const [r1, r2] = await Promise.all([mDel, sDel]);
	if (r1.error || r2.error) throw new Error("წაშლა ვერ მოხერხდა");
	return { ok: true };
});
var submitTutorFeedback_createServerFn_handler = createServerRpc({
	id: "196006420d317bd1257587fe2a07a1dd09588a12e3c18cac441c885f734ba47f",
	name: "submitTutorFeedback",
	filename: "src/lib/tutor.functions.ts"
}, (opts) => submitTutorFeedback.__executeServer(opts));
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
}).parse(d)).handler(submitTutorFeedback_createServerFn_handler, async ({ data, context }) => {
	if ((await context.supabase.from("tutor_feedback").insert({
		owner_id: context.userId,
		profile_id: data.profileId,
		session_id: data.sessionId,
		message_id: data.messageId,
		reason: data.reason,
		details: data.details
	})).error) throw new Error("უკუკავშირის გაგზავნა ვერ მოხერხდა");
	return { ok: true };
});
//#endregion
export { deleteCloudTutorData_createServerFn_handler, listCloudTutorState_createServerFn_handler, submitTutorFeedback_createServerFn_handler, syncTutorState_createServerFn_handler, tutorConverse_createServerFn_handler, tutorSummarizeSession_createServerFn_handler, tutorTranscribeVoice_createServerFn_handler };
