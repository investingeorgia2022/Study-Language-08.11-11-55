import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { t as getCookie } from "./request-response-C5A7Wdd9.mjs";
import { a as isUiLang, t as LANG_COOKIE } from "./i18n-DpByRiPL.mjs";
import { t as createServerRpc } from "./createServerRpc-D228ng_7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/i18n.functions-Dh7uVnvX.js
/** Interface language chosen earlier, read from the cookie so the first render is already in it. */
var getUiLang_createServerFn_handler = createServerRpc({
	id: "7ed9e1ab17f3e2d1ca647f1d9c969dff6db3c10da96b76136acb68b53a791b07",
	name: "getUiLang",
	filename: "src/lib/i18n.functions.ts"
}, (opts) => getUiLang.__executeServer(opts));
var getUiLang = createServerFn({ method: "GET" }).handler(getUiLang_createServerFn_handler, async () => {
	const v = getCookie(LANG_COOKIE);
	return isUiLang(v) ? v : "ka";
});
//#endregion
export { getUiLang_createServerFn_handler };
