import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { f as getPublicMission, v as normalizeWord } from "./missions-DGhkoEth.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/passport-Dc3nveY2.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var canSpeak = () => typeof window !== "undefined" && "speechSynthesis" in window;
function listVoices(lang = "he-IL") {
	if (!canSpeak()) return [];
	const code = lang.slice(0, 2).toLowerCase();
	return window.speechSynthesis.getVoices().filter((v) => {
		const l = v.lang.toLowerCase();
		return l.startsWith(code) || code === "he" && l.startsWith("iw");
	});
}
var voiceFor = (lang, voiceURI) => {
	const matches = listVoices(lang);
	if (voiceURI) {
		const exact = matches.find((v) => v.voiceURI === voiceURI);
		if (exact) return exact;
	}
	return matches[0];
};
/** Reads text aloud; returns false when the browser cannot speak. */
function speak(text, lang = "he-IL", rate = .85, voiceURI) {
	if (!canSpeak()) return false;
	const u = new SpeechSynthesisUtterance(text);
	u.lang = lang;
	u.rate = rate;
	const voice = voiceFor(lang, voiceURI);
	if (voice) u.voice = voice;
	window.speechSynthesis.cancel();
	window.speechSynthesis.speak(u);
	return true;
}
function recCtor() {
	if (typeof window === "undefined") return null;
	const w = window;
	return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}
var canListen = () => recCtor() !== null;
/** Listens for one phrase and reports what the browser heard (best guesses first). Returns a stop function. */
function listenOnce(lang, done) {
	const C = recCtor();
	if (!C) {
		done({ error: "unsupported" });
		return () => {};
	}
	let finished = false;
	const finish = (r) => {
		if (!finished) {
			finished = true;
			done(r);
		}
	};
	try {
		const rec = new C();
		rec.lang = lang;
		rec.interimResults = false;
		rec.maxAlternatives = 3;
		rec.onresult = (e) => {
			const alts = e.results[0];
			const heard = [];
			if (alts) for (let i = 0; i < alts.length; i++) {
				const a = alts[i];
				if (a?.transcript) heard.push(a.transcript);
			}
			finish(heard.length ? { heard } : { error: "no-speech" });
		};
		rec.onerror = (e) => finish({ error: e.error });
		rec.onend = () => finish({ error: "no-speech" });
		rec.start();
		return () => {
			finished = true;
			rec.abort();
		};
	} catch {
		finish({ error: "unavailable" });
		return () => {};
	}
}
var SKILL_DIMENSIONS = [
	"vocabulary",
	"grammar",
	"reading",
	"listening",
	"writing",
	"speaking",
	"pronunciation",
	"pragmatic"
];
var SKILL_LABEL_KEY = {
	vocabulary: "ლექსიკა: ცნობა და აქტიური გახსენება",
	grammar: "გრამატიკა: სიზუსტე და გამოყენება",
	reading: "კითხვის გაგება",
	listening: "მოსმენის გაგება",
	writing: "წერა",
	speaking: "საუბრის თავისუფლება და დიალოგი",
	pronunciation: "გამოთქმა და სიცხადე",
	pragmatic: "პრაგმატული და პრაქტიკული კომუნიკაცია"
};
var SKILL_SHORT_KEY = {
	vocabulary: "ლექსიკა",
	grammar: "გრამატიკა",
	reading: "კითხვა",
	listening: "მოსმენა",
	writing: "წერა",
	speaking: "საუბარი",
	pronunciation: "გამოთქმა",
	pragmatic: "კომუნიკაცია"
};
var BAND_LABEL_KEY = {
	insufficient_evidence: "მტკიცებულება არასაკმარისია",
	foundational: "საწყისი საფუძველი",
	developing: "განვითარებადი",
	functional: "პრაქტიკული ფლობა",
	proficient: "მტკიცე ფლობა"
};
var CONFIDENCE_LABEL_KEY = {
	none: "შეუფასებელი",
	low: "დაბალი სანდოობა",
	moderate: "საშუალო სანდოობა",
	high: "მაღალი სანდოობა"
};
var TREND_LABEL_KEY = {
	insufficient: "მონაცემი გროვდება",
	improving: "უმჯობესდება",
	steady: "სტაბილურია",
	declining: "სჭირდება გამეორება"
};
var EVENT_KIND_LABEL_KEY = {
	exposure: "გაცნობა",
	completion: "დასრულება",
	attempt: "შეფასებული ცდა",
	delayed_recall: "დაყოვნებული გახსენება",
	transfer: "ახალ კონტექსტში გამოყენება",
	self_report: "თვითშეფასება"
};
var SOURCE_LABEL_KEY = {
	vocab_sm2: "SM-2 ლექსიკონი",
	practice: "პრაქტიკა",
	reader: "მკითხველი",
	life_lesson: "ცხოვრებიდან გაკვეთილამდე",
	write: "ასოების წერა",
	coach: "ხმამაღლა კითხვა",
	walk: "აუდიო გასეირნება",
	teacher: "AI მასწავლებელი",
	exchange: "ენის გაცვლა",
	roots: "ფესვების ანალიზი",
	alphabet: "ანბანი და ნიკუდი",
	missions: "მისიები",
	self_report: "პროფილის თვითშეფასება"
};
var SELF_LEVEL_LABEL_KEY = {
	unset: "არ არის მითითებული",
	beginner: "სრულიად დამწყები",
	elementary: "საბაზისო",
	intermediate: "საშუალო",
	advanced: "მაღალი"
};
var GOAL_LABEL_KEY = {
	general: "დაბალანსებული სწავლა",
	everyday_life: "ყოველდღიური საუბარი და პრაქტიკა",
	reading_texts: "ტექსტების თავისუფალი კითხვა",
	conversation: "დიალოგი და მოსმენა",
	heritage_study: "წყაროები, ფესვები და კვირის თავი"
};
var EVENTS_KEY = "lv.intelligence.events.v1";
var PREFS_KEY = "lv.intelligence.prefs.v1";
var MAX_LOCAL_EVENTS = 2500;
var DAY_MS = 864e5;
var eventsCache = [];
var prefsCache = {};
var loaded$1 = false;
var subs$1 = /* @__PURE__ */ new Set();
var EMPTY_EVENTS = [];
function defaultPrefs(profileId, dailyGoalMin = 15) {
	return {
		profileId,
		selfReportedLevel: "unset",
		selfReportedUpdatedAt: null,
		learningGoal: "general",
		availableMinutes: dailyGoalMin,
		focusSkills: [],
		dismissedRecs: [],
		snoozedRecs: {},
		preferNoAudio: false,
		preferNoMic: false
	};
}
function load$1() {
	if (loaded$1 || typeof window === "undefined") return;
	loaded$1 = true;
	try {
		const rawEv = localStorage.getItem(EVENTS_KEY);
		eventsCache = rawEv ? JSON.parse(rawEv) : [];
		if (!Array.isArray(eventsCache)) eventsCache = [];
	} catch {
		eventsCache = [];
	}
	try {
		const rawPrefs = localStorage.getItem(PREFS_KEY);
		prefsCache = rawPrefs ? JSON.parse(rawPrefs) : {};
		if (!prefsCache || typeof prefsCache !== "object") prefsCache = {};
	} catch {
		prefsCache = {};
	}
}
function commitEvents(next) {
	eventsCache = next.slice(0, MAX_LOCAL_EVENTS);
	if (typeof window !== "undefined") try {
		localStorage.setItem(EVENTS_KEY, JSON.stringify(eventsCache));
	} catch {}
	subs$1.forEach((fn) => fn());
}
function commitPrefs(next) {
	prefsCache = next;
	if (typeof window !== "undefined") try {
		localStorage.setItem(PREFS_KEY, JSON.stringify(prefsCache));
	} catch {}
	subs$1.forEach((fn) => fn());
}
function subscribeIntelligence(fn) {
	subs$1.add(fn);
	return () => subs$1.delete(fn);
}
function getLearningEvents(profileId) {
	load$1();
	if (!profileId) return eventsCache;
	return eventsCache.filter((e) => e.profileId === profileId);
}
function useLearningEvents(profileId) {
	return (0, import_react.useSyncExternalStore)(subscribeIntelligence, () => getLearningEvents(), () => EMPTY_EVENTS).filter((e) => e.profileId === profileId);
}
function getIntelligencePrefs(profileId, fallbackMinutes = 15) {
	load$1();
	return {
		...defaultPrefs(profileId, fallbackMinutes),
		...prefsCache[profileId],
		profileId
	};
}
function useIntelligencePrefs(profileId, fallbackMinutes = 15) {
	const map = (0, import_react.useSyncExternalStore)(subscribeIntelligence, () => {
		load$1();
		return prefsCache;
	}, () => ({}));
	return {
		...defaultPrefs(profileId, fallbackMinutes),
		...map[profileId],
		profileId
	};
}
function updateIntelligencePrefs(profileId, patch) {
	load$1();
	const next = {
		...getIntelligencePrefs(profileId),
		...patch,
		profileId
	};
	commitPrefs({
		...prefsCache,
		[profileId]: next
	});
	return next;
}
function recordLearningEvent(input) {
	load$1();
	const ts = input.timestamp ?? Date.now();
	const clampedScore = input.score === null ? null : Math.max(0, Math.min(100, Math.round(input.score)));
	const event = {
		...input,
		id: input.id ?? `ev_${ts}_${Math.random().toString(36).slice(2, 8)}`,
		timestamp: ts,
		score: clampedScore,
		conditions: {
			hintUsed: Boolean(input.conditions.hintUsed),
			retries: Math.max(0, Math.round(input.conditions.retries ?? 0)),
			...input.conditions
		}
	};
	if (eventsCache.some((e) => e.id === event.id)) return event;
	commitEvents([event, ...eventsCache].sort((a, b) => b.timestamp - a.timestamp));
	return event;
}
function replaceIntelligenceState(events, prefs) {
	load$1();
	const byId = /* @__PURE__ */ new Map();
	for (const ev of events) if (ev && ev.id && ev.profileId && ev.skill) byId.set(ev.id, ev);
	commitEvents([...byId.values()].sort((a, b) => b.timestamp - a.timestamp));
	if (prefs) commitPrefs(prefs);
}
function mergeLearningEvents(localEvents, cloudEvents) {
	const byId = /* @__PURE__ */ new Map();
	for (const ev of [...cloudEvents, ...localEvents]) if (ev?.id) byId.set(ev.id, ev);
	return [...byId.values()].sort((a, b) => b.timestamp - a.timestamp).slice(0, MAX_LOCAL_EVENTS);
}
function clearIntelligenceForProfile(profileId) {
	load$1();
	commitEvents(eventsCache.filter((e) => e.profileId !== profileId));
	const nextPrefs = { ...prefsCache };
	delete nextPrefs[profileId];
	commitPrefs(nextPrefs);
}
function clearAllIntelligence() {
	load$1();
	commitEvents([]);
	commitPrefs({});
}
function dismissRecommendation(profileId, recId) {
	const prefs = getIntelligencePrefs(profileId);
	if (prefs.dismissedRecs.includes(recId)) return;
	updateIntelligencePrefs(profileId, { dismissedRecs: [...prefs.dismissedRecs, recId] });
}
function restoreRecommendation(profileId, recId) {
	const prefs = getIntelligencePrefs(profileId);
	const nextSnoozed = { ...prefs.snoozedRecs };
	delete nextSnoozed[recId];
	updateIntelligencePrefs(profileId, {
		dismissedRecs: prefs.dismissedRecs.filter((id) => id !== recId),
		snoozedRecs: nextSnoozed
	});
}
function snoozeRecommendation(profileId, recId, hours = 24, now = Date.now()) {
	updateIntelligencePrefs(profileId, { snoozedRecs: {
		...getIntelligencePrefs(profileId).snoozedRecs,
		[recId]: now + hours * 36e5
	} });
}
function computeDelayedRetention(events, profileId) {
	const scoped = events.filter((e) => e.profileId === profileId && (e.eventKind === "delayed_recall" || e.source === "vocab_sm2") && typeof e.conditions.delayDays === "number" && e.conditions.delayDays >= 1 && e.passed !== null);
	return [
		{
			intervalDays: 1,
			min: 1,
			max: 7
		},
		{
			intervalDays: 7,
			min: 7,
			max: 30
		},
		{
			intervalDays: 30,
			min: 30,
			max: Number.POSITIVE_INFINITY
		}
	].map((b) => {
		const items = scoped.filter((e) => {
			const d = e.conditions.delayDays ?? 0;
			return d >= b.min && d < b.max;
		});
		const observedCount = items.length;
		const retainedCount = items.filter((e) => e.passed === true).length;
		return {
			intervalDays: b.intervalDays,
			observedCount,
			retainedCount,
			retentionPct: observedCount > 0 ? Math.round(retainedCount / observedCount * 100) : null
		};
	});
}
function startOfLocalDay(ts) {
	const d = new Date(ts);
	return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}
function endOfLocalDay(ts) {
	return startOfLocalDay(ts) + DAY_MS - 1;
}
function analyzeReviewQueue(vocab, now = Date.now()) {
	const dayStart = startOfLocalDay(now);
	const dayEnd = endOfLocalDay(now);
	const overdue = [];
	const dueToday = [];
	const upcoming = [];
	let knownCount = 0;
	for (const v of vocab) {
		if (v.status === "known") {
			knownCount++;
			continue;
		}
		if (v.due < dayStart) overdue.push(v);
		else if (v.due <= dayEnd) dueToday.push(v);
		else upcoming.push(v);
	}
	overdue.sort((a, b) => a.due - b.due);
	dueToday.sort((a, b) => a.due - b.due);
	upcoming.sort((a, b) => a.due - b.due);
	return {
		overdue,
		dueToday,
		upcoming,
		knownCount,
		totalCount: vocab.length,
		dueTotal: overdue.length + dueToday.length
	};
}
/** Finds a real sentence from the learner's saved Life-to-Lesson sources if the card has no example yet. */
function resolveExampleSentence(card, lessons) {
	if (card.example?.trim()) return { sentence: card.example.trim() };
	const needle = normalizeWord(card.word).toLowerCase();
	if (!needle) return null;
	for (const l of lessons) {
		const cand = l.lesson.vocabCandidates.find((c) => normalizeWord(c.word).toLowerCase() === needle && c.sourceSentence?.trim());
		if (cand) return {
			sentence: cand.sourceSentence.trim(),
			fromLessonTitle: l.title
		};
		for (const p of l.paragraphs) {
			const hit = p.text.split(/(?<=[.!?׃])\s+|\n+/).find((s) => normalizeWord(s).toLowerCase().includes(needle));
			if (hit?.trim()) return {
				sentence: hit.trim(),
				fromLessonTitle: l.title
			};
		}
	}
	return null;
}
var SUBSTANTIVE_KINDS = /* @__PURE__ */ new Set([
	"attempt",
	"delayed_recall",
	"transfer"
]);
function isSubstantiveEvent(e) {
	if (e.conditions.transcriptOnly === true) return false;
	if (e.skill === "pronunciation" && e.conditions.transcriptOnly !== false) return false;
	return SUBSTANTIVE_KINDS.has(e.eventKind) && e.score !== null;
}
function effectiveEventMetrics(e, now) {
	const baseScore = e.score ?? (e.passed ? 75 : 35);
	const hintsPenalty = e.conditions.hintUsed ? 15 : 0;
	const retryPenalty = Math.min(3, Math.max(0, e.conditions.retries ?? 0)) * 8;
	const aiPenalty = e.conditions.aiAssisted ? 14 : 0;
	const effectiveScore = Math.max(0, Math.min(100, baseScore - hintsPenalty - retryPenalty - aiPenalty));
	let kindWeight = 1;
	if (e.eventKind === "transfer" || e.conditions.novelContext) kindWeight = 1.55;
	else if (e.eventKind === "delayed_recall" && (e.conditions.delayDays ?? 0) >= 1) kindWeight = 1.45;
	else if (e.eventKind === "completion") kindWeight = .15;
	else if (e.eventKind === "exposure") kindWeight = .05;
	const diff = e.conditions.difficulty;
	const diffMult = diff === "B2" || diff === "C1" || diff === "C2" || diff === "advanced" ? 1.12 : diff === "B1" || diff === "intermediate" ? 1.05 : 1;
	const scaffoldMult = (e.conditions.hintUsed ? .85 : 1) * (e.conditions.aiAssisted ? .85 : 1);
	const ageDays = Math.max(0, (now - e.timestamp) / DAY_MS);
	const recencyWeight = ageDays <= 14 ? 1 : Math.max(.55, 1 - (ageDays - 14) / 180);
	const independent = !e.conditions.hintUsed && !e.conditions.aiAssisted && (e.conditions.retries ?? 0) === 0;
	return {
		effectiveScore,
		weight: kindWeight * diffMult * scaffoldMult * recencyWeight,
		independent
	};
}
function mapScoreToBand(score, substantiveCount, delayedOrTransferCount, independentRate) {
	if (substantiveCount < 3) return "insufficient_evidence";
	if (score >= 82 && substantiveCount >= 6 && delayedOrTransferCount >= 2 && independentRate >= .65) return "proficient";
	if (score >= 70 && substantiveCount >= 4) return "functional";
	if (score >= 48) return "developing";
	return "foundational";
}
function defaultNextActivityForSkill(skill) {
	switch (skill) {
		case "vocabulary": return "review_vocab_due";
		case "grammar": return "practice_cloze_transfer";
		case "reading": return "reading_with_check";
		case "listening": return "listening_walk";
		case "writing": return "writing_practice";
		case "speaking": return "speaking_coach";
		case "pronunciation": return "speaking_coach";
		case "pragmatic": return "pragmatic_tutor";
	}
}
function buildHistoricalBaseline(skill, vocab, lessons, progress) {
	const sources = /* @__PURE__ */ new Set();
	const types = /* @__PURE__ */ new Set();
	const notes = [];
	let count = 0;
	let lastAt = null;
	const touch = (ts) => {
		if (!lastAt || ts > lastAt) lastAt = ts;
	};
	if (skill === "vocabulary") {
		const reviewed = vocab.filter((v) => v.reps > 0);
		if (reviewed.length > 0) {
			count += reviewed.length;
			sources.add("vocab_sm2");
			types.add("attempt");
			reviewed.forEach((v) => touch(v.created));
			notes.push("ძველი ლექსიკონის გამეორებები");
		}
	}
	if (skill === "reading") {
		const readDone = Object.values(progress.days).reduce((n, d) => n + (d.acts.read ?? 0), 0);
		const lessonComp = lessons.filter((l) => l.completedSections.includes("comprehension")).length;
		if (readDone > 0 || lessonComp > 0) {
			count += readDone + lessonComp;
			if (readDone > 0) {
				sources.add("reader");
				types.add("exposure");
			}
			if (lessonComp > 0) {
				sources.add("life_lesson");
				types.add("completion");
			}
			lessons.forEach((l) => touch(l.updatedAt));
			notes.push("დასრულებული კითხვის სესიები");
		}
	}
	if (skill === "grammar") {
		const rootsCount = progress.roots?.length ?? 0;
		const lessonGrammar = lessons.filter((l) => l.completedSections.includes("grammar")).length;
		if (rootsCount > 0 || lessonGrammar > 0) {
			count += rootsCount + lessonGrammar;
			if (rootsCount > 0) {
				sources.add("roots");
				types.add("completion");
			}
			if (lessonGrammar > 0) {
				sources.add("life_lesson");
				types.add("completion");
			}
		}
	}
	if (skill === "writing") {
		const writeActs = Object.values(progress.days).reduce((n, d) => n + (d.acts.write ?? 0), 0);
		const drafts = lessons.filter((l) => Object.values(l.writingDrafts).some((v) => v.trim().length > 0)).length;
		if (writeActs > 0 || drafts > 0) {
			count += writeActs + drafts;
			if (writeActs > 0) {
				sources.add("write");
				types.add("completion");
			}
			if (drafts > 0) {
				sources.add("life_lesson");
				types.add("completion");
			}
		}
	}
	return {
		count,
		sources: [...sources],
		types: [...types],
		lastAt,
		notes
	};
}
function estimateSkill(skill, events, vocab, lessons, progress, now = Date.now()) {
	const nextActivityId = defaultNextActivityForSkill(skill);
	const acousticEvents = events.filter((e) => e.skill === "pronunciation" && e.conditions.transcriptOnly === false && isSubstantiveEvent(e));
	if (skill === "pronunciation" && acousticEvents.length === 0) return {
		skill,
		band: "insufficient_evidence",
		confidence: "none",
		scoreEstimate: null,
		evidenceCount: 0,
		substantiveCount: 0,
		evidenceTypes: [],
		sources: [],
		lastAssessedAt: null,
		trend: "insufficient",
		strengths: [],
		gaps: ["აკუსტიკური გამოთქმის ანალიზატორი ჩართული არ არის (მხოლოდ ტექსტური ტრანსკრიპტი მოწმდება)."],
		whyChanged: {
			key: "no_acoustic",
			delta: 0,
			sampleCount: 0
		},
		nextActivityId,
		unavailableReason: "no_acoustic_analysis"
	};
	const skillEvents = events.filter((e) => e.skill === skill).sort((a, b) => a.timestamp - b.timestamp);
	const substantive = skillEvents.filter(isSubstantiveEvent);
	const completionsOnly = skillEvents.filter((e) => e.eventKind === "completion" || e.eventKind === "exposure");
	const sources = [...new Set(skillEvents.map((e) => e.source))];
	const evidenceTypes = [...new Set(skillEvents.map((e) => e.eventKind))];
	const lastAssessedAt = substantive.at(-1)?.timestamp ?? skillEvents.at(-1)?.timestamp ?? null;
	if (skillEvents.length === 0) {
		const legacy = buildHistoricalBaseline(skill, vocab, lessons, progress);
		if (legacy.count > 0) return {
			skill,
			band: "insufficient_evidence",
			confidence: "low",
			scoreEstimate: null,
			evidenceCount: legacy.count,
			substantiveCount: 0,
			evidenceTypes: legacy.types,
			sources: legacy.sources,
			lastAssessedAt: legacy.lastAt,
			trend: "insufficient",
			strengths: legacy.notes,
			gaps: ["საჭიროა შეფასებული ცდები და დაყოვნებული გახსენება — მხოლოდ დასრულება ცოდნას არ ადასტურებს."],
			whyChanged: {
				key: "completion_only",
				delta: 0,
				sampleCount: legacy.count
			},
			nextActivityId,
			historicalOnly: true
		};
		return {
			skill,
			band: "insufficient_evidence",
			confidence: "none",
			scoreEstimate: null,
			evidenceCount: 0,
			substantiveCount: 0,
			evidenceTypes: [],
			sources: [],
			lastAssessedAt: null,
			trend: "insufficient",
			strengths: [],
			gaps: ["ამ უნარში შეფასებული აქტივობა ჯერ არ დაფიქსირებულა."],
			whyChanged: {
				key: "no_evidence",
				delta: 0,
				sampleCount: 0
			},
			nextActivityId
		};
	}
	if (substantive.length < 3) return {
		skill,
		band: "insufficient_evidence",
		confidence: substantive.length > 0 || completionsOnly.length > 0 ? "low" : "none",
		scoreEstimate: null,
		evidenceCount: skillEvents.length,
		substantiveCount: substantive.length,
		evidenceTypes,
		sources,
		lastAssessedAt,
		trend: "insufficient",
		strengths: completionsOnly.length > 0 ? ["გაქვს საწყისი გაცნობა და შესრულებული დავალებები"] : [],
		gaps: [substantive.length === 0 ? "მხოლოდ გაკვეთილის/წაკითხვის დასრულება დაფიქსირდა — საჭიროა შეფასებული ცდები." : `დაგროვდა ${substantive.length} შეფასებული ცდა; საიმედო შეფასებისთვის საჭიროა მინიმუმ 3 ცდა.`],
		whyChanged: {
			key: substantive.length === 0 ? "completion_only" : "need_more_samples",
			delta: 0,
			sampleCount: substantive.length || skillEvents.length
		},
		nextActivityId
	};
	let weightedSum = 0;
	let totalWeight = 0;
	let independentCount = 0;
	let delayedOrTransferCount = 0;
	let hintCount = 0;
	let aiCount = 0;
	let minEffScore = 100;
	let maxEffScore = 0;
	const modeStats = /* @__PURE__ */ new Map();
	for (const ev of substantive) {
		const m = effectiveEventMetrics(ev, now);
		weightedSum += m.effectiveScore * m.weight;
		totalWeight += m.weight;
		if (m.effectiveScore < minEffScore) minEffScore = m.effectiveScore;
		if (m.effectiveScore > maxEffScore) maxEffScore = m.effectiveScore;
		if (m.independent) independentCount++;
		if (ev.eventKind === "delayed_recall" || ev.eventKind === "transfer" || ev.conditions.novelContext) delayedOrTransferCount++;
		if (ev.conditions.hintUsed) hintCount++;
		if (ev.conditions.aiAssisted) aiCount++;
		const modeKey = ev.conditions.mode ?? ev.source;
		const prevMode = modeStats.get(modeKey) ?? {
			total: 0,
			passed: 0
		};
		modeStats.set(modeKey, {
			total: prevMode.total + 1,
			passed: prevMode.passed + (ev.passed === true || (ev.score ?? 0) >= 70 ? 1 : 0)
		});
	}
	const scoreEstimate = Math.round(weightedSum / Math.max(.001, totalWeight));
	const independentRate = independentCount / substantive.length;
	let band = mapScoreToBand(scoreEstimate, substantive.length, delayedOrTransferCount, independentRate);
	const daysSinceLast = lastAssessedAt ? (now - lastAssessedAt) / DAY_MS : 999;
	const distinctModes = modeStats.size;
	let confidence = "low";
	if (substantive.length >= 8 && delayedOrTransferCount >= 2 && distinctModes >= 2 && daysSinceLast <= 21 && independentRate >= .5) confidence = "high";
	else if (substantive.length >= 5 && (delayedOrTransferCount >= 1 || distinctModes >= 2) && daysSinceLast <= 35) confidence = "moderate";
	let trend = "steady";
	let whyChanged = {
		key: "steady_evidence",
		delta: 0,
		sampleCount: substantive.length
	};
	if (substantive.length >= 4) {
		const splitAt = Math.max(2, substantive.length - Math.min(3, Math.floor(substantive.length / 2)));
		const prior = substantive.slice(0, splitAt);
		const recent = substantive.slice(splitAt);
		const avg = (arr) => {
			let s = 0;
			let w = 0;
			for (const e of arr) {
				const m = effectiveEventMetrics(e, now);
				s += m.effectiveScore * m.weight;
				w += m.weight;
			}
			return s / Math.max(.001, w);
		};
		const delta = Math.round(avg(recent) - avg(prior));
		if (delta >= 6) {
			trend = "improving";
			const hasRecentDelayed = recent.some((e) => e.eventKind === "delayed_recall");
			const hasRecentTransfer = recent.some((e) => e.eventKind === "transfer" || e.conditions.novelContext);
			whyChanged = {
				key: hasRecentDelayed ? "up_delayed_recall" : hasRecentTransfer ? "up_transfer" : "up_practice",
				delta,
				sampleCount: recent.length
			};
		} else if (delta <= -6) {
			trend = "declining";
			whyChanged = {
				key: recent.filter((e) => e.conditions.hintUsed || e.conditions.aiAssisted).length > recent.length / 2 ? "down_scaffolding" : "down_errors",
				delta,
				sampleCount: recent.length
			};
		} else whyChanged = {
			key: "steady_evidence",
			delta,
			sampleCount: substantive.length
		};
	} else whyChanged = {
		key: "steady_evidence",
		delta: 0,
		sampleCount: substantive.length
	};
	const isStale = daysSinceLast > 180;
	const recentFailedAll = substantive.length >= 4 && substantive.slice(-2).every((e) => e.passed === false || (e.score ?? 100) < 55);
	const isContradictory = substantive.length >= 4 && (maxEffScore - minEffScore >= 40 || trend === "declining" && recentFailedAll);
	if (isStale || isContradictory) {
		confidence = "low";
		if (band === "proficient") band = "functional";
	}
	const strengths = [];
	const gaps = [];
	for (const [mode, stat] of modeStats.entries()) {
		const rate = stat.passed / stat.total;
		if (stat.total >= 2 && rate >= .75) strengths.push(`${mode}: ${Math.round(rate * 100)}% (${stat.passed}/${stat.total})`);
		else if (stat.total >= 2 && rate < .6) gaps.push(`${mode}: ${Math.round(rate * 100)}% (${stat.passed}/${stat.total})`);
	}
	if (delayedOrTransferCount >= 2 && strengths.length < 3) strengths.push(`დაყოვნებული გახსენება/გადატანა (${delayedOrTransferCount})`);
	if (delayedOrTransferCount === 0) gaps.push("საჭიროა დაყოვნებული გახსენება ან ახალ კონტექსტში გამოყენება");
	if (hintCount + aiCount > substantive.length * .45) gaps.push("ხშირი მინიშნება ან AI დახმარება — სცადე დამოუკიდებლად");
	if (isStale) gaps.push("მტკიცებულება მოძველებულია (180+ დღე) — საჭიროა განახლებული შემოწმება");
	if (isContradictory) gaps.push("შედეგებში არასტაბილური გაფანტვა ფიქსირდება — საჭიროა დამატებითი გადამოწმება");
	return {
		skill,
		band,
		confidence,
		scoreEstimate,
		evidenceCount: skillEvents.length,
		substantiveCount: substantive.length,
		evidenceTypes,
		sources,
		lastAssessedAt,
		trend,
		strengths,
		gaps,
		whyChanged,
		nextActivityId
	};
}
function computeSkillProfile(params) {
	const now = params.now ?? Date.now();
	const profileEvents = params.events.filter((e) => e.profileId === params.profile.id);
	const profileVocab = params.vocab.filter((v) => (v.profileId ?? "parent") === params.profile.id);
	const profileLessons = params.lessons.filter((l) => l.profileId === params.profile.id);
	const skills = SKILL_DIMENSIONS.map((skill) => estimateSkill(skill, profileEvents, profileVocab, profileLessons, params.progress, now));
	const assessed = skills.filter((s) => s.band !== "insufficient_evidence" && s.scoreEstimate !== null);
	let composite = {
		available: false,
		band: null,
		score: null,
		averageConfidence: "none",
		assessedSkillCount: assessed.length,
		totalSkillCount: SKILL_DIMENSIONS.length
	};
	if (assessed.length >= 2) {
		const avgScore = Math.round(assessed.reduce((sum, s) => sum + (s.scoreEstimate ?? 0), 0) / assessed.length);
		const confRank = {
			none: 0,
			low: 1,
			moderate: 2,
			high: 3
		};
		const avgConfNum = assessed.reduce((sum, s) => sum + confRank[s.confidence], 0) / assessed.length;
		composite = {
			available: true,
			band: avgScore >= 82 ? "proficient" : avgScore >= 70 ? "functional" : avgScore >= 48 ? "developing" : "foundational",
			score: avgScore,
			averageConfidence: avgConfNum >= 2.5 ? "high" : avgConfNum >= 1.6 ? "moderate" : "low",
			assessedSkillCount: assessed.length,
			totalSkillCount: SKILL_DIMENSIONS.length
		};
	}
	return {
		skills,
		composite,
		delayedRetention: computeDelayedRetention(profileEvents, params.profile.id),
		reviewQueue: analyzeReviewQueue(profileVocab, now)
	};
}
function computeRecommendations(params) {
	const now = params.now ?? Date.now();
	const ttsOk = params.ttsAvailable ?? canSpeak();
	const micOk = params.micAvailable ?? canListen();
	const canAudio = ttsOk && !params.prefs.preferNoAudio;
	const canMic = micOk && !params.prefs.preferNoMic;
	const canAiTutor = params.aiConsent && (params.profile.kind === "parent" || params.profile.permissions.aiTeacher);
	const skillByKey = new Map(params.skills.map((s) => [s.skill, s]));
	const profileEvents = params.events.filter((e) => e.profileId === params.profile.id);
	const sixHoursAgo = now - 216e5;
	const recentSourceCount = /* @__PURE__ */ new Map();
	const recentErrorsBySkill = /* @__PURE__ */ new Map();
	const weekAgo = now - 7 * DAY_MS;
	for (const e of profileEvents) {
		if (e.timestamp >= sixHoursAgo) recentSourceCount.set(e.source, (recentSourceCount.get(e.source) ?? 0) + 1);
		if (e.timestamp >= weekAgo && e.passed === false) recentErrorsBySkill.set(e.skill, (recentErrorsBySkill.get(e.skill) ?? 0) + 1);
	}
	const dismissed = new Set(params.prefs.dismissedRecs);
	const isSnoozed = (id) => (params.prefs.snoozedRecs[id] ?? 0) > now;
	const candidates = [
		{
			id: "review_vocab_due",
			skill: "vocabulary",
			source: "vocab_sm2",
			to: "/vocabulary",
			titleKey: "ლექსიკონის გამეორება (SM-2)",
			actionLabelKey: "გამეორების დაწყება",
			estMin: Math.min(15, Math.max(4, Math.ceil(Math.max(1, params.reviewQueue.dueTotal) * .8))),
			enabled: params.reviewQueue.dueTotal > 0 || params.reviewQueue.totalCount > 0,
			goals: [
				"general",
				"everyday_life",
				"reading_texts",
				"heritage_study"
			]
		},
		{
			id: "practice_cloze_transfer",
			skill: "grammar",
			source: "practice",
			to: "/practice",
			search: { tab: "cloze" },
			titleKey: "კონტექსტური გამოტოვებული სიტყვები",
			actionLabelKey: "კონტექსტის ვარჯიში",
			estMin: 6,
			enabled: true,
			goals: [
				"general",
				"reading_texts",
				"everyday_life"
			],
			prerequisites: ["vocabulary"]
		},
		{
			id: "practice_scramble_recall",
			skill: "vocabulary",
			source: "practice",
			to: "/practice",
			search: { tab: "scramble" },
			titleKey: "სიტყვის აწყობა და აქტიური გახსენება",
			actionLabelKey: "ასოების აწყობა",
			estMin: 5,
			enabled: true,
			goals: ["general", "everyday_life"]
		},
		{
			id: "reading_with_check",
			skill: "reading",
			source: "reader",
			to: "/read",
			titleKey: "კითხვა და თარგმანის შემოწმება",
			actionLabelKey: "კითხვაზე გადასვლა",
			estMin: 10,
			enabled: true,
			goals: [
				"general",
				"reading_texts",
				"heritage_study"
			],
			prerequisites: ["vocabulary"]
		},
		{
			id: "life_lesson_transfer",
			skill: "reading",
			source: "life_lesson",
			to: "/lesson",
			titleKey: "რეალური მასალის გაკვეთილი და ქვიზი",
			actionLabelKey: "გაკვეთილის გახსნა",
			estMin: 12,
			enabled: params.lessons.length > 0 || params.aiConsent,
			goals: [
				"general",
				"reading_texts",
				"everyday_life"
			]
		},
		{
			id: "writing_practice",
			skill: "writing",
			source: "write",
			to: params.lessons.length > 0 ? "/lesson" : "/write",
			titleKey: "წერისა და ასოების მოხაზვის პრაქტიკა",
			actionLabelKey: "წერის პრაქტიკა",
			estMin: 7,
			enabled: true,
			goals: ["general", "reading_texts"],
			prerequisites: ["vocabulary", "grammar"]
		},
		{
			id: "listening_walk",
			skill: "listening",
			source: "walk",
			to: "/walk",
			titleKey: "აუდიო გასეირნება (მოსმენა და პასუხი)",
			actionLabelKey: "მოსმენის დაწყება",
			estMin: 8,
			enabled: canAudio,
			goals: [
				"everyday_life",
				"conversation",
				"general"
			]
		},
		{
			id: "speaking_coach",
			skill: "speaking",
			source: "coach",
			to: "/coach",
			titleKey: "ხმამაღლა კითხვის მწვრთნელი",
			actionLabelKey: "კითხვა ხმამაღლა",
			estMin: 8,
			enabled: canAudio || canMic,
			goals: ["conversation", "everyday_life"],
			prerequisites: ["reading"]
		},
		{
			id: "pragmatic_tutor",
			skill: "pragmatic",
			source: "teacher",
			to: "/teacher",
			titleKey: "პრაქტიკული დიალოგი AI მასწავლებელთან",
			actionLabelKey: "დიალოგის დაწყება",
			estMin: 10,
			enabled: canAiTutor,
			goals: ["conversation", "everyday_life"],
			prerequisites: ["vocabulary", "grammar"]
		},
		{
			id: "grammar_roots",
			skill: "grammar",
			source: "roots",
			to: "/practice",
			search: { tab: "roots" },
			titleKey: "ებრაული ფესვებისა და სტრუქტურის ანალიზი",
			actionLabelKey: "ფესვების გახსნა",
			estMin: 6,
			enabled: true,
			goals: ["heritage_study", "reading_texts"]
		}
	];
	const availMin = Math.max(5, params.prefs.availableMinutes || params.profile.dailyGoalMin || 15);
	const scored = [];
	for (const c of candidates) {
		if (!c.enabled || dismissed.has(c.id) || isSnoozed(c.id)) continue;
		let score = 20;
		const reasons = [];
		const sk = skillByKey.get(c.skill);
		const recentErrors = recentErrorsBySkill.get(c.skill) ?? 0;
		if (c.id === "review_vocab_due") if (params.reviewQueue.overdue.length > 0) {
			score += 48 + Math.min(20, params.reviewQueue.overdue.length * 3);
			reasons.push({
				key: "reason_overdue_reviews",
				vars: { n: params.reviewQueue.overdue.length }
			});
		} else if (params.reviewQueue.dueToday.length > 0) {
			score += 36 + Math.min(14, params.reviewQueue.dueToday.length * 2);
			reasons.push({
				key: "reason_due_today",
				vars: { n: params.reviewQueue.dueToday.length }
			});
		} else score -= 10;
		if (sk) {
			if (sk.band === "foundational" || sk.band === "developing") {
				score += 24;
				reasons.push({
					key: "reason_weak_skill",
					vars: { skill: SKILL_SHORT_KEY[c.skill] }
				});
			} else if (sk.band === "insufficient_evidence") {
				score += 14;
				if (reasons.length === 0) reasons.push({
					key: "reason_insufficient_skill",
					vars: { skill: SKILL_SHORT_KEY[c.skill] }
				});
			}
			if (sk.trend === "declining") score += 14;
		}
		if (recentErrors >= 2) {
			score += Math.min(22, recentErrors * 5);
			reasons.push({
				key: "reason_recent_errors",
				vars: {
					n: recentErrors,
					skill: SKILL_SHORT_KEY[c.skill]
				}
			});
		}
		if (c.goals.includes(params.prefs.learningGoal)) {
			score += 15;
			reasons.push({
				key: "reason_goal_match",
				vars: { goal: GOAL_LABEL_KEY[params.prefs.learningGoal] }
			});
		}
		if (params.prefs.focusSkills.includes(c.skill)) score += 14;
		let prerequisitesNoteKey;
		if (c.prerequisites?.length) {
			if (c.prerequisites.find((p) => {
				const est = skillByKey.get(p);
				return est && est.band === "foundational" && (est.scoreEstimate ?? 0) < 42;
			}) === "vocabulary") {
				score -= 6;
				prerequisitesNoteKey = "პირველ რიგში სასურველია საბაზისო სიტყვების გამეორებაც";
			}
		}
		if (c.estMin <= availMin) {
			score += 8;
			if (reasons.length < 2) reasons.push({
				key: "reason_fits_time",
				vars: { min: c.estMin }
			});
		} else score -= Math.min(18, (c.estMin - availMin) * 2);
		const recentCount = recentSourceCount.get(c.source) ?? 0;
		if (recentCount >= 3) score -= (recentCount - 2) * 18;
		else if (recentCount === 0 && profileEvents.length > 0 && reasons.length < 2) {
			score += 5;
			reasons.push({ key: "reason_variety_switch" });
		}
		const topReasons = reasons.slice(0, 2);
		if (topReasons.length === 0) topReasons.push({
			key: "reason_fits_time",
			vars: { min: c.estMin }
		});
		scored.push({
			id: c.id,
			skill: c.skill,
			to: c.to,
			...c.search ? { search: c.search } : {},
			titleKey: c.titleKey,
			actionLabelKey: c.actionLabelKey,
			estMin: c.estMin,
			priorityScore: score,
			reasons: topReasons,
			...prerequisitesNoteKey ? { prerequisitesNoteKey } : {}
		});
	}
	return scored.sort((a, b) => b.priorityScore - a.priorityScore);
}
var PASSPORT_METHODOLOGY_VERSION = "lv-passport-v1.0";
var PASSPORT_RUBRIC_VERSION = "lv-rubric-v1.0";
var DEFAULT_AI_MODEL_VERSION = "gemini-4-hydrogen";
var DEFAULT_SHARE_SCOPE = {
	targetLanguages: ["he", "en"],
	includeSummary: true,
	includeTimeline: true,
	includeSamples: false,
	includePeerFeedback: true,
	includeSelfReport: true,
	includeAppealsNote: true
};
var CATEGORY_LABEL_KEY = {
	reading_comprehension: "კითხვის გაგება",
	listening_comprehension: "მოსმენის გაგება",
	writing_sample: "წერითი ნიმუში და შეფასება",
	speaking_interaction: "საუბარი და ინტერაქცია",
	vocabulary_context: "ლექსიკის გახსენება კონტექსტში",
	grammar_productive: "გრამატიკა პროდუქტიულ დავალებაში",
	mission_outcome: "პრაქტიკული მისიის შედეგი",
	peer_feedback: "პარტნიორის უკუკავშირი (არაოფიციალური)",
	self_report: "მოსწავლის თვითშეფასება"
};
var CLAIM_ORIGIN_LABEL_KEY = {
	app_estimated: "აპლიკაციის შეფასება",
	self_reported: "თვითშეფასება",
	peer_reviewed: "პარტნიორის შეფასება",
	externally_verified: "გარე ვერიფიცირებული სერტიფიკატი"
};
var ASSISTANCE_LABEL_KEY = {
	independent: "დამოუკიდებელი",
	hints: "მინიშნებებით",
	ai_assisted: "AI-დახმარებით",
	peer_assisted: "პარტნიორის დახმარებით"
};
var APPEAL_REASON_LABEL_KEY = {
	inaccurate_score: "უზუსტო ქულა",
	wrong_language: "არასწორი ენა",
	technical_glitch: "ტექნიკური ხარვეზი",
	unfair_assistance_flag: "დახმარების დონე არასწორია",
	other: "სხვა მიზეზი"
};
var PASSPORT_STORAGE_KEY = "lv.passport.v1";
var EMPTY_STORED = {
	profiles: {},
	snapshots: {},
	appeals: {}
};
var cache = EMPTY_STORED;
var loaded = false;
var subs = /* @__PURE__ */ new Set();
function load() {
	if (loaded || typeof window === "undefined") return;
	loaded = true;
	try {
		const raw = localStorage.getItem(PASSPORT_STORAGE_KEY);
		if (raw) {
			const parsed = JSON.parse(raw);
			cache = {
				profiles: parsed.profiles && typeof parsed.profiles === "object" ? parsed.profiles : {},
				snapshots: parsed.snapshots && typeof parsed.snapshots === "object" ? parsed.snapshots : {},
				appeals: parsed.appeals && typeof parsed.appeals === "object" ? parsed.appeals : {}
			};
		}
	} catch {
		cache = EMPTY_STORED;
	}
}
function commit(next) {
	cache = next;
	if (typeof window !== "undefined") try {
		localStorage.setItem(PASSPORT_STORAGE_KEY, JSON.stringify(cache));
	} catch {}
	subs.forEach((fn) => fn());
}
function subscribePassport(fn) {
	subs.add(fn);
	return () => subs.delete(fn);
}
function sanitizeAvatarUrl(url) {
	if (!url) return null;
	const trimmed = url.trim();
	if (!trimmed || trimmed.length > 2048) return null;
	if (/^https?:\/\//i.test(trimmed)) return trimmed;
	if (/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/i.test(trimmed)) return trimmed;
	return null;
}
function defaultPassportSettings(profileId, fallbackName = "") {
	return {
		profileId,
		displayName: fallbackName,
		avatarUrl: null,
		headline: "",
		targetLanguages: ["he", "en"],
		selectedSampleIds: [],
		nextGoals: [],
		visibilityDefaults: { ...DEFAULT_SHARE_SCOPE },
		updatedAt: 0
	};
}
function getPassportSettings(profileId, fallbackName = "") {
	load();
	const stored = cache.profiles[profileId];
	if (!stored) return defaultPassportSettings(profileId, fallbackName);
	return {
		...defaultPassportSettings(profileId, fallbackName),
		...stored,
		profileId,
		displayName: stored.displayName || fallbackName,
		avatarUrl: sanitizeAvatarUrl(stored.avatarUrl),
		visibilityDefaults: {
			...DEFAULT_SHARE_SCOPE,
			...stored.visibilityDefaults ?? {}
		}
	};
}
function usePassportSettings(profileId, fallbackName = "") {
	const stored = (0, import_react.useSyncExternalStore)(subscribePassport, () => {
		load();
		return cache;
	}, () => EMPTY_STORED).profiles[profileId];
	if (!stored) return defaultPassportSettings(profileId, fallbackName);
	return {
		...defaultPassportSettings(profileId, fallbackName),
		...stored,
		profileId,
		displayName: stored.displayName || fallbackName,
		avatarUrl: sanitizeAvatarUrl(stored.avatarUrl),
		visibilityDefaults: {
			...DEFAULT_SHARE_SCOPE,
			...stored.visibilityDefaults ?? {}
		}
	};
}
function updatePassportSettings(profileId, patch, fallbackName = "") {
	load();
	const prev = getPassportSettings(profileId, fallbackName);
	const next = {
		...prev,
		...patch,
		profileId,
		avatarUrl: patch.avatarUrl !== void 0 ? sanitizeAvatarUrl(patch.avatarUrl) : prev.avatarUrl,
		targetLanguages: patch.targetLanguages && patch.targetLanguages.length > 0 ? [...new Set(patch.targetLanguages)].filter((l) => l === "he" || l === "en" || l === "ka") : prev.targetLanguages,
		updatedAt: Date.now()
	};
	commit({
		...cache,
		profiles: {
			...cache.profiles,
			[profileId]: next
		}
	});
	return next;
}
function getPassportAppeals(profileId) {
	load();
	return cache.appeals[profileId] ?? [];
}
function usePassportAppeals(profileId) {
	return (0, import_react.useSyncExternalStore)(subscribePassport, () => {
		load();
		return cache;
	}, () => EMPTY_STORED).appeals[profileId] ?? [];
}
function savePassportAppeal(profileId, input) {
	load();
	const now = Date.now();
	const list = cache.appeals[profileId] ?? [];
	const existing = list.find((a) => a.evidenceSourceKey === input.evidenceSourceKey);
	const record = {
		id: existing?.id ?? `apl_${now}_${Math.random().toString(36).slice(2, 8)}`,
		profileId,
		evidenceSourceKey: input.evidenceSourceKey,
		reason: input.reason,
		explanation: input.explanation.trim().slice(0, 1e3),
		status: input.excludeFromSummary ? "excluded_from_summary" : "submitted",
		excludeFromSummary: input.excludeFromSummary,
		createdAt: existing?.createdAt ?? now,
		updatedAt: now
	};
	const nextList = [record, ...list.filter((a) => a.evidenceSourceKey !== input.evidenceSourceKey)];
	commit({
		...cache,
		appeals: {
			...cache.appeals,
			[profileId]: nextList
		}
	});
	return record;
}
function removePassportAppeal(profileId, evidenceSourceKey) {
	load();
	const list = (cache.appeals[profileId] ?? []).filter((a) => a.evidenceSourceKey !== evidenceSourceKey);
	commit({
		...cache,
		appeals: {
			...cache.appeals,
			[profileId]: list
		}
	});
}
function getPassportSnapshots(profileId) {
	load();
	return cache.snapshots[profileId] ?? [];
}
function upsertPassportSnapshots(profileId, items) {
	load();
	const existing = cache.snapshots[profileId] ?? [];
	const byKey = /* @__PURE__ */ new Map();
	for (const item of existing) byKey.set(`${item.sourceKey}::${item.rubricVersion}`, item);
	let added = false;
	for (const item of items) {
		const key = `${item.sourceKey}::${item.rubricVersion}`;
		if (!byKey.has(key)) {
			byKey.set(key, item);
			added = true;
		}
	}
	if (!added) return;
	const merged = [...byKey.values()].sort((a, b) => b.date - a.date).slice(0, 500);
	commit({
		...cache,
		snapshots: {
			...cache.snapshots,
			[profileId]: merged
		}
	});
}
function replacePassportState(profileId, data) {
	load();
	commit({
		profiles: data.settings ? {
			...cache.profiles,
			[profileId]: data.settings
		} : cache.profiles,
		snapshots: data.snapshots ? {
			...cache.snapshots,
			[profileId]: data.snapshots
		} : cache.snapshots,
		appeals: data.appeals ? {
			...cache.appeals,
			[profileId]: data.appeals
		} : cache.appeals
	});
}
function clearAllPassportData() {
	load();
	commit(EMPTY_STORED);
}
function resolveAssistance(ev) {
	if (ev.source === "exchange") return "peer_assisted";
	if (ev.conditions.aiAssisted) return "ai_assisted";
	if (ev.conditions.hintUsed || (ev.conditions.retries ?? 0) > 0) return "hints";
	return "independent";
}
function resolveCategory(ev) {
	if (ev.eventKind === "self_report" || ev.source === "self_report") return "self_report";
	if (ev.source === "exchange") return "peer_feedback";
	if (ev.source === "missions") return "mission_outcome";
	switch (ev.skill) {
		case "reading": return "reading_comprehension";
		case "listening": return "listening_comprehension";
		case "writing": return "writing_sample";
		case "speaking":
		case "pronunciation": return "speaking_interaction";
		case "vocabulary": return "vocabulary_context";
		case "grammar": return "grammar_productive";
		default: return ev.conditions.mode === "writing" ? "writing_sample" : ev.conditions.mode === "conversation" ? "speaking_interaction" : "mission_outcome";
	}
}
function resolveSourceRoute(source) {
	switch (source) {
		case "vocab_sm2": return "/vocabulary";
		case "practice":
		case "roots":
		case "alphabet": return "/practice";
		case "reader": return "/read";
		case "life_lesson": return "/lesson";
		case "write": return "/write";
		case "coach": return "/coach";
		case "walk": return "/walk";
		case "teacher": return "/teacher";
		case "exchange": return "/exchange";
		case "missions": return "/missions";
		case "self_report": return "/intelligence";
	}
}
function resolveAssessmentMethod(ev) {
	if (ev.skill === "pronunciation" && ev.conditions.transcriptOnly === false) return "აკუსტიკური გამოთქმის ანალიზი (Azure Speech)";
	if (ev.source === "vocab_sm2") return ev.eventKind === "delayed_recall" ? "SM-2 დაყოვნებული გახსენება" : "SM-2 ლექსიკური შემოწმება";
	if (ev.source === "missions") return ev.conditions.aiAssisted ? "მისიის სიმულაცია + AI შეფასება" : "მისიის სტანდარტული რუბრიკა (სიმულაცია)";
	if (ev.source === "life_lesson") return ev.eventKind === "transfer" ? "ტექსტის გაგების ქვიზი (Life-to-Lesson)" : "დავალება ტექსტურ მასალაზე";
	if (ev.source === "exchange") return "ენის გაცვლის პარტნიორული პრაქტიკა";
	if (ev.source === "coach" || ev.source === "teacher") return ev.conditions.aiAssisted ? "AI მასწავლებლის სავარჯიშო შეფასება" : "ტექსტური ტრანსკრიპტის შემოწმება";
	if (ev.source === "walk") return "აუდიო მოსმენისა და გახსენების შემოწმება";
	if (ev.source === "self_report") return "მოსწავლის თვითშეფასება";
	return "ავტომატური სავარჯიშოს შემოწმება";
}
function resolveLimitations(ev) {
	if (ev.skill === "pronunciation" && ev.conditions.transcriptOnly !== false) return "ტრანსკრიპტზე დაფუძნებული შემოწმება — აკუსტიკური ფონეტიკური ანალიზი არ ჩატარებულა.";
	if (ev.skill === "speaking" && ev.conditions.transcriptOnly === true) return "საუბრის ტრანსკრიპტის შემოწმება — აკუსტიკური და ფონეტიკური ანალიზი არ ჩატარებულა.";
	if (ev.skill === "pronunciation" && ev.conditions.transcriptOnly === false) return "ავტომატური აკუსტიკური შეფასება; ენის მიხედვით მეტრიკები შეიძლება ნაწილობრივი იყოს.";
	if (ev.source === "exchange") return "პარტნიორული / თვითრეფლექსიური შეფასება — არ წარმოადგენს ოფიციალურ ტესტს.";
	if (ev.source === "missions") return "სიმულაციური სცენარი დაცულ გარემოში — არა რეალური გარე გამოცდა.";
	if (ev.eventKind === "completion" || ev.eventKind === "exposure") return "მხოლოდ დასრულების/გაცნობის ჩანაწერი — ცოდნის დონეს დამოუკიდებლად არ ადასტურებს.";
	if (ev.conditions.aiAssisted) return "AI-დახმარებით შეფასებული სავარჯიშო — აპლიკაციის შეფასება, არა აკრედიტებული გამოცდა.";
	if (ev.conditions.hintUsed || (ev.conditions.retries ?? 0) > 0) return "შესრულებულია მინიშნებით ან განმეორებითი ცდებით.";
	return "ერთეული სავარჯიშო ცდა აპლიკაციაში — საჭიროებს განმეორებით დადასტურებას დროში.";
}
function isTranscriptOnlySpeechEvent(ev) {
	if (ev.conditions.transcriptOnly === true && (ev.skill === "pronunciation" || ev.skill === "speaking")) return true;
	return ev.skill === "pronunciation" && ev.conditions.transcriptOnly !== false;
}
function isSelfRatedExchangeEvent(ev) {
	return ev.source === "exchange" && Boolean(ev.conditions.confidenceRated);
}
function resolveEventConfidence(ev) {
	if (ev.eventKind === "self_report" || ev.source === "self_report") return "none";
	if (isTranscriptOnlySpeechEvent(ev)) return "none";
	if (ev.score === null || ev.eventKind === "exposure" || ev.eventKind === "completion") return "low";
	if (isSelfRatedExchangeEvent(ev)) return "low";
	if (ev.eventKind === "transfer" || ev.eventKind === "delayed_recall") return ev.conditions.aiAssisted || ev.conditions.hintUsed ? "moderate" : "high";
	return ev.conditions.aiAssisted ? "low" : "moderate";
}
function eventToEvidenceItem(ev) {
	if (ev.eventKind === "self_report" || ev.source === "self_report") return null;
	const isTranscriptOnlySpeech = isTranscriptOnlySpeechEvent(ev);
	const isSelfRatedExchange = isSelfRatedExchangeEvent(ev);
	const assistance = resolveAssistance(ev);
	const category = resolveCategory(ev);
	const isCompletionOnly = ev.eventKind === "completion" || ev.eventKind === "exposure" || ev.score === null || isSelfRatedExchange;
	const resultSummary = isTranscriptOnlySpeech ? "ტექსტური ტრანსკრიპტის ცდა (აკუსტიკური ქულა შეუფასებელია)" : isSelfRatedExchange ? "მოსწავლის თვითრეფლექსია გაცვლის სესიაზე (ქულის გარეშე)" : ev.score !== null ? `${ev.score}/100${ev.passed === true ? " · ჩაბარებულია" : ev.passed === false ? " · საჭიროებს გამეორებას" : ""}` : isCompletionOnly ? "დაფიქსირდა დასრულება/გაცნობა (ქულის გარეშე)" : "შედეგი ჩანიშნულია";
	return {
		sourceKey: `ev:${ev.id}`,
		skill: ev.skill,
		language: ev.targetLang,
		category,
		claimOrigin: "app_estimated",
		assistanceLevel: assistance,
		taskContext: ev.summary?.trim() || `${ev.source} (${ev.skill})`,
		date: ev.timestamp,
		assessmentMethod: resolveAssessmentMethod(ev),
		resultSummary,
		score: isTranscriptOnlySpeech || isSelfRatedExchange ? null : ev.score,
		passed: isTranscriptOnlySpeech || isSelfRatedExchange ? null : ev.passed,
		confidence: resolveEventConfidence(ev),
		limitations: resolveLimitations(ev),
		rubricVersion: PASSPORT_RUBRIC_VERSION,
		modelVersion: ev.skill === "pronunciation" && ev.conditions.transcriptOnly === false ? "azure_speech" : ev.conditions.aiAssisted ? DEFAULT_AI_MODEL_VERSION : null,
		sourceRoute: resolveSourceRoute(ev.source),
		sampleExcerpt: null,
		sampleEligible: false,
		completionOnly: isCompletionOnly || isTranscriptOnlySpeech
	};
}
function deduplicateEvents(events, profileId, completedMissionIds) {
	const seenFingerprints = /* @__PURE__ */ new Set();
	const out = [];
	for (const ev of events) {
		if (ev.profileId !== profileId) continue;
		if (ev.source === "missions" && ev.eventKind === "completion" && ev.itemId?.startsWith("mission:") && completedMissionIds.has(ev.itemId.slice(8))) continue;
		if (ev.itemId) {
			const minuteBucket = Math.floor(ev.timestamp / 6e4);
			const fp = `${ev.source}|${ev.skill}|${ev.eventKind}|${ev.targetLang}|${ev.itemId}|${minuteBucket}`;
			if (seenFingerprints.has(fp)) continue;
			seenFingerprints.add(fp);
		}
		out.push(ev);
	}
	return out;
}
function compilePassportEvidence(params) {
	const byKey = /* @__PURE__ */ new Map();
	const completedMissions = (params.missions ?? []).filter((m) => m.profileId === params.profileId && m.status === "completed");
	const completedMissionIds = new Set(completedMissions.map((m) => m.missionId));
	const dedupedEvents = deduplicateEvents(params.events, params.profileId, completedMissionIds);
	for (const ev of dedupedEvents) {
		const item = eventToEvidenceItem(ev);
		if (item) byKey.set(item.sourceKey, item);
	}
	for (const lesson of params.lessons ?? []) {
		if (lesson.profileId !== params.profileId) continue;
		for (const [taskIdxStr, draft] of Object.entries(lesson.writingDrafts ?? {})) {
			const clean = draft.trim();
			if (clean.length < 12) continue;
			const sourceKey = `lesson-draft:${lesson.id}:${taskIdxStr}`;
			if (byKey.has(sourceKey)) continue;
			byKey.set(sourceKey, {
				sourceKey,
				skill: "writing",
				language: lesson.sourceLang,
				category: "writing_sample",
				claimOrigin: "app_estimated",
				assistanceLevel: "independent",
				taskContext: `${lesson.title} — წერითი დავალება #${Number(taskIdxStr) + 1}`,
				date: lesson.updatedAt,
				assessmentMethod: "მოსწავლის წერითი ნამუშევარი (Life-to-Lesson)",
				resultSummary: `${clean.length} სიმბოლო · მზადაა პორტფოლიოს ნიმუშად არჩევისთვის`,
				score: null,
				passed: null,
				confidence: "low",
				limitations: "სამუშაო ნიმუში ავტომატური ქულის გარეშე; ჩანს გაზიარებისას მხოლოდ შენი თანხმობით.",
				rubricVersion: PASSPORT_RUBRIC_VERSION,
				modelVersion: null,
				sourceRoute: "/lesson",
				sampleExcerpt: clean.slice(0, 420),
				sampleEligible: true,
				completionOnly: true
			});
		}
	}
	for (const attempt of completedMissions) {
		const pub = getPublicMission(attempt.missionId);
		const sourceKey = `mission:${attempt.attemptId}`;
		const lastLearnerTurn = [...attempt.transcript].reverse().find((turn) => turn.role === "learner" && turn.text.trim().length >= 8);
		const assistance = attempt.evaluationMode === "ai_assisted" ? "ai_assisted" : attempt.difficulty === "supported" || attempt.hintsUsed > 0 || attempt.retriesCount > 0 ? "hints" : "independent";
		const hasScore = typeof attempt.score === "number" && Number.isFinite(attempt.score);
		const score = hasScore ? attempt.score : null;
		byKey.set(sourceKey, {
			sourceKey,
			skill: pub?.requiredSkills[0] ?? "pragmatic",
			language: attempt.targetLang,
			category: "mission_outcome",
			claimOrigin: "app_estimated",
			assistanceLevel: assistance,
			taskContext: pub ? pub.title.ka : attempt.missionId,
			date: attempt.completedAt ?? attempt.updatedAt,
			assessmentMethod: attempt.evaluationMode === "ai_assisted" ? "სცენარული მისია + AI შეფასება (სიმულაცია)" : "სცენარული მისიის რუბრიკა (სიმულაცია)",
			resultSummary: hasScore ? `${score}/100 · ${attempt.independentPass ? "დამოუკიდებლად შესრულებული" : "პრაქტიკული დასრულება"}` : "მისიის დასრულება (ქულის გარეშე)",
			score,
			passed: hasScore ? score >= 70 : null,
			confidence: !hasScore ? "low" : attempt.independentPass ? "high" : "moderate",
			limitations: "სიმულაციური პრაქტიკა LinguaVision-ში — არ წარმოადგენს რეალურ გარე გამოცდას.",
			rubricVersion: PASSPORT_RUBRIC_VERSION,
			modelVersion: attempt.evaluationMode === "ai_assisted" ? DEFAULT_AI_MODEL_VERSION : null,
			sourceRoute: "/missions",
			sampleExcerpt: lastLearnerTurn ? lastLearnerTurn.text.trim().slice(0, 320) : null,
			sampleEligible: Boolean(lastLearnerTurn),
			completionOnly: !hasScore
		});
	}
	for (const snap of params.historicalSnapshots ?? []) {
		if (snap.rubricVersion !== "lv-rubric-v1.0") continue;
		if (!byKey.has(snap.sourceKey)) byKey.set(snap.sourceKey, {
			...snap,
			claimOrigin: snap.claimOrigin === "externally_verified" ? "app_estimated" : snap.claimOrigin
		});
	}
	const peerItems = [];
	const seenPeerKeys = /* @__PURE__ */ new Set();
	for (const pf of params.peerFeedback ?? []) {
		if (!pf.id?.trim()) continue;
		const hasValidRating = typeof pf.rating === "number" && pf.rating >= 1 && pf.rating <= 5;
		const hasBadges = Array.isArray(pf.badges) && pf.badges.length > 0;
		const excerpt = pf.sharedHighlight?.trim() || pf.comment?.trim() || null;
		if (!hasValidRating && !hasBadges && !excerpt) continue;
		const sourceKey = `peer:${pf.id.trim()}`;
		if (seenPeerKeys.has(sourceKey)) continue;
		seenPeerKeys.add(sourceKey);
		peerItems.push({
			sourceKey,
			skill: "pragmatic",
			language: pf.targetLang,
			category: "peer_feedback",
			claimOrigin: "peer_reviewed",
			assistanceLevel: "peer_assisted",
			taskContext: pf.matchId ? `ენის გაცვლის პარტნიორის უკუკავშირი (სესია ${pf.matchId.slice(0, 8)})` : "ენის გაცვლის პარტნიორის უკუკავშირი",
			date: pf.createdAt,
			assessmentMethod: "პარტნიორული უკუკავშირი (არაოფიციალური)",
			resultSummary: [hasValidRating ? `შეფასება: ${pf.rating}/5` : null, hasBadges ? pf.badges.join(", ") : null].filter(Boolean).join(" · ") || "გაზიარებული პარტნიორული შთაბეჭდილება",
			score: null,
			passed: null,
			confidence: "low",
			limitations: "პარტნიორის სუბიექტური უკუკავშირი — არ არის ოფიციალური ქულა ან სერტიფიკატი.",
			rubricVersion: PASSPORT_RUBRIC_VERSION,
			modelVersion: null,
			sourceRoute: "/exchange",
			sampleExcerpt: excerpt ? excerpt.slice(0, 320) : null,
			sampleEligible: Boolean(excerpt)
		});
	}
	const timeline = [...byKey.values()].sort((a, b) => b.date - a.date);
	const workSamples = timeline.filter((item) => item.sampleEligible && item.sampleExcerpt);
	return {
		timeline,
		peerFeedback: peerItems.sort((a, b) => b.date - a.date),
		workSamples
	};
}
function buildCompositeForSkills(skills) {
	const assessed = skills.filter((s) => s.band !== "insufficient_evidence" && s.scoreEstimate !== null);
	if (assessed.length < 2) return {
		available: false,
		band: null,
		score: null,
		averageConfidence: "none",
		assessedSkillCount: assessed.length,
		totalSkillCount: SKILL_DIMENSIONS.length
	};
	const avgScore = Math.round(assessed.reduce((sum, s) => sum + (s.scoreEstimate ?? 0), 0) / assessed.length);
	const confRank = {
		none: 0,
		low: 1,
		moderate: 2,
		high: 3
	};
	const avgConfNum = assessed.reduce((sum, s) => sum + confRank[s.confidence], 0) / assessed.length;
	const averageConfidence = avgConfNum >= 2.5 ? "high" : avgConfNum >= 1.6 ? "moderate" : "low";
	const proficientOrFunctionalCount = assessed.filter((s) => s.band === "proficient" || s.band === "functional").length;
	const hasProficientSkill = assessed.some((s) => s.band === "proficient");
	let band = avgScore >= 82 ? "proficient" : avgScore >= 70 ? "functional" : avgScore >= 48 ? "developing" : "foundational";
	if (band === "proficient" && (averageConfidence === "low" || !hasProficientSkill || proficientOrFunctionalCount < assessed.length)) band = "functional";
	return {
		available: true,
		band,
		score: avgScore,
		averageConfidence,
		assessedSkillCount: assessed.length,
		totalSkillCount: SKILL_DIMENSIONS.length
	};
}
function buildLanguagePassport(params) {
	const now = params.now ?? Date.now();
	const appeals = params.appeals ?? [];
	const excludedKeys = new Set(appeals.filter((a) => a.excludeFromSummary).map((a) => a.evidenceSourceKey));
	const completedMissionIds = new Set((params.missions ?? []).filter((m) => m.profileId === params.profile.id && m.status === "completed").map((m) => m.missionId));
	const activeEvents = deduplicateEvents(params.events, params.profile.id, completedMissionIds).filter((ev) => !excludedKeys.has(`ev:${ev.id}`));
	const compiled = compilePassportEvidence({
		profileId: params.profile.id,
		events: params.events,
		lessons: params.lessons,
		...params.missions ? { missions: params.missions } : {},
		...params.peerFeedback ? { peerFeedback: params.peerFeedback } : {},
		...params.historicalSnapshots ? { historicalSnapshots: params.historicalSnapshots } : {}
	});
	const visibleTimeline = compiled.timeline.filter((item) => !excludedKeys.has(item.sourceKey));
	const languages = params.settings.targetLanguages.length > 0 ? params.settings.targetLanguages : ["he"];
	const languageSections = languages.map((lang) => {
		const langEvents = activeEvents.filter((e) => e.targetLang === lang);
		const langVocab = params.vocab.filter((v) => (v.profileId ?? "parent") === params.profile.id && v.src === lang);
		const langLessons = params.lessons.filter((l) => l.profileId === params.profile.id && l.sourceLang === lang);
		const langTimeline = visibleTimeline.filter((item) => item.language === lang);
		const skills = SKILL_DIMENSIONS.map((skill) => estimateSkill(skill, langEvents, langVocab, langLessons, params.progress, now));
		const composite = buildCompositeForSkills(skills);
		const strengths = skills.filter((s) => s.band === "functional" || s.band === "proficient").flatMap((s) => s.strengths.slice(0, 1)).slice(0, 4);
		const autoGoals = skills.filter((s) => s.band === "insufficient_evidence" || s.band === "foundational" || s.band === "developing").slice(0, 3).map((s) => s.skill);
		const lastAssessedAt = langTimeline[0]?.date ?? null;
		const substantiveCount = langTimeline.filter((i) => !i.completionOnly && i.score !== null && i.confidence !== "none").length;
		return {
			language: lang,
			skills,
			composite,
			evidenceCount: langTimeline.length,
			substantiveCount,
			strengths,
			nextGoals: autoGoals,
			lastAssessedAt
		};
	});
	const lastUpdatedAt = Math.max(0, params.settings.updatedAt, visibleTimeline[0]?.date ?? 0, params.intelPrefs.selfReportedUpdatedAt ?? 0) || null;
	return {
		profileId: params.profile.id,
		displayName: params.settings.displayName || params.profile.name,
		avatarUrl: params.settings.avatarUrl,
		headline: params.settings.headline,
		targetLanguages: languages,
		methodologyVersion: PASSPORT_METHODOLOGY_VERSION,
		rubricVersion: PASSPORT_RUBRIC_VERSION,
		lastUpdatedAt,
		selfReported: {
			level: params.intelPrefs.selfReportedLevel,
			updatedAt: params.intelPrefs.selfReportedUpdatedAt,
			origin: "self_reported"
		},
		languageSections,
		evidenceTimeline: visibleTimeline,
		peerFeedback: compiled.peerFeedback.filter((p) => !excludedKeys.has(p.sourceKey)),
		externallyVerified: [],
		workSamples: compiled.workSamples.filter((s) => !excludedKeys.has(s.sourceKey)),
		appeals,
		excludedCount: excludedKeys.size,
		userGoals: params.settings.nextGoals
	};
}
function isAllowedLang(v) {
	return v === "he" || v === "en" || v === "ka";
}
function sanitizeShareScope(scope) {
	const s = scope && typeof scope === "object" ? scope : {};
	const rawLangs = Array.isArray(s["targetLanguages"]) ? s["targetLanguages"] : [];
	return {
		targetLanguages: [...new Set(rawLangs.filter(isAllowedLang))],
		includeSummary: s["includeSummary"] === true,
		includeTimeline: s["includeTimeline"] === true,
		includeSamples: s["includeSamples"] === true,
		includePeerFeedback: s["includePeerFeedback"] === true,
		includeSelfReport: s["includeSelfReport"] === true,
		includeAppealsNote: s["includeAppealsNote"] === true
	};
}
function computeSnapshotDigest(snapshot) {
	const canonical = JSON.stringify({
		methodologyVersion: snapshot.methodologyVersion,
		rubricVersion: snapshot.rubricVersion,
		scope: snapshot.scope,
		sectionScores: snapshot.languageSections.map((sec) => ({
			l: sec.language,
			c: sec.composite.score,
			s: sec.skills.map((sk) => [
				sk.skill,
				sk.band,
				sk.scoreEstimate,
				sk.substantiveCount
			])
		})),
		evidenceSourceKeys: snapshot.evidenceSourceKeys ?? [],
		excludedAppealsCount: snapshot.excludedAppealsCount
	});
	let h1 = 2166136261;
	let h2 = 2654435769;
	for (let i = 0; i < canonical.length; i++) {
		const ch = canonical.charCodeAt(i);
		h1 ^= ch;
		h1 = Math.imul(h1, 16777619) >>> 0;
		h2 ^= ch + i;
		h2 = Math.imul(h2, 2246822507) >>> 0;
	}
	return `lvsnap_${h1.toString(16).padStart(8, "0")}${h2.toString(16).padStart(8, "0")}`;
}
/**
* Canonical privacy/scope enforcement shared identically by owner preview,
* server snapshot creation, and public recipient verification.
*/
function enforcePassportShareScope(snapshot, rawScope) {
	const cleanScope = sanitizeShareScope(rawScope);
	const allowedLangs = new Set(cleanScope.targetLanguages);
	const hasAnyLang = allowedLangs.size > 0;
	const approvedSampleKeys = new Set((snapshot.selectedSamples ?? []).map((item) => item.sourceKey));
	const languageSections = hasAnyLang && cleanScope.includeSummary ? (snapshot.languageSections ?? []).filter((sec) => allowedLangs.has(sec.language)) : [];
	const evidenceTimeline = hasAnyLang && cleanScope.includeTimeline ? (snapshot.evidenceTimeline ?? []).filter((item) => allowedLangs.has(item.language)).slice(0, 60).map((item) => ({
		...item,
		claimOrigin: item.claimOrigin === "externally_verified" ? "app_estimated" : item.claimOrigin,
		sampleExcerpt: cleanScope.includeSamples && approvedSampleKeys.has(item.sourceKey) ? item.sampleExcerpt : null
	})) : [];
	const selectedSamples = hasAnyLang && cleanScope.includeSamples ? (snapshot.selectedSamples ?? []).filter((item) => allowedLangs.has(item.language) && approvedSampleKeys.has(item.sourceKey) && item.sampleEligible && Boolean(item.sampleExcerpt)) : [];
	const peerFeedback = hasAnyLang && cleanScope.includePeerFeedback ? (snapshot.peerFeedback ?? []).filter((item) => allowedLangs.has(item.language)).slice(0, 20).map((item) => ({
		...item,
		claimOrigin: "peer_reviewed",
		score: null,
		passed: null
	})) : [];
	const evidenceSourceKeys = [.../* @__PURE__ */ new Set([
		...evidenceTimeline.map((i) => i.sourceKey),
		...selectedSamples.map((i) => i.sourceKey),
		...peerFeedback.map((i) => i.sourceKey)
	])];
	const base = {
		schemaVersion: "lv-shared-passport-v1",
		isOfficialCertificate: false,
		portfolioType: "shared_learning_portfolio",
		methodologyVersion: PASSPORT_METHODOLOGY_VERSION,
		rubricVersion: PASSPORT_RUBRIC_VERSION,
		generatedAt: Number.isFinite(snapshot.generatedAt) ? snapshot.generatedAt : Date.now(),
		lastUpdatedAt: snapshot.lastUpdatedAt ?? null,
		learner: {
			displayName: String(snapshot.learner?.displayName ?? "").slice(0, 100),
			avatarUrl: sanitizeAvatarUrl(snapshot.learner?.avatarUrl),
			headline: String(snapshot.learner?.headline ?? "").slice(0, 180)
		},
		scope: cleanScope,
		selfReported: hasAnyLang && cleanScope.includeSelfReport && snapshot.selfReported ? {
			level: snapshot.selfReported.level,
			updatedAt: snapshot.selfReported.updatedAt,
			origin: "self_reported"
		} : null,
		languageSections,
		evidenceTimeline,
		selectedSamples,
		peerFeedback,
		externallyVerified: [],
		userGoals: hasAnyLang ? (snapshot.userGoals ?? []).slice(0, 10) : [],
		excludedAppealsCount: hasAnyLang && cleanScope.includeAppealsNote ? Math.max(0, snapshot.excludedAppealsCount ?? 0) : 0,
		methodologyNotice: "LinguaVision shared learning portfolio. App-estimated bands are computed from observed attempts and delayed recall (minimum 3 substantive attempts per skill); not an official CEFR exam or accredited certificate.",
		evidenceSourceKeys
	};
	return {
		...base,
		snapshotDigest: computeSnapshotDigest(base)
	};
}
/**
* Produces the exact privacy-filtered portfolio payload stored inside a share link snapshot.
* Private tutor chats, raw recordings, private session notes, and unapproved work samples
* are NEVER included.
*/
function buildShareablePassportSnapshot(passport, scope, selectedSampleIds, now = Date.now()) {
	const cleanScope = sanitizeShareScope(scope);
	const allowedLangs = new Set(cleanScope.targetLanguages);
	const approvedSamples = new Set(selectedSampleIds);
	const selectedSamples = cleanScope.includeSamples ? passport.workSamples.filter((item) => allowedLangs.has(item.language) && approvedSamples.has(item.sourceKey)) : [];
	return enforcePassportShareScope({
		schemaVersion: "lv-shared-passport-v1",
		isOfficialCertificate: false,
		portfolioType: "shared_learning_portfolio",
		methodologyVersion: passport.methodologyVersion,
		rubricVersion: passport.rubricVersion,
		generatedAt: now,
		lastUpdatedAt: passport.lastUpdatedAt,
		learner: {
			displayName: passport.displayName,
			avatarUrl: passport.avatarUrl,
			headline: passport.headline
		},
		scope: cleanScope,
		selfReported: passport.selfReported,
		languageSections: passport.languageSections,
		evidenceTimeline: passport.evidenceTimeline,
		selectedSamples,
		peerFeedback: passport.peerFeedback,
		externallyVerified: [],
		userGoals: passport.userGoals,
		excludedAppealsCount: passport.excludedCount,
		methodologyNotice: ""
	}, cleanScope);
}
//#endregion
export { getLearningEvents as A, resolveExampleSentence as B, clearAllPassportData as C, dismissRecommendation as D, computeSkillProfile as E, mergeLearningEvents as F, speak as G, sanitizeShareScope as H, recordLearningEvent as I, upsertPassportSnapshots as J, updateIntelligencePrefs as K, removePassportAppeal as L, getPassportSettings as M, getPassportSnapshots as N, enforcePassportShareScope as O, listenOnce as P, usePassportSettings as Q, replaceIntelligenceState as R, clearAllIntelligence as S, computeRecommendations as T, savePassportAppeal as U, restoreRecommendation as V, snoozeRecommendation as W, useLearningEvents as X, useIntelligencePrefs as Y, usePassportAppeals as Z, analyzeReviewQueue as _, CLAIM_ORIGIN_LABEL_KEY as a, canListen as b, EVENT_KIND_LABEL_KEY as c, SELF_LEVEL_LABEL_KEY as d, SKILL_DIMENSIONS as f, TREND_LABEL_KEY as g, SOURCE_LABEL_KEY as h, CATEGORY_LABEL_KEY as i, getPassportAppeals as j, getIntelligencePrefs as k, GOAL_LABEL_KEY as l, SKILL_SHORT_KEY as m, ASSISTANCE_LABEL_KEY as n, CONFIDENCE_LABEL_KEY as o, SKILL_LABEL_KEY as p, updatePassportSettings as q, BAND_LABEL_KEY as r, DEFAULT_SHARE_SCOPE as s, APPEAL_REASON_LABEL_KEY as t, PASSPORT_RUBRIC_VERSION as u, buildLanguagePassport as v, clearIntelligenceForProfile as w, canSpeak as x, buildShareablePassportSnapshot as y, replacePassportState as z };
