//#region node_modules/.nitro/vite/services/ssr/assets/ocr-D5EWbfAD.js
var LEGACY = {
	high: 90,
	medium: 70,
	low: 40
};
/** Turn whatever the model returned ("high", 0.82, "87%", 87) into a 0–100 score. */
function toScore(v) {
	if (typeof v === "string") {
		const known = LEGACY[v.trim().toLowerCase()];
		if (known !== void 0) return known;
		v = Number.parseFloat(v);
	}
	if (typeof v !== "number" || !Number.isFinite(v)) return 50;
	const pct = v > 0 && v <= 1 ? v * 100 : v;
	return Math.max(0, Math.min(100, Math.round(pct)));
}
function levelOf(score) {
	return score >= 85 ? "high" : score >= 60 ? "medium" : "low";
}
//#endregion
export { toScore as n, levelOf as t };
