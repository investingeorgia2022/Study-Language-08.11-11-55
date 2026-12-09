import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { E as sentenceAround, v as normalizeWord } from "./missions-DGhkoEth.mjs";
import { x as canSpeak } from "./passport-Dc3nveY2.mjs";
import { a as getActiveProfile, r as bump } from "./profiles-CMjFNETm.mjs";
import { o as hasWord, s as keyOf, t as addWord } from "./vocab-DSQQjjdV.mjs";
import { t as levelOf } from "./ocr-D5EWbfAD.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/life-lesson-D2EF_sgf.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var MAX_TEXT_CHARS = 18e3;
var MAX_IMAGE_BYTES = 15728640;
var MAX_DOCUMENT_BYTES = 31457280;
var MAX_AUDIO_BYTES = 55e5;
/** Classify uploaded files strictly and truthfully according to real stack capabilities. */
function classifyInputFile(file) {
	const name = file.name.toLowerCase();
	const mime = (file.type || "").toLowerCase();
	if (file.size <= 0) return {
		kind: "unsupported",
		ok: false,
		reason: "empty_file"
	};
	if (mime.startsWith("video/") || /\.(mp4|mov|avi|mkv|m4v|wmv|flv)$/.test(name)) return {
		kind: "video",
		ok: false,
		reason: "video_unsupported"
	};
	if (mime.startsWith("audio/") || /\.(mp3|wav|ogg|oga|m4a|webm)$/.test(name)) {
		if (file.size > 55e5) return {
			kind: "unsupported",
			ok: false,
			reason: "too_large"
		};
		let normalizedMime = mime;
		if (!normalizedMime) {
			if (name.endsWith(".mp3")) normalizedMime = "audio/mpeg";
			else if (name.endsWith(".wav")) normalizedMime = "audio/wav";
			else if (name.endsWith(".ogg") || name.endsWith(".oga")) normalizedMime = "audio/ogg";
			else if (name.endsWith(".m4a")) normalizedMime = "audio/mp4";
			else if (name.endsWith(".webm")) normalizedMime = "audio/webm";
		}
		const baseMime = normalizedMime.split(";")[0]?.trim() || normalizedMime;
		if (!(/* @__PURE__ */ new Set([
			"audio/webm",
			"audio/ogg",
			"audio/mp4",
			"audio/x-m4a",
			"audio/mpeg",
			"audio/wav",
			"audio/wave"
		])).has(baseMime)) return {
			kind: "unsupported",
			ok: false,
			reason: "unsupported_format"
		};
		return {
			kind: "audio",
			ok: true,
			normalizedMime: baseMime === "audio/x-m4a" ? "audio/mp4" : baseMime === "audio/wave" ? "audio/wav" : baseMime
		};
	}
	if (mime.startsWith("image/") || /\.(png|jpe?g|webp|gif|bmp)$/.test(name)) {
		if (file.size > 15728640) return {
			kind: "unsupported",
			ok: false,
			reason: "too_large"
		};
		if (mime && !/^image\/(jpeg|jpg|png|webp|gif|bmp)$/.test(mime)) return {
			kind: "unsupported",
			ok: false,
			reason: "unsupported_format"
		};
		return {
			kind: "image",
			ok: true
		};
	}
	if (mime === "application/pdf" || name.endsWith(".pdf")) {
		if (file.size > 31457280) return {
			kind: "unsupported",
			ok: false,
			reason: "too_large"
		};
		return {
			kind: "pdf",
			ok: true
		};
	}
	if (/\.(vtt|srt)$/.test(name)) {
		if (file.size > 31457280) return {
			kind: "unsupported",
			ok: false,
			reason: "too_large"
		};
		return {
			kind: "subtitle",
			ok: true
		};
	}
	if (mime === "application/epub+zip" || mime.startsWith("text/") || /\.(epub|txt|md|csv)$/.test(name)) {
		if (file.size > 31457280) return {
			kind: "unsupported",
			ok: false,
			reason: "too_large"
		};
		return {
			kind: "document",
			ok: true
		};
	}
	return {
		kind: "unsupported",
		ok: false,
		reason: "unsupported_format"
	};
}
/** Strips unsafe HTML tags/control chars while preserving paragraph breaks, punctuation, niqqud, and speaker labels. */
function sanitizePlainText(raw) {
	return raw.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<style[\s\S]*?<\/style>/gi, "").replace(/<\/?(?:p|div|br|li|h[1-6]|tr)[^>]*>/gi, "\n").replace(/<[^>]+>/g, "").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}
/** Parse .vtt or .srt transcript files into clean text preserving speaker labels and line order. */
function parseSubtitleTranscript(raw) {
	const lines = sanitizePlainText(raw.replace(/<v\s+([^>]+)>/gi, "$1: ").replace(/<\/v>/gi, "")).split("\n");
	const out = [];
	for (const line of lines) {
		const trimmed = line.trim();
		if (!trimmed) continue;
		if (trimmed === "WEBVTT" || /^NOTE\b/i.test(trimmed)) continue;
		if (/^\d+$/.test(trimmed)) continue;
		if (/^\d{1,2}:\d{2}(?::\d{2})?[.,]\d{3}\s*-->\s*\d{1,2}:\d{2}/.test(trimmed)) continue;
		out.push(trimmed);
	}
	return out.join("\n").trim();
}
/** Honest language detection with confidence score and ambiguity flag. */
function detectSourceLanguage(text, hintedLanguages = []) {
	let he = 0;
	let ka = 0;
	let en = 0;
	for (const ch of text) {
		const c = ch.codePointAt(0) ?? 0;
		if (c >= 1424 && c <= 1535) he++;
		else if (c >= 4256 && c <= 4351 || c >= 7312 && c <= 7359) ka++;
		else if (c >= 65 && c <= 90 || c >= 97 && c <= 122) en++;
	}
	const total = he + ka + en;
	if (total === 0) return {
		lang: hintedLanguages.find((l) => l === "he" || l === "en" || l === "ka") ?? "he",
		confidence: 20,
		ambiguous: true
	};
	const ranked = [
		{
			lang: "he",
			count: he
		},
		{
			lang: "ka",
			count: ka
		},
		{
			lang: "en",
			count: en
		}
	].sort((a, b) => b.count - a.count);
	const top = ranked[0];
	const second = ranked[1];
	const share = top.count / total;
	const margin = (top.count - second.count) / total;
	const confidence = Math.max(15, Math.min(99, Math.round(share * 100)));
	const ambiguous = total < 12 || share < .7 || margin < .25;
	return {
		lang: top.lang,
		confidence,
		ambiguous
	};
}
/** Identify paragraphs containing explicit OCR uncertainty markers ([?]) or low confidence scores. */
function findUncertainSpans(paragraphs) {
	const spans = [];
	for (const p of paragraphs) {
		if (p.text.includes("[?]")) spans.push({
			paragraphIndex: p.index,
			marker: "[?]",
			reason: "unreadable_marker"
		});
		if (typeof p.confidence === "number" && levelOf(p.confidence) !== "high") spans.push({
			paragraphIndex: p.index,
			marker: `${p.confidence}%`,
			reason: "low_confidence"
		});
	}
	return spans;
}
function splitParagraphs(text, previous) {
	const cleaned = sanitizePlainText(text);
	if (!cleaned) return [];
	return cleaned.split(/\n{2,}/).map((chunk) => chunk.trim()).filter(Boolean).map((chunk, idx) => {
		const prev = previous?.[idx];
		const hasMarker = chunk.includes("[?]");
		return {
			index: idx,
			text: chunk,
			...typeof prev?.confidence === "number" ? { confidence: prev.confidence } : {},
			...hasMarker || typeof prev?.confidence === "number" && levelOf(prev.confidence) !== "high" ? { uncertain: true } : {}
		};
	});
}
/** Default target language derived from user settings without matching sourceLang identically. */
function resolveTargetLang(sourceLang, preferredTarget) {
	if (preferredTarget !== sourceLang) return preferredTarget;
	return sourceLang === "ka" ? "en" : "ka";
}
/** Deterministic idempotency key for identical generation request params (safe retries). */
function buildLessonIdempotencyKey(params) {
	const input = `${params.sourceLang}>${params.targetLang}|${params.level}|${params.lengthPref}|${params.emphasis}|${params.correctedText}`;
	let h1 = 2166136261;
	let h2 = 2654435769;
	for (let i = 0; i < input.length; i++) {
		const code = input.charCodeAt(i);
		h1 ^= code;
		h1 = Math.imul(h1, 16777619);
		h2 ^= code + i;
		h2 = Math.imul(h2, 2246822507);
	}
	return `ltl_${(h1 >>> 0).toString(16).padStart(8, "0")}_${(h2 >>> 0).toString(16).padStart(8, "0")}_${input.length}`;
}
/** Whether listening playback is genuinely available for this lesson on this device. */
function isListeningAvailable(hasUploadedAudio) {
	return hasUploadedAudio || canSpeak();
}
/** Save a lesson vocabulary candidate into the single shared Personal Vocabulary store without duplicates. */
function saveLessonVocabCandidate(candidate, lesson) {
	const norm = normalizeWord(candidate.word);
	const vocabKey = keyOf(norm || candidate.word, lesson.sourceLang, lesson.targetLang);
	if (hasWord(vocabKey)) return {
		added: false,
		duplicate: true,
		vocabKey
	};
	const paraText = lesson.paragraphs[candidate.sourceParagraphIndex]?.text ?? lesson.correctedText;
	const example = candidate.sourceSentence.trim() || sentenceAround(paraText, candidate.word);
	const added = addWord({
		id: vocabKey,
		word: candidate.word.trim(),
		meaning: candidate.meaning.trim(),
		src: lesson.sourceLang,
		target: lesson.targetLang,
		source: "ai",
		example,
		...candidate.pos.trim() ? { pos: candidate.pos.trim() } : {},
		...candidate.aiNote.trim() ? { note: candidate.aiNote.trim() } : {}
	});
	return {
		added,
		duplicate: !added,
		vocabKey
	};
}
/** Compute suggested CEFR level from active family profile + existing vocab size (never inferring sensitive traits). */
function suggestCefrForLearner(ageGroup, savedCount) {
	if (ageGroup === "4-7") return "A1";
	if (savedCount >= 120) return "B2";
	if (savedCount >= 45) return "B1";
	if (savedCount >= 12) return "A2";
	return "A1";
}
var KEY = "lv.life_lessons";
var store = [];
var loaded = false;
var subs = /* @__PURE__ */ new Set();
var EMPTY = [];
function load() {
	if (loaded || typeof window === "undefined") return;
	loaded = true;
	try {
		const raw = localStorage.getItem(KEY);
		store = raw ? JSON.parse(raw) : [];
	} catch {
		store = [];
	}
}
function commit(next) {
	store = next;
	if (typeof window !== "undefined") try {
		localStorage.setItem(KEY, JSON.stringify(store));
	} catch {}
	subs.forEach((f) => f());
}
function getLifeLessons(profileId = getActiveProfile().id) {
	load();
	return store.filter((item) => item.profileId === profileId).sort((a, b) => b.updatedAt - a.updatedAt);
}
function getLifeLessonById(id, profileId = getActiveProfile().id) {
	return getLifeLessons(profileId).find((item) => item.id === id);
}
function findLifeLessonByIdempotencyKey(idempotencyKey, profileId = getActiveProfile().id) {
	return getLifeLessons(profileId).find((item) => item.idempotencyKey === idempotencyKey);
}
function saveLifeLessonRecord(record) {
	load();
	const existing = store.find((item) => item.profileId === record.profileId && (item.id === record.id || item.idempotencyKey === record.idempotencyKey));
	const merged = existing ? {
		...record,
		id: existing.id,
		sourceId: existing.sourceId,
		createdAt: existing.createdAt
	} : record;
	commit([merged, ...store.filter((item) => item.id !== merged.id)].slice(0, 40));
	return merged;
}
function patchLifeLessonRecord(id, patch, profileId = getActiveProfile().id) {
	load();
	let updated;
	const next = store.map((item) => {
		if (item.id === id && item.profileId === profileId) {
			updated = {
				...item,
				...patch,
				updatedAt: Date.now()
			};
			return updated;
		}
		return item;
	});
	if (updated) commit(next);
	return updated;
}
function deleteLifeLessonRecord(id, profileId = getActiveProfile().id) {
	load();
	const next = store.filter((item) => !(item.id === id && item.profileId === profileId));
	if (next.length === store.length) return false;
	commit(next);
	return true;
}
function linkVocabKeyToLesson(lessonId, vocabKey, profileId = getActiveProfile().id) {
	const cur = getLifeLessonById(lessonId, profileId);
	if (!cur || cur.linkedVocabKeys.includes(vocabKey)) return;
	patchLifeLessonRecord(lessonId, { linkedVocabKeys: [...cur.linkedVocabKeys, vocabKey] }, profileId);
}
function markLessonSectionCompleted(lessonId, section, profileId = getActiveProfile().id) {
	const cur = getLifeLessonById(lessonId, profileId);
	if (!cur) return;
	if (!cur.completedSections.includes(section)) {
		bump("read", 1);
		patchLifeLessonRecord(lessonId, { completedSections: [...cur.completedSections, section] }, profileId);
	}
}
function useLifeLessons(profileId) {
	return (0, import_react.useSyncExternalStore)((f) => {
		subs.add(f);
		return () => subs.delete(f);
	}, () => {
		load();
		return store;
	}, () => EMPTY).filter((item) => item.profileId === profileId).sort((a, b) => b.updatedAt - a.updatedAt);
}
//#endregion
export { useLifeLessons as C, suggestCefrForLearner as S, resolveTargetLang as _, buildLessonIdempotencyKey as a, saveLifeLessonRecord as b, detectSourceLanguage as c, getLifeLessonById as d, isListeningAvailable as f, patchLifeLessonRecord as g, parseSubtitleTranscript as h, MAX_TEXT_CHARS as i, findLifeLessonByIdempotencyKey as l, markLessonSectionCompleted as m, MAX_DOCUMENT_BYTES as n, classifyInputFile as o, linkVocabKeyToLesson as p, MAX_IMAGE_BYTES as r, deleteLifeLessonRecord as s, MAX_AUDIO_BYTES as t, findUncertainSpans as u, sanitizePlainText as v, splitParagraphs as x, saveLessonVocabCandidate as y };
