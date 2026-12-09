//#region node_modules/.nitro/vite/services/ssr/assets/images-D-EXi3vt.js
var MAX = 1800;
function canvasToDataUrl(src, w, h, enh, crop) {
	const c = crop ?? {
		x: 0,
		y: 0,
		w,
		h
	};
	const scale = Math.min(1, MAX / Math.max(c.w, c.h));
	const canvas = document.createElement("canvas");
	canvas.width = Math.round(c.w * scale);
	canvas.height = Math.round(c.h * scale);
	const ctx = canvas.getContext("2d");
	ctx.filter = `${enh.grayscale ? "grayscale(1) " : ""}contrast(${enh.contrast})`;
	ctx.drawImage(src, c.x, c.y, c.w, c.h, 0, 0, canvas.width, canvas.height);
	return canvas.toDataURL("image/jpeg", .85);
}
async function imageFileToDataUrl(file, enh) {
	const bmp = await createImageBitmap(file);
	return canvasToDataUrl(bmp, bmp.width, bmp.height, enh);
}
async function pdfToDataUrls(file, enh, maxPages = 6) {
	const pdfjs = await import("../_libs/pdfjs-dist.mjs").then((n) => n.t);
	const worker = await import("./pdf.worker.min-BDqvoJpD.mjs");
	pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
	const doc = await pdfjs.getDocument({ data: await file.arrayBuffer() }).promise;
	const urls = [];
	for (let p = 1; p <= Math.min(doc.numPages, maxPages); p++) {
		const page = await doc.getPage(p);
		const vp = page.getViewport({ scale: 2 });
		const canvas = document.createElement("canvas");
		canvas.width = vp.width;
		canvas.height = vp.height;
		await page.render({
			canvas,
			canvasContext: canvas.getContext("2d"),
			viewport: vp
		}).promise;
		urls.push(canvasToDataUrl(canvas, canvas.width, canvas.height, enh));
	}
	return {
		urls,
		total: doc.numPages
	};
}
//#endregion
export { imageFileToDataUrl as n, pdfToDataUrls as r, canvasToDataUrl as t };
