import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/settings-CaKnb7jx.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var KEY = "lv.settings";
var DEFAULT_SETTINGS = {
	aiConsent: true,
	historyConsent: false,
	target: "ka",
	fontSize: 26,
	showTranslation: true,
	translationMode: "all",
	autoSaveWords: false
};
var VALID_MODES = /* @__PURE__ */ new Set([
	"all",
	"current",
	"full",
	"off"
]);
var state = DEFAULT_SETTINGS;
var loaded = false;
var subs = /* @__PURE__ */ new Set();
function load() {
	if (loaded || typeof window === "undefined") return;
	loaded = true;
	try {
		const raw = localStorage.getItem(KEY);
		if (raw) {
			const parsed = JSON.parse(raw);
			const mode = parsed.translationMode && VALID_MODES.has(parsed.translationMode) ? parsed.translationMode : parsed.showTranslation === false ? "off" : "all";
			state = {
				...DEFAULT_SETTINGS,
				...parsed,
				translationMode: mode,
				showTranslation: mode !== "off"
			};
		}
	} catch {}
}
function getSettings() {
	load();
	return state;
}
function setSettings(patch) {
	load();
	const next = {
		...state,
		...patch
	};
	if (patch.translationMode !== void 0) next.showTranslation = patch.translationMode !== "off";
	else if (patch.showTranslation !== void 0) next.translationMode = patch.showTranslation ? state.translationMode === "off" ? "all" : state.translationMode : "off";
	state = next;
	localStorage.setItem(KEY, JSON.stringify(state));
	if (patch.historyConsent === false) localStorage.removeItem("lv.history");
	subs.forEach((f) => f());
}
function useSettings() {
	return (0, import_react.useSyncExternalStore)((f) => {
		subs.add(f);
		return () => subs.delete(f);
	}, getSettings, () => DEFAULT_SETTINGS);
}
function saveHistory(h) {
	if (!getSettings().historyConsent) return;
	localStorage.setItem("lv.history", JSON.stringify(h));
	hsubs.forEach((f) => f());
}
var hsubs = /* @__PURE__ */ new Set();
function loadHistory() {
	if (!getSettings().historyConsent) return null;
	try {
		const r = localStorage.getItem("lv.history");
		return r ? JSON.parse(r) : null;
	} catch {
		return null;
	}
}
//#endregion
export { useSettings as a, setSettings as i, loadHistory as n, saveHistory as r, getSettings as t };
