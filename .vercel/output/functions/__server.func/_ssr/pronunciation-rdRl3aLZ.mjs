//#region node_modules/.nitro/vite/services/ssr/assets/pronunciation-rdRl3aLZ.js
/**
* Verified Azure AI Speech Pronunciation Assessment REST capability matrix:
* - en-US supports comprehensive word, phoneme, fluency, completeness, and prosody scoring.
* - he-IL supports transcription, word accuracy, fluency, completeness, and provider-returned phonemes (no prosody).
* - ka-GE supports transcription reliably; granular acoustic pronunciation sub-scores are provider-limited and prosody is unsupported.
*/
var PRONUNCIATION_CAPABILITIES = {
	en: {
		lang: "en",
		locale: "en-US",
		supportTier: "full",
		transcription: true,
		wordAccuracy: true,
		phonemeDetail: true,
		fluency: true,
		completeness: true,
		prosody: true
	},
	he: {
		lang: "he",
		locale: "he-IL",
		supportTier: "partial",
		transcription: true,
		wordAccuracy: true,
		phonemeDetail: true,
		fluency: true,
		completeness: true,
		prosody: false
	},
	ka: {
		lang: "ka",
		locale: "ka-GE",
		supportTier: "partial",
		transcription: true,
		wordAccuracy: false,
		phonemeDetail: false,
		fluency: false,
		completeness: false,
		prosody: false
	}
};
function hasRealAcousticMetrics(result) {
	return result.overallAccuracy !== null || result.pronScore !== null || result.fluencyScore !== null || result.completenessScore !== null || result.prosodyScore !== null || result.words.some((w) => w.accuracyScore !== null);
}
/**
* Formats an explicit, user-controlled observation for Learning Memory based strictly on genuine provider output.
*/
function buildPronunciationMemoryObservation(result) {
	const weakWords = result.words.filter((w) => w.accuracyScore !== null && w.accuracyScore < 75 || w.errorType === "Mispronunciation" || w.errorType === "Omission").map((w) => w.word).filter(Boolean).slice(0, 4);
	if (weakWords.length > 0) {
		const scorePart = result.overallAccuracy !== null ? ` (${result.overallAccuracy}%)` : "";
		return {
			category: "vocab_pattern",
			content: `${weakWords.join(", ")}${scorePart}`.slice(0, 200),
			reason: `Acoustic pronunciation check (${result.locale}): "${result.targetText.slice(0, 80)}"`.slice(0, 200)
		};
	}
	const metrics = [];
	if (result.overallAccuracy !== null) metrics.push(`acc ${result.overallAccuracy}%`);
	if (result.fluencyScore !== null) metrics.push(`fluency ${result.fluencyScore}%`);
	if (result.completenessScore !== null) metrics.push(`complete ${result.completenessScore}%`);
	return {
		category: "session_note",
		content: `${result.targetText.slice(0, 120)}${metrics.length ? ` (${metrics.join(", ")})` : ""}`.slice(0, 200),
		reason: `Acoustic pronunciation check (${result.locale})`.slice(0, 200)
	};
}
//#endregion
export { buildPronunciationMemoryObservation as n, hasRealAcousticMetrics as r, PRONUNCIATION_CAPABILITIES as t };
