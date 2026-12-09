import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { a as boolean, d as string, i as array, l as object, r as _enum } from "../_libs/tanstack__zod-adapter+zod.mjs";
import { t as createServerRpc } from "./createServerRpc-D228ng_7.mjs";
import { c as parseJson, f as runGemini } from "./ai.server-D5ibg4gW.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/translate.functions-Cr17MR5P.js
var optionalText = string().nullish().transform((value) => value ?? void 0);
var optionalList = array(string()).nullish().transform((value) => value?.slice(0, 4));
var wordSchema = object({
	w: string(),
	t: string().nullable(),
	alternatives: optionalList,
	accepted: optionalList,
	ctx: optionalText,
	pos: optionalText,
	lemma: optionalText,
	root: optionalText,
	note: optionalText
});
var NAMES = {
	he: "Hebrew",
	ka: "Georgian",
	en: "English"
};
async function translateWordsAi(words, context, target, alternatives = false) {
	const sys = `You are a precise lexicographer for Hebrew, Georgian and English.
Translate each given word into ${NAMES[target]} as it is used in the context sentence.
Rules: Never guess. If you are not confident, set "t" to null. Keep translations very short (1-4 words).
For Hebrew words give "lemma" and, where reliable, the 3-letter "root"; note prefixes/suffixes in "note" (in ${NAMES[target]}).
"ctx" = contextual meaning if it differs from the dictionary meaning. "pos" = part of speech in English.
${alternatives ? "Also return \"alternatives\": 3–4 distinct valid translations or senses of this exact word, ordered by relevance to the context. Include t. Never pad the list with unrelated words; if fewer valid senses exist, return fewer. Return \"accepted\": every alternative that is correct in this sentence, including synonyms of the contextual answer. Non-contextual senses must not be accepted." : ""}
Respond ONLY with JSON: {"items":[{"w":"<word exactly as given>","t":"...","ctx":"...","pos":"...","lemma":"...","root":"...","note":"..."}]}`;
	const user = `Context: """${context.slice(0, 1200)}"""\nWords: ${JSON.stringify(words)}`;
	const res = await runGemini([{
		role: "system",
		content: sys
	}, {
		role: "user",
		content: user
	}], true);
	if (res.error) return {
		items: [],
		error: res.error
	};
	try {
		const raw = parseJson(res.text);
		return {
			items: object({ items: array(wordSchema) }).parse(raw).items,
			error: null
		};
	} catch (e) {
		console.error("AI translate parse failed", e instanceof Error ? e.message : "invalid");
		return {
			items: [],
			error: "unavailable"
		};
	}
}
var translateWords_createServerFn_handler = createServerRpc({
	id: "5a061b9ae3a70382a9c918e98e164b733fb8151852b27adf8dddae775b2e4a6b",
	name: "translateWords",
	filename: "src/lib/translate.functions.ts"
}, (opts) => translateWords.__executeServer(opts));
var translateWords = createServerFn({ method: "POST" }).inputValidator((d) => object({
	words: array(string().min(1).max(64)).min(1).max(30),
	context: string().max(2e3),
	target: _enum([
		"he",
		"ka",
		"en"
	]),
	alternatives: boolean().optional()
}).parse(d)).handler(translateWords_createServerFn_handler, async ({ data }) => translateWordsAi(data.words, data.context, data.target, data.alternatives));
//#endregion
export { translateWords_createServerFn_handler };
