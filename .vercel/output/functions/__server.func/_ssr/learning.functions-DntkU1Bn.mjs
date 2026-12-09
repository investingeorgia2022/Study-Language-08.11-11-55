import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { t as createSsrRpc } from "./createSsrRpc-D4eTTQrz.mjs";
import { d as string, i as array, l as object, r as _enum } from "../_libs/tanstack__zod-adapter+zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/learning.functions-DntkU1Bn.js
var lang = _enum([
	"ka",
	"en",
	"he"
]);
var explainGrammar = createServerFn({ method: "POST" }).inputValidator((d) => object({
	text: string().min(1).max(6e3),
	word: string().max(100),
	target: lang
}).parse(d)).handler(createSsrRpc("561ac76f46e38e6e73f0f9e03746077144c43d4a9fa31e6d33ab025bd2c61f45"));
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
}).parse(d)).handler(createSsrRpc("06647acbfd1c9e35bc95f163d1db70931877a3b0262edbfe8f68ca15ea0328a4"));
createServerFn({ method: "POST" }).inputValidator((d) => object({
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
}).parse(d)).handler(createSsrRpc("1bceab047861a1a32297a5fb37a1c63c0c7efca88d9d6d3e6176c4ea3d2cdee5"));
//#endregion
export { generateStory as n, explainGrammar as t };
