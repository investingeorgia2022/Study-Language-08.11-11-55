import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-DXDAgtZ3.mjs";
import { c as evaluateSessionAiConsent, o as computeObjectiveObservations, u as moderateExchangeText } from "./exchange-loop-Dycs8fhf.mjs";
import { d as string, i as array, l as object, r as _enum } from "../_libs/tanstack__zod-adapter+zod.mjs";
import { t as createServerRpc } from "./createServerRpc-D228ng_7.mjs";
import { c as parseJson, f as runGemini, p as runStructured } from "./ai.server-D5ibg4gW.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/exchange.functions-Cizqewop.js
var NAMES = {
	ka: "Georgian",
	en: "English",
	he: "Hebrew"
};
async function exchangeTopicAi(a, b, interests) {
	const r = await runGemini([{
		role: "system",
		content: `You suggest one friendly conversation starter for two language-exchange partners (they may be children, keep it safe and age-appropriate). Base it on their shared interests: ${interests.join(", ") || "everyday life"}. Write one short open question. Respond ONLY with JSON {"a":"<the question in ${NAMES[a]}>","b":"<the same question in ${NAMES[b]}>"}.`
	}, {
		role: "user",
		content: "Give us a topic."
	}], true);
	const j = r.error ? null : parseJson(r.text);
	if (!j?.a || !j?.b) return {
		a: "",
		b: "",
		error: r.error ?? "unavailable"
	};
	return {
		a: j.a,
		b: j.b,
		error: null
	};
}
/** Whole-sentence translation for a chat message; labelled as AI in the UI. */
async function translateMessageAi(text, target, signal) {
	const r = await runGemini([{
		role: "system",
		content: `Translate the user's chat message into ${NAMES[target]}. Keep meaning and tone. If you cannot translate it, return an empty string. Respond ONLY with JSON {"t":"<translation>"}.`
	}, {
		role: "user",
		content: text
	}], true, signal ? { signal } : void 0);
	const j = r.error ? null : parseJson(r.text);
	return j?.t ? {
		text: j.t,
		error: null
	} : {
		text: "",
		error: r.error ?? "unavailable"
	};
}
var obj = (properties) => ({
	type: "object",
	properties,
	required: Object.keys(properties),
	additionalProperties: false
});
var str = { type: "string" };
/** How a native speaker would phrase the learner's draft, before it is sent. */
async function polishMessageAi(text, native) {
	const r = await runStructured("polish", obj({
		polished: str,
		note: str,
		changed: { type: "boolean" }
	}), `A language learner wrote a chat message to a language-exchange partner. Keep the language the message is written in and its meaning and tone.
"polished": how a friendly native speaker would naturally write the same message. "changed": false when the draft is already natural and correct (then "polished" equals the draft). "note": one short sentence in ${NAMES[native]} explaining the most important change, or "" when nothing changed.
Do not add new content. The learner may be a child: keep it age-appropriate.`, text);
	if (!r.data) return {
		polished: "",
		note: "",
		changed: false,
		error: r.error ?? "unavailable"
	};
	return {
		polished: r.data.polished.trim(),
		note: r.data.note.trim(),
		changed: r.data.changed && r.data.polished.trim() !== text.trim(),
		error: null
	};
}
/** First sentence of a story the two partners continue in turns. */
async function storyOpeningAi(a, b, interests) {
	const r = await runStructured("story_opening", obj({
		a: str,
		b: str
	}), `Two language-exchange partners (they may be children, keep it safe and age-appropriate) will write a story together, one sentence each in turn. Write one intriguing opening sentence, simple enough for a learner, inspired by: ${interests.join(", ") || "everyday life"}.
"a": the sentence in ${NAMES[a]}. "b": the same sentence in ${NAMES[b]}.`, "Start our story.");
	return r.data?.a && r.data.b ? {
		a: r.data.a,
		b: r.data.b,
		error: null
	} : {
		a: "",
		b: "",
		error: r.error ?? "unavailable"
	};
}
/** Kind feedback on the finished story plus a few phrases worth keeping. */
async function storyReviewAi(lines, native, signal) {
	const r = await runStructured("story_review", obj({
		feedback: str,
		phrases: {
			type: "array",
			items: obj({
				phrase: str,
				meaning: str
			})
		}
	}), `Two language-exchange partners wrote a short story together, one line each. Reply for a reader whose native language is ${NAMES[native]}.
"feedback": two or three warm sentences in ${NAMES[native]} about the story and one thing to improve in the language.
"phrases": 3 to 5 useful words or short phrases taken from the story that are NOT in ${NAMES[native]}, each with its "meaning" in ${NAMES[native]}. If there are none, return an empty list. Never invent phrases that are not in the story.`, lines.join("\n"), signal ? { signal } : void 0);
	if (!r.data) return {
		feedback: "",
		phrases: [],
		error: r.error ?? "unavailable"
	};
	return {
		feedback: r.data.feedback.trim(),
		phrases: r.data.phrases.filter((x) => x.phrase.trim() && x.meaning.trim()).slice(0, 5),
		error: null
	};
}
/** Private before-session AI role-play coach for a single learner preparing for a partner exchange. */
async function prepRoleplayAi(params) {
	const r = await runStructured("exchange_prep_roleplay", obj({
		partnerLine: str,
		translationHint: str,
		usefulPhrases: {
			type: "array",
			items: obj({
				phrase: str,
				meaning: str
			})
		},
		coachingNote: str
	}), `You are helping a CEFR ${params.level} learner practice privately BEFORE meeting a language exchange partner.
Topic: ${params.topicTitle || "Everyday conversation"}. Goal: ${params.goal || "Natural dialogue"}.
Reply as a friendly partner in ${NAMES[params.targetLang]} ("partnerLine"), give a short translation/meaning hint in ${NAMES[params.nativeLang]} ("translationHint"), up to 3 useful ${NAMES[targetLangName(params.targetLang)]} phrases with ${NAMES[params.nativeLang]} meanings ("usefulPhrases"), and one concise tip in ${NAMES[params.nativeLang]} ("coachingNote").
Never fabricate prior partner history. Keep content safe and age-appropriate.`, params.userDraft || `Start a short role-play warm-up on: ${params.topicTitle}`);
	if (!r.data) return {
		partnerLine: "",
		translationHint: "",
		usefulPhrases: [],
		coachingNote: "",
		error: r.error ?? "unavailable"
	};
	return {
		partnerLine: r.data.partnerLine.trim(),
		translationHint: r.data.translationHint.trim(),
		usefulPhrases: r.data.usefulPhrases.filter((x) => x.phrase.trim() && x.meaning.trim()).slice(0, 3),
		coachingNote: r.data.coachingNote.trim(),
		error: null
	};
}
function targetLangName(l) {
	return l;
}
/** Grounded post-session feedback synthesized strictly after verifying multi-participant consent. */
async function sessionFeedbackAi(params) {
	const transcriptLines = params.messages.filter((m) => m.content.trim().length > 0).slice(-50).map((m) => `${m.sender_id === params.learnerId ? "Learner" : "Partner"}: ${m.content.trim()}`);
	if (transcriptLines.length === 0) return {
		payload: null,
		error: "no_text_messages"
	};
	const r = await runStructured("exchange_session_feedback", obj({
		topicsSummary: str,
		vocabularyAttempted: {
			type: "array",
			items: obj({
				word: str,
				meaning: str,
				contextSnippet: str,
				sourceLang: {
					type: "string",
					enum: [
						"ka",
						"en",
						"he"
					]
				}
			})
		},
		corrections: {
			type: "array",
			items: obj({
				original: str,
				corrected: str,
				explanation: str,
				skill: {
					type: "string",
					enum: [
						"grammar",
						"vocabulary",
						"pragmatic"
					]
				}
			})
		},
		improvedPhrasing: {
			type: "array",
			items: obj({
				before: str,
				after: str,
				why: str
			})
		},
		followUpPractice: {
			type: "array",
			items: {
				type: "object",
				properties: {
					title: str,
					skill: {
						type: "string",
						enum: [
							"vocabulary",
							"grammar",
							"pragmatic",
							"speaking"
						]
					},
					targetRoute: {
						type: "string",
						enum: [
							"/vocabulary",
							"/practice",
							"/teacher"
						]
					},
					tab: {
						type: "string",
						enum: ["cloze", "scramble"]
					},
					scenePrompt: str
				},
				required: [
					"title",
					"skill",
					"targetRoute"
				],
				additionalProperties: false
			}
		},
		uncertaintyNotices: {
			type: "array",
			items: str
		}
	}), `Analyze this consented language exchange transcript ONLY from the actual lines provided. Reply explanations in ${NAMES[params.learnerNative]}. Learner is studying ${NAMES[params.learnerTarget]} at CEFR ${params.learnerLevel}.
Session topic: ${params.topicTitle || "Free chat"}. Goal: ${params.goal || "Conversation"}.
CRITICAL GROUNDING RULES:
- Never invent sentences, words, or mistakes that are not present in the transcript.
- Focus corrections strictly on Learner lines (max 4 high-value corrections). Never penalize regional dialect, accent, or informal partner banter.
- Separate uncertainty clearly in "uncertaintyNotices": if sample size is small (<4 learner lines) or voice notes exist (${params.objectiveObservations.voiceNoteCount} voice notes without acoustic grading) or code-switching/Georgian/Hebrew nuances are ambiguous, state uncertainty honestly.
- Suggest 1 to 3 concrete followUpPractice items linking to "/vocabulary", "/practice" (tab "cloze" or "scramble"), or "/teacher" (with scenePrompt).`, transcriptLines.join("\n"), params.signal ? { signal: params.signal } : void 0);
	if (!r.data) return {
		payload: null,
		error: r.error ?? "unavailable"
	};
	const baseUncertainty = [...r.data.uncertaintyNotices.filter((x) => x.trim())];
	if (params.objectiveObservations.voiceNoteCount > 0) baseUncertainty.unshift(`${params.objectiveObservations.voiceNoteCount} voice note(s) were exchanged without acoustic pronunciation scoring.`);
	if (transcriptLines.length < 4) baseUncertainty.push("Limited text sample size — observations reflect only the available messages.");
	return {
		payload: {
			mode: "ai_assisted",
			generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
			providerLabel: "Google Gemini",
			objectiveObservations: params.objectiveObservations,
			aiInterpretation: {
				topicsSummary: r.data.topicsSummary.trim(),
				vocabularyAttempted: r.data.vocabularyAttempted.filter((v) => v.word.trim()).slice(0, 6),
				corrections: r.data.corrections.filter((c) => c.original.trim() && c.corrected.trim()).slice(0, 4),
				improvedPhrasing: r.data.improvedPhrasing.filter((p) => p.before.trim() && p.after.trim()).slice(0, 3),
				followUpPractice: r.data.followUpPractice.slice(0, 3),
				uncertaintyNotices: [...new Set(baseUncertainty)].slice(0, 4)
			},
			reflectionPrompts: ["Which phrase from this conversation feels most useful to reuse next time?", "Was any correction surprising or specific to context?"]
		},
		error: null
	};
}
var lang = _enum([
	"ka",
	"en",
	"he"
]);
var CONSENT_WATCH_MS = 750;
async function verifySessionAiConsent(supabase, userId, matchId, sessionId) {
	const { data: match, error: matchErr } = await supabase.from("exchange_matches").select("id,user_1_id,user_2_id,status").eq("id", matchId).maybeSingle();
	if (matchErr || !match || match.status === "declined") return {
		allowed: false,
		reason: "match_unavailable"
	};
	if (match.user_1_id !== userId && match.user_2_id !== userId) return {
		allowed: false,
		reason: "forbidden"
	};
	const { data: blocks } = await supabase.from("exchange_blocks").select("blocker_id,blocked_id").or(`and(blocker_id.eq.${match.user_1_id},blocked_id.eq.${match.user_2_id}),and(blocker_id.eq.${match.user_2_id},blocked_id.eq.${match.user_1_id})`).limit(1);
	if (blocks && blocks.length > 0) return {
		allowed: false,
		reason: "blocked"
	};
	let targetSessionId = sessionId;
	if (targetSessionId) {
		const { data: boundSession } = await supabase.from("exchange_sessions").select("id").eq("id", targetSessionId).eq("match_id", matchId).maybeSingle();
		if (!boundSession) return {
			allowed: false,
			reason: "session_not_found"
		};
	} else {
		const { data: latest } = await supabase.from("exchange_sessions").select("id").eq("match_id", matchId).order("created_at", { ascending: false }).limit(1).maybeSingle();
		targetSessionId = latest?.id;
	}
	if (!targetSessionId) return {
		allowed: false,
		reason: "consent_required"
	};
	const { data: consents } = await supabase.from("exchange_session_consents").select("session_id,user_id,consent_status,process_text,process_voice").eq("session_id", targetSessionId);
	const evalResult = evaluateSessionAiConsent({
		participantIds: [match.user_1_id, match.user_2_id],
		consents: (consents ?? []).map((c) => ({
			session_id: c.session_id,
			user_id: c.user_id,
			consent_status: c.consent_status,
			process_text: c.process_text,
			process_voice: c.process_voice
		})),
		requireText: true,
		requireVoice: false
	});
	if (!evalResult.allowed) return {
		allowed: false,
		reason: evalResult.reason
	};
	return {
		allowed: true,
		match,
		sessionId: targetSessionId
	};
}
async function runConsentedAiExecution(params) {
	const preGate = await verifySessionAiConsent(params.supabase, params.userId, params.matchId, params.sessionId);
	if (!preGate.allowed) return {
		ok: false,
		reason: preGate.reason
	};
	const controller = new AbortController();
	let revokedInFlightReason = null;
	let polling = false;
	const watchMs = params.watchIntervalMs ?? CONSENT_WATCH_MS;
	const timer = setInterval(() => {
		if (polling || controller.signal.aborted) return;
		polling = true;
		verifySessionAiConsent(params.supabase, params.userId, params.matchId, preGate.sessionId).then((liveGate) => {
			if (!liveGate.allowed) {
				revokedInFlightReason = liveGate.reason;
				controller.abort("consent_revoked");
			}
		}).catch(() => {}).finally(() => {
			polling = false;
		});
	}, watchMs);
	let value;
	try {
		value = await params.execute(controller.signal);
	} catch (err) {
		clearInterval(timer);
		if (revokedInFlightReason) return {
			ok: false,
			reason: revokedInFlightReason
		};
		throw err;
	}
	clearInterval(timer);
	if (revokedInFlightReason) return {
		ok: false,
		reason: revokedInFlightReason
	};
	const postGate = await verifySessionAiConsent(params.supabase, params.userId, params.matchId, preGate.sessionId);
	if (!postGate.allowed) return {
		ok: false,
		reason: postGate.reason
	};
	return {
		ok: true,
		value
	};
}
var exchangeTopic_createServerFn_handler = createServerRpc({
	id: "db1710d12c565715cd18717027d28bbdce484677cbf1baddcf9c30d86348fae0",
	name: "exchangeTopic",
	filename: "src/lib/exchange.functions.ts"
}, (opts) => exchangeTopic.__executeServer(opts));
var exchangeTopic = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	a: lang,
	b: lang,
	interests: array(string().max(30)).max(24)
}).parse(d)).handler(exchangeTopic_createServerFn_handler, async ({ data }) => exchangeTopicAi(data.a, data.b, data.interests));
var exchangeTranslate_createServerFn_handler = createServerRpc({
	id: "89a0081db989af1e1d932327478b84d1eaba55e8795702ac7feeb6d0d8662937",
	name: "exchangeTranslate",
	filename: "src/lib/exchange.functions.ts"
}, (opts) => exchangeTranslate.__executeServer(opts));
var exchangeTranslate = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	text: string().min(1).max(2e3),
	target: lang,
	matchId: string().uuid(),
	sessionId: string().uuid().optional()
}).parse(d)).handler(exchangeTranslate_createServerFn_handler, async ({ data, context }) => {
	const res = await runConsentedAiExecution({
		supabase: context.supabase,
		userId: context.userId,
		matchId: data.matchId,
		sessionId: data.sessionId,
		execute: (signal) => translateMessageAi(data.text, data.target, signal)
	});
	if (!res.ok) return {
		text: "",
		error: res.reason
	};
	return res.value;
});
var exchangePolish_createServerFn_handler = createServerRpc({
	id: "5fefc83f9d18406c3409d15970973b99a719bca3e09146435a8d698ce5a08011",
	name: "exchangePolish",
	filename: "src/lib/exchange.functions.ts"
}, (opts) => exchangePolish.__executeServer(opts));
var exchangePolish = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	text: string().min(2).max(2e3),
	native: lang
}).parse(d)).handler(exchangePolish_createServerFn_handler, async ({ data }) => polishMessageAi(data.text, data.native));
var exchangeStoryOpening_createServerFn_handler = createServerRpc({
	id: "6fabc91188ca0511517b94ccd7b7b7a02d2da64666b25650a8b5fb8fb2f29e3c",
	name: "exchangeStoryOpening",
	filename: "src/lib/exchange.functions.ts"
}, (opts) => exchangeStoryOpening.__executeServer(opts));
var exchangeStoryOpening = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	a: lang,
	b: lang,
	interests: array(string().max(30)).max(24)
}).parse(d)).handler(exchangeStoryOpening_createServerFn_handler, async ({ data }) => storyOpeningAi(data.a, data.b, data.interests));
var exchangeStoryReview_createServerFn_handler = createServerRpc({
	id: "fa9f7dfd4ea91267984c72de2b893ef4ddb79ba7248b629dc787f0825ee23c4c",
	name: "exchangeStoryReview",
	filename: "src/lib/exchange.functions.ts"
}, (opts) => exchangeStoryReview.__executeServer(opts));
var exchangeStoryReview = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	lines: array(string().min(1).max(600)).min(2).max(40),
	native: lang,
	matchId: string().uuid(),
	sessionId: string().uuid().optional()
}).parse(d)).handler(exchangeStoryReview_createServerFn_handler, async ({ data, context }) => {
	const res = await runConsentedAiExecution({
		supabase: context.supabase,
		userId: context.userId,
		matchId: data.matchId,
		sessionId: data.sessionId,
		execute: (signal) => storyReviewAi(data.lines, data.native, signal)
	});
	if (!res.ok) return {
		feedback: "",
		phrases: [],
		error: res.reason
	};
	return res.value;
});
var exchangePrepRoleplay_createServerFn_handler = createServerRpc({
	id: "83acc40564574e63d143c0c4c52d7fd4e8cce53210a33ecbdc4b93343561d7c6",
	name: "exchangePrepRoleplay",
	filename: "src/lib/exchange.functions.ts"
}, (opts) => exchangePrepRoleplay.__executeServer(opts));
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
}).parse(d)).handler(exchangePrepRoleplay_createServerFn_handler, async ({ data }) => prepRoleplayAi(data));
async function executeExchangeSendMessage(supabase, userId, data) {
	let cleanContent = data.content.trim();
	if (!data.audioUrl || cleanContent.length > 0) {
		const mod = moderateExchangeText(data.content);
		if (!mod.ok) return {
			ok: false,
			error: mod.reason
		};
		cleanContent = mod.cleanText;
	}
	if (data.audioUrl) {
		if (!data.audioUrl.startsWith(`${data.matchId}/`) || data.audioUrl.includes("..") || !/^[a-f0-9-]+\/[A-Za-z0-9._-]+$/i.test(data.audioUrl)) return {
			ok: false,
			error: "invalid_audio_path"
		};
	}
	const { error } = await supabase.from("exchange_messages").insert({
		match_id: data.matchId,
		sender_id: userId,
		content: cleanContent,
		...data.audioUrl ? { audio_url: data.audioUrl } : {}
	});
	if (error) {
		if (error.message.includes("rate_limit_exceeded")) return {
			ok: false,
			error: "rate_limit"
		};
		if (error.message.includes("unsafe_link_blocked")) return {
			ok: false,
			error: "unsafe_link"
		};
		return {
			ok: false,
			error: "send_failed"
		};
	}
	return {
		ok: true,
		error: null
	};
}
var exchangeSendMessage_createServerFn_handler = createServerRpc({
	id: "ce1fe5821c8e9266d7329a99a12399bf2f7dc52522c4859a585445a3355f4cb8",
	name: "exchangeSendMessage",
	filename: "src/lib/exchange.functions.ts"
}, (opts) => exchangeSendMessage.__executeServer(opts));
var exchangeSendMessage = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	matchId: string().uuid(),
	content: string().max(2e3),
	audioUrl: string().max(300).optional()
}).parse(d)).handler(exchangeSendMessage_createServerFn_handler, async ({ data, context }) => executeExchangeSendMessage(context.supabase, context.userId, data));
var exchangeGenerateSessionFeedback_createServerFn_handler = createServerRpc({
	id: "a749dd6278c13ad1b067f6ba6d86e4ac77ba2d3d7fc33c698e35a0676ab2ac63",
	name: "exchangeGenerateSessionFeedback",
	filename: "src/lib/exchange.functions.ts"
}, (opts) => exchangeGenerateSessionFeedback.__executeServer(opts));
var exchangeGenerateSessionFeedback = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((d) => object({
	matchId: string().uuid(),
	sessionId: string().uuid()
}).parse(d)).handler(exchangeGenerateSessionFeedback_createServerFn_handler, async ({ data, context }) => {
	const gate = await verifySessionAiConsent(context.supabase, context.userId, data.matchId, data.sessionId);
	if (!gate.allowed) return {
		report: null,
		error: gate.reason
	};
	const { data: sessionRow } = await context.supabase.from("exchange_sessions").select("*").eq("id", data.sessionId).eq("match_id", data.matchId).maybeSingle();
	if (!sessionRow) return {
		report: null,
		error: "session_not_found"
	};
	const [{ data: profiles }, { data: messages }] = await Promise.all([context.supabase.from("exchange_profiles").select("user_id,native_language,target_language,level").in("user_id", [gate.match.user_1_id, gate.match.user_2_id]), context.supabase.from("exchange_messages").select("sender_id,content,audio_url,correction,created_at").eq("match_id", data.matchId).order("created_at", { ascending: true }).limit(200)]);
	const me = profiles?.find((p) => p.user_id === context.userId);
	if (!me) return {
		report: null,
		error: "profile_missing"
	};
	const msgList = messages ?? [];
	const objectiveObservations = computeObjectiveObservations({
		messages: msgList,
		learnerId: context.userId,
		sessionStartIso: sessionRow.started_at,
		sessionEndIso: sessionRow.ended_at,
		includeExcerpts: true
	});
	if (objectiveObservations.totalMessages === 0) return {
		report: null,
		error: "no_source_data"
	};
	const relevantMsgs = msgList.filter((m) => {
		if (!sessionRow.started_at) return true;
		const t = new Date(m.created_at).getTime();
		const s = new Date(sessionRow.started_at).getTime() - 6e4;
		const e = sessionRow.ended_at ? new Date(sessionRow.ended_at).getTime() + 6e4 : Number.POSITIVE_INFINITY;
		return t >= s && t <= e;
	});
	const runResult = await runConsentedAiExecution({
		supabase: context.supabase,
		userId: context.userId,
		matchId: data.matchId,
		sessionId: data.sessionId,
		execute: (signal) => sessionFeedbackAi({
			learnerNative: me.native_language,
			learnerTarget: me.target_language,
			learnerLevel: me.level,
			topicTitle: sessionRow.topic_title,
			goal: sessionRow.goal,
			learnerId: context.userId,
			messages: relevantMsgs,
			objectiveObservations,
			signal
		})
	});
	if (!runResult.ok) return {
		report: null,
		error: runResult.reason
	};
	const ai = runResult.value;
	if (!ai.payload) return {
		report: null,
		error: ai.error ?? "unavailable"
	};
	await context.supabase.from("exchange_feedback_reports").upsert({
		session_id: data.sessionId,
		match_id: data.matchId,
		owner_id: context.userId,
		mode: "ai_assisted",
		report_payload: ai.payload,
		updated_at: (/* @__PURE__ */ new Date()).toISOString()
	}, { onConflict: "session_id,owner_id" });
	return {
		report: ai.payload,
		error: null
	};
});
//#endregion
export { exchangeGenerateSessionFeedback_createServerFn_handler, exchangePolish_createServerFn_handler, exchangePrepRoleplay_createServerFn_handler, exchangeSendMessage_createServerFn_handler, exchangeStoryOpening_createServerFn_handler, exchangeStoryReview_createServerFn_handler, exchangeTopic_createServerFn_handler, exchangeTranslate_createServerFn_handler };
