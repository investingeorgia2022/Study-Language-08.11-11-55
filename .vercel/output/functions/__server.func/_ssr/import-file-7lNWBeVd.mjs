//#region node_modules/.nitro/vite/services/ssr/assets/import-file-7lNWBeVd.js
async function extractText(file) {
	if (file.size > 3e7) throw new Error("ფაილის მაქსიმალური ზომაა 30 MB");
	const name = file.name.toLowerCase();
	if (name.endsWith(".epub") || file.type === "application/epub+zip") {
		const { unzipSync, strFromU8 } = await import("../_libs/fflate.mjs").then((n) => n.t);
		const entries = unzipSync(new Uint8Array(await file.arrayBuffer()));
		const parse = (s) => new DOMParser().parseFromString(s, "application/xml");
		const container = entries["META-INF/container.xml"];
		if (!container) throw new Error("EPUB წიგნი დაზიანებულია");
		const path = parse(strFromU8(container)).getElementsByTagName("rootfile")[0]?.getAttribute("full-path");
		const opf = path ? entries[path] : void 0;
		if (!path || !opf) throw new Error("EPUB წიგნი დაზიანებულია");
		const manifest = parse(strFromU8(opf));
		const base = path.includes("/") ? path.slice(0, path.lastIndexOf("/") + 1) : "";
		const parts = [];
		for (const ref of Array.from(manifest.getElementsByTagName("itemref"))) {
			const href = Array.from(manifest.getElementsByTagName("item")).find((i) => i.getAttribute("id") === ref.getAttribute("idref"))?.getAttribute("href");
			const resolved = href ? new URL(href, `https://epub.local/${base}`).pathname.slice(1) : "";
			const bytes = entries[decodeURIComponent(resolved)];
			if (!bytes) continue;
			if (bytes.byteLength > 5e6) throw new Error("წიგნის თავი ძალიან დიდია");
			const html = new DOMParser().parseFromString(strFromU8(bytes), "text/html");
			html.querySelectorAll("script,style,nav").forEach((el) => el.remove());
			html.querySelectorAll("p,div,h1,h2,h3,li,br").forEach((el) => el.append("\n"));
			parts.push(html.body.textContent?.trim() ?? "");
		}
		return {
			text: parts.filter(Boolean).join("\n\n"),
			pages: parts.length
		};
	}
	if (name.endsWith(".pdf") || file.type === "application/pdf") {
		const pdfjs = await import("../_libs/pdfjs-dist.mjs").then((n) => n.t);
		const worker = await import("./pdf.worker.min-BDqvoJpD.mjs");
		pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
		const doc = await pdfjs.getDocument({ data: await file.arrayBuffer() }).promise;
		const parts = [];
		for (let p = 1; p <= doc.numPages; p++) {
			const content = await (await doc.getPage(p)).getTextContent();
			let line = "";
			const lines = [];
			for (const item of content.items) {
				if (!("str" in item)) continue;
				line += item.str;
				if (item.hasEOL) {
					lines.push(line);
					line = "";
				} else line += "";
			}
			if (line) lines.push(line);
			parts.push(lines.join("\n"));
		}
		return {
			text: parts.join("\n\n").replace(/[ \t]+/g, " ").trim(),
			pages: doc.numPages
		};
	}
	if (file.type.startsWith("text/") || /\.(txt|md|csv)$/.test(name)) return { text: (await file.text()).trim() };
	throw new Error("unsupported");
}
//#endregion
export { extractText as t };
