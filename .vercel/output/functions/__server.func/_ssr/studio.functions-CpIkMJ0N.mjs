import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { d as string, i as array, l as object, r as _enum } from "../_libs/tanstack__zod-adapter+zod.mjs";
import { t as createServerRpc } from "./createServerRpc-D228ng_7.mjs";
import { p as runStructured } from "./ai.server-D5ibg4gW.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/studio.functions-CpIkMJ0N.js
var NAMES = {
	ka: "Georgian",
	en: "English",
	he: "Hebrew"
};
var obj = (properties) => ({
	type: "object",
	properties,
	required: Object.keys(properties),
	additionalProperties: false
});
var str = { type: "string" };
var KINDS = [
	"verb",
	"noun",
	"adjective",
	"other"
];
/** The wider word family of a three-letter Hebrew root, grouped by part of speech. */
async function rootUniverseAi(root, target) {
	const r = await runStructured("root_family", obj({ words: {
		type: "array",
		items: obj({
			word: str,
			meaning: str,
			kind: {
				type: "string",
				enum: [...KINDS]
			},
			pattern: str
		})
	} }), `You are a Hebrew morphology reference. For the three-letter root the user gives, list 10 to 16 real, commonly used Modern Hebrew words built on that root: verbs in their different binyanim (give the masculine singular present form), nouns and adjectives.
"word": the Hebrew word with full niqqud. "meaning": its meaning in ${NAMES[target]}, 1-4 words. "kind": verb, noun, adjective or other. "pattern": for a verb the binyan name in Hebrew letters (for example פָּעַל, פִּעֵל, הִפְעִיל, הִתְפַּעֵל, נִפְעַל); otherwise "".
Only include words you are certain belong to this root. Never invent words. If you know none, return an empty list.`, root);
	if (!r.data) return {
		words: [],
		error: r.error ?? "unavailable"
	};
	const seen = /* @__PURE__ */ new Set();
	return {
		words: r.data.words.filter((w) => /[\u05D0-\u05EA]/.test(w.word) && w.meaning.trim() && !seen.has(w.word) && seen.add(w.word)).slice(0, 16),
		error: null
	};
}
/** Short say-it-in-Hebrew tasks built from the learner's own words. */
async function walkSentencesAi(words, lang) {
	const r = await runStructured("walk_tasks", obj({ tasks: {
		type: "array",
		items: obj({
			ask: str,
			expect: str
		})
	} }), `You prepare a hands-free speaking drill for a beginner learning Hebrew (the learner may be a child: keep everything age-appropriate).
From the Hebrew words the user lists, write ${Math.min(4, words.length)} very short everyday Hebrew sentences (3 to 5 words each), each using one of those words.
"expect": the Hebrew sentence without niqqud and without punctuation. "ask": the same sentence in natural ${NAMES[lang]}.
Use only simple, common vocabulary.`, words.map((w) => `${w.word} — ${w.meaning}`).join("\n"));
	if (!r.data) return {
		tasks: [],
		error: r.error ?? "unavailable"
	};
	return {
		tasks: r.data.tasks.filter((x) => /[\u05D0-\u05EA]/.test(x.expect) && x.ask.trim()).slice(0, 4),
		error: null
	};
}
var lang = _enum([
	"ka",
	"en",
	"he"
]);
var rootUniverse_createServerFn_handler = createServerRpc({
	id: "aa4954f7dd6a086a1202d5651fc9f5e1be31e8b13907c67a0af93ae0f2d16540",
	name: "rootUniverse",
	filename: "src/lib/studio.functions.ts"
}, (opts) => rootUniverse.__executeServer(opts));
var rootUniverse = createServerFn({ method: "POST" }).inputValidator((d) => object({
	root: string().regex(/^[\u05D0-\u05EA]{3}$/),
	target: lang
}).parse(d)).handler(rootUniverse_createServerFn_handler, async ({ data }) => rootUniverseAi(data.root, data.target));
var walkSentences_createServerFn_handler = createServerRpc({
	id: "7f62a87369c9a3800683cf35cc2b078ed4776c7f32a5bb861809f15c1ced46b7",
	name: "walkSentences",
	filename: "src/lib/studio.functions.ts"
}, (opts) => walkSentences.__executeServer(opts));
var walkSentences = createServerFn({ method: "POST" }).inputValidator((d) => object({
	words: array(object({
		word: string().min(1).max(40),
		meaning: string().min(1).max(80)
	})).min(1).max(8),
	lang
}).parse(d)).handler(walkSentences_createServerFn_handler, async ({ data }) => walkSentencesAi(data.words, data.lang));
//#endregion
export { rootUniverse_createServerFn_handler, walkSentences_createServerFn_handler };
