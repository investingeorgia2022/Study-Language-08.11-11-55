import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { d as string, l as object } from "../_libs/tanstack__zod-adapter+zod.mjs";
import { t as createServerRpc } from "./createServerRpc-D228ng_7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/article.functions-fdRvQjCg.js
function publicArticleUrl(raw) {
	const url = new URL(raw);
	const host = url.hostname.toLowerCase();
	if (url.protocol !== "https:" || url.username || url.password || url.port && url.port !== "443" || !/^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/.test(host) || /^[\d.]+$/.test(host) || /(^|\.)(localhost|local|internal|test|invalid|example|onion)$/.test(host)) throw new Error("მიუთითე საჯარო HTTPS სტატიის მისამართი.");
	return url;
}
var importArticle_createServerFn_handler = createServerRpc({
	id: "54dc709cf074bde23a3c6da357a3fa665cdbaf78f7e777d25031d70e49c76f65",
	name: "importArticle",
	filename: "src/lib/article.functions.ts"
}, (opts) => importArticle.__executeServer(opts));
var importArticle = createServerFn({ method: "POST" }).inputValidator((d) => object({ url: string().max(2e3) }).parse(d)).handler(importArticle_createServerFn_handler, async ({ data }) => {
	let url = publicArticleUrl(data.url);
	for (let i = 0; i < 4; i++) {
		const r = await fetch(url, {
			redirect: "manual",
			headers: { accept: "text/html" }
		});
		if (r.status >= 300 && r.status < 400) {
			const location = r.headers.get("location");
			if (!location) break;
			url = publicArticleUrl(new URL(location, url).href);
			continue;
		}
		if (!r.ok || !r.headers.get("content-type")?.includes("text/html")) throw new Error("სტატია ვერ ჩაიტვირთა. შეგიძლია მისი ტექსტი ჩასვა.");
		const reader = r.body?.getReader();
		if (!reader) throw new Error("სტატია ცარიელია.");
		const chunks = [];
		let size = 0;
		while (true) {
			const part = await reader.read();
			if (part.done) break;
			size += part.value.byteLength;
			if (size > 2e6) {
				await reader.cancel();
				throw new Error("სტატია ძალიან დიდია.");
			}
			chunks.push(part.value);
		}
		const bytes = new Uint8Array(size);
		let offset = 0;
		for (const c of chunks) {
			bytes.set(c, offset);
			offset += c.length;
		}
		return { html: new TextDecoder().decode(bytes) };
	}
	throw new Error("სტატიის გადამისამართება ვერ დასრულდა.");
});
//#endregion
export { importArticle_createServerFn_handler };
