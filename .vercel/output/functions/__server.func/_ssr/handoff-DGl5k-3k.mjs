//#region node_modules/.nitro/vite/services/ssr/assets/handoff-DGl5k-3k.js
var pending = null;
function sendToReader(text) {
	pending = text;
}
function takePendingText() {
	const t = pending;
	pending = null;
	return t;
}
function sendToShadow(text) {
	pending = text;
}
var scene = null;
var sceneTargetLang = null;
function sendScene(text, targetLang) {
	scene = text;
	sceneTargetLang = targetLang ?? null;
}
function takeScene() {
	const s = scene;
	scene = null;
	return s;
}
function takeSceneTargetLang() {
	const l = sceneTargetLang;
	sceneTargetLang = null;
	return l;
}
var lifeDraft = null;
function sendToLifeLesson(draft) {
	lifeDraft = draft;
}
function takeLifeLessonDraft() {
	const d = lifeDraft;
	lifeDraft = null;
	return d;
}
//#endregion
export { takeLifeLessonDraft as a, takeSceneTargetLang as c, sendToShadow as i, sendToLifeLesson as n, takePendingText as o, sendToReader as r, takeScene as s, sendScene as t };
