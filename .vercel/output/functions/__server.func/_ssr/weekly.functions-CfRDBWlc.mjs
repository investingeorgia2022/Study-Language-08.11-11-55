import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { a as boolean, l as object } from "../_libs/tanstack__zod-adapter+zod.mjs";
import { t as createServerRpc } from "./createServerRpc-D228ng_7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/weekly.functions-CfRDBWlc.js
var FAIL = {
	name: {
		en: "",
		he: ""
	},
	ref: "",
	heRef: "",
	description: {
		en: "",
		he: ""
	},
	aliyot: [],
	error: "unavailable"
};
/** Plain pointed Hebrew: no markup, no cantillation marks, no paragraph signs. */
function cleanVerse(html) {
	return html.replace(/<span class="mam-spi[^>]*>[^<]*<\/span>/g, " ").replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, " ").replace(/[\u0591-\u05AF\u05BD\u05C0]/g, "").replace(/\s+/g, " ").trim();
}
var flat = (t) => Array.isArray(t) ? t.flatMap(flat) : typeof t === "string" ? [t] : [];
async function json(url) {
	const r = await fetch(url, { headers: { accept: "application/json" } });
	if (!r.ok) throw new Error(`sefaria ${r.status}`);
	return r.json();
}
async function fetchWeekly(diaspora) {
	try {
		const item = (await json(`https://www.sefaria.org/api/calendars?diaspora=${diaspora ? 1 : 0}&timezone=Asia/Jerusalem`)).calendar_items?.find((i) => i.title?.en === "Parashat Hashavua");
		const refs = (item?.extraDetails?.aliyot ?? []).slice(0, 7);
		if (!item?.ref || refs.length === 0) return FAIL;
		const aliyot = await Promise.all(refs.map(async (ref) => {
			return {
				ref,
				verses: flat((await json(`https://www.sefaria.org/api/v3/texts/${encodeURIComponent(ref)}?version=hebrew`)).versions?.[0]?.text).map(cleanVerse).filter(Boolean)
			};
		}));
		if (aliyot.some((a) => a.verses.length === 0)) return FAIL;
		return {
			name: {
				en: item.displayValue?.en ?? "",
				he: item.displayValue?.he ?? ""
			},
			ref: item.ref,
			heRef: item.heRef ?? "",
			description: {
				en: item.description?.en ?? "",
				he: item.description?.he ?? ""
			},
			aliyot,
			error: null
		};
	} catch (e) {
		console.error("weekly portion", e);
		return FAIL;
	}
}
var getWeekly_createServerFn_handler = createServerRpc({
	id: "78185a6358993f338404ae9dea645d5253fa44350144af9ff014c20bb3574dd0",
	name: "getWeekly",
	filename: "src/lib/weekly.functions.ts"
}, (opts) => getWeekly.__executeServer(opts));
var getWeekly = createServerFn({ method: "GET" }).inputValidator((d) => object({ israel: boolean() }).parse(d)).handler(getWeekly_createServerFn_handler, async ({ data }) => fetchWeekly(!data.israel));
//#endregion
export { getWeekly_createServerFn_handler };
