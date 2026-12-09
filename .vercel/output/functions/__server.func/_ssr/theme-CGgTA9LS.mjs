//#region node_modules/.nitro/vite/services/ssr/assets/theme-CGgTA9LS.js
var THEME_KEY = "lv.theme";
var PALETTES = [
	"slate",
	"ocean",
	"emerald",
	"mono",
	"original"
];
var DEFAULT_PALETTE = "slate";
var PALETTE_KEY = "lv.palette";
var THEME_SCRIPT = `try{var d=document.documentElement;if(localStorage.getItem("${THEME_KEY}")==="light")d.classList.remove("dark");var p=localStorage.getItem("${PALETTE_KEY}");d.dataset.palette=${JSON.stringify(PALETTES)}.indexOf(p)>=0?p:"${DEFAULT_PALETTE}"}catch(e){}`;
function currentTheme() {
	return document.documentElement.classList.contains("dark") ? "dark" : "light";
}
function applyTheme(t) {
	document.documentElement.classList.toggle("dark", t === "dark");
	try {
		localStorage.setItem(THEME_KEY, t);
	} catch {}
}
function currentPalette() {
	const p = document.documentElement.dataset["palette"];
	return PALETTES.includes(p ?? "") ? p : DEFAULT_PALETTE;
}
function applyPalette(p) {
	document.documentElement.dataset["palette"] = p;
	try {
		localStorage.setItem(PALETTE_KEY, p);
	} catch {}
}
//#endregion
export { currentTheme as a, currentPalette as i, applyPalette as n, applyTheme as r, THEME_SCRIPT as t };
