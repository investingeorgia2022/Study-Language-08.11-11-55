import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as supabase } from "./client-Bfdk5EIj.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-Ji5LT-8T.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var SERVER = {
	ready: false,
	user: null
};
var state = SERVER;
var started = false;
var subs = /* @__PURE__ */ new Set();
var set = (n) => {
	state = n;
	subs.forEach((f) => f());
};
function startAuth(onChange) {
	if (started) return () => {};
	started = true;
	let active = true;
	let settledByEvent = false;
	supabase.auth.getUser().then(({ data }) => {
		if (active && !settledByEvent) set({
			ready: true,
			user: data.user ?? null
		});
	}).catch(() => {
		if (active && !settledByEvent) set({
			ready: true,
			user: null
		});
	});
	const { data } = supabase.auth.onAuthStateChange((event, session) => {
		if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED" && event !== "PASSWORD_RECOVERY" && event !== "TOKEN_REFRESHED") return;
		settledByEvent = true;
		set({
			ready: true,
			user: session?.user ?? null
		});
		onChange(event);
	});
	return () => {
		active = false;
		data.subscription.unsubscribe();
		started = false;
	};
}
function useAuth() {
	return (0, import_react.useSyncExternalStore)((f) => {
		subs.add(f);
		return () => subs.delete(f);
	}, () => state, () => SERVER);
}
/** Same-origin path only; anything else falls back to /exchange. */
function safePath(p) {
	return p && p.startsWith("/") && !p.startsWith("//") ? p : "/exchange";
}
//#endregion
export { startAuth as n, useAuth as r, safePath as t };
