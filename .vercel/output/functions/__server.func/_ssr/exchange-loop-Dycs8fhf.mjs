//#region node_modules/.nitro/vite/services/ssr/assets/exchange-loop-Dycs8fhf.js
var CONSTRUCTIVE_BADGES = [
	{
		id: "friendly",
		label: "მეგობრული"
	},
	{
		id: "helpful",
		label: "დამხმარე"
	},
	{
		id: "reliable",
		label: "სანდო"
	},
	{
		id: "patient",
		label: "მომთმენი"
	},
	{
		id: "good_teacher",
		label: "კარგი მასწავლებელი"
	}
];
var SELF_REFLECTION_PROMPTS = [
	"რა იყო დღევანდელ საუბარში ყველაზე ბუნებრივი ფრაზა, რომელიც გამოიყენე?",
	"რომელი 1–2 სიტყვა ან კონსტრუქცია გაგიჭირდა და გინდა გაიმეორო?",
	"რა მიზანს აირჩევ შემდეგი პრაქტიკისთვის?"
];
var TOPIC_LIBRARY = [
	{
		key: "everyday_cafe",
		interestTag: "cooking",
		titleKey: "ყოველდღიური დიალოგი და კულტურული გემოები",
		goalKey: "შეკვეთა, გემოვნების აღწერა და ზრდილობიანი თხოვნა",
		challengeKey: "გამოიყენე მინიმუმ 3 ზრდილობიანი ფორმა და დასვი 2 დამაზუსტებელი კითხვა",
		starters: {
			ka: ["რა კერძი ან სასმელი გიყვარს განსაკუთრებით?", "როგორ უკვეთავ ყავას ან სადილს შენს ქალაქში?"],
			en: ["What dish or drink do you enjoy most on a busy day?", "How do you usually order at a local café?"],
			he: ["איזו מנה או משקה אתה אוהב במיוחד?", "איך מזמינים קפה בצורה מנומסת בעיר שלך?"]
		},
		vocab: [
			{
				word: "תפריט",
				meaning: "მენიუ",
				lang: "he",
				note: "tafrit"
			},
			{
				word: "בבקשה",
				meaning: "გთხოვ / თუ შეიძლება",
				lang: "he",
				note: "bevakasha"
			},
			{
				word: "recommendation",
				meaning: "რეკომენდაცია",
				lang: "en"
			},
			{
				word: "გემრიელი",
				meaning: "tasty / טעים",
				lang: "ka"
			}
		],
		agenda: [
			{
				id: "warmup",
				label: "გახურება მშობლიურ/სასწავლო ენებზე",
				minutes: 3
			},
			{
				id: "target",
				label: "სამიზნე ენის პრაქტიკა და ჩასწორება",
				minutes: 12
			},
			{
				id: "wrapup",
				label: "ახალი სიტყვების ჩანიშვნა და შეჯამება",
				minutes: 5
			}
		]
	},
	{
		key: "travel_city",
		interestTag: "travel",
		titleKey: "ქალაქში ორიენტაცია და მოგზაურობის ისტორიები",
		goalKey: "მიმართულების კითხვა, ადგილების აღწერა და დროის შეთანხმება",
		challengeKey: "აღწერე შენთვის საყვარელი ადგილი 3 წინადადებით წარსულ ან მომავალ დროში",
		starters: {
			ka: ["რომელი ქალაქი ან მარშრუტი დაგამახსოვრდა ყველაზე მეტად?", "როგორ იკითხავ გზას უცხო უბანში?"],
			en: ["Which city or trip stayed with you the longest?", "How do you ask for directions politely when lost?"],
			he: ["איזה טיול או מקום זכור לך במיוחד?", "איך שואלים איך להגיע לתחנה בעברית?"]
		},
		vocab: [
			{
				word: "תחנה",
				meaning: "სადგური / გაჩერება",
				lang: "he",
				note: "tachana"
			},
			{
				word: "כיוון",
				meaning: "მიმართულება",
				lang: "he",
				note: "kivun"
			},
			{
				word: "itinerary",
				meaning: "მარშრუტი",
				lang: "en"
			},
			{
				word: "მარშრუტი",
				meaning: "route / מסלול",
				lang: "ka"
			}
		],
		agenda: [
			{
				id: "warmup",
				label: "სამოგზაურო გამოცდილების გაცვლა",
				minutes: 4
			},
			{
				id: "roleplay",
				label: "გზის კითხვის მინი-დიალოგი",
				minutes: 11
			},
			{
				id: "wrapup",
				label: "საკვანძო სიტყვების გადამოწმება",
				minutes: 5
			}
		]
	},
	{
		key: "tech_work",
		interestTag: "tech",
		titleKey: "ტექნოლოგიები, სწავლა და ყოველდღიური რუტინა",
		goalKey: "იდეების მკაფიოდ ახსნა და შეკითხვების დასმა სამუშაო/სასწავლო თემაზე",
		challengeKey: "აუხსენი ერთი ჩვევა ან პროექტი მარტივი, გასაგები წინადადებებით",
		starters: {
			ka: ["რომელი აპი ან ინსტრუმენტი გეხმარება ყოველდღიურ საქმეში?", "როგორ გეგმავ შენს სასწავლო დროს?"],
			en: ["Which tool or habit makes your daily work easier?", "How do you organize time for practising a new language?"],
			he: ["איזה כלי או הרגל עוזר לך בלמידה היומיומית?", "איך אתה מתכנן את שבוע העבודה או הלימודים שלך?"]
		},
		vocab: [
			{
				word: "פרויקט",
				meaning: "პროექტი",
				lang: "he",
				note: "proyekt"
			},
			{
				word: "לוח זמנים",
				meaning: "განრიგი",
				lang: "he",
				note: "luach zmanim"
			},
			{
				word: "clarify",
				meaning: "დაზუსტება",
				lang: "en"
			},
			{
				word: "განრიგი",
				meaning: "schedule / לוח זמנים",
				lang: "ka"
			}
		],
		agenda: [
			{
				id: "warmup",
				label: "მიზნების გაზიარება",
				minutes: 3
			},
			{
				id: "target",
				label: "ყოველდღიური რუტინის აღწერა",
				minutes: 12
			},
			{
				id: "wrapup",
				label: "ფრაზებისა და შეცდომების განხილვა",
				minutes: 5
			}
		]
	},
	{
		key: "books_stories",
		interestTag: "books",
		titleKey: "წიგნები, კინო და შთაბეჭდილებების გაზიარება",
		goalKey: "აზრის გამოხატვა და მიზეზ-შედეგობრივი კავშირების („რადგან“, „თუმცა“) გამოყენება",
		challengeKey: "გამოიყენე „რადგან / because / כי“ ერთ პასუხში მიზეზის ასახსნელად",
		starters: {
			ka: ["რომელი წიგნი ან ფილმი მოგეწონა ბოლოს და რატომ?", "როგორი ამბები გიზიდავს ყველაზე მეტად?"],
			en: ["What book or film stood out to you recently, and why?", "What kind of stories hold your attention?"],
			he: ["איזה ספר או סרט אהבת לאחרונה ולמה?", "אילו סיפורים מעניינים אותך במיוחד?"]
		},
		vocab: [
			{
				word: "סיפור",
				meaning: "ამბავი / მოთხრობა",
				lang: "he",
				note: "sipur"
			},
			{
				word: "דמות",
				meaning: "პერსონაჟი",
				lang: "he",
				note: "dmut"
			},
			{
				word: "plot",
				meaning: "სიუჟეტი",
				lang: "en"
			},
			{
				word: "შთაბეჭდილება",
				meaning: "impression / רושם",
				lang: "ka"
			}
		],
		agenda: [
			{
				id: "warmup",
				label: "ბოლო შთაბეჭდილების გაზიარება",
				minutes: 4
			},
			{
				id: "target",
				label: "მოკლე დიალოგი და კითხვები",
				minutes: 11
			},
			{
				id: "wrapup",
				label: "ფრაზების შენახვა ლექსიკონში",
				minutes: 5
			}
		]
	}
];
function suggestTopicsForPair(params) {
	const shared = new Set(params.myInterests.filter((x) => params.partnerInterests.includes(x)));
	const combined = /* @__PURE__ */ new Set([...params.myInterests, ...params.partnerInterests]);
	return TOPIC_LIBRARY.map((item) => {
		let rank = 0;
		if (shared.has(item.interestTag)) rank += 3;
		else if (combined.has(item.interestTag)) rank += 1;
		return {
			item,
			rank
		};
	}).sort((a, b) => b.rank - a.rank).map(({ item }) => ({
		...item,
		vocab: item.vocab.filter((v) => v.lang === params.myTarget || v.lang === params.myNative)
	}));
}
function evaluateSessionAiConsent(params) {
	const requireText = params.requireText ?? true;
	const requireVoice = params.requireVoice ?? false;
	const byUser = /* @__PURE__ */ new Map();
	for (const c of params.consents) byUser.set(c.user_id, c);
	const consentedUserIds = [];
	const missingUserIds = [];
	const declinedUserIds = [];
	for (const uid of params.participantIds) {
		const row = byUser.get(uid);
		if (!row || row.consent_status === "pending") {
			missingUserIds.push(uid);
			continue;
		}
		if (row.consent_status === "declined" || row.consent_status === "revoked") {
			declinedUserIds.push(uid);
			continue;
		}
		if (row.consent_status === "granted") consentedUserIds.push(uid);
	}
	if (declinedUserIds.length > 0) return {
		allowed: false,
		reason: "declined_or_revoked",
		consentedUserIds,
		missingUserIds,
		declinedUserIds
	};
	if (missingUserIds.length > 0) return {
		allowed: false,
		reason: "awaiting_partner",
		consentedUserIds,
		missingUserIds,
		declinedUserIds
	};
	if (requireText && params.participantIds.some((uid) => !byUser.get(uid)?.process_text)) return {
		allowed: false,
		reason: "text_not_consented",
		consentedUserIds,
		missingUserIds,
		declinedUserIds
	};
	if (requireVoice && params.participantIds.some((uid) => !byUser.get(uid)?.process_voice)) return {
		allowed: false,
		reason: "voice_not_consented",
		consentedUserIds,
		missingUserIds,
		declinedUserIds
	};
	return {
		allowed: true,
		reason: "all_consented",
		consentedUserIds,
		missingUserIds,
		declinedUserIds
	};
}
var UNSAFE_SCHEME_RE = /(javascript:|vbscript:|data:text\/html|data:application\/xhtml\+xml|data:image\/svg\+xml)/i;
var URL_SHORTENER_OR_PHISHING_RE = /\b(?:https?:\/\/)?(?:bit\.ly|tinyurl\.com|t\.co|goo\.gl|rb\.gy|cutt\.ly|is\.gd)\/\S+/i;
var SCAM_OR_OFFPLATFORM_RE = /(send money|wire transfer|crypto wallet|seed phrase|verification code|otp code|bank account|credit card|whatsapp me|telegram @)/i;
var FLOOD_RE = /(.)\1{14,}/;
var HARASSMENT_RE = /\b(kill yourself|kys|idiot|stupid bitch|fuck you)\b/i;
function stripControlChars(input) {
	let out = "";
	for (let i = 0; i < input.length; i++) {
		const code = input.charCodeAt(i);
		if (code >= 0 && code <= 8 || code === 11 || code === 12 || code >= 14 && code <= 31 || code === 127) continue;
		out += input[i];
	}
	return out;
}
function decodeHtmlAndPercent(input) {
	let pctDecoded = stripControlChars(input.replace(/[\u200B-\u200D\uFEFF\u00AD]/g, "")).replace(/&#x([0-9a-fA-F]+);?/gi, (_, hex) => {
		const code = Number.parseInt(hex, 16);
		return Number.isFinite(code) && code > 0 && code <= 1114111 ? String.fromCodePoint(code) : "";
	}).replace(/&#(\d+);?/g, (_, dec) => {
		const code = Number.parseInt(dec, 10);
		return Number.isFinite(code) && code > 0 && code <= 1114111 ? String.fromCodePoint(code) : "";
	});
	for (let i = 0; i < 2; i++) try {
		const next = decodeURIComponent(pctDecoded);
		if (next === pctDecoded) break;
		pctDecoded = next;
	} catch {
		pctDecoded = pctDecoded.replace(/%([0-9a-fA-F]{2})/g, (_, hex) => String.fromCharCode(Number.parseInt(hex, 16)));
		break;
	}
	return pctDecoded;
}
function moderateExchangeText(raw) {
	if (typeof raw !== "string") return {
		ok: false,
		reason: "empty"
	};
	const cleanText = stripControlChars(raw).normalize("NFC").trim();
	if (!cleanText) return {
		ok: false,
		reason: "empty"
	};
	if (cleanText.length > 2e3) return {
		ok: false,
		reason: "too_long"
	};
	const collapsedRaw = cleanText.replace(/[\s\u200B-\u200D\uFEFF\u00AD]+/g, "");
	const collapsedDecoded = decodeHtmlAndPercent(cleanText).replace(/[\s\u200B-\u200D\uFEFF\u00AD]+/g, "");
	if (UNSAFE_SCHEME_RE.test(collapsedRaw) || UNSAFE_SCHEME_RE.test(collapsedDecoded) || URL_SHORTENER_OR_PHISHING_RE.test(cleanText) || URL_SHORTENER_OR_PHISHING_RE.test(decodeHtmlAndPercent(cleanText))) return {
		ok: false,
		reason: "unsafe_link"
	};
	if (SCAM_OR_OFFPLATFORM_RE.test(cleanText)) return {
		ok: false,
		reason: "scam_or_pii"
	};
	if (FLOOD_RE.test(cleanText)) return {
		ok: false,
		reason: "spam_flood"
	};
	if (HARASSMENT_RE.test(cleanText)) return {
		ok: false,
		reason: "harassment"
	};
	return {
		ok: true,
		cleanText
	};
}
/** Client-side sliding-window spam guard (mirrors DB 20 messages / 60s guard). */
function checkClientMessageRate(timestamps, now = Date.now(), limit = 12, windowMs = 6e4) {
	return timestamps.filter((ts) => now - ts < windowMs).length < limit;
}
function computeObjectiveObservations(params) {
	const relevant = params.messages.filter((m) => {
		if (!params.sessionStartIso) return true;
		const t = new Date(m.created_at).getTime();
		const s = new Date(params.sessionStartIso).getTime() - 6e4;
		const e = params.sessionEndIso ? new Date(params.sessionEndIso).getTime() + 6e4 : Number.POSITIVE_INFINITY;
		return t >= s && t <= e;
	});
	const learnerMsgs = relevant.filter((m) => m.sender_id === params.learnerId);
	const partnerMsgs = relevant.filter((m) => m.sender_id !== params.learnerId);
	const voiceNoteCount = relevant.filter((m) => Boolean(m.audio_url)).length;
	const peerCorrectionCount = relevant.filter((m) => Boolean(m.correction)).length;
	let durationMinutes = null;
	if (params.sessionStartIso) {
		const startMs = new Date(params.sessionStartIso).getTime();
		const endMs = params.sessionEndIso ? new Date(params.sessionEndIso).getTime() : Date.now();
		if (Number.isFinite(startMs) && Number.isFinite(endMs) && endMs >= startMs) durationMinutes = Math.max(1, Math.round((endMs - startMs) / 6e4));
	}
	const learnerExcerptsUsed = params.includeExcerpts ? learnerMsgs.map((m) => m.content.trim()).filter((c) => c.length > 0).slice(-8).map((c) => c.slice(0, 140)) : [];
	return {
		totalMessages: relevant.length,
		learnerMessageCount: learnerMsgs.length,
		partnerMessageCount: partnerMsgs.length,
		voiceNoteCount,
		peerCorrectionCount,
		durationMinutes,
		learnerExcerptsUsed
	};
}
function buildSelfReflectionReport(params) {
	return {
		mode: "self_reflection",
		generatedAt: params.now ?? (/* @__PURE__ */ new Date()).toISOString(),
		providerLabel: "Local non-recording reflection (no AI)",
		objectiveObservations: computeObjectiveObservations({
			messages: params.messages,
			learnerId: params.learnerId,
			sessionStartIso: params.sessionStartIso,
			sessionEndIso: params.sessionEndIso,
			includeExcerpts: false
		}),
		aiInterpretation: null,
		reflectionPrompts: SELF_REFLECTION_PROMPTS
	};
}
/** Evaluates real post-exchange skill improvement in subsequent contexts from the Intelligence ledger. */
function computeExchangeSkillProgress(events, profileId, skill = "pragmatic") {
	const scoped = events.filter((e) => e.profileId === profileId && e.skill === skill && e.score !== null && (e.eventKind === "transfer" || e.eventKind === "attempt" || e.eventKind === "delayed_recall")).sort((a, b) => a.timestamp - b.timestamp);
	const novelContextCount = scoped.filter((e) => e.conditions.novelContext || e.eventKind === "transfer").length;
	if (scoped.length < 2) return {
		skill,
		status: "insufficient",
		priorScore: scoped[0]?.score ?? null,
		latestScore: scoped.at(-1)?.score ?? null,
		delta: null,
		novelContextCount
	};
	const prior = scoped.slice(0, -1);
	const priorAvg = Math.round(prior.reduce((acc, e) => acc + (e.score ?? 0), 0) / prior.length);
	const latest = scoped.at(-1).score;
	const delta = latest - priorAvg;
	let status = "steady";
	if (delta >= 5 && (scoped.at(-1).conditions.novelContext || scoped.at(-1).eventKind === "transfer")) status = "improved";
	else if (delta <= -8) status = "needs_focus";
	return {
		skill,
		status,
		priorScore: priorAvg,
		latestScore: latest,
		delta,
		novelContextCount
	};
}
function formatTimeInZone(isoOrNow, timeZone, locale = "en-GB") {
	const date = typeof isoOrNow === "string" ? new Date(isoOrNow) : isoOrNow;
	if (Number.isNaN(date.getTime())) return "—";
	try {
		return new Intl.DateTimeFormat(locale, {
			hour: "2-digit",
			minute: "2-digit",
			month: "short",
			day: "numeric",
			...timeZone ? { timeZone } : {}
		}).format(date);
	} catch {
		return new Intl.DateTimeFormat(locale, {
			hour: "2-digit",
			minute: "2-digit",
			month: "short",
			day: "numeric"
		}).format(date);
	}
}
function detectBrowserTimeZone() {
	try {
		return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
	} catch {
		return "UTC";
	}
}
//#endregion
export { computeExchangeSkillProgress as a, evaluateSessionAiConsent as c, suggestTopicsForPair as d, checkClientMessageRate as i, formatTimeInZone as l, SELF_REFLECTION_PROMPTS as n, computeObjectiveObservations as o, buildSelfReflectionReport as r, detectBrowserTimeZone as s, CONSTRUCTIVE_BADGES as t, moderateExchangeText as u };
