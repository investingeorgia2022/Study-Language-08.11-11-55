import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { d as string, i as array, l as object, r as _enum } from "../_libs/tanstack__zod-adapter+zod.mjs";
import { t as createServerRpc } from "./createServerRpc-D228ng_7.mjs";
import { i as transcribeClip, n as pronunciationAdvice, r as storyAi, t as grammarAi } from "./learning.server-CwnaknYI.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/learning.functions-BNRSKZ2A.js
var lang = _enum([
	"ka",
	"en",
	"he"
]);
var explainGrammar_createServerFn_handler = createServerRpc({
	id: "561ac76f46e38e6e73f0f9e03746077144c43d4a9fa31e6d33ab025bd2c61f45",
	name: "explainGrammar",
	filename: "src/lib/learning.functions.ts"
}, (opts) => explainGrammar.__executeServer(opts));
var explainGrammar = createServerFn({ method: "POST" }).inputValidator((d) => object({
	text: string().min(1).max(6e3),
	word: string().max(100),
	target: lang
}).parse(d)).handler(explainGrammar_createServerFn_handler, ({ data }) => grammarAi(data.text, data.word, data.target));
var generateStory_createServerFn_handler = createServerRpc({
	id: "06647acbfd1c9e35bc95f163d1db70931877a3b0262edbfe8f68ca15ea0328a4",
	name: "generateStory",
	filename: "src/lib/learning.functions.ts"
}, (opts) => generateStory.__executeServer(opts));
var generateStory = createServerFn({ method: "POST" }).inputValidator((d) => object({
	words: array(string().min(1).max(100)).min(1).max(20),
	language: lang,
	level: _enum([
		"A1",
		"A2",
		"B1",
		"B2",
		"C1",
		"C2"
	]),
	topic: string().max(200)
}).parse(d)).handler(generateStory_createServerFn_handler, ({ data }) => storyAi(data.words, data.language, data.level, data.topic));
var assessRecording_createServerFn_handler = createServerRpc({
	id: "1bceab047861a1a32297a5fb37a1c63c0c7efca88d9d6d3e6176c4ea3d2cdee5",
	name: "assessRecording",
	filename: "src/lib/learning.functions.ts"
}, (opts) => assessRecording.__executeServer(opts));
var assessRecording = createServerFn({ method: "POST" }).inputValidator((d) => object({
	audio: string().min(1).max(8e6).regex(/^[A-Za-z0-9+/=]+$/),
	mime: _enum([
		"audio/webm",
		"audio/webm;codecs=opus",
		"audio/mp4",
		"audio/ogg",
		"audio/ogg;codecs=opus"
	]),
	language: lang,
	target: lang,
	expected: string().min(1).max(2e3)
}).parse(d)).handler(assessRecording_createServerFn_handler, async ({ data }) => {
	const r = await transcribeClip(data.audio, data.mime, data.language);
	if (r.error || !r.transcript.trim()) return {
		transcript: r.transcript,
		tip: "",
		error: r.error ?? "ჩანაწერში ხმა ვერ მოიძებნა."
	};
	const advice = await pronunciationAdvice(data.expected, r.transcript, data.target);
	return {
		transcript: r.transcript,
		tip: advice.text,
		error: advice.error
	};
});
//#endregion
export { assessRecording_createServerFn_handler, explainGrammar_createServerFn_handler, generateStory_createServerFn_handler };
