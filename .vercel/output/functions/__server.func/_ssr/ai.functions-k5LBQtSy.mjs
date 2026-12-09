import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { t as createSsrRpc } from "./createSsrRpc-D4eTTQrz.mjs";
import { a as boolean, d as string, i as array, l as object, r as _enum } from "../_libs/tanstack__zod-adapter+zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ai.functions-k5LBQtSy.js
/** score = the model's own 0–100 estimate that the paragraph is transcribed correctly. */
var ocrImages = createServerFn({ method: "POST" }).inputValidator((d) => object({ images: array(string().startsWith("data:image/").max(8e6)).min(1).max(6) }).parse(d)).handler(createSsrRpc("d951a2a6d615e400bcec2c5570e7f09b190b4bdea7e27d61848558e16a5a4d95"));
var translateText = createServerFn({ method: "POST" }).inputValidator((d) => object({
	text: string().min(1).max(8e3),
	target: _enum([
		"ka",
		"en",
		"he"
	])
}).parse(d)).handler(createSsrRpc("78607a4e69100b263e91daf98e252b7c4aa037936159d356ba8c3d102f9cc534"));
createServerFn({ method: "POST" }).inputValidator((d) => object({
	messages: array(object({
		role: _enum(["user", "assistant"]),
		content: string().max(4e3)
	})).max(30),
	learning: _enum([
		"he",
		"en",
		"ka"
	]),
	native: _enum([
		"ka",
		"en",
		"he"
	]),
	level: _enum([
		"A1",
		"A2",
		"B1",
		"B2",
		"C1",
		"C2"
	]),
	mode: _enum([
		"chat",
		"grammar",
		"exercise",
		"roleplay",
		"correct"
	]),
	scenario: _enum([
		"cafe",
		"market",
		"directions",
		"doctor"
	]).optional(),
	scene: string().min(1).max(1500).optional(),
	hints: boolean().default(true),
	childSafe: boolean()
}).parse(d)).handler(createSsrRpc("459110bc6f5e514b93d54db7016bb5a5976470170fc9f12ffe9715bd977ab3d3"));
createServerFn({ method: "POST" }).inputValidator((d) => object({ word: string().min(1).max(40) }).parse(d)).handler(createSsrRpc("56b5e0aa2160d8b555fb95ae0ff5be0f1c8210d07187fd0f02c7b065107ababc"));
createServerFn({ method: "POST" }).inputValidator((d) => object({
	text: string().min(1).max(6e3),
	ref: string().max(200),
	target: _enum([
		"ka",
		"en",
		"he"
	])
}).parse(d)).handler(createSsrRpc("bb625a313c820e9337c3eef684d054900e91ede6358e04b234540e2b199d826f"));
//#endregion
export { translateText as n, ocrImages as t };
